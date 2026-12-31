import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import '@fontsource/oswald/cyrillic-400.css';
import '@fontsource/oswald/cyrillic-500.css';
import '@fontsource/oswald/cyrillic-600.css';
import '@fontsource/oswald/cyrillic-700.css';
import '@fontsource/oswald/latin-400.css';
import '@fontsource/oswald/latin-500.css';
import '@fontsource/oswald/latin-600.css';
import '@fontsource/oswald/latin-700.css';
import '@fontsource/russo-one/cyrillic.css';
import '@fontsource/russo-one/latin.css';
import '@fontsource/pt-mono/cyrillic.css';
import '@fontsource/pt-mono/latin.css';
import './style.css';
import { ITEMS, findRecipe, ENDINGS } from './items.js';
import {
  createItemModel, createHandRig, updateHandRig, createHumanoid, animateHumanoid, poseVisitor,
} from './models.js';
import { PhysicsWorld } from './physics.js';
import { AudioEngine } from './audio.js';
import {
  createTextures, makeSignTexture, makePosterTexture, makePortraitTexture, canvasTexture,
} from './textures.js';
import { icon, UI_ICONS } from './icons.js';

/* ════════════════════════════════════════════════════════════
   УТИЛИТЫ
   ════════════════════════════════════════════════════════════ */
const $ = (id) => document.getElementById(id);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (cur, target, rate, dt) => cur + (target - cur) * (1 - Math.exp(-rate * dt));
const pad2 = (n) => String(n).padStart(2, '0');
const fmtTime = (sec) => `${pad2(Math.floor(sec / 60))}:${pad2(Math.floor(sec % 60))}`;
const fmtClock = (mins) => `${pad2(Math.floor(mins / 60) % 24)}:${pad2(mins % 60)}`;

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const wr = makeRng(20241);

function angleDelta(a, b) {
  return ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
}
function angleLerp(a, b, t) {
  return a + angleDelta(a, b) * Math.min(1, t);
}

function disposeObject(obj) {
  obj.traverse?.((o) => {
    if (o.isMesh || o.isPoints || o.isLine) {
      if (o.geometry) o.geometry.dispose();
    }
  });
}

/* Пересечение отрезка и AABB в плоскости XZ (метод плит). */
function segAABB(x0, z0, x1, z1, c) {
  const dx = x1 - x0;
  const dz = z1 - z0;
  let tmin = 0;
  let tmax = 1;
  if (Math.abs(dx) < 1e-8) {
    if (x0 < c.minX || x0 > c.maxX) return false;
  } else {
    let t1 = (c.minX - x0) / dx;
    let t2 = (c.maxX - x0) / dx;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return false;
  }
  if (Math.abs(dz) < 1e-8) {
    if (z0 < c.minZ || z0 > c.maxZ) return false;
  } else {
    let t1 = (c.minZ - z0) / dz;
    let t2 = (c.maxZ - z0) / dz;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return false;
  }
  return true;
}

/* ════════════════════════════════════════════════════════════
   DOM / НАСТРОЙКИ / СОХРАНЕНИЯ
   ════════════════════════════════════════════════════════════ */
const canvas = $('game-canvas');
const modalRoot = $('modal-root');
const isTouch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;

const LS_SETTINGS = 'pobeg_ttk_settings_v1';
const LS_SAVE = 'pobeg_ttk_save_v3';
const LS_META = 'pobeg_ttk_meta_v1';

const DEFAULT_SETTINGS = {
  sens: 1.0, master: 0.8, music: 0.65, quality: 'medium', grain: true, muted: false,
};
let settings = { ...DEFAULT_SETTINGS };
try {
  Object.assign(settings, JSON.parse(localStorage.getItem(LS_SETTINGS) || '{}'));
} catch { /* ignore */ }

let META = { endings: {}, caught: 0 };
try {
  Object.assign(META, JSON.parse(localStorage.getItem(LS_META) || '{}'));
} catch { /* ignore */ }
if (!META.endings) META.endings = {};

function saveSettings() {
  try { localStorage.setItem(LS_SETTINGS, JSON.stringify(settings)); } catch { /* ignore */ }
}
function saveMeta() {
  try { localStorage.setItem(LS_META, JSON.stringify(META)); } catch { /* ignore */ }
}

/* ════════════════════════════════════════════════════════════
   АУДИО
   ════════════════════════════════════════════════════════════ */
const audio = new AudioEngine();
let audioUnlocked = false;
let mode = 'boot'; // boot | menu | playing | ending
let modal = null;
let modalReturn = null;
let endingKind = null;

function tryUnlockAudio() {
  if (audioUnlocked || !audio) return;
  audio.unlock().then((ok) => {
    if (!ok) return;
    audioUnlocked = true;
    audio.setVolumes(settings.muted ? 0 : settings.master, settings.music);
    applyAudioMode(true);
  });
}

function applyAudioMode(force = false) {
  if (!audio.ctx) return;
  audio.setVolumes(settings.muted ? 0 : settings.master, settings.music);
  let m;
  if (settings.muted) m = 'off';
  else if (mode === 'menu' || mode === 'boot') m = 'menu';
  else if (mode === 'ending') m = endingKind === 'caught' ? 'caught' : 'ending';
  else if (modal) m = 'paused';
  else m = 'game';
  if (force) { audio.mode = m; audio._applyMusicTarget(true); } else audio.setMode(m);
}

/* ════════════════════════════════════════════════════════════
   РЕНДЕРЕР, СЦЕНА, КАМЕРА
   ════════════════════════════════════════════════════════════ */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setClearColor(0x040606, 1);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x040606);
scene.fog = new THREE.FogExp2(0x070a09, 0.04);

const camera = new THREE.PerspectiveCamera(72, 1, 0.045, 90);
camera.rotation.order = 'YXZ';
scene.add(camera);

const pmrem = new THREE.PMREMGenerator(renderer);
try {
  const envScene = new RoomEnvironment();
  const envRT = pmrem.fromScene(envScene, 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.16;
} catch { /* ignore */ }

scene.add(new THREE.HemisphereLight(0x4a5560, 0x0c0b09, 0.34));

/* ════════════════════════════════════════════════════════════
   МАТЕРИАЛЫ И ГЕОМЕТРИЯ
   ════════════════════════════════════════════════════════════ */
const T = createTextures();

function stdMat(tex, opts = {}) {
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0.02, ...opts });
}

const MATS = {
  plaster: stdMat(T.plaster, { roughness: 0.96 }),
  greenPanel: stdMat(T.greenPanel, { roughness: 0.78 }),
  lino: stdMat(T.lino, { roughness: 0.52 }),
  woodFloor: stdMat(T.woodFloor, { roughness: 0.68 }),
  concrete: stdMat(T.concrete, { roughness: 0.96 }),
  ceiling: stdMat(T.ceiling, { roughness: 0.97 }),
  trim: stdMat(T.woodDark, { roughness: 0.7 }),
  wood: stdMat(T.wood, { roughness: 0.7 }),
  woodDark: stdMat(T.woodDark, { roughness: 0.72 }),
  woodLight: stdMat(T.woodLight, { roughness: 0.7 }),
  metal: stdMat(T.metal, { roughness: 0.5, metalness: 0.5 }),
  metalLight: stdMat(T.metalLight, { roughness: 0.45, metalness: 0.55 }),
  metalDark: stdMat(T.metalDark, { roughness: 0.6, metalness: 0.45 }),
  rust: stdMat(T.rust, { roughness: 0.86, metalness: 0.2 }),
  fabricGreen: stdMat(T.fabricGreen, { roughness: 0.95 }),
  fabricBrown: stdMat(T.fabricBrown, { roughness: 0.95 }),
  fabricBlue: stdMat(T.fabricBlue, { roughness: 0.95 }),
  fabricRed: stdMat(T.fabricRed, { roughness: 0.95 }),
  cardboard: stdMat(T.cardboard, { roughness: 0.95 }),
  checker: stdMat(T.checker, { roughness: 0.5 }),
  rug: stdMat(T.rug, { roughness: 0.98 }),
  doorGreen: stdMat(T.wood, { roughness: 0.68, color: 0x7d8a74 }),
  doorWood: stdMat(T.wood, { roughness: 0.66, color: 0x9b7752 }),
  doorMetal: stdMat(T.metal, { roughness: 0.55, metalness: 0.45, color: 0x78827c }),
  doorRust: stdMat(T.rust, { roughness: 0.8, metalness: 0.3, color: 0x8b8676 }),
  white: new THREE.MeshStandardMaterial({ color: 0xcfc9b8, roughness: 0.8 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x101312, roughness: 0.9 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xb18b43, roughness: 0.35, metalness: 0.85 }),
  black: new THREE.MeshStandardMaterial({ color: 0x0c0e0d, roughness: 0.6 }),
  redGlow: new THREE.MeshStandardMaterial({ color: 0x7a1d13, emissive: 0xd23c2a, emissiveIntensity: 1.6, roughness: 0.5 }),
  greenGlow: new THREE.MeshStandardMaterial({ color: 0x235c36, emissive: 0x4fe08a, emissiveIntensity: 1.8, roughness: 0.5 }),
  paper: new THREE.MeshStandardMaterial({ color: 0xd5ccb5, roughness: 0.92 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x8fa8ad, roughness: 0.12, metalness: 0.25, transparent: true, opacity: 0.32 }),
};

/* Коробка с UV, замощёнными в метрах (tile — размер тайла в метрах). */
function uvBox(w, h, d, tile = 2.0) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) {
    const [su, sv] = dims[f];
    for (let i = f * 4; i < f * 4 + 4; i++) {
      uv.setXY(i, uv.getX(i) * su / tile, uv.getY(i) * sv / tile);
    }
  }
  uv.needsUpdate = true;
  return g;
}

function meshBox(parent, w, h, d, mat, x, y, z, tile = 0, opts = {}) {
  const geo = tile ? uvBox(w, h, d, tile) : new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  if (opts.rx) mesh.rotation.x = opts.rx;
  if (opts.ry) mesh.rotation.y = opts.ry;
  if (opts.rz) mesh.rotation.z = opts.rz;
  mesh.castShadow = opts.cast !== false;
  mesh.receiveShadow = opts.receive !== false;
  parent.add(mesh);
  return mesh;
}

function meshCyl(parent, rt, rb, h, mat, x, y, z, seg = 14, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, !!opts.open), mat);
  mesh.position.set(x, y, z);
  if (opts.rx) mesh.rotation.x = opts.rx;
  if (opts.ry) mesh.rotation.y = opts.ry;
  if (opts.rz) mesh.rotation.z = opts.rz;
  mesh.castShadow = opts.cast !== false;
  mesh.receiveShadow = opts.receive !== false;
  parent.add(mesh);
  return mesh;
}

/* Плоскость с произвольной текстурой (постер, табличка, окно). */
function texPlane(parent, w, h, matOrTex, x, y, z, ry = 0, opts = {}) {
  const mat = matOrTex.isMaterial ? matOrTex : new THREE.MeshStandardMaterial({
    map: matOrTex, roughness: opts.roughness ?? 0.86, metalness: 0.0,
    emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.emissiveIntensity ?? 0,
    emissiveMap: opts.emissiveMap ?? null, side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
    transparent: !!opts.transparent, toneMapped: opts.toneMapped ?? true,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = ry;
  if (opts.rx) mesh.rotation.x = opts.rx;
  mesh.receiveShadow = opts.receive ?? true;
  mesh.castShadow = false;
  if (opts.renderOrder !== undefined) mesh.renderOrder = opts.renderOrder;
  parent.add(mesh);
  return mesh;
}

/* ════════════════════════════════════════════════════════════
   КОЛЛАЙДЕРЫ И КАРТА ПОМЕЩЕНИЙ
   ════════════════════════════════════════════════════════════ */
const playerColliders = [];
const physics = new PhysicsWorld();
const guards = [];
const lamps = [];
const DOORS = [];
const PICKUPS = [];
const interactables = [];
const pickupVisuals = [];
const phoneState = { ringing: false, duration: 0, timer: 16, lampMat: null, pos: new THREE.Vector3(1.85, 1.5, 1.42) };

const WALL_H = 3.0;
const DOOR_H = 2.22;
const DOOR_W = 1.06;
const START = { x: -7.2, z: 3.6, yaw: 0, pitch: -0.02 };

const ROOM_DEFS = [
  { id: 'waiting', name: 'КОМНАТА ОЖИДАНИЯ', bounds: [-10, 1.6, -4, 7.8], surface: 'tile' },
  { id: 'archive', name: 'АРХИВ', bounds: [-4, 1.6, 2, 7.8], surface: 'wood' },
  { id: 'break', name: 'БУФЕТ', bounds: [2, 1.6, 10, 7.8], surface: 'tile' },
  { id: 'duty', name: 'ДЕЖУРКА', bounds: [-10, -7.8, -4, -1.6], surface: 'tile' },
  { id: 'storage', name: 'СКЛАД', bounds: [-4, -7.8, 2, -1.6], surface: 'concrete' },
  { id: 'hall', name: 'ВЕСТИБЮЛЬ', bounds: [2, -7.8, 10, -1.6], surface: 'tile' },
  { id: 'corridor', name: 'КОРИДОР', bounds: [-10, -1.6, 10, 1.6], surface: 'tile' },
];
function roomAt(x, z) {
  for (const r of ROOM_DEFS) {
    const b = r.bounds;
    if (x >= b[0] && x <= b[2] && z >= b[1] && z <= b[3]) return r;
  }
  return ROOM_DEFS[6];
}

function addStaticCollider(cx, cz, w, d, height, opts = {}) {
  const c = {
    minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2,
    cover: !!opts.cover, sight: !!opts.sight, active: opts.active || null,
  };
  playerColliders.push(c);
  if (height > 0) {
    physics.statics.push({
      minX: c.minX, maxX: c.maxX, minZ: c.minZ, maxZ: c.maxZ, minY: opts.yMin || 0, maxY: height,
    });
  }
  return c;
}

function losBlocked(ax, az, bx, bz, crouchedHide = false) {
  for (const c of playerColliders) {
    if (!c.sight && !(crouchedHide && c.cover)) continue;
    if (c.active && !c.active()) continue;
    if (segAABB(ax, az, bx, bz, c)) return true;
  }
  return false;
}

function coverBetween(ax, az, bx, bz) {
  for (const c of playerColliders) {
    if (!c.cover) continue;
    if (c.active && !c.active()) continue;
    if (segAABB(ax, az, bx, bz, c)) return true;
  }
  return false;
}

/* ════════════════════════════════════════════════════════════
   АРХИТЕКТУРА: СТЕНЫ, ПОЛЫ, ПОТОЛОК
   ════════════════════════════════════════════════════════════ */
function addWallSpanX(z, a, b) {
  const w = b - a;
  const cx = (a + b) / 2;
  meshBox(scene, w, WALL_H, 0.18, MATS.plaster, cx, WALL_H / 2, z, 2.3);
  meshBox(scene, w, 1.34, 0.028, MATS.greenPanel, cx, 0.67, z + 0.104, 1.7, { cast: false });
  meshBox(scene, w, 1.34, 0.028, MATS.greenPanel, cx, 0.67, z - 0.104, 1.7, { cast: false });
  meshBox(scene, w + 0.02, 0.07, 0.045, MATS.trim, cx, 1.375, z + 0.115, 1.0, { cast: false });
  meshBox(scene, w + 0.02, 0.07, 0.045, MATS.trim, cx, 1.375, z - 0.115, 1.0, { cast: false });
  meshBox(scene, w, 0.1, 0.035, MATS.trim, cx, 0.05, z + 0.11, 1.0, { cast: false });
  meshBox(scene, w, 0.1, 0.035, MATS.trim, cx, 0.05, z - 0.11, 1.0, { cast: false });
  addStaticCollider(cx, z, w, 0.18, WALL_H, { sight: true });
}

function addLintelX(z, a, b, h) {
  const w = b - a;
  const cx = (a + b) / 2;
  const lh = WALL_H - h;
  meshBox(scene, w, lh, 0.18, MATS.plaster, cx, h + lh / 2, z, 2.3);
  meshBox(scene, w, 0.06, 0.24, MATS.trim, cx, h - 0.01, z, 1.0, { cast: false });
}

function buildWallX(z, x0, x1, gaps = []) {
  const sorted = [...gaps].sort((p, q) => p.x - q.x);
  let cur = x0;
  for (const g of sorted) {
    const a = g.x - g.w / 2;
    const b = g.x + g.w / 2;
    if (a - cur > 0.01) addWallSpanX(z, cur, a);
    addLintelX(z, a, b, g.h ?? DOOR_H);
    cur = b;
  }
  if (x1 - cur > 0.01) addWallSpanX(z, cur, x1);
}

function addWallSpanZ(x, a, b) {
  const d = b - a;
  const cz = (a + b) / 2;
  meshBox(scene, 0.18, WALL_H, d, MATS.plaster, x, WALL_H / 2, cz, 2.3);
  meshBox(scene, 0.028, 1.34, d, MATS.greenPanel, x + 0.104, 0.67, cz, 1.7, { cast: false });
  meshBox(scene, 0.028, 1.34, d, MATS.greenPanel, x - 0.104, 0.67, cz, 1.7, { cast: false });
  meshBox(scene, 0.045, 0.07, d + 0.02, MATS.trim, x + 0.115, 1.375, cz, 1.0, { cast: false });
  meshBox(scene, 0.045, 0.07, d + 0.02, MATS.trim, x - 0.115, 1.375, cz, 1.0, { cast: false });
  meshBox(scene, 0.035, 0.1, d, MATS.trim, x + 0.11, 0.05, cz, 1.0, { cast: false });
  meshBox(scene, 0.035, 0.1, d, MATS.trim, x - 0.11, 0.05, cz, 1.0, { cast: false });
  addStaticCollider(x, cz, 0.18, d, WALL_H, { sight: true });
}

function addLintelZ(x, a, b, h) {
  const d = b - a;
  const cz = (a + b) / 2;
  const lh = WALL_H - h;
  meshBox(scene, 0.18, lh, d, MATS.plaster, x, h + lh / 2, cz, 2.3);
  meshBox(scene, 0.24, 0.06, d, MATS.trim, x, h - 0.01, cz, 1.0, { cast: false });
}

function buildWallZ(x, z0, z1, gaps = []) {
  const sorted = [...gaps].sort((p, q) => p.z - q.z);
  let cur = z0;
  for (const g of sorted) {
    const a = g.z - g.w / 2;
    const b = g.z + g.w / 2;
    if (a - cur > 0.01) addWallSpanZ(x, cur, a);
    addLintelZ(x, a, b, g.h ?? DOOR_H);
    cur = b;
  }
  if (z1 - cur > 0.01) addWallSpanZ(x, cur, z1);
}

function addFloor(x0, x1, z0, z1, mat, tile = 2.0) {
  const w = x1 - x0;
  const d = z1 - z0;
  const m = meshBox(scene, w, 0.1, d, mat, (x0 + x1) / 2, -0.05, (z0 + z1) / 2, tile, { cast: false });
  m.receiveShadow = true;
  return m;
}

function buildShell() {
  // Полы.
  addFloor(-10, 10, -1.6, 1.6, MATS.lino, 2.2);
  addFloor(-10, -4, 1.6, 7.8, MATS.lino, 2.0);
  addFloor(-4, 2, 1.6, 7.8, MATS.woodFloor, 1.9);
  addFloor(2, 10, 1.6, 7.8, MATS.lino, 2.0);
  addFloor(-10, -4, -7.8, -1.6, MATS.lino, 2.0);
  addFloor(-4, 2, -7.8, -1.6, MATS.concrete, 2.4);
  addFloor(2, 10, -7.8, -1.6, MATS.checker, 2.0);

  // Потолок.
  meshBox(scene, 20.4, 0.1, 15.8, MATS.ceiling, 0, WALL_H + 0.05, 0, 2.6, { cast: false });

  // Наружные стены.
  buildWallZ(-10, -7.8, 7.8);
  buildWallZ(10, -7.8, 7.8);
  buildWallX(7.8, -10, 10);
  buildWallX(-7.8, -10, 10, [{ x: -1, w: 0.98, h: 2.15 }, { x: 6, w: 1.76, h: 2.36 }]);

  // Стены коридора с дверными проёмами.
  const gaps = [{ x: -7, w: DOOR_W }, { x: -1, w: DOOR_W }, { x: 6, w: DOOR_W }];
  buildWallX(1.6, -10, 10, gaps);
  buildWallX(-1.6, -10, 10, gaps);

  // Перегородки между комнатами.
  buildWallZ(-4, 1.6, 7.8);
  buildWallZ(2, 1.6, 7.8);
  buildWallZ(-4, -7.8, -1.6);
  buildWallZ(2, -7.8, -1.6);

  // Плинтусы в коридоре (декоративные).
  meshBox(scene, 19.6, 0.09, 0.03, MATS.trim, 0, 0.045, 1.49, 1.0, { cast: false });
  meshBox(scene, 19.6, 0.09, 0.03, MATS.trim, 0, 0.045, -1.49, 1.0, { cast: false });
}

/* ════════════════════════════════════════════════════════════
   ДВЕРИ, ОКНА, ПОСТЕРЫ, ЛАМПЫ
   ════════════════════════════════════════════════════════════ */
function makeDoor(cfg) {
  const w = cfg.w ?? DOOR_W;
  const h = (cfg.h ?? DOOR_H) - 0.06;
  const d = {
    id: cfg.id, x: cfg.x, z: cfg.z, w, h,
    openDir: cfg.openDir ?? 1, openAmt: 0, target: 0,
    unlocked: cfg.locked !== true, unlockDefault: cfg.locked !== true,
    lockType: cfg.lockType || null, label: cfg.label, autoClose: 0, group: null, col: null,
  };
  const frameMat = cfg.metal ? MATS.metalDark : MATS.trim;
  meshBox(scene, 0.085, DOOR_H + 0.02, 0.3, frameMat, cfg.x - w / 2 - 0.035, DOOR_H / 2, cfg.z, 1.2);
  meshBox(scene, 0.085, DOOR_H + 0.02, 0.3, frameMat, cfg.x + w / 2 + 0.035, DOOR_H / 2, cfg.z, 1.2);
  meshBox(scene, w + 0.17, 0.085, 0.3, frameMat, cfg.x, DOOR_H + 0.035, cfg.z, 1.2);

  const g = new THREE.Group();
  g.position.set(cfg.x - w / 2 + 0.045, 0, cfg.z);
  scene.add(g);
  const pw = w - 0.09;
  const mat = cfg.metal ? MATS.doorMetal : (cfg.mat || MATS.doorGreen);
  meshBox(g, pw, h, 0.055, mat, pw / 2, 0.02 + h / 2, 0, 1.3);
  // Филенки.
  const inset = cfg.metal ? MATS.metalDark : MATS.woodDark;
  meshBox(g, pw * 0.6, 0.72, 0.012, inset, pw / 2, 0.02 + h * 0.73, 0.033, 0.8, { cast: false });
  meshBox(g, pw * 0.6, 0.72, 0.012, inset, pw / 2, 0.02 + h * 0.27, 0.033, 0.8, { cast: false });
  meshBox(g, pw * 0.6, 0.72, 0.012, inset, pw / 2, 0.02 + h * 0.73, -0.033, 0.8, { cast: false });
  meshBox(g, pw * 0.6, 0.72, 0.012, inset, pw / 2, 0.02 + h * 0.27, -0.033, 0.8, { cast: false });
  // Ручки.
  const hx = pw - 0.12;
  const hy = 1.02;
  for (const side of [1, -1]) {
    meshCyl(g, 0.024, 0.024, 0.07, MATS.brass, hx, hy, side * 0.055, 10, { rx: Math.PI / 2 });
    meshBox(g, 0.12, 0.026, 0.03, MATS.brass, hx - 0.035, hy, side * 0.1);
  }
  // Табличка на двери.
  const signTex = makeSignTexture([{ text: cfg.label, size: 22, gap: 0 }], {
    width: 256, height: 64, bg: '#1d251f', fg: '#e8dfc9', border: '#b6a884', titleSize: 22, grunge: true,
  });
  const signMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.55 });
  for (const side of [1, -1]) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.125), signMat);
    s.position.set(pw / 2, 1.74, side * 0.033);
    if (side < 0) s.rotation.y = Math.PI;
    g.add(s);
  }
  d.group = g;
  d.col = {
    minX: cfg.x - w / 2, maxX: cfg.x + w / 2, minZ: cfg.z - 0.13, maxZ: cfg.z + 0.13,
    sight: true, active: () => d.openAmt < 0.5, door: d,
  };
  playerColliders.push(d.col);
  DOORS.push(d);
  return d;
}

function addWindow({
  x, z, y = 1.9, w = 1.5, h = 1.35, ry = 0, tex = T.windowNight, bars = true, light = true, lightColor = 0x88a8dc,
}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = ry;
  scene.add(g);
  const fm = MATS.white;
  meshBox(g, w + 0.16, 0.09, 0.1, fm, 0, h / 2 + 0.045, 0.02);
  meshBox(g, w + 0.22, 0.085, 0.2, fm, 0, -h / 2 - 0.045, 0.07);
  meshBox(g, 0.095, h, 0.1, fm, -w / 2 - 0.045, 0, 0.02);
  meshBox(g, 0.095, h, 0.1, fm, w / 2 + 0.045, 0, 0.02);
  meshBox(g, 0.06, h, 0.075, MATS.trim, 0, 0, 0.032);
  meshBox(g, w, 0.06, 0.075, MATS.trim, 0, 0.12, 0.032);
  const mat = new THREE.MeshStandardMaterial({
    map: tex, emissiveMap: tex, emissive: 0xbfd2ff, emissiveIntensity: 0.55, roughness: 0.25, metalness: 0.1,
  });
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  pane.position.z = 0.04;
  g.add(pane);
  if (bars) {
    for (let i = 0; i < 4; i++) {
      meshCyl(g, 0.017, 0.017, h + 0.1, MATS.metalDark, -w / 2 + (i + 0.5) * (w / 4), 0, 0.085, 8);
    }
  }
  if (light) {
    const l = new THREE.PointLight(lightColor, 4.2, 6.2, 2);
    l.position.set(0, -0.15, 0.85);
    g.add(l);
  }
  return g;
}

function addPoster({ x, y, z, ry = 0, tex, w = 0.72, h = 1.0, frame = true }) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = ry;
  scene.add(g);
  if (frame) meshBox(g, w + 0.07, h + 0.07, 0.028, MATS.woodDark, 0, 0, -0.006);
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.86 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  p.position.z = 0.012;
  p.receiveShadow = true;
  g.add(p);
  return g;
}

