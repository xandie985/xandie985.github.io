import * as THREE from 'three';

export type CityId =
  | 'hera'
  | 'trento'
  | 'milan'
  | 'bologna'
  | 'barcelona'
  | 'bangalore'
  | 'chiayi'
  | 'bologna-edu'
  | 'chandigarh';

export interface CityMeta {
  id: CityId;
  code: string;
  city: string;
  coords: string;
  subtitle: string;
  side: 'right' | 'left';
}

export const CITIES: CityMeta[] = [
  {
    id: 'hera',
    code: 'HERA',
    city: 'ESA Hera · Deep Space',
    coords: 'DIDYMOS · 1.2 KM BINARY',
    subtitle: 'ESA Space Operations',
    side: 'right',
  },
  {
    id: 'trento',
    code: 'TRN',
    city: 'Trento, Italy',
    coords: '46.07°N 11.12°E',
    subtitle: 'Fondazione Bruno Kessler (FBK)',
    side: 'left',
  },
  {
    id: 'milan',
    code: 'MIL',
    city: 'Northern Italy',
    coords: '45.46°N 9.19°E',
    subtitle: 'Upwork & Contract',
    side: 'right',
  },
  {
    id: 'bologna',
    code: 'BLQ',
    city: 'Bologna, Italy',
    coords: '44.49°N 11.34°E',
    subtitle: 'Wenda SRL',
    side: 'left',
  },
  {
    id: 'barcelona',
    code: 'BCN',
    city: 'Barcelona, Spain',
    coords: '41.39°N 2.17°E',
    subtitle: 'Proceedit',
    side: 'right',
  },
  {
    id: 'bangalore',
    code: 'BLR',
    city: 'Bangalore, India',
    coords: '12.97°N 77.59°E',
    subtitle: 'GlobalLogic (Hitachi)',
    side: 'left',
  },
  {
    id: 'chiayi',
    code: 'CYI',
    city: 'Chiayi, Taiwan',
    coords: '23.56°N 120.47°E',
    subtitle: 'National Chung Cheng Univ.',
    side: 'right',
  },
  {
    id: 'bologna-edu',
    code: 'UBO',
    city: 'Bologna, Italy',
    coords: '44.49°N 11.34°E',
    subtitle: 'University of Bologna',
    side: 'left',
  },
  {
    id: 'chandigarh',
    code: 'IXC',
    city: 'Chandigarh, India',
    coords: '30.52°N 76.66°E',
    subtitle: 'Chitkara University',
    side: 'right',
  },
];

// Deterministic pseudo-random helper so geometry, stars, and clouds are reproducible
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0 || 1)));
  return t * t * (3 - 2 * t);
}

interface Palette {
  fog: number;
  ambient: number;
  ambientIntensity: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  dirLight: number;
  dirIntensity: number;
  fillDirLight: number;
  fillDirIntensity: number;
  buildingBase: number;
  buildingAccent: number;
  roofBase: number;
  groundBase: number;
  waterBase: number;
  edgePrimary: number;
  edgeAccent: number;
  edgeSubtle: number;
  windowEmissive: number;
  windowBaseIntensity: number;
  goldFoil: number;
  solarPanel: number;
  solarGrid: number;
  dish: number;
  asteroid: number;
  starPrimary: number;
  starBright: number;
  cloudTint: number;
  terracotta: number;
  brick: number;
  concrete: number;
  foliage: number;
  glass: number;
  beacon: number;
}

const DARK_PALETTE: Palette = {
  fog: 0x070b12,
  ambient: 0x263b5c,
  ambientIntensity: 1.15,
  hemiSky: 0x5c91cc,
  hemiGround: 0x0e1c30,
  hemiIntensity: 0.92,
  dirLight: 0xdbeafe,
  dirIntensity: 1.08,
  fillDirLight: 0x7dd3fc,
  fillDirIntensity: 0.42,
  buildingBase: 0x1b3457,
  buildingAccent: 0x224a73,
  roofBase: 0x24436b,
  groundBase: 0x0c1728,
  waterBase: 0x0d4570,
  edgePrimary: 0x38bdf8,
  edgeAccent: 0x34d399,
  edgeSubtle: 0x456e9c,
  windowEmissive: 0x7dd3fc,
  windowBaseIntensity: 0.16,
  goldFoil: 0xd4a44a,
  solarPanel: 0x142c5c,
  solarGrid: 0x60a5fa,
  dish: 0xd9e4f1,
  asteroid: 0x6e7888,
  starPrimary: 0xdbeafe,
  starBright: 0xf8fafc,
  cloudTint: 0xcbe2ff,
  terracotta: 0x9a5a3c,
  brick: 0x8f4a3e,
  concrete: 0x5d6b80,
  foliage: 0x2e8b57,
  glass: 0x7dd3fc,
  beacon: 0xf87171,
};

const LIGHT_PALETTE: Palette = {
  fog: 0xedf2f7,
  ambient: 0xe2e8f0,
  ambientIntensity: 0.96,
  hemiSky: 0xffffff,
  hemiGround: 0x94a3b8,
  hemiIntensity: 0.92,
  dirLight: 0xeff6ff,
  dirIntensity: 0.85,
  fillDirLight: 0xbae6fd,
  fillDirIntensity: 0.4,
  buildingBase: 0x8bb0d6,
  buildingAccent: 0x3b78b8,
  roofBase: 0x5c83ad,
  groundBase: 0xd0deee,
  waterBase: 0x22a6e0,
  edgePrimary: 0x025e94,
  edgeAccent: 0x046c4e,
  edgeSubtle: 0x475569,
  windowEmissive: 0x0284c7,
  windowBaseIntensity: 0.14,
  goldFoil: 0xeab308,
  solarPanel: 0x1d4ed8,
  solarGrid: 0x93c5fd,
  dish: 0xf1f5f9,
  asteroid: 0x64748b,
  starPrimary: 0x64748b,
  starBright: 0x025e94,
  cloudTint: 0xffffff,
  terracotta: 0xc86432,
  brick: 0xb4533c,
  concrete: 0x8c9aaf,
  foliage: 0x2f8f5b,
  glass: 0x38bdf8,
  beacon: 0xdc2626,
};

type IlluminableKind = 'building' | 'accent' | 'window' | 'gold' | 'solar' | 'beacon';

interface IlluminableEntry {
  anchor: THREE.Vector3;
  material: THREE.MeshStandardMaterial;
  kind: IlluminableKind;
  baseEmissive: number;
  boostEmissive: number;
  radius: number;
}

type CityUpdater = (elapsed: number, dt: number, paused: boolean) => void;

interface FadeEntry {
  mat: THREE.Material;
  base: number;
}

interface ShaderFadeEntry {
  mat: THREE.ShaderMaterial;
  base: number;
}

interface CityFX {
  grid: THREE.ShaderMaterial;
  avenue: THREE.ShaderMaterial;
  rim: THREE.ShaderMaterial;
  platform: THREE.ShaderMaterial;
  skirt: THREE.ShaderMaterial;
  fragments: THREE.ShaderMaterial;
}

interface CityMaterials {
  fillMat: THREE.MeshStandardMaterial;
  accentFillMat: THREE.MeshStandardMaterial;
  roofMat: THREE.MeshStandardMaterial;
  waterMat: THREE.MeshStandardMaterial;
  terracottaMat: THREE.MeshStandardMaterial;
  brickMat: THREE.MeshStandardMaterial;
  concreteMat: THREE.MeshStandardMaterial;
  foliageMat: THREE.MeshStandardMaterial;
  glassMat: THREE.MeshStandardMaterial;
  edgeMat: THREE.LineBasicMaterial;
  accentEdgeMat: THREE.LineBasicMaterial;
  subtleEdgeMat: THREE.LineBasicMaterial;
  mistMat: THREE.MeshBasicMaterial;
  glowMat: THREE.MeshBasicMaterial;
  fx: CityFX;
  fades: FadeEntry[];
  shaderFades: ShaderFadeEntry[];
}

interface CitySceneEntry {
  group: THREE.Group;
  mats: CityMaterials;
  illuminables: IlluminableEntry[];
  updaters: CityUpdater[];
}

interface SharedMaterials {
  fillMat: THREE.MeshStandardMaterial;
  accentFillMat: THREE.MeshStandardMaterial;
  roofMat: THREE.MeshStandardMaterial;
  waterMat: THREE.MeshStandardMaterial;
  terracottaMat: THREE.MeshStandardMaterial;
  brickMat: THREE.MeshStandardMaterial;
  concreteMat: THREE.MeshStandardMaterial;
  foliageMat: THREE.MeshStandardMaterial;
  glassMat: THREE.MeshStandardMaterial;
  edgeMat: THREE.LineBasicMaterial;
  accentEdgeMat: THREE.LineBasicMaterial;
  subtleEdgeMat: THREE.LineBasicMaterial;
  glowMat?: THREE.MeshBasicMaterial;
  goldMat: THREE.MeshStandardMaterial;
  busFrameMat: THREE.MeshStandardMaterial;
  solarMat: THREE.MeshStandardMaterial;
  solarGridMat: THREE.LineBasicMaterial;
  dishMat: THREE.MeshStandardMaterial;
  thrusterMat: THREE.MeshStandardMaterial;
  asteroidMat: THREE.MeshStandardMaterial;
  telemetryDashMat: THREE.LineDashedMaterial;
  makeGlowMat: (colorHex: number, baseInt: number, metalness?: number, roughness?: number) => THREE.MeshStandardMaterial;
}

interface WaypointBuildContext {
  cityWorldPos: THREE.Vector3;
  scale: number;
  illuminables: IlluminableEntry[];
  mats: SharedMaterials;
  pal: Palette;
  fx?: CityFX;
  updaters: CityUpdater[];
  fades: FadeEntry[];
  shaderFades: ShaderFadeEntry[];
  radius: number;
}

function registerGlow(
  ctx: WaypointBuildContext,
  localPos: THREE.Vector3,
  material: THREE.MeshStandardMaterial,
  kind: IlluminableKind,
  baseEmissive: number,
  boostEmissive: number,
  radius = 16
) {
  ctx.illuminables.push({
    anchor: localPos.clone().multiplyScalar(ctx.scale).add(ctx.cityWorldPos),
    material,
    kind,
    baseEmissive,
    boostEmissive,
    radius,
  });
}

/* ------------------------------------------------------------------ */
/* Dissolving-line shader system: platform grid lines fragment into    */
/* stochastic dashes and vanish toward the platform rim.               */
/* ------------------------------------------------------------------ */

const DISSOLVE_LINE_VERT = `
attribute float aRand;
varying float vRand;
varying vec3 vPos;
void main() {
  vRand = aRand;
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const DISSOLVE_LINE_FRAG = `
uniform vec3 uColor;
uniform float uOpacity;
uniform float uRadius;
uniform float uFadeStart;
uniform float uTime;
varying float vRand;
varying vec3 vPos;
void main() {
  float d = length(vPos.xz) / uRadius;
  float fade = 1.0 - smoothstep(uFadeStart, 1.0, d);
  float drop = smoothstep(uFadeStart * 0.82, 1.02, d);
  float flicker = 0.94 + 0.06 * sin(uTime * 1.7 + vRand * 43.0);
  float keep = 1.0 - smoothstep(vRand - 0.08, vRand + 0.08, drop * flicker);
  float a = uOpacity * fade * keep;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uColor, a);
}
`;

function makeDissolveLineMaterial(
  colorHex: number,
  baseOpacity: number,
  radius: number,
  fadeStart: number,
  role: string
): THREE.ShaderMaterial {
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: baseOpacity },
      uRadius: { value: radius },
      uFadeStart: { value: fadeStart },
      uTime: { value: 0 },
    },
    vertexShader: DISSOLVE_LINE_VERT,
    fragmentShader: DISSOLVE_LINE_FRAG,
  });
  mat.userData.role = role;
  return mat;
}

const DISC_VERT = `
varying vec3 vPos;
void main() {
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const DISC_FRAG = `
uniform vec3 uColor;
uniform vec3 uEdgeColor;
uniform float uOpacity;
uniform float uRadius;
uniform float uTime;
uniform float uRingAmp;
uniform vec2 uCenter;
varying vec3 vPos;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 rel = vPos.xz - uCenter;
  float n1 = vnoise(rel * 0.22 + vec2(uTime * 0.02, -uTime * 0.015));
  float n2 = vnoise(rel * 0.48 + vec2(7.3, 3.1));
  float fbm = n1 * 0.65 + n2 * 0.35;
  float d = length(rel) / uRadius + (fbm - 0.5) * 0.30;
  float fade = pow(1.0 - smoothstep(0.18, 0.94, d), 1.75);
  vec3 col = mix(uColor, uEdgeColor, smoothstep(0.25, 0.9, d) * 0.22);
  float a = uOpacity * fade * (0.85 + 0.15 * fbm);
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
}
`;

function makeDiscMaterial(
  colorHex: number,
  edgeHex: number,
  baseOpacity: number,
  radius: number,
  role: string,
  ringAmp: number,
  center: THREE.Vector2 = new THREE.Vector2(0, 0)
): THREE.ShaderMaterial {
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uEdgeColor: { value: new THREE.Color(edgeHex) },
      uOpacity: { value: baseOpacity },
      uRadius: { value: radius },
      uTime: { value: 0 },
      uRingAmp: { value: ringAmp },
      uCenter: { value: center.clone() },
    },
    vertexShader: DISC_VERT,
    fragmentShader: DISC_FRAG,
  });
  mat.userData.role = role;
  return mat;
}

const SKIRT_FRAG = `
uniform vec3 uColor;
uniform vec3 uEdgeColor;
uniform float uOpacity;
uniform float uHalfH;
uniform float uTime;
varying vec3 vPos;
void main() {
  float h = clamp((vPos.y + uHalfH) / (2.0 * uHalfH), 0.0, 1.0);
  float n = fract(sin(dot(floor(vPos.xz * 2.7), vec2(12.9898, 78.233))) * 43758.5453);
  float shimmer = 0.85 + 0.15 * sin(uTime * 0.9 + n * 31.0);
  float a = uOpacity * pow(h, 1.6) * (0.45 + 0.55 * n) * shimmer;
  if (a < 0.004) discard;
  vec3 col = mix(uColor, uEdgeColor, h * 0.75);
  gl_FragColor = vec4(col, a);
}
`;

function makeSkirtMaterial(colorHex: number, edgeHex: number, baseOpacity: number, halfH: number): THREE.ShaderMaterial {
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uEdgeColor: { value: new THREE.Color(edgeHex) },
      uOpacity: { value: baseOpacity },
      uHalfH: { value: halfH },
      uTime: { value: 0 },
    },
    vertexShader: DISC_VERT,
    fragmentShader: SKIRT_FRAG,
  });
  mat.userData.role = 'skirt';
  return mat;
}

const FRAGMENT_VERT = `
attribute float aRand;
uniform float uTime;
uniform float uRadius;
uniform float uOpacity;
varying float vA;
void main() {
  vec3 p = position;
  float life = fract(uTime * (0.05 + aRand * 0.08) + aRand * 7.31);
  p.y += life * (0.9 + aRand * 1.5);
  p.xz *= 1.0 + life * 0.05;
  float d = length(p.xz) / uRadius;
  vA = uOpacity * (1.0 - life) * smoothstep(0.76, 0.94, d) * (0.3 + 0.7 * aRand);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = (2.0 + aRand * 2.8) * (150.0 / max(1.0, -mv.z));
  gl_Position = projectionMatrix * mv;
}
`;

const FRAGMENT_FRAG = `
uniform vec3 uColor;
varying float vA;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float m = 1.0 - smoothstep(0.12, 0.5, length(uv));
  float a = vA * m;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uColor, a);
}
`;

function makeFragmentMaterial(colorHex: number, baseOpacity: number, radius: number): THREE.ShaderMaterial {
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: baseOpacity },
      uRadius: { value: radius },
      uTime: { value: 0 },
    },
    vertexShader: FRAGMENT_VERT,
    fragmentShader: FRAGMENT_FRAG,
  });
  mat.userData.role = 'fragments';
  return mat;
}

/** Subdivide segments into small chunks with micro-gaps; one random value per chunk drives the dissolve. */
function buildDissolveSegments(
  segs: Array<[THREE.Vector3, THREE.Vector3]>,
  rand: () => number,
  chunk = 0.6,
  gapFrac = 0.1
): THREE.BufferGeometry {
  const pos: number[] = [];
  const rnd: number[] = [];
  for (const [a, b] of segs) {
    const len = a.distanceTo(b);
    const n = Math.max(1, Math.round(len / chunk));
    for (let k = 0; k < n; k++) {
      const t0 = (k + gapFrac * 0.5) / n;
      const t1 = (k + 1 - gapFrac * 0.5) / n;
      const p0 = a.clone().lerp(b, t0);
      const p1 = a.clone().lerp(b, t1);
      pos.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
      const r = rand();
      rnd.push(r, r);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('aRand', new THREE.Float32BufferAttribute(rnd, 1));
  return geo;
}

function stripToSegments(pts: THREE.Vector3[], out: Array<[THREE.Vector3, THREE.Vector3]>) {
  for (let i = 0; i < pts.length - 1; i++) out.push([pts[i], pts[i + 1]]);
}

/* ------------------------------------------------------------------ */
/* Platform: disc + skirt + broken rim + dissolving street grid.       */
/* ------------------------------------------------------------------ */

function addDissolvingStreetGrid(
  g: THREE.Group,
  ctx: WaypointBuildContext,
  radius: number,
  step: number,
  opts: { diagonal?: boolean; radial?: number; seed: number }
) {
  const fx = ctx.fx!;
  const rand = mulberry32(opts.seed);
  const R = radius * 0.985;
  const y = 0.035;
  const segs: Array<[THREE.Vector3, THREE.Vector3]> = [];
  for (let v = -R + step * 0.5; v < R; v += step) {
    const chord = Math.sqrt(Math.max(0, R * R - v * v));
    if (chord < 0.8) continue;
    segs.push([new THREE.Vector3(-chord, y, v), new THREE.Vector3(chord, y, v)]);
    segs.push([new THREE.Vector3(v, y, -chord), new THREE.Vector3(v, y, chord)]);
  }
  if (opts.diagonal) {
    const d = R * 0.7;
    segs.push([new THREE.Vector3(-d, y + 0.008, -d), new THREE.Vector3(d, y + 0.008, d)]);
    segs.push([new THREE.Vector3(-d, y + 0.008, d), new THREE.Vector3(d, y + 0.008, -d)]);
  }
  if (opts.radial) {
    for (let k = 0; k < opts.radial; k++) {
      const a = (k / opts.radial) * Math.PI * 2 + 0.26;
      segs.push([
        new THREE.Vector3(Math.cos(a) * 1.4, y + 0.012, Math.sin(a) * 1.4),
        new THREE.Vector3(Math.cos(a) * R * 0.97, y + 0.012, Math.sin(a) * R * 0.97),
      ]);
    }
  }
  g.add(new THREE.LineSegments(buildDissolveSegments(segs, rand, 0.6, 0.1), fx.grid));
}

function addCityPlatform(g: THREE.Group, ctx: WaypointBuildContext, radius: number, _seed: number) {
  const fx = ctx.fx!;
  const { mats } = ctx;

  // Oversized ground disc so organic fBm falloff fades to 0 well inside the geometry edge
  const topGeo = new THREE.CircleGeometry(radius * 1.38, 96);
  topGeo.rotateX(-Math.PI / 2);
  const top = new THREE.Mesh(topGeo, fx.platform);
  top.position.y = 0.005;
  g.add(top);

  if (mats.glowMat) {
    const glowGeo = new THREE.PlaneGeometry(radius * 2.5, radius * 2.5);
    glowGeo.rotateX(-Math.PI / 2);
    const glow = new THREE.Mesh(glowGeo, mats.glowMat);
    glow.position.y = -0.06;
    g.add(glow);
  }
}

/** Mountain ridges drawn as dissolving contour lines at the platform edge. */
function addRidgeLines(
  g: THREE.Group,
  ctx: WaypointBuildContext,
  radius: number,
  centerAngle: number,
  span: number,
  layers: number,
  seed: number
) {
  const fx = ctx.fx!;
  const rand = mulberry32(seed);
  const segs: Array<[THREE.Vector3, THREE.Vector3]> = [];
  for (let L = 0; L < layers; L++) {
    const pts: THREE.Vector3[] = [];
    const N = 26;
    const baseR = radius * (0.84 + L * 0.055);
    for (let i = 0; i <= N; i++) {
      const a = centerAngle - span / 2 + (span * i) / N;
      const peak =
        0.3 +
        Math.abs(Math.sin(i * 1.7 + seed * 0.13 + L * 2.1)) * (1.5 + L * 0.55) +
        rand() * 0.35;
      pts.push(new THREE.Vector3(Math.cos(a) * baseR, peak, Math.sin(a) * baseR));
    }
    stripToSegments(pts, segs);
  }
  g.add(new THREE.LineSegments(buildDissolveSegments(segs, rand, 0.5, 0.12), fx.avenue));
}

/* ------------------------------------------------------------------ */
/* Architectural detail helpers                                        */
/* ------------------------------------------------------------------ */

function addDetailedTower(
  group: THREE.Group,
  ctx: WaypointBuildContext,
  opts: {
    w: number;
    h: number;
    d: number;
    x: number;
    z: number;
    rotY?: number;
    rotZ?: number;
    accent?: boolean;
    tiers?: number;
    spire?: number;
    podium?: boolean;
    windowBands?: boolean;
    crenel?: boolean;
    matOverride?: THREE.MeshStandardMaterial;
    glowKind?: IlluminableKind;
  }
) {
  const { mats, pal } = ctx;
  const {
    w, h, d, x, z,
    rotY = 0, rotZ = 0, accent = false, tiers = 1, spire = 0,
    podium = false, windowBands = true, crenel = false, matOverride, glowKind,
  } = opts;

  const tower = new THREE.Group();
  tower.position.set(x, 0, z);
  tower.rotation.y = rotY;
  tower.rotation.z = rotZ;

  const useGlow = accent || h >= 4.2;
  const mat =
    matOverride ??
    (useGlow
      ? mats.makeGlowMat(
        accent ? pal.buildingAccent : pal.buildingBase,
        accent ? 0.08 : 0.03,
        accent ? 0.5 : 0.35,
        accent ? 0.42 : 0.58
      )
      : accent
        ? mats.accentFillMat
        : mats.fillMat);
  const edgeM = accent ? mats.accentEdgeMat : mats.edgeMat;

  let curY = 0;

  if (podium && h > 2.4) {
    const ph = Math.min(1.15, h * 0.24);
    const pGeo = new THREE.BoxGeometry(w * 1.32, ph, d * 1.32);
    const pMesh = new THREE.Mesh(pGeo, mats.roofMat);
    pMesh.position.y = ph / 2;
    pMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(pGeo), mats.subtleEdgeMat));
    tower.add(pMesh);
    curY = ph;
  }

  const remaining = Math.max(0.8, h - curY);
  const tierCount = Math.max(1, tiers);
  for (let t = 0; t < tierCount; t++) {
    const scale = 1 - t * 0.22;
    const tw = w * scale;
    const td = d * scale;
    const th = (remaining / tierCount) * (t === 0 ? 1.15 : 0.92);
    const geo = new THREE.BoxGeometry(tw, th, td);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = curY + th / 2;
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeM));
    tower.add(mesh);

    if (windowBands && th > 1.4) {
      const bandCount = Math.min(7, Math.max(2, Math.floor(th / 0.85)));
      const bandPts: number[] = [];
      for (let b = 1; b < bandCount; b++) {
        const by = curY + (b / bandCount) * th;
        const hw = tw * 0.506;
        const hd = td * 0.506;
        bandPts.push(
          -hw, by, hd, hw, by, hd,
          hw, by, hd, hw, by, -hd,
          hw, by, -hd, -hw, by, -hd,
          -hw, by, -hd, -hw, by, hd
        );
      }
      const bGeo = new THREE.BufferGeometry();
      bGeo.setAttribute('position', new THREE.Float32BufferAttribute(bandPts, 3));
      tower.add(new THREE.LineSegments(bGeo, accent ? mats.edgeMat : mats.subtleEdgeMat));
    }

    curY += th;
  }

  if (crenel) {
    addCrenellations(tower, ctx, 0, curY, 0, w * Math.pow(0.78, tierCount - 1), d * Math.pow(0.78, tierCount - 1));
  }

  if (h >= 3.0 && !crenel) {
    const pw = w * 0.42;
    const pd = d * 0.42;
    const ph = 0.42;
    const penGeo = new THREE.BoxGeometry(pw, ph, pd);
    const pen = new THREE.Mesh(penGeo, mats.roofMat);
    pen.position.y = curY + ph / 2;
    pen.add(new THREE.LineSegments(new THREE.EdgesGeometry(penGeo), edgeM));
    tower.add(pen);

    const trimMat = mats.makeGlowMat(pal.windowEmissive, pal.windowBaseIntensity, 0.2, 0.35);
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(
        w * 0.88 * Math.pow(0.78, tierCount - 1),
        0.1,
        d * 0.88 * Math.pow(0.78, tierCount - 1)
      ),
      trimMat
    );
    trim.position.y = curY - 0.08;
    tower.add(trim);
    registerGlow(ctx, new THREE.Vector3(x, curY, z), trimMat, 'window', pal.windowBaseIntensity, 0.9, 17);
    curY += ph;
  }

  if (spire > 0) {
    const spGeo = new THREE.CylinderGeometry(0.03, 0.16, spire, 6);
    const sp = new THREE.Mesh(spGeo, mats.roofMat);
    sp.position.y = curY + spire / 2;
    sp.add(new THREE.LineSegments(new THREE.EdgesGeometry(spGeo), mats.accentEdgeMat));
    tower.add(sp);
  }

  if (useGlow || (matOverride && accent)) {
    const base = matOverride ? 0.07 : accent ? 0.08 : 0.03;
    registerGlow(
      ctx,
      new THREE.Vector3(x, h * 0.55, z),
      mat,
      glowKind ?? (accent ? 'accent' : 'building'),
      base,
      0.42,
      16
    );
  }

  group.add(tower);
}

