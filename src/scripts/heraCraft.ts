/**
 * The Hera spacecraft and its two CubeSats, Milani and Juventas.
 * A stylised model: crinkled thermal foil, solar cells, the high-gain dish and the instrument deck.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { random } from './heraRocks';

const canvas = (size: number, height = size) => {
  const el = document.createElement('canvas');
  el.width = size;
  el.height = height;
  return { el, ctx: el.getContext('2d')! };
};

/** Normal map of crinkled foil: many small flat facets, each tilted its own way. Tiles cleanly. */
function crinkleTexture(): THREE.CanvasTexture {
  const size = 384;
  const cells = 17;
  const rand = random(31);
  const sites = Array.from({ length: cells * cells }, (_, i) => ({
    x: ((i % cells) + rand()) / cells,
    y: (Math.floor(i / cells) + rand()) / cells,
    nx: (rand() - 0.5) * 0.6,
    ny: (rand() - 0.5) * 0.6,
  }));
  const { el, ctx } = canvas(size);
  const image = ctx.createImageData(size, size);
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const u = px / size;
      const v = py / size;
      let best = Infinity;
      let second = Infinity;
      let hit = sites[0];
      const cx = Math.floor(u * cells);
      const cy = Math.floor(v * cells);
      for (let oy = -1; oy <= 1; oy++) {
        for (let ox = -1; ox <= 1; ox++) {
          const gx = (cx + ox + cells) % cells;
          const gy = (cy + oy + cells) % cells;
          const site = sites[gy * cells + gx];
          let dx = Math.abs(site.x - u);
          let dy = Math.abs(site.y - v);
          dx = Math.min(dx, 1 - dx);
          dy = Math.min(dy, 1 - dy);
          const d = dx * dx + dy * dy;
          if (d < best) {
            second = best;
            best = d;
            hit = site;
          } else if (d < second) second = d;
        }
      }
      const crease = Math.sqrt(second) - Math.sqrt(best) < 0.008 ? 0.6 : 1;
      const at = (py * size + px) * 4;
      image.data[at] = 128 + hit.nx * 127 * crease;
      image.data[at + 1] = 128 + hit.ny * 127 * crease;
      image.data[at + 2] = 232;
      image.data[at + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(el);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/** One face of a solar panel: rows of dark blue cells with silver gaps and fine conductors. */
function cellTexture(): THREE.CanvasTexture {
  const { el, ctx } = canvas(512, 416);
  const rand = random(7);
  ctx.fillStyle = '#8d9bb4';
  ctx.fillRect(0, 0, 512, 416);
  ctx.fillStyle = '#0b1226';
  ctx.fillRect(5, 5, 502, 406);
  const cols = 8;
  const rows = 5;
  const w = 496 / cols;
  const h = 400 / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = 8 + c * w;
      const y = 8 + r * h;
      const fill = ctx.createLinearGradient(x, y, x + w, y + h);
      const light = 16 + rand() * 10;
      fill.addColorStop(0, `hsl(222 72% ${light + 7}%)`);
      fill.addColorStop(1, `hsl(228 74% ${light}%)`);
      ctx.fillStyle = fill;
      ctx.fillRect(x + 1.5, y + 1.5, w - 3, h - 3);
      ctx.fillStyle = 'rgba(190, 210, 245, 0.55)';
      ctx.fillRect(x + w * 0.33, y + 1.5, 1.2, h - 3);
      ctx.fillRect(x + w * 0.67, y + 1.5, 1.2, h - 3);
      ctx.fillStyle = 'rgba(170, 195, 240, 0.14)';
      for (let k = 8; k < h - 4; k += 7) ctx.fillRect(x + 2, y + k, w - 4, 0.8);
    }
  }
  const texture = new THREE.CanvasTexture(el);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function labelTexture(text: string): THREE.CanvasTexture {
  const { el, ctx } = canvas(256, 80);
  ctx.fillStyle = '#e9ecf2';
  ctx.fillRect(0, 0, 256, 80);
  ctx.fillStyle = '#16305c';
  ctx.font = '700 46px "Space Grotesk", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = '8px';
  ctx.fillText(text, 132, 43);
  const texture = new THREE.CanvasTexture(el);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** The spacecraft and both CubeSats share one set, so the textures are only drawn once. */
let shared: { envMap: THREE.Texture; materials: ReturnType<typeof makeMaterials> } | undefined;
function materialsFor(envMap: THREE.Texture) {
  if (shared?.envMap !== envMap) shared = { envMap, materials: makeMaterials(envMap) };
  return shared.materials;
}

function makeMaterials(envMap: THREE.Texture) {
  const crinkle = crinkleTexture();
  const cells = cellTexture();
  const std = (options: THREE.MeshStandardMaterialParameters, reflect = 1) =>
    new THREE.MeshStandardMaterial({ envMap, envMapIntensity: reflect, ...options });
  return {
    gold: std({ color: 0xd9a03c, metalness: 1, roughness: 0.4, normalMap: crinkle, normalScale: new THREE.Vector2(0.5, 0.5) }, 1.2),
    black: std({ color: 0x262a33, metalness: 0.75, roughness: 0.42, normalMap: crinkle, normalScale: new THREE.Vector2(0.6, 0.6) }),
    white: std({ color: 0xe6e9ef, metalness: 0.05, roughness: 0.5 }, 0.55),
    metal: std({ color: 0xc3cad6, metalness: 1, roughness: 0.3 }, 1.1),
    dark: std({ color: 0x3b4252, metalness: 0.85, roughness: 0.45 }),
    lens: std({ color: 0x0a1533, metalness: 1, roughness: 0.04 }, 2.2),
    nozzle: std({ color: 0x8a6f58, metalness: 0.95, roughness: 0.34, side: THREE.DoubleSide }),
    cells: std({ map: cells, metalness: 0.3, roughness: 0.36, emissive: 0xffffff, emissiveMap: cells, emissiveIntensity: 0.28 }, 0.7),
  };
}

type Materials = ReturnType<typeof makeMaterials>;

/** Small helpers so each part reads as one line: shape, material, place, and optional turn. */
function workshop(parent: THREE.Object3D) {
  const add = (
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    at: [number, number, number],
    turn: [number, number, number] = [0, 0, 0]
  ) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...at);
    mesh.rotation.set(...turn);
    parent.add(mesh);
    return mesh;
  };
  const box = (w: number, h: number, d: number, r = Math.min(w, h, d) * 0.12) =>
    new RoundedBoxGeometry(w, h, d, 2, r);
  const tube = (top: number, bottom: number, height: number, open = false) =>
    new THREE.CylinderGeometry(top, bottom, height, 24, 1, open);
  /** A thin rod from one point to another. */
  const rod = (from: THREE.Vector3, to: THREE.Vector3, radius: number, material: THREE.Material) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, from.distanceTo(to), 8), material);
    mesh.position.copy(from).add(to).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
    parent.add(mesh);
    return mesh;
  };
  return { add, box, tube, rod };
}