function wallSign(text, x, z, facing, w = 1.05, h = 0.24, y = 2.56) {
  const tex = makeSignTexture([{ text, size: 30, gap: 0 }], {
    width: 420, height: 96, bg: '#1b241e', fg: '#e5dcc4', border: '#a89a7d', titleSize: 30, grunge: true,
  });
  const ry = facing < 0 ? Math.PI : 0;
  const zz = z + facing * 0.108;
  texPlane(scene, w, h, tex, x, y, zz, ry, { roughness: 0.6 });
}

function makeConeTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, 'rgba(255,255,255,0.62)');
  grd.addColorStop(0.35, 'rgba(255,255,255,0.3)');
  grd.addColorStop(0.75, 'rgba(255,255,255,0.08)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 256);
  // Боковое затухание к краям.
  const side = g.createLinearGradient(0, 0, 64, 0);
  side.addColorStop(0, 'rgba(0,0,0,1)');
  side.addColorStop(0.25, 'rgba(0,0,0,0)');
  side.addColorStop(0.75, 'rgba(0,0,0,0)');
  side.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalCompositeOperation = 'destination-out';
  g.fillStyle = side;
  g.fillRect(0, 0, 64, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const coneTex = makeConeTexture();

function addLamp(cfg) {
  const {
    x, z, y = 2.86, color = 0xffdfae, intensity = 22, distance = 9.5, mode = 'steady',
    shadow = false, cone = false, coneColor = 0xffe0b0, coneOpacity = 0.15, fixture = true,
    seed = lamps.length * 2.7 + 1.1, angle = 1.12,
  } = cfg;
  if (fixture) {
    meshBox(scene, 1.15, 0.07, 0.2, MATS.metalDark, x, 2.94, z, 1.5, { cast: false });
    meshBox(scene, 0.14, 0.1, 0.14, MATS.metalDark, x - 0.5, 2.97, z, 1.0, { cast: false });
    meshBox(scene, 0.14, 0.1, 0.14, MATS.metalDark, x + 0.5, 2.97, z, 1.0, { cast: false });
  }
  const tubeMat = new THREE.MeshStandardMaterial({
    color: 0xfff4dc, emissive: new THREE.Color(color), emissiveIntensity: 2.2, roughness: 0.4,
  });
  meshBox(scene, 1.02, 0.045, 0.085, tubeMat, x, 2.9, z, 0, { cast: false, receive: false });
  let light;
  if (shadow) {
    light = new THREE.SpotLight(color, intensity, distance, angle, 0.85, 1.6);
    const target = new THREE.Object3D();
    target.position.set(x, 0, z);
    scene.add(target);
    light.target = target;
    light.castShadow = true;
    light.shadow.mapSize.set(1024, 1024);
    light.shadow.bias = -0.0006;
    light.shadow.camera.near = 0.4;
    light.shadow.camera.far = distance + 2;
  } else {
    light = new THREE.PointLight(color, intensity, distance, 1.7);
  }
  light.position.set(x, y, z);
  scene.add(light);
  let coneMat = null;
  if (cone) {
    coneMat = new THREE.MeshBasicMaterial({
      map: coneTex, color: coneColor, transparent: true, opacity: coneOpacity,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
    });
    const coneMesh = new THREE.Mesh(new THREE.ConeGeometry(2.35, 2.72, 28, 1, true), coneMat);
    coneMesh.position.set(x, 2.86 - 1.36, z);
    coneMesh.renderOrder = 4;
    scene.add(coneMesh);
  }
  const lamp = {
    light, tubeMat, coneMat, coneOpacity, base: intensity, mode, seed, shadow, x, z, color, current: 1,
  };
  lamps.push(lamp);
  return lamp;
}

function flickerValue(t, lamp) {
  switch (lamp.mode) {
    case 'flicker': {
      const n = Math.sin(t * 11.3 + lamp.seed) * 0.45 + Math.sin(t * 27.7 + lamp.seed * 1.7) * 0.3 + Math.sin(t * 5.1 + lamp.seed * 0.3) * 0.25;
      let v = n > -0.08 ? 1 : (n > -0.32 ? 0.4 : 0.04);
      const b = Math.sin(t * 2.3 + lamp.seed * 2.1);
      if (b > 0.955) v *= 0.18;
      return v;
    }
    case 'weak': {
      const n = Math.max(0, Math.sin(t * 17 + lamp.seed) * Math.sin(t * 3.1 + lamp.seed * 0.7));
      return 0.55 + 0.45 * n;
    }
    case 'broken':
      return Math.sin(t * 29 + lamp.seed) > 0.72 || Math.sin(t * 7.3 + lamp.seed * 2) > 0.97 ? 0.55 : 0.04;
    case 'pulse':
      return 0.65 + 0.35 * Math.sin(t * 1.6 + lamp.seed);
    default:
      return 0.93 + 0.07 * Math.sin(t * 6.7 + lamp.seed);
  }
}

/* ════════════════════════════════════════════════════════════
   МЕБЕЛЬ И ПРЕДМЕТЫ ОБСТАНОВКИ
   ════════════════════════════════════════════════════════════ */
function addTable({ x, z, w, d, topY = 0.78, topMat = MATS.wood, legMat = MATS.woodDark, cover = true, legs = true, thick = 0.055 }) {
  const g = new THREE.Group();
  scene.add(g);
  meshBox(g, w, thick, d, topMat, x, topY - thick / 2, z, 1.4);
  if (legs) {
    const lx = w / 2 - 0.07;
    const lz = d / 2 - 0.07;
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      meshBox(g, 0.065, topY - thick, 0.065, legMat, x + sx * lx, (topY - thick) / 2, z + sz * lz, 1.0);
    }
  }
  if (cover !== null) addStaticCollider(x, z, w, d, topY, { cover, sight: false });
  return topY;
}

function addCabinet({ x, z, w, d, topY = 0.78, mat = MATS.woodDark, drawerMat = MATS.wood, faceZ = 1, cover = true }) {
  const g = new THREE.Group();
  scene.add(g);
  const bodyH = topY - 0.05;
  meshBox(g, w, bodyH, d - 0.04, mat, x, bodyH / 2, z, 1.4);
  meshBox(g, w + 0.06, 0.055, d + 0.06, MATS.wood, x, topY - 0.028, z, 1.4);
  const drawers = Math.max(1, Math.round(w / 0.55));
  const dw = (w - 0.08) / drawers;
  for (let i = 0; i < drawers; i++) {
    const dx = x - w / 2 + 0.04 + dw * (i + 0.5);
    const fz = z + faceZ * (d / 2 - 0.005);
    meshBox(g, dw - 0.035, bodyH * 0.78, 0.025, drawerMat, dx, bodyH * 0.52, fz, 0.85);
    meshBox(g, dw * 0.32, 0.025, 0.03, MATS.metal, dx, bodyH * 0.62, fz + faceZ * 0.02);
  }
  if (cover !== null) addStaticCollider(x, z, w, d, topY, { cover, sight: false });
  return topY;
}

function addCounter({ x, z, w, d, topY = 0.92, faceZ = 1 }) {
  const g = new THREE.Group();
  scene.add(g);
  const bodyH = topY - 0.05;
  meshBox(g, w, bodyH, d - 0.05, MATS.metalLight, x, bodyH / 2, z, 1.4);
  meshBox(g, w + 0.05, 0.055, d + 0.04, MATS.metal, x, topY - 0.028, z, 1.3);
  const doors = Math.round(w / 0.9);
  const dw = w / doors;
  for (let i = 0; i < doors; i++) {
    const dx = x - w / 2 + dw * (i + 0.5);
    meshBox(g, dw - 0.03, bodyH - 0.08, 0.02, MATS.metalDark, dx, bodyH * 0.5, z + faceZ * (d / 2 - 0.015), 0.9);
    meshBox(g, 0.025, 0.14, 0.03, MATS.brass, dx + dw / 2 - 0.09, bodyH * 0.62, z + faceZ * (d / 2 + 0.005));
  }
  addStaticCollider(x, z, w, d, topY, { cover: true, sight: false });
  return topY;
}

function addBench({ x, z, len, across = 'z', topY = 0.48 }) {
  const g = new THREE.Group();
  scene.add(g);
  const w = across === 'x' ? len : 0.55;
  const d = across === 'x' ? 0.55 : len;
  meshBox(g, w - 0.08, 0.13, d - 0.08, MATS.fabricGreen, x, topY - 0.065, z, 1.2);
  meshBox(g, w - 0.12, 0.06, d - 0.12, MATS.woodDark, x, topY - 0.16, z, 1.0);
  for (const s of [-1, 1]) {
    const ox = across === 'x' ? s * (len / 2 - 0.2) : 0;
    const oz = across === 'x' ? 0 : s * (len / 2 - 0.2);
    meshBox(g, 0.08, 0.36, across === 'x' ? 0.46 : 0.08, MATS.woodDark, x + ox, 0.19, z + oz, 1.0);
  }
  // Спинка.
  if (across === 'z') {
    meshBox(g, 0.07, 0.62, len - 0.1, MATS.woodDark, x - 0.25, 0.72, z, 1.3);
    meshBox(g, 0.11, 0.5, len - 0.16, MATS.fabricGreen, x - 0.2, 0.76, z, 1.2);
  } else {
    meshBox(g, len - 0.1, 0.62, 0.07, MATS.woodDark, x, 0.72, z + 0.25, 1.3);
    meshBox(g, len - 0.16, 0.5, 0.11, MATS.fabricGreen, x, 0.76, z + 0.2, 1.2);
  }
  addStaticCollider(x, z, w, d, topY, { cover: true, sight: false });
  return topY;
}

function addShelf({ x, z, across = 'z', len = 1.1, depth = 0.62, h = 1.95, seed = 1, fill = true }) {
  const g = new THREE.Group();
  scene.add(g);
  const w = across === 'x' ? len : depth;
  const d = across === 'x' ? depth : len;
  // Каркас.
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      meshBox(g, 0.045, h, 0.045, MATS.metalDark, x + sx * (w / 2 - 0.025), h / 2, z + sz * (d / 2 - 0.025), 1.0);
    }
  }
  const levels = [0.22, 0.7, 1.17, 1.64];
  for (const ly of levels) {
    meshBox(g, w - 0.02, 0.035, d - 0.02, MATS.metal, x, ly, z, 1.3);
  }
  if (fill) {
    const rnd = makeRng(seed * 97 + 13);
    for (const ly of levels) {
      const n = 1 + Math.floor(rnd() * 3);
      for (let i = 0; i < n; i++) {
        const bw = 0.22 + rnd() * 0.26;
        const bh = 0.16 + rnd() * 0.2;
        const bd = 0.24 + rnd() * 0.2;
        const along = -len / 2 + 0.18 + rnd() * (len - 0.5);
        const off = (rnd() - 0.5) * Math.max(0.02, depth - 0.38);
        const px = across === 'x' ? x + along : x + off;
        const pz = across === 'x' ? z + off : z + along;
        const pick = rnd();
        const mat = pick > 0.6 ? MATS.cardboard : pick > 0.3 ? MATS.fabricBlue : MATS.paper;
        meshBox(g, across === 'x' ? bw : bd, bh, across === 'x' ? bd : bw, mat, px, ly + 0.018 + bh / 2, pz, 0.8);
        if (rnd() > 0.55) {
          meshBox(g, across === 'x' ? bw * 0.9 : 0.02, bh * 0.35, across === 'x' ? 0.02 : bw * 0.9, MATS.paper, px, ly + 0.018 + bh * 0.62, pz + (across === 'z' ? -bd / 2 - 0.006 : 0), 0.5, { cast: false });
        }
      }
    }
  }
  addStaticCollider(x, z, w, d, h, { cover: true, sight: true });
  return g;
}

function addLockerRow({ x, zList, faceX = 1, mat = MATS.metalDark, accent = 0 }) {
  zList.forEach((zc, idx) => {
    const g = new THREE.Group();
    scene.add(g);
    const w = 0.56;
    const d = 0.52;
    meshBox(g, d, 1.9, w, mat, x, 0.98, zc, 1.2);
    // Дверца.
    const fx = x + faceX * (d / 2 + 0.012);
    meshBox(g, 0.022, 1.74, w - 0.07, idx === accent ? MATS.rust : MATS.metal, fx, 0.98, zc, 1.0);
    // Вентиляция.
    for (let i = 0; i < 4; i++) {
      meshBox(g, 0.012, 0.025, w * 0.5, MATS.black, fx + faceX * 0.014, 1.72 - i * 0.055, zc, 0, { cast: false });
    }
    // Ручка.
    meshBox(g, 0.035, 0.16, 0.03, MATS.brass, fx + faceX * 0.03, 1.02, zc + faceX * (w / 2 - 0.1));
    if (idx === accent) {
      // Бирка.
      meshBox(g, 0.012, 0.09, 0.16, MATS.paper, fx + faceX * 0.02, 1.4, zc - 0.02, 0, { cast: false });
    }
    addStaticCollider(x, zc, d + 0.04, w, 1.9, { cover: true, sight: true });
  });
}

let chairSeq = 0;

function addChair(x, z, rotY = 0, kind = 'wood') {
  const g = new THREE.Group();
  const seatMat = kind === 'metal' ? MATS.fabricBlue : MATS.wood;
  const legMat = kind === 'metal' ? MATS.metalDark : MATS.woodDark;
  meshBox(g, 0.44, 0.05, 0.42, seatMat, 0, -0.01, 0, 0.9);
  meshBox(g, 0.44, 0.42, 0.045, seatMat, 0, 0.24, -0.2, 0.9);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    meshBox(g, 0.038, 0.45, 0.038, legMat, sx * 0.19, -0.245, sz * 0.18, 0.7);
  }
  // Задние ножки-опоры спинки.
  meshBox(g, 0.04, 0.46, 0.04, legMat, -0.19, 0.24, -0.2, 0.7);
  meshBox(g, 0.04, 0.46, 0.04, legMat, 0.19, 0.24, -0.2, 0.7);
  scene.add(g);
  const quat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
  const pos = new THREE.Vector3(x, 0.47, z);
  g.position.copy(pos);
  g.quaternion.copy(quat);
  const body = physics.addBody({
    id: `chair_${++chairSeq}`, mesh: g, radius: 0.25,
    halfExtents: { x: 0.23, y: 0.47, z: 0.23 }, kind, mass: 1.0, restitution: 0.2, friction: 1.3,
    home: { pos, quat }, name: 'Стул',
  });
  g.userData.body = body;
  return body;
}

function addCrate({ x, z, w = 0.86, h = 0.8, d = 0.86, yBase = 0, ry = 0, collide = true, seed = 1 }) {
  const g = new THREE.Group();
  scene.add(g);
  const y = yBase + h / 2;
  meshBox(g, w, h, d, MATS.wood, x, y, z, 1.1, { ry });
  // Обрешётка.
  for (const s of [-1, 1]) {
    meshBox(g, w + 0.03, 0.07, 0.04, MATS.woodDark, x, y - h / 2 + 0.07, z + s * (d / 2 * Math.cos(ry)), 0.7, { cast: false });
    meshBox(g, w + 0.03, 0.07, 0.04, MATS.woodDark, x, y + h / 2 - 0.07, z + s * (d / 2 * Math.cos(ry)), 0.7, { cast: false });
  }
  meshBox(g, 0.05, h, d + 0.025, MATS.woodDark, x - w / 2 + 0.09, y, z, 0.7, { cast: false });
  meshBox(g, 0.05, h, d + 0.025, MATS.woodDark, x + w / 2 - 0.09, y, z, 0.7, { cast: false });
  const lbl = makeSignTexture([{ text: seed % 2 ? 'ТЦК' : 'АРХИВ', size: 30, gap: 0 }], {
    width: 160, height: 80, bg: '#3b2d1f', fg: '#d8c8a3', border: '#8d7a5c', titleSize: 30, grunge: true,
  });
  texPlane(g, 0.34, 0.18, lbl, x, y + 0.04, z + d / 2 + 0.006, 0);
  if (collide) addStaticCollider(x, z, w, d, yBase + h, { cover: true, sight: false });
  return yBase + h;
}

function addPlant(x, z, scale = 1) {
  const g = new THREE.Group();
  scene.add(g);
  meshCyl(g, 0.24 * scale, 0.18 * scale, 0.36 * scale, MATS.rust, x, 0.18 * scale, z, 14);
  meshCyl(g, 0.2 * scale, 0.2 * scale, 0.04, MATS.dark, x, 0.37 * scale, z, 14);
  const leaf = new THREE.MeshStandardMaterial({ color: 0x243d2a, roughness: 0.85 });
  for (let i = 0; i < 7; i++) {
    const m = meshCyl(g, 0.015, 0.09 * scale, 0.86 * scale, leaf, x + (wr() - 0.5) * 0.24, (0.4 + 0.4 * wr()) * scale, z + (wr() - 0.5) * 0.24, 6);
    m.rotation.set((wr() - 0.5) * 0.7, wr() * 6, (wr() - 0.5) * 0.7);
  }
  addStaticCollider(x, z, 0.45 * scale, 0.45 * scale, 0.95 * scale, { cover: false, sight: false });
}

function addPaper(x, z, surfaceY, ry = 0.1, w = 0.24, h = 0.32) {
  const tex = T.paperSheet;
  const g = new THREE.Group();
  g.position.set(x, surfaceY + 0.006, z);
  g.rotation.y = ry;
  scene.add(g);
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, side: THREE.DoubleSide });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.rotation.x = -Math.PI / 2;
  m.receiveShadow = true;
  g.add(m);
  return g;
}

function addMonitor(x, y, z, ry = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = ry;
  scene.add(g);
  meshBox(g, 0.44, 0.35, 0.34, MATS.dark, 0, 0.24, 0, 0);
  meshBox(g, 0.3, 0.07, 0.2, MATS.dark, 0, 0.035, 0.02, 0);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.33, 0.24),
    new THREE.MeshBasicMaterial({ map: T.static, toneMapped: false }),
  );
  screen.position.set(0, 0.25, 0.172);
  g.add(screen);
  return g;
}

function addFilingCabinet(x, z, faceX = -1, h = 1.32) {
  const g = new THREE.Group();
  scene.add(g);
  meshBox(g, 0.55, h, 0.75, MATS.metalDark, x, h / 2, z, 1.2);
  meshBox(g, 0.59, 0.035, 0.79, MATS.metal, x, h + 0.015, z, 1.0);
  const fx = x + faceX * 0.285;
  for (let i = 0; i < 3; i++) {
    const dy = 0.26 + i * 0.38;
    meshBox(g, 0.022, 0.32, 0.66, MATS.metal, fx, dy, z, 0.9);
    meshBox(g, 0.03, 0.025, 0.2, MATS.brass, fx + faceX * 0.02, dy + 0.06, z);
  }
  addStaticCollider(x, z, 0.6, 0.8, h + 0.03, { cover: true, sight: false });
  return h + 0.035;
}

function addDeskLamp(x, y, z) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  scene.add(g);
  meshCyl(g, 0.075, 0.09, 0.025, MATS.metalDark, 0, 0.012, 0, 12);
  meshCyl(g, 0.012, 0.012, 0.3, MATS.metalDark, 0, 0.16, 0, 8, { rz: 0.25 });
  const shade = meshCyl(g, 0.045, 0.11, 0.11, MATS.dark, -0.06, 0.32, 0, 12);
  shade.rotation.z = -0.3;
}

function addKettle(x, y, z) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  scene.add(g);
  meshCyl(g, 0.09, 0.115, 0.22, MATS.metalLight, 0, 0.11, 0, 14);
  meshCyl(g, 0.04, 0.06, 0.05, MATS.dark, 0, 0.245, 0, 12);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.016, 6, 14, Math.PI), MATS.dark);
  handle.position.set(0.11, 0.15, 0);
  handle.rotation.z = -Math.PI / 2;
  g.add(handle);
  meshCyl(g, 0.022, 0.035, 0.1, MATS.metalLight, -0.11, 0.16, 0, 8, { rz: 0.9 });
}

function addMug(x, y, z, color = 0xc9c0aa) {
  meshCyl(scene, 0.042, 0.036, 0.095, new THREE.MeshStandardMaterial({ color, roughness: 0.5 }), x, y + 0.047, z, 12);
}

function buildCorridorDecor() {
  // Ковровая дорожка в коридоре.
  const runner = new THREE.Mesh(
    new THREE.PlaneGeometry(1.35, 11.5),
    new THREE.MeshStandardMaterial({ map: T.rug, roughness: 0.97 }),
  );
  runner.rotation.x = -Math.PI / 2;
  runner.rotation.z = Math.PI / 2;
  runner.position.set(1.6, 0.008, 0);
  runner.receiveShadow = true;
  scene.add(runner);

  // Окно в западном торце.
  addWindow({ x: -9.895, z: 0, y: 1.95, w: 1.5, h: 1.3, ry: Math.PI / 2, bars: true });

  // Постеры на северной стене (лицом в коридор, -Z).
  const pNotice = makePosterTexture({
    title: 'ПОВЕСТКА', subtitle: 'ЯВКА ОБЯЗАТЕЛЬНА', header: 'РАЙОННЫЙ ТЦК',
    lines: ['Гражданин!', 'Вам необходимо прибыть в районный ТЦК для уточнения данных.', 'При себе иметь паспорт и повестку.', 'Неявка влечёт ответственность.'],
    stamp: 'ВРУЧЕНО',
  });
  addPoster({ x: -8.95, y: 1.74, z: 1.49, ry: Math.PI, tex: pNotice, w: 0.68, h: 0.95 });
  const pPass = makePosterTexture({
    title: 'ПРОПУСКНОЙ РЕЖИМ', subtitle: 'С 22:00 ДО 06:00', header: 'ОБЪЕКТ №13',
    lines: ['Выход с территории — только по пропуску с печатью канцелярии.', 'Архив закрыт на электронный замок.', 'Ключ от склада хранится у дежурного.'],
    stamp: 'УТВЕРЖДАЮ',
  });
  addPoster({ x: 4.25, y: 1.74, z: 1.49, ry: Math.PI, tex: pPass, w: 0.68, h: 0.95 });
  const pBoard = makePosterTexture({
    title: 'ИНФОРМАЦИЯ', subtitle: 'РЕЖИМ РАБОТЫ', header: 'УГОЛОК ПОСЕТИТЕЛЯ',
    lines: ['Пн–Пт: 08:00 – 17:00', 'Сб: 08:00 – 13:00', 'Вс: выходной', 'Обед: 12:00 – 13:00', 'Телефон внутренней связи — на стене.'],
    stamp: '',
  });
  addPoster({ x: 8.35, y: 1.74, z: 1.49, ry: Math.PI, tex: pBoard, w: 0.68, h: 0.95 });
  const pBoard2 = makePosterTexture({
    title: 'ОБЪЯВЛЕНИЕ', subtitle: 'ВНИМАНИЕ', header: 'АДМИНИСТРАЦИЯ',
    lines: ['Просьба соблюдать тишину.', 'За оставленные вещи администрация ответственности не несёт.', 'Курить на территории запрещено.'],
    stamp: 'СОГЛАСОВАНО', bg: '#c9c0a6',
  });
  addPoster({ x: -5.0, y: 1.74, z: 1.49, ry: Math.PI, tex: pBoard2, w: 0.62, h: 0.86 });

  // Южная стена (лицом в коридор, +Z).
  const portraits = [
    { x: -9.15, y: 1.86, seed: 3, label: 'ПОЧЁТНАЯ ГРАМОТА' },
    { x: -8.6, y: 1.86, seed: 8, label: 'ЛУЧШИЙ РАБОТНИК' },
    { x: -8.05, y: 1.86, seed: 5, label: 'ВЕТЕРАН СЛУЖБЫ' },
  ];
  for (const p of portraits) {
    const tex = makePortraitTexture(p.seed, p.label);
    addPoster({ x: p.x, y: p.y, z: -1.49, ry: 0, tex, w: 0.44, h: 0.56 });
  }
  const pFire = makePosterTexture({
    title: 'ПРИ ПОЖАРЕ', subtitle: 'ЗВОНИТЬ 101', header: 'ПАМЯТКА', bg: '#b9483a', fg: '#f6ecd8', accent: '#2a1512',
    lines: ['Сохраняйте спокойствие.', 'Не пользуйтесь лифтом.', 'Покиньте здание по указателям.', 'Точка сбора — у главного входа.'],
  });
  addPoster({ x: -4.5, y: 1.74, z: -1.49, ry: 0, tex: pFire, w: 0.62, h: 0.86 });
  const pLaw = makePosterTexture({
    title: 'ТЕЛЕФОН ДОВЕРИЯ', subtitle: 'КРУГЛОСУТОЧНО', header: 'ПРАВОВАЯ ПОМОЩЬ',
    lines: ['Если ваши права нарушены — звоните.', 'Консультации бесплатно.', 'Анонимность гарантируется.'],
    stamp: '13', bg: '#c9c0a6',
  });
  addPoster({ x: 2.45, y: 1.74, z: -1.49, ry: 0, tex: pLaw, w: 0.62, h: 0.86 });
  const pPlan = makePosterTexture({
    title: 'ПЛАН ЭВАКУАЦИИ', subtitle: 'КОРПУС №1', header: 'ПРИ ПОЖАРЕ',
    lines: ['Главный вход — вестибюль.', 'Запасной выход — склад.', 'Не создавайте панику.'],
    bg: '#d6ccb2',
  });
  addPoster({ x: 8.65, y: 1.74, z: -1.49, ry: 0, tex: pPlan, w: 0.68, h: 0.92 });

  // Телефон на стене.
  const pg = new THREE.Group();
  pg.position.set(1.85, 1.52, 1.48);
  scene.add(pg);
  meshBox(pg, 0.24, 0.32, 0.09, MATS.dark, 0, 0, 0);
  meshBox(pg, 0.3, 0.075, 0.1, MATS.black, 0, 0.1, -0.07);
  meshBox(pg, 0.28, 0.06, 0.11, MATS.black, 0, -0.13, -0.065);
  meshCyl(pg, 0.022, 0.022, 0.26, MATS.black, -0.12, -0.02, -0.075, 8);
  for (let i = 0; i < 5; i++) meshCyl(pg, 0.018, 0.018, 0.022, MATS.metalLight, 0.045 + i * 0.032, -0.02, -0.06, 8, { rz: Math.PI / 2 });
  phoneState.lampMat = new THREE.MeshStandardMaterial({ color: 0x551510, emissive: 0xff3b22, emissiveIntensity: 0.2, roughness: 0.4 });
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 8), phoneState.lampMat);
  led.position.set(0.085, 0.105, -0.06);
  pg.add(led);
  const note = makeSignTexture([{ text: 'ВНУТРЕННЯЯ СВЯЗЬ', size: 20, gap: 0 }, { text: 'снять трубку', size: 15, color: '#d9a55b', gap: 0 }], {
    width: 256, height: 80, bg: '#d5cbb3', fg: '#26221b', border: '#8c7a5c', titleSize: 20,
  });
  texPlane(scene, 0.3, 0.11, note, 2.58, 1.62, 1.497, Math.PI, { roughness: 0.7 });
  texPlane(scene, 0.24, 0.32, T.paperSheet, 2.58, 1.32, 1.498, Math.PI, { roughness: 0.9 });
}

