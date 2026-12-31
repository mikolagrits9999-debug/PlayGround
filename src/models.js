import * as THREE from 'three';

/* ── Общие материалы для моделей ───────────────────────────── */
const M = {
  steel: new THREE.MeshStandardMaterial({ color: 0xaeb4b6, metalness: 0.9, roughness: 0.32 }),
  darkSteel: new THREE.MeshStandardMaterial({ color: 0x343a3d, metalness: 0.78, roughness: 0.42 }),
  blackPlastic: new THREE.MeshStandardMaterial({ color: 0x141716, metalness: 0.08, roughness: 0.55 }),
  redPlastic: new THREE.MeshStandardMaterial({ color: 0x9b2f22, metalness: 0.05, roughness: 0.55 }),
  yellow: new THREE.MeshStandardMaterial({ color: 0xc49a3b, metalness: 0.2, roughness: 0.5 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xb48b3f, metalness: 0.9, roughness: 0.3 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x68401f, metalness: 0.0, roughness: 0.68 }),
  woodDark: new THREE.MeshStandardMaterial({ color: 0x2c1d12, metalness: 0.0, roughness: 0.72 }),
  paper: new THREE.MeshStandardMaterial({ color: 0xd9cfb6, metalness: 0.0, roughness: 0.9 }),
  paperBright: new THREE.MeshStandardMaterial({ color: 0xe8e0ca, metalness: 0.0, roughness: 0.85 }),
  ink: new THREE.MeshStandardMaterial({ color: 0x233f86, metalness: 0.1, roughness: 0.55 }),
  inkDark: new THREE.MeshStandardMaterial({ color: 0x1a2a54, metalness: 0.1, roughness: 0.6 }),
  folder: new THREE.MeshStandardMaterial({ color: 0x6b2b23, metalness: 0.0, roughness: 0.82 }),
  glassLens: new THREE.MeshStandardMaterial({ color: 0xd9e4df, metalness: 0.2, roughness: 0.08, emissive: 0xffe6a8, emissiveIntensity: 0.9 }),
  glassDark: new THREE.MeshStandardMaterial({ color: 0x767c7c, metalness: 0.25, roughness: 0.14 }),
  blue: new THREE.MeshStandardMaterial({ color: 0x2a4a7a, metalness: 0.05, roughness: 0.65 }),
  photo: new THREE.MeshStandardMaterial({ color: 0x6f7d85, metalness: 0.0, roughness: 0.75 }),
};

function m(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function fitGroup(group, target = 1.0) {
  group.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(group);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const max = Math.max(size.x, size.y, size.z) || 1;
  const s = target / max;
  const wrapper = new THREE.Group();
  group.position.sub(center);
  wrapper.add(group);
  wrapper.scale.setScalar(s);
  wrapper.userData.size = size.clone().multiplyScalar(s);
  return wrapper;
}

/* ── 3D-модели предметов инвентаря (нормализованы в куб ~1) ── */
function buildPaperclip() {
  const g = new THREE.Group();
  const pts = [
    [0.32, -0.05, 0], [0.32, 0.38, 0], [0.12, 0.48, 0], [-0.16, 0.36, 0], [-0.16, -0.34, 0],
    [0.06, -0.44, 0], [0.22, -0.3, 0], [0.22, 0.25, 0], [0.02, 0.31, 0], [0.0, 0.02, 0], [0.12, -0.02, 0],
  ].map((p) => new THREE.Vector3(p[0] * 0.8, p[1] * 0.8, p[2]));
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.25);
  const tube = new THREE.TubeGeometry(curve, 96, 0.036, 8, false);
  g.add(m(tube, M.steel, 0, 0, 0, 0, 0, 0.2));
  return fitGroup(g);
}