function addPitchedBlock(
  group: THREE.Group,
  ctx: WaypointBuildContext,
  w: number,
  h: number,
  d: number,
  x: number,
  z: number,
  rotY = 0,
  accent = false,
  roofMaterial?: THREE.MeshStandardMaterial
) {
  const { mats } = ctx;
  const bGroup = new THREE.Group();
  bGroup.position.set(x, 0, z);
  bGroup.rotation.y = rotY;

  const baseGeo = new THREE.BoxGeometry(w, h, d);
  const base = new THREE.Mesh(baseGeo, accent ? mats.accentFillMat : mats.fillMat);
  base.position.y = h / 2;
  base.add(new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo), accent ? mats.accentEdgeMat : mats.edgeMat));
  bGroup.add(base);

  const roofH = Math.min(1.05, Math.min(w, d) * 0.42);
  const roofGeo = new THREE.ConeGeometry(Math.hypot(w, d) * 0.52, roofH, 4);
  roofGeo.rotateY(Math.PI / 4);
  const roof = new THREE.Mesh(roofGeo, roofMaterial ?? mats.roofMat);
  roof.scale.set((w / Math.hypot(w, d)) * 1.42, 1, (d / Math.hypot(w, d)) * 1.42);
  roof.position.y = h + roofH / 2;
  roof.add(new THREE.LineSegments(new THREE.EdgesGeometry(roofGeo), accent ? mats.accentEdgeMat : mats.subtleEdgeMat));
  bGroup.add(roof);

  group.add(bGroup);
}

function addCylinderLandmark(
  group: THREE.Group,
  ctx: WaypointBuildContext,
  rt: number,
  rb: number,
  h: number,
  seg: number,
  x: number,
  y: number,
  z: number,
  accent = true
) {
  const { mats, pal } = ctx;
  const geo = new THREE.CylinderGeometry(rt, rb, h, seg);
  const mat = accent ? mats.makeGlowMat(pal.buildingAccent, 0.1, 0.55, 0.36) : mats.fillMat;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y + h / 2, z);
  mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 16), accent ? mats.accentEdgeMat : mats.edgeMat));
  if (accent) {
    registerGlow(ctx, new THREE.Vector3(x, y + h * 0.5, z), mat, 'accent', 0.1, 0.45, 17);
  }
  group.add(mesh);
}

function addCrenellations(
  group: THREE.Group,
  ctx: WaypointBuildContext,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number
) {
  const { mats } = ctx;
  const merlon = new THREE.BoxGeometry(0.16, 0.24, 0.16);
  const nx = Math.max(2, Math.round(w / 0.34));
  const nz = Math.max(2, Math.round(d / 0.34));
  for (let i = 0; i < nx; i++) {
    const px = x - w / 2 + (w * i) / (nx - 1);
    for (const pz of [z - d / 2, z + d / 2]) {
      const m = new THREE.Mesh(merlon, mats.roofMat);
      m.position.set(px, y + 0.12, pz);
      group.add(m);
    }
  }
  for (let i = 1; i < nz - 1; i++) {
    const pz = z - d / 2 + (d * i) / (nz - 1);
    for (const px of [x - w / 2, x + w / 2]) {
      const m = new THREE.Mesh(merlon, mats.roofMat);
      m.position.set(px, y + 0.12, pz);
      group.add(m);
    }
  }
}

function addDome(
  group: THREE.Group,
  ctx: WaypointBuildContext,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
  opts: { ribs?: number; accent?: boolean; glass?: boolean; lantern?: boolean } = {}
): THREE.Group {
  const { mats, pal } = ctx;
  const { ribs = 8, accent = true, glass = false, lantern = true } = opts;
  const domeGroup = new THREE.Group();
  domeGroup.position.set(x, y, z);

  const profile: THREE.Vector2[] = [];
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI * 0.5;
    profile.push(new THREE.Vector2(Math.max(0.001, r * Math.cos(a)), h * Math.sin(a)));
  }
  const geo = new THREE.LatheGeometry(profile, 24);
  const mat = glass
    ? mats.glassMat
    : accent
      ? mats.makeGlowMat(pal.buildingAccent, 0.09, 0.5, 0.4)
      : mats.roofMat;
  const dome = new THREE.Mesh(geo, mat);
  dome.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 24), accent ? mats.accentEdgeMat : mats.subtleEdgeMat));
  domeGroup.add(dome);

  const ribPts: number[] = [];
  for (let k = 0; k < ribs; k++) {
    const a = (k / ribs) * Math.PI * 2;
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * Math.PI * 0.5;
      const a1 = ((i + 1) / 8) * Math.PI * 0.5;
      ribPts.push(
        Math.cos(a) * r * Math.cos(a0), h * Math.sin(a0), Math.sin(a) * r * Math.cos(a0),
        Math.cos(a) * r * Math.cos(a1), h * Math.sin(a1), Math.sin(a) * r * Math.cos(a1)
      );
    }
  }
  const ribGeo = new THREE.BufferGeometry();
  ribGeo.setAttribute('position', new THREE.Float32BufferAttribute(ribPts, 3));
  domeGroup.add(new THREE.LineSegments(ribGeo, mats.subtleEdgeMat));

  if (lantern) {
    const lant = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.16, r * 0.2, h * 0.3, 8), mats.roofMat);
    lant.position.y = h + h * 0.15;
    domeGroup.add(lant);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(r * 0.09, 8, 8), mats.goldMat);
    tip.position.y = h + h * 0.34;
    domeGroup.add(tip);
  }

  if (accent && !glass) {
    registerGlow(ctx, new THREE.Vector3(x, y + h * 0.5, z), mat as THREE.MeshStandardMaterial, 'accent', 0.09, 0.45, 17);
  }
  group.add(domeGroup);
  return domeGroup;
}

/** Cluster of tapered gothic spires sharing one geometry; edges merged into a single draw call. */
function addSpireCluster(
  group: THREE.Group,
  ctx: WaypointBuildContext,
  items: Array<{ x: number; y: number; z: number; r: number; h: number; gold?: boolean }>
) {
  const { mats } = ctx;
  const unit = new THREE.CylinderGeometry(0.14, 1, 1, 6);
  const unitEdges = new THREE.EdgesGeometry(unit, 20);
  const edgePos = unitEdges.getAttribute('position');
  const merged: number[] = [];
  for (const it of items) {
    const mesh = new THREE.Mesh(unit, mats.roofMat);
    mesh.scale.set(it.r, it.h, it.r);
    mesh.position.set(it.x, it.y + it.h / 2, it.z);
    group.add(mesh);
    for (let i = 0; i < edgePos.count; i++) {
      merged.push(
        it.x + edgePos.getX(i) * it.r,
        it.y + it.h / 2 + edgePos.getY(i) * it.h,
        it.z + edgePos.getZ(i) * it.r
      );
    }
    if (it.gold) {
      const tip = new THREE.Mesh(new THREE.SphereGeometry(Math.max(0.06, it.r * 0.5), 8, 8), mats.goldMat);
      tip.position.set(it.x, it.y + it.h + it.r * 0.4, it.z);
      group.add(tip);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(merged, 3));
  group.add(new THREE.LineSegments(geo, mats.subtleEdgeMat));
}

function addPortico(
  group: THREE.Group,
  ctx: WaypointBuildContext,
  x: number,
  z: number,
  rotY: number,
  bays: number,
  bayW: number,
  h: number,
  depth = 0.7
) {
  const { mats } = ctx;
  const pg = new THREE.Group();
  pg.position.set(x, 0, z);
  pg.rotation.y = rotY;
  const totalW = bays * bayW;
  const r = bayW * 0.42;
  const colH = h - r;
  const colGeo = new THREE.BoxGeometry(0.12, colH, 0.12);
  for (let i = 0; i <= bays; i++) {
    const col = new THREE.Mesh(colGeo, mats.fillMat);
    col.position.set(-totalW / 2 + i * bayW, colH / 2, depth / 2);
    pg.add(col);
  }
  const archPts: number[] = [];
  for (let b = 0; b < bays; b++) {
    const cx = -totalW / 2 + (b + 0.5) * bayW;
    for (let i = 0; i < 10; i++) {
      const a0 = (i / 10) * Math.PI;
      const a1 = ((i + 1) / 10) * Math.PI;
      archPts.push(
        cx + r * Math.cos(a0), colH + r * Math.sin(a0), depth / 2 + 0.07,
        cx + r * Math.cos(a1), colH + r * Math.sin(a1), depth / 2 + 0.07
      );
    }
  }
  archPts.push(-totalW / 2, h + 0.02, depth / 2 + 0.07, totalW / 2, h + 0.02, depth / 2 + 0.07);
  const archGeo = new THREE.BufferGeometry();
  archGeo.setAttribute('position', new THREE.Float32BufferAttribute(archPts, 3));
  pg.add(new THREE.LineSegments(archGeo, mats.edgeMat));

  const slabGeo = new THREE.BoxGeometry(totalW + 0.3, 0.18, depth);
  const slab = new THREE.Mesh(slabGeo, mats.roofMat);
  slab.position.y = h + 0.09;
  slab.add(new THREE.LineSegments(new THREE.EdgesGeometry(slabGeo), mats.subtleEdgeMat));
  pg.add(slab);
  group.add(pg);
}

function addPagodaRoof(
  group: THREE.Group,
  ctx: WaypointBuildContext,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  tiers: number
) {
  const { mats } = ctx;
  const pg = new THREE.Group();
  pg.position.set(x, y, z);
  for (let t = 0; t < tiers; t++) {
    const rw = w * 0.62 * (1 - t * 0.22);
    const flareGeo = new THREE.ConeGeometry(rw * 1.14, 0.14, 4);
    flareGeo.rotateY(Math.PI / 4);
    const flare = new THREE.Mesh(flareGeo, mats.roofMat);
    flare.scale.z = d / w;
    flare.position.y = t * 0.52 + 0.07;
    flare.add(new THREE.LineSegments(new THREE.EdgesGeometry(flareGeo), mats.accentEdgeMat));
    pg.add(flare);
    const coneGeo = new THREE.ConeGeometry(rw, 0.44, 4);
    coneGeo.rotateY(Math.PI / 4);
    const cone = new THREE.Mesh(coneGeo, mats.roofMat);
    cone.scale.z = d / w;
    cone.position.y = t * 0.52 + 0.32;
    cone.add(new THREE.LineSegments(new THREE.EdgesGeometry(coneGeo), mats.subtleEdgeMat));
    pg.add(cone);
  }
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), mats.goldMat);
  finial.position.y = tiers * 0.52 + 0.18;
  pg.add(finial);
  group.add(pg);
}

function addTree(group: THREE.Group, ctx: WaypointBuildContext, x: number, z: number, s: number, y = 0) {
  const { mats } = ctx;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * s, 0.07 * s, 0.36 * s, 5), mats.roofMat);
  trunk.position.set(x, y + 0.18 * s, z);
  group.add(trunk);
  const canopy = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3 * s, 0), mats.foliageMat);
  canopy.position.set(x, y + 0.5 * s, z);
  canopy.rotation.y = x * 1.3 + z * 0.7;
  group.add(canopy);
}

function addGlassVault(
  group: THREE.Group,
  ctx: WaypointBuildContext,
  x: number,
  y: number,
  z: number,
  rotY: number,
  len: number,
  r: number
) {
  const { mats } = ctx;
  const vg = new THREE.Group();
  vg.position.set(x, y, z);
  vg.rotation.y = rotY;
  const geo = new THREE.CylinderGeometry(r, r, len, 16, 1, true, 0, Math.PI);
  geo.rotateZ(Math.PI / 2);
  const vault = new THREE.Mesh(geo, mats.glassMat);
  vg.add(vault);
  const ribPts: number[] = [];
  const ribs = Math.max(3, Math.round(len / 0.7));
  for (let i = 0; i <= ribs; i++) {
    const xi = -len / 2 + (len * i) / ribs;
    for (let k = 0; k < 10; k++) {
      const a0 = (k / 10) * Math.PI;
      const a1 = ((k + 1) / 10) * Math.PI;
      ribPts.push(
        xi, r * Math.sin(a0), r * Math.cos(a0),
        xi, r * Math.sin(a1), r * Math.cos(a1)
      );
    }
  }
  ribPts.push(-len / 2, r, 0, len / 2, r, 0);
  const ribGeo = new THREE.BufferGeometry();
  ribGeo.setAttribute('position', new THREE.Float32BufferAttribute(ribPts, 3));
  vg.add(new THREE.LineSegments(ribGeo, mats.edgeMat));
  group.add(vg);
}

function addParabolicArch(
  group: THREE.Group,
  ctx: WaypointBuildContext,
  x: number,
  z: number,
  w: number,
  h: number,
  depth: number,
  rotY: number,
  material?: THREE.MeshStandardMaterial
) {
  const { mats } = ctx;
  const t = Math.max(0.22, w * 0.09);
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0);
  shape.lineTo(-w / 2, h * 0.42);
  shape.quadraticCurveTo(0, h * 1.32, w / 2, h * 0.42);
  shape.lineTo(w / 2, 0);
  shape.lineTo(w / 2 - t, 0);
  shape.lineTo(w / 2 - t, h * 0.4);
  shape.quadraticCurveTo(0, h * 1.12, -(w / 2 - t), h * 0.4);
  shape.lineTo(-(w / 2 - t), 0);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  geo.translate(0, 0, -depth / 2);
  const mesh = new THREE.Mesh(geo, material ?? mats.concreteMat);
  mesh.position.set(x, 0, z);
  mesh.rotation.y = rotY;
  mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 26), mats.edgeMat));
  group.add(mesh);
}

function addHyperboloid(group: THREE.Group, ctx: WaypointBuildContext, x: number, z: number, rb: number, h: number, baseY = 0) {
  const { mats } = ctx;
  const profile: THREE.Vector2[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    profile.push(new THREE.Vector2(rb * Math.sqrt(0.3 + 1.7 * (t - 0.45) * (t - 0.45)), t * h));
  }
  const geo = new THREE.LatheGeometry(profile, 20);
  const mesh = new THREE.Mesh(geo, mats.concreteMat);
  mesh.position.set(x, baseY, z);
  mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), mats.subtleEdgeMat));
  group.add(mesh);
  const ringPts: number[] = [];
  for (const t of [0.15, 0.5, 0.85]) {
    const rr = rb * Math.sqrt(0.3 + 1.7 * (t - 0.45) * (t - 0.45));
    for (let i = 0; i < 24; i++) {
      const a0 = (i / 24) * Math.PI * 2;
      const a1 = ((i + 1) / 24) * Math.PI * 2;
      ringPts.push(
        x + Math.cos(a0) * rr, baseY + t * h, z + Math.sin(a0) * rr,
        x + Math.cos(a1) * rr, baseY + t * h, z + Math.sin(a1) * rr
      );
    }
  }
  const ringGeo = new THREE.BufferGeometry();
  ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(ringPts, 3));
  group.add(new THREE.LineSegments(ringGeo, mats.edgeMat));
}

function addRoseWindow(group: THREE.Group, ctx: WaypointBuildContext, x: number, y: number, z: number, r: number, rotY = 0) {
  const { mats } = ctx;
  const wg = new THREE.Group();
  wg.position.set(x, y, z);
  wg.rotation.y = rotY;
  const torus = new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.09, 6, 24), mats.roofMat);
  wg.add(torus);
  const pts: number[] = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    pts.push(0, 0, 0.01, Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.92, 0.01);
  }
  for (let i = 0; i < 20; i++) {
    const a0 = (i / 20) * Math.PI * 2;
    const a1 = ((i + 1) / 20) * Math.PI * 2;
    pts.push(
      Math.cos(a0) * r * 0.4, Math.sin(a0) * r * 0.4, 0.01,
      Math.cos(a1) * r * 0.4, Math.sin(a1) * r * 0.4, 0.01
    );
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  wg.add(new THREE.LineSegments(geo, mats.accentEdgeMat));
  group.add(wg);
}

function addClockFace(group: THREE.Group, ctx: WaypointBuildContext, x: number, y: number, z: number, r: number, rotY = 0) {
  const { mats } = ctx;
  const cg = new THREE.Group();
  cg.position.set(x, y, z);
  cg.rotation.y = rotY;
  const pts: number[] = [];
  for (let i = 0; i < 20; i++) {
    const a0 = (i / 20) * Math.PI * 2;
    const a1 = ((i + 1) / 20) * Math.PI * 2;
    pts.push(Math.cos(a0) * r, Math.sin(a0) * r, 0, Math.cos(a1) * r, Math.sin(a1) * r, 0);
  }
  pts.push(0, 0, 0.01, 0, r * 0.72, 0.01, 0, 0, 0.01, r * 0.5, 0, 0.01);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  cg.add(new THREE.LineSegments(geo, mats.accentEdgeMat));
  group.add(cg);
}

/** Chandigarh's Open Hand — a stylized extruded hand that turns on its mast. */
function addOpenHand(group: THREE.Group, ctx: WaypointBuildContext, x: number, z: number): THREE.Group {
  const { mats } = ctx;
  const base = new THREE.Group();
  base.position.set(x, 0, z);
  const mound = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.6, 0.5, 20), mats.concreteMat);
  mound.position.y = 0.25;
  mound.add(new THREE.LineSegments(new THREE.EdgesGeometry(mound.geometry, 25), mats.subtleEdgeMat));
  base.add(mound);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 2.1, 8), mats.busFrameMat);
  mast.position.y = 1.55;
  base.add(mast);

  const outline: Array<[number, number]> = [
    [-0.3, 0], [-0.34, 0.62], [-0.62, 0.78], [-0.8, 1.02], [-0.66, 1.12], [-0.44, 0.92],
    [-0.36, 1.02], [-0.34, 1.62], [-0.26, 1.72], [-0.18, 1.62], [-0.16, 1.06], [-0.08, 1.86],
    [0.0, 1.96], [0.08, 1.86], [0.1, 1.06], [0.18, 1.78], [0.26, 1.88], [0.34, 1.78],
    [0.36, 1.0], [0.46, 1.42], [0.54, 1.5], [0.6, 1.4], [0.52, 0.62], [0.3, 0.0],
  ];
  const shape = new THREE.Shape();
  shape.moveTo(outline[0][0], outline[0][1]);
  for (let i = 1; i < outline.length; i++) shape.lineTo(outline[i][0], outline[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
  geo.translate(-0.05, 0, -0.07);
  const handMat = mats.makeGlowMat(ctx.pal.buildingAccent, 0.1, 0.6, 0.35);
  const hand = new THREE.Mesh(geo, handMat);
  hand.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), mats.accentEdgeMat));
  const pivot = new THREE.Group();
  pivot.position.y = 2.6;
  hand.scale.setScalar(1.35);
  pivot.add(hand);
  base.add(pivot);
  registerGlow(ctx, new THREE.Vector3(x, 3.6, z), handMat, 'accent', 0.1, 0.5, 18);
  group.add(base);
  return pivot;
}

function addCrane(group: THREE.Group, ctx: WaypointBuildContext, x: number, z: number, h: number, jib: number): THREE.Group {
  const { mats } = ctx;
  const cg = new THREE.Group();
  cg.position.set(x, 0, z);
  const mast = new THREE.Mesh(new THREE.BoxGeometry(0.16, h, 0.16), mats.goldMat);
  mast.position.y = h / 2;
  mast.add(new THREE.LineSegments(new THREE.EdgesGeometry(mast.geometry), mats.subtleEdgeMat));
  cg.add(mast);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.3), mats.busFrameMat);
  cab.position.y = h + 0.15;
  cg.add(cab);
  const jibMesh = new THREE.Mesh(new THREE.BoxGeometry(jib, 0.12, 0.12), mats.goldMat);
  jibMesh.position.set(jib / 2 - 0.5, h + 0.32, 0);
  cg.add(jibMesh);
  const counter = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 0.12), mats.goldMat);
  counter.position.set(-1.1, h + 0.32, 0);
  cg.add(counter);
  const weight = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.34, 0.3), mats.busFrameMat);
  weight.position.set(-1.6, h + 0.12, 0);
  cg.add(weight);
  const tiePts = [
    new THREE.Vector3(0, h + 0.9, 0), new THREE.Vector3(jib - 0.6, h + 0.34, 0),
    new THREE.Vector3(0, h + 0.9, 0), new THREE.Vector3(-1.65, h + 0.34, 0),
    new THREE.Vector3(0, h + 0.32, 0), new THREE.Vector3(0, h + 0.9, 0),
    new THREE.Vector3(jib * 0.68, h + 0.3, 0), new THREE.Vector3(jib * 0.68, h - 2.0, 0),
  ];
  cg.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tiePts), mats.accentEdgeMat));
  const hook = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.14), mats.busFrameMat);
  hook.position.set(jib * 0.68, h - 2.1, 0);
  cg.add(hook);
  group.add(cg);
  return cg;
}

/* ------------------------------------------------------------------ */
/* Textures & water                                                    */
/* ------------------------------------------------------------------ */

function makeBaseMistTexture(): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const c2d = c.getContext('2d');
  if (c2d) {
    const grad = c2d.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2 - 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
    grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    c2d.fillStyle = grad;
    c2d.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function addWaterRibbon(group: THREE.Group, mats: SharedMaterials, points: THREE.Vector3[], width: number) {
  const curve = new THREE.CatmullRomCurve3(points);
  const samples = curve.getPoints(36);
  const positions: number[] = [];
  const indices: number[] = [];
  const bankPtsL: THREE.Vector3[] = [];
  const bankPtsR: THREE.Vector3[] = [];

  for (let i = 0; i < samples.length; i++) {
    const t = i / (samples.length - 1);
    const p = samples[i];
    const tangent = curve.getTangent(t);
    const n = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const envelope = smoothstep(0, 0.14, t) * smoothstep(1, 0.86, t);
    const w = width * (0.25 + 0.75 * envelope);
    const l = p.clone().addScaledVector(n, w * 0.5);
    const r = p.clone().addScaledVector(n, -w * 0.5);
    positions.push(l.x, 0.04, l.z, r.x, 0.04, r.z);
    bankPtsL.push(new THREE.Vector3(l.x, 0.06, l.z));
    bankPtsR.push(new THREE.Vector3(r.x, 0.06, r.z));
    if (i < samples.length - 1) {
      const idx = i * 2;
      indices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo, mats.waterMat));
  group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(bankPtsL), mats.edgeMat));
  group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(bankPtsR), mats.edgeMat));
}