function addRug(x, z, w, d, ry = 0, mat = MATS.rug) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  m.rotation.x = -Math.PI / 2;
  m.rotation.z = ry;
  m.position.set(x, 0.011, z);
  m.receiveShadow = true;
  scene.add(m);
  return m;
}

function buildWaiting() {
  addRug(-7.15, 4.35, 2.9, 1.9, 0.02);
  // Стол регистратора у северной стены.
  addCabinet({ x: -8.25, z: 7.14, w: 2.5, d: 0.62, topY: 0.78, mat: MATS.woodDark, drawerMat: MATS.wood, faceZ: -1 });
  addMonitor(-7.15, 0.78, 7.16, Math.PI);
  addPaper(-8.86, 7.08, 0.786, 0.14);
  addMug(-8.2, 0.78, 7.04, 0x9a5b3c);
  // Скамья вдоль восточной стены.
  addBench({ x: -4.46, z: 4.55, len: 2.3, across: 'z', topY: 0.48 });
  // Окно.
  addWindow({ x: -7.15, z: 7.695, y: 1.94, w: 1.7, h: 1.35, ry: Math.PI, bars: true });
  // Постеры.
  const pWork = makePosterTexture({
    title: 'РЕЖИМ РАБОТЫ', subtitle: 'РАЙОННЫЙ ТЦК', header: 'ИНФОРМАЦИЯ',
    lines: ['Пн–Пт: 08:00 – 17:00', 'Обед: 12:00 – 13:00', 'Сб: 08:00 – 13:00', 'Вс: выходной', 'Приём граждан ведётся строго по записи.'],
    stamp: 'УТВЕРЖДЕНО',
  });
  addPoster({ x: -9.895, y: 1.76, z: 4.1, ry: Math.PI / 2, tex: pWork, w: 0.74, h: 1.02 });
  const pRules = makePosterTexture({
    title: 'ПРАВИЛА ПОВЕДЕНИЯ', subtitle: 'НА ТЕРРИТОРИИ ТЦК', header: 'ПАМЯТКА',
    lines: ['Соблюдайте тишину.', 'Не покидайте комнату ожидания без разрешения.', 'Курение и распитие запрещены.', 'Телефон внутренней связи — в коридоре.'],
    stamp: 'ОЗНАКОМЛЕН', bg: '#cfc4aa',
  });
  addPoster({ x: -8.95, y: 1.72, z: 1.705, ry: 0, tex: pRules, w: 0.64, h: 0.88 });
  // Стулья.
  addChair(-8.15, 4.3, 0.45);
  addChair(-6.05, 4.55, -0.5);
  addChair(-8.45, 5.85, 2.25);
  addChair(-5.55, 6.15, -1.15);
  // Свет.
  addLamp({ x: -7.2, z: 4.6, color: 0xffd9a6, intensity: 17, distance: 9.2, mode: 'weak', seed: 1.3 });
}

function buildArchive() {
  // Стеллажи вдоль западной стены.
  let seed = 11;
  for (const z of [2.75, 4.0, 5.25, 6.5]) {
    addShelf({ x: -3.64, z, across: 'z', len: 1.15, depth: 0.62, h: 1.95, seed: seed++ });
  }
  // Шкафы с картотекой вдоль восточной стены.
  for (const z of [2.9, 3.8, 4.7, 5.6]) addFilingCabinet(1.62, z, -1, 1.32);
  // Рабочий стол.
  addTable({ x: 0.85, z: 6.62, w: 1.85, d: 0.76, topY: 0.78, topMat: MATS.woodDark, legMat: MATS.woodDark });
  addDeskLamp(0.2, 0.78, 6.58);
  addMug(1.6, 0.78, 6.48, 0x4f6a55);
  addPaper(-0.15, 6.66, 0.786, -0.2, 0.26, 0.34);
  // Второй стол у окна.
  addTable({ x: -2.1, z: 6.35, w: 1.1, d: 0.7, topY: 0.76, topMat: MATS.wood, legMat: MATS.woodDark });
  addPaper(-2.1, 6.35, 0.766, 0.35, 0.24, 0.32);
  // Окна.
  addWindow({ x: -2.45, z: 7.695, y: 1.96, w: 1.2, h: 1.28, ry: Math.PI, bars: true });
  addWindow({ x: 0.45, z: 7.695, y: 1.96, w: 1.2, h: 1.28, ry: Math.PI, bars: true });
  // Стулья.
  addChair(0.0, 5.72, 0.3);
  addChair(-2.15, 5.45, 0.05);
  addChair(-1.5, 2.4, 2.2);
  // Постер.
  const pArch = makePosterTexture({
    title: 'АРХИВ', subtitle: 'ФОНД №13', header: 'ХРАНЕНИЕ ДОКУМЕНТОВ',
    lines: ['Выдача дел — только под подпись.', 'Копирование запрещено.', 'Ключ от замка — у дежурного.', 'Электронный замок: код в памятке.'],
    bg: '#c7bda3',
  });
  addPoster({ x: -2.9, y: 1.74, z: 1.705, ry: 0, tex: pArch, w: 0.62, h: 0.86 });
  addLamp({ x: -1.0, z: 4.65, color: 0xc8d8e0, intensity: 13, distance: 8.6, mode: 'flicker', seed: 4.1 });
}

function buildBreak() {
  addRug(6.2, 4.2, 4.6, 3.4, 0, MATS.rug);
  // Стойка буфета.
  addCounter({ x: 6.4, z: 7.12, w: 6.4, d: 0.5, topY: 0.92, faceZ: -1 });
  addKettle(7.05, 0.92, 7.14);
  addMug(5.25, 0.92, 7.12, 0xc9c0aa);
  addMug(7.6, 0.92, 7.1, 0x5c7a8a);
  // Кофемашина.
  meshBox(scene, 0.36, 0.5, 0.34, MATS.metalDark, 8.9, 1.17, 7.12, 1.0);
  meshBox(scene, 0.28, 0.08, 0.05, MATS.metalLight, 8.9, 1.32, 6.93, 0.8);
  meshBox(scene, 0.25, 0.2, 0.02, MATS.black, 8.9, 1.1, 6.94, 0, { cast: false });
  // Столы.
  addTable({ x: 5.0, z: 4.15, w: 1.5, d: 0.95, topY: 0.76, topMat: MATS.woodLight, legMat: MATS.metalDark });
  addTable({ x: 8.2, z: 4.9, w: 1.5, d: 0.95, topY: 0.76, topMat: MATS.woodLight, legMat: MATS.metalDark });
  addMug(4.55, 0.76, 3.95, 0xd0c6ad);
  addMug(8.75, 0.76, 5.05, 0x8c4a3a);
  addPaper(8.05, 4.85, 0.766, 0.25, 0.24, 0.32);
  // Холодильник у западной стены.
  meshBox(scene, 0.66, 1.7, 0.66, MATS.white, 2.45, 0.85, 2.6, 1.2);
  meshBox(scene, 0.035, 1.58, 0.58, MATS.metalLight, 2.79, 0.86, 2.6, 1.0);
  meshBox(scene, 0.04, 0.34, 0.035, MATS.metal, 2.83, 1.05, 2.82);
  addStaticCollider(2.45, 2.6, 0.7, 0.7, 1.7, { cover: true, sight: true });
  // Окно.
  addWindow({ x: 4.1, z: 7.695, y: 1.96, w: 1.3, h: 1.3, ry: Math.PI, bars: false });
  // Стулья.
  addChair(3.85, 4.15, 1.57);
  addChair(6.12, 4.2, -1.57);
  addChair(5.0, 3.2, 0.05);
  addChair(8.2, 3.9, 0.0);
  addChair(8.4, 5.9, 3.14);
  addChair(6.9, 4.95, 1.4);
  // Постеры.
  const pMenu = makePosterTexture({
    title: 'МЕНЮ БУФЕТА', subtitle: 'ГОРЯЧЕЕ · ВЫПЕЧКА · ЧАЙ', header: 'СТОЛОВАЯ №1',
    lines: ['Борщ — 45 р.', 'Котлета с пюре — 90 р.', 'Чай чёрный — 15 р.', 'Кофе из аппарата — 40 р.', 'Компот — 20 р.'],
    stamp: 'ЦЕНЫ', bg: '#d6c8a4',
  });
  addPoster({ x: 9.895, y: 1.74, z: 4.35, ry: -Math.PI / 2, tex: pMenu, w: 0.66, h: 0.92 });
  const pVis = makePosterTexture({
    title: 'ГОСТЯМ', subtitle: 'ПРИЯТНОГО АППЕТИТА', header: 'БУФЕТ',
    lines: ['Посуду возвращайте на стойку.', 'Не занимайте столы надолго.', 'Администрация вправе отказать в обслуживании.'],
    bg: '#c9bfa5',
  });
  addPoster({ x: 9.2, y: 1.74, z: 1.705, ry: 0, tex: pVis, w: 0.58, h: 0.8 });
  addLamp({ x: 6.2, z: 4.7, color: 0xffd9a6, intensity: 21, distance: 9.6, mode: 'steady', seed: 6.6 });
  addLamp({ x: 6.4, z: 6.7, color: 0xffe0b4, intensity: 9, distance: 6.5, mode: 'weak', seed: 3.3 });
}

function buildDuty() {
  addCabinet({ x: -6.6, z: -6.95, w: 2.0, d: 0.68, topY: 0.78, mat: MATS.woodDark, drawerMat: MATS.wood, faceZ: 1 });
  addMonitor(-7.2, 0.78, -7.02, 0);
  addDeskLamp(-5.85, 0.78, -7.0);
  addPaper(-5.95, -6.9, 0.786, -0.1, 0.24, 0.32);
  // Радиостанция.
  meshBox(scene, 0.26, 0.16, 0.16, MATS.dark, -6.55, 0.86, -7.0);
  meshBox(scene, 0.02, 0.16, 0.02, MATS.metalLight, -6.45, 1.02, -7.0, 0, { rz: -0.3 });
  // Шкафчики.
  addLockerRow({ x: -9.63, zList: [-3.2, -4.0, -4.8, -5.6], faceX: 1, accent: 2 });
  // Вешалка.
  const rack = new THREE.Group();
  scene.add(rack);
  meshCyl(rack, 0.035, 0.05, 1.85, MATS.woodDark, -4.55, 0.93, -2.35, 10);
  meshCyl(rack, 0.24, 0.26, 0.05, MATS.woodDark, -4.55, 0.03, -2.35, 14);
  meshBox(rack, 0.72, 0.55, 0.2, MATS.fabricGreen, -4.72, 1.32, -2.35, 1.0);
  meshBox(rack, 0.34, 0.9, 0.16, MATS.fabricBrown, -4.32, 1.0, -2.36, 1.0);
  addStaticCollider(-4.6, -2.35, 0.6, 0.6, 1.85, { cover: false, sight: false });
  // Окно в западной стене.
  addWindow({ x: -9.895, z: -6.6, y: 1.96, w: 1.15, h: 1.2, ry: Math.PI / 2, bars: true });
  // Стул.
  addChair(-6.5, -5.8, 0.2, 'metal');
  // Постеры.
  const pDuty = makePosterTexture({
    title: 'УГОЛОК ПРАВДЫ', subtitle: 'СМЕНА · ОХРАНА', header: 'ДЕЖУРНАЯ ЧАСТЬ',
    lines: ['График дежурств на неделю.', 'Инструктаж проводится ежедневно в 02:00.', 'Ключи от служебных помещений — в шкафчике.', 'Забытые вещи сдавать в канцелярию.'],
    stamp: 'СЕКРЕТНО', bg: '#c3b99f',
  });
  addPoster({ x: -4.9, y: 1.74, z: -7.705, ry: 0, tex: pDuty, w: 0.66, h: 0.92 });
  const pPatrol = makePosterTexture({
    title: 'ПОРЯДОК ОБХОДА', subtitle: 'МАРШРУТ №2', header: 'ИНСТРУКЦИЯ',
    lines: ['Коридор — вестибюль — буфет.', 'Проверять двери архива и склада.', 'Подозрительных лиц задерживать.', 'Телефон внутренней связи не покидать без нужды.'],
    bg: '#cfc4aa',
  });
  addPoster({ x: -8.7, y: 1.74, z: -1.705, ry: Math.PI, tex: pPatrol, w: 0.62, h: 0.86 });
  addLamp({ x: -7.0, z: -4.6, color: 0xbfd0d4, intensity: 12, distance: 8.4, mode: 'weak', seed: 8.4 });
}

function buildStorage() {
  // Стеллажи вдоль восточной стены.
  let seed = 31;
  for (const z of [-3.0, -4.3, -5.6]) {
    addShelf({ x: 1.56, z, across: 'z', len: 1.18, depth: 0.62, h: 1.95, seed: seed++ });
  }
  // Ящики.
  addCrate({ x: -3.15, z: -3.0, w: 0.95, h: 0.82, d: 0.95, seed: 1 });
  addCrate({ x: -3.25, z: -3.05, w: 0.64, h: 0.54, d: 0.64, yBase: 0.82, collide: false, seed: 2 });
  addCrate({ x: -3.32, z: -4.3, w: 0.82, h: 0.7, d: 0.82, seed: 3 });
  addCrate({ x: 0.35, z: -6.75, w: 1.0, h: 0.85, d: 0.82, seed: 4 });
  addCrate({ x: 0.3, z: -6.7, w: 0.66, h: 0.5, d: 0.6, yBase: 0.85, collide: false, seed: 2 });
  // Бочки.
  const barrelMat = MATS.rust;
  meshCyl(scene, 0.29, 0.3, 0.9, barrelMat, 0.85, 0.45, -2.35, 16);
  meshCyl(scene, 0.28, 0.29, 0.88, MATS.metalDark, 0.2, 0.44, -2.3, 16);
  addStaticCollider(0.52, -2.32, 1.2, 0.65, 0.9, { cover: true, sight: false });
  meshCyl(scene, 0.3, 0.31, 0.92, barrelMat, -3.45, 0.46, -6.55, 16);
  meshCyl(scene, 0.29, 0.3, 0.9, MATS.metalDark, -2.8, 0.45, -6.75, 16);
  addStaticCollider(-3.12, -6.65, 1.35, 0.7, 0.92, { cover: true, sight: false });

  // Запасной выход (южная стена).
  meshBox(scene, 0.98, 2.15, 0.08, MATS.doorMetal, -1, 1.075, -7.76, 1.2);
  meshBox(scene, 0.78, 0.72, 0.02, MATS.metalDark, -1, 1.5, -7.71, 0.9, { cast: false });
  meshBox(scene, 0.78, 0.72, 0.02, MATS.metalDark, -1, 0.58, -7.71, 0.9, { cast: false });
  meshBox(scene, 0.72, 0.06, 0.07, MATS.metalLight, -1, 1.02, -7.66);
  meshBox(scene, 0.07, 0.22, 0.07, MATS.metalLight, -1.32, 1.02, -7.64);
  meshBox(scene, 0.07, 0.22, 0.07, MATS.metalLight, -0.68, 1.02, -7.64);
  const exitSign = makeSignTexture([{ text: 'ЗАПАСНЫЙ ВЫХОД', size: 34, gap: 0 }], {
    width: 420, height: 96, bg: '#10261a', fg: '#8df0b0', border: '#3f9b62', accent: '#8df0b0', titleSize: 34, grunge: false,
  });
  texPlane(scene, 0.86, 0.2, exitSign, -1, 2.56, -7.7, 0, {
    roughness: 0.5, emissive: 0x66ffa0, emissiveIntensity: 0.8, emissiveMap: exitSign,
  });
  const exitLight = new THREE.PointLight(0x62e08f, 2.4, 4.5, 2);
  exitLight.position.set(-1, 2.3, -6.9);
  scene.add(exitLight);

  // Заколоченное окно.
  const wg = new THREE.Group();
  wg.position.set(-2.9, 1.66, -7.7);
  scene.add(wg);
  meshBox(wg, 1.36, 1.18, 0.06, MATS.metalDark, 0, 0, -0.01);
  texPlane(wg, 1.2, 1.02, T.windowNight2, 0, 0, 0.026, 0, {
    roughness: 0.25, emissive: 0x9fb6d8, emissiveIntensity: 0.42, emissiveMap: T.windowNight2,
  });
  const plank = MATS.woodLight;
  meshBox(wg, 1.55, 0.13, 0.045, plank, 0.0, 0.3, 0.075, 1.0, { rz: 0.06 });
  meshBox(wg, 1.55, 0.13, 0.045, plank, 0.0, -0.02, 0.075, 1.0, { rz: -0.05 });
  meshBox(wg, 1.55, 0.13, 0.045, MATS.wood, 0.0, -0.33, 0.075, 1.0, { rz: 0.08 });
  const shard = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.3), new THREE.MeshBasicMaterial({ color: 0x9ec4dd, transparent: true, opacity: 0.32 }));
  shard.position.set(0.18, 0.05, 0.055);
  wg.add(shard);

  // Постер на внутренней стене.
  const pStore = makePosterTexture({
    title: 'СКЛАД №2', subtitle: 'МАТЕРИАЛЬНЫЕ ЦЕННОСТИ', header: 'ОПИСЬ',
    lines: ['Стеллаж А — архивные коробки.', 'Стеллаж Б — канцелярия.', 'Ящик 13 — ветошь.', 'Окно не вскрывать: заколочено по распоряжению.'],
    bg: '#c5bba1',
  });
  addPoster({ x: -0.35, y: 1.74, z: -1.705, ry: Math.PI, tex: pStore, w: 0.62, h: 0.86 });
  addLamp({ x: -1.0, z: -4.7, color: 0xd6d0b8, intensity: 11, distance: 8.2, mode: 'flicker', seed: 9.7 });
}

function buildHall() {
  addRug(6.0, -4.4, 4.4, 3.2, 0, MATS.rug);
  // Главный вход (южная стена).
  const dg = new THREE.Group();
  dg.position.set(6, 0, -7.75);
  scene.add(dg);
  for (const sx of [-0.44, 0.44]) {
    meshBox(dg, 0.82, 2.3, 0.07, MATS.metalDark, sx, 1.15, 0, 1.0);
    meshBox(dg, 0.84, 0.42, 0.09, MATS.metalDark, sx, 0.23, 0.01, 1.0);
    meshBox(dg, 0.84, 0.12, 0.09, MATS.metalDark, sx, 2.24, 0.01, 1.0);
    const paneMat = new THREE.MeshStandardMaterial({
      map: T.streetNight, emissiveMap: T.streetNight, emissive: 0xbcd0ff, emissiveIntensity: 0.72, roughness: 0.2, metalness: 0.15,
    });
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 1.5), paneMat);
    pane.position.set(sx, 1.42, 0.045);
    dg.add(pane);
    meshBox(dg, 0.62, 0.055, 0.06, MATS.metalLight, sx, 1.05, 0.08);
    meshBox(dg, 0.05, 0.32, 0.06, MATS.metalLight, sx - (sx < 0 ? -0.26 : 0.26), 1.05, 0.085);
    meshBox(dg, 0.85, 0.36, 0.02, MATS.metal, sx, 0.42, 0.045, 0.9);
  }
  meshBox(dg, 1.86, 0.12, 0.12, MATS.metalDark, 0, 2.34, 0.0);
  const outSign = makeSignTexture([{ text: 'ВЫХОД · ГЛАВНЫЙ ВХОД', size: 36, gap: 0 }], {
    width: 512, height: 96, bg: '#10261a', fg: '#9df5b8', border: '#3f9b62', titleSize: 36, grunge: false,
  });
  texPlane(scene, 1.2, 0.23, outSign, 6, 2.66, -7.7, 0, {
    roughness: 0.5, emissive: 0x66ffa0, emissiveIntensity: 0.85, emissiveMap: outSign,
  });
  const entranceLight = new THREE.PointLight(0x8fb0ff, 6.5, 8.5, 2);
  entranceLight.position.set(6, 1.7, -6.9);
  scene.add(entranceLight);

  // Стол охраны у восточной стены.
  addTable({ x: 8.85, z: -2.95, w: 1.7, d: 0.82, topY: 0.78, topMat: MATS.woodDark, legMat: MATS.metalDark });
  meshBox(scene, 1.66, 0.68, 0.05, MATS.woodDark, 8.85, 0.38, -2.62, 1.2);
  addMonitor(8.6, 0.78, -2.9, 0);
  addMug(9.3, 0.78, -2.9, 0x8c4a3a);
  addPaper(9.15, -3.05, 0.786, 0.3, 0.22, 0.3);
  addChair(8.95, -3.75, 0.05, 'metal');
  // Скамья вдоль восточной стены.
  addBench({ x: 9.5, z: -5.85, len: 2.2, across: 'z', topY: 0.48 });
  // Растение.
  addPlant(2.65, -6.85, 1.15);
  // Постеры.
  const pHall = makePosterTexture({
    title: 'ИНФОРМАЦИОННЫЙ СТЕНД', subtitle: 'КОРПУС №1', header: 'РАЙОННЫЙ ТЦК',
    lines: ['Приём граждан: 08:00 – 17:00', 'Перерыв: 12:00 – 13:00', 'Телефон доверия: 0-800-13-13', 'Порядок обжалования — на сайте.'],
    bg: '#c8bea4',
  });
  addPoster({ x: 9.895, y: 1.76, z: -4.3, ry: -Math.PI / 2, tex: pHall, w: 0.68, h: 0.94 });
  addLamp({ x: 6.1, z: -4.5, color: 0xf0d2a0, intensity: 14, distance: 9.2, mode: 'weak', seed: 12.1 });
}

/* ════════════════════════════════════════════════════════════
   ПОДБИРАЕМЫЕ ПРЕДМЕТЫ
   ════════════════════════════════════════════════════════════ */
const PICKUP_DEFS = [
  { key: 'paperclip', item: 'paperclip', x: -7.55, z: 7.08, surface: 0.786, scale: 0.2, rotY: 0.6 },
  { key: 'flashlight_broken', item: 'flashlight_broken', x: -4.46, z: 5.2, surface: 0.482, scale: 0.32, rotY: 1.2, rotZ: 0.1 },
  { key: 'battery', item: 'battery', x: 0.42, z: 6.55, surface: 0.786, scale: 0.17, rotY: 0.4, rotX: 0.2 },
  { key: 'dossier', item: 'dossier', x: 1.3, z: 6.6, surface: 0.786, scale: 0.36, rotY: -0.3 },
  { key: 'pass_blank', item: 'pass_blank', x: 1.62, z: 3.8, surface: 1.362, scale: 0.26, rotY: 0.2 },
  { key: 'screwdriver', item: 'screwdriver', x: 4.25, z: 7.12, surface: 0.926, scale: 0.3, rotY: 1.35, rotZ: 0.06 },
  { key: 'ink_pad', item: 'ink_pad', x: 5.65, z: 7.1, surface: 0.926, scale: 0.25, rotY: 0.15 },
  { key: 'stamp', item: 'stamp', x: 5.35, z: 4.15, surface: 0.766, scale: 0.22, rotY: -0.4 },
  { key: 'crowbar', item: 'crowbar', x: -3.1, z: -2.98, surface: 0.826, scale: 0.56, rotY: 0.8, rotZ: 0.15 },
];

function buildPickups() {
  PICKUP_DEFS.forEach((def, idx) => {
    const wrapper = new THREE.Group();
    scene.add(wrapper);
    const model = createItemModel(def.item);
    model.scale.setScalar(def.scale);
    model.rotation.set(def.rotX || 0, 0, def.rotZ || 0);
    model.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(model);
    model.position.set(
      -(bb.min.x + bb.max.x) / 2,
      -bb.min.y + 0.004,
      -(bb.min.z + bb.max.z) / 2,
    );
    model.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    wrapper.add(model);
    const h = bb.max.y - bb.min.y;
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: T.dust, color: 0xffd9a0, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    halo.scale.setScalar(Math.max(0.32, def.scale * 1.9));
    halo.position.set(0, h * 0.55 + 0.08, 0);
    wrapper.add(halo);
    wrapper.position.set(def.x, def.surface, def.z);
    wrapper.rotation.y = def.rotY || 0;
    const p = {
      ...def, wrapper, model, halo, height: h, taken: false, phase: idx * 1.37, baseRot: def.rotY || 0, spin: 0.22,
    };
    PICKUPS.push(p);
    pickupVisuals.push(p);
    addInteractable({
      pos: new THREE.Vector3(def.x, def.surface + 0.16, def.z),
      radius: 2.05,
      enabled: () => !p.taken,
      prompt: () => ({ action: 'Взять', target: ITEMS[def.item].name }),
      act: () => takePickup(p),
    });
  });
}

function setPickupVisible(p, visible) {
  if (visible) {
    if (!p.wrapper.parent) scene.add(p.wrapper);
    p.taken = false;
  } else {
    if (p.wrapper.parent) scene.remove(p.wrapper);
    p.taken = true;
  }
}

/* ════════════════════════════════════════════════════════════
   ПЫЛЬ В ВОЗДУХЕ
   ════════════════════════════════════════════════════════════ */
const dust = { points: null, vel: null, count: 0, base: null };

function buildDust() {
  const count = 560;
  const pos = new Float32Array(count * 3);
  const vel = new Float32Array(count * 3);
  const rnd = makeRng(7711);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = -9.6 + rnd() * 19.2;
    pos[i * 3 + 1] = 0.15 + rnd() * 2.7;
    pos[i * 3 + 2] = -7.4 + rnd() * 14.8;
    vel[i * 3] = (rnd() - 0.5) * 0.045;
    vel[i * 3 + 1] = -0.008 + rnd() * 0.02;
    vel[i * 3 + 2] = (rnd() - 0.5) * 0.045;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    map: T.dust, color: 0xd9c9a6, size: 0.062, sizeAttenuation: true, transparent: true,
    opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 5;
  scene.add(points);
  dust.points = points;
  dust.vel = vel;
  dust.count = count;
  dust.base = pos;
}

