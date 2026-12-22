/**
 * Shared building kit. Each design is modelled once and reused by every city that wants it,
 * in that city's materials. `bakeStatic` then merges a finished city into a few draw calls.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export type KitName = 'townhouse' | 'palazzo' | 'office' | 'tower' | 'eixample' | 'pilotis';

interface KitModel {
  /** Solid volumes, outlined with edges. */
  walls: THREE.BufferGeometry;
  roof: THREE.BufferGeometry;
  /** Small features without outlines: chimneys, cornices, columns, fins. */
  trim: THREE.BufferGeometry;
  /** Lit window panes. */
  panes: THREE.BufferGeometry;
  edges: THREE.BufferGeometry;
  /** Half the footprint diagonal, used to keep neighbours apart. */
  radius: number;
}

export interface KitMaterials {
  walls: THREE.Material;
  roof: THREE.Material;
  trim: THREE.Material;
  panes: THREE.Material;
  edges: THREE.Material;
}

function box(w: number, h: number, d: number, x = 0, y = 0, z = 0): THREE.BufferGeometry {
  return new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
}

/** Pitched roof with the ridge along x, sitting on height y. */
function gable(w: number, h: number, d: number, y: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-d / 2, 0);
  shape.lineTo(d / 2, 0);
  shape.lineTo(0, h);
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false })
    .translate(0, y, -w / 2)
    .rotateY(Math.PI / 2);
}

function hip(w: number, h: number, d: number, y: number): THREE.BufferGeometry {
  return new THREE.ConeGeometry(Math.SQRT1_2, h, 4)
    .rotateY(Math.PI / 4)
    .scale(w, 1, d)
    .translate(0, y + h / 2, 0);
}

/** Window panes laid over one face of a box, turned by `angle` around the vertical axis. */
function paneRow(
  out: THREE.BufferGeometry[],
  angle: number,
  depth: number,
  span: number,
  y: number,
  cols: number,
  pw: number,
  ph: number
) {
  for (let i = 0; i < cols; i++) {
    const x = cols === 1 ? 0 : -span / 2 + (span * i) / (cols - 1);
    out.push(new THREE.PlaneGeometry(pw, ph).translate(x, y, depth + 0.008).rotateY(angle));
  }
}

/** Windows on all four faces of a w × d block. */
function fourSides(
  out: THREE.BufferGeometry[],
  w: number,
  d: number,
  y: number,
  cols: [number, number],
  pw: number,
  ph: number
) {
  for (const [angle, depth, width, n] of [
    [0, d / 2, w, cols[0]],
    [Math.PI, d / 2, w, cols[0]],
    [Math.PI / 2, w / 2, d, cols[1]],
    [-Math.PI / 2, w / 2, d, cols[1]],
  ] as const) {
    paneRow(out, angle, depth, width - pw * 2.1, y, n, pw, ph);
  }
}

const plain = (geo: THREE.BufferGeometry) => {
  const out = geo.index ? geo.toNonIndexed() : geo.clone();
  for (const name of Object.keys(out.attributes)) {
    if (name !== 'position' && name !== 'normal') out.deleteAttribute(name);
  }
  out.clearGroups();
  return out;
};

const merge = (parts: THREE.BufferGeometry[]) =>
  parts.length ? mergeGeometries(parts.map(plain))! : new THREE.BufferGeometry();

function model(
  walls: THREE.BufferGeometry[],
  roof: THREE.BufferGeometry[],
  trim: THREE.BufferGeometry[],
  panes: THREE.BufferGeometry[]
): KitModel {
  const edgeParts = [...walls, ...roof].map((g) => new THREE.EdgesGeometry(g, 25));
  const solid = merge(walls);
  solid.computeBoundingBox();
  const b = solid.boundingBox!;
  return {
    walls: solid,
    roof: merge(roof),
    trim: merge(trim),
    panes: merge(panes),
    edges: mergeGeometries(edgeParts)!,
    radius: Math.hypot(b.max.x - b.min.x, b.max.z - b.min.z) / 2,
  };
}

