// ===== أدواتٌ مشتركةٌ لتجاربِ الفصلِ الدراسيِّ الثاني =====
import * as THREE from 'three';
import { scene, canvasTex, noise, R, V3, shadowAll, glassMaterial, steel, blackPlastic, lcdTex, RoundedBoxGeometry } from './core.js';
import { lumpGeo, makeCard } from './props.js';

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.5, ...o });
const P = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.35, clearcoat: 0.6, ...o });

// ---------- الإظلام: يخفتُ إضاءةَ الغرفةِ (k=1 ظلامٌ تامّ) ----------
export function dark(k) {
  scene.traverse((o) => { if (o.isLight && !o.userData.keep) { if (o.userData.i0 === undefined) o.userData.i0 = o.intensity; o.intensity = o.userData.i0 * (1 - 0.93 * k); } });
  if (scene.userData.e0 === undefined) scene.userData.e0 = scene.environmentIntensity; scene.environmentIntensity = scene.userData.e0 * (1 - 0.9 * k);
}

// ---------- مصباحٌ يدويّ: يضيءُ في اتّجاهِ +z المحلّيّ ----------
export function makeTorch(col = 0x1e5fa8) {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 6, 32), P(col, { metalness: 0.4 })); tube.rotation.x = Math.PI / 2; body.add(tube);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 0.8, 2, 32), steel); head.rotation.x = Math.PI / 2; head.position.z = 3.8; body.add(head);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(1.15, 32), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x000000, roughness: 0.1 })); lens.position.z = 4.81; body.add(lens);
  const btn = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.9), blackPlastic); btn.position.set(0, 0.78, 0.5); body.add(btn);
  const L = new THREE.SpotLight(0xfff2d6, 0, 140, 0.42, 0.45, 1.2); L.userData.keep = true; L.position.z = 4.9; L.castShadow = true; L.shadow.mapSize.set(1024, 1024);
  const tg = new THREE.Object3D(); tg.position.z = 30; g.add(L, tg); L.target = tg;
  g.userData = { light: L, lens, on(v = true, pow = 900) { L.intensity = v ? pow : 0; lens.material.emissive.setHex(v ? 0xfff3c4 : 0); lens.material.emissiveIntensity = v ? 3 : 0; } };
  shadowAll(body); return g;
}