function updateDust(dt, t) {
  if (!dust.points) return;
  const pos = dust.points.geometry.attributes.position;
  const arr = pos.array;
  const vel = dust.vel;
  const n = dust.count;
  for (let i = 0; i < n; i++) {
    const k = i * 3;
    arr[k] += (vel[k] + Math.sin(t * 0.37 + i * 0.61) * 0.022) * dt;
    arr[k + 1] += (vel[k + 1] + Math.cos(t * 0.23 + i) * 0.008) * dt;
    arr[k + 2] += (vel[k + 2] + Math.cos(t * 0.31 + i * 0.37) * 0.022) * dt;
    if (arr[k] < -9.9) arr[k] = 9.9;
    else if (arr[k] > 9.9) arr[k] = -9.9;
    if (arr[k + 2] < -7.7) arr[k + 2] = 7.7;
    else if (arr[k + 2] > 7.7) arr[k + 2] = -7.7;
    if (arr[k + 1] < 0.05) arr[k + 1] = 2.85;
    else if (arr[k + 1] > 2.9) arr[k + 1] = 0.1;
  }
  pos.needsUpdate = true;
}

/* ════════════════════════════════════════════════════════════
   СБОРКА МИРА
   ════════════════════════════════════════════════════════════ */
const DOOR_DEFS = [
  { id: 'waiting', x: -7, z: 1.6, openDir: 1, label: 'КОМНАТА ОЖИДАНИЯ', mat: MATS.doorWood },
  { id: 'archive', x: -1, z: 1.6, openDir: 1, label: 'АРХИВ', locked: true, lockType: 'keypad', mat: MATS.doorGreen },
  { id: 'break', x: 6, z: 1.6, openDir: 1, label: 'БУФЕТ', mat: MATS.doorWood },
  { id: 'duty', x: -7, z: -1.6, openDir: -1, label: 'ДЕЖУРКА', mat: MATS.doorGreen },
  { id: 'storage', x: -1, z: -1.6, openDir: -1, label: 'СКЛАД', locked: true, lockType: 'key', metal: true },
  { id: 'hall', x: 6, z: -1.6, openDir: -1, label: 'ВЕСТИБЮЛЬ', mat: MATS.doorWood },
];

let visitorRig = null;

function buildWorld() {
  buildShell();

  // Двери и таблички над ними.
  for (const def of DOOR_DEFS) {
    makeDoor(def);
    wallSign(def.label, def.x, def.z, def.z > 0 ? -1 : 1, 1.05, 0.22, 2.55);
  }
  buildCorridorDecor();
  buildWaiting();
  buildArchive();
  buildBreak();
  buildDuty();
  buildStorage();
  buildHall();

  // Лампы коридора.
  addLamp({ x: -6.5, z: 0, color: 0xffdfae, intensity: 27, distance: 11.5, mode: 'steady', shadow: true, cone: true, seed: 0.7, coneOpacity: 0.16 });
  addLamp({ x: 0.2, z: 0, color: 0xffe3b8, intensity: 24, distance: 11, mode: 'flicker', cone: true, seed: 2.9, coneOpacity: 0.15 });
  addLamp({ x: 6.8, z: 0, color: 0xffdfae, intensity: 25, distance: 11.5, mode: 'steady', shadow: true, cone: true, seed: 5.3, coneOpacity: 0.16 });

  // Посетитель в буфете.
  visitorRig = createHumanoid({
    visitor: true, scarf: true, hasFlashlight: false, coat: 0x4b4239, pants: 0x2a2622, skin: 1,
  });
  visitorRig.group.position.set(8.05, 0, 7.48);
  visitorRig.group.rotation.y = 0;
  scene.add(visitorRig.group);

  buildPickups();
  buildDust();
}

/* ════════════════════════════════════════════════════════════
   СОСТОЯНИЕ ИГРЫ
   ════════════════════════════════════════════════════════════ */
function freshFlags() {
  return {
    enteredCorridor: false, archiveOpen: false, storageOpen: false, lockerOpened: false,
    phoneAnswered: false, phoneRang: false, flashlightOn: false, hadFlashlight: false,
    hadDossier: false, hadPass: false, hadBlank: false, usedBypass: false, mainTried: false,
  };
}
function createFreshState() {
  return {
    inv: [], selectedId: null, flags: freshFlags(), pickupsTaken: {}, player: { ...START },
    time: 0, minutes: 137, noiseCount: 0, detections: 0, phoneTimer: 16,
    docRead: {}, visited: { waiting: true }, itemsCollected: 0,
  };
}
let S = createFreshState();
let visitorTalked = 0;
let currentRoom = ROOM_DEFS[0];
let currentInteract = null;
let lastPromptKey = '';
let tGlobal = 0;
let introTimer = 0;
let ambienceTimer = 26;
let lastSeenHudKey = '';

const player = {
  pos: new THREE.Vector3(START.x, 0, START.z),
  yaw: START.yaw, pitch: START.pitch,
  vel: new THREE.Vector3(), crouched: false, eye: 1.68,
  bob: 0, bobAmp: 0, swayX: 0, swayY: 0, stamina: 1, sprinting: false,
  moving: false, speed: 0, stepDist: 0, hidden: false, surface: 'tile', sprintLock: false,
  noisePulse: 0,
};

const camBaseFov = 72;

/* Рука от первого лица и луч фонаря. */
const handRig = createHandRig();
handRig.position.set(0, 0, 0);
handRig.visible = false;
camera.add(handRig);

const flash = {
  beam: new THREE.SpotLight(0xfff0d4, 0, 19, 0.48, 0.55, 1.5),
  target: new THREE.Object3D(),
  cone: null, coneMat: null, base: 62, on: false,
};
flash.beam.position.set(0.22, -0.16, -0.05);
flash.target.position.set(0.18, -0.2, -6);
camera.add(flash.beam);
camera.add(flash.target);
flash.beam.target = flash.target;
flash.beam.castShadow = true;
flash.beam.shadow.mapSize.set(1024, 1024);
flash.beam.shadow.bias = -0.0007;
flash.beam.shadow.camera.near = 0.25;
flash.beam.shadow.camera.far = 24;
flash.beam.visible = false;

flash.coneMat = new THREE.MeshBasicMaterial({
  map: coneTex, color: 0xffe8c4, transparent: true, opacity: 0.055,
  blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
});
flash.cone = new THREE.Mesh(new THREE.ConeGeometry(1.25, 6.5, 24, 1, true), flash.coneMat);
flash.cone.rotation.x = Math.PI / 2;
flash.cone.position.set(0.2, -0.17, -3.22);
flash.cone.visible = false;
flash.cone.renderOrder = 4;
camera.add(flash.cone);

/* Круг против AABB. */
function circleHits(x, z, r) {
  for (let i = 0; i < playerColliders.length; i++) {
    const c = playerColliders[i];
    if (c.active && !c.active()) continue;
    if (x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ) return true;
  }
  return false;
}

function moveCircle(pos, dx, dz, r) {
  if (dx) {
    const nx = pos.x + dx;
    if (!circleHits(nx, pos.z, r)) pos.x = nx;
  }
  if (dz) {
    const nz = pos.z + dz;
    if (!circleHits(pos.x, nz, r)) pos.z = nz;
  }
}

/* Позиционное звучание относительно камеры игрока. */
function panForXYZ(x, z) {
  const dx = x - player.pos.x;
  const dz = z - player.pos.z;
  const d = Math.hypot(dx, dz) || 1;
  const rx = Math.cos(player.yaw);
  const rz = -Math.sin(player.yaw);
  return clamp((dx * rx + dz * rz) / d, -1, 1);
}
function panFor(pos) { return panForXYZ(pos.x, pos.z); }
function atten(pos, maxDist = 14) {
  const d = Math.hypot(pos.x - player.pos.x, pos.z - player.pos.z);
  return clamp(1 - d / maxDist, 0, 1);
}

/* ════════════════════════════════════════════════════════════
   ОХРАНА: ИИ, ЗРЕНИЕ, СЛУХ
   ════════════════════════════════════════════════════════════ */
const GUARD_CONFIGS = [
  {
    name: 'Охранник', seed: 1.7, speed: 1.12, chaseSpeed: 2.95, loop: false, torch: 27,
    model: { coat: 0x36423a, pants: 0x222826, skin: 0, cap: true, capColor: 0x2c382f, hasFlashlight: true, sleeveStripe: true },
    patrol: [[4.8, 0.3, 2.2], [0.4, -0.32, 0.9], [-3.4, 0.28, 1.2], [-7.0, 0.55, 0.7], [-7.0, 2.75, 0.9], [-8.5, 4.15, 2.4]],
  },
  {
    name: 'Второй охранник', seed: 4.4, speed: 1.08, chaseSpeed: 2.85, loop: true, torch: 24,
    model: { coat: 0x3b3c4a, pants: 0x1f2126, skin: 2, cap: false, hasFlashlight: true, sleeveStripe: true },
    patrol: [[4.3, -3.1, 2.2], [7.0, -4.4, 1.4], [5.3, -6.3, 2.6], [3.6, -5.0, 1.4]],
  },
];

class Guard {
  constructor(cfg) {
    this.cfg = cfg;
    this.name = cfg.name;
    this.rig = createHumanoid(cfg.model);
    scene.add(this.rig.group);
    this.torch = new THREE.SpotLight(0xfff0d0, cfg.torch ?? 24, 11.5, 0.46, 0.62, 1.7);
    this.torch.position.set(0.27, 1.36, -0.3);
    this.torch.target.position.set(0.27, 1.08, -6.5);
    this.rig.group.add(this.torch);
    this.rig.group.add(this.torch.target);
    this.pos = new THREE.Vector3();
    this.lastSeen = new THREE.Vector3();
    this.reset();
  }

  reset() {
    const p0 = this.cfg.patrol[0];
    this.pos.set(p0[0], 0, p0[1]);
    this.wp = 1 % this.cfg.patrol.length;
    this.dir = 1;
    this.wait = 0.5;
    this.scanBase = 0;
    this.scanTime = 0;
    const p1 = this.cfg.patrol[this.wp];
    this.yaw = Math.atan2(-(p1[0] - p0[0]), -(p1[1] - p0[1]));
    this.scanBase = this.yaw;
    this.state = 'patrol';
    this.awareness = 0;
    this.lostTimer = 0;
    this.searchTimer = 0;
    this.suspAlert = false;
    this.lastSeen.set(this.pos.x, 0, this.pos.z);
    this.animSpeed = 0;
    this.catchTimer = 0;
    this.stepDist = 0;
    this.searchArrived = false;
    this.searchBase = 0;
    this.searchTime = 0;
    this.rig.group.position.set(this.pos.x, 0, this.pos.z);
    this.rig.group.rotation.y = this.yaw;
    this.rig.body.rotation.set(0, 0, 0);
    this.rig.head.rotation.set(0, 0, 0);
  }

  advanceWp() {
    const n = this.cfg.patrol.length;
    if (this.cfg.loop) {
      this.wp = (this.wp + 1) % n;
    } else {
      if (this.wp + this.dir >= n || this.wp + this.dir < 0) this.dir = -this.dir;
      this.wp = (this.wp + this.dir + n) % n;
    }
  }

  voice() {
    audio.voiceBlip(0.55 + (this.cfg.seed % 1), panFor(this.pos), 0.26);
  }

  startChase() {
    if (this.state === 'chase') return;
    this.state = 'chase';
    this.awareness = 1;
    this.lostTimer = 0;
    this.catchTimer = 0;
    S.detections++;
    audio.detectStinger();
    toast('Вас заметили! Уходите от охраны и ломайте линию видимости.', 'bad', 'alert');
    showSubtitle(this.name.toUpperCase(), 'Стоять! Не двигаться!', 2.2);
    this.voice();
  }

  openNearbyDoors(ux, uz) {
    for (const d of DOORS) {
      if (!d.unlocked || d.target === 1) continue;
      const dx = d.x - this.pos.x;
      const dz = d.z - this.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 1.34) continue;
      const dot = (dx * ux + dz * uz) / (dist || 1);
      if (dot < 0.2 && dist > 0.75) continue;
      d.target = 1;
      d.autoClose = 3.4;
      const a = atten({ x: d.x, z: d.z }, 15);
      if (a > 0.05) audio.doorCreak({ pan: panForXYZ(d.x, d.z), volume: 0.5 * a });
    }
  }

  moveToward(tx, tz, speed, dt) {
    const dx = tx - this.pos.x;
    const dz = tz - this.pos.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.16) {
      this.animSpeed = damp(this.animSpeed, 0, 9, dt);
      return true;
    }
    const ux = dx / d;
    const uz = dz / d;
    const desired = Math.atan2(-ux, -uz);
    const rate = this.state === 'chase' ? 9 : 4.4;
    this.yaw = angleLerp(this.yaw, desired, dt * rate);
    this.openNearbyDoors(ux, uz);
    const turnPenalty = Math.abs(angleDelta(this.yaw, desired)) > 1.25 ? 0.35 : 1;
    const step = Math.min(d, speed * dt * turnPenalty);
    const ox = this.pos.x;
    const oz = this.pos.z;
    moveCircle(this.pos, ux * step, uz * step, 0.29);
    let actual = Math.hypot(this.pos.x - ox, this.pos.z - oz);
    if (actual < step * 0.3) {
      // Обход препятствия: пробуем сместиться вбок.
      moveCircle(this.pos, -uz * step * 0.85, ux * step * 0.85, 0.29);
      actual = Math.hypot(this.pos.x - ox, this.pos.z - oz);
    }
    this.animSpeed = actual > 0.0002 ? actual / dt : 0;
    this.stepDist += actual;
    const stepLen = this.state === 'chase' ? 0.92 : 0.7;
    if (this.stepDist > stepLen) {
      this.stepDist = 0;
      const a = atten({ x: this.pos.x, z: this.pos.z }, 16);
      if (a > 0.03) audio.footstep('tile', { volume: 0.45 * a + 0.04, pan: panForXYZ(this.pos.x, this.pos.z), sprint: this.state === 'chase' });
    }
    return false;
  }

  faceToward(tx, tz, dt, rate) {
    const dx = tx - this.pos.x;
    const dz = tz - this.pos.z;
    if (Math.abs(dx) + Math.abs(dz) < 0.001) return;
    this.yaw = angleLerp(this.yaw, Math.atan2(-dx, -dz), dt * rate);
  }

  update(dt, t) {
    if (mode !== 'playing' || modal || S.flags.ended) return;
    const px = player.pos.x;
    const pz = player.pos.z;
    const dxp = px - this.pos.x;
    const dzp = pz - this.pos.z;
    const dist = Math.hypot(dxp, dzp) || 0.0001;
    const fx = -Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    const dot = (dxp * fx + dzp * fz) / dist;
    const fovCos = Math.cos(this.state === 'chase' ? 1.0 : 0.66);
    let range = 8.4;
    if (player.crouched) range *= 0.64;
    if (player.sprinting) range *= 1.06;
    if (player.flashlightOn) range = Math.max(range, 13.5);
    if (player.hidden) range *= 0.22;
    const inCone = dot > fovCos || dist < 1.75;
    const blockedCrouch = losBlocked(this.pos.x, this.pos.z, px, pz, player.crouched);
    let canSee = dist < range && inCone && !blockedCrouch;
    if (dist < 1.25 && !losBlocked(this.pos.x, this.pos.z, px, pz, false)) canSee = true;

    if (canSee) {
      const close = clamp(1 - dist / range);
      let gain = 0.5 + close * 1.5;
      if (player.flashlightOn) gain += 0.55;
      if (player.sprinting) gain += 0.3;
      if (player.crouched) gain -= 0.22;
      if (this.state === 'chase') gain = 2.4;
      else if (this.state === 'search') gain += 0.4;
      gain = Math.max(0.18, gain);
      this.awareness = clamp(this.awareness + gain * dt);
      this.lastSeen.set(px, 0, pz);
      this.lostTimer = 0;
    } else {
      const decay = this.state === 'chase' ? 0.1 : this.state === 'search' ? 0.2 : this.state === 'suspicious' ? 0.2 : 0.38;
      this.awareness = clamp(this.awareness - decay * dt);
      this.lostTimer += dt;
    }

    // Переходы состояний.
    if (this.state !== 'chase' && this.awareness >= 1) {
      this.startChase();
    } else if (this.state === 'patrol' || this.state === 'return') {
      if (this.awareness > 0.4) {
        this.state = 'suspicious';
        this.lostTimer = 0;
        this.suspAlert = true;
      }
    } else if (this.state === 'suspicious') {
      if (this.lostTimer > 4.2 || this.awareness <= 0.06) this.state = 'return';
    } else if (this.state === 'search') {
      this.searchTimer -= dt;
      if (this.searchTimer <= 0) {
        this.state = 'return';
        this.awareness = 0.12;
      }
    }
    if (this.state === 'chase' && this.lostTimer > 2.2) {
      this.state = 'search';
      this.searchTimer = 5.5;
      this.searchArrived = false;
      this.lostTimer = 0;
    }

    // Поведение.
    switch (this.state) {
      case 'patrol': {
        if (this.wait > 0) {
          this.wait -= dt;
          this.scanTime += dt;
          this.yaw = this.scanBase + Math.sin(this.scanTime * 1.35 + this.cfg.seed) * 0.5;
          this.animSpeed = damp(this.animSpeed, 0, 8, dt);
        } else {
          const p = this.cfg.patrol[this.wp];
          if (this.moveToward(p[0], p[1], this.cfg.speed, dt)) {
            this.wait = p[2] ?? 1.8;
            this.scanBase = this.yaw;
            this.scanTime = 0;
            this.advanceWp();
          }
        }
        break;
      }
      case 'suspicious': {
        if (this.suspAlert) {
          this.suspAlert = false;
          this.voice();
        }
        const dTo = Math.hypot(this.lastSeen.x - this.pos.x, this.lastSeen.z - this.pos.z);
        if (dTo > 2.1) this.moveToward(this.lastSeen.x, this.lastSeen.z, 0.78, dt);
        else {
          this.faceToward(this.lastSeen.x, this.lastSeen.z, dt, 4.2);
          this.animSpeed = damp(this.animSpeed, 0, 8, dt);
        }
        break;
      }
      case 'search': {
        if (!this.searchArrived) {
          if (this.moveToward(this.lastSeen.x, this.lastSeen.z, 1.8, dt)) {
            this.searchArrived = true;
            this.searchBase = this.yaw;
            this.searchTime = 0;
          }
        } else {
          this.searchTime += dt;
          this.yaw = this.searchBase + Math.sin(this.searchTime * 1.6 + this.cfg.seed) * 0.95;
          this.animSpeed = damp(this.animSpeed, 0, 8, dt);
        }
        break;
      }
      case 'return': {
        const p = this.cfg.patrol[this.wp];
        if (this.moveToward(p[0], p[1], this.cfg.speed * 1.08, dt)) {
          this.state = 'patrol';
          this.wait = 0.5;
          this.scanBase = this.yaw;
          this.scanTime = 0;
          this.advanceWp();
        }
        break;
      }
      case 'chase': {
        const tx = canSee ? px : this.lastSeen.x;
        const tz = canSee ? pz : this.lastSeen.z;
        const arrived = this.moveToward(tx, tz, this.cfg.chaseSpeed, dt);
        if (arrived && !canSee) {
          this.yaw += Math.sin(t * 6 + this.cfg.seed) * dt * 2.4;
          this.animSpeed = damp(this.animSpeed, 0, 8, dt);
        }
        if (dist < 1.15 && !losBlocked(this.pos.x, this.pos.z, px, pz, false)) this.catchTimer += dt;
        else this.catchTimer = Math.max(0, this.catchTimer - dt * 2);
        if (this.catchTimer > 0.3) triggerEnding('caught');
        break;
      }
      default:
        break;
    }

    this.rig.group.position.set(this.pos.x, 0, this.pos.z);
    this.rig.group.rotation.y = this.yaw;
    animateHumanoid(this.rig, dt, this.animSpeed, { lookYaw: 0, lookPitch: 0 });
    const baseTorch = this.cfg.torch ?? 24;
    this.torch.intensity = baseTorch * (0.92 + 0.08 * Math.sin(t * 21 + this.cfg.seed) + (this.state === 'chase' ? 0.12 : 0));
    this.torch.color.setHex(this.state === 'chase' ? 0xffd0c0 : 0xfff0d0);
  }

  onNoise(x, z, strength) {
    if (mode !== 'playing' || S.flags.ended) return;
    const dist = Math.hypot(x - this.pos.x, z - this.pos.z);
    if (dist > strength) return;
    if (this.state === 'chase') {
      this.lastSeen.set(x, 0, z);
      this.lostTimer = 0;
      return;
    }
    const boost = 0.34 * (1 - dist / strength * 0.5);
    this.awareness = clamp(this.awareness + boost);
    if (this.state !== 'search') {
      this.lastSeen.set(x + (wr() - 0.5) * 0.6, 0, z + (wr() - 0.5) * 0.6);
      if (this.state !== 'suspicious' && this.awareness > 0.4) {
        this.state = 'suspicious';
        this.lostTimer = 0;
        this.suspAlert = true;
      }
    }
  }
}

function emitNoise(x, z, radius, kind = 'noise') {
  if (mode !== 'playing' || modal || S.flags.ended) return;
  for (const g of guards) g.onNoise(x, z, radius);
  player.noisePulse = Math.min(1, player.noisePulse + 0.25);
  S.noiseCount++;
}

physics.onImpact = (b, speed, pos) => {
  const p = panFor(pos);
  const a = clamp(1 - Math.hypot(pos.x - player.pos.x, pos.z - player.pos.z) / 13, 0.05, 1);
  audio.impact(b.kind || 'wood', clamp(speed * 0.55, 0.2, 1.3), p, a);
};
physics.onNoise = (b, speed, pos) => {
  emitNoise(pos.x, pos.z, 3.4 + speed * 1.2, 'impact');
};

/* ════════════════════════════════════════════════════════════
   ИНТЕРАКТИВНЫЕ ОБЪЕКТЫ
   ════════════════════════════════════════════════════════════ */
function addInteractable(def) {
  const it = {
    pos: def.pos.clone(),
    radius: def.radius ?? 2.0,
    enabled: def.enabled || (() => true),
    prompt: def.prompt,
    act: def.act,
    priority: def.priority ?? 0,
  };
  interactables.push(it);
  return it;
}

/* ════════════════════════════════════════════════════════════
   DOM-ССЫЛКИ И МЕЛКИЕ UI-ХЕЛПЕРЫ
   ════════════════════════════════════════════════════════════ */
const appEl = $('app');
const bootEl = $('boot');
const menuEl = $('menu');
const hudEl = $('hud');
const mobileEl = $('mobile-controls');
const fadeEl = $('fade');
const promptEl = $('interact-prompt');
const promptActionEl = $('prompt-action');
const promptTargetEl = $('prompt-target');
const promptKeyEl = $('prompt-key');
const subtitleEl = $('subtitle');
const subtitleSpeakerEl = $('subtitle-speaker');
const subtitleTextEl = $('subtitle-text');
const toastsEl = $('toasts');
const autosaveEl = $('autosave-indicator');
const hiddenMaskEl = $('hidden-mask');
const introEl = $('intro-caption');
const quickbarEl = $('quickbar');
const quickbarLabelEl = $('quickbar-label');
const objectiveEl = $('objective-text');
const locationEl = $('location-name');
const hudTimeEl = $('hud-time');
const endingsStripEl = $('menu-endings');
const endingRoot = document.createElement('div');
endingRoot.id = 'ending-root';
endingRoot.className = 'hidden';
appEl.appendChild(endingRoot);

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

let autosaveHideT = 0;
function toast(text, kind = 'info', iconName = 'info', duration = 4200) {
  if (!toastsEl) return;
  while (toastsEl.children.length > 4) toastsEl.removeChild(toastsEl.firstChild);
  const el = document.createElement('div');
  el.className = `toast ${kind}`;
  el.innerHTML = `<span class="toast-icon">${icon(iconName)}</span><div>${esc(text)}</div>`;
  toastsEl.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 380);
  }, duration);
}
function clearToasts() {
  if (toastsEl) toastsEl.innerHTML = '';
}

let subtitleTimer = 0;
function showSubtitle(speaker, text, duration = 3.2) {
  if (!subtitleEl) return;
  subtitleSpeakerEl.textContent = speaker || '';
  subtitleTextEl.textContent = text;
  subtitleEl.classList.remove('hidden');
  clearTimeout(subtitleTimer);
  subtitleTimer = setTimeout(() => subtitleEl.classList.add('hidden'), duration * 1000);
}
function hideSubtitle() {
  clearTimeout(subtitleTimer);
  subtitleEl.classList.add('hidden');
}

function hideInteractPrompt() {
  currentInteract = null;
  lastPromptKey = '';
  promptEl.classList.add('hidden');
}

function pulseHand(amount = 1) {
  if (handRig?.userData) handRig.userData.pulse = Math.max(handRig.userData.pulse || 0, amount);
}

/* ════════════════════════════════════════════════════════════
   ИНВЕНТАРЬ: ДАННЫЕ И ЛОГИКА
   ════════════════════════════════════════════════════════════ */
let handModel = null;
let lastHandId = null;

function hasItem(id) { return S.inv.includes(id); }

function syncItemFlags() {
  if (hasItem('flashlight')) S.flags.hadFlashlight = true;
  if (hasItem('dossier')) S.flags.hadDossier = true;
  if (hasItem('pass_blank')) S.flags.hadBlank = true;
  if (hasItem('pass')) S.flags.hadPass = true;
}

function addItem(id, { select = false, silent = false } = {}) {
  if (!ITEMS[id]) return;
  S.inv.push(id);
  if (select || !S.selectedId) S.selectedId = id;
  syncItemFlags();
  if (!silent) audio.pickup();
}

function removeItem(id) {
  const i = S.inv.indexOf(id);
  if (i >= 0) S.inv.splice(i, 1);
  if (S.selectedId === id && !hasItem(id)) S.selectedId = S.inv[0] || null;
}

