// مجسّمات العلوم – الصف الخامس – الجزء الثاني: الغلاف الجوي، النسيم، الذرة، الجدول الدوري، المركبات، الروافع
import { THREE, mat, glass, mesh, tube, curve, anchor, V, Flow, clamp, lerp, noiseTexture, arrowTube, cloud } from './kit.js';
import { txt, setTxt } from './txt.js';
const TAU = Math.PI * 2;
const AR = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const label = (root, s, pos, size = .3, color = '#1a3a2a', bg) => { const l = txt(s, size, color, bg); l.position.set(...pos); root.add(l); return l; };
function earthTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#2a6ab8'; g.fillRect(0, 0, 512, 256); let s = 3; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 26; i++) { g.fillStyle = ['#5a9a3a', '#c8a868', '#4a8a32'][i % 3]; g.beginPath(); g.ellipse(r() * 512, 40 + r() * 176, 20 + r() * 50, 12 + r() * 30, r() * 3, 0, TAU); g.fill(); }
  g.fillStyle = '#f4f8fa'; g.fillRect(0, 0, 512, 14); g.fillRect(0, 242, 512, 14);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ═════════ ص ١٤–١٧: طبقات الغلاف الجوي والضغط الجوي ═════════ */
export function atmLayersModel(api) {
  const root = new THREE.Group(); let t = 0, alt = 0;
  const L = [
    ['tropo', 'التروبوسفير', '#8ac8f4', 0, 1.2, 'أقربُ الطبقاتِ إلى الأرض، وفيها تحدثُ تغيّراتُ الطقس؛ لذا تسمّى طبقةَ الطقس.'],
    ['strato', 'الستراتوسفير', '#6aa8e0', 1.2, 2.4, 'تمتدُّ إلى نحوِ ٥٠ كم، وتتميّزُ بوجودِ طبقةِ الأوزون.'],
    ['meso', 'الميزوسفير', '#4a7ec8', 2.4, 3.4, 'تلي الستراتوسفير، ودرجاتُ الحرارةِ فيها منخفضة.'],
    ['thermo', 'الثيرموسفير', '#2c4f9a', 3.4, 4.6, 'طبقةٌ عاليةٌ ترتفعُ فيها درجةُ الحرارةِ كثيرًا.'],
    ['exo', 'الإكسوسفير', '#141c48', 4.6, 6, 'الغلافُ الخارجيّ؛ دقائقُ الغازاتِ فيه قليلةٌ ومتباعدةٌ جدًّا.']
  ];
  const W = 7, D = 2.2;
  // سطح الأرض المنحني
  const ground = mesh(new THREE.BoxGeometry(W, .4, D), mat('#fff', { map: noiseTexture('#6aa84a', '#4a8a32', 3000) }), [0, -.2, 0]); root.add(ground);
  const sea = mesh(new THREE.BoxGeometry(2.4, .42, D + .01), mat('#2a6ab8', { roughness: .2 }), [-2.3, -.19, 0]); root.add(sea);
  const parts = [];
  L.forEach((l, i) => {
    const h = l[4] - l[3]; const m = mesh(new THREE.BoxGeometry(W, h, D), new THREE.MeshPhysicalMaterial({ color: l[2], transparent: true, opacity: .35 + i * .08, roughness: .9, depthWrite: false }), [0, l[3] + h / 2, 0]); m.renderOrder = -1; root.add(m);
    parts.push({ id: l[0], name: l[1], info: l[5], objs: [m], at: anchor(root, [-W / 2 + .6, l[3] + h / 2, D / 2]) });
  });
  const ozone = mesh(new THREE.BoxGeometry(W + .02, .12, D + .02), new THREE.MeshBasicMaterial({ color: '#b07ae0', transparent: true, opacity: .55 }), [0, 1.9, 0]); root.add(ozone);
  parts[1].objs.push(ozone);
  // غيوم في التروبوسفير
  for (let i = 0; i < 4; i++) { const c = cloud(.35 + i * .05); c.position.set(-2.4 + i * 1.6, .8 + (i % 2) * .2, 0); root.add(c); }
  // منطاد يرتفع
  const bal = new THREE.Group(); root.add(bal);
  const env = mesh(new THREE.SphereGeometry(.28, 28, 20), mat('#e8402a', { roughness: .4 }), [0, .35, 0]); env.scale.y = 1.2; bal.add(env);
  bal.add(mesh(new THREE.BoxGeometry(.14, .12, .14), mat('#8a6a42'), [0, -.05, 0]));
  // عمود الهواء (ضغط) ومقياس
  const gauge = label(root, '', [-W / 2 - 1.2, 3, 0], .36, '#1a1a1a');
  const col = mesh(new THREE.BoxGeometry(.35, 1, .35), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .5 }), [-W / 2 - .35, 0, 0]); root.add(col);
  const st = label(root, 'ارتفعْ بالمنطادِ وراقبِ الطبقاتِ والضغطَ الجوّي', [0, 6.6, 0], .28);
  function apply() {
    bal.position.set(1.2, alt, .5);
    const top = 6; col.scale.y = Math.max(.05, top - alt); col.position.y = alt + (top - alt) / 2;
    const p = Math.exp(-alt * .9); setTxt(gauge, 'الضغط ≈ ' + AR(Math.round(p * 100)) + '٪');
    const k = L.findIndex(l => alt >= l[3] && alt < l[4]); setTxt(st, 'المنطادُ في طبقة: ' + (L[Math.max(0, k)][1]) + ' — كلّما ارتفعْنا قلَّ الضغطُ الجوّي');
  }
  apply();
  parts.push({ id: 'col', name: 'عمود الهواء فوق المنطاد', info: 'الضغطُ الجوّيُّ وزنُ الهواءِ فوقَنا؛ وكلّما ارتفعْنا قصرَ عمودُ الهواءِ فقلَّ الضغط.', objs: [col], at: anchor(root, [-W / 2 + 1.2, 6.4, 0]) });
  return {
    root, parts,
    update(dt) { t += dt; env.rotation.y += dt * .3; },
    cam: { pos: [0, 3.2, 11], target: [0, 2.8, 0] }, inpage: { pos: [0, 3, 11.5], target: [0, 2.8, 0] }, fit: .95,
    controls: [{ type: 'slider', label: 'ارتفاعُ المنطاد', min: 0, max: 5.8, step: .1, value: 0, fmt: v => (v < 1.2 ? 'التروبوسفير' : v < 2.4 ? 'الستراتوسفير' : v < 3.4 ? 'الميزوسفير' : v < 4.6 ? 'الثيرموسفير' : 'الإكسوسفير'), on: v => { alt = v; apply(); } }],
    legend: [['#b07ae0', 'طبقة الأوزون'], ['#ffffff', 'عمود الهواء (الضغط)']],
    quiz: [{ q: 'المس الطبقةَ التي تحدثُ فيها تغيّراتُ الطقس.', a: 'tropo' }, { q: 'المس الطبقةَ التي فيها الأوزون.', a: 'strato' }, { q: 'المس الغلافَ الخارجي.', a: 'exo' }]
  };
}

