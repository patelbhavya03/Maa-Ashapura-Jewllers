// Bangles, velvet and studio light, shared by the live 3D on the page and the still renders in artwork/.
import * as THREE from 'three';

export type BangleStyle = 'plain' | 'rope' | 'kada' | 'beads' | 'cut';
type Place = (o: THREE.Object3D, i: number, angle: number) => void;

// a small dark studio with softboxes, so the metal has something to reflect
export function studio(renderer: THREE.WebGLRenderer, glow: number) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(glow);
  const box = (x: number, y: number, z: number, w: number, h: number, i: number, c = 0xfff0d8) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(c).multiplyScalar(i), side: 2}));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  box(0, 8, 2, 9, 3, 9); box(-8, 3, 4, 2, 7, 6); box(8, 2, 5, 1.2, 8, 7); box(2, 1, 10, 7, 1.2, 3);
  box(0, -7, 3, 12, 5, 0.7, 0x8a1010); box(0, 2, -9, 10, 2, 2, 0xffc88a);
  return new THREE.PMREMGenerator(renderer).fromScene(s, 0.02).texture;
}
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const noise = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d')!, d = g.createImageData(512, 512);
  for (let i = 0; i < d.data.length; i += 4) { const v = 90 + rnd() * 165; d.data.set([v, v, v, 255], i); }
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); return t;
})();
export const velvet = (c = 0x6d0710) => new THREE.MeshPhysicalMaterial({color: c, roughness: 1, sheen: 1, sheenRoughness: 0.45, sheenColor: 0xd01c2c, envMapIntensity: 0.35, bumpMap: noise, bumpScale: 0.6});
const metals = new Map<string, THREE.MeshStandardMaterial>();
const gold = (rough = 0.2, c = 0xf0b040) => {
  const id = `${rough}-${c}-${detail}`;
  if (!metals.has(id)) metals.set(id, new THREE.MeshStandardMaterial({color: c, metalness: 1, roughness: rough, envMapIntensity: 1.25}));
  return metals.get(id)!;
};

// 1 for close views and stills; lower for the hero wall, where each bangle is small.
let detail = 1;
export const setDetail = (d: number) => (detail = d);
const seg = (n: number, least = 4) => Math.max(least, Math.round(n * detail));