// ---------- كرات ----------
export function makeBall(r = 2, color = 0xf4f4f0, o = {}) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), P(color, { roughness: 0.4, ...o })); m.castShadow = m.receiveShadow = true; return m; }
export function makeMarble(r = 0.8, color = 0x3aa0ff) { return makeBall(r, color, { transmission: 0.6, thickness: 1.5, roughness: 0.05, ior: 1.5 }); }
export function makeGlobe(r = 5, withStand = true) {
  const tex = canvasTex(1024, 512, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a6fb0'); gr.addColorStop(0.5, '#1e5a9c'); gr.addColorStop(1, '#2a6fb0'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    const land = [[0.53, 0.33, 0.08, 0.12], [0.57, 0.5, 0.07, 0.17], [0.62, 0.38, 0.04, 0.06], [0.72, 0.3, 0.15, 0.13], [0.82, 0.6, 0.05, 0.05], [0.25, 0.3, 0.09, 0.12], [0.3, 0.6, 0.05, 0.15], [0.85, 0.68, 0.04, 0.03]];
    land.forEach(([x, y, rx, ry]) => { for (let i = 0; i < 26; i++) { c.fillStyle = ['#5f9a3e', '#c9b27a', '#4f8a35', '#a7955c'][i % 4]; c.beginPath(); c.ellipse((x + R(-rx, rx) * 0.7) * w, (y + R(-ry, ry) * 0.7) * h, rx * w * R(0.25, 0.55), ry * h * R(0.25, 0.5), R(0, 3), 0, 7); c.fill(); } });
    c.fillStyle = '#eef4f7'; c.fillRect(0, 0, w, h * 0.05); c.fillRect(0, h * 0.95, w, h * 0.05);
    c.fillStyle = '#e53935'; c.beginPath(); c.arc(0.6 * w, 0.38 * h, 9, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
  });
  const g = new THREE.Group(); const axis = new THREE.Group(); axis.rotation.z = 0.41; g.add(axis);
  const s = new THREE.Mesh(new THREE.SphereGeometry(r, 64, 40), P(0xffffff, { map: tex, roughness: 0.45 })); axis.add(s);
  if (withStand) { const ring = new THREE.Mesh(new THREE.TorusGeometry(r + 0.4, 0.12, 8, 64, Math.PI), steel); ring.rotation.y = Math.PI / 2; axis.add(ring);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, r * 2 + 1.2, 8), steel); axis.add(pole);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.7, 0.8, 40), P(0x3b2a1e)); base.position.y = -r - 1.6; g.add(base);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 1.4, 10), steel); st.position.y = -r - 0.9; g.add(st); }
  g.userData = { sphere: s, axis }; shadowAll(g); return g;
}
export function makeMoonBall(r = 2) { const tex = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#d9d6cf'; c.fillRect(0, 0, w, h); noise(c, w, h, 4000, '#a29e95', 0.1, 0.4, 1, 4); for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(120,116,108,.35)'; c.beginPath(); c.arc(R(0, w), R(0, h), R(3, 16), 0, 7); c.fill(); } }); return makeBall(r, 0xffffff, { map: tex, clearcoat: 0, roughness: 0.9 }); }

// ---------- مقياسُ حرارة: set(°س) ----------
export function makeThermo(len = 12, max = 50) {
  const g = new THREE.Group(); const back = new THREE.Mesh(new RoundedBoxGeometry(1.5, len + 1.5, 0.3, 2, 0.12), M(0xf7f5ef, { map: canvasTex(64, 512, (c, w, h) => { c.fillStyle = '#f7f5ef'; c.fillRect(0, 0, w, h); c.fillStyle = '#333'; for (let i = 0; i <= 10; i++) { const y = h * (0.92 - 0.84 * i / 10); c.fillRect(i % 2 ? 40 : 34, y, 30, 3); } }) }));
  back.position.y = len / 2; g.add(back);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, len, 16), glassMaterial()); tube.position.set(0, len / 2 + 0.3, 0.3); g.add(tube);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 14), P(0xd32020)); bulb.position.set(0, 0.1, 0.3); g.add(bulb);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1, 10), P(0xd32020)); col.geometry.translate(0, 0.5, 0); col.position.set(0, 0.3, 0.3); g.add(col);
  g.userData = { t: 0, set(t) { this.t = t; col.scale.y = Math.max(0.05, (len * 0.84) * THREE.MathUtils.clamp(t / max, 0, 1) + len * 0.06); } };
  g.userData.set(20); shadowAll(g); return g;
}

// ---------- ميزانٌ ذو كفّتين: tilt(a) موجبٌ يعني نزولَ الكفّةِ اليمنى (+x) ----------
export function makeBalance() {
  const g = new THREE.Group(); const brass = new THREE.MeshPhysicalMaterial({ color: 0xc9a24a, metalness: 0.85, roughness: 0.28, clearcoat: 0.5 });
  const base = new THREE.Mesh(new RoundedBoxGeometry(12, 1.2, 5, 3, 0.4), P(0x2b2f36)); base.position.y = 0.6; g.add(base);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 11, 16), brass); post.position.y = 6.5; g.add(post);
  const beam = new THREE.Group(); beam.position.y = 12; g.add(beam);
  const bar = new THREE.Mesh(new RoundedBoxGeometry(17, 0.5, 0.6, 2, 0.2), brass); beam.add(bar);
  const ptr = new THREE.Mesh(new THREE.ConeGeometry(0.2, 4, 8), steel); ptr.rotation.z = Math.PI; ptr.position.y = -2.2; beam.add(ptr);
  const pans = [-1, 1].map((s) => { const hang = new THREE.Group(); hang.position.x = s * 8; beam.add(hang);
    for (let k = 0; k < 3; k++) { const a = k / 3 * 6.28; const w = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 6.2, 4), steel); const ex = Math.cos(a) * 1.5, ez = Math.sin(a) * 1.5; w.position.set(ex / 2, -3, ez / 2); w.lookAt(hang.localToWorld(V3(ex, -6, ez))); w.rotation.x += Math.PI / 2; hang.add(w); }
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 2.6, 0.4, 40), brass); pan.position.y = -6.2; hang.add(pan); const slot = new THREE.Group(); slot.position.y = -5.95; hang.add(slot); return { hang, slot }; });
  g.userData = { beam, pans, a: 0, tilt(a) { this.a = a; beam.rotation.z = -a; pans.forEach((p) => p.hang.rotation.z = a); } };
  shadowAll(g); return g;
}