/* ═════════ ص ١٨–١٩: نسيم البحر ونسيم البر ═════════ */
export function breezeModel(api) {
  const root = new THREE.Group(); let t = 0, night = false;
  const land = mesh(new THREE.BoxGeometry(4, .6, 3), mat('#fff', { map: noiseTexture('#d8b070', '#b88a50', 3000) }), [2, -.3, 0]); root.add(land);
  const sea = mesh(new THREE.BoxGeometry(4, .5, 3), new THREE.MeshPhysicalMaterial({ color: '#2a7ac8', roughness: .15, clearcoat: 1 }), [-2, -.35, 0]); root.add(sea);
  for (let i = 0; i < 3; i++) { const p = new THREE.Group(); p.position.set(2.6 + i * .5 - .5, 0, -.6 + i * .5); root.add(p); p.add(tube([[0, 0, 0], [.05, .7, 0], [0, 1.2, 0]], .05, mat('#8a6a42'), 10, 6)); for (let k = 0; k < 6; k++) { const h = new THREE.Group(); h.position.set(0, 1.2, 0); h.rotation.y = k / 6 * TAU; const f = mesh(new THREE.ConeGeometry(.08, .7, 5), mat('#3e8a32'), [.3, 0, 0]); f.rotation.z = Math.PI / 2.4; h.add(f); p.add(h); } }
  const sun = mesh(new THREE.SphereGeometry(.45, 32, 20), new THREE.MeshBasicMaterial({ color: '#ffd23a' }), [0, 4.4, -1]); root.add(sun);
  const moon = mesh(new THREE.SphereGeometry(.35, 32, 20), new THREE.MeshStandardMaterial({ color: '#e8e8f0', emissive: '#8890a8', emissiveIntensity: .5 }), [0, 4.4, -1]); root.add(moon);
  const flowSea = new Flow(root, '#5ab0ff', .07, 60); flowSea.rate = 8; // نهارًا
  flowSea.addPath(curve([[-3, .5, 0], [0, .45, 0], [2, .5, 0], [2.4, 1.8, 0], [2, 3, 0], [-1, 3.1, 0], [-3, 2.6, 0], [-3.2, 1, 0]]), .18);
  const flowLand = new Flow(root, '#ff9a4a', .07, 60); flowLand.rate = 8; // ليلًا
  flowLand.addPath(curve([[3, .5, 0], [0, .45, 0], [-2, .5, 0], [-2.4, 1.8, 0], [-2, 3, 0], [1, 3.1, 0], [3, 2.6, 0], [3.2, 1, 0]]), .18);
  const hot = mesh(new THREE.SphereGeometry(.4, 20, 14), new THREE.MeshBasicMaterial({ color: '#ff6a3a', transparent: true, opacity: .25 }), [2, .8, 0]); root.add(hot);
  const lp = label(root, '', [0, 5.3, 0], .3); const lL = label(root, '', [2, -1, 1.7], .24, '#5a3a10'), lS = label(root, '', [-2, -1, 1.7], .24, '#0a3a6a');
  function apply() {
    sun.visible = !night; moon.visible = night; flowSea.on = !night; flowLand.on = night; if (night) flowSea.clear(); else flowLand.clear();
    hot.position.x = night ? -2 : 2;
    setTxt(lp, night ? 'ليلًا: اليابسةُ تبردُ أسرع ← نسيمُ البرّ نحوَ البحر' : 'نهارًا: اليابسةُ تسخنُ أسرع ← نسيمُ البحر نحوَ اليابسة');
    setTxt(lL, night ? 'يابسة: أبرد، ضغط مرتفع' : 'يابسة: أسخن، ضغط منخفض'); setTxt(lS, night ? 'بحر: أدفأ، ضغط منخفض' : 'بحر: أبرد، ضغط مرتفع');
  }
  apply();
  return {
    root, parts: [
      { id: 'land', name: 'اليابسة', info: 'تسخنُ نهارًا أسرعَ من الماءِ وتبردُ ليلًا أسرعَ منه.', objs: [land], at: anchor(root, [2, .4, 1.2]) },
      { id: 'sea', name: 'البحر', info: 'يسخنُ ويبردُ ببطءٍ أكثرَ من اليابسة.', objs: [sea], at: anchor(root, [-2, .3, 1.2]) },
      { id: 'hot', name: 'الهواء الساخن الصاعد', info: 'يتمدّدُ وتقلُّ كثافتُه فيرتفعُ ويقلُّ الضغطُ تحتَه، فيندفعُ الهواءُ الأبردُ ليحلَّ محلَّه.', objs: [hot], at: anchor(hot, [0, .6, 0]) }
    ],
    update(dt) { t += dt; flowSea.update(dt); flowLand.update(dt); hot.position.y = .8 + (t * .8 % 2); hot.material.opacity = .3 * (1 - (t * .8 % 2) / 2); },
    cam: { pos: [0, 3, 9], target: [0, 1.4, 0] }, inpage: { pos: [0, 2.8, 9.5], target: [0, 1.4, 0] }, fit: .95,
    controls: [{ type: 'seg', label: 'الوقت', options: ['نهار', 'ليل'], value: 0, on: k => { night = k === 1; apply(); } }],
    legend: [['#5ab0ff', 'نسيم البحر'], ['#ff9a4a', 'نسيم البر']],
    quiz: [{ q: 'المس الجزءَ الذي يسخنُ أسرعَ نهارًا.', a: 'land' }]
  };
}

