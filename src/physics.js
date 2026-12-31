import * as THREE from 'three';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const _q = new THREE.Quaternion();
const _dq = new THREE.Quaternion();
const _v = new THREE.Vector3();

/* Половина вертикального габарита ориентированного параллелепипеда. */
function orientedHalfY(q, he) {
  const x = q.x, y = q.y, z = q.z, w = q.w;
  const r10 = 2 * (x * y + w * z);
  const r11 = 1 - 2 * (x * x + z * z);
  const r12 = 2 * (y * z - w * x);
  return Math.abs(r10) * he.x + Math.abs(r11) * he.y + Math.abs(r12) * he.z;
}

function integrateQuat(q, angVel, dt) {
  const len = angVel.length();
  if (len < 1e-4) return;
  _dq.setFromAxisAngle(_v.copy(angVel).multiplyScalar(1 / len), len * dt);
  q.premultiply(_dq).normalize();
}

/*
 * Лёгкая физика для предметов окружения: сферо-ориентированные тела,
 * столкновения с полом, статическими AABB (стены, столы, полки) и друг с другом.
 */
export class PhysicsWorld {
  constructor() {
    this.statics = [];
    this.bodies = [];
    this.onImpact = null;
    this.onNoise = null;
    this.time = 0;
  }

  addBody({
    id, mesh, radius = 0.2, halfExtents = null, kind = 'wood', mass = 1,
    restitution = 0.28, friction = 1.0, home = null, name = 'Предмет',
  }) {
    mesh.updateMatrixWorld(true);
    const he = halfExtents
      ? new THREE.Vector3(halfExtents.x, halfExtents.y, halfExtents.z)
      : new THREE.Vector3(radius, radius, radius);
    const homePos = home?.pos ? home.pos.clone() : mesh.position.clone();
    const homeQuat = home?.quat ? home.quat.clone() : mesh.quaternion.clone();
    const body = {
      id, name, mesh, radius, halfExtents: he, kind, mass,
      restitution, friction,
      pos: homePos.clone(), quat: homeQuat.clone(),
      vel: new THREE.Vector3(), angVel: new THREE.Vector3(),
      homePos, homeQuat,
      held: false, asleep: true, onGround: true,
      soundCooldown: 0, noiseCooldown: 0,
      wasHeld: false, prevY: homePos.y,
    };
    this.bodies.push(body);
    return body;
  }

  reset() {
    for (const b of this.bodies) {
      b.pos.copy(b.homePos);
      b.quat.copy(b.homeQuat);
      b.vel.set(0, 0, 0);
      b.angVel.set(0, 0, 0);
      b.held = false;
      b.asleep = true;
      b.onGround = true;
      b.soundCooldown = 0;
      b.noiseCooldown = 0;
      b.wasHeld = false;
      b.mesh.position.copy(b.pos);
      b.mesh.quaternion.copy(b.quat);
    }
  }

  wake(body) {
    body.asleep = false;
  }

  wakeRadius(x, z, r = 1) {
    for (const b of this.bodies) {
      if (b.held) continue;
      const dx = b.pos.x - x;
      const dz = b.pos.z - z;
      if (dx * dx + dz * dz < r * r) b.asleep = false;
    }
  }

  integrateRotation(b, dt) {
    integrateQuat(b.quat, b.angVel, dt);
  }

  step(dt, { player = null, playerRadius = 0.3, playerHeight = 1.7, playerVel = null, playerMoving = false } = {}) {
    dt = Math.min(dt, 0.033);
    const sub = dt > 0.02 ? 2 : 1;
    const h = dt / sub;
    this.time += dt;
    for (let s = 0; s < sub; s++) this._substep(h, player, playerRadius, playerHeight, playerVel, playerMoving);
    // Синхронизация мешей.
    for (const b of this.bodies) {
      if (b.held) continue;
      b.mesh.position.copy(b.pos);
      b.mesh.quaternion.copy(b.quat);
    }
  }

  _emitImpact(b, speed) {
    if (speed < 0.75) return;
    const now = this.time;
    if (b.soundCooldown > now) return;
    b.soundCooldown = now + 0.11;
    this.onImpact?.(b, speed, b.pos);
    if (speed > 1.4 && (b.noiseCooldown || 0) <= now) {
      b.noiseCooldown = now + 0.35;
      this.onNoise?.(b, speed, b.pos);
    }
  }

