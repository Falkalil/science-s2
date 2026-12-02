// مجسّمات جديدة – العلوم الصف السادس – الجزء الثاني: الكسوف والخسوف، مقياس الرقم الهيدروجيني بكاشف الكرنب الأحمر
import { THREE, mat, glass, mesh, anchor, noiseTexture } from './kit.js';
import { txt, setTxt } from './txt.js';
import { earthTex } from './m2.js';
const TAU = Math.PI * 2;
const AR = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function glow(color, s, op = .85) {
  const t = canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, color); r.addColorStop(.35, color + 'aa'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.set(s, s, 1); sp.raycast = () => {}; return sp;
}
function starField(n = 500, R = 26) {
  const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = Math.random() * 2 - 1, a = Math.random() * TAU; p[i * 3] = R * Math.sqrt(1 - u * u) * Math.cos(a); p[i * 3 + 1] = R * u; p[i * 3 + 2] = R * Math.sqrt(1 - u * u) * Math.sin(a); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: .08, transparent: true, opacity: .85, depthWrite: false })); pts.raycast = () => {}; return pts;
}
const lbl = (root, s, pos, size = .3, color = '#ffffff', bg = 'rgba(10,20,50,.85)') => { const l = txt(s, size, color, bg); l.position.set(...pos); root.add(l); return l; };