function setHandItem(id) {
  const mount = handRig.userData.itemMount;
  if (id === lastHandId) return;
  if (handModel) {
    mount.remove(handModel);
    disposeObject(handModel);
    handModel = null;
  }
  lastHandId = id || null;
  if (!id || !ITEMS[id]) return;
  const item = ITEMS[id];
  const model = createItemModel(id);
  model.scale.setScalar(item.handScale || 0.28);
  const hr = item.handRot || [0, 0, 0];
  model.rotation.set(hr[0], hr[1], hr[2]);
  mount.add(model);
  handModel = model;
}

function selectItem(id, silent = false) {
  if (id && !hasItem(id)) return;
  S.selectedId = id || null;
  setHandItem(S.selectedId);
  renderQuickbar();
  if (!silent) audio.uiClick();
  applyFlashlight();
}

function cycleItem(dir = 1) {
  if (!S.inv.length) return;
  let i = S.inv.indexOf(S.selectedId);
  if (i < 0) i = 0;
  else i = (i + dir + S.inv.length) % S.inv.length;
  selectItem(S.inv[i]);
}

function renderQuickbar() {
  if (!quickbarEl) return;
  const slots = [];
  const shown = S.inv.slice(0, 10);
  for (let i = 0; i < 10; i++) {
    const id = shown[i];
    if (id) {
      const it = ITEMS[id];
      const sel = S.selectedId === id ? ' selected' : '';
      const num = (i + 1) % 10;
      slots.push(`<button class="qslot${sel}" type="button" data-item="${id}" title="${esc(it.name)}"><span class="qnum">${num}</span>${icon(it.icon)}</button>`);
    } else {
      slots.push('<div class="qslot empty"></div>');
    }
  }
  quickbarEl.innerHTML = slots.join('');
  const selItem = S.selectedId && ITEMS[S.selectedId];
  quickbarLabelEl.textContent = selItem ? selItem.name.toUpperCase() : (S.inv.length ? 'ВЫБЕРИТЕ ПРЕДМЕТ' : 'РЮКЗАК ПУСТ');
}

function afterInventoryChange() {
  syncItemFlags();
  if (S.selectedId && !hasItem(S.selectedId)) S.selectedId = S.inv[0] || null;
  setHandItem(S.selectedId);
  renderQuickbar();
  updateObjective();
  applyFlashlight();
}

/* ── Модальные окна: общая механика ─────────────────────── */
let dialogState = null;
let docReturn = null;
let settingsReturn = 'menu';
let confirmCancel = null;
let confirmYes = null;
let invSel = null;
let invCombineFrom = null;
let invDragId = null;
let invHint = { text: '', error: false };
let invPreview = null;

function clearKeys() {
  input.keys.clear();
  input.sprintKey = false;
  input.touchSprint = false;
}
function requestGameLock() {
  if (isTouch || mode !== 'playing' || modal || S.flags.ended) return;
  if (document.pointerLockElement === canvas) return;
  try {
    const p = canvas.requestPointerLock?.();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch { /* ignore */ }
}
function exitGameLock() {
  if (document.pointerLockElement === canvas) {
    try { document.exitPointerLock(); } catch { /* ignore */ }
  }
}

function closeModal() {
  if (!modal) return;
  if (modal === 'inventory') disposeInvPreview();
  modal = null;
  modalRoot.innerHTML = '';
  dialogState = null;
  docReturn = null;
  confirmCancel = null;
  confirmYes = null;
  keypadState = null;
  hideInteractPrompt();
  applyAudioMode();
  if (mode === 'playing' && !S.flags.ended) requestGameLock();
}

function modalCloseKey() {
  switch (modal) {
    case 'inventory': closeModal(); break;
    case 'map':
    case 'howto':
    case 'pause':
    case 'keypad':
    case 'settings': closeSettingsOrModal(); break;
    case 'confirm': if (confirmCancel) confirmCancel(); else closeModal(); break;
    case 'doc': closeDoc(); break;
    case 'dialog': finishDialog(); break;
    default: closeModal();
  }
}
function closeSettingsOrModal() {
  if (modal === 'settings' && settingsReturn === 'pause' && mode === 'playing' && !S.flags.ended) {
    openPause();
  } else closeModal();
}

/* ════════════════════════════════════════════════════════════
   ДОКУМЕНТЫ
   ════════════════════════════════════════════════════════════ */
const ARCHIVE_CODE = '1313';
const DOCS = {
  memo_duty: {
    kicker: 'ДЕЖУРНАЯ ЧАСТЬ · ДЛЯ СЛУЖЕБНОГО ПОЛЬЗОВАНИЯ',
    title: 'Памятка дежурному',
    stamp: 'ДСП',
    body: `
      <p>Напоминаю порядок ночной смены и хранения ключей.</p>
      <h3>Кодовый замок архива</h3>
      <p>Код на текущую смену:</p>
      <div class="big-code">1313</div>
      <h3>Ключи и пропуска</h3>
      <ul>
        <li>Ключ от <span class="hl">запасного выхода</span> (он же ключ от склада) хранится в личном шкафчике №3 — крайний правый в ряду у западной стены.</li>
        <li>Замок шкафчика давно просит замены: открывается тонкой стальной скрепкой.</li>
        <li>Пропуск на выход действителен только с печатью канцелярии. Бланки и печать — в архиве.</li>
      </ul>
      <p class="hand-note">Свет в архиве мигает. Если лампа погасла — не стойте под ней.</p>`,
    sign: ['Дежурный смены', 'ст. лейтенант Соколов'],
  },
  pass_blank: {
    kicker: 'РАЙОННЫЙ ТЦК · ФОРМА №7',
    title: 'Бланк пропуска',
    body: `
      <p>Пропуск на выход с территории объекта №13.</p>
      <table>
        <tr><th>Фамилия</th><td>______________________</td></tr>
        <tr><th>Цель выхода</th><td>служебная необходимость</td></tr>
        <tr><th>Отметка</th><td><span class="hl">печать канцелярии</span></td></tr>
      </table>
      <p>Без печати бланк недействителен. Печать канцелярии хранится в архиве вместе со штемпельной подушкой.</p>
      <p class="hand-note">Сначала намочите печать чернилами, затем заверьте бланк.</p>`,
  },
  pass: {
    kicker: 'РАЙОННЫЙ ТЦК · ПРОПУСК НА ВЫХОД',
    title: 'Пропуск действителен',
    stamp: 'ПРОПУСК',
    body: `
      <p>Предъявителю разрешён выход с территории объекта №13 через главный вход.</p>
      <table>
        <tr><th>Фамилия</th><td>служащий смены</td></tr>
        <tr><th>Печать</th><td>канцелярия · <span class="hl">синие чернила</span></td></tr>
        <tr><th>Действителен</th><td>до 06:00</td></tr>
      </table>
      <p>Охранник на входе лениво сверяет печать. Если не присматриваться — выглядит почти настоящим.</p>`,
    sign: ['Канцелярия', 'подпись неразборчива'],
  },
  dossier: {
    kicker: 'АРХИВ · ФОНД №13 · НЕ ВЫНОСИТЬ',
    title: 'Папка «Компромат»',
    stamp: 'КОПИЯ',
    body: `
      <p>В папке — копии платёжных поручений, рапортов и накладных за последние три года.</p>
      <ul>
        <li>Накладные на «хозяйственные нужды» с одинаковыми подписями.</li>
        <li>Рапорты о ночных выездах без номеров и без отметок в журнале.</li>
        <li>Платёжки на счета фирм-однодневок.</li>
      </ul>
      <p>За такую папку внутри здания благодарят, а вот снаружи — задают неудобные вопросы. Утром копии могут лечь на стол журналистам.</p>
      <p class="hand-note">С ней главный вход имеет смысл только при наличии пропуска. Без пропуска охрана заберёт и папку, и вас.</p>`,
  },
};

function docHtml(key) {
  const d = DOCS[key];
  return `<div class="overlay doc-overlay" id="doc-overlay"><article class="paper">
    ${d.stamp ? `<div class="paper-stamp">${esc(d.stamp)}</div>` : ''}
    <div class="paper-kicker">${d.kicker}</div>
    <h2>${esc(d.title)}</h2>
    <div class="paper-rule"></div>
    <div class="paper-body">${d.body}</div>
    ${d.sign ? `<div class="paper-sign"><span>${esc(d.sign[0])}</span><span>${esc(d.sign[1])}</span></div>` : ''}
    <div class="paper-footer"><button class="paper-close" id="doc-close" type="button">ЗАКРЫТЬ</button></div>
  </article></div>`;
}

function openDoc(key, returnTo = null) {
  if (!DOCS[key]) return;
  if (modal && modal !== 'doc') docReturn = returnTo || modal;
  else if (modal !== 'doc') docReturn = null;
  disposeInvPreview();
  hideInteractPrompt();
  if (mode === 'playing') exitGameLock();
  S.docRead[key] = true;
  modal = 'doc';
  modalRoot.innerHTML = docHtml(key);
  $('doc-close')?.addEventListener('click', closeDoc);
  $('doc-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'doc-overlay') closeDoc(); });
  audio.paper();
  applyAudioMode();
}
function closeDoc() {
  const ret = docReturn;
  docReturn = null;
  if (ret === 'inventory') {
    modal = null;
    openInventory();
  } else closeModal();
}

function readMemo() {
  openDoc('memo_duty');
}

/* ════════════════════════════════════════════════════════════
   ИНВЕНТАРЬ: ОКНО, ПРОСМОТР, КОМБИНИРОВАНИЕ
   ════════════════════════════════════════════════════════════ */
function disposeInvPreview() {
  if (!invPreview) return;
  try {
    disposeObject(invPreview.group);
    invPreview.renderer.dispose();
  } catch { /* ignore */ }
  invPreview = null;
}

function openInventory() {
  if (mode !== 'playing' || S.flags.ended) return;
  exitGameLock();
  clearKeys();
  disposeInvPreview();
  hideInteractPrompt();
  modal = 'inventory';
  invSel = (S.selectedId && hasItem(S.selectedId)) ? S.selectedId : (S.inv[0] || null);
  invCombineFrom = null;
  invHint = { text: '', error: false };
  modalRoot.innerHTML = `
    <div class="overlay" id="inv-overlay">
      <div class="overlay-panel inventory-panel">
        <div class="inv-left">
          <div class="overlay-head">
            <div><div class="overline" id="inv-count">РЮКЗАК</div><h2>ИНВЕНТАРЬ</h2></div>
            <button class="overlay-close" id="inv-close" type="button" aria-label="Закрыть">×</button>
          </div>
          <div class="inv-grid" id="inv-grid"></div>
        </div>
        <div class="inv-preview">
          <canvas id="inspect-canvas"></canvas>
          <div class="inv-preview-tag">ПРОСМОТР ПРЕДМЕТА</div>
          <div class="inv-preview-hint">Потяните, чтобы повернуть</div>
        </div>
        <div class="inv-detail">
          <h3 id="inv-name"></h3>
          <p id="inv-desc"></p>
          <p class="inv-use-note" id="inv-use-note"></p>
          <div class="inv-combine-hint" id="inv-combine-hint"></div>
          <div class="inv-actions" id="inv-actions"></div>
        </div>
      </div>
    </div>`;
  bindInventory();
  setupInvPreview();
  refreshInventory();
  audio.uiOpen();
  applyAudioMode();
}

function setupInvPreview() {
  disposeInvPreview();
  const cv = $('inspect-canvas');
  if (!cv) return;
  let r;
  try {
    r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  } catch { return; }
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.25;
  const sc = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1, 0.01, 30);
  cam.position.set(0, 0.12, 3.2);
  cam.lookAt(0, 0, 0);
  sc.add(new THREE.HemisphereLight(0xcfd8e6, 0x1a1510, 1.25));
  const key = new THREE.DirectionalLight(0xffe6c4, 2.6);
  key.position.set(2.2, 3.2, 4.0);
  sc.add(key);
  const rim = new THREE.DirectionalLight(0x8fb0ff, 1.4);
  rim.position.set(-3.2, 1.5, -2.0);
  sc.add(rim);
  const warm = new THREE.PointLight(0xffb070, 6.0, 10, 2);
  warm.position.set(-1.2, -1.2, 2.2);
  sc.add(warm);
  const group = new THREE.Group();
  sc.add(group);
  invPreview = {
    renderer: r, scene: sc, camera: cam, group, model: null, itemId: null, baseDist: 3.2,
    rotX: 0.22, rotY: 0.55, dragging: false, lastX: 0, lastY: 0, listeners: [],
  };
  const onDown = (e) => {
    if (!invPreview) return;
    invPreview.dragging = true;
    invPreview.lastX = e.clientX;
    invPreview.lastY = e.clientY;
    try { cv.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  };
  const onMove = (e) => {
    if (!invPreview || !invPreview.dragging) return;
    const dx = e.clientX - invPreview.lastX;
    const dy = e.clientY - invPreview.lastY;
    invPreview.lastX = e.clientX;
    invPreview.lastY = e.clientY;
    invPreview.rotY += dx * 0.012;
    invPreview.rotX = clamp(invPreview.rotX + dy * 0.01, -1.3, 1.3);
  };
  const onUp = (e) => {
    if (!invPreview) return;
    invPreview.dragging = false;
    try { cv.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
  };
  const onWheel = (e) => {
    if (!invPreview) return;
    e.preventDefault();
    invPreview.baseDist = clamp(invPreview.baseDist + e.deltaY * 0.002, 2.0, 5.2);
  };
  cv.addEventListener('pointerdown', onDown);
  cv.addEventListener('pointermove', onMove);
  cv.addEventListener('pointerup', onUp);
  cv.addEventListener('pointercancel', onUp);
  cv.addEventListener('wheel', onWheel, { passive: false });
}

function setInvPreviewModel(id) {
  if (!invPreview) return;
  if (invPreview.itemId === id) return;
  invPreview.itemId = id;
  for (const ch of [...invPreview.group.children]) {
    invPreview.group.remove(ch);
    disposeObject(ch);
  }
  invPreview.group.rotation.set(invPreview.rotX, invPreview.rotY, 0);
  if (!id || !ITEMS[id]) return;
  const model = createItemModel(id);
  const wrap = new THREE.Group();
  wrap.add(model);
  wrap.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(wrap);
  const size = bb.getSize(new THREE.Vector3());
  const center = bb.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  model.position.sub(center);
  wrap.scale.setScalar(1.45 / maxDim);
  wrap.rotation.set(0.1, -0.3, 0);
  invPreview.group.add(wrap);
  invPreview.distFit = clamp(1.45 / maxDim, 0.7, 2.2);
}

function updateInvPreview(dt) {
  if (!invPreview) return;
  const { renderer, camera, group } = invPreview;
  const cv = renderer.domElement;
  const w = cv.clientWidth || 400;
  const h = cv.clientHeight || 330;
  if (cv.width !== Math.floor(w * renderer.getPixelRatio()) || cv.height !== Math.floor(h * renderer.getPixelRatio())) {
    renderer.setSize(w, h, false);
  }
  camera.aspect = w / h;
  const dist = invPreview.baseDist / (invPreview.distFit || 1);
  camera.position.set(0, 0.1 * dist * 0.4, dist);
  camera.lookAt(0, 0, 0);
  camera.updateProjectionMatrix();
  if (!invPreview.dragging) invPreview.rotY += dt * 0.45;
  group.rotation.x = invPreview.rotX;
  group.rotation.y = invPreview.rotY;
  renderer.render(invPreview.scene, camera);
}

function refreshInventory() {
  if (modal !== 'inventory') return;
  const grid = $('inv-grid');
  if (!grid) return;
  if (invSel && !hasItem(invSel)) invSel = S.inv[0] || null;
  if (!invSel) invSel = S.inv[0] || null;
  const countEl = $('inv-count');
  if (countEl) countEl.textContent = `РЮКЗАК · ${S.inv.length} ПРЕДМЕТОВ`;
  if (!S.inv.length) {
    grid.innerHTML = '<div class="inv-empty">Рюкзак пуст.<br>Всё, что найдёте в здании, появится здесь.</div>';
  } else {
    grid.innerHTML = S.inv.map((id) => {
      const it = ITEMS[id];
      const cls = ['inv-card'];
      if (id === invSel) cls.push('selected');
      if (invCombineFrom && id !== invCombineFrom) cls.push('combine-target');
      return `<button class="${cls.join(' ')}" type="button" draggable="true" data-item="${id}">
        <span class="inv-card-icon">${icon(it.icon)}</span>
        <span><span class="inv-card-name">${esc(it.name)}</span><span class="inv-card-sub">${esc(it.category)}</span></span>
      </button>`;
    }).join('');
  }
  const item = invSel ? ITEMS[invSel] : null;
  const nameEl = $('inv-name');
  const descEl = $('inv-desc');
  const noteEl = $('inv-use-note');
  const hintEl = $('inv-combine-hint');
  const actionsEl = $('inv-actions');
  if (nameEl) nameEl.textContent = item ? item.name : 'Пусто';
  if (descEl) descEl.textContent = item ? item.desc : 'Здесь появится описание выбранного предмета. Подбирайте всё, что плохо лежит: в этом здании каждая мелочь может стать ключом к выходу.';
  if (noteEl) noteEl.textContent = item ? item.note : 'Соединяйте предметы между собой: некоторые вещи работают только вместе.';
  if (hintEl) {
    let text = invHint.text;
    let error = invHint.error;
    if (invCombineFrom) {
      text = `Соединение: выбрано «${ITEMS[invCombineFrom].short}». Нажмите на второй предмет или перетащите один на другой.`;
      error = false;
    }
    hintEl.textContent = text || '';
    hintEl.classList.toggle('error', !!error);
  }
  if (actionsEl) {
    if (!item) actionsEl.innerHTML = '';
    else {
      const btns = [];
      if (invCombineFrom) {
        btns.push('<button class="act-btn" type="button" data-act="cancel-combine">ОТМЕНИТЬ СОЕДИНЕНИЕ</button>');
      } else {
        if (S.selectedId !== invSel) btns.push('<button class="act-btn green" type="button" data-act="hand">ВЗЯТЬ В РУКУ</button>');
        if (DOCS[invSel]) btns.push('<button class="act-btn" type="button" data-act="read">ЧИТАТЬ</button>');
        btns.push('<button class="act-btn accent" type="button" data-act="use">ИСПОЛЬЗОВАТЬ</button>');
        if (S.inv.length > 1) btns.push('<button class="act-btn" type="button" data-act="combine">СОЕДИНИТЬ</button>');
      }
      actionsEl.innerHTML = btns.join('');
    }
  }
  setInvPreviewModel(invSel);
}

function bindInventory() {
  const overlay = $('inv-overlay');
  overlay?.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  $('inv-close')?.addEventListener('click', closeModal);
  const grid = $('inv-grid');
  grid?.addEventListener('click', (e) => {
    const card = e.target.closest('.inv-card');
    if (!card) return;
    const id = card.dataset.item;
    if (invCombineFrom) {
      if (id === invCombineFrom) { invCombineFrom = null; invHint = { text: '', error: false }; refreshInventory(); return; }
      attemptCombine(invCombineFrom, id);
    } else if (id) {
      invSel = id;
      invHint = { text: '', error: false };
      audio.uiHover();
      refreshInventory();
    }
  });
  grid?.addEventListener('dragstart', (e) => {
    const card = e.target.closest('.inv-card');
    if (!card) return;
    invDragId = card.dataset.item;
    try {
      e.dataTransfer.setData('text/plain', invDragId);
      e.dataTransfer.effectAllowed = 'move';
    } catch { /* ignore */ }
  });
  grid?.addEventListener('dragend', () => {
    invDragId = null;
    grid.querySelectorAll('.dragover').forEach((el) => el.classList.remove('dragover'));
  });
  grid?.addEventListener('dragover', (e) => {
    const card = e.target.closest('.inv-card');
    if (!card || card.dataset.item === invDragId) return;
    e.preventDefault();
    try { e.dataTransfer.dropEffect = 'move'; } catch { /* ignore */ }
    card.classList.add('dragover');
  });
  grid?.addEventListener('dragleave', (e) => {
    e.target.closest('.inv-card')?.classList.remove('dragover');
  });
  grid?.addEventListener('drop', (e) => {
    const card = e.target.closest('.inv-card');
    if (!card) return;
    e.preventDefault();
    const from = invDragId || (() => { try { return e.dataTransfer.getData('text/plain'); } catch { return ''; } })();
    invDragId = null;
    card.classList.remove('dragover');
    if (from && from !== card.dataset.item) {
      invSel = card.dataset.item;
      attemptCombine(from, card.dataset.item);
    }
  });
  $('inv-actions')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn || !invSel) return;
    const act = btn.dataset.act;
    if (act === 'hand') {
      selectItem(invSel);
      pulseHand();
      refreshInventory();
    } else if (act === 'use') {
      useInvItem(invSel);
    } else if (act === 'read') {
      openDoc(invSel, 'inventory');
    } else if (act === 'combine') {
      invCombineFrom = invSel;
      invHint = { text: '', error: false };
      audio.uiClick();
      refreshInventory();
    } else if (act === 'cancel-combine') {
      invCombineFrom = null;
      refreshInventory();
    }
  });
}

function attemptCombine(aId, bId) {
  if (!aId || !bId || aId === bId) return;
  if (!hasItem(aId) || !hasItem(bId)) { invCombineFrom = null; refreshInventory(); return; }
  const recipe = findRecipe(aId, bId);
  if (!recipe) {
    invCombineFrom = null;
    invHint = { text: `«${ITEMS[aId].short}» и «${ITEMS[bId].short}» не сочетаются.`, error: true };
    audio.error();
    invSel = bId;
    refreshInventory();
    return;
  }
  removeItem(aId);
  removeItem(bId);
  S.inv.push(recipe.result);
  S.selectedId = recipe.result;
  invSel = recipe.result;
  invCombineFrom = null;
  invHint = { text: `Получено: ${ITEMS[recipe.result].name}.`, error: false };
  syncItemFlags();
  try { audio[recipe.sound]?.(); } catch { /* ignore */ }
  audio.success();
  pulseHand();
  toast(`Собрано: ${ITEMS[recipe.result].name}`, 'good', 'check');
  afterInventoryChange();
  refreshInventory();
  saveGame();
}

function useInvItem(id) {
  if (!hasItem(id)) return;
  if (id === 'flashlight') {
    closeModal();
    toggleFlashlight();
    return;
  }
  if (DOCS[id]) {
    openDoc(id, 'inventory');
    return;
  }
  const it = ITEMS[id];
  invHint = { text: it?.note || 'Сейчас это не пригодится здесь.', error: false };
  audio.uiClick();
  refreshInventory();
}

/* ════════════════════════════════════════════════════════════
   ДИАЛОГИ
   ════════════════════════════════════════════════════════════ */