// ---------- مغناطيس ----------
export function makeMagnet(type = 'bar', len = 7) {
  const g = new THREE.Group(); const lab = (t) => canvasTex(128, 128, (c, w, h) => { c.fillStyle = t === 'N' ? '#d32f2f' : '#1e63c4'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '900 84px Tajawal'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t === 'N' ? 'ش' : 'ج', w / 2, h / 2 + 6); });
  if (type === 'bar') { [['N', 1], ['S', -1]].forEach(([t, s]) => { const m = new THREE.Mesh(new RoundedBoxGeometry(len / 2, 1.2, 1.8, 2, 0.12), P(t === 'N' ? 0xd32f2f : 0x1e63c4)); m.position.x = s * len / 4; g.add(m); const top = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshStandardMaterial({ map: lab(t), transparent: true })); top.rotation.x = -Math.PI / 2; top.position.set(s * len * 0.38, 0.61, 0); g.add(top); }); }
  else { const red = P(0xd32f2f), gray = steel; const arc = new THREE.Mesh(new THREE.TorusGeometry(2, 0.6, 16, 40, Math.PI), red); arc.rotation.z = Math.PI; arc.position.y = 0; g.add(arc); [-2, 2].forEach((x) => { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 3, 20), red); leg.position.set(x, 1.5, 0); g.add(leg); const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.8, 20), gray); tip.position.set(x, 3.4, 0); g.add(tip); }); g.rotation.z = Math.PI / 2; }
  shadowAll(g); return g;
}

// ---------- سيّارةُ لعبة ----------
export function makeCar(col = 0xe53935) {
  const g = new THREE.Group(); const body = new THREE.Mesh(new RoundedBoxGeometry(6, 1.6, 3, 3, 0.5), P(col, { metalness: 0.3 })); body.position.y = 1.5; g.add(body);
  const cab = new THREE.Mesh(new RoundedBoxGeometry(3, 1.3, 2.6, 3, 0.45), P(col, { metalness: 0.3 })); cab.position.set(-0.4, 2.8, 0); g.add(cab);
  const win = new THREE.Mesh(new RoundedBoxGeometry(3.1, 0.9, 2.7, 2, 0.3), P(0x1b2733, { roughness: 0.05 })); win.position.set(-0.4, 2.9, 0); g.add(win);
  const W = []; [[-1.9, 1.6], [1.9, 1.6], [-1.9, -1.6], [1.9, -1.6]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.6, 24), M(0x1a1a1a, { roughness: 0.8 })); w.rotation.x = Math.PI / 2; w.position.set(x, 0.85, z); g.add(w); W.push(w); const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.62, 12), steel); hub.rotation.x = Math.PI / 2; hub.position.copy(w.position); g.add(hub); });
  g.userData.roll = (d) => W.forEach((w) => w.rotation.y -= d / 0.85); shadowAll(g); return g;
}