  _pushPlayer(b, player, pr, pv, moving) {
    if (!player) return;
    const total = b.radius * 0.86 + pr;
    const dx = b.pos.x - player.x;
    const dz = b.pos.z - player.z;
    const d2 = dx * dx + dz * dz;
    if (d2 > total * total) return;
    const halfY = orientedHalfY(b.quat, b.halfExtents);
    const bottom = b.pos.y - halfY;
    const top = b.pos.y + halfY;
    if (bottom > 1.45 || top < 0.04) return;
    const d = Math.sqrt(d2) || 0.0001;
    const nx = dx / d;
    const nz = dz / d;
    const pen = total - d;
    b.asleep = false;
    // Мягко выталкиваем предмет и сообщаем ему скорость игрока.
    const push = Math.min(0.5, pen * 9.0 + 0.12) * (b.mass > 3 ? 0.6 : 1);
    const targetVx = (pv?.x || 0) + nx * 0.9;
    const targetVz = (pv?.z || 0) + nz * 0.9;
    if (b.pos.x !== player.x || b.pos.z !== player.z) {
      b.pos.x += nx * pen * 0.55;
      b.pos.z += nz * pen * 0.55;
    }
    if (moving || (pv && (pv.x * pv.x + pv.z * pv.z) > 0.04)) {
      b.vel.x += (targetVx - b.vel.x * 0.3) * Math.min(1, push * 0.4 + 0.05);
      b.vel.z += (targetVz - b.vel.z * 0.3) * Math.min(1, push * 0.4 + 0.05);
      // Лёгкий опрокидывающий момент при толчке.
      b.angVel.x += nz * pen * 2.4;
      b.angVel.z -= nx * pen * 2.4;
    }
  }