/* ═════════ ص ٧٤–٧٥: تركيب الذرة وجزيء الأكسجين ═════════ */
export function atomModel(api) {
  const root = new THREE.Group(); let t = 0, Z = 8, show = 0;
  const P = mat('#e0402a', { roughness: .35, metalness: .1 }), Nn = mat('#3aa84a', { roughness: .35, metalness: .1 }), E = new THREE.MeshStandardMaterial({ color: '#f4d23a', emissive: '#c8a020', emissiveIntensity: .6 });
  const nucleus = new THREE.Group(); root.add(nucleus);
  const shells = new THREE.Group(); root.add(shells); const elec = [];
  const mol = new THREE.Group(); root.add(mol); mol.visible = false;
  const NAMES = { 1: 'الهيدروجين H', 2: 'الهيليوم He', 6: 'الكربون C', 8: 'الأكسجين O' };
  function build() {
    nucleus.clear(); shells.clear(); elec.length = 0;
    const n = Z === 1 ? 0 : Z; const tot = Z + n; const R = .22 * Math.cbrt(tot) + .1;
    for (let i = 0; i < tot; i++) { const phi = Math.acos(1 - 2 * (i + .5) / tot), th = Math.PI * (1 + Math.sqrt(5)) * i; const r = tot > 1 ? R * .75 : 0; nucleus.add(mesh(new THREE.SphereGeometry(.17, 20, 14), i % 2 && i < 2 * n ? Nn : (i < Z * 2 && i % 2 === 0) || i >= 2 * n ? P : Nn, [r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th)])); }
    const conf = Z <= 2 ? [Z] : [2, Z - 2];
    conf.forEach((k, s) => { const rr = 1.4 + s * 1.0; const ring = mesh(new THREE.TorusGeometry(rr, .012, 8, 96), new THREE.MeshBasicMaterial({ color: '#8ab0d8' }), [0, 0, 0], [Math.PI / 2, 0, 0]); shells.add(ring); for (let i = 0; i < k; i++) { const e = mesh(new THREE.SphereGeometry(.1, 16, 12), E); e.userData = { rr, a: i / k * TAU, w: 1.2 - s * .4 }; shells.add(e); elec.push(e); } });
    setTxt(st, NAMES[Z] + ' — بروتونات: ' + AR(Z) + '، نيوترونات: ' + AR(n) + '، إلكترونات: ' + AR(Z) + ' (العدد الذرّي ' + AR(Z) + ')');
  }
  // جزيء O2
  [-0.55, .55].forEach(x => { const o = mesh(new THREE.SphereGeometry(.7, 32, 24), mat('#e0402a', { roughness: .3 }), [x, 0, 0]); mol.add(o); });
  label(mol, 'O₂ : جزيءُ الأكسجين = ذرّتا أكسجين', [0, 1.3, 0], .28, '#7a1a10');
  const st = label(root, '', [0, -2.3, .6], .22);
  build();
  function apply() { nucleus.visible = shells.visible = show === 0; mol.visible = show === 1; if (show === 1) setTxt(st, 'الجزيءُ يتكوّنُ من اتحادِ ذرّتينِ أو أكثر'); else build(); }
  const parts = [
    { id: 'nucleus', name: 'النواة', info: 'في مركزِ الذرّة، وتحتوي على البروتوناتِ (موجبة) والنيوتروناتِ (متعادلة).', objs: nucleus.children, at: anchor(root, [0, .7, 0]) },
    { id: 'electron', name: 'الإلكترونات', info: 'جسيماتٌ سالبةُ الشحنةِ تدورُ حولَ النواةِ في فراغٍ يحتلُّ معظمَ حجمِ الذرّة.', objs: elec, at: anchor(root, [1.4, .3, 0]) }
  ];
  return {
    root, get parts() { parts[0].objs = nucleus.children; parts[1].objs = elec; return show ? [{ id: 'mol', name: 'جزيء الأكسجين O₂', info: 'جزيءٌ من ذرّتي أكسجين مترابطتين؛ الحرفُ O يدلُّ على العنصرِ والرقمُ ٢ على عددِ الذرّات.', objs: mol.children.filter(o => o.isMesh), at: anchor(mol, [0, .9, 0]) }] : parts; },
    update(dt) { t += dt; elec.forEach(e => { e.userData.a += dt * e.userData.w; e.position.set(Math.cos(e.userData.a) * e.userData.rr, 0, Math.sin(e.userData.a) * e.userData.rr); }); nucleus.rotation.y += dt * .3; mol.rotation.y += dt * .4; },
    cam: { pos: [0, 3.2, 5.6], target: [0, 0, 0] }, inpage: { pos: [0, 3.2, 5.8], target: [0, 0, 0] }, fit: .95,
    controls: [
      { type: 'seg', label: 'العنصر', options: ['H', 'He', 'C', 'O'], value: 3, on: k => { Z = [1, 2, 6, 8][k]; show = 0; build(); apply(); api.refreshParts(); } },
      { type: 'seg', label: 'أعرض', options: ['ذرة', 'جزيء O₂'], value: 0, on: k => { show = k; apply(); api.refreshParts(); } }
    ],
    legend: [['#e0402a', 'بروتون (+)'], ['#3aa84a', 'نيوترون (متعادل)'], ['#f4d23a', 'إلكترون (−)']],
    quiz: [{ q: 'المس الجزءَ الذي فيه البروتونات.', a: 'nucleus' }, { q: 'المس الجسيماتِ السالبة.', a: 'electron' }]
  };
}

