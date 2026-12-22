/**
 * Soft city edges: vegetation that shrinks and fades away from the centre, lit by a cool glow.
 * Mountain cities get an alpine grove; the rest dissolve into fireflies.
 * All coordinates are city-local, so the lighting is unaffected by the city's scale or rise.
 */
import * as THREE from 'three';

export type EdgeKind = 'alpine' | 'firefly';

/** A round patch (water) that nothing should be planted on. */
export interface KeepClear {
  x: number;
  z: number;
  r: number;
}

export interface EdgeResult {
  group: THREE.Group;
  shaderFades: Array<{ mat: THREE.ShaderMaterial; base: number }>;
}

export const CORE_LIGHT = 0x8fd3ff;

const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const sharedUniforms = (dark: boolean, radius: number) => ({
  uOpacity: { value: 1 },
  uTime: { value: 0 },
  uDark: { value: dark ? 1 : 0 },
  uRadius: { value: radius },
  uLight: { value: new THREE.Color(CORE_LIGHT) },
});

const PLANT_VERT = `
attribute vec3 aColor;
attribute float aAlpha;
uniform float uTime;
varying vec3 vColor;
varying float vAlpha;
varying vec3 vLocal;
void main() {
  vec4 p = instanceMatrix * vec4(position, 1.0);
  p.x += sin(uTime * 1.1 + p.z * 0.7) * 0.03 * max(position.y, 0.0);
  vLocal = p.xyz;
  vColor = aColor;
  vAlpha = aAlpha;
  gl_Position = projectionMatrix * modelViewMatrix * p;
}
`;

const PLANT_FRAG = `
uniform vec3 uLight;
uniform float uOpacity;
uniform float uDark;
uniform float uRadius;
varying vec3 vColor;
varying float vAlpha;
varying vec3 vLocal;
void main() {
  vec3 n = normalize(cross(dFdx(vLocal), dFdy(vLocal)));
  vec3 toCentre = normalize(vec3(0.0, 4.0, 0.0) - vLocal);
  float facing = dot(n, toCentre);            // +1 faces the centre, -1 faces the outer edge
  float lit = smoothstep(-0.15, 0.95, facing);
  float reach = 1.0 - smoothstep(uRadius * 0.6, uRadius * 1.6, length(vLocal.xz));
  float ambient = mix(0.6, 0.22, uDark);
  vec3 col = vColor * (ambient + 0.2 * max(n.y, 0.0));
  col += vColor * uLight * lit * (0.45 + 1.1 * reach);
  col += uLight * pow(max(facing, 0.0), 4.0) * 0.1 * reach * uDark;
  gl_FragColor = vec4(col, vAlpha * uOpacity);
  #include <colorspace_fragment>
}
`;

const GROUND_VERT = `
varying vec2 vP;
void main() {
  vP = position.xz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const GROUND_FRAG = `