// every bangle is a group whose axis is X; r is the inside radius
export const add = (g: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
const torus = (R: number, t: number, mat: THREE.Material, g: THREE.Object3D, x = 0) => { const m = add(g, new THREE.TorusGeometry(R, t, seg(14, 6), seg(160, 72)), mat); m.rotation.y = Math.PI / 2; m.position.x = x; };
const helix = (R: number, a: number, turns: number, phase: number) => new (class extends THREE.Curve<THREE.Vector3> {
  getPoint(t: number, o = new THREE.Vector3()) {
    const u = t * Math.PI * 2, v = u * turns + phase, k = R + a * Math.cos(v);
    return o.set(a * Math.sin(v), k * Math.cos(u), k * Math.sin(u));
  }
})();
const instanced = (g: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, n: number, place: Place) => {
  const m = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D();
  for (let i = 0; i < n; i++) { o.scale.set(1, 1, 1); place(o, i, (i / n) * Math.PI * 2); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }
  m.castShadow = m.receiveShadow = true; g.add(m);
};
const band = (r: number, w: number, t: number, mat: THREE.Material, g: THREE.Object3D) => {
  const b = 0.018, p = [[r, -w / 2 + b], [r + b, -w / 2], [r + t - b, -w / 2], [r + t, -w / 2 + b], [r + t, w / 2 - b], [r + t - b, w / 2], [r + b, w / 2], [r, w / 2 - b], [r, -w / 2 + b]];
  const m = add(g, new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), seg(260, 90)), mat); m.rotation.z = Math.PI / 2; return m;
};
export const make: Record<BangleStyle, (r: number) => THREE.Group> = {
  plain(r) { const g = new THREE.Group(); torus(r + 0.05, 0.05, gold(0.12), g); return g; },
  rope(r) {
    const g = new THREE.Group();
    for (let i = 0; i < 3; i++) add(g, new THREE.TubeGeometry(helix(r + 0.07, 0.036, 26, (i * Math.PI * 2) / 3), 26 * seg(28, 10), 0.036, seg(7, 5), true), gold(0.18));
    return g;
  },
  beads(r) {
    const g = new THREE.Group(); band(r, 0.13, 0.025, gold(0.25), g);
    instanced(g, new THREE.SphereGeometry(0.05, seg(14, 7), seg(10, 5)), gold(0.12), 68, (o, i, a) => o.position.set(0, Math.cos(a) * (r + 0.055), Math.sin(a) * (r + 0.055)));
    return g;
  },
  kada(r) {
    const g = new THREE.Group(), w = 0.34; band(r, w, 0.05, gold(0.34, 0xe0a035), g);
    torus(r + 0.06, 0.026, gold(0.12), g, -w / 2); torus(r + 0.06, 0.026, gold(0.12), g, w / 2);
    const n = 36, R = r + 0.055;
    instanced(g, new THREE.SphereGeometry(0.034, seg(10, 6), seg(8, 4)), gold(0.12), n, (o, i, a) => o.position.set(0, Math.cos(a) * R, Math.sin(a) * R));
    for (let k = 0; k < 6; k++) instanced(g, new THREE.SphereGeometry(0.026, seg(9, 5), seg(7, 4)), gold(0.16), n, (o, i, a) => {
      const p = (k / 6) * Math.PI * 2, b = a + (Math.sin(p) * 0.055) / R;
      o.position.set(Math.cos(p) * 0.055, Math.cos(b) * R, Math.sin(b) * R);
    });
    for (const s of [-1, 1]) instanced(g, new THREE.SphereGeometry(0.014, seg(6, 4), seg(5, 3)), gold(0.16), n * 4, (o, i, a) => o.position.set(s * 0.115, Math.cos(a) * R, Math.sin(a) * R));
    return g;
  },
  cut(r) {
    const g = new THREE.Group(); band(r, 0.1, 0.03, gold(0.2), g);
    instanced(g, new THREE.OctahedronGeometry(0.062), Object.assign(gold(0.081), {flatShading: true}), 60, (o, i, a) => { o.position.set(0, Math.cos(a) * (r + 0.04), Math.sin(a) * (r + 0.04)); o.rotation.set(-a, 0, 0); });
    return g;
  },
};
export const width: Record<BangleStyle, number> = {plain: 0.11, rope: 0.15, beads: 0.14, kada: 0.42, cut: 0.13};


export function keyLight(mapSize: number) {
  const key = new THREE.DirectionalLight(0xffe2b8, 3.2);
  key.castShadow = true;
  key.shadow.mapSize.set(mapSize, mapSize);
  key.shadow.radius = 7;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.012;
  Object.assign(key.shadow.camera, {left: -7, right: 7, top: 7, bottom: -7, near: 0.5, far: 30});
  key.position.set(-4, 8, 5);
  return key;
}

/** The display wall: three velvet rolls strung with bangles. Returns each roll's bangles, so they can turn. */
export function displayRolls(scene: THREE.Scene, end = 9) {
  function roll(y: number, z: number, x0: number, x1: number, order: BangleStyle[], r = 1) {
    const bangles: THREE.Group[] = [];
    const len = x1 - x0;
    const m = add(scene, new THREE.CapsuleGeometry(r - 0.02, len, 24, 120), velvet()); m.rotation.z = Math.PI / 2; m.position.set((x0 + x1) / 2, y, z);
    let x = x0 + 0.15, i = 0;
    while (x < x1 - 0.1) {
      const k = order[i++ % order.length], w = width[k];
      const b = make[k](r); b.position.set(x + w / 2, y - 0.01, z); b.rotation.set(rnd() * 6, (rnd() - 0.5) * 0.035, (rnd() - 0.5) * 0.035); scene.add(b); bangles.push(b);
      x += w + 0.035 + (i % order.length === 0 ? 0.3 : 0);
    }
    return bangles;
  }

  const back = add(scene, new THREE.PlaneGeometry(60, 40), velvet(0x5a060d));
  back.position.set(0, 0, -5.2);
  return [
    roll(-1.35, 0.6, -0.9, end, ['kada', 'plain', 'plain', 'rope', 'cut', 'plain', 'beads', 'rope']),
    roll(0.95, -1.5, -0.2, end, ['rope', 'plain', 'kada', 'plain', 'beads', 'beads', 'cut', 'plain', 'plain']),
    roll(3.2, -3.6, 0.5, end, ['plain', 'cut', 'cut', 'plain', 'kada', 'rope', 'plain']),
  ];
}