function makeStarTexture(): THREE.CanvasTexture {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const c2d = c.getContext('2d');
  if (c2d) {
    const grad = c2d.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.9)');
    grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.28)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    c2d.fillStyle = grad;
    c2d.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function makeCloudTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const c2d = c.getContext('2d');
  if (c2d) {
    const puffs: [number, number, number, number, number][] = [
      [128, 66, 86, 36, 0.5],
      [78, 72, 62, 28, 0.42],
      [178, 70, 64, 30, 0.42],
      [108, 48, 56, 26, 0.36],
      [152, 50, 52, 24, 0.34],
      [48, 78, 44, 20, 0.26],
      [208, 78, 42, 18, 0.26],
    ];
    for (const [cx, cy, rx, ry, alpha] of puffs) {
      c2d.save();
      c2d.translate(cx, cy);
      c2d.scale(1, ry / rx);
      const grad = c2d.createRadialGradient(0, 0, 2, 0, 0, rx);
      grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
      grad.addColorStop(0.5, `rgba(255, 255, 255, ${alpha * 0.42})`);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      c2d.fillStyle = grad;
      c2d.beginPath();
      c2d.arc(0, 0, rx, 0, Math.PI * 2);
      c2d.fill();
      c2d.restore();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

interface CloudEntry {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  baseOpacityDark: number;
  baseOpacityLight: number;
  speedX: number;
  speedZ: number;
  baseY: number;
  bobPhase: number;
}

/* ------------------------------------------------------------------ */
/* Hera spacecraft (deep space waypoint — unchanged mission hardware)  */
/* ------------------------------------------------------------------ */

function buildHeraSpacecraft(ctx: WaypointBuildContext): {
  group: THREE.Group;
  craft: THREE.Group;
  cubesats: THREE.Group[];
  didymosCenter: THREE.Vector3;
  didymos: THREE.Mesh;
  dimorphos: THREE.Mesh;
  altimeterLine: THREE.Line;
  waveRings: THREE.Mesh[];
} {
  const { mats, pal } = ctx;
  const g = new THREE.Group();
  const craft = new THREE.Group();
  craft.position.set(0.8, -0.5, 0);
  craft.scale.setScalar(0.96);
  craft.rotation.set(0.2, -0.46, -0.1);

  const busGeo = new THREE.BoxGeometry(3.4, 3.4, 3.6);
  const busGlowMat = mats.goldMat.clone();
  const bus = new THREE.Mesh(busGeo, busGlowMat);
  bus.add(new THREE.LineSegments(new THREE.EdgesGeometry(busGeo), mats.accentEdgeMat));
  craft.add(bus);
  registerGlow(ctx, new THREE.Vector3(0.8, -0.5, 0), busGlowMat, 'gold', 0.14, 0.34, 18);

  for (const sx of [-1.72, 1.72]) {
    for (const sy of [-1.72, 1.72]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 3.74), mats.busFrameMat);
      rail.position.set(sx, sy, 0);
      craft.add(rail);
    }
  }
  const louverGeo = new THREE.BoxGeometry(2.4, 1.9, 0.14);
  const louver = new THREE.Mesh(louverGeo, mats.busFrameMat);
  louver.position.set(0, 0, -1.86);
  louver.add(new THREE.LineSegments(new THREE.EdgesGeometry(louverGeo), mats.edgeMat));
  craft.add(louver);

  const dishPts: THREE.Vector2[] = [];
  for (let i = 0; i <= 14; i++) {
    const r = (i / 14) * 1.48;
    dishPts.push(new THREE.Vector2(r, r * r * 0.24));
  }
  const dishGeo = new THREE.LatheGeometry(dishPts, 32);
  dishGeo.rotateX(Math.PI / 2);
  const dish = new THREE.Mesh(dishGeo, mats.dishMat);
  dish.position.set(0, 0.05, 1.88);
  dish.add(new THREE.LineSegments(new THREE.EdgesGeometry(dishGeo, 28), mats.edgeMat));
  craft.add(dish);

  const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 0.45, 10), mats.busFrameMat);
  horn.rotation.x = Math.PI / 2;
  horn.position.set(0, 0.05, 2.86);
  craft.add(horn);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const pStart = new THREE.Vector3(Math.cos(a) * 1.28, 0.05 + Math.sin(a) * 1.28, 2.26);
    const pEnd = new THREE.Vector3(0, 0.05, 2.85);
    craft.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([pStart, pEnd]), mats.accentEdgeMat));
  }

  const waveRings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const ringGeo = new THREE.RingGeometry(0.45, 0.51, 32);
    const rMat = new THREE.MeshBasicMaterial({
      color: pal.edgePrimary,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    });
    const rm = new THREE.Mesh(ringGeo, rMat);
    rm.position.set(0, 0.05, 3.2 + i * 1.4);
    craft.add(rm);
    waveRings.push(rm);
  }

  const panelGlowMat = mats.solarMat.clone();
  for (const dir of [-1, 1]) {
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.85, 12), mats.busFrameMat);
    hub.rotation.z = Math.PI / 2;
    hub.position.set(dir * 2.05, 0.05, 0);
    craft.add(hub);

    const yokePts = [
      new THREE.Vector3(dir * 2.2, 0.05, 0),
      new THREE.Vector3(dir * 3.1, 0.05, 0.9),
      new THREE.Vector3(dir * 2.2, 0.05, 0),
      new THREE.Vector3(dir * 3.1, 0.05, -0.9),
    ];
    craft.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(yokePts), mats.edgeMat));

    for (let p = 0; p < 3; p++) {
      const pw = 2.65;
      const pd = 2.15;
      const px = dir * (4.42 + p * 2.8);
      const pGeo = new THREE.BoxGeometry(pw, 0.09, pd);
      const panel = new THREE.Mesh(pGeo, panelGlowMat);
      panel.position.set(px, 0.05, 0);
      panel.add(new THREE.LineSegments(new THREE.EdgesGeometry(pGeo), mats.edgeMat));
      craft.add(panel);

      const gridPts: number[] = [];
      for (let gx = -pw / 2 + 0.44; gx < pw / 2; gx += 0.44) {
        gridPts.push(gx, 0.055, -pd / 2, gx, 0.055, pd / 2);
        gridPts.push(gx, -0.055, -pd / 2, gx, -0.055, pd / 2);
      }
      for (let gz = -pd / 2 + 0.54; gz < pd / 2; gz += 0.54) {
        gridPts.push(-pw / 2, 0.055, gz, pw / 2, 0.055, gz);
        gridPts.push(-pw / 2, -0.055, gz, pw / 2, -0.055, gz);
      }
      const gGeo = new THREE.BufferGeometry();
      gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
      const gLines = new THREE.LineSegments(gGeo, mats.solarGridMat);
      gLines.position.set(px, 0.05, 0);
      craft.add(gLines);

      if (p < 2) {
        const hx = px + dir * 1.4;
        for (const hz of [-0.65, 0.65]) {
          const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.22), mats.busFrameMat);
          hinge.position.set(hx, 0.05, hz);
          craft.add(hinge);
        }
      }
    }
  }
  registerGlow(ctx, new THREE.Vector3(0.8, -0.5, 0), panelGlowMat, 'solar', 0.08, 0.34, 20);

  for (const cx of [-0.75, 0.75]) {
    const camTube = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.72, 12), mats.busFrameMat);
    camTube.position.set(cx, 2.02, 0.55);
    camTube.add(new THREE.LineSegments(new THREE.EdgesGeometry(camTube.geometry), mats.accentEdgeMat));
    craft.add(camTube);
  }
  const tiri = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.55, 0.8), mats.busFrameMat);
  tiri.position.set(0, 1.96, -0.55);
  tiri.add(new THREE.LineSegments(new THREE.EdgesGeometry(tiri.geometry), mats.edgeMat));
  craft.add(tiri);

  for (const lx of [-1.25, 1.25]) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 1.15, 6), mats.busFrameMat);
    mast.position.set(lx, 2.15, -1.25);
    craft.add(mast);
    const lgaTip = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), mats.dishMat);
    lgaTip.position.set(lx, 2.75, -1.25);
    craft.add(lgaTip);
  }

  const aftRing = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.28, 20), mats.busFrameMat);
  aftRing.position.set(0, -1.84, 0);
  craft.add(aftRing);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const nozzle = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 8, 1, true), mats.thrusterMat);
    nozzle.position.set(Math.cos(a) * 0.85, -2.08, Math.sin(a) * 0.85);
    nozzle.rotation.x = Math.PI;
    craft.add(nozzle);
  }

  g.add(craft);

  const cubesats: THREE.Group[] = [];
  const satConfigs = [
    { centerX: -10.2, centerY: 7.4, centerZ: -6, radiusX: 4.2, radiusY: 1.2, radiusZ: 1.6, angle: 0.4, speed: 0.22 },
    { centerX: 8.6, centerY: -6.2, centerZ: 2.5, radiusX: 3.6, radiusY: 1.0, radiusZ: 1.5, angle: 2.6, speed: -0.18 },
  ];

  for (let i = 0; i < 2; i++) {
    const cs = new THREE.Group();
    const cBody = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.5, 0.96), mats.goldMat);
    cBody.add(new THREE.LineSegments(new THREE.EdgesGeometry(cBody.geometry), mats.accentEdgeMat));
    cs.add(cBody);
    for (const sDir of [-1, 1]) {
      const miniWing = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.05, 0.58), mats.solarMat);
      miniWing.position.set(sDir * 1.02, 0, 0);
      miniWing.add(new THREE.LineSegments(new THREE.EdgesGeometry(miniWing.geometry), mats.edgeMat));
      cs.add(miniWing);
    }
    if (i === 1) {
      for (const ang of [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2]) {
        const rodPts = [
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(Math.cos(ang) * 1.7, 0.48 * Math.sin(ang * 2), Math.sin(ang) * 1.7),
        ];
        cs.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(rodPts), mats.accentEdgeMat));
      }
    }
    cs.userData = satConfigs[i];
    g.add(cs);
    cubesats.push(cs);
  }

  const didymosCenter = new THREE.Vector3(8.8, 6.2, -10);
  const makeAsteroid = (radius: number, seed: number) => {
    const geo = new THREE.IcosahedronGeometry(radius, 2);
    const pos = geo.attributes.position;
    const rand = mulberry32(seed);
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const n =
        1 +
        0.13 * Math.sin(v.x * 1.9 + seed) * Math.cos(v.y * 1.7) +
        0.09 * Math.sin(v.z * 2.4) +
        (rand() - 0.5) * 0.04;
      v.multiplyScalar(n);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mats.asteroidMat);
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 18), mats.subtleEdgeMat));
    return mesh;
  };

  const didymos = makeAsteroid(2.75, 77);
  didymos.position.copy(didymosCenter);
  g.add(didymos);

  const dimorphos = makeAsteroid(1.05, 99);
  dimorphos.position.set(didymosCenter.x - 5.8, didymosCenter.y + 0.5, didymosCenter.z + 1.0);
  g.add(dimorphos);

  const orbitPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 56; i++) {
    const a = (i / 56) * Math.PI * 2;
    orbitPts.push(
      new THREE.Vector3(
        didymosCenter.x + Math.cos(a) * 5.8,
        didymosCenter.y + Math.sin(a) * 1.35,
        didymosCenter.z + Math.sin(a) * 5.8
      )
    );
  }
  const orbitLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(orbitPts), mats.telemetryDashMat);
  orbitLine.computeLineDistances();
  g.add(orbitLine);

  const altimeterLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0.8, 1.3, -0.5),
      dimorphos.position.clone(),
    ]),
    mats.telemetryDashMat
  );
  altimeterLine.computeLineDistances();
  g.add(altimeterLine);

  return { group: g, craft, cubesats, didymosCenter, didymos, dimorphos, altimeterLine, waveRings };
}

/* ------------------------------------------------------------------ */
/* Detailed city builders — each on a dissolving platform              */
/* ------------------------------------------------------------------ */

const CITY_RADIUS: Record<CityId, number> = {
  hera: 12,
  trento: 11.2,
  milan: 11.6,
  bologna: 11.2,
  barcelona: 11.8,
  bangalore: 11.4,
  chiayi: 11.2,
  'bologna-edu': 11.2,
  chandigarh: 11.6,
};