const BUILDERS: Record<KitName, () => KitModel> = {
  /** Gabled house with chimney, door and two storeys of windows. */
  townhouse() {
    const panes: THREE.BufferGeometry[] = [];
    fourSides(panes, 1.7, 1.3, 0.42, [3, 2], 0.22, 0.3);
    fourSides(panes, 1.7, 1.3, 1.02, [3, 2], 0.22, 0.3);
    return model(
      [box(1.7, 1.4, 1.3)],
      [gable(1.86, 0.62, 1.46, 1.4)],
      [box(0.18, 0.5, 0.18, 0.46, 1.62, -0.24), box(0.3, 0.46, 0.06, 0, 0, 0.66), box(1.8, 0.07, 1.4, 0, 1.36)],
      panes
    );
  },
  /** Arcaded ground floor, two upper storeys, cornice and low hip roof. */
  palazzo() {
    const columns = [-1.0, -0.6, -0.2, 0.2, 0.6, 1.0].map((x) => box(0.09, 0.66, 0.09, x, 0, 0.78));
    const panes: THREE.BufferGeometry[] = [];
    fourSides(panes, 2.2, 1.66, 1.08, [5, 3], 0.2, 0.32);
    fourSides(panes, 2.2, 1.66, 1.6, [5, 3], 0.2, 0.26);
    return model(
      [box(2.2, 0.66, 1.3, 0, 0, -0.18), box(2.2, 1.24, 1.66, 0, 0.66)],
      [hip(2.34, 0.42, 1.8, 1.99)],
      [...columns, box(2.34, 0.09, 1.8, 0, 1.9), box(2.26, 0.06, 1.72, 0, 0.66)],
      panes
    );
  },
  /** Mid-rise office with a set-back top floor and roof plant. */
  office() {
    const panes: THREE.BufferGeometry[] = [];
    for (let floor = 0; floor < 4; floor++) fourSides(panes, 1.6, 1.4, 0.42 + floor * 0.54, [4, 3], 0.22, 0.28);
    fourSides(panes, 1.2, 1.0, 2.62, [3, 2], 0.24, 0.3);
    return model(
      [box(1.6, 2.3, 1.4), box(1.2, 0.56, 1.0, 0, 2.3)],
      [box(1.7, 0.08, 1.5, 0, 2.3), box(1.3, 0.08, 1.1, 0, 2.86)],
      [box(0.34, 0.2, 0.3, -0.25, 2.94), box(0.04, 0.6, 0.04, 0.35, 2.94)],
      panes
    );
  },
  /** Slim glass tower: three setbacks, a floor line per storey and a mast. */
  tower() {
    const panes: THREE.BufferGeometry[] = [];
    for (let floor = 0; floor < 8; floor++) fourSides(panes, 1.4, 1.4, 0.4 + floor * 0.38, [1, 1], 1.04, 0.13);
    for (let floor = 0; floor < 4; floor++) fourSides(panes, 1.1, 1.1, 3.4 + floor * 0.34, [1, 1], 0.8, 0.12);
    for (let floor = 0; floor < 2; floor++) fourSides(panes, 0.8, 0.8, 4.86 + floor * 0.3, [1, 1], 0.54, 0.11);
    return model(
      [box(1.4, 3.2, 1.4), box(1.1, 1.45, 1.1, 0, 3.2), box(0.8, 0.7, 0.8, 0, 4.65)],
      [box(1.48, 0.07, 1.48, 0, 3.2), box(1.18, 0.07, 1.18, 0, 4.65), box(0.86, 0.07, 0.86, 0, 5.35)],
      [box(0.05, 0.9, 0.05, 0, 5.4), box(1.66, 0.3, 1.66)],
      panes
    );
  },
  /** Barcelona block: chamfered corners around an open courtyard. */
  eixample() {
    const octagon = (r: number) =>
      Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r);
      });
    const ring = (outer: number, inner: number, h: number, y: number) => {
      const shape = new THREE.Shape(octagon(outer));
      shape.holes.push(new THREE.Path(octagon(inner).reverse()));
      return new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false })
        .rotateX(-Math.PI / 2)
        .translate(0, y, 0);
    };
    const panes: THREE.BufferGeometry[] = [];
    const face = 1.5 * Math.cos(Math.PI / 8);
    for (let side = 0; side < 8; side++) {
      for (const y of [0.4, 0.86, 1.32]) paneRow(panes, (side / 8) * Math.PI * 2, face, 0.66, y, 3, 0.17, 0.27);
    }
    const tanks = [0.8, 2.4, 4.1].map((a) => box(0.26, 0.2, 0.26, Math.cos(a) * 1.08, 1.66, Math.sin(a) * 1.08));
    return model([ring(1.5, 0.75, 1.6, 0)], [ring(1.57, 0.7, 0.07, 1.6)], [...tanks, ring(1.54, 1.48, 0.05, 0.62)], panes);
  },
  /** Modernist slab raised on columns, with sun-breaker fins. */
  pilotis() {
    const columns = [-1.1, -0.37, 0.37, 1.1].flatMap((x) =>
      [-0.45, 0.45].map((z) => box(0.1, 0.5, 0.1, x, 0, z))
    );
    const fins = Array.from({ length: 10 }, (_, i) => -1.26 + i * 0.28).flatMap((x) => [
      box(0.04, 1.16, 0.18, x, 0.56, 0.68),
      box(0.04, 1.16, 0.18, x, 0.56, -0.68),
    ]);
    const panes: THREE.BufferGeometry[] = [];
    fourSides(panes, 2.6, 1.3, 0.86, [9, 3], 0.18, 0.3);
    fourSides(panes, 2.6, 1.3, 1.42, [9, 3], 0.18, 0.3);
    return model(
      [box(2.6, 1.3, 1.3, 0, 0.5)],
      [box(2.78, 0.1, 1.5, 0, 1.8), box(0.7, 0.3, 0.6, -0.6, 1.9)],
      [...columns, ...fins],
      panes
    );
  },
};