/* ═════════ الكسوف والخسوف (ص ٢٨–٢٩) ═════════ */
export function eclipseModel(api) {
  const root = new THREE.Group(); let mode = 0, t = 0;
  root.add(starField());
  const sunTex = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#ff9a20'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,${150 + Math.random() * 100 | 0},0,${Math.random() * .5})`; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, Math.random() * 4 + 1, 0, TAU); g.fill(); } });
  const sunG = new THREE.Group(); sunG.position.set(-4.8, 0, 0); root.add(sunG);
  const sun = mesh(new THREE.SphereGeometry(1.2, 48, 32), new THREE.MeshStandardMaterial({ map: sunTex, emissive: '#ff9a20', emissiveIntensity: 1.1 })); sunG.add(sun); sunG.add(glow('#ffd060', 4.8));
  const L = new THREE.DirectionalLight(0xfff2d8, 3.2); L.position.set(-4.8, 0, 0); root.add(L); root.add(new THREE.AmbientLight(0x404060, .35));
  const earthG = new THREE.Group(); earthG.position.set(1.2, 0, 0); root.add(earthG);
  const earth = mesh(new THREE.SphereGeometry(1, 64, 40), new THREE.MeshStandardMaterial({ map: earthTex(0), roughness: .75 })); earth.rotation.z = .41; earthG.add(earth);
  const moonTex = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#b9b9b4'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(90,90,92,.45)'; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 3 + Math.random() * 10, 0, TAU); g.fill(); } });
  const moonG = new THREE.Group(); root.add(moonG);
  const moonMat = new THREE.MeshStandardMaterial({ map: moonTex, roughness: 1, emissive: '#000000' });
  const moon = mesh(new THREE.SphereGeometry(.32, 40, 28), moonMat); moonG.add(moon);
  // ظلّ القمر (مخروط داكن) وظلّ الأرض
  const shMat = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .55, depthWrite: false, side: THREE.DoubleSide });
  const moonShadow = mesh(new THREE.ConeGeometry(.3, 1.5, 32, 1, true), shMat('#5a6a9a')); moonShadow.rotation.z = -Math.PI / 2; moonShadow.raycast = () => {}; root.add(moonShadow);
  const moonPen = mesh(new THREE.CylinderGeometry(.6, .34, 1.5, 32, 1, true), shMat('#8a96c0')); moonPen.material.opacity = .22; moonPen.rotation.z = -Math.PI / 2; moonPen.raycast = () => {}; root.add(moonPen);
  const earthPen = mesh(new THREE.CylinderGeometry(1.6, 1.05, 3.6, 40, 1, true), shMat('#8a96c0')); earthPen.material.opacity = .2; earthPen.rotation.z = -Math.PI / 2; earthPen.position.set(1.2 + 1.8, 0, 0); earthPen.raycast = () => {}; root.add(earthPen);
  const earthShadow = mesh(new THREE.ConeGeometry(.98, 3.6, 40, 1, true), shMat('#5a6a9a')); earthShadow.rotation.z = -Math.PI / 2; earthShadow.position.set(1.2 + 1.8, 0, 0); earthShadow.raycast = () => {}; root.add(earthShadow);
  const orbit = new THREE.Mesh(new THREE.TorusGeometry(1.8, .015, 6, 160), new THREE.MeshBasicMaterial({ color: '#6fc6ff', transparent: true, opacity: .55 })); orbit.rotation.x = Math.PI / 2; orbit.position.copy(earthG.position); orbit.raycast = () => {}; root.add(orbit);
  // ما نراه من الأرض
  const vt = canvasTex(256, 256, () => {}); const vsp = new THREE.Sprite(new THREE.SpriteMaterial({ map: vt })); vsp.scale.set(2, 2, 1); vsp.position.set(-1.8, -2.3, 0); root.add(vsp);
  lbl(root, 'كما نراه من الأرض', [-1.8, -1.1, 0], .28);
  const tl = lbl(root, '', [-1.2, 2.4, 0], .34);
  function drawView(k) {
    const c = vt.image, g = c.getContext('2d'), w = c.width; g.clearRect(0, 0, w, w);
    g.fillStyle = '#05070f'; g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 2, 0, TAU); g.fill();
    if (mode === 0) { // كسوف الشمس
      const r = g.createRadialGradient(w / 2, w / 2, 40, w / 2, w / 2, 120); r.addColorStop(0, 'rgba(255,240,200,.95)'); r.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = r; g.beginPath(); g.arc(w / 2, w / 2, 120, 0, TAU); g.fill();
      g.fillStyle = '#ffb020'; g.beginPath(); g.arc(w / 2, w / 2, 62, 0, TAU); g.fill();
      g.fillStyle = '#0a0a12'; g.beginPath(); g.arc(w / 2 + (1 - k) * 124, w / 2, 63, 0, TAU); g.fill();
    } else { // خسوف القمر: يحمرّ القمرُ في ظلّ الأرض
      const red = Math.round(195 - 15 * k), gg = Math.round(185 - 120 * k), bb = Math.round(180 - 140 * k);
      g.fillStyle = `rgb(${red},${gg},${bb})`; g.beginPath(); g.arc(w / 2, w / 2, 70, 0, TAU); g.fill();
      g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.arc(w / 2 + (1 - k) * 150, w / 2, 110, 0, TAU); g.fill();
    }
    vt.needsUpdate = true;
  }
  let k = 1;
  function apply() {
    const ex = earthG.position.x, R = 1.8; const a = mode === 0 ? Math.PI : 0; // كسوف: القمر بين الشمس والأرض
    const off = (1 - k) * .9; moonG.position.set(ex + Math.cos(a) * R, 0, Math.sin(a) * R + off);
    moonShadow.visible = moonPen.visible = mode === 0; earthShadow.visible = earthPen.visible = mode === 1;
    moonShadow.position.set(moonG.position.x + .75, 0, moonG.position.z); moonPen.position.copy(moonShadow.position);
    moonMat.emissive.set(mode === 1 ? '#3a0a00' : '#000000'); moonMat.color.set(mode === 1 ? (k > .6 ? '#c0603a' : '#ffffff') : '#ffffff');
    setTxt(tl, mode === 0 ? '☀️ كسوفُ الشمس: القمرُ بينَ الشمسِ والأرض' : '🌕 خسوفُ القمر: الأرضُ بينَ الشمسِ والقمر', '#ffffff');
    drawView(k); api.refreshParts && api.refreshParts();
  }
  apply();
  const parts = [
    { id: 'sun', name: 'الشمس', info: 'مصدرُ الضوء؛ عندما يحجبُ القمرُ ضوءَها عن جزءٍ من الأرضِ يحدثُ كسوفُ الشمس.', objs: [sun], at: anchor(sunG, [0, 2.7, 0]) },
    { id: 'earth', name: 'الأرض', info: 'في خسوفِ القمرِ تقعُ الأرضُ بينَ الشمسِ والقمرِ فيدخلُ القمرُ في ظلِّها.', objs: [earth], at: anchor(earthG, [0, 1.4, 0]) },
    { id: 'moon', name: 'القمر', info: 'في الكسوفِ يقعُ بينَ الشمسِ والأرضِ ويكونُ محاقًا، وفي الخسوفِ يكونُ بدرًا ويدخلُ في ظلِّ الأرضِ فيصبحُ معتمًا (إثراء: قد يبدو مائلًا إلى الحمرة).', objs: [moon], at: anchor(moonG, [0, .7, 0]) },
    { id: 'mshadow', name: 'ظلُّ القمر', info: 'ظلُّ القمرِ صغيرٌ نسبيًّا ويقعُ على مساحةٍ صغيرةٍ من الأرض؛ فالأشخاصُ في منطقةِ الظلِّ هذه فقط يشاهدونَ الكسوفَ الكلّيّ. لا تنظرْ إلى الشمسِ مباشرةً أبدًا.', objs: [moonShadow], at: anchor(moonShadow, [.4, .2, .3]), hidden: () => mode !== 0 },
    { id: 'mpen', name: 'شبهُ الظل', info: 'منطقةٌ يُحجَبُ فيها جزءٌ من ضوءِ الشمسِ فقط؛ ومَن فيها يرى كسوفًا جزئيًّا. (إثراء)', objs: [moonPen], at: anchor(moonPen, [1.0, -.1, .3]), hidden: () => mode !== 0 },
    { id: 'eshadow', name: 'ظلُّ الأرض', info: 'عندما يقعُ القمرُ كلُّه في ظلِّ الأرضِ يحدثُ خسوفٌ كلّي، وعندما يقعُ جزءٌ منه فيه يحدثُ خسوفٌ جزئيّ، وهو أكثرُ شيوعًا.', objs: [earthShadow], at: anchor(earthShadow, [1.0, -.4, 0]), hidden: () => mode !== 1 },
    { id: 'view', name: 'المشهد من الأرض', info: 'ما يراه الراصدُ على الأرضِ في أثناءِ الكسوفِ أو الخسوف.', objs: [vsp], at: anchor(vsp, [0, -1.3, 0]) }
  ];
  return {
    root, parts,
    update(dt) { t += dt; earth.rotation.y += dt * .5; moon.rotation.y += dt * .1; },
    cam: { pos: [-1, 3, 9.5], target: [-1, 0, 0] }, inpage: { pos: [-1, 3, 10.5], target: [-1, 0, 0] },
    controls: [
      { type: 'seg', label: 'الظاهرة', options: ['كسوف الشمس', 'خسوف القمر'], get value() { return mode; }, on: v => { mode = v; apply(); } },
      { type: 'slider', label: 'مقدارُ الاصطفاف', min: 0, max: 10, step: 1, value: 10, get value() { return Math.round(k * 10); }, fmt: v => v === 10 ? 'كلّي' : v === 0 ? 'لا يحدث' : 'جزئي', on: v => { k = v / 10; apply(); } }
    ],
    legend: [['#6fc6ff', 'مدار القمر'], ['#5a6a9a', 'منطقة الظل']],
    quiz: [{ q: 'المسِ الجسمَ الذي يقعُ بينَ الشمسِ والأرضِ في كسوفِ الشمس.', a: 'moon' }, { q: 'المسْ مصدرَ الضوء.', a: 'sun' }]
  };
}

