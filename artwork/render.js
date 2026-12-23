// Original artwork for the Maa Aashapura Jewellers page. Run `node artwork/render.mjs` while `npm run dev` is up.
import * as THREE from 'three';
import {add, displayRolls, keyLight, make, studio, velvet, width} from '/src/three/bangles.ts';

const q = new URLSearchParams(location.search);
const shot = q.get('shot') || 'hero';
const S = {
  hero: {w: 2200, h: 1240},
  phone: {w: 1000, h: 1300},
  ring: {w: 900, h: 900, alpha: true},
  mark: {w: 1400, h: 1050},
}[shot] || {w: 640, h: 640};

const renderer = new THREE.WebGLRenderer({antialias: true, alpha: !!S.alpha, preserveDrawingBuffer: true});
renderer.setSize(S.w, S.h);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.append(renderer.domElement);

const scene = new THREE.Scene();
scene.environment = studio(renderer, {hero: 0x3d2110, phone: 0x3d2110, ring: 0x6b4218, mark: 0x94602a}[shot] ?? 0x5a3614);

const key = keyLight(4096);
scene.add(key, key.target);

let cam;
if (shot === 'hero' || shot === 'phone') {
  scene.background = new THREE.Color(0x3a0409);
  displayRolls(scene);
  if (shot === 'hero') { cam = new THREE.PerspectiveCamera(27, S.w / S.h, 0.1, 80); cam.position.set(-3.6, 2.4, 11.5); cam.lookAt(0.2, 0.15, -0.6); }
  else { cam = new THREE.PerspectiveCamera(30, S.w / S.h, 0.1, 80); cam.position.set(-2.4, 2.6, 11.5); cam.lookAt(1.5, 2.1, -0.6); }
} else if (shot === 'ring') {
  const g = make.kada(1), h = make.plain(1.0); g.rotation.y = Math.PI / 2; scene.add(g);
  cam = new THREE.OrthographicCamera(-1.25, 1.25, 1.25, -1.25, 0.1, 50); cam.position.set(0, 0, 10); cam.lookAt(0, 0, 0);
} else if (make[shot]) {
  const f = add(scene, new THREE.PlaneGeometry(60, 60), velvet(0x5a060d)); f.rotation.x = -Math.PI / 2;
  const b = make[shot](1); b.rotation.z = Math.PI / 2; b.position.y = width[shot] / 2; scene.add(b); key.intensity = 2;
  cam = new THREE.PerspectiveCamera(20, 1, 0.1, 80); cam.position.set(0, 5.6, 5.2); cam.lookAt(0, 0.05, 0.05);
} else if (shot === 'mark') {
  const f = add(scene, new THREE.PlaneGeometry(60, 60), Object.assign(velvet(0x4a050b), {envMapIntensity: 0.1, sheen: 0.35})); f.rotation.x = -Math.PI / 2;
  const g = new THREE.Group(); band(2, 0.95, 0.09, gold(0.26), g); g.rotation.z = Math.PI / 2; g.position.y = 0.48; scene.add(g);
  const c = document.createElement('canvas'); c.width = 2048; c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#1a0c02'; x.font = '700 210px "Arial Narrow", Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('22K916    AB12C3', 1024, 256);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 16; t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; t.colorSpace = THREE.SRGBColorSpace;
  const arc = 1.35, m = new THREE.Mesh(new THREE.CylinderGeometry(1.992, 1.992, 0.68, 100, 1, true, Math.PI - arc / 2, arc), new THREE.MeshStandardMaterial({map: t, transparent: true, side: THREE.BackSide, roughness: 0.7}));
  m.position.y = 0.48; scene.add(m);
  cam = new THREE.PerspectiveCamera(24, S.w / S.h, 0.1, 80); key.intensity = 2.4; key.position.set(-3, 7, 5); { const p = new THREE.PointLight(0xffd9a0, 26); p.position.set(-0.7, 1.7, 0.6); scene.add(p); } cam.position.set(0.4, 3, 4); cam.lookAt(0, 0.45, -1.7);
}
renderer.render(scene, cam);
const out = document.createElement('pre'); out.id = 'out'; out.textContent = renderer.domElement.toDataURL('image/webp', 0.86); document.body.append(out);