function buildCityGroup(
  cityId: CityId,
  index: number,
  ctx: WaypointBuildContext,
  mistMat: THREE.MeshBasicMaterial
): THREE.Group {
  const { mats, pal, fx } = ctx;
  const g = new THREE.Group();
  const rand = mulberry32(101 + index * 97);
  const radius = ctx.radius;

  const mistGeo = new THREE.PlaneGeometry(radius * 2.15, radius * 2.15);
  mistGeo.rotateX(-Math.PI / 2);
  const mist = new THREE.Mesh(mistGeo, mistMat);
  mist.position.y = 0.02;
  g.add(mist);

  addCityPlatform(g, ctx, radius, 500 + index * 31);

  const blocked = (x: number, z: number, zones: Array<[number, number, number]>) =>
    zones.some(([zx, zz, zr]) => Math.hypot(x - zx, z - zz) < zr);

  if (cityId === 'trento') {
    addDissolvingStreetGrid(g, ctx, radius, 3.2, { seed: 201 });
    addWaterRibbon(g, mats, [
      new THREE.Vector3(-10.6, 0, -9.6),
      new THREE.Vector3(-8.4, 0, -3.0),
      new THREE.Vector3(-7.3, 0, 3.2),
      new THREE.Vector3(-6.0, 0, 10.6),
    ], 1.7);

    // Piazza Duomo + Neptune fountain
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.82, 0.26, 16), mats.roofMat);
    basin.position.set(0.2, 0.13, 5.2);
    basin.add(new THREE.LineSegments(new THREE.EdgesGeometry(basin.geometry, 20), mats.edgeMat));
    g.add(basin);
    addCylinderLandmark(g, ctx, 0.05, 0.12, 0.9, 8, 0.2, 0.26, 5.2, true);

    // Duomo di San Vigilio: nave, transept, apse, rose window
    addPitchedBlock(g, ctx, 2.6, 2.5, 4.2, 2.2, 2.4, 0.1, true, mats.terracottaMat);
    addPitchedBlock(g, ctx, 3.7, 2.2, 1.4, 2.2, 2.2, 0.1, false, mats.terracottaMat);
    const apse = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 2.0, 12, 1, false, 0, Math.PI), mats.fillMat);
    apse.position.set(2.45, 1.0, 0.42);
    apse.rotation.y = Math.PI * 0.55;
    apse.add(new THREE.LineSegments(new THREE.EdgesGeometry(apse.geometry, 20), mats.subtleEdgeMat));
    g.add(apse);
    addRoseWindow(g, ctx, 2.0, 1.75, 4.62, 0.5, 0.1);

    // Campanile + Torre Civica with crenellations and clocks
    addDetailedTower(g, ctx, { w: 1.15, h: 5.6, d: 1.15, x: 4.0, z: 3.8, rotY: 0.1, accent: true, crenel: true });
    addClockFace(g, ctx, 4.0, 4.6, 4.42, 0.3, 0.1);
    addDetailedTower(g, ctx, { w: 1.0, h: 4.4, d: 1.0, x: -0.8, z: 1.0, accent: true, crenel: true });
    addClockFace(g, ctx, -0.8, 3.5, 1.54, 0.26);

    // Santa Maria Maggiore dome
    addCylinderLandmark(g, ctx, 1.05, 1.15, 1.6, 14, -2.1, 0, 3.6, false);
    addDome(g, ctx, -2.1, 1.6, 3.6, 1.12, 0.95, { ribs: 8, accent: true });

    // Castello del Buonconsiglio on its terraced hill
    const hill = new THREE.Mesh(new THREE.ConeGeometry(3.0, 1.15, 18), mats.fillMat);
    hill.position.set(6.6, 0.575, -5.8);
    hill.add(new THREE.LineSegments(new THREE.EdgesGeometry(hill.geometry, 24), mats.subtleEdgeMat));
    g.add(hill);
    const wallGeo = new THREE.BoxGeometry(3.4, 1.3, 0.4);
    for (const [wx, wz, wr] of [[6.6, -4.4, 0], [5.2, -5.8, Math.PI / 2], [8.0, -5.8, Math.PI / 2]] as const) {
      const wall = new THREE.Mesh(wallGeo, mats.fillMat);
      wall.position.set(wx, 1.15 + 0.65, wz);
      wall.rotation.y = wr;
      wall.add(new THREE.LineSegments(new THREE.EdgesGeometry(wallGeo), mats.edgeMat));
      g.add(wall);
    }
    const keep = new THREE.Group();
    keep.position.y = 1.15;
    g.add(keep);
    addDetailedTower(keep, ctx, { w: 1.2, h: 4.4, d: 1.2, x: 6.6, z: -6.4, accent: true, crenel: true });
    addPortico(keep, ctx, 6.4, -4.9, 0, 4, 0.7, 1.1, 0.5);

    // MUSE — Renzo Piano's stepped terraces
    for (let s = 0; s < 3; s++) {
      const sh = 2.4 - s * 0.6;
      const sg = new THREE.BoxGeometry(2.1, sh, 1.7);
      const sm = new THREE.Mesh(sg, s === 0 ? mats.accentFillMat : mats.fillMat);
      sm.position.set(-5.4 + s * 1.5, sh / 2, 6.2 - s * 0.35);
      sm.rotation.y = -0.18;
      sm.add(new THREE.LineSegments(new THREE.EdgesGeometry(sg), s === 0 ? mats.accentEdgeMat : mats.edgeMat));
      g.add(sm);
    }
    addPortico(g, ctx, 0, -0.5, 0, 6, 0.85, 1.25, 0.6);

    const keepOut: Array<[number, number, number]> = [
      [2.2, 2.4, 3.2], [4.0, 3.8, 1.4], [-0.8, 1.0, 1.3], [-2.1, 3.6, 1.7],
      [6.6, -5.8, 3.6], [-4.6, 6.0, 2.8], [0.2, 5.2, 1.2], [0, -0.5, 3.0],
    ];
    for (let i = 0; i < 24; i++) {
      const x = (rand() - 0.5) * 17.5;
      const z = (rand() - 0.5) * 15.5;
      if (Math.hypot(x, z) > 9.2 || x < -6.2 || blocked(x, z, keepOut)) continue;
      addPitchedBlock(g, ctx, 1.2 + rand() * 1.3, 1.2 + rand() * 2.1, 1.1 + rand() * 1.2, x, z, rand() * 0.6, false, mats.terracottaMat);
    }
    addRidgeLines(g, ctx, radius, -Math.PI / 2, 1.7, 3, 301);

  } else if (cityId === 'milan') {
    addDissolvingStreetGrid(g, ctx, radius, 3.2, { diagonal: true, radial: 6, seed: 202 });

    // Duomo di Milano — marble nave, forest of spires, Madonnina
    addDetailedTower(g, ctx, { w: 3.2, h: 2.5, d: 4.8, x: -1.6, z: 0.6, accent: true, matOverride: mats.concreteMat, windowBands: true });
    addPitchedBlock(g, ctx, 4.4, 2.1, 1.5, -1.6, 0.4, 0, false, mats.concreteMat);
    const spires: Array<{ x: number; y: number; z: number; r: number; h: number; gold?: boolean }> = [];
    for (let i = 0; i < 7; i++) {
      const zz = -1.6 + i * 0.72;
      spires.push({ x: -3.1, y: 2.5, z: zz, r: 0.11, h: 0.9 + (i % 3) * 0.25 });
      spires.push({ x: -0.1, y: 2.5, z: zz, r: 0.11, h: 0.9 + ((i + 1) % 3) * 0.25 });
    }
    for (let i = 0; i < 6; i++) {
      spires.push({ x: -2.4 + i * 0.32, y: 2.5, z: -1.7 + i * 0.62, r: 0.09, h: 0.75 });
      spires.push({ x: -0.8 - i * 0.32, y: 2.5, z: -1.7 + i * 0.62, r: 0.09, h: 0.75 });
    }
    spires.push({ x: -1.6, y: 2.5, z: 0.5, r: 0.2, h: 2.5, gold: true });
    spires.push({ x: -2.9, y: 2.1, z: 2.9, r: 0.13, h: 1.3 });
    spires.push({ x: -0.3, y: 2.1, z: 2.9, r: 0.13, h: 1.3 });
    addSpireCluster(g, ctx, spires);
    addRoseWindow(g, ctx, -1.6, 1.6, 3.05, 0.42);
    addRoseWindow(g, ctx, -2.6, 1.2, 3.05, 0.24);
    addRoseWindow(g, ctx, -0.6, 1.2, 3.05, 0.24);

    // Galleria Vittorio Emanuele II — glass cross vault + central dome
    for (const [gx, gz, gr, gl] of [[2.8, 0.4, 0, 4.4], [2.8, 0.4, Math.PI / 2, 4.4]] as const) {
      const wallGeo = new THREE.BoxGeometry(gl, 1.5, 1.7);
      const wall = new THREE.Mesh(wallGeo, mats.fillMat);
      wall.position.set(gx, 0.75, gz);
      wall.rotation.y = gr;
      wall.add(new THREE.LineSegments(new THREE.EdgesGeometry(wallGeo), mats.edgeMat));
      g.add(wall);
      addGlassVault(g, ctx, gx, 1.5, gz, gr, gl, 0.85);
    }
    addDome(g, ctx, 2.8, 2.3, 0.4, 1.0, 0.85, { ribs: 8, glass: true, lantern: true });
    addParabolicArch(g, ctx, 2.8, 2.75, 1.7, 1.9, 0.3, 0, mats.fillMat);

    // Porta Nuova skyline: UniCredit + Allianz + Bosco Verticale
    addDetailedTower(g, ctx, { w: 2.3, h: 10.2, d: 2.1, x: -4.8, z: -4.6, rotY: 0.25, accent: true, tiers: 3, podium: true, spire: 3.4 });
    addDetailedTower(g, ctx, { w: 1.9, h: 8.2, d: 1.45, x: 5.0, z: -3.6, rotY: -0.2, rotZ: -0.05, accent: true, tiers: 3, podium: true });
    const beaconMat = mats.makeGlowMat(pal.beacon, 0.5, 0.2, 0.3);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), beaconMat);
    beacon.position.set(-4.8, 13.7, -4.6);
    g.add(beacon);
    registerGlow(ctx, new THREE.Vector3(-4.8, 13.7, -4.6), beaconMat, 'beacon', 0.5, 0, 10);
    ctx.updaters.push((t, _dt, paused) => {
      beaconMat.emissiveIntensity = 0.35 + (paused ? 0.3 : (0.5 + 0.5 * Math.sin(t * 2.4)) * 0.95);
    });

    for (const [bx, bz, bh] of [[5.8, 3.8, 6.4], [7.2, 2.2, 5.0]] as const) {
      addDetailedTower(g, ctx, { w: 1.7, h: bh, d: 1.7, x: bx, z: bz, rotY: -0.3, tiers: 2 });
      for (let b = 1; b < Math.floor(bh / 0.8); b++) {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.07, 2.05), mats.roofMat);
        slab.position.set(bx, b * 0.8, bz);
        slab.rotation.y = -0.3;
        g.add(slab);
        if (b % 2 === 0) {
          addTree(g, ctx, bx + 0.95, bz + 0.4, 0.55, b * 0.8);
          addTree(g, ctx, bx - 0.9, bz - 0.5, 0.5, b * 0.8);
        }
      }
    }

    // Castello Sforzesco — brick fortress, corner towers, Filarete clock tower
    addDetailedTower(g, ctx, { w: 3.2, h: 2.0, d: 3.2, x: -6.4, z: 4.8, matOverride: mats.brickMat, crenel: true, windowBands: false });
    for (const [cx, cz] of [[-7.9, 3.3], [-4.9, 3.3], [-7.9, 6.3], [-4.9, 6.3]] as const) {
      addCylinderLandmark(g, ctx, 0.5, 0.55, 2.6, 10, cx, 0, cz, false);
    }
    addDetailedTower(g, ctx, { w: 1.1, h: 4.4, d: 1.1, x: -6.4, z: 3.3, accent: true, matOverride: mats.brickMat, crenel: true });
    addClockFace(g, ctx, -6.4, 3.4, 3.88, 0.28);

    addWaterRibbon(g, mats, [
      new THREE.Vector3(-9.8, 0, 8.8),
      new THREE.Vector3(-3.0, 0, 8.4),
      new THREE.Vector3(4.0, 0, 8.9),
      new THREE.Vector3(9.8, 0, 8.5),
    ], 1.1);

    const keepOut: Array<[number, number, number]> = [
      [-1.6, 0.6, 3.4], [2.8, 0.4, 3.0], [-4.8, -4.6, 2.4], [5.0, -3.6, 2.2],
      [6.5, 3.0, 2.6], [-6.4, 4.8, 2.8],
    ];
    for (let i = 0; i < 20; i++) {
      const x = (rand() - 0.5) * 18.5;
      const z = (rand() - 0.5) * 16.5;
      const rr = Math.hypot(x, z);
      if (rr < 4.6 || rr > 9.8 || z > 7.4 || blocked(x, z, keepOut)) continue;
      addDetailedTower(g, ctx, {
        w: 1.1 + rand() * 1.4, h: 1.6 + rand() * 4.2, d: 1.1 + rand() * 1.4,
        x, z, rotY: rand() * 0.3, tiers: rand() > 0.6 ? 2 : 1,
      });
    }

  } else if (cityId === 'bologna' || cityId === 'bologna-edu') {
    addDissolvingStreetGrid(g, ctx, radius, 3.6, { diagonal: true, seed: 203 + index });

    // Due Torri — Asinelli & Garisenda, leaning as built
    addDetailedTower(g, ctx, { w: 1.35, h: 11.4, d: 1.35, x: -0.9, z: 0.4, rotY: 0.1, rotZ: 0.015, accent: true, podium: true, tiers: 2, crenel: true, matOverride: mats.brickMat });
    addDetailedTower(g, ctx, { w: 1.08, h: 5.8, d: 1.08, x: 1.3, z: 0.9, rotY: 0.1, rotZ: -0.095, accent: true, matOverride: mats.brickMat, crenel: true });

    if (cityId === 'bologna-edu') {
      // Archiginnasio courtyard — four wings + inner porticoes + heraldic wall
      addDetailedTower(g, ctx, { w: 6.2, h: 2.3, d: 1.4, x: 0, z: -5.4, accent: true, windowBands: true });
      addDetailedTower(g, ctx, { w: 6.2, h: 2.3, d: 1.4, x: 0, z: -1.8, accent: false, windowBands: true });
      addDetailedTower(g, ctx, { w: 1.4, h: 2.3, d: 3.6, x: -2.4, z: -3.6, accent: false, windowBands: true });
      addDetailedTower(g, ctx, { w: 1.4, h: 2.3, d: 3.6, x: 2.4, z: -3.6, accent: false, windowBands: true });
      addPortico(g, ctx, 0, -4.62, Math.PI, 6, 0.8, 1.3, 0.4);
      addPortico(g, ctx, 0, -2.58, 0, 6, 0.8, 1.3, 0.4);
      const crestPts: number[] = [];
      for (let cr = 0; cr < 3; cr++) {
        for (let cc = 0; cc < 8; cc++) {
          const cx = -1.6 + cc * 0.46;
          const cy = 0.9 + cr * 0.42;
          crestPts.push(cx, cy, -4.66, cx + 0.3, cy, -4.66, cx + 0.3, cy, -4.66, cx + 0.3, cy + 0.28, -4.66,
            cx + 0.3, cy + 0.28, -4.66, cx, cy + 0.28, -4.66, cx, cy + 0.28, -4.66, cx, cy, -4.66);
        }
      }
      const crestGeo = new THREE.BufferGeometry();
      crestGeo.setAttribute('position', new THREE.Float32BufferAttribute(crestPts, 3));
      g.add(new THREE.LineSegments(crestGeo, mats.subtleEdgeMat));

      // Palazzo Poggi + its tower
      addDetailedTower(g, ctx, { w: 3.6, h: 2.6, d: 1.8, x: 5.2, z: -3.4, accent: true, podium: true });
      addDetailedTower(g, ctx, { w: 0.8, h: 3.8, d: 0.8, x: 6.4, z: -4.2, accent: true, crenel: true });

      // Specola observatory — rotating dome
      addCylinderLandmark(g, ctx, 0.8, 0.9, 4.0, 12, -5.2, 0, -3.6, true);
      const obsDome = addDome(g, ctx, -5.2, 4.0, -3.6, 0.86, 0.7, { ribs: 6, accent: true, lantern: false });
      const slit = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0.05, 0.87),
          new THREE.Vector3(0, 0.68, 0.12),
        ]),
        mats.accentEdgeMat
      );
      obsDome.add(slit);
      ctx.updaters.push((t, _dt, paused) => {
        obsDome.rotation.y = paused ? 0.6 : t * 0.15;
      });

      // Anatomical theatre (octagonal)
      addCylinderLandmark(g, ctx, 0.85, 1.9, 2.5, 8, -4.8, 0, 3.4, true);
      addCylinderLandmark(g, ctx, 0.16, 0.9, 1.35, 8, -4.8, 2.5, 3.4, true);

      // Via Zamboni portico + modern engineering campus with solar roofs
      addPortico(g, ctx, 1.0, 0.9, 0, 8, 0.85, 1.3, 0.6);
      for (const ex of [5.0, 6.9]) {
        addDetailedTower(g, ctx, { w: 1.7, h: 2.0, d: 1.6, x: ex, z: 3.9, matOverride: mats.glassMat, windowBands: true });
        const solarPts: number[] = [];
        for (let sl = 0; sl < 4; sl++) {
          solarPts.push(ex - 0.8, 2.06, 3.2 + sl * 0.4, ex + 0.8, 2.06, 3.2 + sl * 0.4);
        }
        const solarGeo = new THREE.BufferGeometry();
        solarGeo.setAttribute('position', new THREE.Float32BufferAttribute(solarPts, 3));
        g.add(new THREE.LineSegments(solarGeo, mats.accentEdgeMat));
      }

      // Botanical garden
      for (let i = 0; i < 8; i++) {
        addTree(g, ctx, -7.4 + rand() * 2.4, 5.0 + rand() * 2.4, 0.8 + rand() * 0.6);
      }
      addGlassVault(g, ctx, -6.4, 0.55, 6.4, 0.4, 1.8, 0.5);

      // Due Torri echo at the dissolving edge
      const echo = new THREE.Group();
      echo.scale.setScalar(0.55);
      echo.position.set(4.4, 0, 12.6);
      g.add(echo);
      addDetailedTower(echo, ctx, { w: 1.3, h: 10.5, d: 1.3, x: 0, z: 0, rotZ: 0.015, matOverride: mats.brickMat, crenel: true, windowBands: false });

      const keepOut: Array<[number, number, number]> = [
        [0, -3.6, 4.2], [5.8, -3.6, 2.6], [-5.2, -3.6, 1.8], [-4.8, 3.4, 2.4],
        [1.0, 0.9, 3.6], [5.9, 3.9, 2.4], [-6.6, 5.8, 2.4], [2.4, 7.0, 1.6],
      ];
      for (let r = -2; r <= 2; r++) {
        for (let c = -2; c <= 2; c++) {
          const x = c * 3.8 + (rand() - 0.5) * 0.6;
          const z = r * 3.6 + (rand() - 0.5) * 0.6;
          if (Math.hypot(x, z) > 9.4 || Math.hypot(x, z) < 2.2 || blocked(x, z, keepOut)) continue;
          addPitchedBlock(g, ctx, 2.0 + rand() * 0.9, 1.4 + rand() * 2.0, 1.8 + rand() * 0.9, x, z, rand() * 0.12, false, mats.terracottaMat);
        }
      }
    } else {
      // Basilica di San Petronio — brick giant with unfinished marble facade band
      addDetailedTower(g, ctx, { w: 4.0, h: 3.2, d: 6.0, x: -4.2, z: 3.2, rotY: 0.06, matOverride: mats.brickMat, windowBands: true });
      const facadeBand = new THREE.Mesh(new THREE.BoxGeometry(4.06, 1.35, 0.14), mats.concreteMat);
      facadeBand.position.set(-4.2, 0.68, 6.24);
      facadeBand.rotation.y = 0.06;
      g.add(facadeBand);
      addPitchedBlock(g, ctx, 4.1, 0.9, 6.1, -4.2, 3.2, 0.06, false, mats.terracottaMat);
      addRoseWindow(g, ctx, -4.2, 2.4, 6.3, 0.55, 0.06);
      addParabolicArch(g, ctx, -4.2, 6.32, 1.1, 1.5, 0.18, 0.06, mats.concreteMat);
      for (const side of [-1, 1]) {
        const aisle = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.9, 5.4), mats.brickMat);
        aisle.position.set(-4.2 + side * 2.5, 0.95, 3.2);
        aisle.rotation.y = 0.06;
        aisle.add(new THREE.LineSegments(new THREE.EdgesGeometry(aisle.geometry), mats.subtleEdgeMat));
        g.add(aisle);
      }

      // Piazza Maggiore + Palazzo d'Accursio clock tower + Neptune fountain
      const piazza = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.06, 3.6), mats.roofMat);
      piazza.position.set(-0.6, 0.03, 4.6);
      g.add(piazza);
      addDetailedTower(g, ctx, { w: 3.4, h: 2.6, d: 1.8, x: -4.6, z: -1.8, accent: true, podium: true });
      addDetailedTower(g, ctx, { w: 0.9, h: 4.2, d: 0.9, x: -4.6, z: -1.8, accent: true, crenel: true });
      addClockFace(g, ctx, -4.6, 3.3, -1.32, 0.26);
      const neptune = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.22, 14), mats.roofMat);
      neptune.position.set(-0.6, 0.14, 4.6);
      g.add(neptune);
      addCylinderLandmark(g, ctx, 0.05, 0.1, 0.85, 8, -0.6, 0.25, 4.6, true);

      // Signature porticoes
      addPortico(g, ctx, 0, 6.6, 0, 10, 0.9, 1.35, 0.7);
      addPortico(g, ctx, 6.4, 0, Math.PI / 2, 8, 0.9, 1.35, 0.7);

      // Finestrella canal window
      addWaterRibbon(g, mats, [
        new THREE.Vector3(-8.6, 0, -3.2),
        new THREE.Vector3(-7.4, 0, -4.8),
        new THREE.Vector3(-5.8, 0, -6.8),
      ], 0.7);
      addParabolicArch(g, ctx, -7.4, -4.4, 1.0, 1.4, 0.16, 0.7, mats.brickMat);

      // Santo Stefano cluster
      addPitchedBlock(g, ctx, 1.8, 1.8, 2.4, 5.2, 5.4, 0.2, false, mats.terracottaMat);
      addPitchedBlock(g, ctx, 1.4, 1.5, 1.8, 6.6, 4.6, -0.15, false, mats.terracottaMat);
      addCylinderLandmark(g, ctx, 0.5, 0.55, 2.8, 8, 5.9, 0, 6.6, false);

      // San Luca: hill sanctuary reached by the world's longest portico (dissolving line)
      const mound = new THREE.Mesh(new THREE.ConeGeometry(1.7, 0.85, 14), mats.fillMat);
      mound.position.set(4.4, 0.425, 8.8);
      mound.add(new THREE.LineSegments(new THREE.EdgesGeometry(mound.geometry, 24), mats.subtleEdgeMat));
      g.add(mound);
      const sanc = new THREE.Group();
      sanc.position.y = 0.85;
      g.add(sanc);
      addPitchedBlock(sanc, ctx, 1.3, 0.9, 1.6, 4.4, 8.8, 0.3, true, mats.terracottaMat);
      addDome(sanc, ctx, 4.4, 1.35, 8.8, 0.5, 0.45, { ribs: 6, accent: true });
      const porticoPath: THREE.Vector3[] = [];
      for (let i = 0; i <= 22; i++) {
        const t = i / 22;
        porticoPath.push(new THREE.Vector3(
          2.2 + t * 2.2 + Math.sin(t * 9) * 0.22,
          0.12 + t * t * 0.85,
          5.6 + t * 3.0
        ));
      }
      const pathSegs: Array<[THREE.Vector3, THREE.Vector3]> = [];
      stripToSegments(porticoPath, pathSegs);
      g.add(new THREE.LineSegments(buildDissolveSegments(pathSegs, mulberry32(777), 0.32, 0.18), fx!.avenue));

      const keepOut: Array<[number, number, number]> = [
        [-4.2, 3.2, 4.0], [-0.6, 4.6, 2.6], [-4.6, -1.8, 2.6], [0.2, 0.6, 2.2],
        [6.4, 0, 1.6], [0, 6.6, 1.6], [5.8, 5.4, 2.2], [4.4, 8.8, 2.2], [-7.4, -4.6, 1.8],
      ];
      for (let r = -2; r <= 2; r++) {
        for (let c = -2; c <= 2; c++) {
          const x = c * 3.8 + (rand() - 0.5) * 0.6;
          const z = r * 3.6 + (rand() - 0.5) * 0.6;
          if (Math.hypot(x, z) > 9.4 || blocked(x, z, keepOut)) continue;
          addPitchedBlock(g, ctx, 2.0 + rand() * 0.9, 1.4 + rand() * 2.1, 1.8 + rand() * 0.9, x, z, rand() * 0.12, false, mats.terracottaMat);
        }
      }
      addRidgeLines(g, ctx, radius, Math.PI / 2, 1.5, 2, 303);
    }

  } else if (cityId === 'barcelona') {
    addDissolvingStreetGrid(g, ctx, radius, 3.6, { diagonal: true, seed: 204 });

    // Mediterranean: dissolving sea disc + shore + wave arcs
    const seaGeo = new THREE.CircleGeometry(5.4, 64);
    seaGeo.rotateX(-Math.PI / 2);
    seaGeo.translate(0, 0, 11.6);
    const seaMat = makeDiscMaterial(pal.waterBase, pal.edgePrimary, 0.8, 6.6, 'sea', 0.12, new THREE.Vector2(0, 7.0));
    g.add(new THREE.Mesh(seaGeo, seaMat));
    ctx.shaderFades.push({ mat: seaMat, base: 0.8 });
    const waveSegs: Array<[THREE.Vector3, THREE.Vector3]> = [];
    for (const [wz, wx] of [[7.0, 8.2], [8.4, 8.8], [9.9, 9.2]] as const) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 24; i++) {
        const x = -wx + (2 * wx * i) / 24;
        pts.push(new THREE.Vector3(x, 0.07, wz + Math.sin(i * 0.9) * 0.18));
      }
      stripToSegments(pts, waveSegs);
    }
    const shorePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 30; i++) shorePts.push(new THREE.Vector3(-9.4 + (18.8 * i) / 30, 0.06, 6.45));
    stripToSegments(shorePts, waveSegs);
    g.add(new THREE.LineSegments(buildDissolveSegments(waveSegs, mulberry32(888), 0.5, 0.16), fx!.avenue));

    // W Hotel sail on the shore
    const sailShape = new THREE.Shape();
    sailShape.moveTo(0, 0);
    sailShape.quadraticCurveTo(0.2, 1.8, 1.5, 3.2);
    sailShape.lineTo(1.7, 3.2);
    sailShape.quadraticCurveTo(1.9, 1.2, 1.9, 0);
    sailShape.closePath();
    const sailGeo = new THREE.ExtrudeGeometry(sailShape, { depth: 0.5, bevelEnabled: false });
    const sail = new THREE.Mesh(sailGeo, mats.glassMat);
    sail.position.set(5.6, 0, 7.4);
    sail.rotation.y = -0.5;
    sail.add(new THREE.LineSegments(new THREE.EdgesGeometry(sailGeo, 26), mats.edgeMat));
    g.add(sail);
    for (let i = 0; i < 5; i++) {
      const mx = -6.8 + i * 0.55;
      const mastPts = [new THREE.Vector3(mx, 0.1, 7.6), new THREE.Vector3(mx, 1.2 + (i % 2) * 0.3, 7.6)];
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(mastPts), mats.accentEdgeMat));
      const hull = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.16), mats.fillMat);
      hull.position.set(mx, 0.08, 7.6);
      g.add(hull);
    }

    // Eixample chamfered blocks with courtyards + roof furniture
    const blockCoords = [
      [-6.8, -6.4], [-6.8, -0.6], [6.8, -6.4], [6.8, -0.6], [6.8, 4.2], [0, -7.2], [0, 4.2],
    ];
    for (const [bx, bz] of blockCoords) {
      const h = 1.6 + rand() * 1.3;
      const outer = new THREE.CylinderGeometry(2.1, 2.1, h, 8);
      const mesh = new THREE.Mesh(outer, mats.fillMat);
      mesh.position.set(bx, h / 2, bz);
      mesh.rotation.y = Math.PI / 8;
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(outer, 14), mats.edgeMat));
      g.add(mesh);
      const court = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, h + 0.08, 8), mats.roofMat);
      court.position.set(bx, (h + 0.08) / 2, bz);
      court.rotation.y = Math.PI / 8;
      g.add(court);
      const tank = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.34), mats.roofMat);
      tank.position.set(bx + 1.1, h + 0.13, bz - 0.7);
      g.add(tank);
      addTree(g, ctx, bx, bz, 0.7, h + 0.08);
    }

    // Sagrada Família — 12 tapering spires + unfinished central tower + working crane
    addDetailedTower(g, ctx, { w: 3.0, h: 2.6, d: 4.2, x: -2.2, z: -2.4, rotY: 0.12, accent: true, matOverride: mats.concreteMat, podium: true });
    const sagSpires: Array<{ x: number; y: number; z: number; r: number; h: number; gold?: boolean }> = [];
    const sagLayout: Array<[number, number, number]> = [
      [-3.5, -4.2, 6.4], [-2.7, -4.3, 7.0], [-1.9, -4.3, 6.8], [-1.1, -4.2, 6.2],
      [-3.6, -0.7, 5.8], [-2.8, -0.6, 6.3], [-1.6, -0.6, 6.1], [-0.9, -0.7, 5.6],
      [-3.7, -2.5, 5.2], [-0.7, -2.5, 5.4], [-3.3, -3.3, 7.4], [-1.3, -3.3, 7.6],
    ];
    for (const [sx, sz, sh] of sagLayout) sagSpires.push({ x: sx, y: 2.6, z: sz, r: 0.26, h: sh, gold: true });
    addSpireCluster(g, ctx, sagSpires);
    addCylinderLandmark(g, ctx, 0.42, 0.62, 8.4, 10, -2.2, 2.6, -2.4, true);
    const crane = addCrane(g, ctx, -4.1, -3.6, 12.2, 4.6);
    ctx.updaters.push((t, _dt, paused) => {
      crane.rotation.y = paused ? 0.4 : 0.4 + Math.sin(t * 0.07) * 0.35;
    });
    addRoseWindow(g, ctx, -2.2, 1.9, -0.22, 0.5, 0.12);

    // Torre Glòries — bullet lathe with luminous band rings
    const glProfile: THREE.Vector2[] = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const rr = 1.05 * Math.sin(Math.PI * (0.12 + t * 0.82)) * (1 - t * 0.12);
      glProfile.push(new THREE.Vector3(Math.max(0.02, rr), t * 6.6) as unknown as THREE.Vector2);
    }
    const glGeo = new THREE.LatheGeometry(glProfile.map((p) => new THREE.Vector2(p.x, p.y)), 20);
    const glMat = mats.makeGlowMat(pal.buildingAccent, 0.1, 0.6, 0.3);
    const glorias = new THREE.Mesh(glGeo, glMat);
    glorias.position.set(3.4, 0, -8.0);
    g.add(glorias);
    registerGlow(ctx, new THREE.Vector3(3.4, 3.3, -8.0), glMat, 'accent', 0.1, 0.5, 18);
    const bandPts: number[] = [];
    for (let b = 1; b < 12; b++) {
      const t = b / 12;
      const rr = 1.05 * Math.sin(Math.PI * (0.12 + t * 0.82)) * (1 - t * 0.12) + 0.02;
      for (let i = 0; i < 20; i++) {
        const a0 = (i / 20) * Math.PI * 2;
        const a1 = ((i + 1) / 20) * Math.PI * 2;
        bandPts.push(3.4 + Math.cos(a0) * rr, t * 6.6, -8.0 + Math.sin(a0) * rr,
          3.4 + Math.cos(a1) * rr, t * 6.6, -8.0 + Math.sin(a1) * rr);
      }
    }
    const bandGeo = new THREE.BufferGeometry();
    bandGeo.setAttribute('position', new THREE.Float32BufferAttribute(bandPts, 3));
    g.add(new THREE.LineSegments(bandGeo, mats.accentEdgeMat));

    // Casa Milà — undulating stone facade; Casa Batlló — masked balconies + scaled roof
    for (let s = 0; s < 3; s++) {
      const mg = new THREE.BoxGeometry(2.2, 0.85, 1.8);
      const mm = new THREE.Mesh(mg, mats.fillMat);
      mm.position.set(3.6 + Math.sin(s * 1.8) * 0.1, 0.45 + s * 0.85, 1.8);
      mm.rotation.y = Math.sin(s * 2.2) * 0.05;
      mm.add(new THREE.LineSegments(new THREE.EdgesGeometry(mg), mats.edgeMat));
      g.add(mm);
    }
    const wavePts: number[] = [];
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 16; i++) {
        const x0 = 2.55 + (2.1 * i) / 16;
        const x1 = 2.55 + (2.1 * (i + 1)) / 16;
        const yy = 0.6 + row * 0.85;
        wavePts.push(x0, yy + Math.sin(i * 1.1) * 0.07, 2.73, x1, yy + Math.sin((i + 1) * 1.1) * 0.07, 2.73);
      }
    }
    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.Float32BufferAttribute(wavePts, 3));
    g.add(new THREE.LineSegments(waveGeo, mats.accentEdgeMat));

    addDetailedTower(g, ctx, { w: 1.6, h: 2.4, d: 1.4, x: -3.8, z: 3.8, rotY: -0.08, accent: true });
    for (let b = 0; b < 3; b++) {
      const bump = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), mats.terracottaMat);
      bump.position.set(-4.3 + b * 0.5, 2.4, 3.8);
      g.add(bump);
    }
    const ovalPts: number[] = [];
    for (let row = 0; row < 3; row++) {
      for (let b = 0; b < 3; b++) {
        const cx = -4.3 + b * 0.5;
        const cy = 0.7 + row * 0.65;
        for (let i = 0; i < 10; i++) {
          const a0 = (i / 10) * Math.PI * 2;
          const a1 = ((i + 1) / 10) * Math.PI * 2;
          ovalPts.push(cx + Math.cos(a0) * 0.16, cy + Math.sin(a0) * 0.1, 4.53,
            cx + Math.cos(a1) * 0.16, cy + Math.sin(a1) * 0.1, 4.53);
        }
      }
    }
    const ovalGeo = new THREE.BufferGeometry();
    ovalGeo.setAttribute('position', new THREE.Float32BufferAttribute(ovalPts, 3));
    g.add(new THREE.LineSegments(ovalGeo, mats.accentEdgeMat));

    // Arc de Triomf + Montjuïc star fort outline
    addParabolicArch(g, ctx, -4.2, -8.6, 1.6, 1.8, 0.4, 0.3, mats.brickMat);
    const mont = new THREE.Mesh(new THREE.ConeGeometry(1.6, 0.9, 14), mats.fillMat);
    mont.position.set(-8.8, 0.45, 2.6);
    mont.add(new THREE.LineSegments(new THREE.EdgesGeometry(mont.geometry, 24), mats.subtleEdgeMat));
    g.add(mont);
    const starSegs: Array<[THREE.Vector3, THREE.Vector3]> = [];
    const starPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const rr = i % 2 === 0 ? 1.15 : 0.55;
      starPts.push(new THREE.Vector3(-8.8 + Math.cos(a) * rr, 0.96, 2.6 + Math.sin(a) * rr));
    }
    stripToSegments(starPts, starSegs);
    g.add(new THREE.LineSegments(buildDissolveSegments(starSegs, mulberry32(991), 0.3, 0.12), fx!.avenue));

    const keepOut: Array<[number, number, number]> = [
      [-2.2, -2.4, 3.4], [3.4, -8.0, 1.8], [3.6, 1.8, 1.9], [-3.8, 3.8, 1.6],
      [-4.2, -8.6, 1.4], [-8.8, 2.6, 2.2], [6.2, 7.6, 1.6],
    ];
    for (let i = 0; i < 10; i++) {
      const x = (rand() - 0.5) * 18;
      const z = (rand() - 0.5) * 14 - 1.5;
      if (Math.hypot(x, z) > 9.8 || z > 5.4 || blocked(x, z, keepOut)) continue;
      addDetailedTower(g, ctx, { w: 1.2 + rand(), h: 1.3 + rand() * 2.2, d: 1.2 + rand(), x, z, rotY: rand() * 0.2 });
    }

  } else if (cityId === 'bangalore') {
    addDissolvingStreetGrid(g, ctx, radius, 3.4, { diagonal: true, seed: 205 });

    // Vidhana Soudha — grand steps, colonnade, dome, chhatris, flag
    for (let s = 0; s < 3; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(7.0 - s * 0.5, 0.16, 3.4 - s * 0.4), mats.roofMat);
      step.position.set(0, 0.08 + s * 0.16, 1.2 + s * 0.12);
      g.add(step);
    }
    addDetailedTower(g, ctx, { w: 6.4, h: 2.5, d: 2.8, x: 0, z: 1.2, accent: true, podium: true });
    addCylinderLandmark(g, ctx, 0.95, 1.65, 2.0, 16, 0, 2.98, 1.2, true);
    addDome(g, ctx, 0, 4.98, 1.2, 1.0, 0.9, { ribs: 8, accent: true });
    for (const [cx, cz] of [[-2.9, 0.0], [2.9, 0.0], [-2.9, 2.4], [2.9, 2.4]] as const) {
      addCylinderLandmark(g, ctx, 0.12, 0.46, 1.6, 8, cx, 2.98, cz, true);
    }
    const colPts: number[] = [];
    for (let i = 0; i < 12; i++) {
      const cx = -2.9 + i * 0.53;
      colPts.push(cx, 0.5, 2.68, cx, 2.4, 2.68);
    }
    const colGeo = new THREE.BufferGeometry();
    colGeo.setAttribute('position', new THREE.Float32BufferAttribute(colPts, 3));
    g.add(new THREE.LineSegments(colGeo, mats.edgeMat));
    const flagMast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 1.6, 6), mats.busFrameMat);
    flagMast.position.set(0, 6.6, 1.2);
    g.add(flagMast);

    // Attara Kacheri — red colonial High Court
    addDetailedTower(g, ctx, { w: 4.4, h: 2.0, d: 1.8, x: 0, z: -3.6, matOverride: mats.brickMat, podium: true });
    const hcCols: number[] = [];
    for (let i = 0; i < 10; i++) {
      const cx = -1.9 + i * 0.42;
      hcCols.push(cx, 0.4, -2.66, cx, 1.9, -2.66);
    }
    const hcGeo = new THREE.BufferGeometry();
    hcGeo.setAttribute('position', new THREE.Float32BufferAttribute(hcCols, 3));
    g.add(new THREE.LineSegments(hcGeo, mats.subtleEdgeMat));

    // UB City golden glass + WTC + Kempegowda watchtower
    const ubMat = mats.makeGlowMat(pal.goldFoil, 0.07, 0.75, 0.22);
    addDetailedTower(g, ctx, { w: 2.0, h: 8.4, d: 1.8, x: -6.2, z: -3.2, rotY: 0.2, accent: true, tiers: 2, podium: true, matOverride: ubMat, glowKind: 'gold' });
    const heli = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 16), mats.roofMat);
    heli.position.set(-6.2, 8.5, -3.2);
    g.add(heli);
    addDetailedTower(g, ctx, { w: 1.9, h: 7.4, d: 1.7, x: 6.2, z: -3.0, rotY: -0.15, accent: true, tiers: 2, podium: true, spire: 1.6 });
    addDetailedTower(g, ctx, { w: 0.9, h: 2.6, d: 0.9, x: -6.8, z: 4.8, matOverride: mats.concreteMat, crenel: true, windowBands: false });

    // Lalbagh Glass House + gardens
    const lhBase = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.55, 1.9), mats.fillMat);
    lhBase.position.set(5.6, 0.275, 5.6);
    lhBase.add(new THREE.LineSegments(new THREE.EdgesGeometry(lhBase.geometry), mats.edgeMat));
    g.add(lhBase);
    addGlassVault(g, ctx, 5.6, 0.55, 5.6, 0.3, 3.0, 0.95);
    for (let i = 0; i < 6; i++) addTree(g, ctx, 4.0 + rand() * 3.4, 4.2 + rand() * 3.0, 0.8 + rand() * 0.5);

    // Cubbon Park canopy
    for (let i = 0; i < 12; i++) {
      const tx = -7.2 + rand() * 3.6;
      const tz = 0.6 + rand() * 3.4;
      if (Math.hypot(tx + 6.8, tz - 4.8) < 1.3) continue;
      addTree(g, ctx, tx, tz, 0.9 + rand() * 0.7);
    }

    // Namma Metro loop — viaduct, pillars, dashed guideway, live train
    const metroCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-8.0, 3.2, -6.0),
      new THREE.Vector3(-2.0, 3.2, -8.6),
      new THREE.Vector3(6.0, 3.2, -6.6),
      new THREE.Vector3(8.6, 3.2, 0),
      new THREE.Vector3(6.0, 3.2, 6.6),
      new THREE.Vector3(-1.0, 3.2, 8.6),
      new THREE.Vector3(-7.6, 3.2, 5.0),
      new THREE.Vector3(-9.0, 3.2, -1.0),
    ], true, 'catmullrom', 0.6);
    const deckPts = metroCurve.getPoints(48);
    const deckGeoUnit = new THREE.BoxGeometry(1, 0.22, 0.55);
    for (let i = 0; i < deckPts.length - 1; i++) {
      const a = deckPts[i];
      const b = deckPts[i + 1];
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const segLen = a.distanceTo(b);
      const deck = new THREE.Mesh(deckGeoUnit, mats.fillMat);
      deck.scale.x = segLen * 1.12;
      deck.position.copy(mid);
      deck.lookAt(b.x, mid.y, b.z);
      deck.rotateY(Math.PI / 2);
      g.add(deck);
      if (i % 3 === 0) {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 3.1, 8), mats.concreteMat);
        pillar.position.set(mid.x, 1.55, mid.z);
        g.add(pillar);
      }
    }
    const guideLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(metroCurve.getPoints(96).map((p) => new THREE.Vector3(p.x, p.y + 0.2, p.z))),
      mats.telemetryDashMat
    );
    guideLine.computeLineDistances();
    g.add(guideLine);

    const train = new THREE.Group();
    const trainWinMat = mats.makeGlowMat(pal.windowEmissive, 0.3, 0.3, 0.3);
    for (let c = 0; c < 3; c++) {
      const car = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.44), mats.accentFillMat);
      body.add(new THREE.LineSegments(new THREE.EdgesGeometry(body.geometry), mats.accentEdgeMat));
      car.add(body);
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.14, 0.46), trainWinMat);
      win.position.y = 0.06;
      car.add(win);
      car.position.x = -c * 1.1;
      train.add(car);
    }
    g.add(train);
    registerGlow(ctx, new THREE.Vector3(0, 3.2, 0), trainWinMat, 'window', 0.3, 0.7, 20);
    const trainPos = new THREE.Vector3();
    const trainTan = new THREE.Vector3();
    ctx.updaters.push((t, _dt, paused) => {
      const u = paused ? 0.12 : (t * 0.028) % 1;
      metroCurve.getPointAt(u, trainPos);
      metroCurve.getTangentAt(u, trainTan);
      train.position.set(trainPos.x, trainPos.y + 0.42, trainPos.z);
      train.lookAt(trainPos.x + trainTan.x, trainPos.y + 0.42, trainPos.z + trainTan.z);
      train.rotateY(-Math.PI / 2);
    });

    const keepOut: Array<[number, number, number]> = [
      [0, 1.2, 4.6], [0, -3.6, 3.0], [-6.2, -3.2, 2.4], [6.2, -3.0, 2.4],
      [-6.8, 4.8, 1.4], [5.6, 5.6, 2.6], [-5.4, 2.2, 2.6],
    ];
    for (let i = 0; i < 14; i++) {
      const a = rand() * Math.PI * 2;
      const dist = 5.4 + rand() * 2.2;
      const x = Math.cos(a) * dist;
      const z = Math.sin(a) * dist;
      if (blocked(x, z, keepOut)) continue;
      addDetailedTower(g, ctx, { w: 1.1 + rand() * 1.1, h: 1.6 + rand() * 2.8, d: 1.1 + rand() * 1.1, x, z, rotY: rand() * 0.5 });
    }

  } else if (cityId === 'chiayi') {
    addDissolvingStreetGrid(g, ctx, radius, 4.0, { seed: 206 });

    // NCCU paifang gate
    for (const gx of [-1.4, 1.4]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.2, 0.3), mats.brickMat);
      col.position.set(gx, 1.1, 7.8);
      col.add(new THREE.LineSegments(new THREE.EdgesGeometry(col.geometry), mats.edgeMat));
      g.add(col);
    }
    const gateBeam = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.3, 0.4), mats.brickMat);
    gateBeam.position.set(0, 2.2, 7.8);
    gateBeam.add(new THREE.LineSegments(new THREE.EdgesGeometry(gateBeam.geometry), mats.accentEdgeMat));
    g.add(gateBeam);
    addPagodaRoof(g, ctx, 0, 2.35, 7.8, 3.6, 0.9, 2);

    // Central library with pagoda crown
    addDetailedTower(g, ctx, { w: 1.9, h: 6.2, d: 1.9, x: 0, z: -3.0, accent: true, tiers: 2, podium: true });
    addPagodaRoof(g, ctx, 0, 6.6, -3.0, 2.6, 2.6, 2);

    // Auditorium dome + lecture halls with tiered eaves
    addDetailedTower(g, ctx, { w: 3.0, h: 1.6, d: 2.4, x: -4.8, z: -0.6, podium: true });
    addDome(g, ctx, -4.8, 1.95, -0.6, 1.25, 1.0, { ribs: 8, accent: true });
    addPitchedBlock(g, ctx, 2.1, 2.1, 4.0, 5.4, -0.6, 0, false, mats.roofMat);
    addPagodaRoof(g, ctx, 5.4, 2.6, -0.6, 2.4, 4.2, 1);
    addPitchedBlock(g, ctx, 2.1, 1.8, 3.2, 5.4, 3.0, 0, false, mats.roofMat);
    addPagodaRoof(g, ctx, 5.4, 2.3, 3.0, 2.4, 3.4, 1);

    // Lake + island pavilion + arch bridge
    const lakeGeo = new THREE.CircleGeometry(3.6, 36);
    lakeGeo.rotateX(-Math.PI / 2);
    const lake = new THREE.Mesh(lakeGeo, mats.waterMat);
    lake.scale.set(1.15, 1, 0.72);
    lake.position.set(0, 0.045, 4.0);
    g.add(lake);
    for (const scaleR of [0.65, 1.0]) {
      const ringPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        ringPts.push(new THREE.Vector3(Math.cos(a) * 4.15 * scaleR, 0.08, 4.0 + Math.sin(a) * 2.6 * scaleR));
      }
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(ringPts), mats.accentEdgeMat));
    }
    const island = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.85, 0.2, 12), mats.roofMat);
    island.position.set(1.4, 0.1, 4.2);
    g.add(island);
    const pav = new THREE.Group();
    pav.position.y = 0.2;
    g.add(pav);
    for (const px of [-0.3, 0.3]) {
      for (const pz of [-0.3, 0.3]) {
        const pc = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.8, 0.08), mats.brickMat);
        pc.position.set(1.4 + px, 0.4, 4.2 + pz);
        pav.add(pc);
      }
    }
    addPagodaRoof(pav, ctx, 1.4, 0.8, 4.2, 1.2, 1.2, 2);
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, 0.12, 4.0),
      new THREE.Vector3(0, 1.15, 4.0),
      new THREE.Vector3(4.2, 0.12, 4.0),
    ]);
    const archPts = archCurve.getPoints(24);
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(archPts), mats.edgeMat));
    const deckUnit = new THREE.BoxGeometry(0.42, 0.08, 0.5);
    for (let i = 0; i < archPts.length - 1; i += 2) {
      const deck = new THREE.Mesh(deckUnit, mats.roofMat);
      deck.position.copy(archPts[i]);
      g.add(deck);
    }

    // Sports field: dissolving track rings + green pitch
    const pitch = new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), mats.foliageMat);
    pitch.rotation.x = -Math.PI / 2;
    pitch.scale.set(1.5, 1, 1);
    pitch.position.set(-6.2, 0.04, 5.0);
    g.add(pitch);
    const trackSegs: Array<[THREE.Vector3, THREE.Vector3]> = [];
    for (const tr of [1.0, 1.18]) {
      const tp: THREE.Vector3[] = [];
      for (let i = 0; i <= 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        tp.push(new THREE.Vector3(-6.2 + Math.cos(a) * 2.3 * tr, 0.07, 5.0 + Math.sin(a) * 1.55 * tr));
      }
      stripToSegments(tp, trackSegs);
    }
    g.add(new THREE.LineSegments(buildDissolveSegments(trackSegs, mulberry32(1201), 0.4, 0.12), fx!.avenue));

    // Phoenix-palm avenue north of the lake
    for (let i = 0; i < 6; i++) {
      addTree(g, ctx, -1.7, -6.4 + i * 1.25, 1.0);
      addTree(g, ctx, 1.7, -6.4 + i * 1.25, 1.0);
    }

    // Tropic of Cancer marker obelisk
    addCylinderLandmark(g, ctx, 0.1, 0.16, 2.4, 8, 7.6, 0, 3.6, true);
    const tropicRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 6, 20), mats.goldMat);
    tropicRing.position.set(7.6, 2.0, 3.6);
    tropicRing.rotation.x = Math.PI / 2 - 0.41;
    g.add(tropicRing);

    // Alishan ridges + forest railway trace dissolving into the edge
    addRidgeLines(g, ctx, radius, -Math.PI / 2, 1.9, 3, 306);
    const railPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      railPts.push(new THREE.Vector3(3.0 + t * 6.4, 0.1 + t * t * 1.4, -5.2 - t * 3.4 + Math.sin(t * 7) * 0.5));
    }
    const railSegs: Array<[THREE.Vector3, THREE.Vector3]> = [];
    stripToSegments(railPts, railSegs);
    g.add(new THREE.LineSegments(buildDissolveSegments(railSegs, mulberry32(1301), 0.34, 0.2), fx!.avenue));

    const keepOut: Array<[number, number, number]> = [
      [0, -3.0, 2.4], [-4.8, -0.6, 2.4], [5.4, 1.2, 3.2], [0, 4.0, 4.6],
      [-6.2, 5.0, 2.9], [7.6, 3.6, 1.2], [0, 7.8, 2.2], [0, -4.5, 2.4],
    ];
    for (let i = 0; i < 12; i++) {
      const x = (rand() - 0.5) * 18;
      const z = (rand() - 0.5) * 16;
      if (Math.hypot(x, z) > 9.4 || blocked(x, z, keepOut)) continue;
      addPitchedBlock(g, ctx, 1.3 + rand(), 1.2 + rand() * 1.8, 1.3 + rand(), x, z, rand() * 0.3, false, mats.roofMat);
    }

  } else if (cityId === 'chandigarh') {
    addDissolvingStreetGrid(g, ctx, radius, 4.2, { seed: 208 });

    // Roundabouts at sector crossings
    const roundSegs: Array<[THREE.Vector3, THREE.Vector3]> = [];
    for (const [rx, rz] of [[-4.2, 4.2], [4.2, 4.2], [-8.4, 0], [8.4, 0]] as const) {
      const rp: THREE.Vector3[] = [];
      for (let i = 0; i <= 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        rp.push(new THREE.Vector3(rx + Math.cos(a) * 0.7, 0.05, rz + Math.sin(a) * 0.7));
      }
      stripToSegments(rp, roundSegs);
    }
    g.add(new THREE.LineSegments(buildDissolveSegments(roundSegs, mulberry32(1401), 0.35, 0.1), fx!.grid));

    // Secretariat — long slab with brise-soleil fin grid
    addDetailedTower(g, ctx, { w: 7.0, h: 2.8, d: 1.7, x: -2.4, z: -3.6, accent: true, matOverride: mats.concreteMat, podium: true, windowBands: false });
    const finPts: number[] = [];
    for (let i = 0; i <= 20; i++) {
      const fx0 = -5.8 + i * 0.34;
      finPts.push(fx0, 0.4, -2.72, fx0, 2.7, -2.72);
    }
    for (let b = 0; b < 4; b++) {
      const fy = 0.7 + b * 0.62;
      finPts.push(-5.85, fy, -2.72, 1.05, fy, -2.72);
    }
    const finGeo = new THREE.BufferGeometry();
    finGeo.setAttribute('position', new THREE.Float32BufferAttribute(finPts, 3));
    g.add(new THREE.LineSegments(finGeo, mats.edgeMat));

    // Palace of Assembly — hyperboloid chimney over the portico
    addDetailedTower(g, ctx, { w: 3.6, h: 2.4, d: 2.8, x: -6.2, z: 0.4, accent: true, matOverride: mats.concreteMat, podium: true, windowBands: false });
    addHyperboloid(g, ctx, -6.2, 0.4, 1.25, 4.4, 2.4);
    const asmCols: number[] = [];
    for (let i = 0; i < 6; i++) {
      const cx = -7.6 + i * 0.56;
      asmCols.push(cx, 0.3, 1.86, cx, 2.3, 1.86);
    }
    const asmGeo = new THREE.BufferGeometry();
    asmGeo.setAttribute('position', new THREE.Float32BufferAttribute(asmCols, 3));
    g.add(new THREE.LineSegments(asmGeo, mats.edgeMat));

    // High Court — great parabolic arch, parasol roof, pilotis
    addParabolicArch(g, ctx, 3.8, -1.2, 5.2, 4.0, 1.6, 0, mats.concreteMat);
    for (const wx of [1.5, 6.1]) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.6, 1.6), mats.concreteMat);
      wing.position.set(wx, 1.3, -1.2);
      wing.add(new THREE.LineSegments(new THREE.EdgesGeometry(wing.geometry), mats.edgeMat));
      g.add(wing);
    }
    const parasol = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.22, 2.1), mats.roofMat);
    parasol.position.set(3.8, 4.35, -1.2);
    parasol.add(new THREE.LineSegments(new THREE.EdgesGeometry(parasol.geometry), mats.accentEdgeMat));
    g.add(parasol);
    const hcPilotis: number[] = [];
    for (let i = 0; i < 7; i++) {
      const cx = 1.6 + i * 0.73;
      hcPilotis.push(cx, 0, -0.36, cx, 2.2, -0.36);
    }
    const hcPGeo = new THREE.BufferGeometry();
    hcPGeo.setAttribute('position', new THREE.Float32BufferAttribute(hcPilotis, 3));
    g.add(new THREE.LineSegments(hcPGeo, mats.subtleEdgeMat));

    // Open Hand — turns with the wind; Trench of Consideration nearby
    const handPivot = addOpenHand(g, ctx, 0.4, 3.6);
    ctx.updaters.push((t, _dt, paused) => {
      handPivot.rotation.y = paused ? 0.4 : t * 0.12 + Math.sin(t * 0.3) * 0.25;
    });
    const trenchSegs: Array<[THREE.Vector3, THREE.Vector3]> = [];
    const trenchPts = [
      new THREE.Vector3(-1.6, 0.06, 5.4), new THREE.Vector3(0.4, 0.06, 5.4),
      new THREE.Vector3(0.4, 0.06, 6.6), new THREE.Vector3(-1.6, 0.06, 6.6),
      new THREE.Vector3(-1.6, 0.06, 5.4),
    ];
    stripToSegments(trenchPts, trenchSegs);
    g.add(new THREE.LineSegments(buildDissolveSegments(trenchSegs, mulberry32(1501), 0.35, 0.12), fx!.avenue));

    // Tower of Shadows — open pavilion with deep fins
    const tosFrame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.24, 2.2), mats.concreteMat);
    tosFrame.position.set(6.0, 2.3, 4.0);
    tosFrame.add(new THREE.LineSegments(new THREE.EdgesGeometry(tosFrame.geometry), mats.edgeMat));
    g.add(tosFrame);
    for (let i = 0; i < 4; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 2.0), mats.concreteMat);
      fin.position.set(5.2 + i * 0.55, 1.1, 4.0);
      fin.add(new THREE.LineSegments(new THREE.EdgesGeometry(fin.geometry), mats.subtleEdgeMat));
      g.add(fin);
    }

    // Geometric Hill with spiral path
    for (let s = 0; s < 3; s++) {
      const mound = new THREE.Mesh(new THREE.ConeGeometry(2.0 - s * 0.55, 0.5, 16), mats.fillMat);
      mound.position.set(-5.6, 0.25 + s * 0.5, 5.4);
      mound.add(new THREE.LineSegments(new THREE.EdgesGeometry(mound.geometry, 26), mats.subtleEdgeMat));
      g.add(mound);
    }
    const spiralPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const a = t * Math.PI * 3.2;
      const rr = 2.1 * (1 - t * 0.8);
      spiralPts.push(new THREE.Vector3(-5.6 + Math.cos(a) * rr, 0.1 + t * 1.5, 5.4 + Math.sin(a) * rr));
    }
    const spiralSegs: Array<[THREE.Vector3, THREE.Vector3]> = [];
    stripToSegments(spiralPts, spiralSegs);
    g.add(new THREE.LineSegments(buildDissolveSegments(spiralSegs, mulberry32(1601), 0.32, 0.14), fx!.avenue));

    // Sukhna Lake — dissolving shoreline disc + boat
    const sukhnaGeo = new THREE.CircleGeometry(2.4, 40);
    sukhnaGeo.rotateX(-Math.PI / 2);
    sukhnaGeo.translate(8.8, 0, 6.0);
    const sukhnaMat = makeDiscMaterial(pal.waterBase, pal.edgePrimary, 0.78, 2.7, 'sea', 0.1, new THREE.Vector2(8.8, 6.0));
    const sukhna = new THREE.Mesh(sukhnaGeo, sukhnaMat);
    sukhna.position.y = 0.045;
    g.add(sukhna);
    ctx.shaderFades.push({ mat: sukhnaMat, base: 0.78 });
    const boat = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.16), mats.accentFillMat);
    boat.position.set(8.6, 0.1, 5.8);
    boat.rotation.y = 0.6;
    g.add(boat);

    // Shivalik hills to the north + avenue trees
    addRidgeLines(g, ctx, radius, -Math.PI / 2, 2.0, 3, 308);
    for (let i = 0; i < 10; i++) {
      const tx = -8.4 + (i % 5) * 4.2;
      const tz = i < 5 ? 2.1 : 6.3;
      if (Math.hypot(tx - 6.0, tz - 4.0) < 1.8 || Math.hypot(tx + 5.6, tz - 5.4) < 2.4) continue;
      addTree(g, ctx, tx + 0.9, tz, 0.9 + rand() * 0.4);
    }

    const keepOut: Array<[number, number, number]> = [
      [-2.4, -3.6, 4.4], [-6.2, 0.4, 2.8], [3.8, -1.2, 3.4], [0.4, 3.6, 2.0],
      [6.0, 4.0, 1.8], [-5.6, 5.4, 2.6], [8.8, 6.0, 3.0], [-0.6, 6.0, 1.6],
    ];
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const x = c * 4.2;
        const z = r * 4.2;
        if (Math.hypot(x, z) > 9.8 || blocked(x, z, keepOut)) continue;
        addDetailedTower(g, ctx, { w: 2.2, h: 1.2 + rand() * 2.1, d: 2.2, x, z, matOverride: mats.concreteMat, podium: rand() > 0.5, windowBands: false });
      }
    }
  }

  return g;
}