function buildScrewdriver() {
  const g = new THREE.Group();
  // Рукоятка вдоль Z.
  g.add(m(new THREE.CylinderGeometry(0.13, 0.17, 0.58, 16), M.redPlastic, 0, 0, 0.32, Math.PI / 2));
  g.add(m(new THREE.CylinderGeometry(0.155, 0.155, 0.13, 16), M.blackPlastic, 0, 0, 0.1, Math.PI / 2));
  g.add(m(new THREE.CylinderGeometry(0.172, 0.172, 0.06, 16), M.blackPlastic, 0, 0, 0.52, Math.PI / 2));
  g.add(m(new THREE.SphereGeometry(0.14, 16, 10), M.redPlastic, 0, 0, 0.61));
  g.add(m(new THREE.CylinderGeometry(0.052, 0.052, 0.11, 14), M.darkSteel, 0, 0, 0.0, Math.PI / 2));
  g.add(m(new THREE.CylinderGeometry(0.034, 0.034, 0.62, 10), M.steel, 0, 0, -0.37, Math.PI / 2));
  g.add(m(new THREE.BoxGeometry(0.115, 0.018, 0.15), M.darkSteel, 0, 0, -0.7));
  return fitGroup(g);
}

function buildBattery() {
  const g = new THREE.Group();
  g.add(m(new THREE.CylinderGeometry(0.22, 0.22, 0.62, 24), M.blackPlastic));
  g.add(m(new THREE.CylinderGeometry(0.225, 0.225, 0.2, 24), M.yellow, 0, 0.06, 0));
  g.add(m(new THREE.CylinderGeometry(0.224, 0.224, 0.045, 24), M.steel, 0, 0.24, 0));
  g.add(m(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 18), M.brass, 0, 0.36, 0));
  g.add(m(new THREE.CylinderGeometry(0.225, 0.225, 0.04, 24), M.steel, 0, -0.27, 0));
  return fitGroup(g);
}

function buildFlashlight(working) {
  const g = new THREE.Group();
  g.add(m(new THREE.CylinderGeometry(0.125, 0.14, 0.62, 20), working ? M.darkSteel : M.blackPlastic, 0, 0, 0.14, Math.PI / 2));
  for (let i = 0; i < 3; i++) {
    g.add(m(new THREE.CylinderGeometry(0.15, 0.15, 0.035, 20), M.blackPlastic, 0, 0, -0.02 + i * 0.12, Math.PI / 2));
  }
  g.add(m(new THREE.CylinderGeometry(0.205, 0.14, 0.24, 24), working ? M.darkSteel : M.blackPlastic, 0, 0, -0.3, Math.PI / 2));
  g.add(m(new THREE.CylinderGeometry(0.165, 0.165, 0.04, 24), M.redPlastic, 0, 0, 0.46, Math.PI / 2));
  const lens = m(new THREE.CylinderGeometry(0.19, 0.19, 0.025, 24), working ? M.glassLens : M.glassDark, 0, 0, -0.425, Math.PI / 2);
  g.add(lens);
  if (!working) {
    // Трещина на стекле.
    const crackMat = new THREE.MeshBasicMaterial({ color: 0x111514 });
    g.add(m(new THREE.BoxGeometry(0.02, 0.27, 0.01), crackMat, 0.01, 0, -0.442, 0, 0, 0.5));
    g.add(m(new THREE.BoxGeometry(0.015, 0.18, 0.01), crackMat, -0.03, 0.03, -0.442, 0, 0, -0.7));
  }
  const ring = m(new THREE.TorusGeometry(0.205, 0.017, 8, 28), M.steel, 0, 0, -0.4);
  g.add(ring);
  return fitGroup(g);
}

function buildPass(stamped) {
  const g = new THREE.Group();
  g.add(m(new THREE.BoxGeometry(0.96, 0.6, 0.036), M.paperBright));
  g.add(m(new THREE.BoxGeometry(0.965, 0.11, 0.04), stamped ? M.blue : M.folder, 0, 0.225, 0));
  // Фото.
  g.add(m(new THREE.BoxGeometry(0.2, 0.26, 0.01), M.photo, -0.31, 0.0, 0.024));
  g.add(m(new THREE.CylinderGeometry(0.048, 0.048, 0.012, 16), M.wood, -0.31, 0.045, 0.03, Math.PI / 2));
  g.add(m(new THREE.BoxGeometry(0.12, 0.075, 0.012), M.blue, -0.31, -0.06, 0.03));
  // Строки.
  for (let i = 0; i < 5; i++) {
    g.add(m(new THREE.BoxGeometry(0.34 - (i % 2) * 0.07, 0.022, 0.009), M.darkSteel, 0.2, 0.12 - i * 0.075, 0.023));
  }
  // Линия отрыва.
  g.add(m(new THREE.BoxGeometry(0.012, 0.42, 0.008), M.paper, 0.11, -0.02, 0.025));
  if (stamped) {
    const ring = m(new THREE.TorusGeometry(0.13, 0.019, 10, 32), M.ink, 0.27, -0.09, 0.032, 0, 0, 0.25);
    g.add(ring);
    g.add(m(new THREE.TorusGeometry(0.085, 0.011, 8, 28), M.ink, 0.27, -0.09, 0.032, 0, 0, 0.25));
    g.add(m(new THREE.BoxGeometry(0.17, 0.025, 0.01), M.ink, 0.27, -0.085, 0.034, 0, 0, 0.25));
    g.add(m(new THREE.BoxGeometry(0.02, 0.14, 0.01), M.ink, 0.27, -0.09, 0.034, 0, 0, 0.25));
  }
  return fitGroup(g);
}