// ---------- مستوًى مائل: لوحٌ يبدأُ من (0,h,0) وينزلُ نحوَ +x ----------
export function makeRamp(len = 30, h = 6, w = 4, col = 0xc8a06a, rails = true) {
  const g = new THREE.Group(); const ang = Math.asin(h / len); const run = Math.sqrt(len * len - h * h);
  const wood = canvasTex(512, 64, (c, W, H) => { c.fillStyle = '#' + col.toString(16).padStart(6, '0'); c.fillRect(0, 0, W, H); for (let i = 0; i < 50; i++) { c.globalAlpha = R(0.05, 0.18); c.strokeStyle = '#6b4a2a'; c.beginPath(); const y = R(0, H); c.moveTo(0, y); c.bezierCurveTo(W / 3, y + R(-5, 5), 2 * W / 3, y + R(-5, 5), W, y); c.stroke(); } });
  const board = new THREE.Mesh(new THREE.BoxGeometry(len, 0.4, w), M(0xffffff, { map: wood, roughness: 0.6 })); board.position.set(run / 2, h / 2, 0); board.rotation.z = -ang; g.add(board);
  if (rails) [-1, 1].forEach((s) => { const r = new THREE.Mesh(new THREE.BoxGeometry(len, 0.8, 0.25), M(0xa07a4a)); r.position.set(run / 2, h / 2 + 0.5, s * (w / 2 - 0.1)); r.rotation.z = -ang; g.add(r); });
  g.userData = { len, h, run, ang, at(t, lift = 0) { const d = THREE.MathUtils.clamp(t, 0, 1); return V3(run * d + Math.sin(ang) * lift, h * (1 - d) + 0.2 + Math.cos(ang) * lift, 0); } };
  shadowAll(g); return g;
}
// كومةُ كتب
export function makeBooks(n = 3, w = 9, d = 12) { const g = new THREE.Group(); const cols = [0x2e6da4, 0xc0392b, 0x27ae60, 0x8e44ad, 0xe67e22]; for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new RoundedBoxGeometry(w, 1.6, d, 2, 0.2), P(cols[i % 5], { roughness: 0.6, clearcoat: 0.2 })); b.position.set(R(-0.3, 0.3), 0.8 + i * 1.62, R(-0.3, 0.3)); b.rotation.y = R(-0.05, 0.05); g.add(b); const pg = new THREE.Mesh(new THREE.BoxGeometry(w - 0.4, 1.3, 0.2), M(0xf5f0e2)); pg.position.set(b.position.x, b.position.y, b.position.z + d / 2 - 0.05); g.add(pg); } shadowAll(g); g.userData.h = n * 1.62; return g; }

// ---------- جليد ----------
export function makeIce(s = 1.6) { const m = new THREE.Mesh(new RoundedBoxGeometry(s, s, s, 3, s * 0.18), new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transmission: 0.85, thickness: s, roughness: 0.18, ior: 1.31, clearcoat: 1 })); m.castShadow = true; m.userData.melt = (k) => { const v = Math.max(0.02, 1 - k); m.scale.set(0.6 + 0.4 * v, v, 0.6 + 0.4 * v); m.position.y = m.userData.y0 !== undefined ? m.userData.y0 - s * (1 - v) / 2 : m.position.y; }; return m; }
// بركةُ ماءٍ مسطّحة (للانصهار)
export function makePuddle(r = 1.5, color = 0xcfe8ff) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshPhysicalMaterial({ color, transmission: 0.5, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.85 })); m.rotation.x = -Math.PI / 2; m.scale.setScalar(0.001); return m; }