  _substep(h, player, pr, ph, pVel, pMoving) {
    const statics = this.statics;
    const bodies = this.bodies;

    // Игрок расталкивает предметы.
    if (player) {
      for (const b of bodies) {
        if (b.held) continue;
        this._pushPlayer(b, player, pr, pVel, pMoving);
      }
    }

    // Интеграция.
    for (const b of bodies) {
      if (b.held || b.asleep) continue;
      b.prevY = b.pos.y;
      b.vel.y -= 9.81 * h;
      // Сопротивление воздуха.
      b.vel.x *= 1 - 0.06 * h;
      b.vel.z *= 1 - 0.06 * h;
      b.pos.addScaledVector(b.vel, h);
      if (b.angVel.lengthSq() > 1e-6) integrateQuat(b.quat, b.angVel, h);
      b.onGround = false;

      // Пол.
      const halfY = orientedHalfY(b.quat, b.halfExtents);
      if (b.pos.y - halfY < 0) {
        const impact = -b.vel.y;
        b.pos.y = halfY;
        if (impact > 1.15) {
          b.vel.y = impact * b.restitution;
        } else b.vel.y = 0;
        b.onGround = true;
        this._groundFriction(b, h, impact);
      }

      // Статические AABB.
      for (let i = 0; i < statics.length; i++) {
        this._collideAABB(b, statics[i], h);
      }

      // Если объект всё ещё в воздухе — трение о воздух для вращения.
      if (!b.onGround) {
        b.angVel.multiplyScalar(1 - 0.35 * h);
      }

      // Засыпание.
      const speed = b.vel.length();
      const angSpeed = b.angVel.length();
      if (b.onGround && speed < 0.065 && angSpeed < 0.14) {
        b.restTimer = (b.restTimer || 0) + h;
        if (b.restTimer > 0.28) {
          b.vel.set(0, 0, 0);
          b.angVel.set(0, 0, 0);
          b.asleep = true;
          b.restTimer = 0;
        }
      } else b.restTimer = 0;

      // Страховка от вылета за пределы мира.
      if (b.pos.y < -2 || Math.abs(b.pos.x) > 16 || Math.abs(b.pos.z) > 26) {
        b.pos.copy(b.homePos);
        b.quat.copy(b.homeQuat);
        b.vel.set(0, 0, 0);
        b.angVel.set(0, 0, 0);
        b.asleep = true;
      }
    }

    // Столкновения тел.
    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i];
      if (a.held) continue;
      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j];
        if (b.held) continue;
        if (a.asleep && b.asleep) continue;
        const dx = b.pos.x - a.pos.x;
        const dy = b.pos.y - a.pos.y;
        const dz = b.pos.z - a.pos.z;
        const sum = a.radius * 0.8 + b.radius * 0.8;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 >= sum * sum) continue;
        const d = Math.sqrt(d2) || 0.0001;
        const nx = dx / d, ny = dy / d, nz = dz / d;
        const pen = sum - d;
        // Разводим.
        const totalMass = a.mass + b.mass;
        const aShare = b.mass / totalMass;
        const bShare = a.mass / totalMass;
        a.pos.x -= nx * pen * aShare;
        a.pos.y -= ny * pen * aShare;
        a.pos.z -= nz * pen * aShare;
        b.pos.x += nx * pen * bShare;
        b.pos.y += ny * pen * bShare;
        b.pos.z += nz * pen * bShare;
        // Импульс.
        const rvx = b.vel.x - a.vel.x;
        const rvy = b.vel.y - a.vel.y;
        const rvz = b.vel.z - a.vel.z;
        const vn = rvx * nx + rvy * ny + rvz * nz;
        if (vn < 0) {
          const e = Math.min(a.restitution, b.restitution);
          const jImp = (-(1 + e) * vn) / (1 / a.mass + 1 / b.mass);
          a.vel.x -= (jImp / a.mass) * nx;
          a.vel.y -= (jImp / a.mass) * ny;
          a.vel.z -= (jImp / a.mass) * nz;
          b.vel.x += (jImp / b.mass) * nx;
          b.vel.y += (jImp / b.mass) * ny;
          b.vel.z += (jImp / b.mass) * nz;
          const strength = Math.abs(vn);
          if (strength > 0.9) {
            this._emitImpact(a, strength * 0.8);
            this._emitImpact(b, strength * 0.8);
          }
          // Немного вращения от косого удара.
          a.angVel.x += nz * vn * 0.3;
          a.angVel.z -= nx * vn * 0.3;
          b.angVel.x -= nz * vn * 0.3;
          b.angVel.z += nx * vn * 0.3;
        }
        a.asleep = false;
        b.asleep = false;
      }
    }
  }

  _groundFriction(b, h, impact) {
    if (impact > 1.15) {
      this._emitImpact(b, impact);
      // При отскоке трение меньше.
      b.vel.x *= 1 - 0.28 * b.friction * h;
      b.vel.z *= 1 - 0.28 * b.friction * h;
      b.angVel.multiplyScalar(1 - 1.0 * h);
    } else {
      const damp = Math.exp(-6.2 * b.friction * h);
      b.vel.x *= damp;
      b.vel.z *= damp;
      const ad = Math.exp(-8.5 * b.friction * h);
      b.angVel.multiplyScalar(ad);
      if (Math.abs(b.vel.x) < 0.035) b.vel.x = 0;
      if (Math.abs(b.vel.z) < 0.035) b.vel.z = 0;
    }
  }

  _collideAABB(b, c, h) {
    // Быстрый отсев по вертикали.
    const halfY = orientedHalfY(b.quat, b.halfExtents);
    if (b.pos.y + halfY < c.minY - 0.001 || b.pos.y - halfY > c.maxY + 0.001) return;
    const r = b.radius * 0.82;
    if (b.pos.x + r < c.minX || b.pos.x - r > c.maxX || b.pos.z + r < c.minZ || b.pos.z - r > c.maxZ) return;

    const insideXZ = b.pos.x > c.minX && b.pos.x < c.maxX && b.pos.z > c.minZ && b.pos.z < c.maxZ;
    const prevBottom = b.prevY - halfY;
    // Приземление на верхнюю грань.
    if (insideXZ && prevBottom >= c.maxY - 0.09 && b.vel.y <= 0.3) {
      const impact = -b.vel.y;
      b.pos.y = c.maxY + halfY;
      if (impact > 1.15) b.vel.y = impact * b.restitution;
      else b.vel.y = 0;
      b.onGround = true;
      this._groundFriction(b, h, impact);
      return;
    }
    // Удар снизу.
    if (insideXZ && b.pos.y > c.minY && b.prevY + halfY <= c.minY + 0.1 && b.vel.y > 0) {
      b.pos.y = c.minY - halfY;
      b.vel.y = -b.vel.y * b.restitution;
      this._emitImpact(b, Math.abs(b.vel.y) / (b.restitution || 0.3));
      return;
    }
    // Боковое выталкивание: ближайшая точка AABB к центру тела.
    const cx = clamp(b.pos.x, c.minX, c.maxX);
    const cz = clamp(b.pos.z, c.minZ, c.maxZ);
    let dx = b.pos.x - cx;
    let dz = b.pos.z - cz;
    let dist = Math.hypot(dx, dz);
    let nx, nz, pen;
    if (dist > 0.0001) {
      nx = dx / dist;
      nz = dz / dist;
      pen = r - dist;
      if (pen <= 0) return;
    } else {
      // Центр внутри проекции AABB — выталкиваем через ближайшую стенку.
      const dl = b.pos.x - c.minX;
      const dr = c.maxX - b.pos.x;
      const db = b.pos.z - c.minZ;
      const df = c.maxZ - b.pos.z;
      const min = Math.min(dl, dr, db, df);
      if (min === dl) { nx = -1; nz = 0; pen = dl + r; }
      else if (min === dr) { nx = 1; nz = 0; pen = dr + r; }
      else if (min === db) { nx = 0; nz = -1; pen = db + r; }
      else { nx = 0; nz = 1; pen = df + r; }
    }
    b.pos.x += nx * pen;
    b.pos.z += nz * pen;
    const vn = b.vel.x * nx + b.vel.z * nz;
    if (vn < 0) {
      const rest = 0.25 * b.restitution;
      b.vel.x -= (1 + rest) * vn * nx;
      b.vel.z -= (1 + rest) * vn * nz;
      const impact = -vn;
      if (impact > 1.0) this._emitImpact(b, impact * 0.85);
      // Косой удар подкручивает предмет.
      b.angVel.x += nz * impact * 0.25;
      b.angVel.z -= nx * impact * 0.25;
    }
    // Трение о стену.
    const tx = -nz, tz = nx;
    const vt = b.vel.x * tx + b.vel.z * tz;
    b.vel.x -= vt * tx * Math.min(1, 4 * h);
    b.vel.z -= vt * tz * Math.min(1, 4 * h);
  }
}