function buildStamp(inked) {
  const g = new THREE.Group();
  const padMat = inked ? M.ink : M.darkSteel;
  g.add(m(new THREE.BoxGeometry(0.56, 0.12, 0.34), padMat, 0, -0.36, 0));
  g.add(m(new THREE.BoxGeometry(0.6, 0.07, 0.38), M.wood, 0, -0.285, 0));
  g.add(m(new THREE.CylinderGeometry(0.12, 0.16, 0.18, 18), M.wood, 0, -0.16, 0));
  g.add(m(new THREE.CylinderGeometry(0.075, 0.1, 0.32, 16), M.wood, 0, 0.06, 0));
  g.add(m(new THREE.SphereGeometry(0.16, 20, 14), M.wood, 0, 0.3, 0));
  if (inked) {
    g.add(m(new THREE.BoxGeometry(0.58, 0.025, 0.36), M.ink, 0, -0.43, 0));
  }
  return fitGroup(g);
}

function buildInkPad() {
  const g = new THREE.Group();
  g.add(m(new THREE.BoxGeometry(0.86, 0.16, 0.6), M.darkSteel));
  g.add(m(new THREE.BoxGeometry(0.88, 0.07, 0.62), M.woodDark, 0, -0.08, 0));
  g.add(m(new THREE.BoxGeometry(0.72, 0.035, 0.46), M.ink, 0, 0.095, 0));
  // Приоткрытая крышка.
  g.add(m(new THREE.BoxGeometry(0.86, 0.045, 0.6), M.darkSteel, 0, 0.34, -0.31, -1.15, 0, 0));
  return fitGroup(g);
}

function buildDossier() {
  const g = new THREE.Group();
  g.add(m(new THREE.BoxGeometry(0.96, 0.68, 0.085), M.folder));
  // Бумаги внутри.
  g.add(m(new THREE.BoxGeometry(0.86, 0.6, 0.04), M.paper, 0.02, -0.015, 0.052));
  g.add(m(new THREE.BoxGeometry(0.8, 0.57, 0.035), M.paperBright, -0.01, -0.03, 0.062));
  // Корешок и завязки.
  g.add(m(new THREE.BoxGeometry(0.055, 0.69, 0.1), M.woodDark, -0.46, 0, 0));
  g.add(m(new THREE.TorusGeometry(0.055, 0.014, 8, 18), M.paper, 0.18, 0.14, 0.105, 0, 0, 0.6));
  g.add(m(new THREE.TorusGeometry(0.055, 0.014, 8, 18), M.paper, 0.18, 0.14, 0.108, 0, 0, -0.6));
  // Наклейка.
  g.add(m(new THREE.BoxGeometry(0.42, 0.2, 0.018), M.paperBright, 0.14, -0.08, 0.088));
  g.add(m(new THREE.BoxGeometry(0.3, 0.027, 0.008), M.folder, 0.14, -0.045, 0.1));
  g.add(m(new THREE.BoxGeometry(0.24, 0.023, 0.008), M.folder, 0.11, -0.1, 0.1));
  g.add(m(new THREE.BoxGeometry(0.14, 0.02, 0.008), M.ink, 0.06, -0.145, 0.1));
  return fitGroup(g);
}