/* ═════════ ص ٧٦–٧٧، ٨٤–٨٩: الجدول الدوري: فلزات ولافلزات وأشباه فلزات ═════════ */
export function ptableModel(api) {
  const root = new THREE.Group(); let t = 0, mode = 0;
  // [الرمز، الاسم، العمود، الصف، النوع m/n/x/g، الحالة s/l/g]
  const E = [['H', 'هيدروجين', 1, 1, 'n', 'g'], ['He', 'هيليوم', 18, 1, 'g', 'g'],
    ['Li', 'ليثيوم', 1, 2, 'm', 's'], ['Be', 'بيريليوم', 2, 2, 'm', 's'], ['B', 'بورون', 13, 2, 'x', 's'], ['C', 'كربون', 14, 2, 'n', 's'], ['N', 'نيتروجين', 15, 2, 'n', 'g'], ['O', 'أكسجين', 16, 2, 'n', 'g'], ['F', 'فلور', 17, 2, 'n', 'g'], ['Ne', 'نيون', 18, 2, 'g', 'g'],
    ['Na', 'صوديوم', 1, 3, 'm', 's'], ['Mg', 'ماغنسيوم', 2, 3, 'm', 's'], ['Al', 'ألومنيوم', 13, 3, 'm', 's'], ['Si', 'سليكون', 14, 3, 'x', 's'], ['P', 'فوسفور', 15, 3, 'n', 's'], ['S', 'كبريت', 16, 3, 'n', 's'], ['Cl', 'كلور', 17, 3, 'n', 'g'], ['Ar', 'أرجون', 18, 3, 'g', 'g'],
    ['K', 'بوتاسيوم', 1, 4, 'm', 's'], ['Ca', 'كالسيوم', 2, 4, 'm', 's'], ['Fe', 'حديد', 8, 4, 'm', 's'], ['Cu', 'نحاس', 11, 4, 'm', 's'], ['Zn', 'خارصين', 12, 4, 'm', 's'], ['Ge', 'جرمانيوم', 14, 4, 'x', 's'], ['Br', 'بروم', 17, 4, 'n', 'l'], ['Kr', 'كربتون', 18, 4, 'g', 'g'],
    ['Ag', 'فضة', 11, 5, 'm', 's'], ['I', 'يود', 17, 5, 'n', 's'], ['Au', 'ذهب', 11, 6, 'm', 's'], ['Hg', 'زئبق', 12, 6, 'm', 'l']];
  const COL = { m: '#4a90d8', n: '#f0b43a', x: '#4ab88a', g: '#b07ae0' }, NAME = { m: 'فلز', n: 'لافلز', x: 'شبه فلز', g: 'غاز نبيل (لافلز)' }, ST = { s: 'صلب', l: 'سائل', g: 'غاز' };
  const tiles = [];
  const tex = (sym, c) => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = c; g.fillRect(0, 0, 128, 128); g.fillStyle = '#fff'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(sym, 64, 70); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; };
  E.forEach(e => {
    const x = (e[2] - 9.5) * .62, y = (3.5 - e[3]) * .62;
    const m = mesh(new THREE.BoxGeometry(.56, .56, .18), [mat('#ddd'), mat('#ddd'), mat('#ddd'), mat('#ddd'), new THREE.MeshStandardMaterial({ map: tex(e[0], COL[e[4]]), roughness: .5 }), mat('#ddd')], [x, y, 0]);
    root.add(m); tiles.push({ e, m, home: V(x, y, 0) });
  });
  const st = label(root, 'المسْ عنصرًا لتعرفَ نوعَه وحالتَه', [0, 2.8, 0], .26);
  // عينات: سلك نحاس، كبريت، سليكون
  const S = new THREE.Group(); S.position.set(0, -2.6, .5); root.add(S);
  S.add(tube([[-3.2, 0, 0], [-2.8, .3, 0], [-2.4, 0, 0], [-2, .3, 0]], .05, mat('#c8742a', { metalness: .9, roughness: .25 }), 30, 8)); label(S, 'نحاس: لامع، موصل، يُسحب أسلاكًا', [-2.6, .75, 0], .2, '#1a3a6a');
  S.add(mesh(new THREE.DodecahedronGeometry(.3, 0), mat('#f2d23a', { roughness: .9, flatShading: true }), [0, .2, 0])); label(S, 'كبريت: هشّ غير لامع', [0, .75, 0], .2, '#6a4a00');
  S.add(mesh(new THREE.OctahedronGeometry(.3, 0), mat('#6a7a8a', { metalness: .5, roughness: .3, flatShading: true }), [2.4, .2, 0])); label(S, 'سليكون: شبه فلز', [2.4, .75, 0], .2, '#1a5a3a');
  function apply() { tiles.forEach(T => { const on = mode === 0 || (mode === 1 && T.e[4] === 'm') || (mode === 2 && (T.e[4] === 'n' || T.e[4] === 'g')) || (mode === 3 && T.e[4] === 'x'); T.m.userData.tz = on ? (mode ? .3 : 0) : -.2; T.m.material[4].opacity = 1; T.m.scale.setScalar(on ? 1 : .8); }); setTxt(st, ['الجدولُ الدوريّ: كلُّ عمودٍ مجموعةٌ متشابهةُ الخصائص', 'الفلزّات: الجانبُ الأيسرُ والأوسط', 'اللافلزّات: الجانبُ الأيمن', 'أشباهُ الفلزّات: بينَ الفلزّاتِ واللافلزّات'][mode]); }
  apply();
  const parts = tiles.map((T, i) => ({ id: 'el' + T.e[0], name: T.e[1] + ' (' + T.e[0] + ')', info: NAME[T.e[4]] + ' — ' + ST[T.e[5]] + ' عندَ درجةِ حرارةِ الغرفة.', objs: [T.m], at: anchor(root, [T.home.x, T.home.y + .3, .2]), hidden: () => true }));
  return {
    root, parts,
    update(dt) { t += dt; tiles.forEach(T => { T.m.position.z = lerp(T.m.position.z, T.m.userData.tz || 0, dt * 4); }); S.children.forEach((o, i) => { if (o.isMesh) o.rotation.y += dt * .5; }); },
    cam: { pos: [0, 0, 9.5], target: [0, .2, 0] }, inpage: { pos: [0, 0, 10], target: [0, .2, 0] }, fit: .95, labelsOff: true,
    controls: [{ type: 'seg', label: 'أبرز', options: ['الكل', 'الفلزات', 'اللافلزات', 'أشباه الفلزات'], value: 0, on: k => { mode = k; apply(); } }],
    legend: [['#4a90d8', 'فلز'], ['#f0b43a', 'لافلز'], ['#4ab88a', 'شبه فلز'], ['#b07ae0', 'غاز نبيل']],
    quiz: [{ q: 'المس الفلزَّ السائلَ عندَ درجةِ حرارةِ الغرفة.', a: 'elHg' }, { q: 'المس شبهَ الفلزِّ الأكثرَ شيوعًا.', a: 'elSi' }, { q: 'المس غازًا نبيلًا يُستعمَلُ في أضواءِ الإعلانات.', a: 'elNe' }]
  };
}