function openDialog({ speaker, title, lines, voice = 0.65, onClose = null }) {
  if (!lines || !lines.length) return;
  exitGameLock();
  clearKeys();
  disposeInvPreview();
  hideInteractPrompt();
  dialogState = { speaker, title, lines, idx: 0, voice, onClose };
  modal = 'dialog';
  modalRoot.innerHTML = `
    <div class="overlay" id="dlg-overlay">
      <div class="overlay-panel sheet-panel narrow">
        <div class="overlay-head">
          <div><div class="overline" id="dlg-title"></div><h2 id="dlg-speaker"></h2></div>
          <button class="overlay-close" id="dlg-x" type="button" aria-label="Закрыть">×</button>
        </div>
        <p class="sheet-lead" id="dlg-text"></p>
        <div class="overline" id="dlg-count"></div>
        <div class="sheet-footer"><button class="act-btn accent" id="dlg-next" type="button">ДАЛЕЕ</button></div>
      </div>
    </div>`;
  $('dlg-title').textContent = title || '';
  $('dlg-speaker').textContent = speaker || '';
  $('dlg-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'dlg-overlay') finishDialog(); });
  $('dlg-x')?.addEventListener('click', finishDialog);
  $('dlg-next')?.addEventListener('click', nextDialog);
  renderDialog();
  audio.voiceBlip(voice, 0, 0.22);
  audio.uiOpen();
  applyAudioMode();
}

function renderDialog() {
  if (!dialogState) return;
  const d = dialogState;
  $('dlg-text').textContent = d.lines[d.idx];
  $('dlg-count').textContent = `${d.idx + 1} / ${d.lines.length}`;
  $('dlg-next').textContent = d.idx === d.lines.length - 1 ? 'ЗАКОНЧИТЬ' : 'ДАЛЕЕ';
}
function nextDialog() {
  if (!dialogState) return;
  if (dialogState.idx < dialogState.lines.length - 1) {
    dialogState.idx++;
    renderDialog();
    audio.voiceBlip(dialogState.voice, 0, 0.2);
  } else finishDialog();
}
function finishDialog() {
  const d = dialogState;
  dialogState = null;
  closeModal();
  if (d?.onClose) d.onClose();
}

/* ════════════════════════════════════════════════════════════
   КОДОВЫЙ ЗАМОК АРХИВА
   ════════════════════════════════════════════════════════════ */
let keypadState = null;

function openKeypad(door) {
  if (door.unlocked) return;
  exitGameLock();
  clearKeys();
  disposeInvPreview();
  hideInteractPrompt();
  keypadState = { door, code: '', busy: false };
  modal = 'keypad';
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'ok'];
  const hasSd = hasItem('screwdriver');
  modalRoot.innerHTML = `
    <div class="overlay" id="kp-overlay">
      <div class="keypad-panel">
        <div class="keypad-head">
          <div><div class="overline">АРХИВ · ЭЛЕКТРОННЫЙ ЗАМОК</div><h2>ВВЕДИТЕ КОД</h2></div>
          <button class="overlay-close" id="kp-x" type="button" aria-label="Закрыть">×</button>
        </div>
        <div class="lcd" id="kp-lcd"></div>
        <div class="keypad-hint" id="kp-hint"></div>
        <div class="keypad-grid">
          ${keys.map((k) => {
            if (k === 'clear') return '<button class="keypad-key alt" type="button" data-k="clear">СБРОС</button>';
            if (k === 'ok') return '<button class="keypad-key ok" type="button" data-k="ok">ОТКРЫТЬ</button>';
            return `<button class="keypad-key" type="button" data-k="${k}">${k}</button>`;
          }).join('')}
        </div>
        ${hasSd ? '<button class="keypad-key alt" type="button" id="kp-bypass" style="width:100%;margin-top:8px">ВСКРЫТЬ ПАНЕЛЬ ОТВЁРТКОЙ</button>' : ''}
      </div>
    </div>`;
  $('kp-x')?.addEventListener('click', () => closeModal());
  $('kp-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'kp-overlay') closeModal(); });
  modalRoot.querySelectorAll('.keypad-key[data-k]').forEach((b) => {
    b.addEventListener('click', () => keypadInput(b.dataset.k));
  });
  $('kp-bypass')?.addEventListener('click', bypassKeypad);
  updateKeypadLcd();
  setKeypadHint(hasSd
    ? 'Четыре цифры. Код подскажет дежурный или телефон. Можно <b>вскрыть панель отвёрткой</b> — но это шумно.'
    : 'Четыре цифры. Код можно узнать у дежурного в комнате слева или из телефонного разговора.');
  applyAudioMode();
}

function updateKeypadLcd(cls = '') {
  const lcd = $('kp-lcd');
  if (!lcd || !keypadState) return;
  lcd.className = 'lcd' + (cls ? ' ' + cls : '');
  let html = '';
  for (let i = 0; i < 4; i++) {
    const ch = keypadState.code[i];
    html += `<span class="lcd-digit${ch ? '' : ' empty'}">${ch || '·'}</span>`;
  }
  lcd.innerHTML = html;
}
function setKeypadHint(html) {
  const el = $('kp-hint');
  if (el) el.innerHTML = html;
}

function keypadInput(k) {
  if (!keypadState || keypadState.busy) return;
  if (k === 'clear') {
    keypadState.code = '';
    updateKeypadLcd();
    audio.keypadBeep(false);
    return;
  }
  if (k === 'ok') {
    if (keypadState.code.length < 4) {
      setKeypadHint('Введите <b>четыре цифры</b>.');
      audio.error();
      updateKeypadLcd('error');
      const st = keypadState;
      setTimeout(() => { if (keypadState === st) updateKeypadLcd(); }, 400);
      return;
    }
    if (keypadState.code === ARCHIVE_CODE) {
      keypadState.busy = true;
      updateKeypadLcd('success');
      setKeypadHint('Код принят. <b>Замок открыт.</b>');
      audio.keypadCodeOk();
      const door = keypadState.door;
      setTimeout(() => {
        if (modal === 'keypad') closeModal();
        if (!S.flags.archiveOpen) unlockArchiveDoor(door, 'code');
        else useDoor(door, true);
      }, 750);
    } else {
      keypadState.busy = true;
      updateKeypadLcd('error');
      setKeypadHint('<b>Неверный код.</b> Попробуйте ещё раз.');
      audio.error();
      const st = keypadState;
      setTimeout(() => {
        if (keypadState !== st) return;
        keypadState.code = '';
        keypadState.busy = false;
        updateKeypadLcd();
      }, 650);
    }
    return;
  }
  if (keypadState.code.length >= 4) return;
  keypadState.code += k;
  updateKeypadLcd();
  audio.keypadBeep(true);
}

function bypassKeypad() {
  if (!keypadState || keypadState.busy) return;
  if (!hasItem('screwdriver')) {
    setKeypadHint('Нужна <b>отвёртка</b>, чтобы вскрыть панель.');
    return;
  }
  const door = keypadState.door;
  keypadState.busy = true;
  updateKeypadLcd('success');
  setKeypadHint('Панель вскрыта. <b>Замок щёлкнул.</b>');
  audio.spark(0, 0.7);
  audio.electricBuzz(0, 0.35, 0.45);
  audio.lockOpen(0);
  setTimeout(() => {
    if (modal === 'keypad') closeModal();
    unlockArchiveDoor(door, 'bypass');
  }, 520);
}

function unlockArchiveDoor(door, how) {
  door.unlocked = true;
  S.flags.archiveOpen = true;
  if (how === 'bypass') S.flags.usedBypass = true;
  if (door.target < 0.5) {
    door.target = 1;
    door.autoClose = 0;
    audio.doorCreak({ pan: panForXYZ(door.x, door.z), volume: 0.5 });
  }
  const pan = panForXYZ(door.x, door.z);
  if (how === 'bypass') {
    emitNoise(door.x, door.z, 8.5, 'bypass');
    toast('Панель вскрыта отвёрткой. Замок щёлкнул — но шум могли услышать.', 'info', 'unlock', 4800);
  } else {
    emitNoise(door.x, door.z, 3.0, 'door');
    toast('Замок открыт. Архив доступен.', 'good', 'unlock');
  }
  pulseHand();
  updateObjective(true);
  saveGame();
}

/* ════════════════════════════════════════════════════════════
   ВЗАИМОДЕЙСТВИЯ С МИРОМ
   ════════════════════════════════════════════════════════════ */
function toggleCrouch() {
  if (mode !== 'playing' || modal || S.flags.ended) return;
  player.crouched = !player.crouched;
  $('mbtn-crouch')?.classList.toggle('active', player.crouched);
  const a = atten({ x: player.pos.x, z: player.pos.z }, 10);
  if (a > 0.05) audio.footstep(player.surface || 'tile', { volume: 0.25 * a + 0.05, crouch: true });
}

function applyFlashlight() {
  const want = mode === 'playing' && !modal && !S.flags.ended && S.flags.flashlightOn && hasItem('flashlight');
  flash.on = want;
  flash.beam.visible = want;
  flash.beam.intensity = want ? flash.base : 0;
  flash.cone.visible = want;
  $('mbtn-flashlight')?.classList.toggle('active', !!S.flags.flashlightOn && hasItem('flashlight'));
}

function toggleFlashlight() {
  if (mode !== 'playing' || modal || S.flags.ended) return;
  if (!hasItem('flashlight')) {
    if (hasItem('flashlight_broken')) {
      toast('Фонарь разряжен. Нужна батарейка — соедините их в рюкзаке.', 'info', 'flash', 4200);
    } else {
      toast('У вас нет фонаря.', 'info', 'flash', 2600);
    }
    audio.error();
    return;
  }
  S.flags.flashlightOn = !S.flags.flashlightOn;
  audio.click();
  pulseHand(0.7);
  applyFlashlight();
  updateObjective();
  if (S.flags.flashlightOn) {
    // Включённый фонарь делает вас заметнее.
    emitNoise(player.pos.x, player.pos.z, 2.6, 'light');
  }
}

function useDoor(door, forceOpen = false) {
  if (!door) return;
  if (!door.unlocked && !forceOpen) {
    if (door.lockType === 'keypad') {
      openKeypad(door);
      return;
    }
    if (door.lockType === 'key' && hasItem('back_key')) {
      door.unlocked = true;
      if (door.id === 'storage') S.flags.storageOpen = true;
      const pan = panForXYZ(door.x, door.z);
      audio.lockOpen(pan);
      audio.success();
      toast('Склад открыт ключом от запасного выхода.', 'good', 'unlock');
      pulseHand();
      emitNoise(door.x, door.z, 3.2, 'door');
      updateObjective(true);
      saveGame();
      // Дверь сразу приоткрывается.
      door.target = 1;
      door.autoClose = 0;
      audio.doorCreak({ pan, volume: 0.5 });
      return;
    }
    const msg = door.lockType === 'keypad'
      ? 'Дверь заперта на электронный замок.'
      : 'Заперто. Нужен ключ от запасного выхода.';
    toast(msg, 'bad', 'lock');
    audio.error();
    return;
  }
  const opening = door.target < 0.5;
  door.target = opening ? 1 : 0;
  door.autoClose = 0;
  const pan = panForXYZ(door.x, door.z);
  const vol = 0.32 + atten({ x: door.x, z: door.z }, 12) * 0.3;
  audio.doorCreak({ pan, volume: vol, close: !opening });
  if (!opening) audio.latch(pan, 0.25, 0.28);
  emitNoise(door.x, door.z, opening ? 3.4 : 2.6, 'door');
  pulseHand(0.6);
}

function takePickup(p) {
  if (!p || p.taken) return;
  p.taken = true;
  S.pickupsTaken[p.key] = true;
  S.itemsCollected = (S.itemsCollected || 0) + 1;
  setPickupVisible(p, false);
  S.inv.push(p.item);
  S.selectedId = S.selectedId || p.item;
  syncItemFlags();
  audio.pickup();
  pulseHand();
  const it = ITEMS[p.item];
  toast(`В рюкзаке: ${it.name}`, 'good', 'backpack');
  if (p.item === 'dossier') {
    toast('Тяжёлая папка. С ней главный вход имеет смысл только при наличии пропуска.', 'info', 'document', 5200);
  } else if (p.item === 'flashlight_broken') {
    toast('Фонарь без питания. Найдите батарейку и соедините предметы в рюкзаке (Tab).', 'info', 'flash', 5200);
  }
  afterInventoryChange();
  if (modal === 'inventory') refreshInventory();
  saveGame();
}

/* ── Телефон ────────────────────────────────────────────── */
let ringSfxT = 0;

function answerPhone() {
  if (!phoneState.ringing || mode !== 'playing' || S.flags.ended) return;
  phoneState.ringing = false;
  phoneState.duration = 0;
  ringSfxT = 0;
  S.flags.phoneAnswered = true;
  audio.latch(panForXYZ(phoneState.pos.x, phoneState.pos.z), 0.4);
  audio.click();
  const lines = [
    'Алло... Это дежурный по объекту? Вы ещё там? Хорошо, слушайте внимательно, повторять не буду.',
    'Архив закрыт на электронный замок. Код на сегодня — 1313. Запомнили? Один-три-один-три.',
    'Ключ от склада лежит в шкафчике дежурного в комнате слева от телефона. Шкафчик крайний справа, замок там хлипкий — подойдёт скрепка или отвёртка.',
    'На складе есть запасный выход и заколоченное окно. Пропуск на главный вход делают в архиве: бланк, печать и чернила. Без печати охранник вас и слушать не станет.',
    'И последнее: не светите фонарём без нужды. Охранники ходят с фонарями и замечают луч издалека. Удачи.',
  ];
  openDialog({
    speaker: 'ДЕЖУРНЫЙ ПО ОБЪЕКТУ', title: 'ВНУТРЕННЯЯ СВЯЗЬ · 02:19', lines, voice: 0.55,
    onClose: () => {
      toast('Запомните: архив — код 1313. Ключ от склада — в шкафчике дежурного.', 'info', 'phone', 5600);
      updateObjective(true);
      saveGame();
    },
  });
}

function updatePhone(dt, t) {
  const st = phoneState;
  if (!st.lampMat) return;
  if (mode === 'playing' && !modal && !S.flags.ended && !S.flags.phoneAnswered && S.flags.enteredCorridor) {
    if (!st.ringing) {
      S.phoneTimer -= dt;
      if (S.phoneTimer <= 0) {
        st.ringing = true;
        st.duration = 0;
        ringSfxT = 0;
        toast('В коридоре звонит внутренний телефон.', 'info', 'phone', 4200);
        pulseHand(0.01);
        updateObjective(true);
      }
    } else {
      st.duration += dt;
      if (st.duration > 8.2) {
        st.ringing = false;
        st.duration = 0;
        S.phoneTimer = 24;
        ringSfxT = 0;
        updateObjective(true);
      }
    }
  }
  if (st.ringing) {
    st.lampMat.emissiveIntensity = 1.8 + Math.sin(t * 24) * 1.2;
    if (mode === 'playing' && !modal && !S.flags.ended) {
      ringSfxT -= dt;
      if (ringSfxT <= 0) {
        ringSfxT = 3.4;
        const a = atten({ x: 1.85, z: 1.47 }, 18);
        audio.phoneRing(panForXYZ(1.85, 1.47), 0.12 + a * 0.32, 2.9);
      }
    }
  } else {
    st.lampMat.emissiveIntensity = S.flags.phoneAnswered ? 0.1 : 0.45 + 0.15 * Math.sin(t * 1.7);
  }
}

/* ── Посетитель ─────────────────────────────────────────── */
function talkVisitor() {
  const hasKey = hasItem('back_key') || S.pickupsTaken.locker_key;
  let lines;
  if (visitorTalked === 0) {
    lines = [
      'Тише, ради всего святого. Они слышат каждый скрип и каждый удар.',
      'Я тут с вечера застрял. Главный вход только с пропуском, а пропуск делают в архиве — бланк, печать, чернила.',
      'Архив на кодовом замке. Код — 1313, я подсмотрел, когда дежурный отворачивался. Или снимите трубку: внутренний телефон в коридоре иногда говорит полезные вещи.',
      'Ключ от склада лежит в шкафчике дежурного, в комнате слева. Замок там хлипкий: скрепка или отвёртка его откроют.',
      'На складе есть запасный выход — тихий, если ключ под рукой. И заколоченное окно — громкий, зато монтировкой. Решайте сами, каким путём уходить.',
    ];
  } else if (!S.flags.archiveOpen) {
    lines = [
      'Архив на кодовом замке. Код — 1313. Не заставляйте меня повторять в третий раз.',
      'И не светите фонарём без нужды: охранник заметит луч раньше, чем шаги.',
    ];
  } else if (!hasKey) {
    lines = [
      'Ключ от склада — в шкафчике дежурного, комната слева по коридору. Крайний правый шкафчик.',
      'Скрепка или отвёртка уговорят его замок. Только не гремите там: дежурка рядом с коридором.',
    ];
  } else if (!S.flags.storageOpen) {
    lines = [
      'Ключ у вас? Тогда склад — железная дверь в коридоре, ровно напротив буфета.',
      'Внутри — запасный выход и заколоченное окно. Только тихо: в вестибюле второй охранник.',
    ];
  } else {
    lines = [
      'Вы уже были на складе? Тогда не тяните. Запасный выход — тихий. Окно — громкий, зато без ключа.',
      'А если собрали пропуск в архиве — можно попробовать главный вход. С папкой «Компромат» и пропуском это лучший исход. Без папки — просто уйдёте, и всё останется как было.',
    ];
  }
  openDialog({
    speaker: 'ПОСЕТИТЕЛЬ', title: 'БУФЕТ · НОЧНОЙ ГОСТЬ', lines, voice: 0.9,
    onClose: () => {
      if (visitorTalked === 0) {
        visitorTalked = 1;
        S.visitorTalked = visitorTalked;
        toast('Посетитель рассказал про код архива (1313) и шкафчик дежурного.', 'info', 'info', 5200);
        saveGame();
      }
      updateObjective(true);
    },
  });
}

/* ── Выходы и финалы ────────────────────────────────────── */
function tryStorageExit() {
  if (!hasItem('back_key')) {
    toast('Дверь заперта. Нужен ключ от запасного выхода.', 'bad', 'lock');
    audio.error();
    return;
  }
  const pan = panForXYZ(-1, -7.5);
  audio.lockOpen(pan);
  audio.doorCreak({ pan, volume: 0.45 });
  emitNoise(-1, -7.3, 4.0, 'door');
  triggerEnding('quiet');
}

function breakStorageWindow() {
  if (!hasItem('crowbar')) {
    toast('Окно заколочено досками. Голыми руками не справиться — нужна монтировка или лом.', 'info', 'info', 4600);
    audio.error();
    return;
  }
  const pan = panForXYZ(-2.9, -7.5);
  audio.impact('glass', 1.5, pan, 1);
  audio.impact('wood', 1.4, pan, 0.9);
  setTimeout(() => { audio.impact('glass', 1.1, pan, 0.8); audio.impact('wood', 1.0, pan, 0.7); }, 140);
  emitNoise(-2.9, -7.3, 22, 'glass');
  triggerEnding('window');
}

function attemptMainExit() {
  if (!hasItem('pass')) {
    flagsMainTried();
    const pan = panForXYZ(6, -7.2);
    if (hasItem('dossier')) {
      showSubtitle('ОХРАННИК', 'Папку оставьте. Без пропуска с печатью я вас не выпущу.', 3.6);
      toast('Охранник: «Нужен пропуск с печатью». Папку он заметил.', 'bad', 'alert', 4800);
      audio.error();
      emitNoise(6, -7.1, 5.5, 'talk');
    } else {
      showSubtitle('ОХРАННИК', 'Стой! Без пропуска на выход нельзя. Оформляйте в архиве.', 3.4);
      toast('Охранник не выпустит без пропуска. Пропуск делают в архиве.', 'bad', 'lock', 4400);
      audio.error();
      emitNoise(6, -7.1, 4.2, 'talk');
    }
    return;
  }
  audio.latch(panForXYZ(6, -7.4), 0.3);
  if (hasItem('dossier')) triggerEnding('truth');
  else triggerEnding('undercover');
}
function flagsMainTried() { S.flags.mainTried = true; }

/* ── Шкафчик дежурного ──────────────────────────────────── */
function useDutyLocker() {
  if (!S.flags.lockerOpened) {
    if (!hasItem('paperclip')) {
      toast('Шкафчик заперт на хлипкий замок. Нужна тонкая стальная отмычка — хотя бы скрепка.', 'bad', 'lock', 4600);
      audio.error();
      return;
    }
    S.flags.lockerOpened = true;
    const pan = panForXYZ(-9.2, -4.8);
    audio.latch(pan, 0.35);
    audio.lockOpen(pan);
    audio.pickup();
    emitNoise(-9.1, -4.8, 2.8, 'locker');
    toast('Скрепка справилась со складским замком. В шкафчике — ключ с биркой «Зап. выход».', 'good', 'unlock', 4800);
    pulseHand();
    updateObjective(true);
    saveGame();
    return;
  }
  if (S.pickupsTaken.locker_key) return;
  S.pickupsTaken.locker_key = true;
  S.itemsCollected = (S.itemsCollected || 0) + 1;
  addItem('back_key', { select: !S.selectedId });
  S.selectedId = 'back_key';
  toast('Получен ключ от запасного выхода (он же ключ от склада).', 'good', 'backpack', 4800);
  pulseHand();
  afterInventoryChange();
  updateObjective(true);
  saveGame();
}

/* ════════════════════════════════════════════════════════════
   ФИНАЛЫ
   ════════════════════════════════════════════════════════════ */
let pendingEnding = null;
let endingDelay = 0;
let endingShown = false;

function triggerEnding(kind) {
  if (S.flags.ended || mode === 'ending') return;
  S.flags.ended = true;
  endingKind = kind;
  pendingEnding = kind;
  endingDelay = kind === 'caught' ? 0.85 : 1.0;
  endingShown = false;
  if (modal) {
    if (modal === 'inventory') disposeInvPreview();
    modal = null;
    modalRoot.innerHTML = '';
    dialogState = null;
    keypadState = null;
    confirmCancel = null;
    confirmYes = null;
  }
  exitGameLock();
  clearKeys();
  hideInteractPrompt();
  hideSubtitle();
  clearToasts();
  promptEl.classList.add('hidden');
  hiddenMaskEl.classList.add('hidden');
  introEl.classList.add('hidden');
  $('#autosave-indicator')?.classList.remove('show');
  S.flags.flashlightOn = false;
  applyFlashlight();
  mode = 'ending';
  handRig.visible = false;
  hudEl.classList.add('hidden');
  mobileEl.classList.add('hidden');
  fadeEl.classList.remove('hidden');
  fadeEl.classList.add('show');
  try { localStorage.removeItem(LS_SAVE); } catch { /* ignore */ }
  if (kind !== 'caught') {
    META.endings[kind] = true;
  } else {
    META.caught = (META.caught || 0) + 1;
  }
  saveMeta();
  applyAudioMode(true);
}

function showEnding(kind) {
  endingShown = true;
  const caught = kind === 'caught';
  const info = caught
    ? {
      title: 'ВАС ЗАДЕРЖАЛИ',
      kicker: 'ФИНАЛ · ОХРАНА · ПОПЫТКА ПРОВАЛИЛАСЬ',
      text: 'Луч фонаря бьёт в лицо, и чужие руки уже сжимают плечи. Вас ведут обратно в комнату ожидания под скрип половиц. Дверь снова заперта, часы снова показывают 02:17. В следующий раз двигайтесь тише и не светите туда, куда не просят.',
    }
    : (ENDINGS.find((e) => e.id === kind) || ENDINGS[0]);
  const chip = (id, label) => `<span class="ending-chip ${META.endings[id] ? 'found' : ''}">${esc(label)}</span>`;
  endingRoot.className = caught ? 'caught' : '';
  endingRoot.innerHTML = `
    <div class="ending-inner">
      <div class="ending-kicker">${esc(info.kicker)}</div>
      <h2 class="ending-title">${esc(info.title)}</h2>
      <div class="ending-rule"></div>
      <p class="ending-text">${esc(info.text)}</p>
      <div class="ending-stats">
        <div class="ending-stat"><b>${fmtTime(S.time)}</b><span>ВРЕМЯ В ЗДАНИИ</span></div>
        <div class="ending-stat"><b>${S.noiseCount || 0}</b><span>ШУМОВЫХ СОБЫТИЙ</span></div>
        <div class="ending-stat"><b>${S.detections || 0}</b><span>ОБНАРУЖЕНИЙ</span></div>
        <div class="ending-stat"><b>${S.itemsCollected || 0}</b><span>ПРЕДМЕТОВ СОБРАНО</span></div>
      </div>
      <div class="ending-collection">
        ${ENDINGS.map((e) => chip(e.id, e.short)).join('')}
      </div>
      <div class="ending-actions">
        <button class="btn btn-primary" type="button" id="ending-again"><span class="btn-label">ПОПРОБОВАТЬ СНОВА</span></button>
        <button class="btn" type="button" id="ending-menu"><span class="btn-label">В ГЛАВНОЕ МЕНЮ</span></button>
      </div>
    </div>`;
  const playKind = caught ? 'caught' : kind === 'truth' ? 'truth' : 'good';
  try { audio.endingSfx(playKind); } catch { /* ignore */ }
  $('ending-again')?.addEventListener('click', () => { tryUnlockAudio(); startNewGame(); });
  $('ending-menu')?.addEventListener('click', () => { tryUnlockAudio(); showMenu(); });
  // Показываем финальный экран поверх затемнения.
  fadeEl.classList.remove('show');
}

/* ════════════════════════════════════════════════════════════
   КАРТА И ЗАДАЧИ
   ════════════════════════════════════════════════════════════ */
function questList() {
  const hasKey = hasItem('back_key') || !!S.pickupsTaken.locker_key;
  return [
    { text: 'Выйти из комнаты ожидания в коридор', done: S.flags.enteredCorridor },
    { text: 'Ответить на звонок внутреннего телефона', done: S.flags.phoneAnswered },
    { text: 'Открыть архив (кодовый замок)', done: S.flags.archiveOpen },
    { text: 'Найти ключ от запасного выхода в шкафчике дежурного', done: hasKey },
    { text: 'Открыть склад', done: S.flags.storageOpen },
    { text: 'Выбрать путь к выходу: запасный выход, окно или главный вход', done: false },
  ];
}

function computeObjective() {
  const f = S.flags;
  if (f.ended) return 'Побег завершён';
  if (!f.enteredCorridor) return 'Осмотрите комнату ожидания и найдите выход в коридор';
  if (!f.archiveOpen && !f.phoneAnswered) {
    return phoneState.ringing ? 'Ответьте на звонок внутренней связи в коридоре' : 'Осмотритесь в коридоре: телефон, комната дежурного, архив';
  }
  if (!f.archiveOpen) return 'Откройте архив: введите код или вскройте панель отвёрткой';
  if (!f.storageOpen) {
    if (!hasItem('back_key') && !S.pickupsTaken.locker_key) return 'Найдите ключ от склада в шкафчике дежурного (комната слева)';
    if (hasItem('paperclip') && !f.lockerOpened) return 'Вскройте шкафчик дежурного скрепкой';
    if (f.lockerOpened && !hasItem('back_key')) return 'Заберите ключ из открытого шкафчика дежурного';
    return 'Откройте склад ключом от запасного выхода (дверь в коридоре)';
  }
  if (hasItem('pass') && hasItem('dossier')) return 'Выходите через главный вход с пропуском и папкой «Компромат»';
  if (hasItem('pass')) return 'Выйдите через главный вход с пропуском — или найдите папку в архиве';
  return 'Выберите путь к выходу: запасный выход, окно или главный вход';
}

let lastObjectiveText = '';
function updateObjective(force = false) {
  if (!objectiveEl) return;
  const text = computeObjective();
  if (force || text !== lastObjectiveText) {
    lastObjectiveText = text;
    objectiveEl.textContent = text;
  }
}

function updateLocation() {
  if (locationEl && locationEl.textContent !== currentRoom.name) locationEl.textContent = currentRoom.name;
}

function buildMapSvg() {
  const X = (x) => (x + 10) * 10;
  const Y = (z) => (z + 7.8) * 10;
  const labels = {
    waiting: 'ОЖИДАНИЯ', archive: 'АРХИВ', break: 'БУФЕТ', duty: 'ДЕЖУРКА', storage: 'СКЛАД', hall: 'ВЕСТИБЮЛЬ', corridor: 'КОРИДОР',
  };
  let s = '';
  for (const r of ROOM_DEFS) {
    const b = r.bounds;
    const x = X(b[0]) + 1.2;
    const y = Y(b[1]) + 1.2;
    const w = (b[2] - b[0]) * 10 - 2.4;
    const h = (b[3] - b[1]) * 10 - 2.4;
    const isCorr = r.id === 'corridor';
    const cur = currentRoom.id === r.id ? ' current' : '';
    s += `<rect class="${isCorr ? 'map-corridor' : 'map-room'}${cur}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    s += `<text class="map-label${labels[r.id].length > 8 ? ' small' : ''}" x="${X((b[0] + b[2]) / 2)}" y="${Y((b[1] + b[3]) / 2) + (isCorr ? 0 : 0)}">${labels[r.id]}</text>`;
  }
  for (const d of DOORS) {
    s += `<line class="map-door${d.unlocked ? '' : ' locked'}" x1="${X(d.x - d.w / 2)}" y1="${Y(d.z)}" x2="${X(d.x + d.w / 2)}" y2="${Y(d.z)}"/>`;
  }
  // Метка игрока.
  const px = X(player.pos.x);
  const py = Y(player.pos.z);
  const deg = (-player.yaw * 180) / Math.PI;
  s += `<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${deg.toFixed(1)})">
    <path class="map-player-vision" d="M 0 0 L -17 -30 A 34 34 0 0 1 17 -30 Z"/>
    <polygon class="map-player" points="0,-6 4.2,4.4 0,2.4 -4.2,4.4"/>
  </g>`;
  return `<svg viewBox="-3 -3 206 162" role="img" aria-label="Карта этажа">${s}</svg>`;
}

function openMap() {
  if (mode !== 'playing' || S.flags.ended) return;
  exitGameLock();
  clearKeys();
  disposeInvPreview();
  hideInteractPrompt();
  modal = 'map';
  const quests = questList();
  const firstActive = quests.findIndex((q) => !q.done);
  const questHtml = quests.map((q, i) => {
    const cls = q.done ? 'done' : (i === firstActive ? 'active' : '');
    return `<div class="quest-item ${cls}"><span class="quest-box">${q.done ? '✓' : ''}</span><span>${esc(q.text)}</span></div>`;
  }).join('');
  modalRoot.innerHTML = `
    <div class="overlay" id="map-overlay">
      <div class="overlay-panel sheet-panel">
        <div class="overlay-head">
          <div><div class="overline">ОБЪЕКТ №13 · КОРПУС №1 · СХЕМА ЭТАЖА</div><h2>КАРТА</h2></div>
          <button class="overlay-close" id="map-x" type="button" aria-label="Закрыть">×</button>
        </div>
        <div class="map-layout">
          <div>
            <div class="map-sheet">${buildMapSvg()}</div>
            <div class="map-legend">
              <span><i></i>обычная дверь</span>
              <span><i class="red"></i>запертая дверь</span>
              <span><i class="player"></i>вы здесь</span>
            </div>
          </div>
          <div>
            <div class="map-side-title">ТЕКУЩАЯ ЦЕЛЬ</div>
            <div class="map-note">${esc(computeObjective())}</div>
            <div class="map-side-title">ЗАДАЧИ</div>
            <div class="quest-list">${questHtml}</div>
            <div class="map-side-title">ЗАПИСИ</div>
            <div class="map-note">Осмотрено комнат: ${Object.keys(S.visited || {}).length} из ${ROOM_DEFS.length}.<br>Шумных действий: ${S.noiseCount || 0}. Обнаружений: ${S.detections || 0}.</div>
          </div>
        </div>
      </div>
    </div>`;
  $('map-x')?.addEventListener('click', () => closeModal());
  $('map-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'map-overlay') closeModal(); });
  audio.uiOpen();
  applyAudioMode();
}

/* ════════════════════════════════════════════════════════════
   НАСТРОЙКИ, «КАК ИГРАТЬ», ПОДТВЕРЖДЕНИЯ
   ════════════════════════════════════════════════════════════ */
function updateSoundButton() {
  const b = $('menu-sound');
  if (b) b.textContent = `ЗВУК: ${settings.muted ? 'ВЫКЛ' : 'ВКЛ'}`;
}

function resize() {
  const w = window.innerWidth || 1280;
  const h = window.innerHeight || 720;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}

function applySettings() {
  const dpr = window.devicePixelRatio || 1;
  const cap = settings.quality === 'high' ? 2 : settings.quality === 'medium' ? 1.25 : 0.8;
  renderer.setPixelRatio(Math.min(dpr, cap));
  const grainEl = $('fx-grain');
  if (grainEl) grainEl.style.display = settings.grain ? '' : 'none';
  resize();
  try { audio.setVolumes(settings.muted ? 0 : settings.master, settings.music); } catch { /* ignore */ }
  updateSoundButton();
  saveSettings();
}

function openSettings(returnTo = 'menu') {
  settingsReturn = returnTo;
  if (mode === 'playing') { exitGameLock(); clearKeys(); }
  hideInteractPrompt();
  modal = 'settings';
  const q = settings.quality;
  modalRoot.innerHTML = `
    <div class="overlay" id="set-overlay">
      <div class="overlay-panel sheet-panel">
        <div class="overlay-head">
          <div><div class="overline">КОНФИГУРАЦИЯ</div><h2>НАСТРОЙКИ</h2></div>
          <button class="overlay-close" id="set-x" type="button" aria-label="Закрыть">×</button>
        </div>
        <p class="sheet-lead">Звук и управление можно менять в любой момент — параметры сохраняются автоматически.</p>
        <div class="settings-list">
          <div class="setting-row">
            <div class="setting-label">Чувствительность мыши<small>Поворот камеры и обзор на сенсоре</small></div>
            <div class="setting-control"><input type="range" id="set-sens" min="0.3" max="2" step="0.05" value="${settings.sens}"><span class="setting-value" id="val-sens">${Number(settings.sens).toFixed(2)}</span></div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Громкость звука<small>Шаги, двери, окружение</small></div>
            <div class="setting-control"><input type="range" id="set-master" min="0" max="1" step="0.05" value="${settings.master}"><span class="setting-value" id="val-master">${Math.round(settings.master * 100)}%</span></div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Громкость музыки<small>Эмбиент и напряжённые пэды</small></div>
            <div class="setting-control"><input type="range" id="set-music" min="0" max="1" step="0.05" value="${settings.music}"><span class="setting-value" id="val-music">${Math.round(settings.music * 100)}%</span></div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Качество графики<small>Разрешение рендера и чёткость картинки</small></div>
            <div class="setting-control">
              <div class="seg" id="set-quality">
                <button type="button" data-q="low" class="${q === 'low' ? 'active' : ''}">НИЗКОЕ</button>
                <button type="button" data-q="medium" class="${q === 'medium' ? 'active' : ''}">СРЕДНЕЕ</button>
                <button type="button" data-q="high" class="${q === 'high' ? 'active' : ''}">ВЫСОКОЕ</button>
              </div>
            </div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Плёночное зерно<small>Эффект старой киноплёнки и шумов</small></div>
            <div class="setting-control">
              <label class="toggle"><input type="checkbox" id="set-grain" ${settings.grain ? 'checked' : ''}><span class="toggle-track"></span><span>${settings.grain ? 'ВКЛЮЧЕНО' : 'ВЫКЛЮЧЕНО'}</span></label>
            </div>
          </div>
        </div>
        <div class="sheet-footer"><button class="act-btn accent" id="set-close" type="button">ГОТОВО</button></div>
      </div>
    </div>`;
  const close = () => {
    if (mode === 'playing' && !S.flags.ended && settingsReturn === 'pause') { openPause(); }
    else closeModal();
  };
  $('set-x')?.addEventListener('click', close);
  $('set-close')?.addEventListener('click', close);
  $('set-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'set-overlay') close(); });
  const bindRange = (id, key, fmt) => {
    const el = $(id);
    el?.addEventListener('input', () => {
      settings[key] = parseFloat(el.value);
      $(`val-${key}`).textContent = fmt(settings[key]);
      applySettings();
      if (key !== 'sens') applyAudioMode();
    });
  };
  bindRange('set-sens', 'sens', (v) => v.toFixed(2));
  bindRange('set-master', 'master', (v) => `${Math.round(v * 100)}%`);
  bindRange('set-music', 'music', (v) => `${Math.round(v * 100)}%`);
  $('set-quality')?.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-q]');
    if (!b) return;
    settings.quality = b.dataset.q;
    $('set-quality').querySelectorAll('button').forEach((x) => x.classList.toggle('active', x === b));
    applySettings();
    audio.uiClick();
  });
  $('set-grain')?.addEventListener('change', (e) => {
    settings.grain = e.target.checked;
    const label = e.target.parentElement?.querySelector('span:last-child');
    if (label) label.textContent = settings.grain ? 'ВКЛЮЧЕНО' : 'ВЫКЛЮЧЕНО';
    applySettings();
  });
  audio.uiOpen();
  applyAudioMode();
}

function openHowto() {
  modal = 'howto';
  modalRoot.innerHTML = `
    <div class="overlay" id="how-overlay">
      <div class="overlay-panel sheet-panel">
        <div class="overlay-head">
          <div><div class="overline">ИНСТРУКТАЖ ПЕРЕД СМЕНОЙ</div><h2>КАК ИГРАТЬ</h2></div>
          <button class="overlay-close" id="how-x" type="button" aria-label="Закрыть">×</button>
        </div>
        <p class="sheet-lead">Вы очнулись ночью в комнате ожидания районного ТЦК. Дверь заперта, в коридоре — охрана. Найдите способ выбраться: тихо, громко или с документами на руках.</p>
        <div class="howto-grid">
          <div class="howto-block">
            <h3>Управление</h3>
            <div class="howto-keys">
              <span class="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span><span>движение</span>
              <span class="keys"><kbd>Shift</kbd></span><span>бег (тратит выносливость и шумит)</span>
              <span class="keys"><kbd>C</kbd></span><span>присесть — тише и незаметнее</span>
              <span class="keys"><kbd>E</kbd></span><span>взаимодействие / подобрать / открыть</span>
              <span class="keys"><kbd>Tab</kbd></span><span>рюкзак: осмотр и соединение предметов</span>
              <span class="keys"><kbd>F</kbd></span><span>фонарь (нужен рабочий и батарейка)</span>
              <span class="keys"><kbd>1</kbd>–<kbd>9</kbd></span><span>быстрый выбор предмета в руку</span>
              <span class="keys"><kbd>M</kbd></span><span>карта и список задач</span>
              <span class="keys"><kbd>Esc</kbd></span><span>пауза</span>
              <span class="keys"><kbd>Мышь</kbd></span><span>обзор (на телефоне — свайп и джойстик)</span>
            </div>
          </div>
          <div class="howto-block">
            <h3>Стелс</h3>
            <p>Охрана видит в пределах конуса зрения и слышит шаги, двери и удары. Приседание уменьшает шум и дальность обнаружения, а укрытие за мебелью скрывает от взгляда, пока вы сидите тихо.</p>
            <p>Индикатор вверху показывает, насколько вас подозревают. «Замечен» — бегите и ломайте линию видимости: через пару секунд охрана потеряет след.</p>
            <p>Включённый фонарь помогает в темноте, но делает вас заметнее издалека.</p>
            <h3>Предметы и замки</h3>
            <p>В рюкзаке предметы можно соединять: перетащите один на другой или нажмите «Соединить». Кодовые замки открываются кодом или вскрываются отвёрткой — но громко.</p>
            <p>Игра сохраняется автоматически. В главном меню можно продолжить с последнего сохранения.</p>
          </div>
        </div>
        <div class="sheet-footer"><button class="act-btn accent" id="how-close" type="button">ПОНЯТНО</button></div>
      </div>
    </div>`;
  const close = () => closeModal();
  $('how-x')?.addEventListener('click', close);
  $('how-close')?.addEventListener('click', close);
  $('how-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'how-overlay') close(); });
  audio.uiOpen();
  applyAudioMode();
}

function openConfirm({ title, text, yes = 'ПОДТВЕРДИТЬ', danger = false, cancel = null, confirm = null }) {
  confirmCancel = cancel || (() => closeModal());
  confirmYes = confirm || (() => closeModal());
  modal = 'confirm';
  modalRoot.innerHTML = `
    <div class="overlay" id="cf-overlay">
      <div class="overlay-panel confirm-panel">
        <div class="overline">ПОДТВЕРЖДЕНИЕ</div>
        <h2>${esc(title)}</h2>
        <p>${esc(text)}</p>
        <div class="confirm-actions">
          <button class="act-btn" id="cf-no" type="button">ОТМЕНА</button>
          <button class="act-btn ${danger ? 'accent' : 'green'}" id="cf-yes" type="button">${esc(yes)}</button>
        </div>
      </div>
    </div>`;
  const doCancel = () => { const fn = confirmCancel; confirmCancel = null; confirmYes = null; if (fn) fn(); else closeModal(); };
  const doYes = () => { const fn = confirmYes; confirmCancel = null; confirmYes = null; closeModal(); if (fn) fn(); };
  $('cf-no')?.addEventListener('click', doCancel);
  $('cf-yes')?.addEventListener('click', doYes);
  $('cf-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'cf-overlay') doCancel(); });
  audio.uiOpen();
  applyAudioMode();
}

/* ════════════════════════════════════════════════════════════
   ПАУЗА
   ════════════════════════════════════════════════════════════ */
function openPause() {
  if (mode !== 'playing' || S.flags.ended) return;
  exitGameLock();
  clearKeys();
  disposeInvPreview();
  hideInteractPrompt();
  $('mbtn-sprint')?.classList.remove('active');
  modal = 'pause';
  modalRoot.innerHTML = `
    <div class="overlay" id="pause-overlay">
      <div class="overlay-panel pause-panel">
        <div class="overlay-head">
          <div><div class="overline">ПАУЗА</div><h2>ПОБЕГ ПРИОСТАНОВЛЕН</h2></div>
          <button class="overlay-close" id="pause-x" type="button" aria-label="Продолжить">×</button>
        </div>
        <div class="pause-objective"><b>ТЕКУЩАЯ ЦЕЛЬ</b>${esc(computeObjective())}</div>
        <div class="pause-stack">
          <button class="btn btn-primary" id="pause-resume" type="button"><span class="btn-index">01</span><span class="btn-label">ПРОДОЛЖИТЬ</span><span class="btn-arrow">→</span></button>
          <button class="btn" id="pause-inv" type="button"><span class="btn-index">02</span><span class="btn-label">ИНВЕНТАРЬ</span><span class="btn-arrow">→</span></button>
          <button class="btn" id="pause-map" type="button"><span class="btn-index">03</span><span class="btn-label">КАРТА И ЗАДАЧИ</span><span class="btn-arrow">→</span></button>
          <button class="btn" id="pause-settings" type="button"><span class="btn-index">04</span><span class="btn-label">НАСТРОЙКИ</span><span class="btn-arrow">→</span></button>
          <button class="btn" id="pause-restart" type="button"><span class="btn-index">05</span><span class="btn-label">НАЧАТЬ ЗАНОВО</span><span class="btn-arrow">→</span></button>
          <button class="btn" id="pause-menu" type="button"><span class="btn-index">06</span><span class="btn-label">В ГЛАВНОЕ МЕНЮ</span><span class="btn-arrow">→</span></button>
        </div>
        <div class="pause-note">Игра сохраняется автоматически. Если охрана вас поймает, вы очнётесь в комнате ожидания — но это будет уже другая попытка.</div>
      </div>
    </div>`;
  $('pause-x')?.addEventListener('click', closeModal);
  $('pause-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'pause-overlay') closeModal(); });
  $('pause-resume')?.addEventListener('click', closeModal);
  $('pause-inv')?.addEventListener('click', openInventory);
  $('pause-map')?.addEventListener('click', openMap);
  $('pause-settings')?.addEventListener('click', () => openSettings('pause'));
  $('pause-restart')?.addEventListener('click', () => {
    openConfirm({
      title: 'НАЧАТЬ ЗАНОВО?', text: 'Текущий прогресс будет потерян. Вы снова очнётесь в комнате ожидания в 02:17.', yes: 'НАЧАТЬ ЗАНОВО', danger: true,
      cancel: () => openPause(), confirm: () => startNewGame(),
    });
  });
  $('pause-menu')?.addEventListener('click', () => {
    openConfirm({
      title: 'ВЫЙТИ В ГЛАВНОЕ МЕНЮ?', text: 'Прогресс сохранится — вы сможете продолжить с этого места.', yes: 'В МЕНЮ',
      cancel: () => openPause(), confirm: () => { saveGame(false); showMenu(); },
    });
  });
  audio.uiOpen();
  applyAudioMode();
}

/* ════════════════════════════════════════════════════════════
   СОХРАНЕНИЕ, ЗАГРУЗКА, МЕНЮ
   ════════════════════════════════════════════════════════════ */
function readRawSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(LS_SAVE) || 'null');
    if (!raw || !raw.S || !Array.isArray(raw.S.inv)) return null;
    return raw;
  } catch { return null; }
}

function saveGame(show = true) {
  if (mode !== 'playing' || S.flags.ended) return;
  S.player = {
    x: +player.pos.x.toFixed(2), z: +player.pos.z.toFixed(2),
    yaw: +player.yaw.toFixed(5), pitch: +player.pitch.toFixed(5),
  };
  S.visitorTalked = visitorTalked;
  try {
    localStorage.setItem(LS_SAVE, JSON.stringify({ v: 3, ts: Date.now(), S }));
  } catch { /* ignore */ }
  if (show && autosaveEl) {
    autosaveEl.classList.remove('hidden');
    autosaveEl.classList.add('show');
    clearTimeout(autosaveHideT);
    autosaveHideT = setTimeout(() => autosaveEl.classList.remove('show'), 1500);
  }
}

function updateMenuUI() {
  const raw = readRawSave();
  const btnC = $('btn-continue');
  if (btnC) {
    btnC.classList.toggle('hidden', !raw);
    const meta = $('continue-meta');
    if (meta && raw) {
      const sp = raw.S.player || START;
      const rm = roomAt(sp.x ?? START.x, sp.z ?? START.z);
      meta.textContent = `${fmtClock(Math.floor(raw.S.minutes ?? 137))} · ${rm.name}`;
    }
  }
  if (endingsStripEl) {
    const found = ENDINGS.filter((e) => META.endings[e.id]).length;
    endingsStripEl.innerHTML = `<div class="endings-title">НАЙДЕНО ФИНАЛОВ: ${found} / ${ENDINGS.length}</div>` +
      ENDINGS.map((e) => `<span class="ending-chip ${META.endings[e.id] ? 'found' : ''}">${esc(e.short)}</span>`).join('');
  }
  updateSoundButton();
}

function showMenu() {
  mode = 'menu';
  endingKind = null;
  pendingEnding = null;
  endingShown = false;
  if (modal === 'inventory') disposeInvPreview();
  modal = null;
  modalRoot.innerHTML = '';
  dialogState = null;
  keypadState = null;
  confirmCancel = null;
  confirmYes = null;
  clearKeys();
  exitGameLock();
  handRig.visible = false;
  S.flags.flashlightOn = false;
  flash.on = false;
  flash.beam.visible = false;
  flash.cone.visible = false;
  bootEl.classList.add('hidden');
  menuEl.classList.remove('hidden');
  menuEl.classList.add('menu-visible');
  hudEl.classList.add('hidden');
  mobileEl.classList.add('hidden');
  endingRoot.classList.add('hidden');
  endingRoot.innerHTML = '';
  fadeEl.classList.remove('show');
  fadeEl.classList.add('hidden');
  introEl.classList.add('hidden');
  hiddenMaskEl.classList.add('hidden');
  promptEl.classList.add('hidden');
  hideSubtitle();
  clearToasts();
  if (autosaveEl) autosaveEl.classList.add('hidden');
  setHandItem(null);
  audio.setVolumes(settings.muted ? 0 : settings.master, settings.music);
  applyAudioMode(true);
  updateMenuUI();
  lastT = performance.now();
}

function resetWorldForState() {
  // Флаги и S должны быть уже установлены.
  S.flags = { ...freshFlags(), ...(S.flags || {}) };
  S.pickupsTaken = S.pickupsTaken || {};
  S.docRead = S.docRead || {};
  S.visited = S.visited || { waiting: true };
  S.player = S.player || { ...START };
  for (const p of PICKUPS) setPickupVisible(p, !S.pickupsTaken[p.key]);
  for (const d of DOORS) {
    let unlocked = d.unlockDefault;
    if (d.id === 'archive' && S.flags.archiveOpen) unlocked = true;
    if (d.id === 'storage' && S.flags.storageOpen) unlocked = true;
    d.unlocked = unlocked;
    d.openAmt = 0;
    d.target = 0;
    d.autoClose = 0;
    d.group.rotation.y = 0;
  }
  for (const g of guards) g.reset();
  physics.reset();
  phoneState.ringing = false;
  phoneState.duration = 0;
  ringSfxT = 0;
  if (!(S.phoneTimer > 0)) S.phoneTimer = 5;
  const sp = S.player || START;
  player.pos.set(Number.isFinite(sp.x) ? sp.x : START.x, 0, Number.isFinite(sp.z) ? sp.z : START.z);
  player.yaw = Number.isFinite(sp.yaw) ? sp.yaw : START.yaw;
  player.pitch = Number.isFinite(sp.pitch) ? sp.pitch : START.pitch;
  player.vel.set(0, 0, 0);
  player.crouched = false;
  player.eye = 1.68;
  player.bob = 0;
  player.bobAmp = 0;
  player.swayX = 0;
  player.swayY = 0;
  player.stamina = 1;
  player.sprinting = false;
  player.moving = false;
  player.speed = 0;
  player.stepDist = 0;
  player.hidden = false;
  player.noisePulse = 0;
  player.sprintLock = false;
  player.surface = roomAt(player.pos.x, player.pos.z).surface;
  S.flags.flashlightOn = false;
  currentRoom = roomAt(player.pos.x, player.pos.z);
  currentInteract = null;
  lastSeenHudKey = '';
  lastStealthKey = '';
  lastObjectiveText = '';
  lastPromptKey = '';
  lastHandId = undefined;
  clearToasts();
  hideSubtitle();
  hiddenMaskEl.classList.add('hidden');
  promptEl.classList.add('hidden');
  $('mbtn-crouch')?.classList.remove('active');
  $('mbtn-sprint')?.classList.remove('active');
  $('mbtn-flashlight')?.classList.remove('active');
  physics.step(0.0001, {});
}

function enterGame(fresh) {
  pendingEnding = null;
  endingShown = false;
  endingKind = null;
  mode = 'playing';
  closeMenuOverlay();
  bootEl.classList.add('hidden');
  menuEl.classList.add('hidden');
  menuEl.classList.remove('menu-visible');
  hudEl.classList.remove('hidden');
  mobileEl.classList.toggle('hidden', !isTouch);
  endingRoot.classList.add('hidden');
  endingRoot.innerHTML = '';
  fadeEl.classList.remove('show');
  fadeEl.classList.add('hidden');
  if (autosaveEl) autosaveEl.classList.remove('hidden');
  if (fresh) {
    introTimer = 8.2;
    introEl.classList.remove('hidden');
  } else {
    introTimer = 0;
    introEl.classList.add('hidden');
  }
  syncItemFlags();
  lastHandId = undefined;
  setHandItem(S.selectedId && hasItem(S.selectedId) ? S.selectedId : (S.inv[0] || null));
  if (S.selectedId && !hasItem(S.selectedId)) S.selectedId = S.inv[0] || null;
  renderQuickbar();
  updateLocation();
  updateObjective(true);
  applyFlashlight();
  applyAudioMode(true);
  setVolumesSafe();
  lastT = performance.now();
  autosaveTimer = 12;
  updateStealthHud(true);
  saveGame(false);
  requestGameLock();
}
function closeMenuOverlay() {
  if (modal === 'inventory') disposeInvPreview();
  modal = null;
  modalRoot.innerHTML = '';
  dialogState = null;
  keypadState = null;
  confirmCancel = null;
  confirmYes = null;
}
function setVolumesSafe() {
  try { audio.setVolumes(settings.muted ? 0 : settings.master, settings.music); } catch { /* ignore */ }
}

function startNewGame() {
  S = createFreshState();
  S.visitorTalked = 0;
  visitorTalked = 0;
  resetWorldForState();
  enterGame(true);
  audio.pickup();
}

function continueGame() {
  const raw = readRawSave();
  if (!raw) { startNewGame(); return; }
  const fresh = createFreshState();
  const saved = raw.S || {};
  S = {
    ...fresh,
    ...saved,
    flags: { ...fresh.flags, ...(saved.flags || {}) },
    pickupsTaken: { ...(saved.pickupsTaken || {}) },
    docRead: { ...(saved.docRead || {}) },
    visited: { ...(saved.visited || { waiting: true }) },
    inv: Array.isArray(saved.inv) ? saved.inv.filter((id) => ITEMS[id]) : [],
    player: { ...START, ...(saved.player || {}) },
  };
  visitorTalked = Number(saved.visitorTalked) || 0;
  S.visitorTalked = visitorTalked;
  resetWorldForState();
  enterGame(false);
  toast('Сохранение загружено. Вы продолжаете с того же места.', 'info', 'save', 3200);
  audio.uiOpen();
}

/* ════════════════════════════════════════════════════════════
   РЕГИСТРАЦИЯ ВЗАИМОДЕЙСТВИЙ МИРА
   ════════════════════════════════════════════════════════════ */
function buildInteractions() {
  for (const d of DOORS) {
    addInteractable({
      pos: new THREE.Vector3(d.x, 1.15, d.z),
      radius: 1.9,
      enabled: () => true,
      priority: 1,
      prompt: () => {
        if (!d.unlocked) {
          return {
            action: d.lockType === 'keypad' ? 'Ввести код' : (hasItem('back_key') && d.lockType === 'key' ? 'Открыть ключом' : 'Открыть'),
            target: d.label + ' · ЗАПЕРТО',
          };
        }
        return { action: d.target > 0.5 ? 'Закрыть' : 'Открыть', target: d.label };
      },
      act: () => useDoor(d),
    });
  }

  // Внутренний телефон.
  addInteractable({
    pos: new THREE.Vector3(1.85, 1.5, 1.32),
    radius: 1.85,
    enabled: () => phoneState.ringing && !S.flags.phoneAnswered,
    prompt: () => ({ action: 'Ответить', target: 'НА ЗВОНОК · ВНУТРЕННЯЯ СВЯЗЬ' }),
    act: answerPhone,
  });

  // Шкафчик дежурного.
  addInteractable({
    pos: new THREE.Vector3(-9.0, 1.1, -4.8),
    radius: 2.1,
    enabled: () => !S.pickupsTaken.locker_key,
    prompt: () => {
      if (S.flags.lockerOpened) return { action: 'Забрать', target: 'КЛЮЧ ОТ ЗАПАСНОГО ВЫХОДА' };
      return { action: hasItem('paperclip') ? 'Вскрыть скрепкой' : 'Осмотреть', target: 'ШКАФЧИК ДЕЖУРНОГО №3' };
    },
    act: useDutyLocker,
  });

  // Памятка дежурному на столе.
  addInteractable({
    pos: new THREE.Vector3(-6.05, 0.86, -6.86),
    radius: 1.9,
    prompt: () => ({ action: 'Прочитать', target: 'ПАМЯТКУ ДЕЖУРНОМУ' }),
    act: readMemo,
  });

  // Посетитель в буфете.
  addInteractable({
    pos: new THREE.Vector3(8.05, 1.3, 7.25),
    radius: 2.5,
    prompt: () => ({ action: 'Поговорить', target: 'ПОСЕТИТЕЛЬ' }),
    act: talkVisitor,
  });

  // Запасный выход на складе.
  addInteractable({
    pos: new THREE.Vector3(-1, 1.2, -7.32),
    radius: 2.1,
    enabled: () => !S.flags.ended,
    prompt: () => ({ action: hasItem('back_key') ? 'Открыть' : 'Осмотреть', target: 'ЗАПАСНЫЙ ВЫХОД' }),
    act: tryStorageExit,
  });

  // Заколоченное окно на складе.
  addInteractable({
    pos: new THREE.Vector3(-2.9, 1.55, -7.3),
    radius: 2.1,
    enabled: () => !S.flags.ended,
    prompt: () => ({ action: hasItem('crowbar') ? 'Разбить монтировкой' : 'Осмотреть', target: 'ЗАКОЛОЧЕННОЕ ОКНО' }),
    act: breakStorageWindow,
  });

  // Главный вход в вестибюле.
  addInteractable({
    pos: new THREE.Vector3(6, 1.25, -7.28),
    radius: 2.35,
    enabled: () => !S.flags.ended,
    prompt: () => ({ action: hasItem('pass') ? 'Выход с пропуском' : 'Подойти к охране', target: 'ГЛАВНЫЙ ВХОД' }),
    act: attemptMainExit,
  });
}

/* ════════════════════════════════════════════════════════════
   ВВОД: КЛАВИАТУРА, МЫШЬ, СЕНСОР
   ════════════════════════════════════════════════════════════ */
const input = {
  keys: new Set(),
  touchSprint: false,
  joy: { x: 0, y: 0, active: false, id: null },
};
let lookPointer = null;
let lastStealthKey = '';
let lastTimeStr = '';
let autosaveTimer = 12;
let lastT = performance.now();
let nowMs = 0;

function applyLook(dx, dy) {
  if (mode !== 'playing' || modal || S.flags.ended) return;
  const s = 0.0022 * (Number(settings.sens) || 1);
  player.yaw -= dx * s;
  player.pitch = clamp(player.pitch - dy * s, -1.3, 1.3);
  player.swayX = clamp(player.swayX + dx * 0.006, -0.85, 0.85);
  player.swayY = clamp(player.swayY + dy * 0.006, -0.85, 0.85);
}

function handleModalKey(e) {
  const code = e.code;
  if (modal === 'keypad') {
    if (/^Digit[0-9]$/.test(code)) { e.preventDefault(); keypadInput(code.slice(5)); }
    else if (/^Numpad[0-9]$/.test(code)) { e.preventDefault(); keypadInput(code.slice(6)); }
    else if (code === 'Backspace') {
      e.preventDefault();
      if (keypadState && !keypadState.busy) {
        keypadState.code = keypadState.code.slice(0, -1);
        updateKeypadLcd();
        audio.keypadBeep(false);
      }
    } else if (code === 'Enter' || code === 'NumpadEnter') { e.preventDefault(); keypadInput('ok'); }
    else if (code === 'Escape') { e.preventDefault(); closeModal(); }
    return;
  }
  if (modal === 'dialog') {
    if (['Enter', 'Space', 'KeyE'].includes(code)) { e.preventDefault(); nextDialog(); }
    else if (code === 'Escape') { e.preventDefault(); finishDialog(); }
    return;
  }
  if (modal === 'doc') {
    if (['Escape', 'KeyE', 'Space', 'Enter'].includes(code)) { e.preventDefault(); closeDoc(); }
    return;
  }
  if (code === 'Escape') { e.preventDefault(); modalCloseKey(); return; }
  if (code === 'Tab' && modal === 'inventory') { e.preventDefault(); closeModal(); return; }
  if (code === 'KeyM' && modal === 'map') { e.preventDefault(); closeModal(); return; }
  if (code === 'Enter' || code === 'Space') {
    // Даём сработать нативной активации кнопок, но не скроллим страницу.
    const tag = e.target?.tagName;
    if (tag !== 'BUTTON' && tag !== 'INPUT') e.preventDefault();
  }
}

function doInteract() {
  if (mode !== 'playing' || modal || S.flags.ended) return;
  const it = currentInteract;
  if (!it || !it.enabled()) return;
  try { it.act(); } catch (err) { console.error(err); }
  lastPromptKey = '';
  pulseHand(0.55);
}

function initInput() {
  window.addEventListener('keydown', (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    tryUnlockAudio();
    if (e.repeat && !/^(KeyW|KeyA|KeyS|KeyD|Arrow)/.test(e.code)) { if (modal) return; }
    if (modal) { handleModalKey(e); return; }
    if (mode !== 'playing') return;
    const code = e.code;
    if (code === 'Escape') { e.preventDefault(); openPause(); return; }
    if (code === 'Tab') { e.preventDefault(); openInventory(); return; }
    if (code === 'KeyE') { if (!e.repeat) doInteract(); return; }
    if (code === 'KeyF') { if (!e.repeat) toggleFlashlight(); return; }
    if (code === 'KeyC' || code === 'ControlLeft') { if (!e.repeat) toggleCrouch(); return; }
    if (code === 'KeyM') { if (!e.repeat) openMap(); return; }
    if (code === 'KeyQ') { if (!e.repeat) { cycleItem(e.shiftKey ? -1 : 1); pulseHand(0.5); } return; }
    if (/^Digit[0-9]$/.test(code)) {
      if (!e.repeat) {
        const n = code === 'Digit0' ? 9 : Number(code.slice(5)) - 1;
        if (S.inv[n]) { selectItem(S.inv[n]); pulseHand(0.6); }
      }
      return;
    }
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight'].includes(code)) {
      e.preventDefault();
      input.keys.add(code);
    }
  });
  window.addEventListener('keyup', (e) => { input.keys.delete(e.code); });
  window.addEventListener('blur', () => { clearKeys(); lookPointer = null; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearKeys(); lookPointer = null; } });

  // Обзор мышью в захвате указателя.
  document.addEventListener('mousemove', (e) => {
    if (mode !== 'playing' || modal || S.flags.ended) return;
    if (document.pointerLockElement !== canvas) return;
    applyLook(e.movementX || 0, e.movementY || 0);
  });

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => {
    if (mode !== 'playing' || modal || S.flags.ended) return;
    if (e.pointerType === 'mouse' && document.pointerLockElement !== canvas) requestGameLock();
    if (lookPointer === null) {
      lookPointer = { id: e.pointerId, x: e.clientX, y: e.clientY };
      try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!lookPointer || lookPointer.id !== e.pointerId) return;
    if (mode !== 'playing' || modal || S.flags.ended) return;
    if (document.pointerLockElement === canvas) return;
    const dx = e.clientX - lookPointer.x;
    const dy = e.clientY - lookPointer.y;
    lookPointer.x = e.clientX;
    lookPointer.y = e.clientY;
    const k = e.pointerType === 'mouse' ? 1.5 : 2.0;
    applyLook(dx * k, dy * k);
  });
  const endLook = (e) => {
    if (lookPointer && lookPointer.id === e.pointerId) {
      lookPointer = null;
      try { canvas.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    }
  };
  canvas.addEventListener('pointerup', endLook);
  canvas.addEventListener('pointercancel', endLook);

  // Разблокировка звука по первому касанию/клику в любом месте.
  window.addEventListener('pointerdown', () => tryUnlockAudio());

  // Сенсорный джойстик.
  const joyEl = $('joystick');
  const knob = $('joystick-knob');
  const joyMove = (e) => {
    if (!input.joy.active || e.pointerId !== input.joy.id || !joyEl) return;
    const r = joyEl.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const max = r.width * 0.33;
    const len = Math.hypot(dx, dy);
    if (len > max) { dx *= max / len; dy *= max / len; }
    if (knob) knob.style.transform = `translate(${dx}px, ${dy}px)`;
    input.joy.x = dx / max;
    input.joy.y = dy / max;
  };
  const joyEnd = (e) => {
    if (e.pointerId !== input.joy.id) return;
    input.joy.active = false;
    input.joy.id = null;
    input.joy.x = 0;
    input.joy.y = 0;
    if (knob) knob.style.transform = 'translate(0, 0)';
  };
  if (joyEl) {
    joyEl.addEventListener('pointerdown', (e) => {
      if (mode !== 'playing' || modal || S.flags.ended) return;
      e.preventDefault();
      input.joy.active = true;
      input.joy.id = e.pointerId;
      try { joyEl.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      joyMove(e);
    });
    joyEl.addEventListener('pointermove', joyMove);
    joyEl.addEventListener('pointerup', joyEnd);
    joyEl.addEventListener('pointercancel', joyEnd);
  }

  // Кнопки мобильного управления.
  const tap = (id, fn) => {
    const el = $(id);
    if (!el) return;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (mode !== 'playing' || modal || S.flags.ended) return;
      el.classList.add('active');
      setTimeout(() => el.classList.remove('active'), 160);
      fn(e);
    });
  };
  tap('mbtn-interact', doInteract);
  tap('mbtn-flashlight', () => toggleFlashlight());
  tap('mbtn-inventory', () => openInventory());
  tap('mbtn-crouch', () => toggleCrouch());
  const sprintBtn = $('mbtn-sprint');
  if (sprintBtn) {
    const down = (e) => {
      e.preventDefault();
      if (mode !== 'playing' || modal || S.flags.ended) return;
      input.touchSprint = true;
      sprintBtn.classList.add('active');
    };
    const up = () => { input.touchSprint = false; sprintBtn.classList.remove('active'); };
    sprintBtn.addEventListener('pointerdown', down);
    sprintBtn.addEventListener('pointerup', up);
    sprintBtn.addEventListener('pointercancel', up);
    sprintBtn.addEventListener('pointerleave', up);
  }

  // Клик по быстрому слоту.
  quickbarEl?.addEventListener('click', (e) => {
    const b = e.target.closest('.qslot[data-item]');
    if (!b || mode !== 'playing' || modal || S.flags.ended) return;
    selectItem(b.dataset.item);
    pulseHand(0.6);
    b.blur();
  });
}

function initStaticUi() {
  $('hud-map').innerHTML = icon('map');
  $('hud-pause').innerHTML = icon('pause');
  $('stealth-icon').innerHTML = icon('eye');
  $('prompt-key').textContent = isTouch ? '▶' : 'E';
  $('btn-new').addEventListener('click', () => { tryUnlockAudio(); audio.uiClick(); startNewGame(); });
  $('btn-continue').addEventListener('click', () => { tryUnlockAudio(); audio.uiClick(); continueGame(); });
  $('btn-howto').addEventListener('click', () => { tryUnlockAudio(); audio.uiClick(); openHowto(); });
  $('btn-settings').addEventListener('click', () => { tryUnlockAudio(); audio.uiClick(); openSettings('menu'); });
  $('menu-sound').addEventListener('click', () => {
    settings.muted = !settings.muted;
    saveSettings();
    if (!settings.muted) tryUnlockAudio();
    applyAudioMode(true);
    updateSoundButton();
    audio.uiClick();
  });
  $('hud-pause').addEventListener('click', () => { audio.uiClick(); openPause(); });
  $('hud-map').addEventListener('click', () => { audio.uiClick(); openMap(); });
  for (const id of ['btn-new', 'btn-continue', 'btn-howto', 'btn-settings', 'menu-sound']) {
    $(id).addEventListener('mouseenter', () => { if (audioUnlocked) audio.uiHover(); });
  }
  window.addEventListener('resize', () => { resize(); });
  if (isTouch) document.body.classList.add('is-touch');
}

/* ════════════════════════════════════════════════════════════
   ОБНОВЛЕНИЕ МИРА И ИГРОКА
   ════════════════════════════════════════════════════════════ */
function updateLamps(t) {
  for (const l of lamps) {
    const v = flickerValue(t, l);
    l.light.intensity = l.base * v;
    l.tubeMat.emissiveIntensity = 0.08 + 2.2 * v;
    if (l.coneMat) l.coneMat.opacity = l.coneOpacity * (0.35 + 0.65 * v);
  }
}

function updateDoors(dt) {
  for (const d of DOORS) {
    if (d.autoClose > 0) {
      d.autoClose -= dt;
      if (d.autoClose <= 0 && d.target > 0.5) {
        d.target = 0;
        const a = atten({ x: d.x, z: d.z }, 14);
        if (a > 0.04) audio.doorCreak({ pan: panForXYZ(d.x, d.z), volume: 0.3 * a + 0.06, close: true });
      }
    }
    if (d.openAmt !== d.target) {
      const rate = d.target > d.openAmt ? 5.4 : 4.4;
      d.openAmt = damp(d.openAmt, d.target, rate, dt);
      if (Math.abs(d.openAmt - d.target) < 0.004) d.openAmt = d.target;
      d.group.rotation.y = -d.openAmt * d.openDir * 1.62;
    }
  }
}

function updateMenuCamera(dt, t) {
  const x = Math.sin(t * 0.06) * 4.4 + 0.4;
  const z = Math.sin(t * 0.1 + 1.0) * 0.28;
  camera.position.set(x, 1.62 + Math.sin(t * 0.33) * 0.018, z);
  camera.lookAt(Math.sin(t * 0.06 + 0.85) * 4.6, 1.42 + Math.sin(t * 0.12) * 0.1, 1.5);
  camera.fov = 68;
  camera.updateProjectionMatrix();
}

function updatePlayer(dt) {
  const k = input.keys;
  const kF = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
  const kR = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
  let f = kF + clamp(-input.joy.y, -1, 1);
  let r = kR + clamp(input.joy.x, -1, 1);
  const len = Math.hypot(f, r);
  if (len > 1) { f /= len; r /= len; }
  const movingInput = Math.hypot(f, r) > 0.1;
  const wantsSprint = (k.has('ShiftLeft') || k.has('ShiftRight') || input.touchSprint) && f > 0.25;
  if (player.sprintLock && player.stamina > 0.3) player.sprintLock = false;
  const sprinting = wantsSprint && !player.crouched && !player.sprintLock && player.stamina > 0.02 && movingInput;
  if (sprinting) {
    player.stamina = Math.max(0, player.stamina - dt * 0.24);
    if (player.stamina <= 0.001) player.sprintLock = true;
  } else {
    player.stamina = Math.min(1, player.stamina + dt * (movingInput ? 0.15 : 0.22));
  }
  const maxSpeed = player.crouched ? 1.5 : sprinting ? 4.4 : 2.75;
  const fx = -Math.sin(player.yaw);
  const fz = -Math.cos(player.yaw);
  const rx = Math.cos(player.yaw);
  const rz = -Math.sin(player.yaw);
  const desiredX = (fx * f + rx * r) * maxSpeed;
  const desiredZ = (fz * f + rz * r) * maxSpeed;
  const accel = movingInput ? 13 : 16;
  player.vel.x = damp(player.vel.x, desiredX, accel, dt);
  player.vel.z = damp(player.vel.z, desiredZ, accel, dt);
  const rad = player.crouched ? 0.23 : 0.3;
  const ox = player.pos.x;
  const oz = player.pos.z;
  if (Math.abs(player.vel.x) > 0.0001 || Math.abs(player.vel.z) > 0.0001) {
    moveCircle(player.pos, player.vel.x * dt, player.vel.z * dt, rad);
  }
  const moved = Math.hypot(player.pos.x - ox, player.pos.z - oz);
  const actual = moved / Math.max(dt, 0.0001);
  player.speed = actual;
  player.moving = actual > 0.25;
  player.sprinting = sprinting && actual > 1.2;
  if (!player.moving) {
    player.vel.x *= 1 - Math.min(1, dt * 8);
    player.vel.z *= 1 - Math.min(1, dt * 8);
  }
  // Покачивание камеры и шаги.
  player.bobAmp = damp(player.bobAmp, player.moving ? (player.sprinting ? 1.35 : player.crouched ? 0.55 : 0.85) : 0, 7, dt);
  player.bob += dt * actual * (player.sprinting ? 3.3 : 2.9);
  player.stepDist += actual * dt;
  const stepLen = player.sprinting ? 1.3 : player.crouched ? 1.0 : 0.88;
  if (player.stepDist >= stepLen && player.moving) {
    player.stepDist = 0;
    const sf = player.surface || 'tile';
    audio.footstep(sf, {
      volume: player.crouched ? 0.34 : player.sprinting ? 0.95 : 0.62,
      crouch: player.crouched, sprint: player.sprinting,
    });
    const radius = player.crouched ? 1.9 : player.sprinting ? 6.8 : 3.7;
    emitNoise(player.pos.x, player.pos.z, radius, 'step');
  }
  // Сглаживание наклона руки.
  player.swayX = damp(player.swayX, -r * 0.4, 5, dt);
  player.swayY = damp(player.swayY, Math.sin(player.bob) * 0.16 * player.bobAmp, 5, dt);
  // Высота глаз и камера.
  player.eye = damp(player.eye, player.crouched ? 1.02 : 1.68, 9, dt);
  const bobY = Math.sin(player.bob) * 0.03 * player.bobAmp;
  const roll = Math.sin(player.bob * 0.5) * 0.009 * player.bobAmp + r * 0.006;
  camera.position.set(player.pos.x, player.eye + bobY, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, roll);
  const targetFov = player.sprinting ? 77 : 72;
  if (Math.abs(camera.fov - targetFov) > 0.02) {
    camera.fov = damp(camera.fov, targetFov, 6, dt);
    camera.updateProjectionMatrix();
  }
}

function coverNearby() {
  const x = player.pos.x;
  const z = player.pos.z;
  for (const c of playerColliders) {
    if (!c.cover) continue;
    if (c.active && !c.active()) continue;
    if (x > c.minX - 0.78 && x < c.maxX + 0.78 && z > c.minZ - 0.78 && z < c.maxZ + 0.78) return true;
  }
  return false;
}

function updateHiddenState() {
  player.hidden = player.crouched && player.speed < 0.35 && coverNearby();
}

function updateInteract() {
  const fx = -Math.sin(player.yaw);
  const fz = -Math.cos(player.yaw);
  let best = null;
  let bestScore = 1e9;
  for (const it of interactables) {
    if (!it.enabled()) continue;
    const dx = it.pos.x - player.pos.x;
    const dz = it.pos.z - player.pos.z;
    const d = Math.hypot(dx, dz);
    if (d > it.radius) continue;
    const dot = d > 0.001 ? (dx * fx + dz * fz) / d : 1;
    if (dot < 0.05 && d > 1.0) continue;
    const score = d - dot * 0.9 + it.priority * 0.45;
    if (score < bestScore) { bestScore = score; best = it; }
  }
  currentInteract = best;
  if (!best) {
    if (!promptEl.classList.contains('hidden')) promptEl.classList.add('hidden');
    lastPromptKey = '';
    return;
  }
  const p = best.prompt();
  const key = p.action + '|' + p.target;
  if (key !== lastPromptKey) {
    lastPromptKey = key;
    promptActionEl.textContent = p.action;
    promptTargetEl.textContent = p.target ? ' ' + p.target : '';
  }
  promptEl.classList.remove('hidden');
}

function updateStealthHud(force = false) {
  let maxAw = 0;
  let chasing = false;
  for (const g of guards) {
    if (g.awareness > maxAw) maxAw = g.awareness;
    if (g.state === 'chase') chasing = true;
  }
  const hiding = player.hidden && !chasing && maxAw < 0.4;
  let cls = 'calm';
  let label = 'ТИХО';
  let pct = maxAw * 100;
  let iconName = 'eye';
  if (chasing) { cls = 'alert'; label = 'ЗАМЕЧЕН'; pct = 100; iconName = 'alert'; }
  else if (maxAw >= 0.4) { cls = 'wary'; label = 'ПОДОЗРЕНИЕ'; iconName = 'alert'; }
  else if (hiding) { cls = 'hiding'; label = 'В УКРЫТИИ'; iconName = 'eyeOff'; pct = Math.min(100, pct + 6); }
  pct = clamp(pct, 0, 100);
  const key = `${cls}|${label}|${Math.round(pct / 2)}`;
  if (!force && key === lastStealthKey) {
    // Маска укрытия зависит от режима и модального окна.
    const showMask = hiding && mode === 'playing' && !modal && !S.flags.ended;
    hiddenMaskEl.classList.toggle('hidden', !showMask);
    return;
  }
  lastStealthKey = key;
  const box = $('stealth-hud');
  if (box) box.className = `stealth ${cls}`;
  const lbl = $('stealth-label');
  if (lbl) lbl.textContent = label;
  const fill = $('stealth-fill');
  if (fill) fill.style.width = `${pct.toFixed(0)}%`;
  const ic = $('stealth-icon');
  if (ic) ic.innerHTML = icon(iconName);
  const showMask = hiding && mode === 'playing' && !modal && !S.flags.ended;
  hiddenMaskEl.classList.toggle('hidden', !showMask);
}

function updatePlaying(dt, t) {
  if (!S.flags.ended) {
    S.time += dt;
    S.minutes += dt * 0.08;
  }
  if (introTimer > 0) {
    introTimer -= dt;
    if (introTimer <= 0) introEl.classList.add('hidden');
  }
  updateObjective();
  if (!modal && !S.flags.ended) updatePlayer(dt);
  updateDoors(dt);
  for (const g of guards) g.update(dt, t);
  updatePhone(dt, t);
  updateLamps(t);
  updateDust(dt, t);
  if (visitorRig) poseVisitor(visitorRig, t);
  updateHiddenState();
  if (!modal && !S.flags.ended) updateInteract();
  else if (!promptEl.classList.contains('hidden')) {
    promptEl.classList.add('hidden');
    currentInteract = null;
    lastPromptKey = '';
  }
  updateStealthHud();

  // Отслеживание комнат и первого выхода в коридор.
  const r = roomAt(player.pos.x, player.pos.z);
  if (r !== currentRoom) {
    currentRoom = r;
    player.surface = r.surface;
    updateLocation();
    if (!S.visited[r.id]) { S.visited[r.id] = true; saveGame(false); }
    if (r.id === 'corridor' && !S.flags.enteredCorridor) {
      S.flags.enteredCorridor = true;
      toast('Коридор. Где-то неподалёку звонит внутренняя связь.', 'info', 'phone', 4600);
      updateObjective(true);
      autosaveTimer = Math.min(autosaveTimer, 3);
      saveGame(false);
    }
  }

  // Рука от первого лица и фонарь.
  const showHand = !modal && !S.flags.ended && !!S.selectedId && hasItem(S.selectedId);
  updateHandRig(handRig, dt, { hasItem: showHand, bob: player.bob, swayX: player.swayX, swayY: player.swayY });
  applyFlashlight();
  if (flash.on) {
    flash.beam.intensity = flash.base * (0.93 + 0.05 * Math.sin(t * 37) + 0.02 * Math.sin(t * 13.7));
  }

  // Физика предметов и взаимодействие с игроком.
  if (!modal && !S.flags.ended) {
    physics.step(dt, {
      player: { x: player.pos.x, z: player.pos.z },
      playerRadius: player.crouched ? 0.24 : 0.3,
      playerHeight: player.crouched ? 1.15 : 1.7,
      playerVel: { x: player.vel.x, z: player.vel.z },
      playerMoving: player.moving,
    });
  }
  player.noisePulse = damp(player.noisePulse, 0, 2.5, dt);

  // Редкие фоновые события здания.
  if (!modal && !S.flags.ended) {
    ambienceTimer -= dt;
    if (ambienceTimer <= 0) {
      ambienceTimer = 24 + Math.random() * 26;
      const kinds = ['steps', 'door', 'knock', 'buzz'];
      audio.playAmbientEvent(kinds[Math.floor(Math.random() * kinds.length)]);
    }
  }

  // Музыкальное напряжение и позиция слушателя.
  let maxAw = 0;
  let chasing = false;
  for (const g of guards) {
    if (g.state === 'chase') chasing = true;
    if (g.awareness > maxAw) maxAw = g.awareness;
  }
  audio.setTension(clamp(maxAw * 0.65 + (chasing ? 0.45 : 0) + (player.sprinting ? 0.08 : 0)));
  audio.listenerPos = { x: player.pos.x, y: 1.6, z: player.pos.z };

  // Часы.
  const timeStr = fmtClock(((Math.floor(S.minutes) % 1440) + 1440) % 1440);
  if (timeStr !== lastTimeStr) {
    lastTimeStr = timeStr;
    if (hudTimeEl) hudTimeEl.textContent = timeStr;
  }

  // Автосохранение.
  autosaveTimer -= dt;
  if (autosaveTimer <= 0) {
    autosaveTimer = 15;
    if (!S.flags.ended && mode === 'playing') saveGame(false);
  }
}

/* ════════════════════════════════════════════════════════════
   ГЛАВНЫЙ ЦИКЛ
   ════════════════════════════════════════════════════════════ */
function frame(now) {
  requestAnimationFrame(frame);
  nowMs = now;
  let dt = (now - lastT) / 1000;
  lastT = now;
  if (!Number.isFinite(dt) || dt <= 0) dt = 0.016;
  dt = Math.min(dt, 0.05);
  tGlobal += dt;

  if (mode === 'playing') {
    updatePlaying(dt, tGlobal);
  } else if (mode === 'ending') {
    if (pendingEnding && !endingShown) {
      endingDelay -= dt;
      if (endingDelay <= 0) showEnding(pendingEnding);
    }
    updateLamps(tGlobal);
    updateDust(dt, tGlobal);
    if (visitorRig) poseVisitor(visitorRig, tGlobal);
    updatePhone(dt, tGlobal);
  } else {
    // boot и menu: медленный кинематографичный проход по коридору.
    updateMenuCamera(dt, tGlobal);
    updateLamps(tGlobal);
    updateDust(dt, tGlobal);
    if (visitorRig) poseVisitor(visitorRig, tGlobal);
    updatePhone(dt, tGlobal);
  }

  audio.tick(dt);
  if (modal === 'inventory') updateInvPreview(dt);
  renderer.render(scene, camera);
}

/* ════════════════════════════════════════════════════════════
   ЗАГРУЗКА
   ════════════════════════════════════════════════════════════ */
function runBootSequence() {
  const steps = [
    ['Пробуем открыть замок...', 16],
    ['Подключаем аварийное освещение...', 38],
    ['Настраиваем камеры наблюдения...', 64],
    ['Проверяем журнал дежурного...', 86],
    ['Смена принята. Удачи.', 100],
  ];
  let i = 0;
  const fill = $('boot-bar-fill');
  const status = $('boot-status');
  const tick = () => {
    if (i < steps.length) {
      const [text, pct] = steps[i++];
      if (status) status.textContent = text;
      if (fill) fill.style.width = pct + '%';
      setTimeout(tick, i === steps.length ? 420 : 260);
    } else {
      bootEl.classList.add('boot-out');
      setTimeout(() => {
        menuEl.classList.remove('hidden');
        showMenu();
      }, 640);
    }
  };
  setTimeout(tick, 260);
}

function initGame() {
  initStaticUi();
  initInput();
  applySettings();
  buildWorld();
  for (const cfg of GUARD_CONFIGS) guards.push(new Guard(cfg));
  buildInteractions();
  S = createFreshState();
  visitorTalked = 0;
  resetWorldForState();
  updateMenuUI();
  requestAnimationFrame((t) => {
    lastT = t;
    requestAnimationFrame(frame);
  });
  runBootSequence();
}

initGame();