function buildKey() {
  const g = new THREE.Group();
  g.add(m(new THREE.TorusGeometry(0.2, 0.055, 10, 28), M.brass, -0.34, 0, 0));
  g.add(m(new THREE.TorusGeometry(0.08, 0.035, 8, 18), M.darkSteel, -0.34, 0, 0.005));
  g.add(m(new THREE.BoxGeometry(0.72, 0.095, 0.075), M.brass, 0.14, 0, 0));
  g.add(m(new THREE.BoxGeometry(0.1, 0.2, 0.075), M.brass, 0.38, -0.12, 0));
  g.add(m(new THREE.BoxGeometry(0.07, 0.14, 0.075), M.brass, 0.24, -0.09, 0));
  g.add(m(new THREE.BoxGeometry(0.075, 0.18, 0.075), M.brass, 0.46, -0.11, 0));
  return fitGroup(g);
}

function buildCrowbar() {
  const g = new THREE.Group();
  const pts = [
    new THREE.Vector3(-0.06, 0.62, 0),
    new THREE.Vector3(-0.02, 0.45, 0),
    new THREE.Vector3(0.075, 0.3, 0),
    new THREE.Vector3(0.07, 0.05, 0),
    new THREE.Vector3(0.02, -0.25, 0),
    new THREE.Vector3(-0.06, -0.55, 0),
    new THREE.Vector3(-0.18, -0.64, 0),
  ];
  const curve = new THREE.CatmullRomCurve3(pts);
  const tube = new THREE.TubeGeometry(curve, 64, 0.06, 10, false);
  const bar = new THREE.Mesh(tube, M.darkSteel);
  bar.castShadow = true;
  bar.receiveShadow = true;
  g.add(bar);
  // Красная обмотка посередине.
  g.add(m(new THREE.CylinderGeometry(0.067, 0.067, 0.24, 12), M.redPlastic, 0.065, 0.12, 0, 0, 0, -0.03));
  // Плоская лопатка на конце.
  g.add(m(new THREE.BoxGeometry(0.16, 0.12, 0.055), M.darkSteel, -0.22, -0.64, 0, 0, 0, -0.6));
  return fitGroup(g);
}

export function createItemModel(id) {
  let g;
  switch (id) {
    case 'paperclip': g = buildPaperclip(); break;
    case 'screwdriver': g = buildScrewdriver(); break;
    case 'battery': g = buildBattery(); break;
    case 'flashlight_broken': g = buildFlashlight(false); break;
    case 'flashlight': g = buildFlashlight(true); break;
    case 'pass_blank': g = buildPass(false); break;
    case 'pass': g = buildPass(true); break;
    case 'stamp': g = buildStamp(false); break;
    case 'stamp_inked': g = buildStamp(true); break;
    case 'ink_pad': g = buildInkPad(); break;
    case 'dossier': g = buildDossier(); break;
    case 'back_key': g = buildKey(); break;
    case 'crowbar': g = buildCrowbar(); break;
    default: g = new THREE.Group();
  }
  g.name = `item_${id}`;
  return g;
}

/* ── Рука от первого лица ───────────────────────────────────── */
function cylinderBetween(a, b, radius, mat, radial = 12) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CapsuleGeometry(radius, Math.max(0.01, len - radius * 2), 4, radial);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  return mesh;
}

