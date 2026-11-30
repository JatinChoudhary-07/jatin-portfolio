/* The scene: a night launch, a planet limb, and one real lit sphere per
   project card. Three.js only — no build step, loaded through the import map
   in index.html. If WebGL is unavailable the page falls back to CSS art. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const canvas = document.getElementById('sky');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: 'high-performance'
  });
} catch (error) {
  renderer = null;
}

if (!renderer) {
  document.body.classList.add('no-webgl');
  window.dispatchEvent(new Event('sky-ready'));
} else {
  document.body.classList.remove('no-webgl');
  start();
}

function start() {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.autoClear = false;

  const mobile = window.innerWidth < 760;
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const sat = (v, a, b) => clamp01((v - a) / (b - a));

  /* ---------- sky gradient + planet glow ---------- */
  const bgScene = new THREE.Scene();
  const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const skyUniforms = {
    uTop: { value: new THREE.Color('#030014') },
    uBot: { value: new THREE.Color('#120a3c') },
    uGlow: { value: 1.0 }
  };

  bgScene.add(
    new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: skyUniforms,
        depthTest: false,
        depthWrite: false,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uTop;
          uniform vec3 uBot;
          uniform float uGlow;
          varying vec2 vUv;
          void main() {
            vec3 col = mix(uBot, uTop, pow(vUv.y, 0.75));
            float d = distance(vUv * vec2(1.15, 1.0), vec2(0.5, -0.30));
            col += uGlow * vec3(0.30, 0.20, 0.85) * smoothstep(0.95, 0.0, d) * 0.36;
            float rim = smoothstep(0.0016, 0.0, abs(vUv.y - 0.06)) * 0.05;
            col += vec3(0.45, 0.30, 1.0) * rim;
            float n = fract(sin(dot(vUv * 940.0, vec2(12.9898, 78.233))) * 43758.5453);
            gl_FragColor = vec4(col + (n - 0.5) * 0.007, 1.0);
          }
        `
      })
    )
  );

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 6000);
  camera.position.set(0, 0, 40);

  scene.add(new THREE.AmbientLight(0x9d8bff, 0.55));
  const keyLight = new THREE.DirectionalLight(0xffffff, 3.0);
  keyLight.position.set(-1, 0.9, 0.8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x3fe8ff, 1.15);
  rimLight.position.set(1, -0.3, -0.6);
  scene.add(rimLight);

  /* ---------- a soft round sprite, reused everywhere ---------- */
  function discTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(255,255,255,0.85)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  const disc = discTexture();

  /* ---------- stars ---------- */
  const STAR_COUNT = mobile ? 2400 : 6500;
  const FIELD_DEPTH = 3000;
  const starPos = new Float32Array(STAR_COUNT * 3);
  const starCol = new Float32Array(STAR_COUNT * 3);
  const tint = new THREE.Color();

  for (let i = 0; i < STAR_COUNT; i += 1) {
    const r = 140 + Math.random() * 1100;
    const a = Math.random() * Math.PI * 2;
    starPos[i * 3] = Math.cos(a) * r;
    starPos[i * 3 + 1] = Math.sin(a) * r * 0.82;
    starPos[i * 3 + 2] = -Math.random() * FIELD_DEPTH;
    const roll = Math.random();
    if (roll > 0.88) tint.set('#7fe6ff');
    else if (roll > 0.8) tint.set('#c9b6ff');
    else tint.set('#ffffff');
    tint.toArray(starCol, i * 3);
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starMat = new THREE.PointsMaterial({
    size: 5,
    map: disc,
    vertexColors: true,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  scene.add(new THREE.Points(starGeo, starMat));

  /* ---------- drifting dust, close to the camera ---------- */
  const DUST = mobile ? 220 : 520;
  const dustPos = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i += 1) {
    dustPos[i * 3] = (Math.random() - 0.5) * 900;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 700;
    dustPos[i * 3 + 2] = -Math.random() * 900;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    size: 2.2,
    map: disc,
    color: 0xcfd6ff,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  /* ---------- nebulae ---------- */
  const nebulaGroup = new THREE.Group();
  const nebulaMats = [];
  ['#7c5cff', '#3fe8ff', '#4a2f9c', '#ff9ec7', '#5aa6ff'].forEach((hex, i) => {
    const mat = new THREE.SpriteMaterial({
      map: disc,
      color: new THREE.Color(hex),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const sprite = new THREE.Sprite(mat);
    const size = 600 + Math.random() * 800;
    sprite.scale.set(size, size, 1);
    sprite.position.set((Math.random() - 0.5) * 1300, (Math.random() - 0.5) * 800, -600 - i * 380);
    sprite.userData.drift = 0.15 + Math.random() * 0.35;
    nebulaMats.push(mat);
    nebulaGroup.add(sprite);
  });
  scene.add(nebulaGroup);

  /* ---------- the hero world: a banded gas giant ---------- */
  function heroTexture() {
    const W = 768;
    const H = 384;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');

    const g = x.createLinearGradient(0, 0, 0, H);
    [
      ['#0a0624', 0],
      ['#241357', 0.16],
      ['#4a2f9c', 0.34],
      ['#6f4fd0', 0.5],
      ['#3a2578', 0.68],
      ['#190f3f', 0.86],
      ['#08041c', 1]
    ].forEach(([col, stop]) => g.addColorStop(stop, col));
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);

    for (let i = 0; i < 30; i += 1) {
      const y = Math.random() * H;
      const th = 5 + Math.random() * 30;
      x.globalAlpha = 0.09 + Math.random() * 0.2;
      x.fillStyle = ['#9d8bff', '#3fe8ff', '#c9b6ff', '#1d1246'][i % 4];
      x.beginPath();
      x.ellipse(W / 2, y, W, th, 0, 0, Math.PI * 2);
      x.fill();
    }

    // fine mottling, so the limb never reads as a flat gradient
    for (let i = 0; i < 70; i += 1) {
      const mx = Math.random() * W;
      const my = Math.random() * H;
      const rx = 8 + Math.random() * 46;
      const g2 = x.createRadialGradient(mx, my, 0, mx, my, rx);
      g2.addColorStop(0, `rgba(180, 168, 255, ${(0.05 + Math.random() * 0.16).toFixed(2)})`);
      g2.addColorStop(1, 'rgba(180, 168, 255, 0)');
      x.save();
      x.translate(mx, my);
      x.scale(1, 0.4);
      x.translate(-mx, -my);
      x.fillStyle = g2;
      x.fillRect(mx - rx, my - rx, rx * 2, rx * 2);
      x.restore();
    }

    // thin bright streaks read as cloud tops between the bands
    for (let i = 0; i < 9; i += 1) {
      x.globalAlpha = 0.1 + Math.random() * 0.16;
      x.fillStyle = '#d6ccff';
      x.beginPath();
      x.ellipse(W / 2, Math.random() * H, W, 1.4 + Math.random() * 3, 0, 0, Math.PI * 2);
      x.fill();
    }
    x.globalAlpha = 1;

    const sx = W * 0.36;
    const sy = H * 0.48;
    const r = H * 0.24;
    const rg = x.createRadialGradient(sx, sy, 0, sx, sy, r);
    rg.addColorStop(0, 'rgba(180,255,255,0.55)');
    rg.addColorStop(0.5, 'rgba(124,92,255,0.42)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    x.save();
    x.translate(sx, sy);
    x.scale(1, 0.46);
    x.translate(-sx, -sy);
    x.fillStyle = rg;
    x.fillRect(sx - r, sy - r, r * 2, r * 2);
    x.restore();

    [[0, 1], [H, -1]].forEach(([edge, dir]) => {
      const cg = x.createLinearGradient(0, edge, 0, edge + dir * H * 0.14);
      cg.addColorStop(0, 'rgba(214,228,255,0.55)');
      cg.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = cg;
      x.fillRect(0, Math.min(edge, edge + dir * H * 0.14), W, H * 0.14);
    });

    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  }

  /* a low, streaky cloud deck drawn as soft blobs */
  function cloudTexture() {
    const W = 768;
    const H = 384;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');
    for (let i = 0; i < 220; i += 1) {
      const cx = Math.random() * W;
      const cy = H * (0.06 + Math.random() * 0.88);
      const rx = 18 + Math.random() * 72;
      const ry = 5 + Math.random() * 16;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, rx);
      g.addColorStop(0, `rgba(226, 232, 255, ${(0.18 + Math.random() * 0.32).toFixed(2)})`);
      g.addColorStop(1, 'rgba(226, 232, 255, 0)');
      x.save();
      x.translate(cx, cy);
      x.scale(1, ry / rx);
      x.translate(-cx, -cy);
      x.fillStyle = g;
      x.fillRect(cx - rx, cy - rx, rx * 2, rx * 2);
      x.restore();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  }

  const home = new THREE.Group();
  const homeSurface = new THREE.Mesh(
    new THREE.SphereGeometry(900, mobile ? 96 : 160, mobile ? 64 : 112),
    new THREE.MeshStandardMaterial({
      map: heroTexture(),
      roughness: 0.9,
      metalness: 0.04,
      transparent: true,
      opacity: 0
    })
  );
  home.add(homeSurface);

  /* an additive fresnel shell: the glow that reads as an atmosphere */
  const atmoMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color('#a99bff') },
      uStrength: { value: 0 }
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uStrength;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float f = pow(1.0 - abs(dot(vNormal, vView)), 2.4);
        gl_FragColor = vec4(uColor * f, f * uStrength);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(928, 64, 48), atmoMat);
  home.add(atmosphere);

  const homeClouds = new THREE.Mesh(
    new THREE.SphereGeometry(906, 96, 64),
    new THREE.MeshStandardMaterial({
      map: cloudTexture(),
      transparent: true,
      opacity: 0,
      roughness: 1,
      metalness: 0,
      depthWrite: false
    })
  );
  home.add(homeClouds);

  home.position.set(0, -1230, -700);
  home.rotation.z = 0.32;
  scene.add(home);

  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(56, 32, 24),
    new THREE.MeshStandardMaterial({ color: 0x9aa6bd, roughness: 1, metalness: 0, transparent: true, opacity: 0 })
  );
  scene.add(moon);

  /* ---------- satellites ---------- */
  const satellites = [];
  function makeSatellite(scale) {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xd7e2f5,
      roughness: 0.4,
      metalness: 0.6,
      transparent: true,
      opacity: 0
    });
    const panelMat = new THREE.MeshStandardMaterial({
      color: 0x2a1f6b,
      roughness: 0.3,
      metalness: 0.5,
      transparent: true,
      opacity: 0
    });
    group.add(new THREE.Mesh(new THREE.BoxGeometry(14, 14, 20), bodyMat));
    [-1, 1].forEach((side) => {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(30, 0.8, 13), panelMat);
      panel.position.x = side * 23;
      group.add(panel);
    });
    const dish = new THREE.Mesh(new THREE.SphereGeometry(6, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), bodyMat);
    dish.position.y = 9;
    dish.rotation.x = -0.5;
    group.add(dish);
    group.scale.setScalar(scale);
    scene.add(group);
    satellites.push(group);
  }
  makeSatellite(0.9);
  makeSatellite(0.6);
  makeSatellite(1.1);

  /* ---------- the launch vehicle ---------- */
  function hullTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 512;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 128, 0);
    g.addColorStop(0, '#8f9aab');
    g.addColorStop(0.3, '#f4f7fb');
    g.addColorStop(0.56, '#ffffff');
    g.addColorStop(0.84, '#c9d2df');
    g.addColorStop(1, '#79828f');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 512);

    const band = (v0, v1, fill) => {
      x.fillStyle = fill;
      x.fillRect(0, (1 - v1) * 512, 128, (v1 - v0) * 512);
    };
    band(0, 0.055, '#1c222c');
    band(0.435, 0.492, '#241a55');
    band(0.905, 0.912, '#7c5cff');

    x.strokeStyle = 'rgba(110,124,145,0.28)';
    for (let px = 16; px < 128; px += 32) {
      x.beginPath();
      x.moveTo(px, 0);
      x.lineTo(px, 512);
      x.stroke();
    }

    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  }

  const rocket = new THREE.Group();
  const R = 6.0;
  const profile = [
    new THREE.Vector2(0.01, -48),
    new THREE.Vector2(R * 0.8, -47.4),
    new THREE.Vector2(R * 0.96, -45),
    new THREE.Vector2(R, -42),
    new THREE.Vector2(R, 24)
  ];
  for (let i = 1; i <= 16; i += 1) {
    const t = i / 16;
    profile.push(new THREE.Vector2(R * Math.pow(Math.cos(t * Math.PI * 0.5), 0.55), 24 + t * 32));
  }
  profile.push(new THREE.Vector2(0.01, 57));

  rocket.add(
    new THREE.Mesh(
      new THREE.LatheGeometry(profile, 72),
      new THREE.MeshStandardMaterial({ map: hullTexture(), roughness: 0.34, metalness: 0.42 })
    )
  );

  const finMat = new THREE.MeshStandardMaterial({ color: 0xe8edf5, roughness: 0.38, metalness: 0.45 });
  const finShape = new THREE.Shape();
  finShape.moveTo(R - 0.6, -26);
  finShape.lineTo(R - 0.6, -46);
  finShape.lineTo(R + 9.5, -49);
  finShape.lineTo(R + 9.5, -40);
  finShape.lineTo(R - 0.6, -30);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.9, bevelEnabled: false });
  finGeo.translate(0, 0, -0.45);
  for (let i = 0; i < 4; i += 1) {
    const fin = new THREE.Mesh(finGeo, finMat);
    fin.rotation.y = (i / 4) * Math.PI * 2;
    rocket.add(fin);
  }

  rocket.add(
    new THREE.Mesh(
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(1.5, -47.5),
          new THREE.Vector2(1.9, -49.5),
          new THREE.Vector2(2.7, -51.5),
          new THREE.Vector2(3.8, -53.5),
          new THREE.Vector2(5.1, -55.4),
          new THREE.Vector2(5.6, -56.2)
        ],
        48
      ),
      new THREE.MeshStandardMaterial({ color: 0x2a3140, roughness: 0.3, metalness: 0.95, side: THREE.DoubleSide })
    )
  );

  const flameMats = [];
  function makeFlame(radius, length, color, opacity) {
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(new THREE.ConeGeometry(radius, length, 28, 1, true), mat);
    mesh.rotation.x = Math.PI;
    mesh.position.y = -57 - length / 2;
    rocket.add(mesh);
    flameMats.push({ mesh, mat, base: opacity });
  }
  makeFlame(6.2, 92, 0x7c5cff, 0.26);
  makeFlame(4.0, 46, 0x3fe8ff, 0.6);
  makeFlame(2.0, 24, 0xdff0ff, 0.95);

  scene.add(rocket);

  /* ---------- exhaust puffs ---------- */
  const puffs = [];
  for (let i = 0; i < 20; i += 1) {
    const mat = new THREE.SpriteMaterial({
      map: disc,
      color: 0xc9b6ff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const sprite = new THREE.Sprite(mat);
    scene.add(sprite);
    puffs.push({ sprite, mat, life: 0, vy: 0, vx: 0, size: 20 });
  }
  let puffCursor = 0;
  let puffTimer = 0;

  function emitPuff(x, y, z) {
    const puff = puffs[puffCursor];
    puffCursor = (puffCursor + 1) % puffs.length;
    puff.sprite.position.set(x + (Math.random() - 0.5) * 12, y, z + (Math.random() - 0.5) * 12);
    puff.size = 15 + Math.random() * 13;
    puff.vy = -1.8 - Math.random() * 1.5;
    puff.vx = (Math.random() - 0.5) * 1.6;
    puff.life = 1;
  }

  /* ---------- distant worlds ---------- */
  const planets = [];
  function addPlanet({ radius, color, x, y, dist, appear, ring, ringColor, spin }) {
    const group = new THREE.Group();
    group.position.set(x, y, 0);
    const surface = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 48, 32),
      new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.1, transparent: true, opacity: 0 })
    );
    group.add(surface);
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(radius * 1.02, 3),
      new THREE.MeshBasicMaterial({ color: 0xbcd8ff, wireframe: true, transparent: true, opacity: 0 })
    );
    group.add(wire);
    let ringMesh = null;
    if (ring) {
      ringMesh = new THREE.Mesh(
        new THREE.RingGeometry(radius * 1.45, radius * 2.1, 96),
        new THREE.MeshBasicMaterial({
          color: ringColor,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0,
          wireframe: true
        })
      );
      ringMesh.rotation.set(1.15, 0.2, 0);
      group.add(ringMesh);
    }
    scene.add(group);
    planets.push({ group, surface, wire, ringMesh, appear, dist, baseX: x, spin: spin || 0.0009 });
  }

  addPlanet({ radius: 96, color: 0x24406e, x: -1680, y: 420, dist: 2000, appear: 0.16, spin: 0.0014 });
  addPlanet({ radius: 150, color: 0x3a2a86, x: 1620, y: -300, dist: 2700, appear: 0.5, ring: true, ringColor: 0xb39dff, spin: 0.0011 });
  addPlanet({ radius: 70, color: 0x6a3a6e, x: -1480, y: 460, dist: 2500, appear: 0.6, spin: 0.0016 });
  addPlanet({ radius: 240, color: 0x1d2b58, x: -1900, y: -620, dist: 3400, appear: 0.68, spin: 0.0006 });
  addPlanet({ radius: 52, color: 0x2f6f8a, x: 1560, y: 560, dist: 2200, appear: 0.76, spin: 0.0022 });
  addPlanet({ radius: 100, color: 0x5a3a2e, x: -1320, y: -460, dist: 1900, appear: 0.84, spin: 0.0019 });
  addPlanet({ radius: 42, color: 0x8a5a7a, x: 1480, y: -540, dist: 1500, appear: 0.3, spin: 0.0026 });
  addPlanet({ radius: 210, color: 0x1b2854, x: 1820, y: 540, dist: 3200, appear: 0.62, ring: true, ringColor: 0x8fb8ff, spin: 0.0007 });
  addPlanet({ radius: 30, color: 0x3f8a80, x: -1560, y: -600, dist: 1300, appear: 0.9, spin: 0.003 });
  addPlanet({ radius: 74, color: 0x6b4a8a, x: 1640, y: 260, dist: 2400, appear: 0.97, ring: true, ringColor: 0xd8c3ff, spin: 0.0012 });

  /* ---------- project worlds ----------
     One lit sphere per project card, drawn in an orthographic scene where a
     unit is a CSS pixel. Each frame the sphere is moved onto its card's slot
     rect, so CSS keeps owning layout and WebGL only does the shading. */
  const projScene = new THREE.Scene();
  const projCamera = new THREE.OrthographicCamera(
    -window.innerWidth / 2,
    window.innerWidth / 2,
    window.innerHeight / 2,
    -window.innerHeight / 2,
    -4000,
    4000
  );

  projScene.add(new THREE.AmbientLight(0xa9b6d8, 0.6));
  const projKey = new THREE.DirectionalLight(0xfff2e4, 3.1);
  projKey.position.set(-0.55, 0.62, 0.9);
  projScene.add(projKey);
  const projRim = new THREE.DirectionalLight(0x6fa8ff, 1.4);
  projRim.position.set(0.85, -0.35, -0.5);
  projScene.add(projRim);

  const WORLDS = {
    krayasetu: {
      glow: '#7fe6ff',
      base: ['#e3ecf8', '#a6bad1', '#5f7d9e', '#2c4666', '#c2d2e4'],
      mottle: ['rgba(63,232,255,0.5)', 'rgba(124,92,255,0.32)', 'rgba(255,255,255,0.34)'],
      mottleCount: 20,
      craters: 0,
      rim: 'rgba(224,242,255,0.75)',
      bands: { count: 18, colors: ['rgba(232,246,255,0.32)', 'rgba(18,38,66,0.42)'] },
      caps: 'rgba(240,250,255,0.85)',
      tilt: 0.18,
      ring: '#9fe8ff'
    },
    core: {
      glow: '#ffb267',
      base: ['#ffe4b0', '#f3ab52', '#c9762c', '#8a4716', '#ffd08e'],
      mottle: ['rgba(255,196,120,0.55)', 'rgba(120,60,20,0.45)', 'rgba(255,244,220,0.35)'],
      mottleCount: 24,
      craters: 10,
      rim: 'rgba(255,240,214,0.75)',
      bands: { count: 14, colors: ['rgba(255,226,170,0.34)', 'rgba(140,70,20,0.4)'] },
      storm: { x: 0.34, y: 0.46, r: 190, hot: 'rgba(255,244,214,0.9)', cool: 'rgba(196,116,40,0.72)' },
      tilt: -0.14,
      moon: { color: '#ffd9a0', size: 0.16, dist: 1.72 }
    },
    codefluent: {
      glow: '#63e6ff',
      base: ['#d9fbff', '#79e2f2', '#2f9db5', '#12566b', '#a9f0fa'],
      mottle: ['rgba(63,232,255,0.55)', 'rgba(8,60,80,0.45)', 'rgba(240,255,255,0.4)'],
      mottleCount: 22,
      craters: 0,
      rim: 'rgba(235,255,255,0.8)',
      bands: { count: 10, colors: ['rgba(230,255,255,0.3)', 'rgba(10,70,95,0.35)'] },
      caps: 'rgba(246,255,255,0.9)',
      tilt: 0.24,
      ring: '#7ff0ff'
    },
    sync75: {
      glow: '#b58cff',
      base: ['#f2e2ff', '#b58cff', '#6f4bd8', '#3a2385', '#dcc8ff'],
      mottle: ['rgba(255,158,199,0.45)', 'rgba(63,232,255,0.35)', 'rgba(255,255,255,0.3)'],
      mottleCount: 24,
      craters: 6,
      rim: 'rgba(240,230,255,0.75)',
      bands: { count: 14, colors: ['rgba(226,206,255,0.32)', 'rgba(52,32,110,0.4)'] },
      storm: { x: 0.38, y: 0.42, r: 180, hot: 'rgba(255,225,255,0.92)', cool: 'rgba(140,96,240,0.7)' },
      tilt: -0.22,
      moon: { color: '#e7d8ff', size: 0.17, dist: 1.7 }
    },
    galactic: {
      glow: '#8b78ff',
      base: ['#a894ff', '#5b47b8', '#2b1f6b', '#150d3a', '#8b78ff'],
      mottle: ['rgba(63,232,255,0.4)', 'rgba(255,158,199,0.35)', 'rgba(20,10,50,0.5)'],
      mottleCount: 30,
      craters: 0,
      rim: 'rgba(210,200,255,0.7)',
      bands: { count: 28, colors: ['rgba(180,160,255,0.34)', 'rgba(16,8,44,0.45)'] },
      tilt: 0.1,
      ring: '#b9a8ff'
    },
    library: {
      glow: '#d3b98a',
      base: ['#e9dfcd', '#bda98d', '#806a4a', '#483724', '#d8c8ac'],
      mottle: ['rgba(80,60,35,0.45)', 'rgba(255,246,224,0.35)', 'rgba(120,90,50,0.4)'],
      mottleCount: 26,
      craters: 30,
      rim: 'rgba(255,246,226,0.65)',
      tilt: -0.28,
      ring: '#e3d0ab',
      moon: { color: '#f2e6cd', size: 0.18, dist: 1.74 }
    }
  };

  function ringTexture(color) {
    const W = 512;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = 8;
    const x = c.getContext('2d');
    for (let i = 0; i < W; i += 1) {
      const t = i / W;
      // a few darker gaps, like real ring divisions
      const gap = Math.abs(Math.sin(t * 9.1)) < 0.16 || Math.abs(t - 0.63) < 0.02;
      x.globalAlpha = gap ? 0.05 : 0.3 + 0.45 * Math.abs(Math.sin(t * 23.0));
      x.fillStyle = color;
      x.fillRect(i, 0, 1, 8);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function worldTexture(spec) {
    // Phones get half-resolution surfaces: at this size the difference is
    // invisible and the canvas work per world drops fourfold.
    const W = mobile ? 512 : 1024;
    const H = mobile ? 256 : 512;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');

    const g = x.createLinearGradient(0, 0, 0, H);
    spec.base.forEach((col, i) => g.addColorStop(i / (spec.base.length - 1), col));
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);

    const wrapped = (fn) => {
      fn(0);
      fn(-W);
      fn(W);
    };

    for (let i = 0; i < spec.mottleCount; i += 1) {
      const mx = Math.random() * W;
      const my = Math.random() * H;
      const rx = 40 + Math.random() * 190;
      const ry = 16 + Math.random() * 70;
      const color = spec.mottle[(Math.random() * spec.mottle.length) | 0];
      wrapped((off) => {
        const rg = x.createRadialGradient(mx + off, my, 0, mx + off, my, rx);
        rg.addColorStop(0, color);
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        x.save();
        x.globalAlpha = 0.12 + Math.random() * 0.24;
        x.translate(mx + off, my);
        x.scale(1, ry / rx);
        x.translate(-(mx + off), -my);
        x.fillStyle = rg;
        x.fillRect(mx + off - rx, my - rx, rx * 2, rx * 2);
        x.restore();
      });
    }

    if (spec.bands) {
      for (let i = 0; i < spec.bands.count; i += 1) {
        const y = Math.random() * H;
        const th = 4 + Math.random() * 14;
        x.globalAlpha = 0.06 + Math.random() * 0.16;
        x.fillStyle = spec.bands.colors[(Math.random() * spec.bands.colors.length) | 0];
        x.beginPath();
        x.ellipse(W / 2, y, W, th, 0, 0, Math.PI * 2);
        x.fill();
      }
      x.globalAlpha = 1;
    }

    for (let i = 0; i < spec.craters; i += 1) {
      const cx = Math.random() * W;
      const cy = H * (0.18 + Math.random() * 0.64);
      const r = 5 + Math.random() * 20;
      wrapped((off) => {
        x.save();
        x.globalAlpha = 0.42;
        x.fillStyle = 'rgba(0,0,0,0.8)';
        x.beginPath();
        x.ellipse(cx + off, cy, r, r * 0.72, 0, 0, Math.PI * 2);
        x.fill();
        x.globalAlpha = 0.5;
        x.strokeStyle = spec.rim;
        x.lineWidth = Math.max(1, r * 0.16);
        x.beginPath();
        x.ellipse(cx + off, cy - r * 0.08, r, r * 0.72, 0, Math.PI * 1.05, Math.PI * 2);
        x.stroke();
        x.restore();
      });
    }

    // a named storm, if this world has one
    if (spec.storm) {
      const sx = W * spec.storm.x;
      const sy = H * spec.storm.y;
      wrapped((off) => {
        const rg = x.createRadialGradient(sx + off, sy, 0, sx + off, sy, spec.storm.r);
        rg.addColorStop(0, spec.storm.hot);
        rg.addColorStop(0.55, spec.storm.cool);
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        x.save();
        x.translate(sx + off, sy);
        x.scale(1, 0.45);
        x.translate(-(sx + off), -sy);
        x.fillStyle = rg;
        x.fillRect(sx + off - spec.storm.r, sy - spec.storm.r, spec.storm.r * 2, spec.storm.r * 2);
        x.restore();
      });
    }

    if (spec.caps) {
      [[0, 1], [H, -1]].forEach(([edge, dir]) => {
        const cg = x.createLinearGradient(0, edge, 0, edge + dir * H * 0.15);
        cg.addColorStop(0, spec.caps);
        cg.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = cg;
        x.fillRect(0, Math.min(edge, edge + dir * H * 0.15), W, H * 0.15);
      });
    }

    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  }

  const worlds = [];
  // Ring radii are relative to the sphere: wide enough to read as a ring
  // system, tight enough to stay inside the card's column.
  const RING_INNER = 1.22;
  const RING_OUTER = 1.72;

  document.querySelectorAll('.card__world').forEach((slot) => {
    const spec = WORLDS[slot.dataset.world];
    if (!spec) return;

    const group = new THREE.Group();
    group.rotation.z = spec.tilt || 0;
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, mobile ? 48 : 72, mobile ? 32 : 48),
      new THREE.MeshStandardMaterial({ map: worldTexture(spec), roughness: 0.88, metalness: 0.04 })
    );
    group.add(sphere);

    // a ring system: the strip of divisions is mapped across the radius
    let ringMat = null;
    if (spec.ring) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(RING_INNER, RING_OUTER, 128, 1),
        new THREE.MeshBasicMaterial({
          map: ringTexture(spec.ring),
          color: 0xffffff,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.8,
          depthWrite: false
        })
      );
      const uv = ring.geometry.attributes.uv;
      const pos = ring.geometry.attributes.position;
      for (let i = 0; i < uv.count; i += 1) {
        const r = Math.hypot(pos.getX(i), pos.getY(i));
        uv.setXY(i, (r - RING_INNER) / (RING_OUTER - RING_INNER), 0.5);
      }
      uv.needsUpdate = true;
      ring.rotation.x = Math.PI / 2 - 0.34;
      group.add(ring);
      ringMat = ring.material;
    }

    // a moon on its own tilted orbit, so the sphere reads as a world
    let orbit = null;
    if (spec.moon) {
      orbit = new THREE.Group();
      orbit.rotation.set(0.3, Math.random() * Math.PI * 2, -0.25);
      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(spec.moon.size, 32, 24),
        new THREE.MeshStandardMaterial({
          map: worldTexture({
            base: [spec.moon.color, spec.moon.color],
            mottle: ['rgba(0,0,0,0.35)', 'rgba(255,255,255,0.35)'],
            mottleCount: 12,
            craters: 16,
            rim: 'rgba(255,255,255,0.6)'
          }),
          roughness: 0.95,
          metalness: 0
        })
      );
      moon.position.x = spec.moon.dist;
      orbit.add(moon);
      group.add(orbit);
    }

    // a soft additive halo, so the sphere melts into the card's window
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: disc,
        color: new THREE.Color(spec.glow),
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    halo.scale.setScalar(2.1);
    const haloMat = halo.material;
    halo.position.z = -0.2;
    group.add(halo);

    projScene.add(group);

    const world = {
      slot,
      group,
      sphere,
      orbit,
      ringMat,
      haloMat,
      spin: 0.0016 + Math.random() * 0.0014,
      hover: 0,
      hoverT: 0
    };
    worlds.push(world);

    const card = slot.closest('.card');
    if (card) {
      const on = () => { world.hoverT = 1; };
      const off = () => { world.hoverT = 0; };
      card.addEventListener('pointerenter', on);
      card.addEventListener('pointerleave', off);
      card.addEventListener('focusin', on);
      card.addEventListener('focusout', off);
    }
  });

  let worldsVisible = false;

  function syncWorlds() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    worldsVisible = false;

    for (let i = 0; i < worlds.length; i += 1) {
      const world = worlds[i];
      const rect = world.slot.getBoundingClientRect();
      if (rect.width === 0 || rect.bottom < -120 || rect.top > vh + 120) {
        world.group.visible = false;
        continue;
      }
      world.group.visible = true;
      worldsVisible = true;

      world.hover += (world.hoverT - world.hover) * 0.12;
      const radius = (rect.width / 2) * (1 + world.hover * 0.09);
      world.group.position.set(rect.left + rect.width / 2 - vw / 2, vh / 2 - (rect.top + rect.height / 2), 0);
      world.group.scale.setScalar(radius);
      // pointing at a card wakes its world up: faster spin, brighter ring
      world.sphere.rotation.y += world.spin * (1 + world.hover * 2.2);
      if (world.haloMat) world.haloMat.opacity = 0.24 + world.hover * 0.14;
      if (world.ringMat) world.ringMat.opacity = 0.8 + world.hover * 0.18;
      if (world.orbit) world.orbit.rotation.y += 0.006 * (1 + world.hover * 2.5);
    }
  }

  /* ---------- meteors ---------- */
  const meteors = [];
  for (let i = 0; i < 4; i += 1) {
    const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(1, 0, 0)]);
    const mat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
    const line = new THREE.Line(geo, mat);
    scene.add(line);
    meteors.push({ line, mat, life: 0, wait: 60 + Math.random() * 500, vx: 0, vy: 0 });
  }

  function launchMeteor(meteor) {
    const len = 90 + Math.random() * 130;
    meteor.line.geometry.setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-len, -len * 0.55, 0)
    ]);
    meteor.line.position.set((Math.random() - 0.5) * 900, 150 + Math.random() * 350, -300 - Math.random() * 700);
    meteor.vx = -5 - Math.random() * 4;
    meteor.vy = meteor.vx * 0.55;
    meteor.life = 1;
  }

  /* ---------- post: bloom, grain, vignette, grade ---------- */
  const NEAR_TOP = new THREE.Color('#030014');
  const NEAR_BOT = new THREE.Color('#120a3c');
  const FAR_TOP = new THREE.Color('#02010a');
  const FAR_BOT = new THREE.Color('#07061c');

  const GradeShader = {
    uniforms: {
      tDiffuse: { value: null },
      uTime: { value: 0 },
      uGrain: { value: 0.03 },
      uVignette: { value: 0.9 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform float uTime;
      uniform float uGrain;
      uniform float uVignette;
      varying vec2 vUv;

      float hash(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      void main() {
        vec3 col = texture2D(tDiffuse, vUv).rgb;
        float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(col * vec3(0.94, 0.97, 1.10), col, smoothstep(0.0, 0.55, l));
        col = clamp((col - 0.5) * 1.06 + 0.5, 0.0, 1.0);
        vec2 d = vUv - 0.5;
        col *= 1.0 - uVignette * 0.55 * dot(d, d);
        float g = hash(gl_FragCoord.xy + fract(uTime) * 311.7) - 0.5;
        col += g * uGrain * (1.0 - 0.6 * l);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  };

  const usePost = !reduce && window.innerWidth >= 900;
  let composer = null;
  let gradePass = null;
  let bloomPass = null;

  if (usePost) {
    composer = new EffectComposer(renderer);

    const bgPass = new RenderPass(bgScene, bgCamera);
    composer.addPass(bgPass);

    const mainPass = new RenderPass(scene, camera);
    mainPass.clear = false;
    mainPass.clearDepth = true;
    composer.addPass(mainPass);

    const projPass = new RenderPass(projScene, projCamera);
    projPass.clear = false;
    projPass.clearDepth = true;
    composer.addPass(projPass);

    bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.62, 0.62, 0.72);
    composer.addPass(bloomPass);

    gradePass = new ShaderPass(GradeShader);
    composer.addPass(gradePass);
    composer.addPass(new OutputPass());
  }

  function resize() {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    projCamera.left = -window.innerWidth / 2;
    projCamera.right = window.innerWidth / 2;
    projCamera.top = window.innerHeight / 2;
    projCamera.bottom = -window.innerHeight / 2;
    projCamera.updateProjectionMatrix();
    if (composer) {
      composer.setSize(window.innerWidth, window.innerHeight);
      bloomPass.resolution.set(window.innerWidth, window.innerHeight);
    }
  }
  window.addEventListener('resize', resize, { passive: true });

  let visible = true;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });

  let camX = 0;
  let camY = 0;
  let time = 0;
  let launchT = -1;

  function update(state) {
    if (!visible) return;

    const p = state && typeof state.progress === 'number' ? state.progress : 0;
    const L = reduce ? 1 : launchT;
    const clutter = state && typeof state.clutter === 'number' ? state.clutter : 1;
    time += 0.016;

    const far = sat(p, 0.05, 0.45);
    skyUniforms.uTop.value.copy(NEAR_TOP).lerp(FAR_TOP, far);
    skyUniforms.uBot.value.copy(NEAR_BOT).lerp(FAR_BOT, far);
    skyUniforms.uGlow.value = L < 0 ? 1 : Math.max(0, 1 - L * 2.2);

    const flyZ = reduce ? 0 : -p * (FIELD_DEPTH * 0.6);

    starMat.opacity = 0.26 + 0.4 * sat(L < 0 ? 0 : L, 0.1, 0.7);
    dustMat.opacity = 0.45 * sat(p, 0.1, 0.4);
    dust.position.z = flyZ;

    const neb = sat(p, 0.04, 0.45);
    nebulaMats.forEach((mat, i) => { mat.opacity = neb * (0.022 + i * 0.007) * clutter; });

    /* ---- hero world ---- */
    const homeIn = (L < 0 ? 0 : sat(L, 0.3, 0.85)) * (1 - sat(p, 0.05, 0.3));
    homeSurface.material.opacity = homeIn;
    homeClouds.material.opacity = homeIn * 0.5;
    homeClouds.rotation.y -= 0.00055;
    atmoMat.uniforms.uStrength.value = homeIn * 0.9;
    atmosphere.visible = homeIn > 0.01;
    home.visible = homeIn > 0.01;
    home.rotation.y += 0.0004;
    home.position.set(0, -1230 - p * 900, -700 + flyZ * 0.35);

    const ma = time * 0.055;
    moon.position.set(
      home.position.x + Math.cos(ma) * 1500,
      home.position.y + 690 + Math.sin(ma) * 210,
      home.position.z + Math.sin(ma) * 880
    );
    moon.material.opacity = homeIn;
    moon.visible = homeIn > 0.01;

    /* ---- satellites ---- */
    const satIn = (L < 0 ? 0 : sat(L, 0.45, 1)) * (1 - sat(p, 0.1, 0.24));
    satellites.forEach((group, i) => {
      const t = time * (0.05 + i * 0.02) + i * 2.2;
      group.position.set(
        Math.sin(t) * (360 + i * 170),
        Math.cos(t * 0.8) * (170 + i * 80) + 60,
        -620 - i * 300 + flyZ * 0.5
      );
      group.rotation.y = t * 0.6;
      group.rotation.x = Math.sin(t * 0.4) * 0.3;
      group.visible = satIn > 0.02;
      group.traverse((child) => { if (child.material) child.material.opacity = satIn; });
    });

    /* ---- distant planets ---- */
    for (let i = 0; i < planets.length; i += 1) {
      const planet = planets[i];
      const inView = sat(p, planet.appear, planet.appear + 0.12) * clutter;
      planet.surface.material.opacity = inView * 0.5;
      planet.wire.material.opacity = inView * 0.05;
      if (planet.ringMesh) planet.ringMesh.material.opacity = inView * 0.22;
      planet.group.position.z = flyZ - planet.dist;
      // keep them inside the frustum on narrow screens, where a fixed +-1600
      // world unit offset would put every one of them off the side
      planet.group.position.x = planet.baseX * Math.min(1, camera.aspect / 1.5);
      planet.group.rotation.y += planet.spin;
      planet.group.visible = inView > 0.01;
    }

    /* ---- the rocket ---- */
    let thrust;
    let stretch;
    const halfW = Math.tan(THREE.MathUtils.degToRad(30)) * 290 * camera.aspect;

    if (reduce) {
      rocket.visible = false;
      thrust = 0;
      stretch = 1;
    } else if (L < 0) {
      rocket.position.set(halfW * 0.58, -80, -250);
      rocket.rotation.z = 0;
      rocket.visible = true;
      thrust = 0.16;
      stretch = 0.9;
    } else if (L < 1) {
      rocket.position.set(halfW * 0.58, -80 + Math.pow(L, 1.8) * 900, -250);
      rocket.rotation.z = -L * 0.22;
      rocket.visible = true;
      thrust = 1;
      stretch = 1 + L * 0.9;
    } else {
      rocket.visible = false;
      thrust = 0;
      stretch = 1;
    }

    const flick = 0.86 + Math.sin(time * 41) * 0.14;
    flameMats.forEach((flame) => {
      flame.mesh.scale.set(thrust * flick, thrust * stretch * flick, thrust * flick);
      flame.mat.opacity = thrust * flame.base * flick;
    });

    if (rocket.visible && thrust > 0.3 && (puffTimer -= 1) <= 0) {
      puffTimer = 2;
      emitPuff(rocket.position.x, rocket.position.y - 60, rocket.position.z);
    }
    for (let i = 0; i < puffs.length; i += 1) {
      const puff = puffs[i];
      if (puff.life <= 0) {
        puff.mat.opacity = 0;
        continue;
      }
      puff.life -= 0.016;
      puff.sprite.position.y += puff.vy;
      puff.sprite.position.x += puff.vx;
      const grow = puff.size * (1 + (1 - puff.life) * 1.6);
      puff.sprite.scale.set(grow, grow, 1);
      puff.mat.opacity = Math.max(0, puff.life * puff.life * 0.2);
    }

    /* ---- camera ---- */
    const mx = state && typeof state.mouseX === 'number' ? state.mouseX : 0;
    const my = state && typeof state.mouseY === 'number' ? state.mouseY : 0;
    camX += (mx * 42 - camX) * 0.045;
    camY += (-my * 28 - camY) * 0.045;
    const shake = L >= 0 && L < 1 ? sat(L, 0, 0.06) * (1 - sat(L, 0.1, 0.4)) * 4.5 : 0;
    const sx = shake ? (Math.random() - 0.5) * shake : 0;
    const sy = shake ? (Math.random() - 0.5) * shake : 0;
    camera.position.set(camX + sx, camY + sy, flyZ + 40);
    camera.lookAt(camX * 0.3, camY * 0.3, flyZ - 400);

    /* ---- meteors ---- */
    if (p > 0.3 && !reduce) {
      for (let i = 0; i < meteors.length; i += 1) {
        const meteor = meteors[i];
        if (meteor.life > 0) {
          meteor.line.position.x += meteor.vx;
          meteor.line.position.y += meteor.vy;
          meteor.life -= 0.014;
          meteor.mat.opacity = Math.max(0, Math.sin(meteor.life * Math.PI)) * 0.85;
        } else if ((meteor.wait -= 1) <= 0) {
          meteor.wait = 200 + Math.random() * 900;
          launchMeteor(meteor);
        }
      }
    }

    syncWorlds();

    if (composer) {
      gradePass.uniforms.uTime.value = time;
      composer.render();
    } else {
      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(scene, camera);
      if (worldsVisible) {
        renderer.clearDepth();
        renderer.render(projScene, projCamera);
      }
    }
  }

  window.SKY = {
    launch(t) { launchT = t; },
    update
  };

  update({ progress: 0, launchT: -1, clutter: 1, mouseX: 0, mouseY: 0 });
  window.dispatchEvent(new Event('sky-ready'));
}