/* ------------------------------------------------------------------ */
/* Per-city camera views                                               */
/* ------------------------------------------------------------------ */

const CITY_VIEWS: Record<CityId, { dist: number; height: number; azimuth: number; lookY: number; lateral: number }> = {
  hera: { dist: 31, height: 0.5, azimuth: 0, lookY: 0.5, lateral: 10 },
  trento: { dist: 26.5, height: 13.8, azimuth: 0.2, lookY: 2.3, lateral: 12.0 },
  milan: { dist: 28.0, height: 16.5, azimuth: -0.24, lookY: 3.6, lateral: 12.5 },
  bologna: { dist: 24.5, height: 12.2, azimuth: 0.32, lookY: 3.8, lateral: 11.5 },
  barcelona: { dist: 30.5, height: 18.5, azimuth: -0.18, lookY: 2.2, lateral: 13.0 },
  bangalore: { dist: 27.0, height: 14.6, azimuth: 0.26, lookY: 2.6, lateral: 12.0 },
  chiayi: { dist: 25.5, height: 13.2, azimuth: -0.3, lookY: 2.3, lateral: 11.5 },
  'bologna-edu': { dist: 25.0, height: 13.4, azimuth: 0.24, lookY: 2.5, lateral: 11.5 },
  chandigarh: { dist: 29.0, height: 15.8, azimuth: -0.22, lookY: 2.9, lateral: 12.5 },
};

/* ------------------------------------------------------------------ */
/* Runtime                                                             */
/* ------------------------------------------------------------------ */

