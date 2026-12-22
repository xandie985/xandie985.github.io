/**
 * Didymos and Dimorphos: rubble-pile bodies with craters, boulders and a fine grain.
 * Everything is generated here, so there are no model or texture downloads.
 */
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function random(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hash = (x: number, y: number, z: number) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

function noise(x: number, y: number, z: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const ease = (t: number) => t * t * (3 - 2 * t);
  const u = ease(x - xi);
  const v = ease(y - yi);
  const w = ease(z - zi);
  const mix = THREE.MathUtils.lerp;
  const layer = (k: number) =>
    mix(
      mix(hash(xi, yi, k), hash(xi + 1, yi, k), u),
      mix(hash(xi, yi + 1, k), hash(xi + 1, yi + 1, k), u),
      v
    );
  return mix(layer(zi), layer(zi + 1), w);
}

function fbm(p: THREE.Vector3, scale: number, octaves: number): number {
  let sum = 0;
  let amp = 0.5;
  let s = scale;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise(p.x * s + 11.3, p.y * s + 4.7, p.z * s + 8.9);
    s *= 2.03;
    amp *= 0.5;
  }
  return sum / (1 - amp * 2);
}

interface BodyShape {
  radius: number;
  seed: number;
  /** Height of the spin-up ridge around the equator. */
  ridge: number;
  flatten: number;
  lumps: number;
  craters: number;
}

export interface BodyOptions extends BodyShape {
  detail: number;
  boulders: number;
  boulderSize: [number, number];
  shadows: boolean;
}

export interface Body {
  group: THREE.Group;
  setTint: (hex: number) => void;
}

/** Adds a speckled grain to a standard material, worked out per pixel so it stays sharp up close. */
function addGrain(material: THREE.MeshStandardMaterial, frequency: number, depth: number) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uGrain = { value: frequency };
    shader.uniforms.uDepth = { value: depth };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vGrainPos;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vGrainPos = position;
        #ifdef USE_INSTANCING
          vGrainPos = (instanceMatrix * vec4(position, 1.0)).xyz;
        #endif`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vGrainPos;
        uniform float uGrain;
        uniform float uDepth;
        float grainHash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float grainNoise(vec3 p) {
          vec3 i = floor(p);
          vec3 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(grainHash(i), grainHash(i + vec3(1, 0, 0)), f.x), mix(grainHash(i + vec3(0, 1, 0)), grainHash(i + vec3(1, 1, 0)), f.x), f.y),
            mix(mix(grainHash(i + vec3(0, 0, 1)), grainHash(i + vec3(1, 0, 1)), f.x), mix(grainHash(i + vec3(0, 1, 1)), grainHash(i + vec3(1, 1, 1)), f.x), f.y),
            f.z);
        }
        float grain(vec3 p) { return 0.65 * grainNoise(p) + 0.35 * grainNoise(p * 2.7); }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        diffuseColor.rgb *= 0.68 + 0.64 * grain(vGrainPos * uGrain * 0.55);`
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        {
          float h = grain(vGrainPos * uGrain) * uDepth;
          vec3 sx = dFdx(-vViewPosition);
          vec3 sy = dFdy(-vViewPosition);
          vec3 r1 = cross(sy, normal);
          vec3 r2 = cross(normal, sx);
          float det = dot(sx, r1) * faceDirection;
          normal = normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2));
        }`
      );
  };
  material.customProgramCacheKey = () => 'asteroid-grain';
}