// ---------- أطباقٌ وأوعية ----------
export function makePlate(r = 5, col = 0xf7f7f2) { const m = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [r * 0.7, 0], [r * 0.78, 0.25], [r, 0.7], [r - 0.15, 0.75], [r * 0.75, 0.4], [0, 0.35]].map((p) => new THREE.Vector2(...p)), 48), P(col, { roughness: 0.3 })); m.castShadow = m.receiveShadow = true; return m; }
export function makeCup(r = 2.4, h = 5, col = 0xffffff, paper = true) { const m = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [r * 0.75, 0], [r, h], [r - 0.08, h], [r * 0.75 - 0.08, 0.15], [0, 0.15]].map((p) => new THREE.Vector2(...p)), 40), paper ? M(col, { roughness: 0.8, side: THREE.DoubleSide }) : glassMaterial()); m.castShadow = true; return m; }
export function makeTub(w = 18, h = 7, d = 12, col = 0x4fa3d8) { const g = new THREE.Group(); const mat = new THREE.MeshPhysicalMaterial({ color: col, transmission: 0.55, roughness: 0.2, thickness: 0.4, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, d), mat); base.position.y = 0.15; g.add(base);
  [[0, d / 2, w, 0], [0, -d / 2, w, 0], [w / 2, 0, d, 1], [-w / 2, 0, d, 1]].forEach(([x, z, L, r]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(L, h, 0.25), mat); s.position.set(x, h / 2, z); if (r) s.rotation.y = Math.PI / 2; g.add(s); });
  const water = new THREE.Mesh(new THREE.BoxGeometry(w - 0.5, 1, d - 0.5), new THREE.MeshPhysicalMaterial({ color: 0x9fd4f0, transmission: 0.7, roughness: 0.05, transparent: true, opacity: 0.6, thickness: 2 })); water.geometry.translate(0, 0.5, 0); water.position.y = 0.3; water.scale.y = 0.001; g.add(water);
  g.userData = { water, fill(lv) { water.scale.y = Math.max(0.001, lv); } }; return g; }

// ---------- ملعقة ----------
export function makeSpoon(col = 0xc0c6cc, metal = true) { const g = new THREE.Group(); const mat = metal ? steel : P(col); const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 12, 0, 6.28, Math.PI / 2, Math.PI / 2), mat); bowl.scale.set(1.3, 0.35, 0.9); bowl.rotation.x = Math.PI; bowl.position.set(3.2, 0.3, 0); g.add(bowl); const h = new THREE.Mesh(new RoundedBoxGeometry(5, 0.18, 0.5, 2, 0.08), mat); h.position.set(0, 0.35, 0); g.add(h); shadowAll(g); return g; }

// ---------- صلصال ----------
export function makeClay(col = 0x2e9e5b, s = 2) { const m = new THREE.Mesh(lumpGeo(s, 0.08, 7, 48), P(col, { roughness: 0.75, clearcoat: 0.1 })); m.castShadow = m.receiveShadow = true; return m; }

// ---------- بطّاريّة ومصباحٌ وأسلاك ----------
export function makeBattery(len = 5) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, len, 32), P(0x222222, { metalness: 0.5 })); g.add(b); const band = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, len * 0.35, 32), P(0xf2a900, { metalness: 0.4 })); band.position.y = len * 0.3; g.add(band); const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.3, 16), steel); tip.position.y = len / 2 + 0.15; g.add(tip); const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.08, 24), steel); bot.position.y = -len / 2 - 0.02; g.add(bot);
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshStandardMaterial({ map: canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = 'bold 50px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('+', w / 2, h / 2 + 3); }), transparent: true })); lab.position.set(0, len * 0.3, 0.93); g.add(lab);
  g.rotation.z = Math.PI / 2; g.userData = { plus: V3(0, len / 2 + 0.3, 0), minus: V3(0, -len / 2, 0) }; shadowAll(g); return g; }
export function makeBulb() { const g = new THREE.Group(); const base = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 0.8, 24), P(0x333333)); base.position.y = 0.4; g.add(base); const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 1.2, 20), steel); sock.position.y = 1.4; g.add(sock);
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, roughness: 0.05, thickness: 0.3, emissive: 0x000000 }); const bulb = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 24), glassM); bulb.position.y = 2.9; g.add(bulb);
  const fil = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.04, 6, 20, Math.PI), new THREE.MeshStandardMaterial({ color: 0x553311, emissive: 0x000000 })); fil.position.y = 2.8; g.add(fil);
  const L = new THREE.PointLight(0xffd27a, 0, 40, 1.6); L.userData.keep = true; L.position.y = 2.9; g.add(L);
  g.userData = { on(v = true, k = 1) { L.intensity = v ? 60 * k : 0; glassM.emissive.setHex(v ? 0xffe08a : 0); glassM.emissiveIntensity = v ? 1.4 * k : 0; fil.material.emissive.setHex(v ? 0xffaa33 : 0); fil.material.emissiveIntensity = v ? 4 : 0; } };
  shadowAll(g); return g; }