export function createHandRig() {
  const rig = new THREE.Group();
  rig.name = 'handRig';
  const holder = new THREE.Group();
  holder.name = 'handHolder';
  holder.position.set(0.34, -0.31, -0.58);
  rig.add(holder);

  const skin = new THREE.MeshStandardMaterial({
    color: 0xbf8f72, roughness: 0.62, metalness: 0.0, emissive: 0x2a140b, emissiveIntensity: 0.32,
  });
  const skinDark = new THREE.MeshStandardMaterial({
    color: 0xaa7b60, roughness: 0.68, metalness: 0.0, emissive: 0x24110a, emissiveIntensity: 0.32,
  });
  const sleeve = new THREE.MeshStandardMaterial({ color: 0x2a332c, roughness: 0.9, metalness: 0.0 });
  const cuff = new THREE.MeshStandardMaterial({ color: 0x1c231e, roughness: 0.95, metalness: 0.0 });

  // Предплечье уходит вниз-вправо к камере.
  holder.add(cylinderBetween(new THREE.Vector3(0.015, -0.02, 0.025), new THREE.Vector3(0.17, -0.28, 0.52), 0.072, sleeve, 14));
  holder.add(cylinderBetween(new THREE.Vector3(0.0, -0.005, 0.015), new THREE.Vector3(0.035, -0.065, 0.125), 0.076, cuff, 14));

  // Ладонь.
  const palm = m(new THREE.SphereGeometry(0.07, 20, 14), skin, -0.01, -0.005, -0.025);
  palm.scale.set(1.12, 1.08, 0.66);
  holder.add(palm);
  // Подушечка большого пальца.
  const thenar = m(new THREE.SphereGeometry(0.048, 16, 12), skin, -0.062, -0.022, -0.045);
  thenar.scale.set(1.0, 1.1, 0.8);
  holder.add(thenar);

  // Четыре пальца, обхватывающие предмет слева.
  const fingerY = [0.038, 0.012, -0.014, -0.04];
  const fingerLen = [0.062, 0.07, 0.068, 0.056];
  const fingers = [];
  fingerY.forEach((y, i) => {
    const g = new THREE.Group();
    const len = fingerLen[i];
    // основная фаланга идёт от ладони влево-вперёд
    const seg1 = m(new THREE.CapsuleGeometry(0.0185, len, 4, 8), skin, -len * 0.5 - 0.012, 0, 0);
    seg1.rotation.z = Math.PI / 2;
    g.add(seg1);
    // кончик загибается вперёд (от камеры) и немного вверх.
    const tip = m(new THREE.CapsuleGeometry(0.0165, 0.042, 4, 8), skinDark, -len - 0.028, 0.004, -0.024);
    tip.rotation.set(0.75, 0.3, 1.25);
    g.add(tip);
    g.position.set(0.015, y, -0.03 - i * 0.004);
    g.rotation.z = (i - 1.5) * 0.05;
    g.userData.baseY = y;
    g.userData.index = i;
    holder.add(g);
    fingers.push(g);
  });

  // Большой палец снизу-слева, обхватывает предмет.
  const thumb = new THREE.Group();
  const t1 = m(new THREE.CapsuleGeometry(0.024, 0.06, 4, 10), skin, 0, 0, 0);
  t1.rotation.z = 1.15;
  thumb.add(t1);
  const t2 = m(new THREE.CapsuleGeometry(0.021, 0.045, 4, 10), skinDark, 0.043, 0.035, -0.006);
  t2.rotation.z = 0.45;
  thumb.add(t2);
  thumb.position.set(-0.072, -0.036, -0.06);
  holder.add(thumb);

  // Точка крепления предмета.
  const itemMount = new THREE.Group();
  itemMount.position.set(0.0, 0.105, -0.105);
  itemMount.rotation.set(0.08, 0.28, 0.02);
  holder.add(itemMount);

  // Мягкая подсветка руки, чтобы она читалась в тёмных комнатах.
  const handLight = new THREE.PointLight(0xffd8b4, 0.55, 1.4, 2);
  handLight.position.set(0.25, -0.15, -0.22);
  rig.add(handLight);

  rig.userData = { holder, itemMount, fingers, thumb, handLight, pulse: 0, swayX: 0, swayY: 0, lower: 1 };
  // Старт: рука опущена.
  rig.position.y = -0.46;
  rig.visible = false;
  return rig;
}

const HAND_BASE = new THREE.Vector3(0.34, -0.31, -0.58);

export function updateHandRig(rig, dt, { hasItem, bob = 0, swayX = 0, swayY = 0 }) {
  const u = rig.userData;
  const targetLower = hasItem ? 0 : 1;
  u.lower += (targetLower - u.lower) * Math.min(1, dt * (hasItem ? 9 : 7));
  const lower = u.lower * u.lower * (3 - 2 * u.lower);
  rig.position.y = -0.46 * lower;
  rig.visible = u.lower < 0.97;
  if (!rig.visible) return;

  u.pulse = Math.max(0, u.pulse - dt * 3.6);
  const p = Math.sin((1 - u.pulse) * Math.PI) * u.pulse;
  u.swayX += (swayX - u.swayX) * Math.min(1, dt * 8);
  u.swayY += (swayY - u.swayY) * Math.min(1, dt * 8);

  const h = u.holder;
  h.position.set(
    HAND_BASE.x + u.swayX * 0.03 + bob * 0.008,
    HAND_BASE.y + u.swayY * 0.022 + Math.sin(bob) * 0.009 + p * 0.045,
    HAND_BASE.z - p * 0.07,
  );
  h.rotation.set(
    -0.05 + u.swayY * 0.1 - p * 0.22,
    0.1 + u.swayX * 0.12,
    -0.08 - bob * 0.02,
  );
  // Лёгкое сжатие пальцев при выборе/использовании.
  u.fingers.forEach((f, i) => {
    f.position.y = f.userData.baseY + Math.sin(bob * 1.4 + i) * 0.002 - p * 0.006;
  });
}