/* ═════════ ص ١١٠–١١٣: المركبات: الصوديوم + الكلور ← ملح الطعام، والماء ═════════ */
export function compoundModel(api) {
  const root = new THREE.Group(); let t = 0, mode = 0, k = 0, run = false;
  const plate = mesh(new THREE.BoxGeometry(7, .2, 3), mat('#e8e4dc'), [0, -.1, 0]); root.add(plate);
  const Na = mat('#9aa6b4', { metalness: .8, roughness: .3 }), Cl = new THREE.MeshPhysicalMaterial({ color: '#b8d83a', transparent: true, opacity: .7, roughness: .2 }), NaCl = mat('#f8f8ff', { roughness: .2 });
  const A = new THREE.Group(); root.add(A);
  const na = mesh(new THREE.BoxGeometry(.8, .5, .6), Na, [-2.4, .3, 0]); A.add(na);
  const gas = new THREE.Group(); A.add(gas); for (let i = 0; i < 14; i++) gas.add(mesh(new THREE.SphereGeometry(.12, 12, 10), Cl, [2.4 + (Math.random() - .5) * 1.2, .4 + Math.random() * 1.2, (Math.random() - .5) * 1.2]));
  const salt = new THREE.Group(); A.add(salt); for (let i = 0; i < 27; i++) { const x = i % 3, y = Math.floor(i / 3) % 3, z = Math.floor(i / 9); salt.add(mesh(new THREE.SphereGeometry((x + y + z) % 2 ? .13 : .09, 14, 10), (x + y + z) % 2 ? Cl : Na, [(x - 1) * .28, .4 + y * .28, (z - 1) * .28])); }
  salt.scale.setScalar(0);
  const lA = label(A, 'صوديوم Na: فلزٌّ ليّنٌ نشط', [-2.4, 1.1, 0], .22, '#2a3a4a'), lB = label(A, 'كلور Cl: غازٌ سامٌّ أصفرُ مخضرّ', [2.4, 2, 0], .22, '#4a5a10'), lC = label(A, '', [0, 2.2, 0], .24, '#1a1a1a');
  // الماء
  const W = new THREE.Group(); root.add(W); W.visible = false;
  const Hm = mat('#f4f4f8', { roughness: .3 }), Om = mat('#e0402a', { roughness: .3 });
  const mk = (pos, kind) => { const g = new THREE.Group(); g.position.set(...pos); if (kind === 'H2') { g.add(mesh(new THREE.SphereGeometry(.22, 20, 14), Hm, [-.2, 0, 0])); g.add(mesh(new THREE.SphereGeometry(.22, 20, 14), Hm, [.2, 0, 0])); } else if (kind === 'O2') { g.add(mesh(new THREE.SphereGeometry(.32, 20, 14), Om, [-.28, 0, 0])); g.add(mesh(new THREE.SphereGeometry(.32, 20, 14), Om, [.28, 0, 0])); } else { g.add(mesh(new THREE.SphereGeometry(.32, 20, 14), Om, [0, 0, 0])); g.add(mesh(new THREE.SphereGeometry(.2, 20, 14), Hm, [-.3, .22, 0])); g.add(mesh(new THREE.SphereGeometry(.2, 20, 14), Hm, [.3, .22, 0])); } W.add(g); return g; };
  const r1 = mk([-2.8, .8, 0], 'H2'), r2 = mk([-2.8, 1.6, 0], 'H2'), r3 = mk([-1.3, 1.2, 0], 'O2'), p1 = mk([1.8, .8, 0], 'W'), p2 = mk([1.8, 1.7, 0], 'W');
  label(W, '2H₂  +  O₂', [-2, 2.5, 0], .3, '#1a1a1a'); label(W, '→', [0, 1.2, 0], .5, '#1a1a1a'); label(W, '2H₂O', [1.8, 2.5, 0], .3, '#1a1a1a');
  const lW = label(W, 'ذرّاتُ الهيدروجين: ٤ = ٤ ، ذرّاتُ الأكسجين: ٢ = ٢', [0, -.6, 1.4], .22, '#1a4a8a');
  function apply() { A.visible = mode === 0; W.visible = mode === 1; k = 0; run = false; salt.scale.setScalar(0); na.scale.setScalar(1); gas.visible = true; setTxt(lC, 'اضغطْ «تفاعل» لتكوينِ ملحِ الطعام'); }
  apply();
  return {
    root, get parts() { return mode === 0 ? [
      { id: 'na', name: 'الصوديوم (عنصر)', info: 'فلزٌّ ليّنٌ نشطٌ كيميائيًّا يتفاعلُ مع الماءِ بشدّة.', objs: [na], at: anchor(na, [0, .6, 0]) },
      { id: 'cl', name: 'الكلور (عنصر)', info: 'غازٌ سامٌّ لونُه أصفرُ مخضرٌّ يتفاعلُ مع الصوديومِ بشدّة.', objs: gas.children, at: anchor(root, [2.4, 1.6, 0]) },
      { id: 'salt', name: 'ملح الطعام NaCl (مركب)', info: 'كلوريدُ الصوديوم: مركّبٌ جديدٌ صفاتُه مختلفةٌ تمامًا عن صفاتِ الصوديومِ والكلور.', objs: salt.children, at: anchor(salt, [0, 1.4, 0]) }] : [
      { id: 'react', name: 'المواد المتفاعلة', info: 'جزيئانِ من الهيدروجين وجزيءٌ من الأكسجين.', objs: [...r1.children, ...r2.children, ...r3.children], at: anchor(W, [-2, 2, 0]) },
      { id: 'prod', name: 'المواد الناتجة', info: 'جزيئانِ من الماءِ H₂O؛ وعددُ الذرّاتِ متساوٍ في الطرفين فتبقى الكتلةُ ثابتة.', objs: [...p1.children, ...p2.children], at: anchor(W, [1.8, 2, 0]) }]; },
    update(dt) { t += dt; gas.children.forEach((g, i) => { g.position.y += Math.sin(t * 2 + i) * dt * .2; });
      if (run && mode === 0) { k = Math.min(1, k + dt * .4); na.scale.setScalar(1 - k); gas.children.forEach(g => g.position.lerp(V(0, .7, 0), dt * k)); gas.visible = k < .95; salt.scale.setScalar(k); salt.rotation.y += dt * .5; if (k >= 1) { run = false; setTxt(lC, 'تكوّنَ مركّبٌ جديد: ملحُ الطعام NaCl'); } }
      W.children.forEach((g, i) => { if (g.isGroup) g.rotation.y += dt * (.4 + i * .05); }); },
    cam: { pos: [0, 3, 7.4], target: [0, .9, 0] }, inpage: { pos: [0, 3, 7.8], target: [0, .9, 0] }, fit: .95,
    controls: [
      { type: 'seg', label: 'المثال', options: ['ملح الطعام', 'تكوّن الماء'], value: 0, on: v => { mode = v; apply(); api.refreshParts(); } },
      { type: 'button', label: '⚗️ تفاعل', on: () => { if (mode === 0) { k = 0; run = true; setTxt(lC, 'يتّحدُ الصوديومُ مع الكلور…'); } } }
    ],
    legend: [['#9aa6b4', 'صوديوم'], ['#b8d83a', 'كلور'], ['#e0402a', 'أكسجين'], ['#f4f4f8', 'هيدروجين']],
    quiz: [{ q: 'المس المركّبَ الناتج.', a: 'salt' }, { q: 'المس الفلزَّ النشط.', a: 'na' }]
  };
}