/* ═════════ مقياس الرقم الهيدروجيني وكاشف الكرنب الأحمر (ص ١١٣، ١١٦–١١٨) ═════════ */
// ألوان تقريبية لكاشف الكرنب الأحمر من ٠ إلى ١٤ (إثراء)
const CAB = ['#d0102a', '#d81848', '#e0286a', '#e04a8a', '#c85aa8', '#a060b8', '#8460c0', '#6a5ac8', '#4a6ad0', '#3a86c8', '#2aa0a8', '#30b080', '#60c050', '#a0c830', '#d8d020'];
const SUBS = [
  ['عصير الليمون', 2, 'حمض'], ['الخل', 3, 'حمض'], ['الماء النقي', 7, 'متعادل'], ['صودا الخبز', 9, 'قاعدة'], ['الصابون', 10, 'قاعدة'], ['منظف الأفران', 13, 'قاعدة قوية']
];
export function phModel(api) {
  const root = new THREE.Group(); let sel = 0, t = 0, mixing = 0;
  root.add(mesh(new THREE.BoxGeometry(11, .25, 4.2), mat('#fff', { map: noiseTexture('#e8e2d4', '#d8d0c0', 1200), roughness: .8 }), [0, -.13, 0]));
  // شريط المقياس
  const scale = new THREE.Group(); scale.position.set(0, .02, 1.5); root.add(scale);
  const tiles = CAB.map((c, i) => { const m = mesh(new THREE.BoxGeometry(.62, .1, .6), mat(c, { roughness: .5 }), [(7 - i) * .66, .05, 0]); scale.add(m); const n = txt(AR(i), .34, '#1a1a1a'); n.position.set((7 - i) * .66, .3, .45); scale.add(n); return m; });
  const marker = mesh(new THREE.ConeGeometry(.16, .35, 16), mat('#1a1a1a'), [0, .5, -.5]); marker.rotation.x = Math.PI; scale.add(marker);
  // الكأس والسائل
  const beakerG = new THREE.Group(); beakerG.position.set(-.2, 0, -.6); root.add(beakerG);
  const beaker = mesh(new THREE.CylinderGeometry(.9, .85, 2.2, 40, 1, true), glass('#dff4ff', .28, { side: THREE.DoubleSide })); beaker.position.y = 1.1; beakerG.add(beaker);
  beakerG.add(mesh(new THREE.CylinderGeometry(.85, .85, .04, 40), glass('#dff4ff', .4), [0, .02, 0]));
  const liqMat = new THREE.MeshPhysicalMaterial({ color: '#6a5ac8', transparent: true, opacity: .82, roughness: .1, transmission: .2 });
  const liq = mesh(new THREE.CylinderGeometry(.84, .82, 1.4, 40), liqMat, [0, .72, 0]); beakerG.add(liq);
  // القطّارة
  const drop = mesh(new THREE.SphereGeometry(.1, 16, 12), mat('#ffffff', { transparent: true, opacity: .8 }), [0, 3.2, 0]); beakerG.add(drop);
  const dropper = new THREE.Group(); dropper.position.set(0, 3.6, 0); beakerG.add(dropper);
  dropper.add(mesh(new THREE.CylinderGeometry(.06, .03, 1, 16), glass('#ffffff', .5), [0, 0, 0])); dropper.add(mesh(new THREE.SphereGeometry(.17, 16, 12), mat('#c03030'), [0, .55, 0]));
  // ملصق الكأس الثانية: عصير الكرنب
  const cab = new THREE.Group(); cab.position.set(3.6, 0, -.8); root.add(cab);
  cab.add(mesh(new THREE.CylinderGeometry(.5, .48, 1.3, 32, 1, true), glass('#dff4ff', .3, { side: THREE.DoubleSide }), [0, .65, 0]));
  const cabLiq = mesh(new THREE.CylinderGeometry(.47, .46, .9, 32), new THREE.MeshPhysicalMaterial({ color: '#6a5ac8', transparent: true, opacity: .85 }), [0, .46, 0]); cab.add(cabLiq);
  lbl(cab, 'عصير الكرنب الأحمر (كاشف)', [0, 1.75, 0], .24, '#1a1a1a', 'rgba(255,255,255,.9)');
  const tl = lbl(root, '', [0, 3.9, 0], .38, '#ffffff', 'rgba(20,30,60,.88)');
  const cur = new THREE.Color('#6a5ac8'), target = new THREE.Color('#6a5ac8');
  function apply() { const [n, ph, kind] = SUBS[sel]; target.set(CAB[ph]); mixing = 1; drop.position.y = 3.2; marker.position.x = (7 - ph) * .66; setTxt(tl, `🧪 ${n} + الكاشف ← الرقم الهيدروجيني ≈ ${AR(ph)} (${kind})`, '#ffffff'); }
  apply();
  const parts = [
    { id: 'acid', name: 'الأحماض', info: 'رقمُها الهيدروجينيُّ أقلُّ من ٧. طعمُها لاذعٌ كالليمونِ والخلّ، وتزدادُ قوّتُها كلّما قلَّ الرقمُ الهيدروجيني. لا نتذوّقُ الموادَّ في المختبرِ أبدًا.', objs: tiles.slice(0, 7), at: anchor(scale, [3.3, .3, .5]) },
    { id: 'neutral', name: 'متعادل', info: 'رقمُه الهيدروجينيُّ ٧. الماءُ النقيُّ متعادل؛ ليس حمضًا ولا قاعدة.', objs: [tiles[7]], at: anchor(tiles[7], [0, .3, .4]) },
    { id: 'base', name: 'القواعد', info: 'رقمُها الهيدروجينيُّ أكبرُ من ٧. طعمُها مُرٌّ وملمسُها زلقٌ كالصابون، وتزدادُ قوّتُها كلّما زادَ الرقم. الأحماضُ والقواعدُ القويّةُ في طرفي المقياسِ أكثرُ خطورة.', objs: tiles.slice(8), at: anchor(scale, [-3.3, .3, .5]) },
    { id: 'beaker', name: 'المحلول المختبَر', info: 'نضيفُ الكاشفَ إلى المادّةِ فيتغيّرُ لونُه حسبَ نوعِها: زهريٌّ في الأحماض، وأخضرُ مزرقٌّ في القواعد.', objs: [liq, beaker], at: anchor(beakerG, [0, 2.4, 0]) },
    { id: 'indicator', name: 'الكاشف', info: 'مادّةٌ يتغيّرُ لونُها في الأحماضِ أو القواعد، مثلُ عصيرِ الكرنبِ الأحمر.', objs: [cabLiq], at: anchor(cab, [0, 1.3, 0]) }
  ];
  return {
    root, parts,
    update(dt) { t += dt; if (mixing > 0) { drop.position.y = Math.max(1.5, drop.position.y - dt * 8); if (drop.position.y <= 1.5) { cur.lerp(target, Math.min(1, dt * 8)); liqMat.color.copy(cur); mixing -= dt * .5; } } dropper.position.y = 3.6 + Math.sin(t * 2) * .05; },
    cam: { pos: [0, 4.6, 9.5], target: [0, 1, 0] }, inpage: { pos: [0, 4.4, 10], target: [0, 1, 0] },
    controls: [
      { type: 'seg', label: 'المادّة المختبَرة', options: SUBS.map(s => s[0]), get value() { return sel; }, on: v => { sel = v; apply(); } }
    ],
    legend: [['#d0102a', 'حمض'], ['#6a5ac8', 'متعادل'], ['#30b080', 'قاعدة']],
    quiz: [{ q: 'المسْ منطقةَ الأحماضِ على المقياس.', a: 'acid' }, { q: 'المسْ منطقةَ القواعد.', a: 'base' }, { q: 'المسِ الكاشف.', a: 'indicator' }]
  };
}