export function buildBody(options: BodyOptions): Body {
  const { radius, seed, detail, shadows } = options;
  const rand = random(seed);

  const randomDir = () => {
    const y = rand() * 2 - 1;
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(1 - y * y);
    return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
  };

  const craters = Array.from({ length: options.craters }, () => {
    const size = 0.07 + rand() ** 2.4 * 0.42;
    return { dir: randomDir(), size, depth: size * (0.1 + rand() * 0.08), reach: Math.cos(size * 1.5) };
  });

  /** Surface point in a direction, plus how bright the ground is there. */
  const surface = (dir: THREE.Vector3): { point: THREE.Vector3; albedo: number } => {
    const p = dir.clone().addScalar(seed * 0.37);
    let r =
      1 +
      (fbm(p, 1.5, 3) - 0.5) * options.lumps +
      (fbm(p, 4.5, 3) - 0.5) * 0.1 +
      (fbm(p, 12, 2) - 0.5) * 0.035;
    r += options.ridge * Math.exp(-((Math.asin(dir.y) / 0.2) ** 2));
    let albedo = 0.78 + fbm(p, 2.6, 4) * 0.46;
    for (const crater of craters) {
      if (dir.dot(crater.dir) < crater.reach) continue;
      const d = dir.angleTo(crater.dir) / crater.size;
      const rim = Math.exp(-(((d - 1) / 0.17) ** 2));
      if (d < 1) {
        r += (d * d - 1) * crater.depth;
        albedo -= 0.16 * (1 - d * d);
      }
      r += rim * crater.depth * 0.3;
      albedo += rim * 0.12;
    }
    const point = dir.clone().multiplyScalar(r * radius);
    point.y *= options.flatten;
    return { point, albedo };
  };

  const source = new THREE.IcosahedronGeometry(1, detail);
  source.deleteAttribute('uv');
  source.deleteAttribute('normal');
  const geo = mergeVertices(source);
  source.dispose();
  const pos = geo.getAttribute('position') as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const dir = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    dir.fromBufferAttribute(pos, i).normalize();
    const { point, albedo } = surface(dir);
    pos.setXYZ(i, point.x, point.y, point.z);
    colors[i * 3] = albedo * 1.03;
    colors[i * 3 + 1] = albedo;
    colors[i * 3 + 2] = albedo * 0.95;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const ground = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0 });
  addGrain(ground, 26 / radius, radius * 0.016);
  const rock = new THREE.MeshStandardMaterial({ roughness: 0.92, metalness: 0, flatShading: true });
  addGrain(rock, 34 / radius, radius * 0.01);

  const group = new THREE.Group();
  const body = new THREE.Mesh(geo, ground);
  body.castShadow = shadows;
  body.receiveShadow = shadows;
  group.add(body);

  // Loose boulders: a few rock shapes, scattered many times. Most are pebbles, a handful are large.
  const variants = 4;
  const perVariant = Math.ceil(options.boulders / variants);
  const [small, large] = options.boulderSize;
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const up = new THREE.Vector3(0, 1, 0);
  for (let v = 0; v < variants; v++) {
    const base = new THREE.IcosahedronGeometry(1, 1);
    base.deleteAttribute('uv');
    base.deleteAttribute('normal');
    const shape = mergeVertices(base);
    base.dispose();
    const sp = shape.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < sp.count; i++) {
      dir.fromBufferAttribute(sp, i).multiplyScalar(0.62 + rand() * 0.72);
      sp.setXYZ(i, dir.x, dir.y, dir.z);
    }
    shape.computeVertexNormals();
    const rocks = new THREE.InstancedMesh(shape, rock, perVariant);
    for (let i = 0; i < perVariant; i++) {
      const out = randomDir();
      const { point, albedo } = surface(out);
      const size = small + (large - small) * rand() ** 5;
      dummy.position.copy(point).addScaledVector(out, -size * 0.3);
      dummy.quaternion.setFromUnitVectors(up, out);
      dummy.rotateY(rand() * Math.PI * 2);
      dummy.rotateX((rand() - 0.5) * 0.7);
      dummy.scale.set(size * (0.8 + rand() * 0.6), size * (0.55 + rand() * 0.35), size);
      dummy.updateMatrix();
      rocks.setMatrixAt(i, dummy.matrix);
      rocks.setColorAt(i, color.setScalar(albedo * (0.85 + rand() * 0.35)));
    }
    rocks.castShadow = shadows;
    rocks.receiveShadow = shadows;
    group.add(rocks);
  }

  return {
    group,
    setTint: (hex) => {
      ground.color.setHex(hex);
      rock.color.setHex(hex);
    },
  };
}