export function makeWire(pts, col = 0xd32f2f) { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => Array.isArray(p) ? V3(...p) : p)), 48, 0.16, 8), P(col, { roughness: 0.4 })); m.castShadow = true; return m; }
export function makeSwitch() { const g = new THREE.Group(); const b = new THREE.Mesh(new RoundedBoxGeometry(3, 0.5, 1.6, 2, 0.15), M(0xd9c7a0)); b.position.y = 0.25; g.add(b); const lever = new THREE.Group(); lever.position.set(-1, 0.8, 0); g.add(lever); const arm = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.15, 0.4), steel); arm.position.x = 1.1; lever.add(arm); const knob = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8), blackPlastic); knob.position.x = 2.2; lever.add(knob);
  g.userData = { lever, set(closed) { lever.rotation.z = closed ? 0 : 0.6; } }; g.userData.set(false); shadowAll(g); return g; }

// ---------- مرآة ----------
export function makeMirror(w = 6, h = 5) { const g = new THREE.Group(); const fr = new THREE.Mesh(new RoundedBoxGeometry(w + 0.6, h + 0.6, 0.4, 2, 0.15), P(0x3b3f46)); g.add(fr); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.02 })); m.position.z = 0.21; g.add(m); shadowAll(g); g.position.y = h / 2 + 0.3; return g; }

// ---------- ساعةُ إيقاف ----------
export function makeStopwatch() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 0.8, 40), P(0xf2b705)); b.rotation.x = Math.PI / 2; g.add(b); const tex = lcdTex(['#bfd9c2', '#a5c7aa'], '#1d2b22'); tex.write('0.0'); const s = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.15), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.3 })); s.position.z = 0.42; g.add(s); const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.7, 12), steel); btn.position.y = 2.2; g.add(btn); g.userData = { show(sec) { tex.write(sec.toFixed(1)); } }; shadowAll(g); g.position.y = 2; return g; }

// ---------- بالون ----------
export function makeBalloon(col = 0xe53935) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 30), new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.25, clearcoat: 1, sheen: 0.5 })); b.scale.set(1, 1.2, 1); b.position.y = 1.2; g.add(b); const k = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.4, 12), b.material); k.rotation.x = Math.PI; k.position.y = 0; g.add(k);
  g.userData = { b, size(s) { b.scale.set(s, s * 1.2, s); b.position.y = s * 1.15; } }; shadowAll(g); return g; }

// ---------- صندوقٌ كرتونيّ ----------
export function makeBox(w = 8, h = 6, d = 6, col = '#c9a66b', draw) { const tex = canvasTex(256, 256, (c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); noise(c, W, H, 2000, '#7a5a30', 0.05, 0.15, 1, 2); draw && draw(c, W, H); }); const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, 0.15), M(0xffffff, { map: tex, roughness: 0.85 })); m.position.y = h / 2; m.castShadow = m.receiveShadow = true; return m; }