uniform vec3 uLight;
uniform float uOpacity;
uniform float uDark;
uniform float uRadius;
uniform float uRag;
varying vec2 vP;
float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  float r = length(vP) + (noise(vP * 0.3) - 0.5) * uRag + (noise(vP * 0.95) - 0.5) * uRag * 0.35;
  float meadow = smoothstep(uRadius * 0.6, uRadius * 0.95, r) * (1.0 - smoothstep(uRadius, uRadius * 1.55, r));
  float glow = pow(1.0 - smoothstep(0.0, uRadius * 1.1, length(vP)), 1.6);
  vec3 grass = mix(vec3(0.33, 0.55, 0.42), vec3(0.008, 0.035, 0.035), uDark);
  float ga = glow * mix(0.14, 0.24, uDark);
  float a = meadow * 0.55 + ga;
  if (a < 0.004) discard;
  vec3 col = (grass * meadow * 0.55 + uLight * ga) / a;
  gl_FragColor = vec4(col, a * uOpacity);
  #include <colorspace_fragment>
}
`;

const FLY_VERT = `
attribute float aSize;
attribute float aAlpha;
attribute float aSeed;
uniform float uTime;
varying float vA;
varying float vMix;
void main() {
  vec3 p = position;
  p.y += sin(uTime * 0.8 + aSeed) * 0.22;
  p.x += cos(uTime * 0.35 + aSeed * 2.0) * 0.18;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aSize * 150.0 / -mv.z, 1.0, 14.0);
  vA = aAlpha * (0.65 + 0.35 * sin(uTime * 1.7 + aSeed * 3.0));
  vMix = fract(aSeed * 7.0);
}
`;

const FLY_FRAG = `
uniform vec3 uLight;
uniform float uOpacity;
uniform float uDark;
varying float vA;
varying float vMix;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  vec3 leaf = mix(vec3(0.05, 0.25, 0.14), vec3(0.09, 0.45, 0.23), uDark);
  vec3 spark = mix(vec3(0.02, 0.2, 0.4), uLight, uDark);
  gl_FragColor = vec4(mix(leaf, spark, step(0.6, vMix)), vA * uOpacity * smoothstep(0.5, 0.12, d));
  #include <colorspace_fragment>
}
`;

function mergeGeometries(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const pos: number[] = [];
  for (const g of list) {
    const flat = g.index ? g.toNonIndexed() : g;
    pos.push(...(flat.getAttribute('position').array as Float32Array));
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  return out;
}

const SHAPES = {
  round: () => new THREE.IcosahedronGeometry(0.42, 1).translate(0, 0.72, 0),
  pine: () =>
    mergeGeometries([
      new THREE.ConeGeometry(0.42, 0.8, 7).translate(0, 0.68, 0),
      new THREE.ConeGeometry(0.3, 0.65, 7).translate(0, 1.08, 0),
    ]),
  shrub: () => new THREE.IcosahedronGeometry(0.26, 0).scale(1.2, 0.75, 1.2).translate(0, 0.18, 0),
  grass: () =>
    mergeGeometries(
      [-0.12, 0, 0.13].map((x, i) => new THREE.ConeGeometry(0.05, 0.3 + i * 0.05, 4).translate(x, 0.16, (i - 1) * 0.1))
    ),
  trunk: () => new THREE.CylinderGeometry(0.045, 0.075, 0.5, 5).translate(0, 0.25, 0),
};
type Shape = keyof typeof SHAPES;

const LEAVES = [0x2e8b57, 0x23764f, 0x3f9b62, 0x1f6b5c];
const TRUNK = 0x3a2e2a;

interface Plant {
  x: number;
  z: number;
  s: number;
  h: number;
  rot: number;
  a: number;
  color: number;
}

/** Ground footprints of everything already built, so plants never grow through it. */
function footprints(city: THREE.Group, radius: number): THREE.Box3[] {
  city.updateMatrixWorld(true);
  const boxes: THREE.Box3[] = [];
  city.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || mesh.userData.water) return;
    mesh.geometry.computeBoundingBox();
    const box = mesh.geometry.boundingBox!.clone().applyMatrix4(mesh.matrixWorld);
    const tooBig = box.max.x - box.min.x > radius * 1.8; // platform, mist and glow planes
    if (!tooBig && box.min.y < 1.6) boxes.push(box.expandByScalar(0.3));
  });
  return boxes;
}

export function buildCityEdge(
  city: THREE.Group,
  kind: EdgeKind,
  radius: number,
  seed: number,
  keepClear: KeepClear[],
  dark: boolean
): EdgeResult {
  const group = new THREE.Group();
  const shaderFades: EdgeResult['shaderFades'] = [];
  const rand = rng(seed);
  const boxes = footprints(city, radius);
  const inner = radius * 0.82;
  const outer = radius * 1.55;

  const free = (x: number, z: number) =>
    !keepClear.some((k) => Math.hypot(x - k.x, z - k.z) < k.r) &&
    !boxes.some((b) => x > b.min.x && x < b.max.x && z > b.min.z && z < b.max.z);

  const track = (mat: THREE.ShaderMaterial, role: string) => {
    mat.userData.role = role;
    shaderFades.push({ mat, base: 1 });
    return mat;
  };

  const plants: Record<Shape, Plant[]> = { round: [], pine: [], shrub: [], grass: [], trunk: [] };

  // Size and opacity both fall away with distance from the centre.
  const add = (shape: Shape, x: number, z: number, edge: number, mult = 1, tall = 1) => {
    const t = smooth(radius, edge, Math.hypot(x, z));
    const a = Math.pow(1 - t, 1.25);
    if (a < 0.04 || !free(x, z)) return;
    const item: Plant = {
      x,
      z,
      s: (1.15 - 0.9 * t) * mult * (0.8 + rand() * 0.4),
      h: tall * (0.85 + rand() * 0.3),
      rot: rand() * Math.PI * 2,
      a,
      color: LEAVES[Math.floor(rand() * LEAVES.length)],
    };
    plants[shape].push(item);
    if (shape === 'round' || shape === 'pine') plants.trunk.push({ ...item, color: TRUNK });
  };

  const scatter = (n: number, lo: number, hi: number, fn: (x: number, z: number, angle: number) => void) => {
    for (let i = 0; i < n; i++) {
      const r = Math.sqrt(lo * lo + rand() * (hi * hi - lo * lo));
      const angle = rand() * Math.PI * 2;
      fn(Math.cos(angle) * r, Math.sin(angle) * r, angle);
    }
  };

  if (kind === 'alpine') {
    const phase = rand() * 6;
    const ragged = (angle: number) =>
      outer - radius * 0.1 + Math.sin(angle * 3 + phase) * radius * 0.14 + Math.sin(angle * 7) * radius * 0.07;
    for (let k = 0; k < 150; k++) {
      const r = inner + 0.6 + Math.pow(rand(), 0.85) * (outer - inner);
      const angle = rand() * Math.PI * 2;
      for (let i = 0; i < 9; i++) {
        const x = Math.cos(angle) * r + (rand() - 0.5) * 2.6;
        const z = Math.sin(angle) * r + (rand() - 0.5) * 2.6;
        if (Math.hypot(x, z) > inner) add('pine', x, z, ragged(angle), 0.95, 1.15);
      }
    }
    scatter(800, inner, outer, (x, z, a) => add('shrub', x, z, ragged(a), 0.75));
    scatter(1100, inner * 0.92, outer, (x, z, a) => add('grass', x, z, ragged(a)));
  } else {
    scatter(700, inner + 0.4, radius * 1.3, (x, z) =>
      add(rand() < 0.3 ? 'pine' : 'round', x, z, radius * 1.34)
    );
    scatter(600, inner, radius * 1.3, (x, z) => add('shrub', x, z, radius * 1.34));
    scatter(600, inner * 0.92, radius * 1.3, (x, z) => add('grass', x, z, radius * 1.34));
    group.add(fireflies());
  }

  function fireflies(): THREE.Points {
    const n = 2200;
    const pos = new Float32Array(n * 3);
    const size = new Float32Array(n);
    const alpha = new Float32Array(n);
    const seeds = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const r = radius * (1.02 + Math.pow(rand(), 0.9) * 0.62);
      const angle = rand() * Math.PI * 2;
      const t = smooth(radius * 1.05, radius * 1.66, r);
      pos.set([Math.cos(angle) * r, 0.1 + rand() * rand() * 2.6, Math.sin(angle) * r], i * 3);
      size[i] = (1 - t * 0.75) * (0.4 + rand() * 0.8);
      alpha[i] = smooth(radius, radius * 1.25, r) * (1 - t);
      seeds[i] = rand() * Math.PI * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: sharedUniforms(dark, radius),
      vertexShader: FLY_VERT,
      fragmentShader: FLY_FRAG,
    });
    return new THREE.Points(geo, track(mat, 'edge-flies'));
  }

  const matrix = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const color = new THREE.Color();
  for (const shape of Object.keys(plants) as Shape[]) {
    const items = plants[shape].sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z));
    if (!items.length) continue;
    const geo = SHAPES[shape]();
    const colors = new Float32Array(items.length * 3);
    const alphas = new Float32Array(items.length);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: sharedUniforms(dark, radius),
      vertexShader: PLANT_VERT,
      fragmentShader: PLANT_FRAG,
    });
    const mesh = new THREE.InstancedMesh(geo, track(mat, 'edge-plants'), items.length);
    items.forEach((p, i) => {
      quat.setFromAxisAngle(up, p.rot);
      matrix.compose(new THREE.Vector3(p.x, 0, p.z), quat, new THREE.Vector3(p.s, p.s * p.h, p.s));
      mesh.setMatrixAt(i, matrix);
      color.setHex(p.color);
      colors.set([color.r, color.g, color.b], i * 3);
      alphas[i] = p.a;
    });
    geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(colors, 3));
    geo.setAttribute('aAlpha', new THREE.InstancedBufferAttribute(alphas, 1));
    mesh.frustumCulled = false;
    group.add(mesh);
  }

  const groundGeo = new THREE.CircleGeometry(radius * 1.7, 96);
  groundGeo.rotateX(-Math.PI / 2);
  const groundMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...sharedUniforms(dark, radius), uRag: { value: kind === 'alpine' ? radius * 0.55 : radius * 0.25 } },
    vertexShader: GROUND_VERT,
    fragmentShader: GROUND_FRAG,
  });
  const ground = new THREE.Mesh(groundGeo, track(groundMat, 'edge-ground'));
  ground.position.y = 0.012;
  ground.renderOrder = -1;
  group.add(ground);

  return { group, shaderFades };
}