export function initCityFlight(): void {
  const container = document.getElementById('city-flight-canvas-wrap');
  const hudCode = document.getElementById('flight-hud-code');
  const hudCity = document.getElementById('flight-hud-city');
  const hudSub = document.getElementById('flight-hud-sub');
  const hudCoords = document.getElementById('flight-hud-coords');
  const hudButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-city-jump]'));
  const pauseBtn = document.getElementById('flight-motion-toggle') as HTMLButtonElement | null;
  const fallback = document.getElementById('city-flight-fallback');

  if (!container) return;

  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const colorMeta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');

  let motionPaused = reducedQuery.matches;
  const syncPauseUI = () => {
    (window as unknown as { __portfolioMotionPaused?: boolean }).__portfolioMotionPaused = motionPaused;
    if (pauseBtn) {
      pauseBtn.textContent = motionPaused ? 'Play' : 'Pause';
      pauseBtn.setAttribute('aria-label', motionPaused ? 'Play background motion' : 'Pause background motion');
    }
    window.dispatchEvent(new CustomEvent('portfolio:motion-toggle'));
  };

  pauseBtn?.addEventListener('click', () => {
    motionPaused = !motionPaused;
    syncPauseUI();
  });

  let activeCityIdx = -1;
  const setActiveCity = (idx: number) => {
    const clamped = Math.max(0, Math.min(CITIES.length - 1, idx));
    if (clamped === activeCityIdx) return;
    activeCityIdx = clamped;
    const meta = CITIES[clamped];
    if (hudCode) hudCode.textContent = meta.code;
    if (hudCity) hudCity.textContent = meta.city;
    if (hudSub) hudSub.textContent = meta.subtitle;
    if (hudCoords) hudCoords.textContent = meta.coords;
    hudButtons.forEach((btn, bIdx) => {
      if (bIdx === clamped) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
    });
  };

  hudButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.cityJump;
      if (!targetId) return;
      const el = document.querySelector<HTMLElement>(`[data-city-anchor="${targetId}"]`);
      if (el) {
        el.scrollIntoView({
          behavior: motionPaused ? 'auto' : 'smooth',
          block: targetId === 'hera' ? 'start' : 'center',
        });
      }
    });
  });

  const anchors: (HTMLElement | null)[] = CITIES.map((c) =>
    document.querySelector<HTMLElement>(`[data-city-anchor="${c.id}"]`)
  );

  const computeScrollTargetT = (): number => {
    if (window.scrollY < 160) return 0;
    const valid = anchors
      .map((el, i) => (el ? { el, i } : null))
      .filter((x): x is { el: HTMLElement; i: number } => x !== null);
    if (valid.length <= 1) return 0;
    const focalY = window.innerHeight * 0.42;
    const centers = valid.map(({ el, i }) => {
      const r = el.getBoundingClientRect();
      return {
        i,
        y: i === 0 ? r.top + Math.min(r.height * 0.3, 180) : r.top + Math.min(r.height * 0.32, 220),
      };
    });
    if (focalY <= centers[0].y) return centers[0].i;
    if (focalY >= centers[centers.length - 1].y) return centers[centers.length - 1].i;
    for (let k = 0; k < centers.length - 1; k++) {
      if (focalY >= centers[k].y && focalY <= centers[k + 1].y) {
        const span = centers[k + 1].y - centers[k].y || 1;
        const frac = (focalY - centers[k].y) / span;
        return centers[k].i + (centers[k + 1].i - centers[k].i) * frac;
      }
    }
    return 0;
  };

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    if (fallback) fallback.hidden = false;
    setActiveCity(0);
    window.addEventListener('scroll', () => setActiveCity(Math.round(computeScrollTargetT())), { passive: true });
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const isDark = () => {
    const meta = colorMeta?.getAttribute('content');
    if (meta === 'dark') return true;
    if (meta === 'light') return false;
    return darkQuery.matches;
  };

  let pal = isDark() ? DARK_PALETTE : LIGHT_PALETTE;
  scene.fog = new THREE.FogExp2(pal.fog, 0.0072);

  const camera = new THREE.PerspectiveCamera(46, 1, 0.5, 620);

  const ambientLight = new THREE.AmbientLight(pal.ambient, pal.ambientIntensity);
  const hemiLight = new THREE.HemisphereLight(pal.hemiSky, pal.hemiGround, pal.hemiIntensity);
  const dirLight = new THREE.DirectionalLight(pal.dirLight, pal.dirIntensity);
  dirLight.position.set(28, 52, 40);
  const fillDirLight = new THREE.DirectionalLight(pal.fillDirLight, pal.fillDirIntensity);
  fillDirLight.position.set(-24, 34, -28);
  scene.add(ambientLight, hemiLight, dirLight, fillDirLight);

  const makeGlowMat = (colorHex: number, baseInt: number, metalness = 0.35, roughness = 0.5) =>
    new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: baseInt,
      metalness,
      roughness,
      transparent: true,
      opacity: 0.9,
    });

  const mats: SharedMaterials = {
    fillMat: new THREE.MeshStandardMaterial({ color: pal.buildingBase, metalness: 0.32, roughness: 0.6, transparent: true, opacity: 0.9 }),
    accentFillMat: new THREE.MeshStandardMaterial({ color: pal.buildingAccent, metalness: 0.45, roughness: 0.42, transparent: true, opacity: 0.93 }),
    roofMat: new THREE.MeshStandardMaterial({ color: pal.roofBase, metalness: 0.42, roughness: 0.48, transparent: true, opacity: 0.94 }),
    waterMat: new THREE.MeshStandardMaterial({ color: pal.waterBase, metalness: 0.82, roughness: 0.16, transparent: true, opacity: 0.72, side: THREE.DoubleSide }),
    terracottaMat: new THREE.MeshStandardMaterial({ color: pal.terracotta, metalness: 0.18, roughness: 0.72, transparent: true, opacity: 0.94 }),
    brickMat: new THREE.MeshStandardMaterial({ color: pal.brick, metalness: 0.2, roughness: 0.7, transparent: true, opacity: 0.94 }),
    concreteMat: new THREE.MeshStandardMaterial({ color: pal.concrete, metalness: 0.28, roughness: 0.62, transparent: true, opacity: 0.92 }),
    foliageMat: new THREE.MeshStandardMaterial({ color: pal.foliage, metalness: 0.05, roughness: 0.85, transparent: true, opacity: 0.92, flatShading: true }),
    glassMat: new THREE.MeshStandardMaterial({ color: pal.glass, metalness: 0.6, roughness: 0.14, transparent: true, opacity: 0.42, side: THREE.DoubleSide }),
    edgeMat: new THREE.LineBasicMaterial({ color: pal.edgePrimary, transparent: true, opacity: 0.8 }),
    accentEdgeMat: new THREE.LineBasicMaterial({ color: pal.edgeAccent, transparent: true, opacity: 0.94 }),
    subtleEdgeMat: new THREE.LineBasicMaterial({ color: pal.edgeSubtle, transparent: true, opacity: isDark() ? 0.24 : 0.42 }),
    goldMat: new THREE.MeshStandardMaterial({ color: pal.goldFoil, emissive: pal.goldFoil, emissiveIntensity: isDark() ? 0.14 : 0.24, metalness: isDark() ? 0.84 : 0.4, roughness: 0.28 }),
    busFrameMat: new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.72, roughness: 0.38 }),
    solarMat: new THREE.MeshStandardMaterial({ color: pal.solarPanel, emissive: pal.solarGrid, emissiveIntensity: 0.1, metalness: 0.78, roughness: 0.22 }),
    solarGridMat: new THREE.LineBasicMaterial({ color: pal.solarGrid, transparent: true, opacity: 0.68 }),
    dishMat: new THREE.MeshStandardMaterial({ color: pal.dish, metalness: 0.35, roughness: 0.42, side: THREE.DoubleSide }),
    thrusterMat: new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.28, side: THREE.DoubleSide }),
    asteroidMat: new THREE.MeshStandardMaterial({ color: pal.asteroid, metalness: 0.1, roughness: 0.9, flatShading: true }),
    telemetryDashMat: new THREE.LineDashedMaterial({ color: pal.edgeAccent, dashSize: 0.72, gapSize: 0.52, transparent: true, opacity: isDark() ? 0.54 : 0.68 }),
    makeGlowMat,
  };

  const waypointPositions: THREE.Vector3[] = [
    new THREE.Vector3(0, 118, 175),
    new THREE.Vector3(-10, 0, 0),
    new THREE.Vector3(12, 0, -52),
    new THREE.Vector3(-12, 0, -104),
    new THREE.Vector3(14, 0, -156),
    new THREE.Vector3(-13, 0, -208),
    new THREE.Vector3(12, 0, -260),
    new THREE.Vector3(-11, 0, -312),
    new THREE.Vector3(13, 0, -364),
  ];

  const illuminables: IlluminableEntry[] = [];

  const heraCtx: WaypointBuildContext = {
    cityWorldPos: waypointPositions[0],
    scale: 1,
    illuminables,
    mats,
    pal,
    updaters: [],
    fades: [],
    shaderFades: [],
    radius: 12,
  };
  const heraObj = buildHeraSpacecraft(heraCtx);
  heraObj.group.position.copy(waypointPositions[0]);
  scene.add(heraObj.group);

  const satLinkLines: THREE.Line[] = heraObj.cubesats.map(() => {
    const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    const line = new THREE.Line(lineGeo, mats.telemetryDashMat);
    heraObj.group.add(line);
    return line;
  });

  const CITY_SCALE = 0.66;
  const baseMistTex = makeBaseMistTexture();
  const cityEntries: CitySceneEntry[] = [];

  const createCityMaterials = (radius: number, seed: number): CityMaterials => {
    const fillMat = mats.fillMat.clone();
    const accentFillMat = mats.accentFillMat.clone();
    const roofMat = mats.roofMat.clone();
    const waterMat = mats.waterMat.clone();
    const terracottaMat = mats.terracottaMat.clone();
    const brickMat = mats.brickMat.clone();
    const concreteMat = mats.concreteMat.clone();
    const foliageMat = mats.foliageMat.clone();
    const glassMat = mats.glassMat.clone();
    const edgeMat = mats.edgeMat.clone();
    const accentEdgeMat = mats.accentEdgeMat.clone();
    const subtleEdgeMat = mats.subtleEdgeMat.clone();
    const mistMat = new THREE.MeshBasicMaterial({ map: baseMistTex, color: pal.fog, transparent: true, opacity: 0.38, depthWrite: false });
    const glowMat = new THREE.MeshBasicMaterial({ map: baseMistTex, color: pal.edgePrimary, transparent: true, opacity: 0.16, depthWrite: false });

    const fx: CityFX = {
      grid: makeDissolveLineMaterial(pal.edgeSubtle, 0.42, radius * 0.88, 0.38, 'grid'),
      avenue: makeDissolveLineMaterial(pal.edgePrimary, 0.52, radius * 0.92, 0.45, 'avenue'),
      rim: makeDissolveLineMaterial(pal.edgeAccent, 0, radius * 4, 0.9, 'rim'),
      platform: makeDiscMaterial(pal.groundBase, pal.edgePrimary, 0.55, radius * 1.25, 'platform', 0.0),
      skirt: makeSkirtMaterial(pal.concrete, pal.edgePrimary, 0, 0.3),
      fragments: makeFragmentMaterial(pal.edgeAccent, 0, radius),
    };

    const fades: FadeEntry[] = [
      { mat: fillMat, base: 0.9 },
      { mat: accentFillMat, base: 0.93 },
      { mat: roofMat, base: 0.94 },
      { mat: waterMat, base: 0.72 },
      { mat: terracottaMat, base: 0.94 },
      { mat: brickMat, base: 0.94 },
      { mat: concreteMat, base: 0.92 },
      { mat: foliageMat, base: 0.92 },
      { mat: glassMat, base: 0.42 },
      { mat: edgeMat, base: 0.8 },
      { mat: accentEdgeMat, base: 0.94 },
      { mat: subtleEdgeMat, base: 0.24 },
      { mat: mistMat, base: 0.38 },
      { mat: glowMat, base: 0.16 },
    ];
    const shaderFades: ShaderFadeEntry[] = [
      { mat: fx.grid, base: 0.42 },
      { mat: fx.avenue, base: 0.52 },
      { mat: fx.platform, base: 0.55 },
    ];
    void seed;
    return {
      fillMat, accentFillMat, roofMat, waterMat, terracottaMat, brickMat, concreteMat, foliageMat, glassMat,
      edgeMat, accentEdgeMat, subtleEdgeMat, mistMat, glowMat, fx, fades, shaderFades,
    };
  };

  for (let i = 1; i < CITIES.length; i++) {
    const radius = CITY_RADIUS[CITIES[i].id];
    const cityMats = createCityMaterials(radius, 500 + i * 31);
    const cityIlluminables: IlluminableEntry[] = [];
    const cityUpdaters: CityUpdater[] = [];
    const ctx: WaypointBuildContext = {
      cityWorldPos: waypointPositions[i],
      scale: CITY_SCALE,
      illuminables: cityIlluminables,
      mats: {
        ...mats,
        fillMat: cityMats.fillMat,
        accentFillMat: cityMats.accentFillMat,
        roofMat: cityMats.roofMat,
        waterMat: cityMats.waterMat,
        terracottaMat: cityMats.terracottaMat,
        brickMat: cityMats.brickMat,
        concreteMat: cityMats.concreteMat,
        foliageMat: cityMats.foliageMat,
        glassMat: cityMats.glassMat,
        edgeMat: cityMats.edgeMat,
        accentEdgeMat: cityMats.accentEdgeMat,
        subtleEdgeMat: cityMats.subtleEdgeMat,
        glowMat: cityMats.glowMat,
      },
      pal,
      fx: cityMats.fx,
      updaters: cityUpdaters,
      fades: cityMats.fades,
      shaderFades: cityMats.shaderFades,
      radius,
    };
    const cityGroup = buildCityGroup(CITIES[i].id, i, ctx, cityMats.mistMat);
    cityGroup.scale.setScalar(CITY_SCALE);
    cityGroup.position.copy(waypointPositions[i]);
    scene.add(cityGroup);
    cityEntries.push({ group: cityGroup, mats: cityMats, illuminables: cityIlluminables, updaters: cityUpdaters });
    for (const item of cityIlluminables) illuminables.push(item);
  }

  const starTexture = makeStarTexture();
  const buildStarLayer = (count: number, size: number, color: number, baseOpacity: number, seed: number) => {
    const positions = new Float32Array(count * 3);
    const rand = mulberry32(seed);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 320;
      positions[i * 3 + 1] = 45 + rand() * 170;
      positions[i * 3 + 2] = 15 + rand() * 155;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({ color, map: starTexture, size, transparent: true, opacity: baseOpacity, depthWrite: false, sizeAttenuation: true });
    const pts = new THREE.Points(geo, mat);
    scene.add(pts);
    return { pts, mat, baseOpacity };
  };

  const starLayerSmall = buildStarLayer(460, 0.72, pal.starPrimary, 0.76, 42);
  const starLayerBright = buildStarLayer(190, 1.32, pal.starBright, 0.92, 1337);

  const cloudTexture = makeCloudTexture();
  const cloudRand = mulberry32(808);
  const clouds: CloudEntry[] = [];
  for (let i = 0; i < 34; i++) {
    const baseOpacityDark = 0.05 + cloudRand() * 0.05;
    const baseOpacityLight = 0.16 + cloudRand() * 0.1;
    const cMat = new THREE.SpriteMaterial({ map: cloudTexture, color: pal.cloudTint, transparent: true, opacity: 0, depthWrite: false });
    const sprite = new THREE.Sprite(cMat);
    const sx = 20 + cloudRand() * 24;
    const sy = 8 + cloudRand() * 9;
    const baseY = 6.5 + cloudRand() * 17.5;
    sprite.scale.set(sx, sy, 1);
    sprite.position.set((cloudRand() - 0.5) * 124, baseY, 35 - cloudRand() * 435);
    scene.add(sprite);
    clouds.push({
      sprite, mat: cMat, baseOpacityDark, baseOpacityLight,
      speedX: (cloudRand() > 0.5 ? 1 : -1) * (0.045 + cloudRand() * 0.075),
      speedZ: 0.055 + cloudRand() * 0.1,
      baseY, bobPhase: cloudRand() * Math.PI * 2,
    });
  }

  scene.add(camera);
  const cloudCurtainGroup = new THREE.Group();
  camera.add(cloudCurtainGroup);
  interface CurtainCloud {
    sprite: THREE.Sprite;
    mat: THREE.SpriteMaterial;
    dir: -1 | 1;
    baseY: number;
    baseZ: number;
    baseW: number;
    baseH: number;
    closedXOffset: number;
    openXOffset: number;
    darkOp: number;
    lightOp: number;
    darkHex: number;
    lightHex: number;
    driftPhase: number;
  }
  const curtainRand = mulberry32(2026);
  const curtainClouds: CurtainCloud[] = [];
  for (let i = 0; i < 18; i++) {
    const dir: -1 | 1 = i % 2 === 0 ? -1 : 1;
    const alt = i % 4 < 2;
    const darkHex = alt ? 0x1b304d : 0x365b85;
    const lightHex = alt ? 0xffffff : 0xeef4fb;
    const darkOp = 0.42 + curtainRand() * 0.2;
    const lightOp = 0.62 + curtainRand() * 0.22;
    const cMat = new THREE.SpriteMaterial({ map: cloudTexture, color: isDark() ? darkHex : lightHex, transparent: true, opacity: 0, depthWrite: false });
    const sprite = new THREE.Sprite(cMat);
    const baseW = 16 + curtainRand() * 12;
    const baseH = 8 + curtainRand() * 6;
    const baseY = -6.2 + (Math.floor(i / 2) / 8) * 12.4 + (curtainRand() - 0.5) * 1.8;
    const baseZ = -12 - curtainRand() * 9;
    sprite.scale.set(baseW, baseH, 1);
    cloudCurtainGroup.add(sprite);
    curtainClouds.push({
      sprite, mat: cMat, dir, baseY, baseZ, baseW, baseH,
      closedXOffset: 1.4 + curtainRand() * 4.4,
      openXOffset: 20 + curtainRand() * 7,
      darkOp, lightOp, darkHex, lightHex,
      driftPhase: curtainRand() * Math.PI * 2,
    });
  }

  // Distinct vantage per city: distance, elevation, azimuth and focal height tuned to its skyline
  const camPoints: THREE.Vector3[] = waypointPositions.map((p, i) => {
    if (i === 0) return new THREE.Vector3(10, 118.5, 206);
    const view = CITY_VIEWS[CITIES[i].id];
    const lateralSign = CITIES[i].side === 'right' ? -1 : 1;
    const offset = new THREE.Vector3(lateralSign * view.lateral, view.height, view.dist);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), view.azimuth);
    return p.clone().add(offset);
  });
  const lookPoints: THREE.Vector3[] = waypointPositions.map((p, i) =>
    i === 0
      ? new THREE.Vector3(0.5, 118.5, 175)
      : new THREE.Vector3(p.x, CITY_VIEWS[CITIES[i].id].lookY, p.z - 1)
  );

  const applyTheme = () => {
    const dark = isDark();
    pal = dark ? DARK_PALETTE : LIGHT_PALETTE;
    if (scene.fog instanceof THREE.FogExp2) scene.fog.color.setHex(pal.fog);
    ambientLight.color.setHex(pal.ambient);
    ambientLight.intensity = pal.ambientIntensity;
    hemiLight.color.setHex(pal.hemiSky);
    hemiLight.groundColor.setHex(pal.hemiGround);
    hemiLight.intensity = pal.hemiIntensity;
    dirLight.color.setHex(pal.dirLight);
    dirLight.intensity = pal.dirIntensity;
    fillDirLight.color.setHex(pal.fillDirLight);
    fillDirLight.intensity = pal.fillDirIntensity;

    const standardTargets: Array<[THREE.MeshStandardMaterial, number]> = [
      [mats.fillMat, pal.buildingBase],
      [mats.accentFillMat, pal.buildingAccent],
      [mats.roofMat, pal.roofBase],
      [mats.waterMat, pal.waterBase],
      [mats.terracottaMat, pal.terracotta],
      [mats.brickMat, pal.brick],
      [mats.concreteMat, pal.concrete],
      [mats.foliageMat, pal.foliage],
      [mats.glassMat, pal.glass],
    ];
    for (const [m, hex] of standardTargets) m.color.setHex(hex);
    mats.edgeMat.color.setHex(pal.edgePrimary);
    mats.accentEdgeMat.color.setHex(pal.edgeAccent);
    mats.subtleEdgeMat.color.setHex(pal.edgeSubtle);
    mats.subtleEdgeMat.opacity = dark ? 0.24 : 0.42;

    for (const ce of cityEntries) {
      ce.mats.fillMat.color.setHex(pal.buildingBase);
      ce.mats.accentFillMat.color.setHex(pal.buildingAccent);
      ce.mats.roofMat.color.setHex(pal.roofBase);
      ce.mats.waterMat.color.setHex(pal.waterBase);
      ce.mats.terracottaMat.color.setHex(pal.terracotta);
      ce.mats.brickMat.color.setHex(pal.brick);
      ce.mats.concreteMat.color.setHex(pal.concrete);
      ce.mats.foliageMat.color.setHex(pal.foliage);
      ce.mats.glassMat.color.setHex(pal.glass);
      ce.mats.edgeMat.color.setHex(pal.edgePrimary);
      ce.mats.accentEdgeMat.color.setHex(pal.edgeAccent);
      ce.mats.subtleEdgeMat.color.setHex(pal.edgeSubtle);
      ce.mats.subtleEdgeMat.opacity = dark ? 0.24 : 0.42;
      ce.mats.mistMat.color.setHex(pal.fog);
      ce.mats.glowMat.color.setHex(pal.edgePrimary);
      for (const sf of ce.mats.shaderFades) {
        const role = sf.mat.userData.role as string;
        const u = sf.mat.uniforms;
        if (role === 'grid') (u.uColor.value as THREE.Color).setHex(pal.edgeSubtle);
        else if (role === 'avenue') (u.uColor.value as THREE.Color).setHex(pal.edgePrimary);
        else if (role === 'rim') (u.uColor.value as THREE.Color).setHex(pal.edgeAccent);
        else if (role === 'fragments') (u.uColor.value as THREE.Color).setHex(pal.edgeAccent);
        else if (role === 'platform') {
          (u.uColor.value as THREE.Color).setHex(pal.groundBase);
          (u.uEdgeColor.value as THREE.Color).setHex(pal.edgePrimary);
        } else if (role === 'skirt') {
          (u.uColor.value as THREE.Color).setHex(pal.concrete);
          (u.uEdgeColor.value as THREE.Color).setHex(pal.edgePrimary);
        } else if (role === 'sea') {
          (u.uColor.value as THREE.Color).setHex(pal.waterBase);
          (u.uEdgeColor.value as THREE.Color).setHex(pal.edgePrimary);
        }
      }
    }
    for (const cc of curtainClouds) cc.mat.color.setHex(dark ? cc.darkHex : cc.lightHex);
    mats.goldMat.color.setHex(pal.goldFoil);
    mats.goldMat.emissive.setHex(pal.goldFoil);
    mats.goldMat.metalness = dark ? 0.84 : 0.4;
    mats.goldMat.emissiveIntensity = dark ? 0.14 : 0.24;
    mats.solarMat.color.setHex(pal.solarPanel);
    mats.solarMat.emissive.setHex(pal.solarGrid);
    mats.solarGridMat.color.setHex(pal.solarGrid);
    mats.dishMat.color.setHex(pal.dish);
    mats.asteroidMat.color.setHex(pal.asteroid);
    mats.telemetryDashMat.color.setHex(pal.edgeAccent);
    mats.telemetryDashMat.opacity = dark ? 0.54 : 0.68;
    starLayerSmall.mat.color.setHex(pal.starPrimary);
    starLayerBright.mat.color.setHex(pal.starBright);
    for (const c of clouds) c.mat.color.setHex(pal.cloudTint);
    for (const entry of illuminables) {
      if (entry.kind === 'gold') {
        entry.material.color.setHex(pal.goldFoil);
        entry.material.emissive.setHex(pal.goldFoil);
      } else if (entry.kind === 'solar') {
        entry.material.color.setHex(pal.solarPanel);
        entry.material.emissive.setHex(pal.solarGrid);
      } else if (entry.kind === 'window') {
        entry.material.color.setHex(pal.windowEmissive);
        entry.material.emissive.setHex(pal.windowEmissive);
      } else if (entry.kind === 'beacon') {
        entry.material.color.setHex(pal.beacon);
        entry.material.emissive.setHex(pal.beacon);
      } else if (entry.kind === 'accent') {
        entry.material.color.setHex(pal.buildingAccent);
        entry.material.emissive.setHex(dark ? pal.edgeAccent : pal.windowEmissive);
      } else {
        entry.material.color.setHex(pal.buildingBase);
        entry.material.emissive.setHex(dark ? pal.edgePrimary : pal.windowEmissive);
      }
    }
  };

  let viewW = 1;
  let viewH = 1;
  let currentSideBias = 1;
  let currentOffsetFrac = 0.21;

  const updateFrustumOffset = (bias: number, frac: number) => {
    if (viewW >= 1100) {
      camera.setViewOffset(viewW, viewH, -bias * frac * viewW, 0, viewW, viewH);
    } else {
      camera.clearViewOffset();
    }
  };

  const resize = () => {
    viewW = Math.max(1, window.innerWidth);
    viewH = Math.max(1, window.innerHeight);
    camera.aspect = viewW / viewH;
    camera.fov = viewW < 640 ? 54 : 46;
    updateFrustumOffset(currentSideBias, currentOffsetFrac);
    camera.updateProjectionMatrix();
    renderer.setSize(viewW, viewH, false);
  };
  resize();

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resize();
      renderFrame(Math.max(0, (performance.now() - startTime) * 0.001));
    }, 80);
  }, { passive: true });

  const pointerNDC = new THREE.Vector2(0.42, 0.08);
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  let yaw = 0;
  let pitch = 0;

  window.addEventListener('pointerdown', (ev) => {
    if (window.innerWidth < 1100) return;
    const t = ev.target as HTMLElement | null;
    if (t?.closest('a, button, input, select, textarea, .card, .flight-hud, header, footer')) return;
    isDragging = true;
    lastX = ev.clientX;
    lastY = ev.clientY;
  });

  window.addEventListener('pointermove', (ev) => {
    pointerNDC.x = (ev.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    pointerNDC.y = -(ev.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
    if (isDragging) {
      const dx = ev.clientX - lastX;
      const dy = ev.clientY - lastY;
      lastX = ev.clientX;
      lastY = ev.clientY;
      targetYaw = Math.max(-0.9, Math.min(0.9, targetYaw - dx * 0.0055));
      targetPitch = Math.max(-0.22, Math.min(0.28, targetPitch + dy * 0.0038));
    } else {
      targetYaw = THREE.MathUtils.lerp(targetYaw, pointerNDC.x * 0.12, 0.045);
      targetPitch = THREE.MathUtils.lerp(targetPitch, -pointerNDC.y * 0.06, 0.045);
    }
  }, { passive: true });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  let currentT = computeScrollTargetT();
  let targetT = currentT;
  const maxIdx = Math.max(1, CITIES.length - 1);
  const startTime = performance.now();
  let lastElapsed = 0;

  const renderFrame = (elapsedSec: number) => {
    const safeElapsed = Math.max(0, Number.isFinite(elapsedSec) ? elapsedSec : 0);
    const dt = Math.min(0.08, Math.max(0, safeElapsed - lastElapsed));
    lastElapsed = safeElapsed;

    const safeT = Math.max(0, Math.min(maxIdx, Number.isFinite(currentT) ? currentT : 0));

    const i0 = Math.floor(safeT);
    const i1 = Math.min(maxIdx, i0 + 1);
    const f = safeT - i0;
    const s0 = CITIES[i0].side === 'right' ? 1 : -1;
    const s1 = CITIES[i1].side === 'right' ? 1 : -1;
    const smoothF = f * f * (3 - 2 * f);
    const targetBias = s0 + (s1 - s0) * smoothF;
    const targetOffsetFrac = THREE.MathUtils.lerp(0.21, 0.23, smoothstep(0, 1, safeT));
    currentSideBias += (targetBias - currentSideBias) * 0.14;
    currentOffsetFrac += (targetOffsetFrac - currentOffsetFrac) * 0.14;
    updateFrustumOffset(currentSideBias, currentOffsetFrac);

    const look = new THREE.Vector3().lerpVectors(lookPoints[i0], lookPoints[i1], smoothF);
    const camBase = new THREE.Vector3().lerpVectors(camPoints[i0], camPoints[i1], smoothF);
    const arcLift = safeT > 0.8 ? Math.sin(f * Math.PI) * 4.8 : 0;

    const offset = camBase.clone().sub(look);
    const driftYaw = motionPaused ? 0 : Math.sin(safeElapsed * 0.18) * 0.08;
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw + driftYaw);
    if (safeT > 0.65) {
      offset.y = Math.max(8, offset.y + arcLift + pitch * 14);
    } else {
      offset.y += pitch * 6;
    }

    camera.position.copy(look).add(offset);
    camera.lookAt(look);
    camera.updateMatrixWorld();

    const spaceFade = 1 - smoothstep(0.15, 0.95, safeT);
    const dark = isDark();
    const twinkleA = motionPaused ? 1 : 0.88 + Math.sin(safeElapsed * 1.4) * 0.12;
    const twinkleB = motionPaused ? 1 : 0.82 + Math.cos(safeElapsed * 2.1) * 0.18;
    const starThemeScale = dark ? 1 : 0.35;
    starLayerSmall.mat.opacity = starLayerSmall.baseOpacity * spaceFade * twinkleA * starThemeScale;
    starLayerBright.mat.opacity = starLayerBright.baseOpacity * spaceFade * twinkleB * starThemeScale;
    starLayerSmall.pts.visible = spaceFade > 0.01;
    starLayerBright.pts.visible = spaceFade > 0.01;

    const cloudFade = smoothstep(0.25, 0.85, safeT);
    const scrollCloudShift = (safeT - 1) * 0.35;
    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      c.sprite.visible = cloudFade > 0.01;
      if (!c.sprite.visible) continue;
      if (!motionPaused && dt > 0) {
        c.sprite.position.x += c.speedX * dt * 16;
        c.sprite.position.z += c.speedZ * dt * 18;
        if (c.sprite.position.x > 72) c.sprite.position.x = -72;
        if (c.sprite.position.x < -72) c.sprite.position.x = 72;
        if (c.sprite.position.z > 40) c.sprite.position.z = -405;
      }
      c.sprite.position.y =
        c.baseY + (motionPaused ? 0 : Math.sin(safeElapsed * 0.32 + c.bobPhase) * 0.6) - scrollCloudShift * 0.2;
      const baseOp = dark ? c.baseOpacityDark : c.baseOpacityLight;
      c.mat.opacity = baseOp * cloudFade;
    }

    heraObj.group.visible = safeT < 0.95;
    for (let i = 0; i < cityEntries.length; i++) {
      const cityIdx = i + 1;
      const entry = cityEntries[i];
      const distT = Math.abs(safeT - cityIdx);
      const presence = 1 - smoothstep(0.16, 0.72, distT);
      const rise = presence * presence * (3 - 2 * presence);
      entry.group.visible = presence > 0.01;
      if (!entry.group.visible) continue;
      entry.group.scale.set(CITY_SCALE, CITY_SCALE * (0.04 + 0.96 * rise), CITY_SCALE);
      entry.group.position.y = waypointPositions[cityIdx].y - 2.6 * (1 - rise);
      for (const fd of entry.mats.fades) fd.mat.opacity = fd.base * rise;
      for (const sf of entry.mats.shaderFades) {
        sf.mat.uniforms.uOpacity.value = sf.base * rise;
        if (!motionPaused && sf.mat.uniforms.uTime) sf.mat.uniforms.uTime.value = safeElapsed;
      }
      for (let k = 0; k < entry.illuminables.length; k++) {
        entry.illuminables[k].material.opacity = 0.9 * rise;
      }
      for (const updater of entry.updaters) updater(safeElapsed, dt, motionPaused);
    }

    const betweenWave = Math.sin(f * Math.PI);
    const atmoMask = smoothstep(0.22, 0.58, safeT);
    const cover = smoothstep(0.1, 0.9, betweenWave) * atmoMask;
    cloudCurtainGroup.visible = cover > 0.01;
    if (cloudCurtainGroup.visible) {
      for (let i = 0; i < curtainClouds.length; i++) {
        const cc = curtainClouds[i];
        const xOff = THREE.MathUtils.lerp(cc.openXOffset, cc.closedXOffset, cover);
        const driftX = motionPaused ? 0 : Math.sin(safeElapsed * 0.38 + cc.driftPhase) * 0.9;
        const driftY = motionPaused ? 0 : Math.cos(safeElapsed * 0.3 + cc.driftPhase) * 0.35;
        cc.sprite.position.set(cc.dir * xOff + driftX, cc.baseY + driftY, cc.baseZ);
        const sMul = 0.82 + 0.45 * cover;
        cc.sprite.scale.set(cc.baseW * sMul, cc.baseH * sMul, 1);
        cc.mat.opacity = (dark ? cc.darkOp : cc.lightOp) * cover;
      }
    }

    {
      const orbT = motionPaused ? 0 : safeElapsed;
      heraObj.craft.rotation.y = -0.46 + (motionPaused ? 0 : Math.sin(orbT * 0.2) * 0.08);
      heraObj.craft.position.y = -0.5 + (motionPaused ? 0 : Math.sin(orbT * 0.52) * 0.45);

      heraObj.cubesats.forEach((cs, idx) => {
        const d = cs.userData as {
          centerX: number; centerY: number; centerZ: number;
          radiusX: number; radiusY: number; radiusZ: number;
          angle: number; speed: number;
        };
        const a = d.angle + orbT * d.speed;
        cs.position.set(
          d.centerX + Math.cos(a) * d.radiusX,
          d.centerY + Math.sin(a * 1.15) * d.radiusY,
          d.centerZ + Math.sin(a) * d.radiusZ
        );
        cs.rotation.y = -a * 0.8;
        const posAttr = satLinkLines[idx].geometry.getAttribute('position') as THREE.BufferAttribute;
        posAttr.setXYZ(0, heraObj.craft.position.x, heraObj.craft.position.y + 0.3, heraObj.craft.position.z);
        posAttr.setXYZ(1, cs.position.x, cs.position.y, cs.position.z);
        posAttr.needsUpdate = true;
        satLinkLines[idx].computeLineDistances();
      });

      const dAng = orbT * 0.24;
      heraObj.dimorphos.position.set(
        heraObj.didymosCenter.x + Math.cos(dAng + 2.95) * 5.8,
        heraObj.didymosCenter.y + Math.sin(dAng + 2.95) * 1.35,
        heraObj.didymosCenter.z + Math.sin(dAng + 2.95) * 5.8
      );
      heraObj.dimorphos.rotation.y = orbT * 0.38;
      heraObj.didymos.rotation.y = orbT * 0.14;

      const altPos = heraObj.altimeterLine.geometry.getAttribute('position') as THREE.BufferAttribute;
      altPos.setXYZ(0, heraObj.craft.position.x + 0.8, heraObj.craft.position.y + 1.5, heraObj.craft.position.z - 0.5);
      altPos.setXYZ(1, heraObj.dimorphos.position.x, heraObj.dimorphos.position.y, heraObj.dimorphos.position.z);
      altPos.needsUpdate = true;
      heraObj.altimeterLine.computeLineDistances();

      heraObj.waveRings.forEach((rm, idx) => {
        const phase = ((motionPaused ? 0.18 : orbT * 0.56) + idx * 0.33) % 1;
        rm.position.z = 2.9 + phase * 5.0;
        const sc = 0.72 + phase * 1.75;
        rm.scale.set(sc, sc, 1);
        (rm.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.38;
      });
    }

    renderer.render(scene, camera);
  };

  setActiveCity(Math.round(currentT));
  syncPauseUI();
  renderFrame(0);

  window.addEventListener('scroll', () => {
    targetT = computeScrollTargetT();
    setActiveCity(Math.round(targetT));
    if (motionPaused) {
      currentT = targetT;
      renderFrame(lastElapsed);
    }
  }, { passive: true });

  if (colorMeta) {
    new MutationObserver(() => {
      applyTheme();
      renderFrame(Math.max(0, (performance.now() - startTime) * 0.001));
    }).observe(colorMeta, { attributes: true, attributeFilter: ['content'] });
  }
  darkQuery.addEventListener('change', () => {
    applyTheme();
    renderFrame(Math.max(0, (performance.now() - startTime) * 0.001));
  });
  reducedQuery.addEventListener('change', () => {
    motionPaused = reducedQuery.matches;
    syncPauseUI();
    renderFrame(lastElapsed);
  });

  const animate = (now: number) => {
    requestAnimationFrame(animate);
    const elapsed = Math.max(0, (now - startTime) * 0.001);
    if (motionPaused && !isDragging) return;
    targetT = computeScrollTargetT();
    currentT += (targetT - currentT) * 0.085;
    yaw += (targetYaw - yaw) * 0.08;
    pitch += (targetPitch - pitch) * 0.08;
    setActiveCity(Math.round(currentT));
    renderFrame(elapsed);
  };
  requestAnimationFrame(animate);
}