// ---------- لوحةُ جدولٍ أو رسمٍ قائمة على الطاولة ----------
export function makeBoard(w, h, draw) { const g = new THREE.Group(); const cv = document.createElement('canvas'); cv.width = 1024; cv.height = Math.round(1024 * h / w); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); face.position.z = 0.16; const back = new THREE.Mesh(new RoundedBoxGeometry(w + 0.6, h + 0.6, 0.3, 2, 0.12), P(0x2c3e50)); g.add(back, face);
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.4, h * 0.9, 0.3), P(0x2c3e50)); leg.position.set(0, -h * 0.05, -h * 0.25); leg.rotation.x = 0.5; g.add(leg);
  g.userData = { redraw(fn = draw) { const x = cv.getContext('2d'); x.fillStyle = '#fbfaf5'; x.fillRect(0, 0, cv.width, cv.height); x.direction = 'rtl'; fn && fn(x, cv.width, cv.height); tex.needsUpdate = true; } };
  g.userData.redraw(); g.position.y = h / 2 + 0.3; g.rotation.x = -0.15; shadowAll(g); return g; }
// جدولٌ بسيط على اللوحة: rows = [[...خلايا]]، أوّلُ صفٍّ عناوين
export function drawTable(x, W, H, title, rows, { top = 0.16, font = 0.05 } = {}) {
  x.fillStyle = '#1d3b53'; x.font = `800 ${H * 0.075}px Tajawal`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(title, W / 2, H * 0.08);
  const n = rows.length, m = rows[0].length, rh = (H * (0.96 - top)) / n, cw = (W * 0.94) / m, x0 = W * 0.03;
  rows.forEach((r, i) => r.forEach((cell, j) => { const X = W - x0 - (j + 1) * cw, Y = H * top + i * rh; x.fillStyle = i === 0 ? '#d7ecf5' : (i % 2 ? '#ffffff' : '#f3f7f9'); x.fillRect(X, Y, cw, rh); x.strokeStyle = '#9bb3c2'; x.lineWidth = 3; x.strokeRect(X, Y, cw, rh);
    x.fillStyle = i === 0 ? '#163044' : '#222'; x.font = `${i === 0 ? 800 : 700} ${Math.min(rh * 0.42, H * font)}px Tajawal`; x.fillText(String(cell), X + cw / 2, Y + rh / 2 + 2); }));
}

// ---------- لافتةٌ نصّيّةٌ عائمة ----------
export function makeTag(text, { w = 6, h = 1.8, color = '#0d6b62', ink = '#ffffff', font = 80 } = {}) { const tex = canvasTex(512, Math.round(512 * h / w), (c, W, H) => { c.fillStyle = color; c.beginPath(); c.roundRect(4, 4, W - 8, H - 8, H * 0.3); c.fill(); c.fillStyle = ink; c.font = `800 ${font}px Tajawal`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, W / 2, H / 2 + 4); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false })); m.renderOrder = 20; return m; }
export function tagAt(text, pos, o) { const t = makeTag(text, o); t.position.set(...pos); scene.add(t); t.onBeforeRender = (r, s, cam) => t.quaternion.copy(cam.quaternion); return t; }

// ---------- شعاعُ ضوءٍ مرئيّ بينَ نقطتين ----------
export function makeBeam(a, b, col = 0xfff2a8, r = 0.12) { const A = Array.isArray(a) ? V3(...a) : a, B = Array.isArray(b) ? V3(...b) : b; const d = B.clone().sub(A); const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 10, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.75, toneMapped: false, depthWrite: false })); m.scale.y = d.length(); m.position.copy(A).add(d.multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(V3(0, 1, 0), B.clone().sub(A).normalize()); m.renderOrder = 15; return m; }