/** Joins the still parts that share a material, so the model costs a handful of draw calls. */
function weld(group: THREE.Group, shadows: boolean) {
  group.updateMatrixWorld(true);
  const toLocal = group.matrixWorld.clone().invert();
  const buckets = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const meshes: THREE.Mesh[] = [];
  group.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    meshes.push(mesh);
    const geo = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    geo.clearGroups();
    geo.applyMatrix4(toLocal.clone().multiply(mesh.matrixWorld));
    const material = mesh.material as THREE.Material;
    buckets.set(material, [...(buckets.get(material) ?? []), geo]);
  });
  for (const mesh of meshes) {
    mesh.removeFromParent();
    mesh.geometry.dispose();
  }
  for (const [material, geos] of buckets) {
    const merged = new THREE.Mesh(mergeGeometries(geos), material);
    merged.castShadow = shadows;
    merged.receiveShadow = shadows;
    group.add(merged);
    geos.forEach((geo) => geo.dispose());
  }
}

/** A solar wing made of hinged panels, reaching out along +x from its root. */
function wing(m: Materials, panels: number, width: number, depth: number, gap: number): THREE.Group {
  const group = new THREE.Group();
  const { add, box, rod } = workshop(group);
  const yoke = gap * 5;
  rod(new THREE.Vector3(0, 0, 0), new THREE.Vector3(yoke, 0, depth * 0.34), depth * 0.02, m.metal);
  rod(new THREE.Vector3(0, 0, 0), new THREE.Vector3(yoke, 0, -depth * 0.34), depth * 0.02, m.metal);
  for (let i = 0; i < panels; i++) {
    const x = yoke + width / 2 + i * (width + gap);
    add(box(width, depth * 0.028, depth, depth * 0.01), m.dark, [x, 0, 0]);
    add(new THREE.PlaneGeometry(width * 0.965, depth * 0.955), m.cells, [x, depth * 0.0155, 0], [-Math.PI / 2, 0, 0]);
    // Stiffening ribs on the back.
    for (const k of [-0.3, 0, 0.3]) {
      add(box(width * 0.94, depth * 0.016, depth * 0.03), m.metal, [x, -depth * 0.02, k * depth]);
    }
    if (i < panels - 1) {
      for (const hz of [-0.32, 0.32]) {
        add(box(gap * 1.6, depth * 0.05, depth * 0.09), m.metal, [x + width / 2 + gap / 2, 0, hz * depth]);
      }
    }
  }
  return group;
}