/* ==========================================================================
   City Design Style Showcase (/city-lab/)
   Reuses exact buildCityGroup() + dissolving ground shader across 4 presets.
   ========================================================================== */

export type CityDesignPresetId = 'colorful' | 'translucent' | 'obsidian-neon' | 'frosted-mono';

export interface CityDesignPreset {
  id: CityDesignPresetId;
  code: string;
  label: string;
  summary: string;
}

export const CITY_DESIGN_PRESETS: CityDesignPreset[] = [
  {
    id: 'colorful',
    code: 'VAR-01',
    label: 'Full Architectural Color',
    summary: 'Rich multi-material palette (steel-blue, terracotta, brick, foliage, water) dissolving into mist.',
  },
  {
    id: 'translucent',
    code: 'VAR-02',
    label: 'Translucent Crystal & Glass',
    summary: 'See-through tinted volumes in ice-cyan, teal, warm amber, and violet with luminous structural edges.',
  },
  {
    id: 'obsidian-neon',
    code: 'VAR-03',
    label: 'Black & Neon',
    summary: 'Matte obsidian charcoal solids framed by high-contrast electric cyan, emerald, and magenta neon edges.',
  },
  {
    id: 'frosted-mono',
    code: 'VAR-04',
    label: 'Frosted Monochrome Blueprint',
    summary: 'Quiet translucent smoky-slate and ice-white glass with single-accent silver-cyan wireframe lines.',
  },
];

interface ShowcasePalette {
  bgFog: number;
  ambient: number;
  ambientInt: number;
  hemiSky: number;
  hemiGround: number;
  hemiInt: number;
  keyColor: number;
  keyInt: number;
  fillColor: number;
  fillInt: number;
  fillMat: number;
  accentFill: number;
  roof: number;
  water: number;
  terracotta: number;
  brick: number;
  concrete: number;
  foliage: number;
  glass: number;
  edgePrimary: number;
  edgeAccent: number;
  edgeSubtle: number;
  windowEmissive: number;
  groundBase: number;
  groundEdge: number;
  mistColor: number;
  glowColor: number;
  glowOpacity: number;
  opacityFill: number;
  opacityAccent: number;
  opacityRoof: number;
  opacityWater: number;
  opacityTerracotta: number;
  opacityBrick: number;
  opacityConcrete: number;
  opacityFoliage: number;
  opacityGlass: number;
  depthWrite: boolean;
  edgeOpacity: number;
  accentEdgeOpacity: number;
  subtleEdgeOpacity: number;
  metalness: number;
  roughness: number;
  emissiveBoost: number;
  neonRim?: boolean;
}

function getShowcasePalette(preset: CityDesignPresetId, dark: boolean): ShowcasePalette {
  if (preset === 'translucent') {
    return dark
      ? {
          bgFog: 0x070b12,
          ambient: 0x4b7cb5, ambientInt: 1.05,
          hemiSky: 0x93c5fd, hemiGround: 0x0f1f36, hemiInt: 0.9,
          keyColor: 0xe0f2fe, keyInt: 1.15,
          fillColor: 0x5eead4, fillInt: 0.72,
          fillMat: 0x38bdf8, accentFill: 0x2dd4bf, roof: 0x7dd3fc, water: 0x0ea5e9,
          terracotta: 0xfbbf24, brick: 0xa78bfa, concrete: 0x94a3b8, foliage: 0x34d399, glass: 0xe0f2fe,
          edgePrimary: 0x7dd3fc, edgeAccent: 0x5eead4, edgeSubtle: 0x38bdf8,
          windowEmissive: 0x7dd3fc,
          groundBase: 0x0f2540, groundEdge: 0x38bdf8, mistColor: 0x0b192c, glowColor: 0x38bdf8, glowOpacity: 0.14,
          opacityFill: 0.25, opacityAccent: 0.34, opacityRoof: 0.32, opacityWater: 0.36,
          opacityTerracotta: 0.32, opacityBrick: 0.28, opacityConcrete: 0.24, opacityFoliage: 0.32, opacityGlass: 0.22,
          depthWrite: false, edgeOpacity: 0.86, accentEdgeOpacity: 0.96, subtleEdgeOpacity: 0.34,
          metalness: 0.28, roughness: 0.2, emissiveBoost: 0.24,
        }
      : {
          bgFog: 0xedf2f7,
          ambient: 0xffffff, ambientInt: 1.05,
          hemiSky: 0xffffff, hemiGround: 0xcbd5e1, hemiInt: 0.95,
          keyColor: 0xf0f9ff, keyInt: 0.92,
          fillColor: 0x7dd3fc, fillInt: 0.48,
          fillMat: 0x0284c7, accentFill: 0x0d9488, roof: 0x38bdf8, water: 0x0369a1,
          terracotta: 0xd97706, brick: 0x7c3aed, concrete: 0x64748b, foliage: 0x059669, glass: 0x0ea5e9,
          edgePrimary: 0x0369a1, edgeAccent: 0x0f766e, edgeSubtle: 0x0284c7,
          windowEmissive: 0x0284c7,
          groundBase: 0xdbeafe, groundEdge: 0x0284c7, mistColor: 0xeaf2fb, glowColor: 0x38bdf8, glowOpacity: 0.1,
          opacityFill: 0.22, opacityAccent: 0.32, opacityRoof: 0.28, opacityWater: 0.34,
          opacityTerracotta: 0.32, opacityBrick: 0.28, opacityConcrete: 0.2, opacityFoliage: 0.3, opacityGlass: 0.2,
          depthWrite: false, edgeOpacity: 0.78, accentEdgeOpacity: 0.92, subtleEdgeOpacity: 0.26,
          metalness: 0.15, roughness: 0.24, emissiveBoost: 0.08,
        };
  }

  if (preset === 'obsidian-neon') {
    return dark
      ? {
          bgFog: 0x05070b,
          ambient: 0x111827, ambientInt: 0.75,
          hemiSky: 0x1e293b, hemiGround: 0x020617, hemiInt: 0.5,
          keyColor: 0x38bdf8, keyInt: 0.82,
          fillColor: 0xff2e93, fillInt: 0.48,
          fillMat: 0x080c14, accentFill: 0x0b101b, roof: 0x0d1320, water: 0x051824,
          terracotta: 0x160916, brick: 0x140814, concrete: 0x0a0f18, foliage: 0x041a13, glass: 0x051c24,
          edgePrimary: 0x00f5ff, edgeAccent: 0x00ff9d, edgeSubtle: 0x007799,
          windowEmissive: 0xffb703,
          groundBase: 0x05070d, groundEdge: 0x00f5ff, mistColor: 0x04070d, glowColor: 0x00f5ff, glowOpacity: 0.2,
          opacityFill: 0.94, opacityAccent: 0.95, opacityRoof: 0.96, opacityWater: 0.86,
          opacityTerracotta: 0.94, opacityBrick: 0.94, opacityConcrete: 0.94, opacityFoliage: 0.92, opacityGlass: 0.52,
          depthWrite: true, edgeOpacity: 0.96, accentEdgeOpacity: 1.0, subtleEdgeOpacity: 0.42,
          metalness: 0.22, roughness: 0.78, emissiveBoost: 0.02, neonRim: true,
        }
      : {
          bgFog: 0x0b1018,
          ambient: 0x1e293b, ambientInt: 0.82,
          hemiSky: 0x334155, hemiGround: 0x090d16, hemiInt: 0.6,
          keyColor: 0x7dd3fc, keyInt: 0.88,
          fillColor: 0xff2e93, fillInt: 0.5,
          fillMat: 0x0c111b, accentFill: 0x111827, roof: 0x141b29, water: 0x072030,
          terracotta: 0x1f0c20, brick: 0x1b0b1c, concrete: 0x101622, foliage: 0x07261c, glass: 0x082633,
          edgePrimary: 0x00f5ff, edgeAccent: 0x00ff9d, edgeSubtle: 0x0ea5e9,
          windowEmissive: 0xffb703,
          groundBase: 0x090d16, groundEdge: 0x00f5ff, mistColor: 0x070a12, glowColor: 0x00f5ff, glowOpacity: 0.22,
          opacityFill: 0.94, opacityAccent: 0.95, opacityRoof: 0.96, opacityWater: 0.86,
          opacityTerracotta: 0.94, opacityBrick: 0.94, opacityConcrete: 0.94, opacityFoliage: 0.92, opacityGlass: 0.52,
          depthWrite: true, edgeOpacity: 0.96, accentEdgeOpacity: 1.0, subtleEdgeOpacity: 0.44,
          metalness: 0.22, roughness: 0.76, emissiveBoost: 0.02, neonRim: true,
        };
  }

  if (preset === 'frosted-mono') {
    return dark
      ? {
          bgFog: 0x070b12,
          ambient: 0x64748b, ambientInt: 1.0,
          hemiSky: 0xe2e8f0, hemiGround: 0x0f172a, hemiInt: 0.85,
          keyColor: 0xf1f5f9, keyInt: 1.05,
          fillColor: 0x94a3b8, fillInt: 0.58,
          fillMat: 0x94a3b8, accentFill: 0xcbd5e1, roof: 0xe2e8f0, water: 0x475569,
          terracotta: 0xcbd5e1, brick: 0x94a3b8, concrete: 0x64748b, foliage: 0x94a3b8, glass: 0xf8fafc,
          edgePrimary: 0xcbd5e1, edgeAccent: 0x7dd3fc, edgeSubtle: 0x64748b,
          windowEmissive: 0xe2e8f0,
          groundBase: 0x1e293b, groundEdge: 0x94a3b8, mistColor: 0x0f172a, glowColor: 0x94a3b8, glowOpacity: 0.1,
          opacityFill: 0.34, opacityAccent: 0.42, opacityRoof: 0.44, opacityWater: 0.38,
          opacityTerracotta: 0.4, opacityBrick: 0.36, opacityConcrete: 0.34, opacityFoliage: 0.34, opacityGlass: 0.28,
          depthWrite: false, edgeOpacity: 0.68, accentEdgeOpacity: 0.88, subtleEdgeOpacity: 0.28,
          metalness: 0.2, roughness: 0.42, emissiveBoost: 0.1,
        }
      : {
          bgFog: 0xedf2f7,
          ambient: 0xffffff, ambientInt: 1.0,
          hemiSky: 0xffffff, hemiGround: 0x94a3b8, hemiInt: 0.9,
          keyColor: 0xffffff, keyInt: 0.9,
          fillColor: 0x94a3b8, fillInt: 0.45,
          fillMat: 0x64748b, accentFill: 0x475569, roof: 0x94a3b8, water: 0x475569,
          terracotta: 0x475569, brick: 0x64748b, concrete: 0x94a3b8, foliage: 0x64748b, glass: 0xcbd5e1,
          edgePrimary: 0x334155, edgeAccent: 0x0369a1, edgeSubtle: 0x94a3b8,
          windowEmissive: 0x334155,
          groundBase: 0xe2e8f0, groundEdge: 0x64748b, mistColor: 0xedf2f7, glowColor: 0x94a3b8, glowOpacity: 0.08,
          opacityFill: 0.34, opacityAccent: 0.44, opacityRoof: 0.42, opacityWater: 0.38,
          opacityTerracotta: 0.4, opacityBrick: 0.36, opacityConcrete: 0.32, opacityFoliage: 0.32, opacityGlass: 0.28,
          depthWrite: false, edgeOpacity: 0.64, accentEdgeOpacity: 0.86, subtleEdgeOpacity: 0.24,
          metalness: 0.12, roughness: 0.5, emissiveBoost: 0.04,
        };
  }

  // 'colorful' — full architectural palette
  const base = dark ? DARK_PALETTE : LIGHT_PALETTE;
  return {
    bgFog: base.fog,
    ambient: base.ambient, ambientInt: base.ambientIntensity,
    hemiSky: base.hemiSky, hemiGround: base.hemiGround, hemiInt: base.hemiIntensity,
    keyColor: base.dirLight, keyInt: base.dirIntensity,
    fillColor: base.fillDirLight, fillInt: base.fillDirIntensity,
    fillMat: base.buildingBase, accentFill: base.buildingAccent, roof: base.roofBase, water: base.waterBase,
    terracotta: base.terracotta, brick: base.brick, concrete: base.concrete, foliage: base.foliage, glass: base.glass,
    edgePrimary: base.edgePrimary, edgeAccent: base.edgeAccent, edgeSubtle: base.edgeSubtle,
    windowEmissive: base.windowEmissive,
    groundBase: base.groundBase, groundEdge: base.edgePrimary, mistColor: base.fog, glowColor: base.edgePrimary, glowOpacity: 0.16,
    opacityFill: 0.9, opacityAccent: 0.93, opacityRoof: 0.94, opacityWater: 0.72,
    opacityTerracotta: 0.94, opacityBrick: 0.94, opacityConcrete: 0.92, opacityFoliage: 0.92, opacityGlass: 0.42,
    depthWrite: true, edgeOpacity: 0.8, accentEdgeOpacity: 0.94, subtleEdgeOpacity: 0.24,
    metalness: 0.32, roughness: 0.56, emissiveBoost: 0.08,
  };
}

