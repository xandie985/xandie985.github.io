/**
 * The opening view: Hera and its CubeSats at the Didymos binary.
 * It brings its own sunlight, reflections and shadows, which fade out as you scroll into the cities.
 */
import * as THREE from 'three';
import { buildBody, random } from './heraRocks';
import { buildCubeSat, buildHera } from './heraCraft';

const SUN = new THREE.Vector3(-0.66, 0.5, 0.56).normalize();
const DIDYMOS = new THREE.Vector3(6.2, 5.3, -12);
const ORBIT = { radius: 7.6, tilt: 1.7, start: 2.45, speed: 0.07 };

export interface HeraScene {
  /** presence is 1 in deep space and 0 once a city has taken over. */
  update: (time: number, presence: number) => void;
  setTheme: (dark: boolean) => void;
}

/** A dim sky with a few bright softboxes, only used as what the metal parts reflect. */
function reflections(renderer: THREE.WebGLRenderer): THREE.Texture {
  const sky = new THREE.Scene();
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(60, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vDir;
        void main() {
          vec3 low = vec3(0.10, 0.08, 0.07);
          vec3 high = vec3(0.035, 0.06, 0.13);
          vec3 band = vec3(0.10, 0.17, 0.30) * pow(1.0 - abs(vDir.y), 4.0);
          gl_FragColor = vec4(mix(low, high, smoothstep(-0.6, 0.6, vDir.y)) + band, 1.0);
        }`,
    })
  );
  sky.add(dome);
  const softbox = (color: number, strength: number, dir: THREE.Vector3, w: number, h: number) => {
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(strength), side: THREE.DoubleSide })
    );
    panel.position.copy(dir).normalize().multiplyScalar(45);
    panel.lookAt(0, 0, 0);
    sky.add(panel);
  };
  softbox(0xfff1da, 11, SUN, 14, 14);
  softbox(0xffffff, 2.6, new THREE.Vector3(0.9, 0.25, 0.55), 6, 46);
  softbox(0x5aa9ff, 2.2, new THREE.Vector3(-0.3, 0.1, -1), 40, 14);
  softbox(0xffa861, 1.1, new THREE.Vector3(0.45, -1, 0.25), 34, 24);
  softbox(0xcfe0ff, 1.4, new THREE.Vector3(0.1, 1, 0.5), 30, 10);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const texture = pmrem.fromScene(sky, 0.015).texture;
  pmrem.dispose();
  return texture;
}

function glowTexture(): THREE.CanvasTexture {
  const el = document.createElement('canvas');
  el.width = el.height = 64;
  const ctx = el.getContext('2d')!;
  const fill = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  fill.addColorStop(0, 'rgba(255,255,255,1)');
  fill.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  fill.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(el);
}

export function createHeraScene(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  origin: THREE.Vector3,
  dark: boolean
): HeraScene {
  // Phones get lighter rocks and no shadow pass.
  const low = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 760;
  const shadows = !low;

  const root = new THREE.Group();
  root.position.copy(origin);
  scene.add(root);
  const envMap = reflections(renderer);
  const glow = glowTexture();

  const sun = new THREE.DirectionalLight(0xfff0dc, 0);
  const rim = new THREE.DirectionalLight(0x5fa8ff, 0);
  const focus = new THREE.Vector3(1.5, 1.5, -5).add(origin);
  sun.position.copy(focus).addScaledVector(SUN, 46);
  rim.position.copy(focus).add(new THREE.Vector3(32, -6, -26));
  sun.target.position.copy(focus);
  rim.target.position.copy(focus);
  scene.add(sun, rim, sun.target, rim.target);
  if (shadows) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 17, bottom: -17, near: 12, far: 85 });
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.035;
  }

  /* Spacecraft */
  const hera = buildHera(envMap, shadows);
  hera.group.scale.setScalar(0.95);
  root.add(hera.group);

  const cubes = [
    { sat: buildCubeSat(envMap, 'juventas', shadows), center: new THREE.Vector3(-8.6, 6.6, -5), spread: new THREE.Vector3(3, 0.9, 1.6), phase: 0.5, speed: 0.11 },
    { sat: buildCubeSat(envMap, 'milani', shadows), center: new THREE.Vector3(7.4, -5.4, 2.5), spread: new THREE.Vector3(2.8, 0.8, 1.5), phase: 2.6, speed: -0.09 },
  ];
  cubes.forEach(({ sat }) => {
    sat.scale.setScalar(1.05);
    root.add(sat);
  });

  /* Asteroids */
  const didymos = buildBody({
    radius: 4.1, seed: 5, ridge: 0.1, flatten: 0.84, lumps: 0.16, craters: 34,
    detail: low ? 28 : 44, boulders: low ? 280 : 1000, boulderSize: [0.035, 0.42], shadows,
  });
  didymos.group.position.copy(DIDYMOS);
  didymos.group.rotation.z = 0.12;
  root.add(didymos.group);
  const dimorphos = buildBody({
    radius: 1.3, seed: 19, ridge: 0, flatten: 0.8, lumps: 0.24, craters: 14,
    detail: low ? 16 : 24, boulders: low ? 220 : 700, boulderSize: [0.022, 0.24], shadows,
  });
  root.add(dimorphos.group);

  const orbitPoint = (angle: number, target: THREE.Vector3) =>
    target.set(
      DIDYMOS.x + Math.cos(angle) * ORBIT.radius,
      DIDYMOS.y + Math.sin(angle) * ORBIT.tilt,
      DIDYMOS.z + Math.sin(angle) * ORBIT.radius
    );

  const orbitMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.2, depthWrite: false });
  root.add(
    new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: 160 }, (_, i) => orbitPoint((i / 160) * Math.PI * 2, new THREE.Vector3()))
      ),
      orbitMat
    )
  );

  /* Dust: a loose halo around the pair, and the debris tail Dimorphos kept after DART hit it. */
  const rand = random(71);
  const cloud = (count: number, size: number, place: (p: THREE.Vector3) => number) => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const p = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const shade = place(p);
      p.toArray(positions, i * 3);
      colors.fill(shade, i * 3, i * 3 + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({ size, map: glow, vertexColors: true, transparent: true, depthWrite: false });
    const points = new THREE.Points(geo, material);
    root.add(points);
    return { points, material };
  };
  const halo = cloud(low ? 260 : 700, 0.13, (p) => {
    const a = rand() * Math.PI * 2;
    const r = 5.2 + rand() ** 1.6 * 7;
    p.set(Math.cos(a) * r, (rand() - 0.5) * 1.5 + Math.sin(a) * r * 0.2, Math.sin(a) * r);
    return 0.25 + rand() * 0.75;
  });
  halo.points.position.copy(DIDYMOS);
  const away = SUN.clone().negate().add(new THREE.Vector3(0, -0.35, 0)).normalize();
  const tail = cloud(low ? 300 : 900, 0.16, (p) => {
    const along = rand() ** 1.5;
    const width = 0.35 + along * 1.5;
    p.copy(away).multiplyScalar(1.2 + along * 9.5);
    p.x += (rand() - 0.5) * width;
    p.y += (rand() - 0.5) * width;
    p.z += (rand() - 0.5) * width;
    return (1 - along) ** 1.6 * (0.3 + rand() * 0.7);
  });

  /* Laser altimeter, ranging from Hera to the surface of Didymos. */
  const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 8, 1, true);
  beamGeo.translate(0, 0.5, 0);
  const beamMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
  const beam = new THREE.Mesh(beamGeo, beamMat);
  root.add(beam);
  const sprite = (size: number, color: number) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color, transparent: true, depthWrite: false }));
    s.scale.setScalar(size);
    root.add(s);
    return s;
  };
  const spot = sprite(0.8, 0x6ff2dc);

  /* Radio links: a faint line to each CubeSat with a packet running along it. */
  const linkMat = new THREE.LineDashedMaterial({ dashSize: 0.22, gapSize: 0.34, transparent: true, opacity: 0.3, depthWrite: false });
  const links = cubes.map(() => {
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), linkMat);
    line.frustumCulled = false;
    root.add(line);
    return { line, packet: sprite(0.55, 0x8fd0ff) };
  });
  const lamps = hera.lamps.map((lamp) => ({ ...lamp, sprite: sprite(0.55, lamp.color) }));

  let isDark = dark;
  const setTheme = (next: boolean) => {
    isDark = next;
    didymos.setTint(next ? 0x8f857a : 0xa79d92);
    dimorphos.setTint(next ? 0x988a7b : 0xafa193);
    orbitMat.color.setHex(next ? 0x7fb4ff : 0x3b6fb5);
    linkMat.color.setHex(next ? 0x8fd0ff : 0x2563a8);
    const blending = next ? THREE.AdditiveBlending : THREE.NormalBlending;
    const glows = [beamMat, spot.material, ...links.map((l) => l.packet.material), ...lamps.map((l) => l.sprite.material)];
    for (const material of [halo.material, tail.material, ...glows]) {
      material.blending = blending;
      material.needsUpdate = true;
    }
    halo.material.color.setHex(next ? 0xb9c6da : 0x77716a);
    halo.material.opacity = next ? 0.5 : 0.35;
    tail.material.color.setHex(next ? 0xd8c4a6 : 0x8a7f70);
    tail.material.opacity = next ? 0.75 : 0.45;
    beamMat.color.setHex(next ? 0x4fe3cc : 0x0f9d8a);
  };
  setTheme(dark);

  const up = new THREE.Vector3(0, 1, 0);
  const from = new THREE.Vector3();
  const to = new THREE.Vector3();

  const update = (time: number, presence: number) => {
    root.visible = presence > 0.005;
    sun.intensity = 3.4 * presence;
    rim.intensity = 2.1 * presence;
    renderer.shadowMap.autoUpdate = root.visible;
    if (!root.visible) return;

    const craft = hera.group;
    craft.position.set(0.2, -0.6 + Math.sin(time * 0.5) * 0.28, 0.5);
    craft.rotation.set(0.14, -0.5 + Math.sin(time * 0.19) * 0.09, -0.11 + Math.sin(time * 0.29) * 0.02);
    hera.wings.forEach((pivot) => {
      pivot.rotation.x = 0.92 + Math.sin(time * 0.13) * 0.06;
    });
    craft.updateMatrix();

    didymos.group.rotation.y = time * 0.05;
    const angle = ORBIT.start + time * ORBIT.speed;
    orbitPoint(angle, dimorphos.group.position);
    // Tidally locked: the same face always looks at Didymos.
    dimorphos.group.rotation.y = -angle;
    tail.points.position.copy(dimorphos.group.position);
    halo.points.rotation.y = time * 0.012;

    from.copy(hera.altimeter).applyMatrix4(craft.matrix);
    to.copy(from).sub(DIDYMOS).normalize().multiplyScalar(3.95).add(DIDYMOS);
    beam.position.copy(from);
    const length = from.distanceTo(to);
    beam.quaternion.setFromUnitVectors(up, to.clone().sub(from).divideScalar(length));
    beam.scale.set(0.032, length, 0.032);
    beamMat.opacity = (isDark ? 0.55 : 0.45) * (0.8 + Math.sin(time * 5) * 0.2);
    spot.position.copy(to);
    spot.material.opacity = 0.65 + Math.sin(time * 3.1) * 0.25;

    cubes.forEach(({ sat, center, spread, phase, speed }, i) => {
      const a = phase + time * speed;
      sat.position.set(
        center.x + Math.cos(a) * spread.x,
        center.y + Math.sin(a * 1.15) * spread.y,
        center.z + Math.sin(a) * spread.z
      );
      sat.rotation.set(0.35 + Math.sin(time * 0.23 + i) * 0.15, 0.6 - a * 0.8, 0.12);

      const { line, packet } = links[i];
      const ends = line.geometry.getAttribute('position') as THREE.BufferAttribute;
      ends.setXYZ(0, craft.position.x, craft.position.y, craft.position.z);
      ends.setXYZ(1, sat.position.x, sat.position.y, sat.position.z);
      ends.needsUpdate = true;
      line.computeLineDistances();
      const run = (time * 0.22 + i * 0.5) % 1;
      packet.position.lerpVectors(sat.position, craft.position, run);
      packet.material.opacity = Math.sin(run * Math.PI) * 0.85;
    });

    lamps.forEach((lamp, i) => {
      lamp.sprite.position.copy(lamp.at);
      if (i < 2) {
        // Wing-tip lamps ride on the tilted wings.
        lamp.sprite.position.applyAxisAngle(new THREE.Vector3(1, 0, 0), hera.wings[i].rotation.x);
      }
      lamp.sprite.position.applyMatrix4(craft.matrix);
      lamp.sprite.material.opacity = (time * 0.7 + i * 0.33) % 1 < 0.14 ? 1 : 0.22;
    });
  };

  return { update, setTheme };
}