export interface Craft {
  group: THREE.Group;
  wings: THREE.Group[];
  /** Where the altimeter beam starts, in the craft's own coordinates. */
  altimeter: THREE.Vector3;
  /** Navigation lights: position and colour. */
  lamps: Array<{ at: THREE.Vector3; color: number }>;
}

export function buildHera(envMap: THREE.Texture, shadows: boolean): Craft {
  const m = materialsFor(envMap);
  const group = new THREE.Group();
  const body = new THREE.Group();
  const { add, box, tube, rod } = workshop(body);
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

  // Bus: foil-wrapped box with metal corner rails and darker service panels.
  add(box(3.4, 3.3, 3.5, 0.1), m.gold, [0, 0, 0]);
  for (const x of [-1.7, 1.7]) {
    for (const y of [-1.65, 1.65]) add(box(0.11, 0.11, 3.54), m.metal, [x, y, 0]);
    for (const z of [-1.75, 1.75]) add(box(0.11, 3.34, 0.11), m.metal, [x, 0, z]);
  }
  for (const y of [-1.65, 1.65]) {
    for (const z of [-1.75, 1.75]) add(box(3.44, 0.11, 0.11), m.metal, [0, y, z]);
  }
  add(box(3.0, 0.1, 3.1), m.black, [0, 1.68, 0]);
  add(box(0.08, 2.9, 3.0), m.black, [-1.72, 0, 0]);
  add(box(2.9, 2.8, 0.08), m.black, [0, 0, -1.77]);

  // Right-hand face: white radiators, the mission name and a CubeSat deployer.
  for (const z of [-0.98, -0.34]) add(box(0.07, 1.7, 0.56), m.white, [1.73, 0.5, z]);
  const decal = new THREE.MeshStandardMaterial({ map: labelTexture('HERA'), roughness: 0.6, envMap });
  add(new THREE.PlaneGeometry(1.4, 0.44), decal, [1.77, 1.22, 0.74], [0, Math.PI / 2, 0]);
  add(box(0.5, 1.15, 1.0), m.dark, [1.95, 0.15, 0.82]);
  add(box(0.1, 0.95, 0.8), m.metal, [2.22, 0.15, 0.82]);
  for (const y of [-0.22, 0.52]) rod(v(2.28, y, 0.45), v(2.28, y, 1.19), 0.03, m.dark);

  // High-gain antenna: white parabolic reflector, rim, and a feed held on three struts.
  const profile = Array.from({ length: 25 }, (_, i) => {
    const r = (i / 24) * 1.42;
    return new THREE.Vector2(r, r * r * 0.23);
  });
  const dish = new THREE.LatheGeometry(profile, 56);
  dish.rotateX(Math.PI / 2);
  const reflector = new THREE.MeshStandardMaterial({ color: 0xdfe3ea, metalness: 0.2, roughness: 0.42, side: THREE.DoubleSide, envMap, envMapIntensity: 0.6 });
  add(tube(0.34, 0.46, 0.22), m.dark, [0, -0.08, 1.82], [Math.PI / 2, 0, 0]);
  add(dish, reflector, [0, -0.08, 1.93]);
  add(new THREE.TorusGeometry(1.42, 0.035, 8, 72), m.metal, [0, -0.08, 1.93 + 1.42 * 1.42 * 0.23]);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 2;
    rod(v(Math.cos(a) * 1.3, -0.08 + Math.sin(a) * 1.3, 2.32), v(0, -0.08, 3.05), 0.022, m.metal);
  }
  add(tube(0.1, 0.17, 0.3), m.gold, [0, -0.08, 3.05], [Math.PI / 2, 0, 0]);
  add(tube(0.035, 0.035, 0.9), m.metal, [0, -0.08, 2.5], [Math.PI / 2, 0, 0]);

  // Instrument deck: two framing cameras, the thermal imager, the altimeter and star trackers.
  for (const x of [-0.95, -0.35]) {
    add(tube(0.24, 0.24, 0.5), m.black, [x, 2.0, 1.0]);
    add(tube(0.27, 0.27, 0.62, true), m.dark, [x, 2.0, 1.45], [Math.PI / 2, 0, 0]);
    add(new THREE.SphereGeometry(0.19, 24, 16), m.lens, [x, 2.0, 1.55]);
    add(new THREE.TorusGeometry(0.27, 0.025, 8, 32), m.metal, [x, 2.0, 1.76]);
  }
  add(box(0.7, 0.5, 0.75), m.gold, [0.55, 2.0, 1.0]);
  add(tube(0.19, 0.19, 0.16), m.metal, [0.55, 2.0, 1.45], [Math.PI / 2, 0, 0]);
  add(new THREE.SphereGeometry(0.13, 20, 12), m.lens, [0.55, 2.0, 1.47]);
  add(box(0.5, 0.36, 0.5), m.white, [1.25, 1.93, 0.55]);
  add(tube(0.11, 0.11, 0.14), m.dark, [1.25, 1.93, 0.85], [Math.PI / 2, 0, 0]);
  for (const [x, lean] of [[-1.1, 0.5], [-0.45, -0.35]] as const) {
    add(box(0.32, 0.28, 0.32), m.dark, [x, 1.88, -0.9]);
    add(tube(0.21, 0.11, 0.42, true), m.black, [x + lean * 0.16, 2.2, -0.98], [-0.35, 0, -lean]);
  }
  for (const x of [0.6, 1.3]) {
    rod(v(x, 1.7, -1.3), v(x * 1.08, 2.75, -1.45), 0.028, m.metal);
    add(new THREE.SphereGeometry(0.11, 16, 12), m.white, [x * 1.08, 2.8, -1.45]);
  }

  // Underside: launch adapter ring, four main engines and small control thrusters.
  add(new THREE.TorusGeometry(1.15, 0.11, 12, 56), m.metal, [0, -1.72, 0], [Math.PI / 2, 0, 0]);
  const bell = new THREE.LatheGeometry(
    [[0.07, 0], [0.1, -0.09], [0.15, -0.22], [0.2, -0.38], [0.24, -0.52]].map(([x, y]) => new THREE.Vector2(x, y)),
    28
  );
  for (const x of [-0.48, 0.48]) {
    for (const z of [-0.48, 0.48]) {
      add(tube(0.12, 0.12, 0.2), m.dark, [x, -1.74, z]);
      add(bell.clone(), m.nozzle, [x, -1.82, z]);
    }
  }
  bell.dispose();
  for (const x of [-1.5, 1.5]) {
    for (const z of [-1.55, 1.55]) {
      add(box(0.22, 0.2, 0.22), m.dark, [x, -1.72, z]);
      add(tube(0.02, 0.075, 0.17, true), m.nozzle, [x * 1.04, -1.9, z * 1.04]);
    }
  }
  weld(body, shadows);
  group.add(body);

  // Two solar wings on drive hubs, turned so the cells catch the sun.
  const wings = [-1, 1].map((side) => {
    const hub = new THREE.Group();
    const parts = workshop(hub);
    parts.add(parts.tube(0.2, 0.26, 0.55), m.metal, [side * 1.95, 0, 0], [0, 0, Math.PI / 2]);
    weld(hub, shadows);
    group.add(hub);

    const array = wing(m, 3, 2.55, 2.2, 0.13);
    weld(array, shadows);
    array.position.set(side * 2.2, 0, 0);
    if (side < 0) array.rotation.set(0, Math.PI, 0);
    const pivot = new THREE.Group();
    pivot.add(array);
    group.add(pivot);
    return pivot;
  });

  return {
    group,
    wings,
    altimeter: new THREE.Vector3(1.25, 1.93, 0.9),
    lamps: [
      { at: new THREE.Vector3(-10.9, 0, 0), color: 0xff4d4d },
      { at: new THREE.Vector3(10.9, 0, 0), color: 0x46e08a },
      { at: new THREE.Vector3(1.4, 2.95, -1.45), color: 0xffffff },
    ],
  };
}