/* ── Гуманоиды: охрана и посетитель ─────────────────────────── */
const SKIN_MATS = [0xc4987a, 0xb98a6b, 0xcaa184].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.72 }));

export function createHumanoid({
  coat = 0x3d4739,
  pants = 0x232927,
  skin = 0,
  cap = true,
  capColor = 0x2f3a31,
  hasFlashlight = true,
  visitor = false,
  scarf = false,
  sleeveStripe = false,
} = {}) {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const coatMat = new THREE.MeshStandardMaterial({ color: coat, roughness: 0.88, metalness: 0.0 });
  const coatDark = new THREE.MeshStandardMaterial({ color: new THREE.Color(coat).multiplyScalar(0.74), roughness: 0.9 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pants, roughness: 0.9 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x101211, roughness: 0.55, metalness: 0.1 });
  const skinMat = SKIN_MATS[skin % SKIN_MATS.length];
  const capMat = new THREE.MeshStandardMaterial({ color: capColor, roughness: 0.8 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x0a0c0b, roughness: 0.9 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x9a9070, roughness: 0.4, metalness: 0.75 });
  const leather = new THREE.MeshStandardMaterial({ color: 0x1b1713, roughness: 0.6 });

  // Ноги.
  const mkLeg = (side) => {
    const leg = new THREE.Group();
    leg.position.set(side * 0.11, 0.92, 0);
    const geo = new THREE.CapsuleGeometry(0.082, 0.63, 5, 10);
    leg.add(m(geo, pantsMat, 0, -0.39, 0));
    leg.add(m(new THREE.BoxGeometry(0.15, 0.095, 0.27), bootMat, 0, -0.865, -0.045));
    leg.add(m(new THREE.BoxGeometry(0.155, 0.03, 0.28), dark, 0, -0.915, -0.045));
    body.add(leg);
    return leg;
  };
  const leftLeg = mkLeg(-1);
  const rightLeg = mkLeg(1);

  // Торс.
  const torso = new THREE.Group();
  body.add(torso);
  const torsoGeo = new THREE.CapsuleGeometry(0.205, 0.27, 6, 14);
  const torsoMesh = m(torsoGeo, coatMat, 0, 1.2, 0);
  torsoMesh.scale.set(1.04, 1.0, 0.68);
  torso.add(torsoMesh);
  // Плечи и воротник.
  torso.add(m(new THREE.CapsuleGeometry(0.085, 0.34, 4, 10), coatMat, 0, 1.43, 0, 0, 0, Math.PI / 2));
  torso.add(m(new THREE.CylinderGeometry(0.105, 0.13, 0.11, 12), coatDark, 0, 1.51, 0));
  // Ремень.
  torso.add(m(new THREE.CylinderGeometry(0.212, 0.212, 0.075, 16), leather, 0, 0.955, 0)).children.at(-1).scale.set(1.02, 1, 0.69);
  torso.add(m(new THREE.BoxGeometry(0.075, 0.06, 0.025), metal, 0, 0.955, -0.154));
  if (!visitor) {
    // Погоны и нагрудный знак.
    torso.add(m(new THREE.BoxGeometry(0.13, 0.024, 0.1), capMat, -0.215, 1.475, 0));
    torso.add(m(new THREE.BoxGeometry(0.13, 0.024, 0.1), capMat, 0.215, 1.475, 0));
    torso.add(m(new THREE.BoxGeometry(0.085, 0.03, 0.012), metal, 0.125, 1.31, -0.142));
    torso.add(m(new THREE.BoxGeometry(0.13, 0.035, 0.014), coatDark, -0.115, 1.28, -0.142));
    // Пуговицы.
    for (let i = 0; i < 3; i++) torso.add(m(new THREE.SphereGeometry(0.013, 8, 6), metal, 0.0, 1.23 - i * 0.095, -0.146));
  } else {
    // Длинное пальто и шарф.
    const skirt = m(new THREE.CylinderGeometry(0.215, 0.255, 0.46, 14, 1, true), coatMat, 0, 0.73, 0);
    skirt.material.side = THREE.DoubleSide;
    torso.add(skirt);
    torso.add(m(new THREE.BoxGeometry(0.34, 0.05, 0.02), coatDark, 0, 1.15, -0.143));
    if (scarf) torso.add(m(new THREE.TorusGeometry(0.105, 0.036, 8, 20), new THREE.MeshStandardMaterial({ color: 0x78392f, roughness: 0.9 }), 0, 1.525, 0, Math.PI / 2));
  }

  // Голова.
  const head = new THREE.Group();
  head.position.set(0, 1.66, 0);
  torso.add(head);
  const skull = m(new THREE.SphereGeometry(0.142, 20, 16), skinMat, 0, 0, 0);
  skull.scale.set(0.95, 1.08, 0.96);
  head.add(skull);
  head.add(m(new THREE.CylinderGeometry(0.07, 0.085, 0.12, 12), skinMat, 0, -0.14, 0));
  // Черты лица (смотрят в -Z).
  head.add(m(new THREE.SphereGeometry(0.017, 8, 6), dark, -0.048, 0.022, -0.128));
  head.add(m(new THREE.SphereGeometry(0.017, 8, 6), dark, 0.048, 0.022, -0.128));
  head.add(m(new THREE.BoxGeometry(0.115, 0.018, 0.02), dark, 0, 0.062, -0.126));
  head.add(m(new THREE.ConeGeometry(0.022, 0.06, 8), skinMat, 0, -0.005, -0.148, -Math.PI / 2 + 0.25, 0, 0));
  head.add(m(new THREE.BoxGeometry(0.055, 0.014, 0.016), new THREE.MeshStandardMaterial({ color: 0x5a3a30, roughness: 0.85 }), 0, -0.062, -0.134));
  // Уши.
  head.add(m(new THREE.SphereGeometry(0.03, 8, 8), skinMat, -0.132, 0.0, 0.0)).children.at(-1).scale.set(0.5, 1, 0.8);
  head.add(m(new THREE.SphereGeometry(0.03, 8, 8), skinMat, 0.132, 0.0, 0.0)).children.at(-1).scale.set(0.5, 1, 0.8);

  if (visitor) {
    // Вязаная шапка.
    const beanie = m(new THREE.SphereGeometry(0.156, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), new THREE.MeshStandardMaterial({ color: 0x3d3a35, roughness: 0.96 }), 0, 0.035, 0.008);
    beanie.scale.set(0.98, 1.05, 1.0);
    head.add(beanie);
    head.add(m(new THREE.TorusGeometry(0.142, 0.028, 8, 22), new THREE.MeshStandardMaterial({ color: 0x4a463f, roughness: 0.96 }), 0, 0.035, 0.008, Math.PI / 2));
  } else if (cap) {
    // Фуражка.
    head.add(m(new THREE.CylinderGeometry(0.165, 0.145, 0.075, 20), capMat, 0, 0.125, 0.005));
    head.add(m(new THREE.CylinderGeometry(0.17, 0.17, 0.022, 20), coatDark, 0, 0.17, 0.005));
    const visor = m(new THREE.CylinderGeometry(0.13, 0.14, 0.022, 16, 1, false, -Math.PI * 0.5, Math.PI), coatDark, 0, 0.1, -0.135, 0.2, 0, 0);
    visor.scale.set(1.1, 1, 0.72);
    head.add(visor);
    head.add(m(new THREE.CylinderGeometry(0.03, 0.03, 0.028, 12), metal, 0, 0.13, -0.152, Math.PI / 2, 0, 0));
  } else {
    // Волосы.
    const hair = m(new THREE.SphereGeometry(0.149, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), new THREE.MeshStandardMaterial({ color: 0x261e18, roughness: 0.92 }), 0, 0.028, 0.008);
    hair.scale.set(0.98, 1.05, 1.0);
    head.add(hair);
  }

  // Руки.
  const mkArm = (side) => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.272, 1.405, 0);
    const upper = m(new THREE.CapsuleGeometry(0.066, 0.47, 5, 10), coatMat, 0, -0.295, 0);
    arm.add(upper);
    if (sleeveStripe) arm.add(m(new THREE.CylinderGeometry(0.07, 0.07, 0.035, 10), capMat, 0, -0.52, 0));
    const hand = m(new THREE.SphereGeometry(0.062, 12, 10), skinMat, 0, -0.605, 0);
    hand.scale.set(0.86, 1.05, 0.95);
    arm.add(hand);
    body.add(arm);
    return arm;
  };
  const leftArm = mkArm(-1);
  const rightArm = mkArm(1);

  // Фонарь в правой руке (свет добавляется в world/game).
  let torch = null;
  let torchLens = null;
  if (hasFlashlight) {
    torch = new THREE.Group();
    torch.position.set(0.0, -0.62, -0.05);
    torch.rotation.x = -Math.PI / 2; // цилиндр смотрит вперёд (-Z)
    torch.add(m(new THREE.CylinderGeometry(0.038, 0.042, 0.28, 12), M.blackPlastic, 0, 0, 0));
    torch.add(m(new THREE.CylinderGeometry(0.065, 0.045, 0.085, 14), M.darkSteel, 0, 0, -0.17));
    torchLens = m(new THREE.CylinderGeometry(0.058, 0.058, 0.016, 14), new THREE.MeshStandardMaterial({ color: 0xfff2cc, emissive: 0xffd89a, emissiveIntensity: 2.2, roughness: 0.3 }), 0, 0, -0.214);
    torch.add(torchLens);
    rightArm.add(torch);
  }

  group.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

  const rig = {
    group, body, torso, head, leftLeg, rightLeg, leftArm, rightArm, torch, torchLens,
    hasFlashlight, visitor, phase: Math.random() * 6.28, bob: 0,
  };
  return rig;
}