// ---------- قطعٌ صغيرة متنوّعة ----------
export function makeWoodBlock(s = 2.4) { const tex = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#d2a56a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 18; i++) { c.strokeStyle = 'rgba(120,80,40,.3)'; c.beginPath(); c.moveTo(0, R(0, h)); c.lineTo(w, R(0, h)); c.stroke(); } }); const m = new THREE.Mesh(new RoundedBoxGeometry(s, s, s, 2, s * 0.06), M(0xffffff, { map: tex, roughness: 0.7 })); m.castShadow = m.receiveShadow = true; return m; }
export function makeClip(col = 0xb0b6bc) { const m = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.07, 6, 24), steel); m.scale.set(1.6, 1, 1); m.rotation.x = Math.PI / 2; m.castShadow = true; if (col !== 0xb0b6bc) m.material = P(col); return m; }
export function makeCoin(r = 0.9, col = 0xc9a24a) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.18, 32), new THREE.MeshPhysicalMaterial({ color: col, metalness: 0.9, roughness: 0.3 })); m.castShadow = true; return m; }
export function makeNail(len = 3.5) { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, len, 8), steel); g.add(s); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16), steel); h.position.y = len / 2; g.add(h); const t = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.4, 8), steel); t.rotation.x = Math.PI; t.position.y = -len / 2 - 0.2; g.add(t); g.rotation.z = Math.PI / 2; shadowAll(g); return g; }
export function makeEraser(col = 0xf48fb1) { const m = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.8, 1.4, 2, 0.2), P(col, { roughness: 0.8, clearcoat: 0 })); m.castShadow = true; return m; }
export function makeSponge() { const m = new THREE.Mesh(new RoundedBoxGeometry(3.5, 1.4, 2.4, 2, 0.3), M(0xf6d74a, { roughness: 1, map: canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#f6d74a'; c.fillRect(0, 0, w, h); noise(c, w, h, 900, '#b8941c', 0.2, 0.5, 1, 3); }) })); m.castShadow = true; return m; }
export function makeStrip(w, h, col = 0xffffff, mapDraw) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 1, 12), new THREE.MeshStandardMaterial({ color: col, side: THREE.DoubleSide, roughness: 0.8, map: mapDraw ? canvasTex(128, Math.round(128 * h / w), mapDraw) : null })); m.castShadow = true; return m; }

// ---------- شريطُ مرورِ الزمن ----------
import { tween } from './ui.js';
export async function lapse(ms, label, fn) { const ff = document.querySelector('#ff'); ff.classList.add('on'); await tween(ms, (t) => { document.querySelector('#ffBar').style.width = t * 100 + '%'; document.querySelector('#ffTime').textContent = label(t); fn && fn(t); }, (t) => t); ff.classList.remove('on'); }
// شريطٌ ورقيٌّ مرن من قطع: bend(angle, flutter)
export function makeFlag(n = 7, seg = 1.1, w = 0.9, col = 0xff7043) { const root = new THREE.Group(); let p = root; const parts = []; for (let i = 0; i < n; i++) { const piv = new THREE.Group(); if (i) piv.position.y = -seg; p.add(piv); const s = new THREE.Mesh(new THREE.PlaneGeometry(w, seg), new THREE.MeshStandardMaterial({ color: col, side: THREE.DoubleSide, roughness: 0.7 })); s.position.y = -seg / 2; s.castShadow = true; piv.add(s); parts.push(piv); p = piv; }
  root.userData = { parts, pose(a, fl = 0, t = 0) { parts.forEach((pv, i) => { pv.rotation.z = (i ? 0 : a) + fl * Math.sin(t * 9 - i * 0.9) * 0.25 * (i / n); pv.rotation.x = fl * Math.sin(t * 7 - i) * 0.15; }); } }; return root; }
// ---------- جسيماتٌ بسيطة: emit(موقع، سرعة، حجم، عمر) ----------
import { Particles } from './core.js';
import { lab } from './ui.js';
export function makeFX(geo, mat, max = 200, { grav = 0, drag = 0, grow = 0 } = {}) {
  const P = new Particles(geo, mat, max); lab.hooks.push((dt) => P.update(dt));
  return { P, emit(pos, vel, s = 1, life = 1.5) { P.add({ pos: pos.clone(), v: vel.clone(), s, life, s0: s, step(p, dt) { p.life -= dt; if (p.life <= 0) return false; p.v.y += grav * dt; p.v.multiplyScalar(1 - drag * dt); p.pos.addScaledVector(p.v, dt); p.s += grow * dt; } }); } };
}