/* ═════════ ص ١٤٠–١٤١: أنواع الروافع الثلاثة ═════════ */
export function lever3Model(api) {
  const root = new THREE.Group(); let t = 0, type = 0, lift = 0, pushing = false;
  root.add(mesh(new THREE.BoxGeometry(8, .2, 3), mat('#fff', { map: noiseTexture('#d8c4a0', '#b8a07a', 1500) }), [0, -.1, 0]));
  const G = new THREE.Group(); root.add(G);
  const beam = mesh(new THREE.BoxGeometry(6, .14, .4), mat('#b8864a', { roughness: .6, map: noiseTexture('#c89a5a', '#a8783a', 900) })); G.add(beam);
  const fulcrum = mesh(new THREE.ConeGeometry(.35, .7, 3), mat('#5a6a7a', { metalness: .4 }), [0, .35, 0]); root.add(fulcrum);
  const load = mesh(new THREE.BoxGeometry(.7, .6, .6), mat('#c0392b', { roughness: .5 })); G.add(load);
  const hand = new THREE.Group(); G.add(hand); hand.add(mesh(new THREE.SphereGeometry(.2, 20, 14), mat('#e0b48a'), [0, .3, 0])); const arr = arrowTube([[0, 1.3, 0], [0, .55, 0]], .05, '#2a6ad8', .3); hand.add(arr);
  const lF = label(root, 'القوة المبذولة', [0, 0, 0], .22, '#1a4ab0'), lL = label(root, 'الحِمل (المقاومة)', [0, 0, 0], .22, '#9a1a10'), lP = label(root, 'نقطة الارتكاز', [0, -.25, 1], .22, '#2a3a4a');
  const st = label(root, '', [0, 3.2, 0], .28);
  const DEF = [
    { f: 0, l: -2.3, e: 2.7, n: 'النوع الأول: الارتكازُ بينَ القوّةِ والحِمل (أرجوحة الميزان)' },
    { f: -2.9, l: -1.6, e: 2.7, n: 'النوع الثاني: الحِملُ بينَ الارتكازِ والقوّة (عربة اليد)' },
    { f: -2.9, l: 2.6, e: -1.2, n: 'النوع الثالث: القوّةُ بينَ الارتكازِ والحِمل (الملقط)' }
  ];
  function apply() { const d = DEF[type]; fulcrum.position.x = d.f; G.position.set(d.f, .72, 0); beam.position.x = -d.f; load.position.set(d.l - d.f, .37, 0); hand.position.set(d.e - d.f, .07, 0); lift = 0; setTxt(st, d.n); }
  apply();
  return {
    root, parts: [
      { id: 'fulcrum', name: 'نقطة الارتكاز', info: 'المحورُ الذي يدورُ حولَه قضيبُ الرافعة.', objs: [fulcrum], at: anchor(fulcrum, [0, .5, .3]) },
      { id: 'load', name: 'الحِمل (المقاومة)', info: 'وزنُ الجسمِ الذي تحرّكُه الرافعة؛ والقوّةُ الناتجةُ تسمّى المقاومة.', objs: [load], at: anchor(load, [0, .5, 0]) },
      { id: 'effort', name: 'القوة المبذولة (الجهد)', info: 'القوّةُ التي أبذلُها على ذراعِ القوّة.', objs: hand.children.filter(o => o.isMesh), at: anchor(hand, [0, 1.5, 0]) }
    ],
    update(dt) { t += dt; if (pushing) lift = Math.min(1, lift + dt * .8); else lift = Math.max(0, lift - dt * .8); const d = DEF[type];
      // دوران القضيب حول نقطة الارتكاز
      const dir = type === 0 ? -1 : 1; G.rotation.z = dir * lift * .22 * (type === 0 ? -1 : 1) * (type === 2 ? -1 : 1);
      lF.position.copy(hand.getWorldPosition(V(0, 0, 0))).add(V(0, 1.7, 0)); lL.position.copy(load.getWorldPosition(V(0, 0, 0))).add(V(0, .7, 0)); lP.position.set(d.f, -.25, 1); arr.visible = true; },
    cam: { pos: [0, 2.6, 7.4], target: [0, .7, 0] }, inpage: { pos: [0, 2.4, 8], target: [0, .7, 0] }, fit: .95,
    controls: [
      { type: 'seg', label: 'نوع الرافعة', options: ['الأول', 'الثاني', 'الثالث'], value: 0, on: k => { type = k; apply(); } },
      { type: 'button', label: '✋ ابذلِ القوّة', toggle: true, on: v => { pushing = v; } }
    ],
    legend: [['#2a6ad8', 'اتجاه القوة المبذولة']],
    quiz: [{ q: 'المس نقطةَ الارتكاز.', a: 'fulcrum' }, { q: 'المس الحِمل.', a: 'load' }]
  };
}