const cache = new Map<KitName, KitModel>();

export function kitModel(name: KitName): KitModel {
  let found = cache.get(name);
  if (!found) {
    found = BUILDERS[name]();
    cache.set(name, found);
  }
  return found;
}

export function addKit(
  group: THREE.Group,
  mats: KitMaterials,
  name: KitName,
  x: number,
  z: number,
  rotY = 0,
  scale = 1,
  heightScale = 1
) {
  const kit = kitModel(name);
  const building = new THREE.Group();
  building.position.set(x, 0, z);
  building.rotation.y = rotY;
  building.scale.set(scale, scale * heightScale, scale);
  building.add(
    new THREE.Mesh(kit.walls, mats.walls),
    new THREE.Mesh(kit.roof, mats.roof),
    new THREE.Mesh(kit.trim, mats.trim),
    new THREE.Mesh(kit.panes, mats.panes),
    new THREE.LineSegments(kit.edges, mats.edges)
  );
  group.add(building);
}

/**
 * Merges every still, untextured mesh and outline of a city into one object per material.
 * Anything under a node marked `userData.dynamic` is left alone so it can keep moving.
 */
export function bakeStatic(root: THREE.Group) {
  root.updateMatrixWorld(true);
  const toLocal = root.matrixWorld.clone().invert();
  const solids = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const lines = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const done: THREE.Object3D[] = [];

  const visit = (node: THREE.Object3D) => {
    if (node.userData.dynamic) return;
    const mesh = node as THREE.Mesh;
    const material = mesh.material as THREE.MeshStandardMaterial & THREE.LineBasicMaterial;
    const isSolid =
      mesh.isMesh && !(mesh as unknown as THREE.InstancedMesh).isInstancedMesh && material?.isMeshStandardMaterial && !material.map;
    const isLine =
      (node as THREE.LineSegments).isLineSegments &&
      material?.isLineBasicMaterial &&
      !(material as unknown as THREE.LineDashedMaterial).isLineDashedMaterial;

    if ((isSolid || isLine) && mesh.geometry.getAttribute('position')) {
      const source = mesh.geometry;
      const geo = source.index ? source.toNonIndexed() : source.clone();
      for (const name of Object.keys(geo.attributes)) {
        if (name !== 'position' && !(isSolid && name === 'normal')) geo.deleteAttribute(name);
      }
      geo.clearGroups();
      geo.applyMatrix4(toLocal.clone().multiply(node.matrixWorld));
      const bucket = isSolid ? solids : lines;
      bucket.set(material, [...(bucket.get(material) ?? []), geo]);
      done.push(node);
    }
    node.children.forEach(visit);
  };
  visit(root);

  // Children that were not merged (a moving part hung on a still one) move up to the root first.
  const merged = new Set(done);
  for (const node of done) {
    for (const child of [...node.children]) if (!merged.has(child)) root.attach(child);
  }
  for (const node of done) node.removeFromParent();

  for (const [material, parts] of solids) root.add(new THREE.Mesh(mergeGeometries(parts)!, material));
  for (const [material, parts] of lines) root.add(new THREE.LineSegments(mergeGeometries(parts)!, material));
}