export function initCityStyleShowcase(containerSelector = '[data-style-preset]'): void {
  const slots = Array.from(document.querySelectorAll<HTMLElement>(containerSelector));
  if (!slots.length) return;

  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const colorMeta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const cityBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lab-city]'));
  const toggleBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lab-toggle]'));
  const finishBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lab-finish]'));
  const quickBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lab-quick]'));
  const colorInputs = Array.from(document.querySelectorAll<HTMLInputElement>('[data-lab-color]'));
  const colorBadge = document.querySelector<HTMLElement>('[data-lab-color-badge]');
  const sliderInputs = Array.from(document.querySelectorAll<HTMLInputElement>('[data-lab-slider]'));
  const resetBtn = document.querySelector<HTMLButtonElement>('[data-lab-action="reset"]');
  const copyBtn = document.querySelector<HTMLButtonElement>('[data-lab-action="copy"]');

  const isDark = () => {
    const meta = colorMeta?.getAttribute('content');
    if (meta === 'dark') return true;
    if (meta === 'light') return false;
    return darkQuery.matches;
  };

  type SurfaceFinish = 'preset' | 'matte' | 'satin' | 'shiny' | 'metallic';
  const FINISH_PARAMS: Record<Exclude<SurfaceFinish, 'preset'>, { roughness: number; metalness: number }> = {
    matte: { roughness: 0.9, metalness: 0.04 },
    satin: { roughness: 0.44, metalness: 0.3 },
    shiny: { roughness: 0.1, metalness: 0.68 },
    metallic: { roughness: 0.2, metalness: 0.94 },
  };

  const DEFAULT_CUSTOM_COLORS = {
    primaryColor: '#38bdf8',
    accentColor: '#f59e0b',
    edgeColor: '#7dd3fc',
    groundColor: '#0c1728',
  };

  const studioState = {
    showEdges: true,
    showStreets: true,
    showGround: true,
    autoRotate: !reducedQuery.matches,
    finish: 'preset' as SurfaceFinish,
    opacityOverride: null as number | null,
    edgeOpacity: null as number | null,
    emissiveOverride: null as number | null,
    useCustomColors: false,
    primaryColor: DEFAULT_CUSTOM_COLORS.primaryColor,
    accentColor: DEFAULT_CUSTOM_COLORS.accentColor,
    edgeColor: DEFAULT_CUSTOM_COLORS.edgeColor,
    groundColor: DEFAULT_CUSTOM_COLORS.groundColor,
  };

  let activeCityId: CityId = 'milan';
  const baseMistTex = makeBaseMistTexture();

  interface BaseMatState {
    color: number;
    emissive: number;
    emissiveIntensity: number;
    opacity: number;
    roughness: number;
    metalness: number;
    depthWrite: boolean;
    transparent: boolean;
    role: 'primary' | 'accent' | 'window';
  }

  interface BaseLineState {
    color: number;
    opacity: number;
    isSubtle: boolean;
  }

  interface ViewportInstance {
    slot: HTMLElement;
    preset: CityDesignPresetId;
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    ambient: THREE.AmbientLight;
    hemi: THREE.HemisphereLight;
    key: THREE.DirectionalLight;
    fill: THREE.DirectionalLight;
    cityGroup: THREE.Group | null;
    updaters: CityUpdater[];
    shaderFades: ShaderFadeEntry[];
    mats: SharedMaterials | null;
    fx: CityFX | null;
    mistMat: THREE.MeshBasicMaterial | null;
    illuminables: IlluminableEntry[];
    neonEdgeMats: THREE.LineBasicMaterial[];
    basePalette: ShowcasePalette | null;
    baseMatStates: Map<THREE.MeshStandardMaterial, BaseMatState>;
    baseLineStates: Map<THREE.LineBasicMaterial | THREE.LineDashedMaterial, BaseLineState>;
    baseShaderOpacities: { grid: number; avenue: number; platform: number };
    baseMistOpacity: number;
    yaw: number;
    pitch: number;
    zoom: number;
    dragging: boolean;
    lastX: number;
    lastY: number;
  }

  const instances: ViewportInstance[] = [];

  const applyStudioOverrides = (inst: ViewportInstance) => {
    const { cityGroup, mats, fx, mistMat, basePalette, baseMatStates, baseLineStates, baseShaderOpacities } = inst;
    if (!cityGroup || !mats || !fx || !mistMat || !basePalette) return;

    // 1. Visibility toggles
    cityGroup.traverse((obj) => {
      const role = obj.userData.labRole as 'edge' | 'street' | 'ground' | undefined;
      if (role === 'edge') obj.visible = studioState.showEdges;
      else if (role === 'street') obj.visible = studioState.showStreets;
      else if (role === 'ground') obj.visible = studioState.showGround;
    });

    // 2. Surface finish, opacity/depthWrite, emissive, custom colors on MeshStandardMaterials
    const finishParams = studioState.finish === 'preset' ? null : FINISH_PARAMS[studioState.finish];
    for (const [mat, base] of baseMatStates) {
      if (finishParams) {
        mat.roughness = finishParams.roughness;
        mat.metalness = finishParams.metalness;
      } else {
        mat.roughness = base.roughness;
        mat.metalness = base.metalness;
      }

      const nextOpacity = studioState.opacityOverride !== null ? studioState.opacityOverride : base.opacity;
      const nextDepthWrite =
        studioState.opacityOverride !== null ? studioState.opacityOverride >= 0.85 : base.depthWrite;
      const nextTransparent = studioState.opacityOverride !== null ? studioState.opacityOverride < 0.995 : base.transparent;
      const needsFlagUpdate = mat.depthWrite !== nextDepthWrite || mat.transparent !== nextTransparent;
      mat.opacity = nextOpacity;
      mat.depthWrite = nextDepthWrite;
      mat.transparent = nextTransparent;

      if (studioState.useCustomColors) {
        const hex = base.role === 'primary' ? studioState.primaryColor : studioState.accentColor;
        mat.color.set(hex);
        if (base.emissive !== 0x000000 || (studioState.emissiveOverride !== null && studioState.emissiveOverride > 0)) {
          mat.emissive.set(hex);
        } else {
          mat.emissive.setHex(0x000000);
        }
      } else {
        mat.color.setHex(base.color);
        mat.emissive.setHex(base.emissive);
      }

      if (studioState.emissiveOverride !== null) {
        mat.emissiveIntensity = studioState.emissiveOverride;
        if (studioState.emissiveOverride > 0 && mat.emissive.getHex() === 0x000000) {
          mat.emissive.copy(mat.color);
        }
      } else {
        mat.emissiveIntensity = base.emissiveIntensity;
      }

      if (needsFlagUpdate) mat.needsUpdate = true;
    }

    // 3. Edge line materials
    for (const [lmat, base] of baseLineStates) {
      if (studioState.useCustomColors) lmat.color.set(studioState.edgeColor);
      else lmat.color.setHex(base.color);

      if (studioState.edgeOpacity !== null) {
        lmat.opacity = base.isSubtle ? Math.min(1, studioState.edgeOpacity * 0.65) : studioState.edgeOpacity;
      } else {
        lmat.opacity = base.opacity;
      }
    }

    // 4. Dissolving street/avenue shaders
    if (studioState.useCustomColors) {
      fx.grid.uniforms.uColor.value.set(studioState.edgeColor);
      fx.avenue.uniforms.uColor.value.set(studioState.edgeColor);
    } else {
      fx.grid.uniforms.uColor.value.setHex(basePalette.edgeSubtle);
      fx.avenue.uniforms.uColor.value.setHex(basePalette.edgePrimary);
    }
    fx.grid.uniforms.uOpacity.value =
      studioState.edgeOpacity !== null ? studioState.edgeOpacity * 0.65 : baseShaderOpacities.grid;
    fx.avenue.uniforms.uOpacity.value =
      studioState.edgeOpacity !== null ? studioState.edgeOpacity * 0.85 : baseShaderOpacities.avenue;

    // 5. Ground platform, mist, glow
    if (studioState.useCustomColors) {
      fx.platform.uniforms.uColor.value.set(studioState.groundColor);
      fx.platform.uniforms.uEdgeColor.value.set(studioState.edgeColor);
      mistMat.color.set(studioState.groundColor);
      if (mats.glowMat) mats.glowMat.color.set(studioState.edgeColor);
    } else {
      fx.platform.uniforms.uColor.value.setHex(basePalette.groundBase);
      fx.platform.uniforms.uEdgeColor.value.setHex(basePalette.groundEdge);
      mistMat.color.setHex(basePalette.mistColor);
      if (mats.glowMat) mats.glowMat.color.setHex(basePalette.glowColor);
    }
    fx.platform.uniforms.uOpacity.value = baseShaderOpacities.platform;
    mistMat.opacity = inst.baseMistOpacity;
  };

  const applyAllOverrides = () => {
    for (const inst of instances) applyStudioOverrides(inst);
  };

  const mountCity = (inst: ViewportInstance, cityId: CityId) => {
    if (inst.cityGroup) {
      inst.scene.remove(inst.cityGroup);
      inst.cityGroup.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const m = (obj as THREE.Mesh).material;
        if (Array.isArray(m)) m.forEach((mm) => mm.dispose());
        else if (m) m.dispose();
      });
      inst.cityGroup = null;
    }
    for (const lm of inst.neonEdgeMats) lm.dispose();
    inst.neonEdgeMats = [];

    const dark = isDark();
    const sp = getShowcasePalette(inst.preset, dark);
    inst.scene.fog = new THREE.FogExp2(sp.bgFog, 0.0085);
    inst.ambient.color.setHex(sp.ambient);
    inst.ambient.intensity = sp.ambientInt;
    inst.hemi.color.setHex(sp.hemiSky);
    inst.hemi.groundColor.setHex(sp.hemiGround);
    inst.hemi.intensity = sp.hemiInt;
    inst.key.color.setHex(sp.keyColor);
    inst.key.intensity = sp.keyInt;
    inst.fill.color.setHex(sp.fillColor);
    inst.fill.intensity = sp.fillInt;

    const pal = dark ? DARK_PALETTE : LIGHT_PALETTE;
    const radius = CITY_RADIUS[cityId];

    const stdMat = (hex: number, opacity: number, metal = sp.metalness, rough = sp.roughness, side?: THREE.Side) =>
      new THREE.MeshStandardMaterial({
        color: hex,
        emissive: 0x000000,
        emissiveIntensity: 0,
        metalness: metal,
        roughness: rough,
        transparent: true,
        opacity,
        depthWrite: sp.depthWrite,
        side: side ?? THREE.FrontSide,
      });

    const glowMats: THREE.MeshStandardMaterial[] = [];
    const makeGlowMat = (colorHex: number, baseInt: number, _metalness = 0.35, roughness = 0.5) => {
      const m = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: sp.neonRim ? 0.02 : Math.max(baseInt, sp.emissiveBoost),
        metalness: sp.metalness,
        roughness: Math.min(roughness, sp.roughness),
        transparent: true,
        opacity: sp.opacityAccent,
        depthWrite: sp.depthWrite,
      });
      glowMats.push(m);
      return m;
    };

    const mats: SharedMaterials = {
      fillMat: stdMat(sp.fillMat, sp.opacityFill),
      accentFillMat: stdMat(sp.accentFill, sp.opacityAccent),
      roofMat: stdMat(sp.roof, sp.opacityRoof),
      waterMat: stdMat(sp.water, sp.opacityWater, 0.78, 0.16, THREE.DoubleSide),
      terracottaMat: stdMat(sp.terracotta, sp.opacityTerracotta),
      brickMat: stdMat(sp.brick, sp.opacityBrick),
      concreteMat: stdMat(sp.concrete, sp.opacityConcrete),
      foliageMat: stdMat(sp.foliage, sp.opacityFoliage, 0.08, 0.75),
      glassMat: stdMat(sp.glass, sp.opacityGlass, 0.55, 0.14, THREE.DoubleSide),
      edgeMat: new THREE.LineBasicMaterial({ color: sp.edgePrimary, transparent: true, opacity: sp.edgeOpacity }),
      accentEdgeMat: new THREE.LineBasicMaterial({ color: sp.edgeAccent, transparent: true, opacity: sp.accentEdgeOpacity }),
      subtleEdgeMat: new THREE.LineBasicMaterial({ color: sp.edgeSubtle, transparent: true, opacity: sp.subtleEdgeOpacity }),
      glowMat: new THREE.MeshBasicMaterial({ map: baseMistTex, color: sp.glowColor, transparent: true, opacity: sp.glowOpacity, depthWrite: false }),
      goldMat: stdMat(pal.goldFoil, sp.opacityAccent, 0.8, 0.3),
      busFrameMat: stdMat(0x475569, sp.opacityFill),
      solarMat: stdMat(pal.solarPanel, sp.opacityFill),
      solarGridMat: new THREE.LineBasicMaterial({ color: sp.edgePrimary, transparent: true, opacity: 0.6 }),
      dishMat: stdMat(pal.dish, sp.opacityAccent),
      thrusterMat: stdMat(0x94a3b8, sp.opacityFill),
      asteroidMat: stdMat(pal.asteroid, sp.opacityFill),
      telemetryDashMat: new THREE.LineDashedMaterial({ color: sp.edgeAccent, dashSize: 0.7, gapSize: 0.5, transparent: true, opacity: 0.5 }),
      makeGlowMat,
    };

    const mistOpacity = inst.preset === 'obsidian-neon' ? 0.42 : 0.36;
    const mistMat = new THREE.MeshBasicMaterial({
      map: baseMistTex,
      color: sp.mistColor,
      transparent: true,
      opacity: mistOpacity,
      depthWrite: false,
    });

    const gridOpacity = inst.preset === 'obsidian-neon' ? 0.55 : 0.42;
    const avenueOpacity = inst.preset === 'obsidian-neon' ? 0.78 : 0.52;
    const platformOpacity = inst.preset === 'obsidian-neon' ? 0.72 : 0.54;

    const fx: CityFX = {
      grid: makeDissolveLineMaterial(sp.edgeSubtle, gridOpacity, radius * 0.88, 0.38, 'grid'),
      avenue: makeDissolveLineMaterial(sp.edgePrimary, avenueOpacity, radius * 0.92, 0.45, 'avenue'),
      rim: makeDissolveLineMaterial(sp.edgeAccent, 0, radius * 4, 0.9, 'rim'),
      platform: makeDiscMaterial(sp.groundBase, sp.groundEdge, platformOpacity, radius * 1.25, 'platform', 0.0),
      skirt: makeSkirtMaterial(sp.concrete, sp.groundEdge, 0, 0.3),
      fragments: makeFragmentMaterial(sp.edgeAccent, 0, radius),
    };

    const cityIlluminables: IlluminableEntry[] = [];
    const cityUpdaters: CityUpdater[] = [];
    const cityIndex = Math.max(1, CITIES.findIndex((c) => c.id === cityId));
    const ctx: WaypointBuildContext = {
      cityWorldPos: new THREE.Vector3(),
      scale: 1,
      illuminables: cityIlluminables,
      mats,
      pal: {
        ...pal,
        buildingBase: sp.fillMat,
        buildingAccent: sp.accentFill,
        roofBase: sp.roof,
        waterBase: sp.water,
        edgePrimary: sp.edgePrimary,
        edgeAccent: sp.edgeAccent,
        edgeSubtle: sp.edgeSubtle,
        windowEmissive: sp.windowEmissive,
        terracotta: sp.terracotta,
        brick: sp.brick,
        concrete: sp.concrete,
        foliage: sp.foliage,
        glass: sp.glass,
      },
      fx,
      updaters: cityUpdaters,
      fades: [],
      shaderFades: [
        { mat: fx.grid, base: gridOpacity },
        { mat: fx.avenue, base: avenueOpacity },
        { mat: fx.platform, base: platformOpacity },
      ],
      radius,
    };

    const g = buildCityGroup(cityId, cityIndex, ctx, mistMat);

    // Harmonize dynamically created glow materials (landmarks, windows, towers) with preset style
    for (const item of cityIlluminables) {
      if (item.kind === 'beacon') continue;
      if (inst.preset === 'translucent') {
        const col = item.kind === 'accent' ? sp.accentFill : item.kind === 'window' ? sp.windowEmissive : sp.fillMat;
        item.material.color.setHex(col);
        item.material.emissive.setHex(col);
        item.material.emissiveIntensity = item.kind === 'window' ? 0.55 : 0.2;
        item.material.opacity = item.kind === 'window' ? 0.65 : sp.opacityAccent;
        item.material.depthWrite = false;
      } else if (inst.preset === 'obsidian-neon') {
        const isWin = item.kind === 'window';
        item.material.color.setHex(isWin ? 0xffb703 : sp.accentFill);
        item.material.emissive.setHex(isWin ? 0xffb703 : item.kind === 'accent' ? 0xff2e93 : 0x00f5ff);
        item.material.emissiveIntensity = isWin ? 0.95 : 0.02;
        item.material.opacity = isWin ? 0.95 : 0.96;
        item.material.depthWrite = true;
      } else if (inst.preset === 'frosted-mono') {
        const col = item.kind === 'window' ? sp.edgeAccent : item.kind === 'accent' ? sp.accentFill : sp.fillMat;
        item.material.color.setHex(col);
        item.material.emissive.setHex(col);
        item.material.emissiveIntensity = item.kind === 'window' ? 0.35 : 0.08;
        item.material.opacity = item.kind === 'window' ? 0.6 : sp.opacityFill;
        item.material.depthWrite = false;
      }
    }

    // For obsidian-neon, swap edge wireframes on terracotta/brick landmarks to neon magenta
    if (inst.preset === 'obsidian-neon') {
      const neonMagenta = new THREE.LineBasicMaterial({ color: 0xff2e93, transparent: true, opacity: 0.94 });
      inst.neonEdgeMats.push(neonMagenta);
      g.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh && (obj as THREE.Mesh).material === mats.terracottaMat) {
          for (const ch of obj.children) {
            if ((ch as THREE.LineSegments).isLineSegments) {
              (ch as THREE.LineSegments).material = neonMagenta;
            }
          }
        }
      });
    }

    // Tag roles for live visibility toggles (edge lines, street grids, ground surface)
    g.traverse((obj) => {
      const asLine = obj as THREE.LineSegments;
      const asMesh = obj as THREE.Mesh;
      if (asLine.isLineSegments || (obj as THREE.Line).isLine) {
        if (asLine.material === fx.grid || asLine.material === fx.avenue) {
          obj.userData.labRole = 'street';
        } else {
          obj.userData.labRole = 'edge';
        }
      } else if (
        asMesh.isMesh &&
        (asMesh.material === fx.platform || asMesh.material === mistMat || asMesh.material === mats.glowMat)
      ) {
        obj.userData.labRole = 'ground';
      }
    });

    // Record baseline snapshots for lossless live finish / color / slider overrides
    const baseMatStates = new Map<THREE.MeshStandardMaterial, BaseMatState>();
    const snapshotMat = (m: THREE.MeshStandardMaterial, role: BaseMatState['role']) => {
      if (baseMatStates.has(m)) return;
      baseMatStates.set(m, {
        color: m.color.getHex(),
        emissive: m.emissive.getHex(),
        emissiveIntensity: m.emissiveIntensity,
        opacity: m.opacity,
        roughness: m.roughness,
        metalness: m.metalness,
        depthWrite: m.depthWrite,
        transparent: m.transparent,
        role,
      });
    };

    snapshotMat(mats.fillMat, 'primary');
    snapshotMat(mats.roofMat, 'primary');
    snapshotMat(mats.concreteMat, 'primary');
    snapshotMat(mats.waterMat, 'primary');
    snapshotMat(mats.glassMat, 'primary');
    snapshotMat(mats.accentFillMat, 'accent');
    snapshotMat(mats.terracottaMat, 'accent');
    snapshotMat(mats.brickMat, 'accent');
    snapshotMat(mats.foliageMat, 'accent');

    for (const item of cityIlluminables) {
      if (item.kind === 'beacon') continue;
      snapshotMat(item.material, item.kind === 'window' ? 'window' : item.kind === 'accent' ? 'accent' : 'primary');
    }
    for (const gm of glowMats) snapshotMat(gm, 'accent');

    const baseLineStates = new Map<THREE.LineBasicMaterial | THREE.LineDashedMaterial, BaseLineState>();
    const snapshotLine = (lm: THREE.LineBasicMaterial | THREE.LineDashedMaterial, isSubtle = false) => {
      baseLineStates.set(lm, { color: lm.color.getHex(), opacity: lm.opacity, isSubtle });
    };
    snapshotLine(mats.edgeMat);
    snapshotLine(mats.accentEdgeMat);
    snapshotLine(mats.subtleEdgeMat, true);
    snapshotLine(mats.solarGridMat, true);
    snapshotLine(mats.telemetryDashMat, true);
    for (const nm of inst.neonEdgeMats) snapshotLine(nm);

    inst.cityGroup = g;
    inst.updaters = cityUpdaters;
    inst.shaderFades = ctx.shaderFades;
    inst.mats = mats;
    inst.fx = fx;
    inst.mistMat = mistMat;
    inst.illuminables = cityIlluminables;
    inst.basePalette = sp;
    inst.baseMatStates = baseMatStates;
    inst.baseLineStates = baseLineStates;
    inst.baseShaderOpacities = { grid: gridOpacity, avenue: avenueOpacity, platform: platformOpacity };
    inst.baseMistOpacity = mistOpacity;

    inst.scene.add(g);
    applyStudioOverrides(inst);
  };

  for (const slot of slots) {
    const preset = (slot.dataset.stylePreset as CityDesignPresetId) || 'colorful';
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      slot.textContent = 'WebGL unavailable in this browser.';
      continue;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = preset === 'obsidian-neon' ? 1.15 : 1.05;
    slot.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 16 / 10, 0.5, 220);
    const ambient = new THREE.AmbientLight(0xffffff, 1);
    const hemi = new THREE.HemisphereLight(0xffffff, 0x0f172a, 0.9);
    const key = new THREE.DirectionalLight(0xffffff, 1);
    key.position.set(22, 38, 28);
    const fill = new THREE.DirectionalLight(0x7dd3fc, 0.45);
    fill.position.set(-22, 24, -22);
    scene.add(ambient, hemi, key, fill);

    const inst: ViewportInstance = {
      slot, preset, renderer, scene, camera, ambient, hemi, key, fill,
      cityGroup: null, updaters: [], shaderFades: [],
      mats: null, fx: null, mistMat: null, illuminables: [], neonEdgeMats: [],
      basePalette: null, baseMatStates: new Map(), baseLineStates: new Map(),
      baseShaderOpacities: { grid: 0.42, avenue: 0.52, platform: 0.54 }, baseMistOpacity: 0.36,
      yaw: -0.42, pitch: 0.48, zoom: 26,
      dragging: false, lastX: 0, lastY: 0,
    };

    const resizeOne = () => {
      const r = slot.getBoundingClientRect();
      const w = Math.max(1, Math.round(r.width));
      const h = Math.max(1, Math.round(r.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resizeOne();

    slot.addEventListener('pointerdown', (ev) => {
      inst.dragging = true;
      inst.lastX = ev.clientX;
      inst.lastY = ev.clientY;
      slot.setPointerCapture(ev.pointerId);
      slot.classList.add('is-dragging');
    });
    slot.addEventListener('pointermove', (ev) => {
      if (!inst.dragging) return;
      const dx = ev.clientX - inst.lastX;
      const dy = ev.clientY - inst.lastY;
      inst.lastX = ev.clientX;
      inst.lastY = ev.clientY;
      inst.yaw -= dx * 0.008;
      inst.pitch = Math.max(0.18, Math.min(1.15, inst.pitch + dy * 0.006));
    });
    const endDrag = () => {
      inst.dragging = false;
      slot.classList.remove('is-dragging');
    };
    slot.addEventListener('pointerup', endDrag);
    slot.addEventListener('pointercancel', endDrag);
    slot.addEventListener('wheel', (ev) => {
      ev.preventDefault();
      inst.zoom = Math.max(15, Math.min(40, inst.zoom + ev.deltaY * 0.015));
    }, { passive: false });

    mountCity(inst, activeCityId);
    instances.push(inst);
  }

  const resizeAll = () => {
    for (const inst of instances) {
      const r = inst.slot.getBoundingClientRect();
      const w = Math.max(1, Math.round(r.width));
      const h = Math.max(1, Math.round(r.height));
      inst.camera.aspect = w / h;
      inst.camera.updateProjectionMatrix();
      inst.renderer.setSize(w, h, false);
    }
  };
  window.addEventListener('resize', resizeAll, { passive: true });

  const syncStudioUI = () => {
    for (const btn of cityBtns) {
      btn.setAttribute('aria-pressed', btn.dataset.labCity === activeCityId ? 'true' : 'false');
    }
    for (const btn of toggleBtns) {
      const key = btn.dataset.labToggle;
      const on =
        key === 'edges'
          ? studioState.showEdges
          : key === 'streets'
          ? studioState.showStreets
          : key === 'ground'
          ? studioState.showGround
          : studioState.autoRotate;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    for (const btn of finishBtns) {
      btn.setAttribute('aria-pressed', btn.dataset.labFinish === studioState.finish ? 'true' : 'false');
    }
    for (const btn of quickBtns) {
      const q = btn.dataset.labQuick;
      const on =
        (q === 'solid' && studioState.opacityOverride !== null && studioState.opacityOverride >= 0.99) ||
        (q === 'translucent' && studioState.opacityOverride !== null && Math.abs(studioState.opacityOverride - 0.28) < 0.02);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    for (const input of colorInputs) {
      const key = input.dataset.labColor;
      if (key === 'primary') input.value = studioState.primaryColor;
      else if (key === 'accent') input.value = studioState.accentColor;
      else if (key === 'edge') input.value = studioState.edgeColor;
      else if (key === 'ground') input.value = studioState.groundColor;
    }
    if (colorBadge) {
      colorBadge.textContent = studioState.useCustomColors ? 'Custom active' : 'Preset';
      colorBadge.classList.toggle('is-active', studioState.useCustomColors);
    }
    const setReadout = (key: string, text: string) => {
      const el = document.querySelector<HTMLElement>(`[data-lab-readout="${key}"]`);
      if (el) el.textContent = text;
    };
    for (const input of sliderInputs) {
      const key = input.dataset.labSlider;
      if (key === 'opacity') {
        if (studioState.opacityOverride === null) {
          setReadout('opacity', 'Preset');
        } else {
          const pct = Math.round(studioState.opacityOverride * 100);
          input.value = String(pct);
          setReadout('opacity', `${pct}%`);
        }
      } else if (key === 'edgeOpacity') {
        if (studioState.edgeOpacity === null) {
          setReadout('edgeOpacity', 'Preset');
        } else {
          const pct = Math.round(studioState.edgeOpacity * 100);
          input.value = String(pct);
          setReadout('edgeOpacity', `${pct}%`);
        }
      } else if (key === 'emissive') {
        if (studioState.emissiveOverride === null) {
          setReadout('emissive', 'Preset');
        } else {
          const pct = Math.round(studioState.emissiveOverride * 100);
          input.value = String(pct);
          setReadout('emissive', `${pct}%`);
        }
      }
    }
  };

  for (const btn of cityBtns) {
    btn.addEventListener('click', () => {
      const next = btn.dataset.labCity as CityId | undefined;
      if (!next || next === activeCityId) return;
      activeCityId = next;
      syncStudioUI();
      for (const inst of instances) mountCity(inst, activeCityId);
    });
  }

  for (const btn of toggleBtns) {
    btn.addEventListener('click', () => {
      const key = btn.dataset.labToggle;
      if (key === 'edges') studioState.showEdges = !studioState.showEdges;
      else if (key === 'streets') studioState.showStreets = !studioState.showStreets;
      else if (key === 'ground') studioState.showGround = !studioState.showGround;
      else if (key === 'rotate') studioState.autoRotate = !studioState.autoRotate;
      syncStudioUI();
      applyAllOverrides();
    });
  }

  for (const btn of finishBtns) {
    btn.addEventListener('click', () => {
      const next = btn.dataset.labFinish as SurfaceFinish | undefined;
      if (!next) return;
      studioState.finish = next;
      syncStudioUI();
      applyAllOverrides();
    });
  }

  for (const btn of quickBtns) {
    btn.addEventListener('click', () => {
      const q = btn.dataset.labQuick;
      if (q === 'solid') studioState.opacityOverride = 1.0;
      else if (q === 'translucent') studioState.opacityOverride = 0.28;
      syncStudioUI();
      applyAllOverrides();
    });
  }

  for (const input of colorInputs) {
    input.addEventListener('input', () => {
      const key = input.dataset.labColor;
      studioState.useCustomColors = true;
      if (key === 'primary') studioState.primaryColor = input.value;
      else if (key === 'accent') studioState.accentColor = input.value;
      else if (key === 'edge') studioState.edgeColor = input.value;
      else if (key === 'ground') studioState.groundColor = input.value;
      syncStudioUI();
      applyAllOverrides();
    });
  }

  for (const input of sliderInputs) {
    input.addEventListener('input', () => {
      const key = input.dataset.labSlider;
      const val = Number(input.value) / 100;
      if (key === 'opacity') studioState.opacityOverride = val;
      else if (key === 'edgeOpacity') studioState.edgeOpacity = val;
      else if (key === 'emissive') studioState.emissiveOverride = val;
      syncStudioUI();
      applyAllOverrides();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      studioState.showEdges = true;
      studioState.showStreets = true;
      studioState.showGround = true;
      studioState.autoRotate = !reducedQuery.matches;
      studioState.finish = 'preset';
      studioState.opacityOverride = null;
      studioState.edgeOpacity = null;
      studioState.emissiveOverride = null;
      studioState.useCustomColors = false;
      studioState.primaryColor = DEFAULT_CUSTOM_COLORS.primaryColor;
      studioState.accentColor = DEFAULT_CUSTOM_COLORS.accentColor;
      studioState.edgeColor = DEFAULT_CUSTOM_COLORS.edgeColor;
      studioState.groundColor = DEFAULT_CUSTOM_COLORS.groundColor;

      for (const input of sliderInputs) {
        const key = input.dataset.labSlider;
        if (key === 'opacity') input.value = '90';
        else if (key === 'edgeOpacity') input.value = '80';
        else if (key === 'emissive') input.value = '10';
      }
      for (const inst of instances) {
        inst.yaw = -0.42;
        inst.pitch = 0.48;
        inst.zoom = 26;
        mountCity(inst, activeCityId);
      }
      syncStudioUI();
    });
  }

  if (copyBtn) {
    let copyTimer: number | null = null;
    copyBtn.addEventListener('click', async () => {
      const snapshot = {
        city: activeCityId,
        toggles: {
          showEdges: studioState.showEdges,
          showStreets: studioState.showStreets,
          showGround: studioState.showGround,
          autoRotate: studioState.autoRotate,
        },
        finish: studioState.finish,
        opacityOverride: studioState.opacityOverride,
        edgeOpacity: studioState.edgeOpacity,
        emissiveOverride: studioState.emissiveOverride,
        colors: studioState.useCustomColors
          ? {
              custom: true,
              building: studioState.primaryColor,
              accent: studioState.accentColor,
              edges: studioState.edgeColor,
              ground: studioState.groundColor,
            }
          : { custom: false },
      };
      const json = JSON.stringify(snapshot, null, 2);
      const showCopied = () => {
        copyBtn.textContent = 'Copied!';
        if (copyTimer !== null) window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          copyBtn.textContent = 'Copy Config';
        }, 1600);
      };
      try {
        await navigator.clipboard.writeText(json);
        showCopied();
      } catch {
        copyBtn.textContent = 'Copy unavailable';
        if (copyTimer !== null) window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          copyBtn.textContent = 'Copy Config';
        }, 1600);
      }
    });
  }

  syncStudioUI();

  const remountAll = () => {
    for (const inst of instances) mountCity(inst, activeCityId);
  };
  if (colorMeta) {
    new MutationObserver(remountAll).observe(colorMeta, { attributes: true, attributeFilter: ['content'] });
  }
  darkQuery.addEventListener('change', remountAll);

  const startTime = performance.now();
  const loop = (now: number) => {
    requestAnimationFrame(loop);
    const t = Math.max(0, (now - startTime) * 0.001);
    const autoSpin = studioState.autoRotate;
    for (const inst of instances) {
      if (autoSpin && !inst.dragging) inst.yaw += 0.0022;
      const dist = inst.zoom;
      const cy = Math.sin(inst.pitch) * dist;
      const horiz = Math.cos(inst.pitch) * dist;
      inst.camera.position.set(Math.sin(inst.yaw) * horiz, cy + 1.5, Math.cos(inst.yaw) * horiz);
      inst.camera.lookAt(0, 2.2, 0);
      for (const sf of inst.shaderFades) {
        if (sf.mat.uniforms.uTime) sf.mat.uniforms.uTime.value = t;
      }
      for (const fn of inst.updaters) fn(t, 0.016, !autoSpin);
      inst.renderer.render(inst.scene, inst.camera);
    }
  };
  requestAnimationFrame(loop);
}
