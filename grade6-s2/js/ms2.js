// مجسّمات الصف الثاني – الجزء الثاني (الفضاء • المادة • القوى والطاقة) — مطابقة لأشكال الكتاب
import { THREE, mat, glass, mesh, tube, anchor, V, noiseTexture, tree, arrowTube, organGeo, fbm3, cloud } from './kit.js';
import { txt, setTxt, emo } from './models6a.js';
import { earthTex, lonlat } from './m2.js';
const TAU = Math.PI * 2, AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;

/* ───────── أدوات مشتركة ───────── */
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function sunTex() {
  return canvasTex(512, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffb020'); gr.addColorStop(.5, '#ff8a10'); gr.addColorStop(1, '#ffb020'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${255},${120 + Math.random() * 120 | 0},${Math.random() * 40 | 0},${Math.random() * .45})`; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, Math.random() * 5 + 1, 0, TAU); g.fill(); }
    for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(160,40,0,${Math.random() * .25})`; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, Math.random() * 9 + 2, 0, TAU); g.fill(); }
  });
}
function glowSprite(color = '#ffcf5a', s = 4, op = .85) {
  const t = canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, color); r.addColorStop(.35, color + 'aa'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.set(s, s, 1); sp.userData.glow = true; sp.raycast = () => {}; return sp;
}
function makeSun(r = 1.4) {
  const g = new THREE.Group();
  const ball = mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshStandardMaterial({ map: sunTex(), emissive: '#ff9a20', emissiveIntensity: 1.1, emissiveMap: null, roughness: 1 }));
  g.add(ball); g.add(glowSprite('#ffd060', r * 4.2, .9)); const L = new THREE.PointLight(0xfff2d8, 30, 0, 1.2); g.add(L);
  g.userData.ball = ball; return g;
}
function stars(n = 600, R = 30, size = .09) {
  const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = Math.random() * 2 - 1, a = Math.random() * TAU, r = R * (.8 + Math.random() * .2); p[i * 3] = r * Math.sqrt(1 - u * u) * Math.cos(a); p[i * 3 + 1] = r * u; p[i * 3 + 2] = r * Math.sqrt(1 - u * u) * Math.sin(a); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size, sizeAttenuation: true, transparent: true, opacity: .85, depthWrite: false })); pts.raycast = () => {}; return pts;
}
function makeEarth(R, tilt = 0.41) {
  const earth = new THREE.Group(); earth.rotation.z = tilt;
  const spin = new THREE.Group(); earth.add(spin);
  const ball = mesh(new THREE.SphereGeometry(R, 64, 40), new THREE.MeshStandardMaterial({ map: earthTex(0), roughness: .75 })); spin.add(ball);
  const atm = mesh(new THREE.SphereGeometry(R * 1.04, 48, 32), glass('#8ac8ff', .14)); atm.raycast = () => {}; earth.add(atm);
  const cl = new THREE.Group(); spin.add(cl); for (let k = 0; k < 12; k++) { const p = lonlat(k * 53 % 360 - 180, (k * 41 % 110) - 55, R * 1.02); const c = mesh(new THREE.SphereGeometry(R * .07, 10, 8), mat('#ffffff', { transparent: true, opacity: .75 }), p.toArray()); c.lookAt(0, 0, 0); c.scale.set(1.8, 1, .25); c.raycast = () => {}; cl.add(c); }
  return { earth, spin, ball, atm };
}
// نصف كرة مظلم ثابت باتجاه بعيد عن الشمس (الليل)
function nightCap(R) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x000814, transparent: true, opacity: .66, depthWrite: false }));
  m.rotation.y = Math.PI; g.add(m); g.userData.m = m; return g; // نصف الكرة في اتجاه -z المحلي؛ g.lookAt(الشمس) يوجّه +z نحوها ⇒ المظلم بعيد عنها
}
function moonTex() {
  return canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#b9b9b4'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1800; i++) { const v = 150 + Math.random() * 70 | 0; g.fillStyle = `rgba(${v},${v},${v - 4},.35)`; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, Math.random() * 3 + .5, 0, TAU); g.fill(); }
    for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(90,90,92,.45)'; g.beginPath(); g.ellipse(Math.random() * w, 40 + Math.random() * (h - 80), 20 + Math.random() * 40, 12 + Math.random() * 25, 0, 0, TAU); g.fill(); }
    for (let i = 0; i < 70; i++) { const x = Math.random() * w, y = Math.random() * h, r = Math.random() * 7 + 2; g.strokeStyle = 'rgba(240,240,236,.5)'; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.fillStyle = 'rgba(80,80,80,.3)'; g.beginPath(); g.arc(x + 1, y + 1, r * .8, 0, TAU); g.fill(); }
  });
}
function planetTex(base, bands, spots = 0) {
  return canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    bands.forEach(([y0, y1, c, a]) => { g.fillStyle = c; g.globalAlpha = a ?? .7; g.fillRect(0, y0 * h, w, (y1 - y0) * h); }); g.globalAlpha = 1;
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .08})`; g.fillRect(Math.random() * w, Math.random() * h, 20 + Math.random() * 40, 1 + Math.random() * 2); }
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * .06})`; g.fillRect(Math.random() * w, Math.random() * h, 20 + Math.random() * 40, 1 + Math.random() * 2); }
    if (spots) { g.fillStyle = 'rgba(190,80,40,.85)'; g.beginPath(); g.ellipse(w * .62, h * .64, 26, 14, 0, 0, TAU); g.fill(); }
  });
}
function ring(r, color = '#7fb8ff', op = .55, w = .02) { const m = new THREE.Mesh(new THREE.TorusGeometry(r, w, 6, 160), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op })); m.rotation.x = Math.PI / 2; m.raycast = () => {}; return m; }
function label(str, s, color, pos, parent, bg) { const l = txt(str, s, color, bg); l.position.set(...pos); parent.add(l); return l; }
function table(w = 7, d = 4, y = -.6, c1 = '#d0b080', c2 = '#b89868') { return mesh(new THREE.BoxGeometry(w, .25, d), mat('#c8a878', { map: noiseTexture(c1, c2, 1500) }), [0, y, 0]); }
const sw = (k, a) => a[clamp(k, 0, a.length - 1)];

/* ═════════ ١) دوران الأرض: الليل والنهار (ص ١٤–١٥) ═════════ */
export function earthsunModel(api, variant = 0) {
  const root = new THREE.Group(); let t = 0, spinOn = true, hour = 12, showAxis = variant === 1;
  root.add(stars(500, 26));
  const sun = makeSun(2.2); sun.position.set(-5.2, 0, -.5); root.add(sun);
  const R = 1.55; const E = makeEarth(R, variant === 1 ? .41 : .2); E.earth.position.set(1.3, 0, 0); root.add(E.earth);
  const cap = nightCap(R * 1.012); E.earth.parent.add(cap); cap.position.copy(E.earth.position); cap.lookAt(sun.position);
  // علامة المملكة العربية السعودية
  const ksa = mesh(new THREE.ConeGeometry(.09, .22, 5), mat('#ffd400', { emissive: '#ffb000', emissiveIntensity: .7 })); ksa.position.copy(lonlat(45, 24, R * 1.03)); ksa.lookAt(0, 0, 0); ksa.rotateX(-Math.PI / 2); E.spin.add(ksa);
  const ksaAt = anchor(E.spin, lonlat(45, 24, R * 1.25).toArray());
  // المحور
  const axis = mesh(new THREE.CylinderGeometry(.03, .03, R * 2.9, 10), mat('#e02020', { emissive: '#a00000', emissiveIntensity: .4 })); E.earth.add(axis);
  const axL = label('المحور', .28, '#a01010', [0, R * 1.65, 0], E.earth); axis.visible = axL.visible = showAxis;
  // سهم الدوران
  const pts = []; for (let k = 0; k <= 22; k++) { const a = -2.4 + k * .21; pts.push([Math.cos(a) * R * 1.32, Math.sin(k * .3) * .05, Math.sin(a) * R * 1.32]); }
  const rot = arrowTube(pts, .06, '#d8202a', .35); rot.rotation.y = Math.PI; E.earth.add(rot); rot.traverse(o => o.raycast = () => {});
  // أشعة الشمس
  const rays = new THREE.Group(); root.add(rays); for (const y of [-.8, 0, .8]) { const a = arrowTube([[-2.6, y, 0], [-.6, y, 0]], .07, '#ffe23a', .4); rays.add(a); a.traverse(o => o.raycast = () => {}); } rays.visible = variant === 0;
  const tl = label('', .44, '#ffffff', [0, 2.9, 0], root, 'rgba(10,20,50,.85)');
  const v = new THREE.Vector3(), sd = new THREE.Vector3(), ew = new THREE.Vector3();
  function status() { ksa.getWorldPosition(v); E.earth.getWorldPosition(ew); sun.getWorldPosition(sd); sd.sub(ew).normalize(); const n = v.sub(ew).normalize(); const day = n.dot(sd) > 0; setTxt(tl, day ? '☀️ المملكةُ تواجهُ الشمس: نهار' : '🌙 المملكةُ بعيدةٌ عن الشمس: ليل', '#ffffff'); return day; }
  const parts = [
    { id: 'sun', name: 'الشمس', info: 'نجمٌ يُضيءُ نصفَ الأرضِ المواجهَ له فيكونُ فيه نهار.', objs: [sun.userData.ball], at: anchor(sun, [0, 2.5, 0]) },
    { id: 'day', name: 'جانبُ النهار', info: 'جانبُ الأرضِ الذي يواجهُ الشمس؛ يكونُ فيه نهار.', objs: [E.ball], at: anchor(E.earth, [-R * .6, R * .9, R * .5]) },
    { id: 'night', name: 'جانبُ الليل', info: 'الجانبُ الآخرُ من الأرضِ البعيدُ عن الشمس؛ يكونُ فيه ليل في الوقتِ نفسِه.', objs: [cap.userData.m], at: anchor(cap, [0, R * .5, -R * 1.1]) },
    { id: 'ksa', name: 'المملكة العربية السعودية', info: 'عندما تواجهُ المملكةُ الشمسَ يكونُ الوقتُ فيها نهارًا، وعندما تدورُ الأرضُ بعيدًا يحلُّ الليل.', objs: [ksa], at: ksaAt },
    { id: 'axis', name: 'محور الأرض', info: 'خطٌّ وهميٌّ يمرُّ بمركزِ الأرضِ من الشمالِ إلى الجنوب، تدورُ حولَه الأرضُ دورةً كاملةً كلَّ ٢٤ ساعة.', objs: [axis], at: anchor(E.earth, [0, R * 1.45, 0]), hidden: () => !axis.visible }
  ];
  const setHour = h => { hour = h; E.spin.rotation.y = (h / 24) * TAU - 1.1; status(); };
  setHour(12);
  return {
    root, parts,
    update(dt) { t += dt; if (spinOn) { hour = (hour + dt * 1.6) % 24; E.spin.rotation.y = (hour / 24) * TAU - 1.1; } status(); sun.userData.ball.rotation.y += dt * .05; },
    pageBox: [-4.4, -2.2, -1.6, 3.2, 2.2, 1.6], fit: .78,
    cam: { pos: [0, 1.6, 9.5], target: [-.6, 0, 0] }, inpage: { pos: [0, .9, 10.5], target: [-1, 0, 0] },
    controls: [
      { type: 'slider', label: 'أدِرِ الأرضَ (الساعة)', min: 0, max: 23, step: 1, value: 12, fmt: v => v + ':٠٠', on: v => { spinOn = false; setHour(v); } },
      { type: 'button', label: '⏯️ تشغيل/إيقاف الدوران', toggle: true, on: on => { spinOn = !on; } },
      { type: 'button', label: '📍 إظهار المحور', toggle: true, on: on => { axis.visible = axL.visible = on || variant === 1; } }
    ],
    legend: [['#ffd400', 'المملكة'], ['#e02020', 'المحور والدوران'], ['#0a1430', 'ليل']],
    quiz: [{ q: 'المسِ الجانبَ الذي يكونُ فيه نهار.', a: 'day' }, { q: 'المسِ الجانبَ الذي يكونُ فيه ليل.', a: 'night' }, { q: 'المسِ الخطَّ الوهميَّ الذي تدورُ حولَه الأرض.', a: 'axis' }]
  };
}

/* ═════════ ٢) حركة الشمس الظاهرية وطول الظل (ص ١٦) ═════════ */
export function shadowModel(api) {
  const root = new THREE.Group(); let hr = 8, play = false;
  const ground = mesh(new THREE.CylinderGeometry(4.2, 4.4, .3, 64), mat('#6fb84a', { map: noiseTexture('#79c255', '#4f9a35', 3000) }), [0, -.15, 0]); root.add(ground);
  const tr = tree(2.8, '#2f9a3a', '#6b4528'); root.add(tr);
  const sun = makeSun(.45); root.add(sun);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: 0x173a10, transparent: true, opacity: .55, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = .01; root.add(shadow);
  const arc = []; for (let k = 0; k <= 40; k++) { const a = Math.PI * k / 40; arc.push([Math.cos(a) * 4.6, Math.sin(a) * 3.6 + .2, -1.2]); } const path = tube(arc, .015, new THREE.MeshBasicMaterial({ color: 0xffc040, transparent: true, opacity: .5 })); path.raycast = () => {}; root.add(path);
  const tl = label('', .44, '#1a3a5a', [0, 4.6, 0], root);
  const E = label('الشرق', .24, '#7a4a10', [4.6, .3, 0], root), W = label('الغرب', .24, '#7a4a10', [-4.6, .3, 0], root);
  function set(h) {
    hr = h; const f = clamp((h - 6) / 12, .02, .98), a = Math.PI * f; // الشروق من الشرق (يمين)
    const sx = Math.cos(a) * 4.6, sy = Math.sin(a) * 3.6 + .2; sun.position.set(sx, sy, -1.2);
    const elev = Math.atan2(sy, Math.hypot(sx, 1.2)), len = clamp(2.2 / Math.tan(Math.max(elev, .12)), .5, 4.2);
    const hd = Math.hypot(sx, 1.2), dx = -sx / hd, dz = 1.2 / hd; shadow.scale.set(.45, len / 2, 1); shadow.position.set(dx * len / 2, .02, dz * len / 2); shadow.rotation.z = Math.atan2(-dx, -dz);
    const hh = Math.floor(h), mm = Math.round((h - hh) * 60); const when = h < 10.5 ? 'صباحًا: الشمسُ ترتفعُ والظلُّ طويل' : h < 13.5 ? 'ظهرًا: الشمسُ عاليةٌ والظلُّ قصير' : h < 16.8 ? 'عصرًا: الظلُّ يطولُ من جديد' : 'قربَ الغروب: الشمسُ منخفضةٌ والظلُّ طويلٌ جدًّا';
    setTxt(tl, AR(hh) + ':' + AR(String(mm).padStart(2, '0')) + ' — ' + when, '#1a3a5a');
  }
  set(8);
  const parts = [
    { id: 'sun', name: 'الشمس', info: 'تبدو الشمسُ وكأنّها تتحرّكُ في السماءِ لأنّ الأرضَ تدور؛ ترتفعُ صباحًا وتكونُ عاليةً ظهرًا وتنخفضُ عندَ الغروب.', objs: [sun.userData.ball], at: anchor(sun, [0, .7, 0]) },
    { id: 'shadow', name: 'الظلّ', info: 'الظلالُ الطويلةُ تعني أنّ الشمسَ منخفضةٌ في السماء، والظلُّ القصيرُ يعني أنّها عالية.', objs: [shadow], at: anchor(shadow, [0, 0, .2]) },
    { id: 'tree', name: 'الشجرة', info: 'تحجبُ الشجرةُ ضوءَ الشمسِ فيتكوّنُ ظلُّها في الجهةِ المقابلةِ للشمس.', objs: [tr], at: anchor(tr, [0, 3.4, 0]) }
  ];
  return {
    root, parts,
    update(dt) { if (play) { let h = hr + dt * 1.2; if (h > 18) h = 6; set(h); api.setControl(0, Math.round(h * 2) / 2); } },
    pageBox: [-4.8, -.3, -1.5, 4.8, 4.2, 1.5], fit: .72,
    cam: { pos: [0, 3.2, 10], target: [0, 1.6, 0] }, inpage: { pos: [0, 2.6, 10.5], target: [0, 1.6, 0] },
    controls: [
      { type: 'slider', label: 'الوقت', min: 6, max: 18, step: .5, value: 8, fmt: v => Math.floor(v) + ':' + (v % 1 ? '30' : '00'), on: v => { play = false; set(v); } },
      { type: 'button', label: '▶ تابعِ الشمسَ خلالَ اليوم', toggle: true, on: on => { play = on; } },
      { type: 'seg', label: 'انتقلْ إلى', options: ['٨:٠٠ صباحًا', '١٢:٠٠ ظهرًا', '٥:٣٠ عصرًا'], value: 0, on: k => { play = false; const h = [8, 12, 17.5][k]; set(h); api.setControl(0, h); } }
    ],
    legend: [['#ffb020', 'الشمس'], ['#173a10', 'الظل']],
    quiz: [{ q: 'المسِ الظلَّ الذي تكوّنُه الشجرة.', a: 'shadow' }, { q: 'المسِ الجسمَ الذي يبدو وكأنّه يتحرّكُ في السماء.', a: 'sun' }]
  };
}

/* ═════════ ٣) ميلان محور الأرض والفصول (ص ٢٤) ═════════ */
export function seasonsModel(api) {
  const root = new THREE.Group(); let ang = 0, play = true;
  root.add(stars(500, 28));
  const sun = makeSun(1.3); root.add(sun);
  const RX = 5.2, RZ = 3.4; const orb = new THREE.Mesh(new THREE.TorusGeometry(1, .012, 6, 200), new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: .7 })); orb.rotation.x = Math.PI / 2; orb.scale.set(RX, RZ, 1); root.add(orb);
  const R = .75; const E = makeEarth(R, 0); E.earth.rotation.set(0, 0, 0); const holder = new THREE.Group(); root.add(holder);
  const tiltG = new THREE.Group(); tiltG.rotation.z = -.41; holder.add(tiltG); tiltG.add(E.earth);
  const axis = mesh(new THREE.CylinderGeometry(.025, .025, R * 3, 8), mat('#e02020')); tiltG.add(axis);
  const cap = nightCap(R * 1.015); holder.add(cap);
  const ksa = mesh(new THREE.SphereGeometry(.06, 10, 8), mat('#ffd400', { emissive: '#ffb000', emissiveIntensity: .8 })); ksa.position.copy(lonlat(45, 24, R * 1.02)); E.spin.add(ksa);
  // تسميات الفصول في مواقع المدار (نصف الكرة الشمالي)
  const SN = [['الصيف', 0], ['الخريف', 1], ['الشتاء', 2], ['الربيع', 3]];
  SN.forEach(([n, k]) => { const a = k * Math.PI / 2; label(n, .32, '#ffe9a0', [Math.cos(a) * (RX + 1.1), .9, Math.sin(a) * (RZ + .8)], root, 'rgba(10,20,50,.75)'); });
  const tl = label('', .44, '#ffffff', [0, 3.2, 0], root, 'rgba(10,20,50,.85)');
  function place() {
    holder.position.set(Math.cos(ang) * RX, 0, Math.sin(ang) * RZ);
    cap.rotation.set(0, Math.atan2(-holder.position.x, -holder.position.z), 0);
    // المحور ثابت الاتجاه في الفضاء: الميل نحو +x
    const k = ((ang % TAU) + TAU) % TAU, q = Math.round(k / (Math.PI / 2)) % 4; const S = ['☀️ الصيف: نصفُ الأرضِ الشماليُّ مائلٌ نحوَ الشمسِ فهو أدفأ', '🍂 الخريف: الطقسُ يميلُ إلى البرودة', '❄️ الشتاء: نصفُ الأرضِ الشماليُّ مائلٌ بعيدًا عن الشمسِ فهو أبرد', '🌸 الربيع: الطقسُ يصبحُ أدفأ'];
    setTxt(tl, 'المملكة — ' + S[q], '#ffffff');
  }
  // نجعل الصيف عندما تكون الأرض في الجهة +x والمحور مائل نحو الشمس (-x): نعكس الميل
  tiltG.rotation.z = .41;
  place();
  const parts = [
    { id: 'sun', name: 'الشمس', info: 'تقعُ في مركزِ مدارِ الأرض، والجزءُ من الأرضِ المائلُ نحوَها يكونُ أدفأ.', objs: [sun.userData.ball], at: anchor(sun, [0, 1.7, 0]) },
    { id: 'earth', name: 'الأرض', info: 'تدورُ حولَ نفسِها (يوم)، وتدورُ حولَ الشمسِ دورةً كاملةً في سنةٍ (٣٦٥ يومًا تقريبًا).', objs: [E.ball], at: anchor(holder, [0, 1.2, 0]) },
    { id: 'orbit', name: 'مدار الأرض', info: 'مسارٌ تتبعُه الأرضُ في أثناءِ دورانِها حولَ الشمس.', objs: [orb], at: anchor(root, [0, .2, -RZ]) },
    { id: 'axis', name: 'محورٌ مائل', info: 'محورُ الأرضِ مائل، وتدورُ الأرضُ دائمًا مع اتّجاهِ ميلانِه؛ فيسبّبُ تعاقبَ الفصولِ الأربعة.', objs: [axis], at: anchor(tiltG, [0, R * 1.6, 0]) }
  ];
  return {
    root, parts,
    update(dt) { E.spin.rotation.y += dt * 2.2; if (play) { ang = (ang + dt * .25) % TAU; place(); } },
    cam: { pos: [0, 6.5, 10.5], target: [0, 0, 0] }, inpage: { pos: [0, 5.2, 11], target: [0, 0, 0] },
    controls: [
      { type: 'seg', label: 'ضعِ الأرضَ في فصل', options: ['الصيف', 'الخريف', 'الشتاء', 'الربيع'], value: 0, on: k => { play = false; ang = k * Math.PI / 2; place(); } },
      { type: 'button', label: '⏯️ تشغيل/إيقاف الدوران حول الشمس', toggle: true, on: on => { play = !on; } }
    ],
    legend: [['#ffe066', 'مدار الأرض'], ['#e02020', 'المحور المائل'], ['#ffd400', 'المملكة']],
    quiz: [{ q: 'المسِ المسارَ الذي تتبعُه الأرضُ حولَ الشمس.', a: 'orbit' }, { q: 'المسِ المحورَ المائل.', a: 'axis' }]
  };
}

/* ═════════ ٤) القمر وأطواره (ص ٣٦–٣٩) ═════════ */
function phaseCanvasTex() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const base = document.createElement('canvas'); base.width = base.height = 256; const b = base.getContext('2d');
  b.fillStyle = '#c9c9c4'; b.beginPath(); b.arc(128, 128, 118, 0, TAU); b.fill();
  for (let i = 0; i < 12; i++) { b.fillStyle = 'rgba(110,110,112,.45)'; b.beginPath(); b.ellipse(60 + Math.random() * 136, 60 + Math.random() * 136, 10 + Math.random() * 24, 8 + Math.random() * 16, 0, 0, TAU); b.fill(); }
  for (let i = 0; i < 40; i++) { b.strokeStyle = 'rgba(245,245,240,.5)'; b.beginPath(); b.arc(30 + Math.random() * 196, 30 + Math.random() * 196, 2 + Math.random() * 6, 0, TAU); b.stroke(); }
  t.userData = { draw(f) { // f: 0 محاق → 0.5 بدر → 1 محاق (يضيء من اليمين ثم يكتمل ثم يبقى اليسار)
    const g = c.getContext('2d'); g.clearRect(0, 0, 256, 256);
    g.save(); g.beginPath(); g.arc(128, 128, 118, 0, TAU); g.clip(); g.fillStyle = '#121214'; g.fillRect(0, 0, 256, 256);
    const k = Math.cos(f * TAU); // 1 محاق، -1 بدر
    g.beginPath(); const waxing = f < .5;
    if (waxing) { g.arc(128, 128, 118, -Math.PI / 2, Math.PI / 2, false); g.ellipse(128, 128, Math.abs(k) * 118, 118, 0, Math.PI / 2, -Math.PI / 2, k > 0); }
    else { g.arc(128, 128, 118, Math.PI / 2, -Math.PI / 2, false); g.ellipse(128, 128, Math.abs(k) * 118, 118, 0, -Math.PI / 2, Math.PI / 2, k > 0); }
    g.closePath(); g.clip(); g.drawImage(base, 0, 0); g.restore(); t.needsUpdate = true; } };
  return t;
}
const PHASES = [['المحاق', 0], ['الهلال', .12], ['التربيع الأوّل', .25], ['البدر', .5], ['التربيع الأخير', .75]];
function phaseName(f) { f = ((f % 1) + 1) % 1; if (f < .04 || f > .96) return 'المحاق: لا نرى القمر'; if (f < .2) return 'الهلال'; if (f < .32) return 'التربيع الأوّل: مضيءٌ من اليمين'; if (f < .44) return 'أحدبُ متزايد (بينَ التربيعِ والبدر)'; if (f < .56) return 'البدر: كلُّه مضيء'; if (f < .68) return 'أحدبُ متناقص'; if (f < .8) return 'التربيع الأخير: مضيءٌ من اليسار'; return 'هلالٌ متناقص'; }
export function moonModel(api, variant = 0) {
  const root = new THREE.Group(); let f = .25, play = variant === 0;
  root.add(stars(500, 28));
  const sun = makeSun(2.4); sun.position.set(-8.5, 0, 0); root.add(sun);
  const R = 1.1; const E = makeEarth(R, .35); root.add(E.earth); const ecap = nightCap(R * 1.015); root.add(ecap); ecap.lookAt(sun.position);
  const MR = 3.4; root.add(ring(MR, '#6fc6ff', .6, .025));
  const moonG = new THREE.Group(); root.add(moonG);
  const moon = mesh(new THREE.SphereGeometry(.48, 48, 32), new THREE.MeshStandardMaterial({ map: moonTex(), roughness: 1 })); moonG.add(moon);
  const mcap = nightCap(.49); moonG.add(mcap);
  const ptex = phaseCanvasTex(); const view = new THREE.Sprite(new THREE.SpriteMaterial({ map: ptex })); view.scale.set(2.3, 2.3, 1); view.position.set(variant ? 5.8 : 6.4, 1.4, 0); root.add(view);
  label('كما نراه من الأرض', .34, '#ffffff', [view.position.x, 2.9, 0], root, 'rgba(10,20,50,.85)');
  const tl = label('', .44, '#ffffff', [0, 3.3, 0], root, 'rgba(10,20,50,.85)');
  const rays = new THREE.Group(); root.add(rays); for (const y of [-1.4, 0, 1.4]) { const a = arrowTube([[-5.6, y, 0], [-4.4, y, 0]], .06, '#ffe23a', .35); a.traverse(o => o.raycast = () => {}); rays.add(a); }
  const sw3 = new THREE.Vector3();
  function set(x) { f = ((x % 1) + 1) % 1; const a = Math.PI + f * TAU; moonG.position.set(Math.cos(a) * MR, 0, -Math.sin(a) * MR); mcap.lookAt(sun.getWorldPosition(sw3)); moon.rotation.y = -a; ptex.userData.draw(f); setTxt(tl, '🌙 ' + phaseName(f) + ' — اليومُ ' + AR(Math.round(f * 29.5)) + ' من الشهر', '#ffffff'); }
  set(variant ? .12 : .25);
  const parts = [
    { id: 'sun', name: 'الشمس', info: 'نجمٌ يُصدرُ الضوء؛ يسقطُ ضوؤُه على القمرِ فينعكسُ إلينا.', objs: [sun.userData.ball], at: anchor(sun, [2, 2.4, 0]) },
    { id: 'earth', name: 'الأرض', info: 'نعيشُ عليها، ونرى منها أجزاءً مختلفةً من نصفِ القمرِ المضاء.', objs: [E.ball], at: anchor(E.earth, [0, 1.5, 0]) },
    { id: 'moon', name: 'القمر', info: 'جسمٌ سماويٌّ سطحُه من صخور، لا يُصدرُ ضوءًا بل يعكسُ ضوءَ الشمس، ويدورُ حولَ الأرضِ في شهرٍ تقريبًا.', objs: [moon], at: anchor(moonG, [0, .8, 0]) },
    { id: 'orbit', name: 'مدار القمر', info: 'المسارُ الذي يدورُ فيه القمرُ حولَ الأرضِ دورةً كاملةً في شهرٍ تقريبًا.', objs: [], at: anchor(root, [0, .3, MR]) },
    { id: 'view', name: 'طورُ القمر', info: 'شكلُ القمرِ الذي يمكنُ مشاهدتُه من الأرض؛ تظهرُ الأطوارُ بالترتيبِ نفسِه كلَّ شهر.', objs: [view], at: anchor(view, [0, -1.2, 0]) }
  ];
  parts[3].objs = [root.children.find(o => o.geometry && o.geometry.type === 'TorusGeometry')].filter(Boolean);
  return {
    root, parts,
    update(dt) { E.spin.rotation.y += dt * .8; if (play) { set(f + dt * .03); api.setControl(0, Math.round(f * 29)); } },
    cam: { pos: [0, 5, 11], target: [0, 0, 0] }, inpage: { pos: [0, 4.6, 12.5], target: [-.5, .3, 0] },
    controls: [
      { type: 'slider', label: 'يومُ الشهرِ القمريّ', min: 0, max: 29, step: 1, value: Math.round(f * 29), fmt: v => 'اليوم ' + v, on: v => { play = false; set(v / 29.5); } },
      { type: 'seg', label: 'الطور', options: PHASES.map(p => p[0]), value: variant ? 1 : 2, on: k => { play = false; set(PHASES[k][1]); api.setControl(0, Math.round(PHASES[k][1] * 29.5)); } },
      { type: 'button', label: '⏯️ تشغيل/إيقاف حركة القمر', toggle: true, on: on => { play = variant ? on : !on; } }
    ],
    legend: [['#6fc6ff', 'مدار القمر'], ['#ffe23a', 'ضوء الشمس']],
    quiz: [{ q: 'المسِ الجسمَ الذي يعكسُ ضوءَ الشمسِ ولا يُصدرُه.', a: 'moon' }, { q: 'المسِ مصدرَ الضوء.', a: 'sun' }, { q: 'المسِ شكلَ القمرِ كما نراه من الأرض.', a: 'view' }]
  };
}

/* ═════════ ٥) النجوم والتجمّعات النجمية (ص ٤٠، ٥١) ═════════ */
export function starsModel(api) {
  const root = new THREE.Group(); let set = 0, lines = true, t = 0;
  const bg = stars(900, 18, .07); root.add(bg);
  const mk = (c, s) => { const g = new THREE.Group(); const m = mesh(new THREE.SphereGeometry(s, 16, 12), new THREE.MeshBasicMaterial({ color: c })); g.add(m); g.add(glowSprite(c, s * 9, .9)); g.userData.m = m; return g; };
  // الصياد (ص ٤٠) — إحداثيات تقريبية مطابقة لرسم الكتاب
  const OR = [[-2.6, 3.6, 'b'], [-1.8, 3.6, 'b'], [-3.0, 2.7, 'w'], [-2.6, 2.6, 'w'], [-2.2, 1.1, 'w'], [-1.6, .2, 'r'], [.6, -.3, 'w'], [1.9, -.7, 'w'], [2.6, -.2, 'w'], [2.3, -1.6, 'w'], [1.3, -2.1, 'w'], [-.6, -1.9, 'w'], [-.1, -1.8, 'w'], [.3, -1.6, 'w'], [-1.2, -3.6, 'w'], [1.6, -4, 'b']];
  const OL = [[0, 2], [1, 3], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [5, 11], [11, 12], [12, 13], [13, 6], [11, 14], [13, 15]];
  const DP = [[-3.6, 1.2, 'w'], [-2.6, 1.5, 'w'], [-1.6, 1.1, 'w'], [-.8, .4, 'w'], [-.9, -.6, 'w'], [.4, -.7, 'w'], [.5, .3, 'w'], [1.6, 2.6, 'y'], [2.4, 2.0, 'w'], [2.9, 1.3, 'w'], [3.3, .6, 'w'], [3.0, -.1, 'w'], [3.9, .1, 'w'], [4.1, .8, 'w']];
  const DL = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 10]];
  const col = { w: '#f4f6ff', b: '#9cc8ff', r: '#ff7a3a', y: '#fff36a' };
  const groups = [OR, DP].map((S, si) => { const g = new THREE.Group(); root.add(g); const ss = S.map(([x, y, c], i) => { const st = mk(col[c], c === 'w' ? .07 : .11); st.position.set(x, y, (i % 3) * .15); g.add(st); return st; });
    const L = si ? DL : OL; const lg = new THREE.Group(); g.add(lg); L.forEach(([a, b]) => { const l = tube([ss[a].position.toArray(), ss[b].position.toArray()], .012, new THREE.MeshBasicMaterial({ color: 0xcfe6ff, transparent: true, opacity: .8 }), 2, 4); l.raycast = () => {}; lg.add(l); }); return { g, ss, lg }; });
  const tl = label('', .44, '#ffffff', [0, 4.6, 0], root, 'rgba(10,20,50,.85)');
  const pole = label('النجم الشماليّ (القطبيّ)', .24, '#fff36a', [1.6, 3.1, 0], groups[1].g, 'rgba(10,20,50,.8)');
  label('الدبّ الأصغر', .24, '#cfe6ff', [3.2, 2.2, 0], groups[1].g, 'rgba(10,20,50,.6)'); label('الدبّ الأكبر', .24, '#cfe6ff', [-1.6, 2.1, 0], groups[1].g, 'rgba(10,20,50,.6)');
  function apply() { groups.forEach((G, i) => { G.g.visible = i === set; G.lg.visible = lines; }); setTxt(tl, set ? 'الدبُّ الأكبرُ والدبُّ الأصغرُ والنجمُ الشماليّ (ص ٥١)' : 'تجمّعٌ نجميٌّ يُسمّى الصيّاد (ص ٤٠)', '#ffffff'); api.refreshParts && api.refreshParts(); }
  apply();
  const parts = [
    { id: 'red', name: 'نجمٌ أحمرُ لامع', info: 'النجومُ تختلفُ في ألوانِها وأحجامِها ولمعانِها. (إثراء: يُعرفُ هذا النجمُ بمنكبِ الجوزاء).', objs: [groups[0].ss[5].userData.m], at: anchor(groups[0].ss[5], [0, .35, 0]), hidden: () => set !== 0 },
    { id: 'blue', name: 'نجمٌ أزرقُ لامع', info: 'بعضُ النجومِ أزرقُ اللونِ وبعضُها أحمر؛ وكلُّها غازاتٌ ساخنةٌ متوهّجة. (إثراء: يُعرفُ هذا النجمُ برِجْلِ الجبّار).', objs: [groups[0].ss[15].userData.m], at: anchor(groups[0].ss[15], [0, .35, 0]), hidden: () => set !== 0 },
    { id: 'belt', name: 'نجومٌ متقاربة', info: 'بعضُ النجومِ تصنعُ معًا أشكالًا تُسمّى المجموعاتِ النجميّة، وتبدو متحرّكةً في السماءِ خلالَ الليل.', objs: [groups[0].ss[11].userData.m, groups[0].ss[12].userData.m, groups[0].ss[13].userData.m], at: anchor(groups[0].ss[12], [0, .4, 0]), hidden: () => set !== 0 },
    { id: 'north', name: 'النجم الشمالي (القطبي)', info: 'يظهرُ في السماءِ بالقربِ من القطبِ الشماليِّ للأرض، واعتمدَ عليه القدماءُ للاستدلالِ على اتّجاهِ الشمال.', objs: [groups[1].ss[7].userData.m], at: anchor(groups[1].ss[7], [0, .35, 0]), hidden: () => set !== 1 }
  ];
  return {
    root, parts,
    update(dt) { t += dt; groups.forEach(G => G.ss.forEach((s, i) => s.children[1].material.opacity = .65 + Math.sin(t * 3 + i * 1.7) * .25)); root.rotation.z = Math.sin(t * .08) * .05; },
    cam: { pos: [0, 0, 11.5], target: [0, 0, 0] }, inpage: { pos: [0, 0, 11], target: [0, 0, 0] },
    controls: [
      { type: 'seg', label: 'التجمّع النجميّ', options: ['الصيّاد', 'الدبّ الأكبر والأصغر'], value: 0, on: k => { set = k; apply(); } },
      { type: 'button', label: '✏️ إخفاء/إظهار خطوط التجمّع', toggle: true, on: on => { lines = !on; apply(); } }
    ],
    legend: [['#ff7a3a', 'نجم أحمر'], ['#9cc8ff', 'نجم أزرق'], ['#fff36a', 'النجم القطبي']],
    quiz: [{ q: 'المسِ النجمَ الأحمرَ اللامع.', a: 'red' }, { q: 'المسِ النجمَ الأزرقَ اللامع.', a: 'blue' }]
  };
}

/* ═════════ ٦) النظام الشمسي (ص ٤٦–٤٩) ═════════ */
const PL = [
  { id: 'mercury', n: 'عطارد', r: .16, d: 2.0, c: '#9a8a7a', p: 88, info: 'القطر: ٤٨٨٠ كم، البعد عن الشمس: ٥٧٫٩ مليون كم، طول السنة: ٨٨ يومًا أرضيًّا. درجةُ حرارةِ سطحِه المواجهِ للشمسِ نحوُ ٤٢٠°س، وسطحُه مليءٌ بالفوّهات (ص ٤٤).' },
  { id: 'venus', n: 'الزهرة', r: .26, d: 2.7, c: '#e8c27a', p: 225, info: 'القطر: ١٢١٠٠ كم، طول السنة: ٢٢٥ يومًا أرضيًّا. له غلافٌ جوّيٌّ كثيفٌ من ثاني أكسيد الكربون، ودرجةُ حرارةِ سطحِه تصلُ إلى نحوِ ٥٠٠°س، وتوجدُ فيه براكين (ص ٤٤).' },
  { id: 'earth', n: 'الأرض', r: .28, d: 3.5, c: '#2f7fd0', p: 365, info: 'القطر: ١٢٧٥٠ كم، البعد عن الشمس: ١٤٩٫٦ مليون كم، طول السنة: ٣٦٥٫٢٤ يومًا. للأرضِ قمرٌ واحد، ومجالٌ مغناطيسيٌّ ونشاطٌ للصفائحِ الأرضيّة (ص ٤٥).' },
  { id: 'mars', n: 'المريخ', r: .2, d: 4.3, c: '#c4532a', p: 687, info: 'القطر: ٦٨٠٠ كم، طول السنة: ٦٨٧ يومًا أرضيًّا. للمرّيخِ قمران، وتظهرُ عليه الفصول، وله غلافٌ جوّيٌّ رقيقٌ من ثاني أكسيد الكربون (ص ٤٥).' },
  { id: 'jupiter', n: 'المشتري', r: .72, d: 5.9, c: '#d9a06a', p: 4380, info: 'القطر: ١٤٣٠٠٠ كم، طول السنة: نحوَ ١٢ سنةً أرضيّة. أكبرُ كواكبِ النظامِ الشمسي، غلافُه من الهيدروجين والهيليوم، ويتميّزُ بالبقعةِ الحمراءِ العظيمة: إعصارٌ ضخمٌ دامَ أكثرَ من ٣٠٠ عام (ص ٤٦).' },
  { id: 'saturn', n: 'زحل', r: .6, d: 7.7, c: '#e6c98a', p: 10585, info: 'القطر: ١٢٠٥٠٠ كم، طول السنة: ٢٩ سنةً أرضيّة. غلافُه الجوّيُّ من الهيدروجين والهيليوم وتكثرُ فيه العواصفُ الشديدة، ويتميّزُ بحلقاتِه الضخمة (ص ٤٦).' },
  { id: 'uranus', n: 'أورانوس', r: .42, d: 9.2, c: '#8fd3dc', p: 30660, info: 'القطر: ٥١٠٠٠ كم، طول السنة: نحوَ ٨٤ سنةً أرضيّة. غلافُه من الهيدروجين والهيليوم وقليلٍ من الميثان؛ ممّا يعطيه لونَه الأزرقَ المخضرّ (ص ٤٧).' },
  { id: 'neptune', n: 'نبتون', r: .4, d: 10.5, c: '#3f63d8', p: 60225, info: 'القطر: ٤٩٥٠٠ كم، طول السنة: نحوَ ١٦٥ سنةً أرضيّة. غلافُه من الهيدروجين والهيليوم والميثان، ولونُه يشبهُ لونَ أورانوس، وعليه أسرعُ الرياحِ بينَ كواكبِ النظامِ الشمسي (ص ٤٧).' }
];
export function solarModel(api, variant = 0) {
  const root = new THREE.Group(); let play = true, days = 0, show = variant ? 2 : 0;
  root.add(stars(700, 34));
  const sun = makeSun(1.25); root.add(sun);
  const T = { jupiter: planetTex('#d9a06a', [[.1, .18, '#b8743a'], [.3, .4, '#f1d2a6'], [.45, .55, '#a8643a'], [.62, .7, '#f0d8b0'], [.78, .86, '#b07040']], 1), saturn: planetTex('#e6c98a', [[.2, .3, '#c9a464'], [.45, .55, '#f3e0b0'], [.7, .8, '#c09a60']]), uranus: planetTex('#8fd3dc', [[.4, .6, '#a6e2e8', .5]]), neptune: planetTex('#3f63d8', [[.35, .45, '#2a48b0'], [.6, .66, '#6f8ef0', .5]]), venus: planetTex('#e8c27a', [[.2, .5, '#f0d9a0', .5], [.6, .8, '#d6a85a', .5]]), mars: planetTex('#c4532a', [[.0, .08, '#f0e8e0', .8], [.92, 1, '#f0e8e0', .8], [.4, .55, '#9a3a1a', .5]]), mercury: planetTex('#9a8a7a', [[.3, .5, '#857565', .5]]) };
  const P = PL.map((p, i) => {
    const g = new THREE.Group(); root.add(g); const orb = ring(p.d, '#7fb8ff', .45, .012); root.add(orb);
    const m = mesh(new THREE.SphereGeometry(p.r, 40, 28), new THREE.MeshStandardMaterial(p.id === 'earth' ? { map: earthTex(0), roughness: .7 } : { map: T[p.id], roughness: .85 })); g.add(m);
    if (p.id === 'saturn' || p.id === 'uranus') { const rg = new THREE.Mesh(new THREE.RingGeometry(p.r * 1.35, p.r * (p.id === 'saturn' ? 2.3 : 1.7), 64), new THREE.MeshStandardMaterial({ color: p.id === 'saturn' ? '#d8c08a' : '#bfe6ec', side: THREE.DoubleSide, transparent: true, opacity: p.id === 'saturn' ? .85 : .45 })); rg.rotation.x = Math.PI / 2 - (p.id === 'uranus' ? 1.3 : .45); g.add(rg); }
    const l = label(p.n, .26, '#ffffff', [0, p.r + .32, 0], g, 'rgba(10,20,50,.7)');
    const a0 = Math.PI * (.95 + i * .015); g.userData = { a0, orb, l, m }; return g;
  });
  const tl = label('', .44, '#ffffff', [0, 3.6, 0], root, 'rgba(10,20,50,.85)');
  function apply() { P.forEach((g, i) => { const vis = show === 0 || (show === 1 ? i < 4 : i >= 4); g.visible = vis; g.userData.orb.visible = vis; }); setTxt(tl, ['الشمسُ والكواكبُ الثمانية', 'الكواكبُ الداخليّة: عطارد والزهرة والأرض والمريخ', 'الكواكبُ الخارجيّة: المشتري وزحل وأورانوس ونبتون'][show] + ' — مرَّ ' + AR(Math.round(days)) + ' يومًا', '#ffffff'); api.refreshParts && api.refreshParts(); }
  function place() { P.forEach((g, i) => { const p = PL[i], a = g.userData.a0 + days / p.p * TAU; g.position.set(Math.cos(a) * p.d, 0, -Math.sin(a) * p.d); g.userData.m.rotation.y += .02; }); }
  place(); apply();
  const parts = [{ id: 'sun', name: 'الشمس', info: 'تقعُ في مركزِ النظامِ الشمسيّ، وهي أكبرُ وألمعُ جزءٍ فيه، وتدورُ حولَها الكواكبُ الثمانية.', objs: [sun.userData.ball], at: anchor(sun, [0, 1.6, 0]) },
    ...PL.map((p, i) => ({ id: p.id, name: p.n, info: p.info, objs: [P[i].userData.m], at: anchor(P[i], [0, p.r + .1, 0]), hidden: () => !P[i].visible }))];
  return {
    root, parts,
    update(dt) { if (play) { const d0 = Math.floor(days / 30); days += dt * 12; place(); if (Math.floor(days / 30) !== d0) setTxt(tl, ['الشمسُ والكواكبُ الثمانية', 'الكواكبُ الداخليّة: عطارد والزهرة والأرض والمريخ', 'الكواكبُ الخارجيّة: المشتري وزحل وأورانوس ونبتون'][show] + ' — مرَّ ' + AR(Math.round(days)) + ' يومًا', '#ffffff'); } sun.userData.ball.rotation.y += dt * .05; },
    pageBox: variant ? [-11.2, -1.2, -2.4, -4.8, 1.2, 2.4] : [-4.7, -1, -4.7, 4.7, 1, 4.7], fit: variant ? .62 : .66,
    cam: { pos: [0, 9, 15], target: [0, 0, 0] }, inpage: variant ? { pos: [-2, 5, 16], target: [-4.5, 0, 0] } : { pos: [0, 7.5, 13.5], target: [-1, 0, 0] },
    controls: [
      { type: 'seg', label: 'أظهر', options: ['كل الكواكب', 'الداخلية', 'الخارجية'], value: show, on: k => { show = k; apply(); } },
      { type: 'button', label: '⏯️ تشغيل/إيقاف الدوران', toggle: true, on: on => { play = !on; } },
      { type: 'button', label: '↺ ابدأ من جديد', on: () => { days = 0; place(); apply(); } }
    ],
    legend: [['#7fb8ff', 'المدارات'], ['#ff9a20', 'الشمس']],
    quiz: [{ q: 'المسْ أكبرَ الكواكب.', a: 'jupiter' }, { q: 'المسْ أقربَ كوكبٍ إلى الشمس.', a: 'mercury' }, { q: 'المسِ الكوكبَ الذي له حلقاتٌ من الثلجِ والصخور.', a: 'saturn' }, { q: 'المسْ كوكبَنا.', a: 'earth' }]
  };
}

/* ═════════ ٧) خواص المواد الصلبة (ص ٦٢–٦٣) ═════════ */
function rockGeo(r = 1, seed = 3, amp = .25) { const g = new THREE.IcosahedronGeometry(r, 3), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = 1 + fbm3(v.x * 1.6 + seed, v.y * 1.6, v.z * 1.6) * amp; v.multiplyScalar(f); v.y *= .62; p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }
function yarnBall(r = .7) {
  const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(r * .96, 32, 24), mat('#d84a3a')));
  const cols = ['#f0a020', '#d83a3a', '#3a7ad8', '#2a9a5a', '#a04ad0', '#f0d040'];
  for (let k = 0; k < 26; k++) { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(k * 1.7, k * 2.3, k * .9)); const pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU; pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0).applyQuaternion(q)); } g.add(tube(pts, .035, mat(cols[k % cols.length], { roughness: .95, sheen: 1 }), 60, 6)); }
  const tail = tube([[r * .7, -r * .5, r * .4], [r * 1.2, -r * .9, .5], [r * 1.6, -r * .95, .9]], .035, mat('#f0a020', { roughness: .95 }), 20, 6); g.add(tail); return g;
}
export function solidsModel(api) {
  const root = new THREE.Group(); let set = 0;
  root.add(table(8, 3.6, -.9, '#e6f3df', '#cfe5c5'));
  const A = new THREE.Group(), B = new THREE.Group(); root.add(A, B);
  const rock = mesh(rockGeo(.95), mat('#8f8f8a', { map: noiseTexture('#9a9a94', '#6a6a66', 4000, 256, 256, 3), roughness: 1, clearcoat: 0 }), [2.6, -.2, 0]); A.add(rock);
  const yarn = yarnBall(.72); yarn.position.set(0, -.05, 0); A.add(yarn);
  const glassB = mesh(new THREE.SphereGeometry(.8, 48, 32), new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: .95, thickness: .6, roughness: .02, ior: 1.5, transparent: true, opacity: .55, clearcoat: 1 }), [-2.6, .05, 0]); A.add(glassB);
  const spiky = new THREE.Group(); spiky.position.set(2.6, -.05, 0); B.add(spiky); spiky.add(mesh(new THREE.SphereGeometry(.62, 32, 24), mat('#2a62d8', { roughness: .45 }))); const sp = new THREE.IcosahedronGeometry(1, 2), pp = sp.attributes.position, vv = new THREE.Vector3(), seen = new Set(); for (let i = 0; i < pp.count; i++) { vv.fromBufferAttribute(pp, i); const k = vv.toArray().map(x => x.toFixed(2)).join(); if (seen.has(k)) continue; seen.add(k); const c = mesh(new THREE.ConeGeometry(.07, .22, 8), mat('#2a62d8', { roughness: .45 })); c.position.copy(vv.clone().multiplyScalar(.7)); c.quaternion.setFromUnitVectors(V(0, 1, 0), vv.clone().normalize()); spiky.add(c); }
  const sponge = mesh(organGeo(.8, v => { v.multiplyScalar(1 + fbm3(v.x * 3, v.y * 3, v.z * 3) * .3); v.y *= .8; }, 48, 36), mat('#f0d070', { map: noiseTexture('#f3d67a', '#b89030', 6000, 256, 256, 3), roughness: 1, clearcoat: 0 }), [0, -.1, 0]); B.add(sponge);
  const clay = mesh(organGeo(.7, v => { v.multiplyScalar(1 + fbm3(v.x * 1.5, v.y * 1.5, v.z * 1.5) * .08); }, 40, 30), mat('#d8202a', { roughness: .7, clearcoat: .1 }), [-2.6, -.1, 0]); B.add(clay);
  const L1 = [['صخر', 'قاس • منقّط • خشن', 2.6], ['خيوط ملوّنة', 'ناعمة • ملوّنة • طويلة ورفيعة', 0], ['زجاج', 'شفّاف • ناعم أملس • قابل للكسر', -2.6]], L2 = [['لعبة', 'زرقاء • ليّنة • مطّاطيّة', 2.6], ['إسفنج بحريّ', 'أصفر • ليّن • فيه فجوات', 0], ['صلصال', 'ليّن • قابل للتشكيل • متماسك', -2.6]];
  const labs = [L1, L2].map((L, i) => L.map(([n, p, x]) => { const a = label(n, .34, '#c0302a', [x, 1.35, 0], i ? B : A); const b = label(p, .2, '#2a3a2a', [x, -1.35, .9], i ? B : A); return [a, b]; }));
  const tl = label('', .44, '#1a4a2a', [0, 2.2, 0], root);
  let squash = 0;
  function apply() { A.visible = set === 0; B.visible = set === 1; setTxt(tl, set ? 'ليست كلُّ الموادِّ الصلبةِ قاسية (ص ٦٣)' : 'بعضُ خواصِّ الموادِّ الصلبة (ص ٦٢)', '#1a4a2a'); api.refreshParts && api.refreshParts(); }
  apply();
  const parts = [
    { id: 'rock', name: 'صخر', info: 'مادّةٌ صلبةٌ قاسيةٌ مُنقّطةٌ خشنةُ الملمس، تغوصُ في الماء.', objs: [rock], at: anchor(rock, [0, .9, 0]), hidden: () => set !== 0 },
    { id: 'yarn', name: 'خيوط ملوّنة', info: 'مادّةٌ صلبةٌ ناعمةٌ ملوّنةٌ طويلةٌ ورفيعة، يمكنُ ثنيُها.', objs: [yarn], at: anchor(yarn, [0, .9, 0]), hidden: () => set !== 0 },
    { id: 'glass', name: 'زجاج', info: 'مادّةٌ صلبةٌ شفّافةٌ ناعمةٌ ملساءُ قابلةٌ للكسر؛ تتكسّرُ عندَ محاولةِ ثنيِها.', objs: [glassB], at: anchor(glassB, [0, .95, 0]), hidden: () => set !== 0 },
    { id: 'toy', name: 'لعبة', info: 'زرقاءُ ليّنةٌ مطّاطيّة؛ مادّةٌ صلبةٌ ليست قاسية.', objs: [spiky], at: anchor(spiky, [0, .9, 0]), hidden: () => set !== 1 },
    { id: 'sponge', name: 'إسفنج بحري', info: 'أصفرُ ليّنٌ فيه فجوات.', objs: [sponge], at: anchor(sponge, [0, .9, 0]), hidden: () => set !== 1 },
    { id: 'clay', name: 'صلصال', info: 'ليّنٌ قابلٌ للتشكيلِ متماسك؛ يمكنُ تغييرُ شكلِه بالضغط.', objs: [clay], at: anchor(clay, [0, .9, 0]), hidden: () => set !== 1 }
  ];
  return {
    root, parts,
    update(dt) { squash = Math.max(0, squash - dt * .8); const s = 1 - squash * .35; spiky.scale.set(1 + squash * .2, s, 1 + squash * .2); sponge.scale.set(1 + squash * .15, 1 - squash * .3, 1 + squash * .15); clay.scale.set(1 + squash * .3, 1 - squash * .45, 1 + squash * .3); A.rotation.y = Math.sin(performance.now() / 3000) * .08; },
    cam: { pos: [0, 2.2, 8.5], target: [0, 0, 0] }, inpage: { pos: [0, 1.4, 8.6], target: [0, .1, 0] },
    controls: [
      { type: 'seg', label: 'المجموعة', options: ['صخر • خيوط • زجاج', 'لعبة • إسفنج • صلصال'], value: 0, on: k => { set = k; apply(); } },
      { type: 'button', label: '✋ اضغطِ الموادَّ الليّنة', on: () => { set = 1; apply(); api.setControl(0, 1); squash = 1; } }
    ],
    legend: [['#8f8f8a', 'قاسٍ'], ['#f0d070', 'ليّن']],
    quiz: [{ q: 'المسِ المادّةَ الشفّافةَ القابلةَ للكسر.', a: 'glass' }, { q: 'المسِ المادّةَ القاسيةَ الخشنة.', a: 'rock' }]
  };
}

/* ═════════ ٨) الميزان ذو الكفتين وميزان البالونين (ص ٦٤، ٧٣) ═════════ */
function pan(color) { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(.95, .7, .55, 4, 1, true), mat(color, { side: THREE.DoubleSide, roughness: .35, clearcoat: .6 })); p.rotation.y = Math.PI / 4; g.add(p); const b = mesh(new THREE.BoxGeometry(.98, .06, .98), mat(color, { roughness: .35 })); b.position.y = -.27; g.add(b); g.userData.p = p; return g; }
function pencil(c = '#2a9a3a') { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(.06, .06, 1.5, 6), mat(c))); const tip = mesh(new THREE.ConeGeometry(.06, .2, 6), mat('#f0d0a0'), [0, .85, 0]); g.add(tip); g.add(mesh(new THREE.ConeGeometry(.02, .07, 6), mat('#333'), [0, .97, 0])); return g; }
function balloon(color) { const g = new THREE.Group(); const b = mesh(organGeo(.5, v => { if (v.y < 0) { v.x *= 1 + v.y * .35; v.z *= 1 + v.y * .35; } v.y *= 1.22; }, 40, 30), mat(color, { roughness: .25, clearcoat: 1, transparent: true, opacity: .96 })); g.add(b); const knot = mesh(new THREE.ConeGeometry(.07, .12, 10), mat(color), [0, -.66, 0]); g.add(knot); g.userData.b = b; return g; }
export function balanceModel(api, variant = 0) {
  const root = new THREE.Group(); let tilt = 0, target = 0, L = 1, Rr = 2, air = 0;
  const tl = label('', .44, '#1a2a4a', [0, 3.2, 0], root);
  if (!variant) {
    const base = mesh(new THREE.BoxGeometry(1.4, .3, 1.2), mat('#f2c81a', { roughness: .35, clearcoat: .7 }), [0, -1.25, 0]); root.add(base);
    const post = mesh(new THREE.BoxGeometry(.5, 1.3, .5), mat('#f2c81a', { roughness: .35, clearcoat: .7 }), [0, -.5, 0]); root.add(post);
    const beam = new THREE.Group(); beam.position.y = .25; root.add(beam);
    beam.add(mesh(new THREE.BoxGeometry(5.2, .35, .7), mat('#f2c81a', { roughness: .35, clearcoat: .7 })));
    const knob = mesh(new THREE.BoxGeometry(.4, .4, .4), mat('#2aa84a', { roughness: .3, clearcoat: 1 }), [0, .25, .38]); beam.add(knob);
    const ind = mesh(new THREE.ConeGeometry(.22, .4, 3), mat('#e02020'), [0, .5, 0], [Math.PI, 0, 0]); root.add(ind); ind.position.y = .9;
    const pl = pan('#2a52c8'), pr = pan('#e0302a'); pl.position.set(-2.1, .55, 0); pr.position.set(2.1, .55, 0); beam.add(pl, pr);
    const itemsL = new THREE.Group(), itemsR = new THREE.Group(); pl.add(itemsL); pr.add(itemsR);
    const chalk = mesh(new THREE.CylinderGeometry(.18, .18, 1.2, 20), mat('#e8f0f8', { roughness: .95 }), [0, .45, 0], [0, 0, .35]);
    function fill(g, n, kind) { g.clear(); if (kind === 'chalk') { g.add(chalk.clone()); return; } for (let i = 0; i < n; i++) { const p = pencil(['#2a9a3a', '#f0c020', '#e0302a', '#3a7ad8'][i % 4]); p.position.set(-.3 + i * .2, .55, -.15 + i * .1); p.rotation.z = -.25 + i * .12; g.add(p); } }
    const W = { chalk: 2 }; let kl = 'chalk', nr = 2;
    function apply() { fill(itemsL, 0, 'chalk'); fill(itemsR, nr, 'pen'); L = W[kl]; Rr = nr; target = clamp((L - Rr) * .09, -.26, .26); setTxt(tl, Rr === L ? '⚖️ الكفّتانِ متوازنتان: الكتلتانِ متساويتان' : Rr > L ? '⬇️ الكفّةُ الحمراءُ أثقل: كتلةُ الأقلامِ أكبر' : '⬇️ الكفّةُ الزرقاءُ أثقل: كتلةُ الطباشيرِ أكبر', '#1a2a4a'); }
    apply();
    const parts = [
      { id: 'beam', name: 'الميزان ذو الكفّتين', info: 'أداةٌ نقيسُ بها كتلةَ الجسم ونقارنُ بينَ كتلتين؛ الكفّةُ التي تنخفضُ فيها الكتلةُ الأكبر.', objs: [beam.children[0], base, post], at: anchor(root, [0, -1.6, .8]) },
      { id: 'left', name: 'الكفّة الزرقاء (الطباشير)', info: 'نضعُ فيها الجسمَ الذي نريدُ قياسَ كتلتِه.', objs: [pl.userData.p], at: anchor(pl, [0, .9, 0]) },
      { id: 'right', name: 'الكفّة الحمراء (الأقلام)', info: 'عندَ إضافةِ قلمٍ آخرَ إلى هذه الكفّةِ تنخفضُ لأنّ الكتلةَ فيها زادت.', objs: [pr.userData.p], at: anchor(pr, [0, .9, 0]) }
    ];
    return {
      root, parts,
      update(dt) { tilt += (target - tilt) * Math.min(1, dt * 3); beam.rotation.z = tilt; [pl, pr].forEach(p => p.rotation.z = -tilt); },
      cam: { pos: [0, 1.8, 8], target: [0, .2, 0] }, inpage: { pos: [0, 1.6, 8.5], target: [0, .1, 0] },
      controls: [{ type: 'slider', label: 'عددُ الأقلامِ في الكفّةِ الحمراء', min: 0, max: 4, step: 1, value: 2, fmt: v => v, on: v => { nr = v; apply(); } }],
      legend: [['#2a52c8', 'كفة يسرى'], ['#e0302a', 'كفة يمنى']],
      quiz: [{ q: 'المسِ الأداةَ التي نقيسُ بها الكتلة.', a: 'beam' }]
    };
  }
  // ميزان البالونين
  const string = tube([[0, 3, 0], [0, 1.4, 0]], .012, mat('#888')); root.add(string);
  const stick = new THREE.Group(); stick.position.y = 1.4; root.add(stick); stick.add(mesh(new THREE.CylinderGeometry(.05, .05, 5.4, 12), mat('#e8d2a8', { roughness: .8 }), [0, 0, 0], [0, 0, Math.PI / 2]));
  const bl = balloon('#e0302a'), br = balloon('#2a6ad8'); bl.position.set(-2.5, -.75, 0); br.position.set(2.5, -.85, 0); stick.add(bl, br);
  const s1 = tube([[-2.5, 0, 0], [-2.5, -.15, 0]], .01, mat('#666')); const s2 = tube([[2.5, 0, 0], [2.5, -.2, 0]], .01, mat('#666')); stick.add(s1, s2);
  let airR = 1; // أحمر غير منفوخ في البداية
  function apply() { const fl = .35 + air * .65; bl.scale.setScalar(fl); bl.position.y = -.4 - fl * .5; target = clamp((1 - air) * -.18, -.2, .2) + 0; const eq = air > .95; setTxt(tl, eq ? '⚖️ البالونانِ منفوخان: العصا متوازنة' : 'البالونُ المنفوخُ أثقل: كتلتُه أكبرُ من كتلةِ غيرِ المنفوخ', '#1a2a4a'); }
  air = 0; apply();
  const parts = [
    { id: 'full', name: 'بالونٌ منفوخ', info: 'كتلةُ البالونِ المنفوخِ أكبرُ من كتلةِ البالونِ غيرِ المنفوخ؛ لأنّ للغازِ (الهواءِ) كتلة.', objs: [br.userData.b], at: anchor(br, [0, .8, 0]) },
    { id: 'empty', name: 'بالونٌ غيرُ منفوخ', info: 'كتلتُه أقلّ؛ فإذا نفخناه بالهواءِ زادت كتلتُه.', objs: [bl.userData.b], at: anchor(bl, [0, .8, 0]) },
    { id: 'stick', name: 'العصا', info: 'تعملُ العصا عملَ الميزان: تميلُ نحوَ الجسمِ الأثقل.', objs: [stick.children[0]], at: anchor(stick, [0, .3, 0]) }
  ];
  return {
    root, parts,
    update(dt) { target = air > .95 ? 0 : -(1 - air) * .16; tilt += (target - tilt) * Math.min(1, dt * 2.5); stick.rotation.z = tilt; bl.rotation.z = br.rotation.z = -tilt; },
    cam: { pos: [0, 1.4, 8.2], target: [0, .8, 0] }, inpage: { pos: [0, 1.2, 8.4], target: [0, .9, 0] },
    controls: [{ type: 'slider', label: 'الهواءُ في البالونِ الأحمر', min: 0, max: 10, step: 1, value: 0, fmt: v => v * 10 + '٪', on: v => { air = v / 10; apply(); } }],
    legend: [['#2a6ad8', 'منفوخ'], ['#e0302a', 'غير منفوخ']],
    quiz: [{ q: 'المسِ البالونَ الأكبرَ كتلة.', a: 'full' }]
  };
}

/* ═════════ ٩) السائل يأخذ شكل الوعاء (ص ٦٩–٧١) ═════════ */
function profileVolume(prof, h) { // prof: [[r,y]...] مقطع داخلي، الحجم حتى الارتفاع h
  let V0 = 0; for (let i = 0; i < prof.length - 1; i++) { const [r0, y0] = prof[i], [r1, y1] = prof[i + 1]; if (y0 >= h) break; const yt = Math.min(y1, h), rt = r0 + (r1 - r0) * ((yt - y0) / ((y1 - y0) || 1)); V0 += Math.PI * (yt - y0) * (r0 * r0 + r0 * rt + rt * rt) / 3; } return V0;
}
function levelFor(prof, vol) { let lo = 0, hi = prof[prof.length - 1][1]; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (profileVolume(prof, m) < vol) lo = m; else hi = m; } return (lo + hi) / 2; }
function profUpTo(prof, h) { const out = []; for (let i = 0; i < prof.length; i++) { const [r, y] = prof[i]; if (y <= h) out.push([r, y]); else { const [r0, y0] = prof[i - 1]; out.push([r0 + (r - r0) * ((h - y0) / (y - y0)), h]); break; } } return out; }
export function liquidModel(api) {
  const root = new THREE.Group(); let cur = 0, lvl = 0, target = 0, pour = 0;
  root.add(table(9, 3.4, -1.25, '#f4f4f4', '#e2e2e2'));
  const C = [
    { n: 'مخبارٌ مدرّج', prof: [[.0, 0], [.32, 0], [.32, 3.0]], x: -3, base: true },
    { n: 'كأسُ قياس', prof: [[0, 0], [.75, 0], [.95, 1.9]], x: 0, handle: true },
    { n: 'وعاءٌ عريض', prof: [[0, 0], [.9, 0], [1.45, .8]], x: 3 }
  ];
  const VOL = 0.8; // وحدات = ٢٠٠ ملّيلتر
  const liqMat = new THREE.MeshPhysicalMaterial({ color: '#5a3ad0', roughness: .15, transmission: .2, transparent: true, opacity: .88, clearcoat: 1 });
  const objs = C.map((c, i) => {
    const g = new THREE.Group(); g.position.set(c.x, -1.1, 0); root.add(g);
    const pts = c.prof.map(([r, y]) => new THREE.Vector2(r + .04, y)); const cup = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), glass('#e8f4ff', .28, { side: THREE.DoubleSide })); g.add(cup);
    if (c.base) g.add(mesh(new THREE.CylinderGeometry(.7, .75, .12, 32), glass('#e8f4ff', .4)));
    if (c.handle) { const hd = tube([[-.85, 1.6, 0], [-1.3, 1.4, 0], [-1.3, .6, 0], [-.85, .4, 0]], .07, glass('#e8f4ff', .45)); g.add(hd); }
    const top = c.prof[c.prof.length - 1][1]; if (c.base) for (let k = 1; k < 6; k++) { const y = levelFor(c.prof, VOL * k / 3.2); if (y > top) break; const rr = c.prof.length > 2 ? c.prof[1][0] + (c.prof[2][0] - c.prof[1][0]) * (y / c.prof[2][1]) : .32; const tick = mesh(new THREE.BoxGeometry(.16, .015, .015), new THREE.MeshBasicMaterial({ color: 0xd02020 }), [0, y, rr + .06]); g.add(tick); }
    const liq = new THREE.Mesh(new THREE.BufferGeometry(), liqMat); g.add(liq);
    label(c.n, .26, '#1a2a4a', [0, -.55, 1.2], g); g.userData = { cup, liq, c }; return g;
  });
  const tl = label('', .44, '#1a2a4a', [0, 2.6, 0], root);
  function shape(i, frac) { const g = objs[i], c = g.userData.c; g.userData.liq.visible = frac > 0; if (!frac) return 0; const h = levelFor(c.prof, VOL * frac); const pr = profUpTo(c.prof, h); g.userData.liq.geometry.dispose(); g.userData.liq.geometry = new THREE.LatheGeometry(pr.map(([r, y]) => new THREE.Vector2(Math.max(r - .005, .001), y)).concat([new THREE.Vector2(0.001, h)]), 40); return h; }
  function apply() { objs.forEach((g, i) => shape(i, i === cur ? 1 : 0)); setTxt(tl, 'الحجمُ نفسُه (٢٠٠ ملّيلتر) في ' + C[cur].n + ' — والشكلُ تغيّر', '#1a2a4a'); }
  apply();
  const parts = [
    { id: 'liquid', name: 'السائل', info: 'يأخذُ السائلُ شكلَ الوعاءِ الذي يوضعُ فيه، ويبقى حجمُه ثابتًا (٢٠٠ ملّيلتر).', objs: objs.map(g => g.userData.liq), at: anchor(root, [0, 1.6, .5]) },
    { id: 'cyl', name: 'مخبارٌ مدرّج', info: 'أداةٌ نقيسُ بها حجمَ السائلِ بوحدةِ الملّيلتر.', objs: [objs[0].userData.cup], at: anchor(objs[0], [0, 3.2, 0]) },
    { id: 'cup', name: 'كأسُ قياس', info: 'كأسٌ مدرّجةٌ نقيسُ بها حجمَ السائل.', objs: [objs[1].userData.cup], at: anchor(objs[1], [0, 2.2, 0]) },
    { id: 'bowl', name: 'وعاءٌ عريض', info: 'إذا سكبنا فيه السائلَ نفسَه يبدو مستواه منخفضًا لأنّه عريض، لكنّ الحجمَ لم يتغيّر.', objs: [objs[2].userData.cup], at: anchor(objs[2], [0, 1.1, 0]) }
  ];
  return {
    root, parts, update() {},
    cam: { pos: [0, 2.6, 9], target: [0, .3, 0] }, inpage: { pos: [0, 2.2, 9.6], target: [0, .3, 0] },
    controls: [{ type: 'seg', label: 'اسكبِ السائلَ في', options: C.map(c => c.n), value: 0, on: k => { cur = k; apply(); } }],
    legend: [['#5a3ad0', 'السائل']],
    quiz: [{ q: 'المسِ المادّةَ التي تأخذُ شكلَ الوعاء.', a: 'liquid' }, { q: 'المسِ المخبارَ المدرّج.', a: 'cyl' }]
  };
}

/* ═════════ ١٠) التغير الفيزيائي والكيميائي (ص ٨٤، ٨٦) ═════════ */
export function changesModel(api, variant = 0) {
  const root = new THREE.Group(); let k = 0, t = 0;
  const tl = label('', .44, '#1a2a4a', [0, 2.8, 0], root);
  if (!variant) {
    const base = mesh(new THREE.BoxGeometry(1.2, .3, 1), mat('#f2c81a', { clearcoat: .7 }), [0, -1.3, 0]); root.add(base); root.add(mesh(new THREE.BoxGeometry(.45, 1.1, .45), mat('#f2c81a', { clearcoat: .7 }), [0, -.65, 0]));
    const beam = mesh(new THREE.BoxGeometry(5, .3, .6), mat('#f2c81a', { clearcoat: .7 }), [0, 0, 0]); root.add(beam);
    const pl = pan('#e0302a'), pr = pan('#2a52c8'); pl.position.set(-2, .3, 0); pr.position.set(2, .3, 0); root.add(pl, pr);
    const paperMat = mat('#9cc8ee', { side: THREE.DoubleSide, roughness: .8 });
    const flat = mesh(new THREE.PlaneGeometry(1.1, 1.5, 1, 1), paperMat, [-2, 1.05, 0], [0, 0, 0]); root.add(flat);
    // ورقة مطوية (شكل فانوس/صندوق مطوي)
    const fold = new THREE.Group(); fold.position.set(2, .55, 0); root.add(fold);
    for (let i = 0; i < 4; i++) { const tri = new THREE.Mesh(new THREE.ConeGeometry(.55, .9, 4, 1, true), paperMat); tri.position.y = .45; tri.rotation.y = Math.PI / 4; tri.scale.set(1, 1, .7); fold.add(tri); break; }
    const pieces = new THREE.Group(); pieces.position.set(2, .55, 0); root.add(pieces); for (let i = 0; i < 6; i++) { const p = mesh(new THREE.PlaneGeometry(.42, .5), paperMat, [-.3 + (i % 3) * .3, .02 + i * .02, -.2 + Math.floor(i / 3) * .35], [-Math.PI / 2 + (i % 2) * .2, 0, i * .7]); pieces.add(p); }
    const S = ['الورقتانِ متماثلتانِ ومسطّحتان', 'طويتُ الورقةَ الزرقاء: تغيّرَ شكلُها فقط', 'قصصتُ الورقةَ الزرقاءَ قطعًا صغيرة'];
    const flat2 = mesh(new THREE.PlaneGeometry(1.1, 1.5), paperMat, [2, 1.05, 0]); root.add(flat2);
    function apply() { flat2.visible = k === 0; fold.visible = k === 1; pieces.visible = k === 2; setTxt(tl, S[k] + ' — والكتلةُ بقيت كما هي ⚖️', '#1a2a4a'); }
    apply();
    const parts = [
      { id: 'paper', name: 'الورقةُ بعدَ تغييرِ شكلِها', info: 'طيُّ الورقِ أو ثنيُه أو قصُّه تغيّراتٌ فيزيائيّة؛ يتغيّرُ الشكلُ ويبقى ورقًا له الخواصُّ نفسُها.', objs: [flat2, ...fold.children, ...pieces.children], at: anchor(root, [2, 2.1, 0]) },
      { id: 'balance', name: 'الميزانُ متوازن', info: 'عندما أغيّرُ شكلَ المادّةِ فقط فإنّ كتلتَها تبقى كما هي؛ لذلك تبقى الكفّتانِ متوازنتين.', objs: [beam, base], at: anchor(root, [0, -1.6, .6]) },
      { id: 'flat', name: 'ورقةٌ مسطّحة', info: 'ورقةٌ مماثلةٌ لم نغيّرْها؛ نقارنُ بها.', objs: [flat], at: anchor(flat, [0, .9, 0]) }
    ];
    return {
      root, parts, update(dt) { t += dt; fold.rotation.y = t * .4; },
      cam: { pos: [0, 1.8, 8], target: [0, .3, 0] }, inpage: { pos: [0, 1.6, 8.4], target: [0, .3, 0] },
      controls: [{ type: 'seg', label: 'غيّرِ الورقةَ الزرقاء', options: ['بلا تغيير', 'اطوِها', 'قُصَّها'], value: 0, on: v => { k = v; apply(); } }],
      legend: [['#9cc8ee', 'الورق']],
      quiz: [{ q: 'المسِ الدليلَ على أنّ الكتلةَ لم تتغيّر.', a: 'balance' }]
    };
  }
  // التغير الكيميائي: عود الثقاب والمسمار
  let tt = 0, play = false; tl.position.y = 1.5;
  root.add(table(7, 3, -1, '#f6f2ea', '#e6dccb'));
  const stick = mesh(new THREE.CylinderGeometry(.08, .08, 3, 10), mat('#e8c890', { roughness: .9 }), [-1.6, -.62, 0], [0, 0, Math.PI / 2 - .12]); root.add(stick);
  const head = mesh(new THREE.SphereGeometry(.17, 20, 14), mat('#e02a2a', { roughness: .6 }), [-.1, -.45, 0]); head.scale.set(1.3, 1, 1); root.add(head);
  const flame = new THREE.Group(); flame.position.set(-.05, -.1, 0); root.add(flame); const fl = mesh(new THREE.ConeGeometry(.2, .7, 20), new THREE.MeshBasicMaterial({ color: 0xffa020, transparent: true, opacity: .85 })); fl.position.y = .3; flame.add(fl); flame.add(glowSprite('#ff9a20', 1.6, .9));
  const nail = new THREE.Group(); nail.position.set(1.5, -.78, .4); nail.rotation.set(0, -.35, 0); root.add(nail);
  const nm = mat('#9aa3aa', { metalness: .85, roughness: .3 }); nail.add(mesh(new THREE.CylinderGeometry(.1, .1, 2.6, 16), nm, [0, 0, 0], [0, 0, Math.PI / 2])); nail.add(mesh(new THREE.CylinderGeometry(.2, .2, .07, 20), nm, [-1.32, 0, 0], [0, 0, Math.PI / 2])); nail.add(mesh(new THREE.ConeGeometry(.1, .35, 16), nm, [1.47, 0, 0], [0, 0, -Math.PI / 2]));
  label('عودُ ثقاب', .26, '#1a2a4a', [-1.4, .8, 0], root); label('مسمارٌ حديديّ', .26, '#1a2a4a', [1.5, .2, 0], root);
  const fresh = new THREE.Color('#9aa3aa'), rust = new THREE.Color('#8a3a12'), wood = new THREE.Color('#e8c890'), char = new THREE.Color('#1c1612');
  function set(x) { tt = clamp(x); const burn = clamp(tt * 1.4); stick.material.color.copy(wood).lerp(char, burn); head.material.color.set(burn > .2 ? '#2a2420' : '#e02a2a'); flame.visible = tt > .02 && tt < .75; fl.scale.setScalar(1 - tt * .8); nm.color.copy(fresh).lerp(rust, clamp(tt)); nm.metalness = .85 - tt * .7; nm.roughness = .3 + tt * .6; setTxt(tl, tt < .05 ? 'قبل: عودُ ثقابٍ جديدٌ ومسمارٌ لامع' : tt < .75 ? '🔥 اللهبُ يحرقُ العود — والمسمارُ يبدأُ يصدأُ ببطء' : 'بعد: عودٌ محترقٌ ومسمارٌ صدئ — موادُّ جديدةٌ لا تعود', '#1a2a4a'); }
  set(0);
  const parts = [
    { id: 'match', name: 'عودُ الثقاب', info: 'سبّبَ اللهبُ احتراقَ عودِ الثقابِ وتغيّرَ خصائصِه؛ وهذا تغيّرٌ كيميائيٌّ لا نستطيعُ إعادتَه.', objs: [stick, head], at: anchor(head, [0, .4, 0]) },
    { id: 'flame', name: 'اللهب', info: 'رؤيةُ اللهبِ والإحساسُ بالحرارةِ يدلّانِ على حدوثِ تغيّرٍ كيميائيّ.', objs: [fl], at: anchor(flame, [0, .8, 0]), hidden: () => !flame.visible },
    { id: 'nail', name: 'المسمارُ الحديديّ', info: 'قد يسبّبُ الهواءُ والماءُ صدأَ الحديد، وهو تغيّرٌ كيميائيٌّ يحدثُ ببطء.', objs: nail.children, at: anchor(nail, [0, .4, 0]) }
  ];
  return {
    root, parts,
    update(dt) { if (play) { set(tt + dt * .08); api.setControl(0, Math.round(tt * 10)); if (tt >= 1) play = false; } fl.scale.x = fl.scale.z = (1 - tt * .8) * (1 + Math.sin(performance.now() / 70) * .08); },
    cam: { pos: [0, 2, 7.5], target: [0, -.3, 0] }, inpage: { pos: [0, 1.8, 7.6], target: [0, -.2, 0] },
    controls: [
      { type: 'slider', label: 'مرورُ الوقت', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'قبل' : v === 10 ? 'بعد' : '…', on: v => { play = false; set(v / 10); } },
      { type: 'button', label: '▶ شاهدِ التغيّر', on: () => { set(0); play = true; } }
    ],
    legend: [['#8a3a12', 'صدأ'], ['#1c1612', 'احتراق']],
    quiz: [{ q: 'المسِ الجسمَ الذي يتغيّرُ ببطءٍ بسببِ الهواءِ والماء.', a: 'nail' }]
  };
}

/* ═════════ ١١) تغير حالة المادة (ص ٩٣–٩٤) ═════════ */
export function statesModel(api, variant = 0) {
  const root = new THREE.Group(); let heat = 0, tt = 0;
  const tl = label('', .44, '#1a2a4a', [0, 2.9, 0], root);
  const steam = new THREE.Group(); root.add(steam);
  const puffT = canvasTex(64, 64, g => { const r = g.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const sm = new THREE.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: .5, depthWrite: false });
  const puffs = []; for (let i = 0; i < 26; i++) { const p = new THREE.Sprite(sm); p.userData = { o: Math.random(), x: (Math.random() - .5) * 1.4, z: (Math.random() - .5) * 1 }; steam.add(p); puffs.push(p); }
  if (!variant) {
    // موقد وقِدر زجاجي
    const stove = mesh(new THREE.CylinderGeometry(1.7, 1.8, .35, 40), mat('#2a2a2e', { metalness: .6, roughness: .4 }), [0, -1.6, 0]); root.add(stove);
    const fl = new THREE.Group(); fl.position.y = -1.38; root.add(fl); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; const c = mesh(new THREE.ConeGeometry(.08, .35, 8), new THREE.MeshBasicMaterial({ color: 0x3a7aff, transparent: true, opacity: .85 })); c.position.set(Math.cos(a) * .7, .1, Math.sin(a) * .7); fl.add(c); }
    const pot = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [1.5, 0], [1.6, .15], [1.65, 1.3], [1.75, 1.35]].map(([r, y]) => new THREE.Vector2(r, y)), 48), glass('#e8f4ff', .3, { side: THREE.DoubleSide })); pot.position.y = -1.3; root.add(pot);
    const water = mesh(new THREE.CylinderGeometry(1.55, 1.5, 1, 40), new THREE.MeshPhysicalMaterial({ color: '#bfe2ff', transparent: true, opacity: .55, roughness: .05, transmission: .3 }), [0, -1, 0]); root.add(water);
    const ice = new THREE.Group(); root.add(ice); for (let i = 0; i < 9; i++) { const c = mesh(new THREE.BoxGeometry(.55, .5, .55), new THREE.MeshPhysicalMaterial({ color: '#e8f6ff', transparent: true, opacity: .75, roughness: .15, clearcoat: 1, transmission: .4 })); c.position.set(-.75 + (i % 3) * .75, -.95 + Math.floor(i / 3) * .05, -.6 + Math.floor(i / 3) * .6); c.rotation.y = i; ice.add(c); }
    const bub = new THREE.Group(); root.add(bub); const bubs = []; for (let i = 0; i < 30; i++) { const b = mesh(new THREE.SphereGeometry(.05 + Math.random() * .05, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7 })); b.userData = { o: Math.random(), x: (Math.random() - .5) * 2.4, z: (Math.random() - .5) * 2 }; bub.add(b); bubs.push(b); b.raycast = () => {}; }
    // مقياس حرارة
    const th = new THREE.Group(); th.position.set(2.6, -.3, 0); root.add(th); th.add(mesh(new THREE.CylinderGeometry(.12, .12, 2.6, 16), glass('#ffffff', .5))); th.add(mesh(new THREE.SphereGeometry(.2, 16, 12), mat('#e02020'), [0, -1.35, 0])); const col = mesh(new THREE.CylinderGeometry(.06, .06, 2.4, 10), mat('#e02020', { emissive: '#a00000', emissiveIntensity: .3 })); th.add(col);
    function set(x) {
      heat = clamp(x); const melt = clamp(heat / .45), boil = clamp((heat - .6) / .4);
      ice.children.forEach((c, i) => { const s = Math.max(.001, 1 - melt * (1 + (i % 3) * .1)); c.scale.setScalar(s); c.visible = s > .02; });
      const wl = .1 + melt * .7 - boil * .45; water.scale.y = wl; water.position.y = -1.27 + wl * .5; water.visible = melt > .02;
      bub.visible = heat > .55; steam.visible = heat > .62; const tc = heat < .45 ? -5 + heat * 11 : heat < .6 ? 0 + (heat - .45) * 400 : 60 + (heat - .6) * 100; col.scale.y = clamp((tc + 10) / 120, .05, 1); col.position.y = -1.25 + 1.2 * col.scale.y;
      setTxt(tl, heat < .08 ? '🧊 ثلج (صلب)' : heat < .45 ? '🔥 إضافةُ حرارة: الثلجُ ينصهرُ إلى ماء' : heat < .6 ? '💧 ماء (سائل)' : heat < .85 ? '♨️ الماءُ يغلي: الفقاقيعُ تتصاعد' : '☁️ تبخّر: بخارُ ماءٍ (غاز) لا نراه — نرى ما يتكثّفُ منه', '#1a2a4a');
    }
    set(0);
    const parts = [
      { id: 'ice', name: 'ثلج (صلب)', info: 'مادّةٌ صلبة؛ عندما نضيفُ إليها حرارةً تنصهرُ فتتحوّلُ إلى ماءٍ سائل.', objs: ice.children, at: anchor(root, [-.6, -.2, .8]), hidden: () => heat > .45 },
      { id: 'water', name: 'ماء (سائل)', info: 'ينصهرُ الثلجُ فيصبحُ ماءً، وإذا سخّنّاه إلى درجةِ حرارةٍ معيّنةٍ فإنّه يغلي.', objs: [water], at: anchor(water, [0, .6, 1.3]), hidden: () => !water.visible },
      { id: 'steam', name: 'بخار الماء (غاز)', info: 'عندما يتحوّلُ السائلُ إلى غازٍ نقولُ إنّه تبخّر؛ وبخارُ الماءِ غازٌ لا نستطيعُ رؤيتَه.', objs: puffs, at: anchor(root, [0, 1.6, 0]), hidden: () => !steam.visible },
      { id: 'heat', name: 'مصدر الحرارة', info: 'إضافةُ الحرارةِ تغيّرُ حالةَ المادّة: الصلبُ ينصهر، والسائلُ يتبخّر.', objs: [stove, ...fl.children], at: anchor(stove, [1.6, .3, .8]) }
    ];
    return {
      root, parts,
      update(dt) { tt += dt; fl.visible = heat > 0.01; fl.children.forEach((c, i) => c.scale.y = .7 + Math.sin(tt * 12 + i) * .25 + heat * .5); bubs.forEach(b => { const u = (b.userData.o + tt * .6) % 1; b.position.set(b.userData.x, -1.25 + u * (water.scale.y), b.userData.z); });
        puffs.forEach(p => { const u = (p.userData.o + tt * .18) % 1; p.position.set(p.userData.x * (1 + u), -.1 + u * 2.6, p.userData.z); p.scale.setScalar(.5 + u * 1.1); }); sm.opacity = .35 * clamp((heat - .62) / .2); },
      cam: { pos: [0, 2.4, 8], target: [0, -.4, 0] }, inpage: { pos: [0, 2.2, 9.5], target: [0, -.2, 0] },
      controls: [
        { type: 'slider', label: 'الحرارةُ المضافة', min: 0, max: 20, step: 1, value: 0, fmt: v => v * 5 + '٪', on: v => set(v / 20) },
        { type: 'seg', label: 'الحالة', options: ['ثلج', 'ماء', 'بخار'], value: 0, on: k => { const v = [0, .52, .95][k]; set(v); api.setControl(0, Math.round(v * 20)); } }
      ],
      legend: [['#e8f6ff', 'صلب'], ['#bfe2ff', 'سائل'], ['#ffffff', 'غاز']],
      quiz: [{ q: 'المسِ المادّةَ في حالتِها الصلبة.', a: 'ice' }, { q: 'المسْ ما يسبّبُ تغيّرَ حالةِ المادّة.', a: 'heat' }]
    };
  }
  // التكثّف على الكأس الباردة
  root.add(table(6, 3, -1.6, '#d8e6f2', '#b8cadc'));
  const cup = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.85, 0], [1.05, 2.6], [1.08, 2.62]].map(([r, y]) => new THREE.Vector2(r, y)), 48), glass('#eaf6ff', .25, { side: THREE.DoubleSide })); cup.position.y = -1.48; root.add(cup);
  const wtr = mesh(new THREE.CylinderGeometry(.98, .86, 2.0, 40), new THREE.MeshPhysicalMaterial({ color: '#d6efff', transparent: true, opacity: .5, roughness: .05 }), [0, -.48, 0]); root.add(wtr);
  const iceC = new THREE.Group(); root.add(iceC); for (let i = 0; i < 4; i++) { const c = mesh(new THREE.BoxGeometry(.45, .4, .45), new THREE.MeshPhysicalMaterial({ color: '#f2faff', transparent: true, opacity: .8, clearcoat: 1 })); c.position.set(-.3 + (i % 2) * .55, .3 + Math.floor(i / 2) * .15, -.2 + (i % 2) * .3); c.rotation.set(i, i * 2, 0); iceC.add(c); }
  const drops = new THREE.Group(); root.add(drops); const dm = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0, clearcoat: 1, transparent: true, opacity: .75 }); const D = [];
  for (let i = 0; i < 160; i++) { const y = Math.random() * 2.4, a = Math.random() * TAU, r = .86 + (.2 * y / 2.6) + .03; const d = mesh(new THREE.SphereGeometry(.035 + Math.random() * .03, 8, 6), dm, [Math.cos(a) * r, -1.45 + y, Math.sin(a) * r]); d.scale.z = .55; d.lookAt(0, d.position.y, 0); d.userData.th = Math.random(); drops.add(d); D.push(d); d.raycast = () => {}; }
  let cold = .8; const vap = puffs; sm.color.set('#cfe8ff');
  function set(x) { cold = clamp(x); D.forEach(d => d.visible = d.userData.th < cold); iceC.visible = cold > .3; setTxt(tl, cold < .2 ? 'كأسٌ غيرُ باردة: لا تتكوّنُ قطرات' : '❄️ كأسٌ باردة: بخارُ الماءِ في الهواءِ يتكثّفُ قطراتٍ على سطحِها', '#1a2a4a'); }
  set(.8);
  const parts = [
    { id: 'drops', name: 'قطرات الماء', info: 'يتكاثفُ بخارُ الماءِ الموجودُ في الهواءِ عندما يلامسُ الأجسامَ الباردة، فتتكوّنُ قطراتٌ صغيرةٌ على السطحِ الخارجيِّ للكأس.', objs: [cup], at: anchor(root, [1.2, .4, .6]) },
    { id: 'air', name: 'بخارُ الماءِ في الهواء', info: 'غازٌ لا نراه؛ عندما يبردُ يتحوّلُ إلى سائل (يتكثّف). الماءُ المتكثّفُ يأتي من هواءِ الغرفةِ وليس من داخلِ الكأس.', objs: vap, at: anchor(root, [-1.8, 1.4, 0]) },
    { id: 'ice', name: 'الثلج', info: 'يجعلُ الكأسَ باردة؛ فيفقدُ بخارُ الماءِ حرارتَه عندما يلامسُها.', objs: iceC.children, at: anchor(iceC, [0, .7, 0]), hidden: () => !iceC.visible }
  ];
  return {
    root, parts,
    update(dt) { tt += dt; vap.forEach((p, i) => { const u = (p.userData.o + tt * .12) % 1, a = p.userData.o * TAU + tt * .2, r = 3 - u * 1.9; p.position.set(Math.cos(a) * r, -1 + p.userData.x * 1.2 + .6, Math.sin(a) * r * .6); p.scale.setScalar(.7 * (1 - u * .5)); }); sm.opacity = .3 * cold + .08; },
    cam: { pos: [0, 1.5, 7.5], target: [0, -.1, 0] }, inpage: { pos: [0, 1.2, 6.4], target: [0, -.2, 0] },
    controls: [{ type: 'slider', label: 'برودةُ الكأس', min: 0, max: 10, step: 1, value: 8, fmt: v => v * 10 + '٪', on: v => set(v / 10) }],
    legend: [['#cfe8ff', 'بخار الماء'], ['#ffffff', 'قطرات']],
    quiz: [{ q: 'المسْ مصدرَ قطراتِ الماءِ المتكثّفة.', a: 'air' }]
  };
}

/* ═════════ ١٢) الدفع والسحب والاحتكاك (ص ١٠٨–١١٣) ═════════ */
export function forcesModel(api) {
  const root = new THREE.Group(); let kind = 0, F = 3, surf = 1, x = -3, vx = 0, mode = 'idle', tt = 0;
  const SURF = [['أملس (جليد)', '#dff3ff', .25], ['خشب', '#c89a62', .6], ['خشن (عشب)', '#5aa83a', 1.2]];
  const floor = mesh(new THREE.BoxGeometry(12, .3, 3), mat('#c89a62'), [0, -1.15, 0]); root.add(floor);
  const texs = SURF.map(([, c], i) => i === 2 ? noiseTexture('#6cbf48', '#3f8a2a', 4000) : i === 1 ? noiseTexture('#d0a26a', '#a8784a', 1500) : noiseTexture('#e8f8ff', '#c8e6f8', 800));
  // عربة
  const cart = new THREE.Group(); root.add(cart); const body = mesh(new THREE.BoxGeometry(1.8, .55, 1.1), mat('#f0c020', { clearcoat: .8 }), [0, -.45, 0]); cart.add(body);
  cart.add(mesh(new THREE.BoxGeometry(1.9, .1, 1.2), mat('#e04040'), [0, -.15, 0])); const wheels = []; for (const [wx, wz] of [[-.6, .58], [.6, .58], [-.6, -.58], [.6, -.58]]) { const w = mesh(new THREE.CylinderGeometry(.22, .22, .12, 20), mat('#222'), [wx, -.78, wz], [Math.PI / 2, 0, 0]); cart.add(w); wheels.push(w); }
  const handle = tube([[-.9, -.3, 0], [-1.6, .5, 0]], .04, mat('#333')); cart.add(handle); const box = mesh(new THREE.BoxGeometry(.7, .5, .6), mat('#8a5a2a'), [.2, .1, 0]); cart.add(box);
  const kid = emo('🧒', 1.2); root.add(kid);
  const fArrow = new THREE.Group(); root.add(fArrow); const frArrow = new THREE.Group(); root.add(frArrow);
  function arrow(g, len, color, dir) { g.clear(); if (len < .05) return; const a = arrowTube([[0, 0, 0], [len * dir, 0, 0]], .07, color, .35); a.traverse(o => o.raycast = () => {}); g.add(a); }
  const tl = label('', .44, '#1a2a4a', [0, 2.3, 0], root);
  // شدّ الحبل
  const tug = new THREE.Group(); root.add(tug); const rope = tube([[-4.2, -.3, 0], [4.2, -.3, 0]], .05, mat('#e8602a')); tug.add(rope); const flag = mesh(new THREE.ConeGeometry(.12, .4, 3), mat('#d02060'), [0, -.55, 0], [Math.PI, 0, 0]); tug.add(flag);
  const teamL = [], teamR = []; for (let i = 0; i < 3; i++) { const a = emo('🧒', .9); a.position.set(-1.8 - i * .9, -.3, 0); tug.add(a); teamL.push(a); const b = emo('👦', .9); b.position.set(1.8 + i * .9, -.3, 0); tug.add(b); teamR.push(b); }
  let FL = 3, FR = 3, tx = 0;
  function apply() {
    floor.material.map = texs[surf]; floor.material.color.set('#ffffff'); floor.material.needsUpdate = true;
    const isTug = kind === 2; tug.visible = isTug; cart.visible = kid.visible = fArrow.visible = frArrow.visible = !isTug;
    if (isTug) { setTxt(tl, FL === FR ? '🤝 قوّتا السحبِ متساويتانِ في اتّجاهينِ متعاكسين: الحبلُ لا يتحرّك' : (FR > FL ? 'الفريقُ الأيمنُ أقوى: يتحرّكُ الحبلُ نحوَه' : 'الفريقُ الأيسرُ أقوى: يتحرّكُ الحبلُ نحوَه'), '#1a2a4a'); return; }
    setTxt(tl, (kind ? 'سحب' : 'دفع') + ' بقوّة ' + AR(F) + ' على سطحٍ ' + SURF[surf][0] + ' — اضغطْ «نفّذ»', '#1a2a4a');
  }
  function placeKid() { kid.position.set(kind === 1 ? x + 2.3 : x - 1.6, -.3, .1); handle.visible = kind === 1; handle.rotation.y = kind === 1 ? Math.PI : 0; }
  function go() { if (kind === 2) return; x = -3; vx = 0; mode = 'push'; tt = 0; }
  apply(); placeKid();
  const parts = [
    { id: 'cart', name: 'العربة', info: 'الأجسامُ لا تتحرّكُ من تلقاءِ نفسِها؛ تتحرّكُ العربةُ عندما نؤثّرُ فيها بقوّةِ دفعٍ أو سحب.', objs: [body, box], at: anchor(cart, [0, .6, 0]), hidden: () => kind === 2 },
    { id: 'force', name: 'القوّة (دفع أو سحب)', info: 'القوّةُ مؤثّرٌ يغيّرُ الحالةَ الحركيّةَ للجسم؛ كلّما كانت أكبرَ تحرّكَ الجسمُ أبعد.', objs: [kid], at: anchor(kid, [0, .9, 0]), hidden: () => kind === 2 },
    { id: 'friction', name: 'الاحتكاك', info: 'قوّةٌ تنشأُ عندَ تلامسِ العجلاتِ بالأرض، تعملُ ضدَّ اتّجاهِ الحركةِ وتبطئُها حتّى تتوقّف، وتكونُ أكبرَ على السطوحِ الخشنة.', objs: [floor], at: anchor(floor, [3, .4, 1.2]) },
    { id: 'rope', name: 'الحبل', info: 'يسحبُ الفريقانِ الحبلَ كلٌّ في اتّجاهِه؛ إذا تساوت القوّتانِ لا يتحرّكُ الحبل.', objs: [rope], at: anchor(tug, [0, .2, 0]), hidden: () => kind !== 2 }
  ];
  return {
    root, parts,
    update(dt) {
      if (kind === 2) { tx += ((FR - FL) * .5 - tx) * Math.min(1, dt * 1.5); tx = clamp(tx, -1.8, 1.8); tug.position.x = tx; [...teamL, ...teamR].forEach((p, i) => p.position.y = -.3 + Math.abs(Math.sin(performance.now() / 200 + i)) * .05); return; }
      const mu = SURF[surf][2], dir = 1;
      if (mode === 'push') { tt += dt; vx += F * 1.6 * dt * dir; arrow(fArrow, F * .4, '#2a7ad8', dir); fArrow.position.set(kind === 1 ? x + 1.2 : x - 1.9, -.4, .8); if (tt > .45) { mode = 'coast'; fArrow.clear(); } }
      else if (mode === 'coast') { const s = Math.sign(vx); vx -= s * mu * 2.2 * dt; if (Math.sign(vx) !== s) { vx = 0; mode = 'idle'; frArrow.clear(); setTxt(tl, 'توقّفتِ العربةُ بسببِ الاحتكاك بعدَ ' + AR(Math.abs(x + 3).toFixed(1)) + ' متر', '#1a2a4a'); } else { arrow(frArrow, .8, '#e0302a', -s); frArrow.position.set(x, -.85, .8); } }
      x += vx * dt; const xm = kind === 1 ? 2.6 : 4.6; if (x >= xm) { x = xm; vx = 0; mode = 'idle'; frArrow.clear(); setTxt(tl, 'وصلتِ العربةُ إلى نهايةِ المسار؛ القوّةُ كبيرةٌ والاحتكاكُ قليل', '#1a2a4a'); }
      cart.position.x = x; wheels.forEach(w => w.rotation.y -= vx * dt / .22); placeKid();
    },
    pageBox: [-5.5, -1.4, -1.5, 5.5, 1.4, 1.5], fit: .62,
    cam: { pos: [0, 2.2, 10], target: [0, 0, 0] }, inpage: { pos: [0, 1.8, 11], target: [0, 0, 0] },
    controls: [
      { type: 'seg', label: 'نوعُ القوّة', options: ['دفع', 'سحب', 'شدّ الحبل'], value: 0, on: k => { kind = k; x = -3; vx = 0; mode = 'idle'; fArrow.clear(); frArrow.clear(); cart.position.x = x; placeKid(); apply(); } },
      { type: 'slider', label: 'مقدارُ القوّة', min: 1, max: 5, step: 1, value: 3, fmt: v => v, on: v => { F = v; FR = v; apply(); } },
      { type: 'seg', label: 'السطح', options: SURF.map(s => s[0]), value: 1, on: k => { surf = k; apply(); } },
      { type: 'button', label: '▶ نفّذ', on: () => go() }
    ],
    legend: [['#2a7ad8', 'القوة'], ['#e0302a', 'الاحتكاك']],
    quiz: [{ q: 'المسِ القوّةَ التي توقفُ العربةَ المتحرّكة.', a: 'friction' }, { q: 'المسِ الجسمَ الذي يتحرّكُ عندما نؤثّرُ فيه بقوّة.', a: 'cart' }]
  };
}

/* ═════════ ١٣) المغناطيس: القطبان والأرض (ص ١٢٢–١٢٣) ═════════ */
function barMagnet(len = 2.4) { const g = new THREE.Group(); const n = mesh(new THREE.BoxGeometry(len / 2, .5, .5), mat('#d8282a', { clearcoat: .8, roughness: .3 }), [len / 4, 0, 0]); const s = mesh(new THREE.BoxGeometry(len / 2, .5, .5), mat('#1f5ad0', { clearcoat: .8, roughness: .3 }), [-len / 4, 0, 0]); g.add(n, s); const ln = label('ش', .3, '#ffffff', [len * .38, 0, .3], g, 'rgba(0,0,0,0)'); const ls = label('ج', .3, '#ffffff', [-len * .38, 0, .3], g, 'rgba(0,0,0,0)'); g.userData = { n, s }; return g; }
export function magnetModel(api, variant = 0) {
  const root = new THREE.Group(); let tt = 0;
  if (!variant) {
    const tl = label('', .44, '#1a2a4a', [0, 2.3, 0], root);
    const m1 = barMagnet(); m1.position.set(-1.8, 0, 0); root.add(m1); // ش على اليمين
    const m2 = barMagnet(); root.add(m2); let flipped = false, x2 = 2.4, v2 = 0;
    // برادة الحديد حول المغناطيس الأول
    const fil = new THREE.Group(); root.add(fil); const fm = new THREE.MeshStandardMaterial({ color: '#3a3a3a', roughness: .6, metalness: .5 }); const fg = new THREE.BoxGeometry(.12, .015, .015);
    for (let i = 0; i < 700; i++) { const p = V((Math.random() - .5) * 5.6, (Math.random() - .5) * 3, (Math.random() - .5) * .3); const rel = p.clone().sub(m1.position); if (Math.abs(rel.x) < 1.35 && Math.abs(rel.y) < .38) continue; const pn = V(.9, 0, 0), ps = V(-.9, 0, 0); const r1 = rel.clone().sub(pn), r2 = rel.clone().sub(ps); const B = r1.clone().divideScalar(Math.pow(r1.length(), 3)).sub(r2.clone().divideScalar(Math.pow(r2.length(), 3))); const strength = B.length(); if (Math.random() > Math.min(1, strength * 2.2)) continue; const f = new THREE.Mesh(fg, fm); f.position.copy(p); f.rotation.z = Math.atan2(B.y, B.x); f.raycast = () => {}; fil.add(f); }
    function apply() { m2.rotation.y = flipped ? Math.PI : 0; const face = flipped ? 'الشماليّ (ش)' : 'الجنوبيّ (ج)'; setTxt(tl, flipped ? '⬅️➡️ قطبانِ متشابهانِ (ش مع ش): يتنافران' : '➡️⬅️ قطبانِ مختلفانِ (ش مع ج): يتجاذبان', '#1a2a4a'); }
    apply();
    const parts = [
      { id: 'n', name: 'القطب الشمالي (ش)', info: 'أحدُ طرفَي المغناطيس؛ قوّةُ الجذبِ عندَه أكبرُ ما يمكن.', objs: [m1.userData.n], at: anchor(m1, [.6, .45, 0]) },
      { id: 's', name: 'القطب الجنوبي (ج)', info: 'الطرفُ الآخرُ للمغناطيس؛ القطبُ الجنوبيُّ يجذبُ القطبَ الشماليَّ لمغناطيسٍ آخرَ ويتنافرُ مع الجنوبيّ.', objs: [m1.userData.s], at: anchor(m1, [-.6, .45, 0]) },
      { id: 'm2', name: 'مغناطيسٌ ثانٍ', info: 'اقلبْه: الأقطابُ المختلفةُ تتجاذب، والأقطابُ المتشابهةُ تتنافر.', objs: [m2.userData.n, m2.userData.s], at: anchor(m2, [0, .5, 0]) },
      { id: 'fil', name: 'برادة الحديد', info: 'يجذبُ المغناطيسُ برادةَ الحديد، وتتجمّعُ أكثرَ عندَ القطبينِ حيثُ تكونُ القوّةُ أكبر.', objs: fil.children.slice(0, 80), at: anchor(root, [-1.8, -1.2, 0]), hidden: () => !fil.visible }
    ];
    return {
      root, parts,
      update(dt) { tt += dt; const gap = x2 - .6; const f = (flipped ? 1 : -1) * 1.2 / (gap + .5) ** 2; v2 += f * dt * 4; v2 *= .9; x2 += v2 * dt; if (x2 < .62) { x2 = .62; v2 = 0; } if (x2 > 3.6) { x2 = 3.6; v2 = 0; } m2.position.set(x2, 0, 0); },
      cam: { pos: [0, 1.6, 9], target: [.4, 0, 0] }, inpage: { pos: [0, 0, 9.5], target: [.2, 0, 0] },
      controls: [
        { type: 'button', label: '🔄 اقلبِ المغناطيسَ الثاني', on: () => { flipped = !flipped; x2 = 2.2; v2 = 0; apply(); } },
        { type: 'button', label: '✨ إخفاء/إظهار برادة الحديد', toggle: true, on: on => { fil.visible = !on; } }
      ],
      legend: [['#d8282a', 'ش (شمالي)'], ['#1f5ad0', 'ج (جنوبي)']],
      quiz: [{ q: 'المسِ القطبَ الشماليَّ للمغناطيس.', a: 'n' }, { q: 'المسِ القطبَ الجنوبيّ.', a: 's' }]
    };
  }
  // الأرض مغناطيس ضخم والبوصلة
  root.add(stars(400, 24));
  const R = 1.2; const E = makeEarth(R, 0); root.add(E.earth);
  const field = new THREE.Group(); root.add(field);
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; for (const L of [2.2, 3.1]) { const pts = []; for (let i = 0; i <= 60; i++) { const th = .25 + i / 60 * (Math.PI - .5); const r = L * Math.sin(th) ** 2 * 1.4; pts.push(V(r * Math.sin(th) * Math.cos(a), r * Math.cos(th), r * Math.sin(th) * Math.sin(a))); } const l = tube(pts, .012, new THREE.MeshBasicMaterial({ color: 0xff3a3a, transparent: true, opacity: .75 }), 60, 4); l.raycast = () => {}; field.add(l); } }
  label('القطب الشمالي', .26, '#ffffff', [0, R + .5, 0], root, 'rgba(10,20,50,.8)'); label('القطب الجنوبي', .26, '#ffffff', [0, -R - .5, 0], root, 'rgba(10,20,50,.8)');
  const comp = new THREE.Group(); comp.position.set(3.6, -.2, 0); root.add(comp);
  comp.add(mesh(new THREE.CylinderGeometry(.9, .9, .2, 48), mat('#d9b44a', { metalness: .7, roughness: .3 }), [0, 0, 0], [Math.PI / 2, 0, 0]));
  const dial = mesh(new THREE.CircleGeometry(.8, 48), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (g) => { g.fillStyle = '#f4efe0'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#222'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; [['N', 128, 34], ['S', 128, 222], ['E', 222, 128], ['W', 34, 128]].forEach(([s, x, y]) => g.fillText(s, x, y)); for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; g.fillRect(128 + Math.cos(a) * 100 - 1, 128 + Math.sin(a) * 100 - 1, 3, 3); } }) }), [0, 0, .11]); comp.add(dial);
  const needle = new THREE.Group(); needle.position.z = .14; comp.add(needle); const nN = mesh(new THREE.ConeGeometry(.08, .7, 4), mat('#d8282a'), [0, .35, 0]); const nS = mesh(new THREE.ConeGeometry(.08, .7, 4), mat('#2a3a8a'), [0, -.35, 0], [0, 0, Math.PI]); needle.add(nN, nS);
  comp.add(mesh(new THREE.CircleGeometry(.82, 48), glass('#ffffff', .15), [0, 0, .2]));
  let ang = 1.6;
  const parts = [
    { id: 'earth', name: 'الأرض مغناطيسٌ ضخم', info: 'كوكبُنا (الأرض) مغناطيسٌ ضخمٌ مثلُ أيِّ مغناطيسٍ عاديٍّ له قطبٌ شماليٌّ وقطبٌ جنوبيّ.', objs: [E.ball], at: anchor(E.earth, [0, R + .2, 0]) },
    { id: 'field', name: 'المجال المغناطيسي', info: 'يوجدُ مجالٌ مغناطيسيٌّ يحيطُ بالأرضِ من القطبِ الشماليِّ إلى القطبِ الجنوبيّ.', objs: field.children, at: anchor(root, [-2.8, 1, 0]) },
    { id: 'needle', name: 'إبرة البوصلة', info: 'إبرةُ البوصلةِ مغناطيس، وتتّجهُ دائمًا إلى القطبِ الشماليِّ للأرض؛ فنحدّدُ بها الاتّجاهات.', objs: [nN, nS], at: anchor(comp, [0, 1.1, 0]) }
  ];
  return {
    root, parts,
    update(dt) { tt += dt; E.spin.rotation.y += dt * .15; ang += (0 - ang) * Math.min(1, dt * 1.2) + Math.sin(tt * 3) * .002; needle.rotation.z = ang; },
    cam: { pos: [0, 1, 9.5], target: [1, 0, 0] }, inpage: { pos: [-1.5, .6, 10], target: [0, 0, 0] },
    controls: [{ type: 'button', label: '🔄 حرّكِ البوصلة', on: () => { ang = (Math.random() - .5) * 5; } }],
    legend: [['#ff3a3a', 'المجال المغناطيسي'], ['#d8282a', 'طرف الإبرة الشمالي']],
    quiz: [{ q: 'المسِ الأداةَ التي نحدّدُ بها الاتّجاهات.', a: 'needle' }]
  };
}

/* ═════════ ١٤) انتقال الحرارة (ص ١٣٥) ═════════ */
export function heatModel(api) {
  const root = new THREE.Group(); let Th = 80, Tc = 10, touch = true, tt = 0;
  const hot = mesh(new THREE.CylinderGeometry(1, 1, 1.8, 40), mat('#e02020', { clearcoat: .6 }), [-1.6, 0, 0], [0, 0, Math.PI / 2]); const cold = mesh(new THREE.CylinderGeometry(1, 1, 1.8, 40), mat('#2a6ad8', { clearcoat: .6 }), [1.6, 0, 0], [0, 0, Math.PI / 2]); root.add(hot, cold);
  label('جسمٌ ساخن', .26, '#ffffff', [-1.6, 0, 1.05], root, 'rgba(0,0,0,0)'); label('جسمٌ بارد', .26, '#ffffff', [1.6, 0, 1.05], root, 'rgba(0,0,0,0)');
  const thermo = x => { const g = new THREE.Group(); g.position.set(x, 1.9, 0); g.add(mesh(new THREE.CylinderGeometry(.1, .1, 1.6, 12), glass('#ffffff', .5))); g.add(mesh(new THREE.SphereGeometry(.17, 14, 10), mat('#d01010'), [0, -.85, 0])); const c = mesh(new THREE.CylinderGeometry(.05, .05, 1.6, 10), mat('#d01010', { emissive: '#900', emissiveIntensity: .3 })); g.add(c); root.add(g); g.userData.c = c; return g; };
  const tH = thermo(-1.6), tC = thermo(1.6); tH.position.y = tC.position.y = 1.85;
  const lH = label('', .24, '#a01010', [-1.6, 3, 0], root), lC = label('', .24, '#1a3a8a', [1.6, 3, 0], root);
  const dots = new THREE.Group(); root.add(dots); const dm = new THREE.MeshBasicMaterial({ color: 0xffa020 }); const ds = []; for (let i = 0; i < 24; i++) { const d = mesh(new THREE.SphereGeometry(.07, 8, 6), dm); d.userData.o = Math.random(); d.userData.y = (Math.random() - .5) * 1.4; d.userData.z = (Math.random() - .5) * 1.4; dots.add(d); ds.push(d); d.raycast = () => {}; }
  const arr = arrowTube([[-.6, -1.4, 0], [.6, -1.4, 0]], .08, '#ffb020', .3); root.add(arr); label('انتقال الحرارة', .24, '#7a4a00', [0, -1.85, 0], root);
  const tl = label('', .44, '#1a2a4a', [0, 3.7, 0], root);
  function show() { const f = v => clamp((v + 10) / 100, .05, 1); tH.userData.c.scale.y = f(Th); tH.userData.c.position.y = -.8 + .8 * f(Th); tC.userData.c.scale.y = f(Tc); tC.userData.c.position.y = -.8 + .8 * f(Tc); setTxt(lH, AR(Math.round(Th)) + '°س', '#a01010'); setTxt(lC, AR(Math.round(Tc)) + '°س', '#1a3a8a');
    const c1 = new THREE.Color('#2a6ad8').lerp(new THREE.Color('#e02020'), clamp((Th - 10) / 70)), c2 = new THREE.Color('#2a6ad8').lerp(new THREE.Color('#e02020'), clamp((Tc - 10) / 70)); hot.material.color.copy(c1); cold.material.color.copy(c2);
    setTxt(tl, !touch ? 'الجسمانِ منفصلان: لا تنتقلُ الحرارةُ بينهما' : Math.abs(Th - Tc) < 1.5 ? 'تساوت درجتا الحرارة فتوقّفَ انتقالُ الحرارة' : 'تنتقلُ الحرارةُ من الجسمِ الساخنِ إلى الجسمِ البارد', '#1a2a4a'); }
  show();
  const parts = [
    { id: 'hot', name: 'الجسم الساخن', info: 'تنتقلُ الحرارةُ منه إلى الجسمِ الباردِ عندَ تلامسِهما، فتنخفضُ درجةُ حرارتِه.', objs: [hot], at: anchor(hot, [0, 0, 0]) },
    { id: 'cold', name: 'الجسم البارد', info: 'يكتسبُ الحرارةَ من الجسمِ الساخنِ فترتفعُ درجةُ حرارتِه.', objs: [cold], at: anchor(cold, [0, 0, 0]) },
    { id: 'thermo', name: 'مقياس الحرارة', info: 'أداةٌ نقيسُ بها درجةَ الحرارة؛ السائلُ فيها يتحرّكُ مع الحرارةِ إلى أعلى وإلى أسفل.', objs: [...tH.children, ...tC.children], at: anchor(tH, [0, 1, 0]) }
  ];
  return {
    root, parts,
    update(dt) { tt += dt; const gap = touch ? 0 : .9; hot.position.x += (-1.6 - gap - hot.position.x) * Math.min(1, dt * 3); cold.position.x += (1.6 + gap - cold.position.x) * Math.min(1, dt * 3);
      if (touch && Th - Tc > .5) { const q = (Th - Tc) * .12 * dt; Th -= q; Tc += q; show(); }
      dots.visible = arr.visible = touch && Th - Tc > 1; ds.forEach(d => { const u = (d.userData.o + tt * .35) % 1; d.position.set(-2.3 + u * 4.6, d.userData.y, d.userData.z); }); },
    cam: { pos: [0, 1.6, 8.5], target: [0, .8, 0] }, inpage: { pos: [0, 1.3, 9.2], target: [0, .7, 0] },
    controls: [
      { type: 'button', label: '↺ ابدأ من جديد', on: () => { Th = 80; Tc = 10; show(); } },
      { type: 'button', label: '↔️ افصلِ الجسمين / ألصقْهما', toggle: true, on: on => { touch = !on; show(); } }
    ],
    legend: [['#e02020', 'ساخن'], ['#2a6ad8', 'بارد'], ['#ffa020', 'الحرارة']],
    quiz: [{ q: 'المسِ الجسمَ الذي تنتقلُ منه الحرارة.', a: 'hot' }, { q: 'المسِ الأداةَ التي نقيسُ بها درجةَ الحرارة.', a: 'thermo' }]
  };
}

/* ═════════ ١٥) الدائرة الكهربائية (ص ١٤٢) ═════════ */
export function circuitModel(api) {
  const root = new THREE.Group(); let closed = false, tt = 0;
  root.add(table(8, 4, -1.3, '#f6f6f6', '#e6e6e6'));
  // بطارية (صندوق أحمر كما في الكتاب)
  const bat = new THREE.Group(); bat.position.set(0, -.75, .6); root.add(bat);
  bat.add(mesh(new THREE.BoxGeometry(2, .9, 1.1), mat('#d8202a', { clearcoat: .6 })));
  const cell = mesh(new THREE.CylinderGeometry(.42, .42, 1.6, 32), mat('#2a4ab8', { metalness: .3, roughness: .35, clearcoat: .8 }), [0, .25, 0], [0, 0, Math.PI / 2]); bat.add(cell);
  bat.add(mesh(new THREE.CylinderGeometry(.43, .43, .2, 32), mat('#c03a90'), [-.55, .25, 0], [0, 0, Math.PI / 2]));
  const tP = mesh(new THREE.BoxGeometry(.12, .5, .4), mat('#d0d0d0', { metalness: .8, roughness: .25 }), [.95, .55, 0]), tN = mesh(new THREE.BoxGeometry(.12, .5, .4), mat('#d0d0d0', { metalness: .8, roughness: .25 }), [-.95, .55, 0]); bat.add(tP, tN);
  // مصباح على قاعدة
  const lamp = new THREE.Group(); lamp.position.set(0, -.9, -1.3); root.add(lamp);
  lamp.add(mesh(new THREE.CylinderGeometry(1.1, 1.15, .25, 40), mat('#2a5ac8', { clearcoat: .7 })));
  lamp.add(mesh(new THREE.BoxGeometry(1.4, .08, .5), mat('#e8e8e8', { metalness: .8, roughness: .3 }), [0, .17, 0]));
  const sock = mesh(new THREE.CylinderGeometry(.22, .22, .35, 20), mat('#c8a040', { metalness: .8, roughness: .3 }), [0, .38, 0]); lamp.add(sock);
  const bulbM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .45, roughness: .05, clearcoat: 1, emissive: '#000000' });
  const bulb = mesh(new THREE.SphereGeometry(.42, 32, 24), bulbM, [0, .95, 0]); lamp.add(bulb);
  const fil = mesh(new THREE.TorusGeometry(.12, .015, 6, 20, Math.PI), new THREE.MeshBasicMaterial({ color: 0x777777 }), [0, .95, 0]); lamp.add(fil);
  const light = new THREE.PointLight(0xffe28a, 0, 8, 1.5); light.position.set(0, .95, 0); lamp.add(light); const halo = glowSprite('#ffe070', 3, .9); halo.position.y = .95; lamp.add(halo);
  // الأسلاك
  const wm = mat('#c8c8c8', { metalness: .6, roughness: .35 });
  const w1 = tube([[.95, .1, .6], [1.6, .3, .2], [1.9, .2, -.8], [.6, -.5, -1.3]], .05, wm, 40, 8); root.add(w1);
  const w2a = tube([[-.95, .1, .6], [-1.6, .3, .2], [-1.95, .2, -.6]], .05, wm, 30, 8); root.add(w2a);
  const w2b = new THREE.Group(); root.add(w2b); const w2bm = tube([[0, 0, 0], [.6, .15, -.4], [1.35, -.45, -.7]], .05, wm, 30, 8); w2b.add(w2bm); w2b.position.set(-1.95, .2, -.6);
  const e1 = mesh(new THREE.SphereGeometry(.08, 10, 8), mat('#d8a040', { metalness: .7 }), [-1.95, .2, -.6]); root.add(e1);
  const flow = new THREE.Group(); root.add(flow); const fm = new THREE.MeshBasicMaterial({ color: 0x40c0ff }); const pathC = new THREE.CatmullRomCurve3([[.95, .1, .6], [1.6, .3, .2], [1.9, .2, -.8], [.6, -.5, -1.3], [0, -.3, -1.3], [-.6, -.5, -1.3], [-1.35, -.25, -1.3], [-1.95, .2, -.6], [-1.6, .3, .2], [-.95, .1, .6]].map(p => V(...p)));
  const dots = []; for (let i = 0; i < 18; i++) { const d = mesh(new THREE.SphereGeometry(.06, 8, 6), fm); d.userData.o = i / 18; flow.add(d); dots.push(d); d.raycast = () => {}; }
  const tl = label('', .44, '#1a2a4a', [0, 2.3, 0], root);
  function apply() { w2b.rotation.y = closed ? 0 : .9; w2b.rotation.z = closed ? 0 : .25; bulbM.emissive.set(closed ? '#ffd860' : '#000000'); bulbM.emissiveIntensity = closed ? 1.6 : 0; bulbM.opacity = closed ? .85 : .45; light.intensity = closed ? 6 : 0; halo.visible = closed; flow.visible = closed; fil.material.color.set(closed ? '#fff2a0' : '#777777');
    setTxt(tl, closed ? '💡 دائرةٌ مغلقة: الأسلاكُ كلُّها موصولةٌ فيضيءُ المصباح' : '⭕ دائرةٌ مفتوحة: السلكُ مفصولٌ فلا تتحرّكُ الكهرباءُ ولا يضيء', '#1a2a4a'); }
  apply();
  const parts = [
    { id: 'battery', name: 'البطّاريّة', info: 'البطّاريّاتُ تنتجُ نوعًا من الكهرباءِ يمكنُه أن يشغّلَ المصباحَ والألعاب.', objs: [cell, ...bat.children], at: anchor(bat, [0, .9, 0]) },
    { id: 'bulb', name: 'المصباح الكهربائي', info: 'يضيءُ المصباحُ فقط عندما توصلُ جميعُ الأسلاكِ في دائرةٍ مغلقة.', objs: [bulb], at: anchor(lamp, [0, 1.6, 0]) },
    { id: 'wire', name: 'السلك', info: 'تسري فيه الكهرباءُ المتحرّكة؛ إذا انفصلَ السلكُ صارتِ الدائرةُ مفتوحةً وتوقّفتِ الكهرباء.', objs: [w1, w2a, w2bm], at: anchor(root, [-2.2, .6, -.6]) },
    { id: 'circuit', name: 'الدائرة الكهربائية', info: 'المسارُ الذي تسري فيه الكهرباء؛ يجبُ أن تكونَ موصلةً تمامًا (مغلقة) حتّى تتحرّكَ فيها الكهرباء.', objs: dots, at: anchor(root, [2.2, .6, -.4]), hidden: () => !closed }
  ];
  return {
    root, parts,
    update(dt) { tt += dt; if (closed) dots.forEach(d => { d.position.copy(pathC.getPointAt((d.userData.o + tt * .15) % 1)); }); halo.material.opacity = .75 + Math.sin(tt * 9) * .05; },
    cam: { pos: [0, 3.2, 7], target: [0, -.4, -.3] }, inpage: { pos: [0, 2.8, 7.4], target: [0, -.4, -.3] },
    controls: [{ type: 'button', label: '🔌 صِلِ السلكَ / افصلْه', toggle: true, on: on => { closed = on; apply(); } }],
    legend: [['#40c0ff', 'سريان الكهرباء'], ['#ffd860', 'مصباح مضيء']],
    quiz: [{ q: 'المسِ الجزءَ الذي ينتجُ الكهرباء.', a: 'battery' }, { q: 'المسِ الجزءَ الذي تسري فيه الكهرباء.', a: 'wire' }]
  };
}