export function animateHumanoid(rig, dt, speed = 0, { lookYaw = 0, lookPitch = 0, idle = true } = {}) {
  rig.phase += speed * dt * 4.9 + (speed < 0.05 && idle ? dt * 0.4 : 0);
  const amp = speed > 0.08 ? Math.min(1, speed / 1.2) : 0;
  const s = Math.sin(rig.phase) * 0.52 * amp;
  rig.leftLeg.rotation.x = s;
  rig.rightLeg.rotation.x = -s;
  if (rig.hasFlashlight) {
    rig.leftArm.rotation.x = -s * 0.72;
    rig.leftArm.rotation.z = 0.06;
    rig.rightArm.rotation.x = -1.12 + Math.sin(rig.phase * 2) * 0.025;
    rig.rightArm.rotation.z = -0.14;
  } else {
    rig.leftArm.rotation.x = -s * 0.62;
    rig.rightArm.rotation.x = s * 0.62;
    rig.leftArm.rotation.z = 0.07;
    rig.rightArm.rotation.z = -0.07;
  }
  const bob = amp * Math.abs(Math.sin(rig.phase)) * 0.028;
  rig.body.position.y = bob;
  rig.torso.rotation.z = Math.sin(rig.phase) * 0.028 * amp;
  rig.torso.rotation.x = amp * 0.035;
  rig.head.rotation.y = lookYaw;
  rig.head.rotation.x = lookPitch;
  rig.head.position.y = 1.66 + (speed < 0.05 && idle ? Math.sin(rig.phase) * 0.003 : 0);
}

/* Посетитель в буфете: стоит, иногда переминаясь. */
export function poseVisitor(rig, t) {
  rig.body.position.y = Math.sin(t * 0.9) * 0.004;
  rig.leftArm.rotation.x = 0.06 + Math.sin(t * 0.5) * 0.025;
  rig.rightArm.rotation.x = -0.08 + Math.sin(t * 0.45 + 1.2) * 0.025;
  rig.leftArm.rotation.z = 0.1;
  rig.rightArm.rotation.z = -0.1;
  rig.head.rotation.y = Math.sin(t * 0.22) * 0.25;
  rig.head.rotation.x = Math.sin(t * 0.31) * 0.04;
}