/** A 6U CubeSat. Juventas carries long radar antennas; Milani carries a camera. */
export function buildCubeSat(envMap: THREE.Texture, kind: 'juventas' | 'milani', shadows: boolean): THREE.Group {
  const m = materialsFor(envMap);
  const group = new THREE.Group();
  const { add, box, tube, rod } = workshop(group);
  add(box(0.72, 0.56, 1.05), m.gold, [0, 0, 0]);
  for (const x of [-0.36, 0.36]) {
    for (const y of [-0.28, 0.28]) add(box(0.06, 0.06, 1.09), m.metal, [x, y, 0]);
  }
  add(box(0.6, 0.05, 0.9), m.black, [0, 0.29, 0]);
  add(tube(0.15, 0.15, 0.18), m.dark, [-0.13, 0, 0.6], [Math.PI / 2, 0, 0]);
  add(new THREE.SphereGeometry(0.1, 18, 12), m.lens, [-0.13, 0, 0.66]);
  add(box(0.2, 0.2, 0.1), m.white, [0.19, 0.08, 0.56]);

  for (const side of [-1, 1]) {
    const array = wing(m, 2, 0.66, 0.9, 0.045);
    array.position.set(side * 0.36, 0, 0);
    array.rotation.set(side < 0 ? -0.8 : 0.8, side < 0 ? Math.PI : 0, 0);
    group.add(array);
  }
  if (kind === 'juventas') {
    for (const x of [-1, 1]) {
      for (const y of [-1, 1]) {
        rod(new THREE.Vector3(x * 0.3, y * 0.24, -0.5), new THREE.Vector3(x * 1.5, y * 1.15, -1.1), 0.014, m.metal);
      }
    }
  } else {
    rod(new THREE.Vector3(0, 0.3, -0.35), new THREE.Vector3(0, 1.0, -0.6), 0.018, m.metal);
    add(new THREE.SphereGeometry(0.07, 12, 10), m.white, [0, 1.02, -0.6]);
  }
  weld(group, shadows);
  return group;
}
