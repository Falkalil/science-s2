// مجسّمات العلوم – الصف الرابع – الجزء الثاني: المعادن والصخور والمياه الجوفية — مطابقة لأشكال الكتاب
import { THREE, mat, glass, mesh, tube, curve, anchor, V, Flow, clamp, lerp, noiseTexture, strataTexture, proxy, arrowTube } from './kit.js';
import { txt, setTxt } from './txt.js';
const TAU = Math.PI * 2;
const AR = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const label = (root, s, pos, size = .3, color = '#1a3a2a') => { const l = txt(s, size, color); l.position.set(...pos); root.add(l); return l; };
export function rockGeo(r = 1, seed = 1, detail = 2, amp = .22) {
  const g = new THREE.IcosahedronGeometry(r, detail); const p = g.attributes.position; let s = seed * 9301;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const map = new Map();
  for (let i = 0; i < p.count; i++) { const k = p.getX(i).toFixed(3) + ',' + p.getY(i).toFixed(3) + ',' + p.getZ(i).toFixed(3); if (!map.has(k)) map.set(k, 1 + (rnd() - .5) * 2 * amp); const f = map.get(k); p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f); }
  g.computeVertexNormals(); return g;
}
// نسيج حبيبات الصخر: حبيبات بألوان المعادن
function grainTex(cols, n = 1400, size = 10, bg = '#888') {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 256, 256);
  let s = 7; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(r() * cols.length)]; const w = size * (.4 + r()), h = size * (.3 + r() * .8); g.save(); g.translate(r() * 256, r() * 256); g.rotate(r() * TAU); g.fillRect(-w / 2, -h / 2, w, h); g.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function bandTex(cols, n = 14, wavy = .0) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d');
  for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.beginPath(); const y0 = i * 256 / n, y1 = (i + 1) * 256 / n + 1; g.moveTo(0, y0); for (let x = 0; x <= 128; x += 8) g.lineTo(x, y0 + Math.sin(x / 128 * TAU * 2 + i) * wavy * 20); for (let x = 128; x >= 0; x -= 8) g.lineTo(x, y1 + Math.sin(x / 128 * TAU * 2 + i + 1) * wavy * 20); g.fill(); }
  for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * .12})`; g.fillRect(Math.random() * 128, Math.random() * 256, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ═════════ ص ١٤–١٥: مقياس قساوة المعادن واختبار الخدش ═════════ */
export function mohsModel(api) {
  const root = new THREE.Group(); let t = 0, a = -1, b = -1, scratch = 0;
  root.add(mesh(new THREE.BoxGeometry(6.4, .25, 4.4), mat('#e9d3a6', { map: noiseTexture('#ecd8ae', '#d8bf8c', 1500) }), [0, -.13, 0]));
  const M = [
    ['talc', 'التلك', 1, '#eef0ea', 0, .5, 'أبيض', 'لؤلؤي', 'ألينُ المعادن، يُخدَشُ بالظفر.'],
    ['gyps', 'الجبس', 2, '#f4f1e8', .35, .3, 'أبيض', 'زجاجي', 'يُخدَشُ بالظفر.'],
    ['calc', 'الكالسيت', 3, '#f7f3ea', .7, .15, 'أبيض', 'زجاجي', 'يُخدَشُ بقطعةٍ نقديّةٍ نحاسيّة.'],
    ['fluo', 'الفلورايت', 4, '#9a6ad0', .8, .1, 'أبيض', 'زجاجي', 'يُخدَشُ بمسمارٍ حديدي.'],
    ['apat', 'الأباتيت', 5, '#4aa88a', .5, .25, 'أبيض', 'زجاجي', 'يُخدَشُ بنصلِ سكّين.'],
    ['feld', 'الفلسبار', 6, '#e8b4a0', .3, .35, 'أبيض', 'زجاجي', 'يخدشُ الزجاج.'],
    ['quar', 'الكوارتز', 7, '#efe6f4', .9, .05, 'أبيض', 'زجاجي', 'يخدشُ الزجاجَ والفولاذ.'],
    ['topa', 'التوباز', 8, '#7ab8e8', .9, .05, 'أبيض', 'زجاجي', 'له ألوانٌ مختلفةٌ منها الأزرق.'],
    ['coru', 'الكورندوم', 9, '#b8283a', .7, .15, 'أبيض', 'زجاجي', 'منه الياقوت الأحمر.'],
    ['diam', 'الألماس', 10, '#f6fbff', 1, 0, 'لا يترك', 'ماسي', 'أكثرُ المعادنِ قساوة؛ لا يخدشُه إلّا ألماسٌ مثلُه.']
  ];
  const S = M.map((m, i) => {
    const g = new THREE.Group(); g.position.set(2.4 - (i % 5) * 1.2, 0, i < 5 ? 1.1 : -1.1); root.add(g);
    g.add(mesh(new THREE.CylinderGeometry(.42, .46, .12, 28), mat('#fffaf0'), [0, .06, 0]));
    const geo = m[0] === 'fluo' ? new THREE.BoxGeometry(.5, .5, .5) : m[0] === 'diam' ? new THREE.OctahedronGeometry(.33) : m[0] === 'quar' || m[0] === 'topa' ? new THREE.CylinderGeometry(.16, .2, .7, 6) : rockGeo(.3, i + 3, 2, .18);
    const material = m[4] > .75 ? new THREE.MeshPhysicalMaterial({ color: m[3], roughness: .05, transmission: m[0] === 'diam' ? .9 : .45, thickness: .5, ior: m[0] === 'diam' ? 2.4 : 1.55, clearcoat: 1 }) : mat(m[3], { roughness: m[5] * 2 + .1, map: noiseTexture(m[3], '#00000022', 700) });
    const sp = mesh(geo, material, [0, .45, 0]); if (m[0] === 'fluo') sp.rotation.set(.6, .6, 0); if (m[0] === 'quar' || m[0] === 'topa') { sp.rotation.z = .25; sp.position.y = .5; const tip = mesh(new THREE.ConeGeometry(.16, .25, 6), material, [0, .47, 0]); sp.add(tip); }
    g.add(sp);
    const n = txt(AR(m[2]), .34, '#fff', 'rgba(180,90,20,.95)'); n.position.set(0, -.02, .75); g.add(n);
    return { m, g, sp };
  });
  // سهم القساوة
  label(root, 'تزدادُ القساوةُ من ١ إلى ١٠', [0, 2.05, -1.8], .24, '#8a2a10');
  const st = label(root, 'اخترْ معدنينِ لتجربةِ الخدش', [0, 2.5, -1.8], .3);
  const mark = mesh(new THREE.BoxGeometry(.32, .015, .05), mat('#ffffff', { roughness: 1 }), [0, 0, 0]); mark.visible = false; root.add(mark);
  function sel(k) {
    if (a < 0 || (a >= 0 && b >= 0)) { a = k; b = -1; } else if (k !== a) b = k;
    S.forEach((s, i) => s.g.position.y = (i === a || i === b) ? .25 : 0);
    if (b < 0) { setTxt(st, 'المعدنُ الأوّل: ' + S[a].m[1] + ' (' + AR(S[a].m[2]) + ') — اخترِ الثاني'); mark.visible = false; return; }
    const hi = S[a].m[2] > S[b].m[2] ? a : b, lo = hi === a ? b : a; scratch = 0;
    mark.visible = true; mark.position.set(S[lo].g.position.x, .78, S[lo].g.position.z + .1); mark.material.color.set('#ffffff');
    setTxt(st, S[hi].m[1] + ' (' + AR(S[hi].m[2]) + ') يخدشُ ' + S[lo].m[1] + ' (' + AR(S[lo].m[2]) + ')');
    api.toast('المعدنُ الأعلى رقمًا على المقياسِ يخدشُ المعدنَ الأقلَّ رقمًا، ولا يحدثُ العكس.');
  }
  const parts = S.map((s, i) => ({ id: s.m[0], name: s.m[1], info: 'القساوة: ' + AR(s.m[2]) + ' من ١٠. ' + s.m[8] + ' البريق: ' + s.m[7] + '. المخدش: ' + s.m[6] + '.', objs: [s.sp], at: anchor(s.g, i < 5 ? [0, -.05, 1.55] : [0, 1.25, 0]), onPick: () => sel(i) }));
  return {
    root, parts,
    update(dt) { t += dt; S.forEach((s, i) => { s.sp.rotation.y += dt * (i === a || i === b ? 1.4 : .3); }); if (mark.visible) { scratch = Math.min(1, scratch + dt); mark.scale.x = scratch; } },
    cam: { pos: [0, 5.2, 6.4], target: [0, .3, 0] }, inpage: { pos: [0, 4.6, 7.2], target: [0, .3, 0] }, fit: .95,
    controls: [
      { type: 'seg', label: 'جرّبْ خدشَ معدنٍ بآخر', options: ['التلك والجبس', 'الكالسيت والكوارتز', 'الكورندوم والألماس'], value: -1, on: k => { a = -1; b = -1; const P = [[0, 1], [2, 6], [8, 9]][k]; sel(P[0]); sel(P[1]); } },
      { type: 'button', label: '↺ إعادة', on: () => { a = b = -1; mark.visible = false; S.forEach(s => s.g.position.y = 0); setTxt(st, 'اخترْ معدنينِ لتجربةِ الخدش'); } }
    ],
    quiz: [{ q: 'المس أكثرَ المعادنِ قساوة.', a: 'diam' }, { q: 'المس ألينَ المعادن.', a: 'talc' }, { q: 'المس المعدنَ الذي قساوتُه ٧.', a: 'quar' }]
  };
}

/* ═════════ ص ١٦–١٧: أنواع الصخور: الناريّة والرسوبيّة والمتحوّلة ═════════ */
export function rocktypesModel(api) {
  const root = new THREE.Group(); let t = 0, mode = 0, cool = 0;
  // مقطع أرضي فيه بركان وماجما وطبقات رسوبية
  const base = new THREE.Group(); root.add(base);
  const strat = strataTexture([['#6a4a3a', 2], ['#9a7a5a', 1], ['#c8a878', 1], ['#a88a6a', 1], ['#d8c098', 1], ['#b89a72', 1]]);
  const block = mesh(new THREE.BoxGeometry(9, 2.6, 3), new THREE.MeshStandardMaterial({ map: strat, roughness: .95 }), [0, -1.3, 0]); base.add(block);
  // البركان
  const vg = new THREE.LatheGeometry([[0, 0], [2.3, 0], [1.6, .8], [.9, 1.9], [.45, 2.3], [.3, 2.25]].map(p => new THREE.Vector2(p[0], p[1])), 48);
  const volc = mesh(vg, mat('#fff', { map: noiseTexture('#8a6a52', '#5e4636', 2400), roughness: .95 }), [-2.4, 0, 0]); base.add(volc);
  // الماجما في الأعماق (حجرة)
  const magma = mesh(new THREE.SphereGeometry(.85, 32, 20), new THREE.MeshStandardMaterial({ color: '#ff5a10', emissive: '#ff3a00', emissiveIntensity: 1.2, roughness: .5 }), [-2.4, -1.75, 1.42]); magma.scale.set(1.3, .55, .16); base.add(magma);
  const pipe = tube([[-2.4, -1.35, 1.46], [-2.4, -.6, 1.46], [-2.4, -.05, 1.3], [-2.4, 1.2, .2], [-2.4, 2.28, 0]], .13, new THREE.MeshStandardMaterial({ color: '#ff6a1a', emissive: '#ff4000', emissiveIntensity: 1 }), 30, 10); base.add(pipe);
  const lava = tube([[-2.3, 2.28, .05], [-1.9, 1.9, .5], [-1.4, 1.1, .9], [-.8, .3, 1.2], [-.2, .08, 1.35]], .1, new THREE.MeshStandardMaterial({ color: '#ff7a20', emissive: '#ff4a00', emissiveIntensity: 1.1 }), 40, 8); base.add(lava);
  // صخور ناتجة
  const granite = mesh(rockGeo(.42, 3, 2, .16), mat('#fff', { map: grainTex(['#e8c8b8', '#2a2a2a', '#f4f0ea', '#c89a88'], 900, 14, '#d8b8a8'), roughness: .7 }), [-4.3, .45, 1]);
  const basalt = mesh(rockGeo(.38, 5, 2, .14), mat('#3a3a3c', { map: noiseTexture('#3c3c40', '#2a2a2c', 1200), roughness: .9 }), [-.4, .42, 1.2]);
  const pumice = mesh(rockGeo(.36, 8, 3, .2), mat('#cfcab8', { map: noiseTexture('#d8d2c0', '#8a8676', 3500, 256, 256, 3), roughness: 1 }), [.6, .4, 1.2]);
  // الرواسب والطبقات (يمين)
  const sed = new THREE.Group(); sed.position.set(2.9, 0, .2); base.add(sed);
  const layers = []; ['#d8c098', '#c8a070', '#e4d4b0', '#b88a5a'].forEach((c, i) => { const l = mesh(new THREE.BoxGeometry(2.6, .18, 2), mat(c, { map: noiseTexture(c, '#00000022', 1500, 256, 256, 2), roughness: 1 }), [0, .09 + i * .18, 0]); sed.add(l); layers.push(l); });
  const grains = new THREE.Group(); sed.add(grains); const GR = []; for (let i = 0; i < 40; i++) { const g = mesh(new THREE.SphereGeometry(.05 + Math.random() * .04, 6, 5), mat(['#c8a070', '#9a8a7a', '#e8dcc0', '#7a6a5a'][i % 4]), [(Math.random() - .5) * 2.2, 1 + Math.random() * 2, (Math.random() - .5) * 1.6]); grains.add(g); GR.push(g); }
  const sandstone = mesh(new THREE.BoxGeometry(.7, .45, .5), mat('#fff', { map: grainTex(['#e0c090', '#c8a070', '#f0dcb0'], 1600, 5, '#d8b888') }), [4.3, .3, 1.3]);
  const limestone = mesh(rockGeo(.32, 11, 2, .12), mat('#e8e2d0', { map: noiseTexture('#ece6d4', '#bdb6a2', 1500), roughness: .9 }), [3.4, .32, 1.35]);
  // الصخور المتحولة (عرض جانبي مع ضغط)
  const meta = new THREE.Group(); meta.position.set(0, 3.1, -.4); root.add(meta); meta.visible = false;
  const press = mesh(new THREE.BoxGeometry(2.2, .2, 1.4), mat('#8a95a0', { metalness: .6, roughness: .35 }), [0, 1.2, 0]); meta.add(press);
  const META = [['من الجرانيت إلى النايس', ['#e8c8b8', '#2a2a2a', '#f4f0ea'], '#d8b8a8'], ['من الحجر الجيري إلى الرخام', ['#f6f4ee', '#d8d4cc'], '#efece4'], ['من الحجر الرملي إلى الكوارتزيت', ['#f0e6d8', '#e0d0c0'], '#e8dccc']];
  let mk = 0; const before = mesh(new THREE.BoxGeometry(1.4, .9, 1), mat('#fff', { map: grainTex(META[0][1], 900, 14, META[0][2]) }), [0, .45, 0]); meta.add(before);
  const heat = []; for (let i = 0; i < 5; i++) { const f = mesh(new THREE.ConeGeometry(.12, .45, 10), new THREE.MeshStandardMaterial({ color: '#ff8a20', emissive: '#ff5a00', emissiveIntensity: 1, transparent: true, opacity: .85 }), [-.8 + i * .4, -.3, 0]); meta.add(f); heat.push(f); }
  const metaL = label(meta, '', [0, 1.75, 0], .26, '#5a2a8a');
  const flow = new Flow(base, '#ffb040', .06, 40); flow.rate = 8; flow.addPath(curve([[-2.4, -1.35, 1.5], [-2.4, -.05, 1.35], [-2.4, 1.2, .2], [-2.3, 2.28, .05], [-1.4, 1.1, .9], [-.3, .1, 1.3]]), .3);
  const st = label(root, '', [0, 4.9, 0], .3);
  function apply() {
    meta.visible = mode === 3; grains.visible = mode === 2;
    [granite, basalt, pumice].forEach(r => r.visible = mode !== 2 && mode !== 3 || mode === 0);
    [sandstone, limestone].forEach(r => r.visible = mode === 0 || mode === 2);
    flow.on = mode === 0 || mode === 1; if (!flow.on) flow.clear();
    setTxt(st, ['ثلاثةُ أنواعٍ من الصخور: ناريّة ورسوبيّة ومتحوّلة', 'الناريّة: تبردُ الماجما أو اللابة فتتكوّنُ صخورٌ ناريّة', 'الرسوبيّة: تتجمّعُ الرواسبُ طبقاتٍ ثم تتلاصق', 'المتحوّلة: حرارةٌ وضغطٌ مرتفعانِ يغيّرانِ الصخر'][mode]);
    if (mode === 3) setMeta(mk);
  }
  function setMeta(k) { mk = k; cool = 0; before.material.map = grainTex(META[k][1], 900, 14, META[k][2]); before.material.needsUpdate = true; setTxt(metaL, META[k][0]); }
  const parts = [
    { id: 'magma', name: 'الماجما', info: 'صخورٌ منصهرةٌ في باطنِ الأرض. إذا بردتْ ببطءٍ في الأعماقِ تكوّنتْ حبيباتٌ كبيرةٌ ونسيجٌ خشن (مثلُ الجرانيت).', objs: [magma, pipe], at: anchor(base, [-2.4, -1.2, 1.2]) },
    { id: 'lava', name: 'اللابة', info: 'الماجما عندما تخرجُ إلى سطحِ الأرضِ وتفقدُ الغازاتِ الموجودةَ فيها. تبردُ بسرعةٍ فيتكوّنُ نسيجٌ ناعم.', objs: [lava], at: anchor(base, [-1.3, 1.4, 1]) },
    { id: 'granite', name: 'الجرانيت (ناري)', info: 'يتكوّنُ في الأعماقِ بتبريدٍ بطيء؛ حبيباتُ معادنِه كبيرةٌ ونسيجُه خشن.', objs: [granite], at: anchor(root, [-4.3, 1, 1]) },
    { id: 'basalt', name: 'البازلت (ناري)', info: 'يتكوّنُ بسرعةٍ من تبريدِ اللابةِ المتدفّقةِ عبرَ فوّهةِ البركان؛ نسيجُه ناعم.', objs: [basalt], at: anchor(root, [-.7, 1.3, 1.2]) },
    { id: 'pumice', name: 'الخفاف (ناري)', info: 'صخرٌ ناريٌّ يتكوّنُ بسرعة، فيه فراغاتٌ كثيرةٌ من فقاعاتِ الغاز، لذا يطفو على الماء.', objs: [pumice], at: anchor(root, [.6, .9, 1.2]) },
    { id: 'layers', name: 'طبقات الرواسب', info: 'قطعٌ صغيرةٌ من فتاتِ الصخورِ والمعادنِ وبقايا النباتاتِ والأصدافِ تتجمّعُ طبقةً فوقَ طبقةٍ ثم تتلاصقُ فتكوّنُ الصخورَ الرسوبيّة.', objs: layers, at: anchor(sed, [0, 1.1, 0]) },
    { id: 'sandstone', name: 'الحجر الرملي (رسوبي)', info: 'يحتوي على معادنِ الكوارتزِ والفلسبار، وغالبًا ما يُستعملُ في البناء.', objs: [sandstone], at: anchor(root, [4.5, 1.3, 1.3]) },
    { id: 'limestone', name: 'الحجر الجيري (رسوبي)', info: 'صخرٌ رسوبيٌّ يُستخدَمُ في صناعةِ الطباشيرِ والأسمنت، ويتحوّلُ بالحرارةِ والضغطِ إلى رخام.', objs: [limestone], at: anchor(root, [3.2, .4, 1.45]) },
    { id: 'meta', name: 'الصخر المتحول', info: 'عندما تتعرّضُ الصخورُ لضغطٍ وحرارةٍ مرتفعينِ جدًّا تحتَ سطحِ الأرضِ تتغيّرُ وتنتجُ صخورٌ جديدةٌ لها خصائصُ مختلفة.', objs: [before, press], at: anchor(meta, [0, 1.5, .6]) }
  ];
  apply();
  const vis = o => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true; };
  parts.forEach(p => { if (!p.hidden && p.objs.length) p.hidden = () => !p.objs.some(vis); });
  return {
    root, get parts() { return mode === 3 ? parts : parts.filter(p => p.id !== 'meta'); },
    update(dt) { t += dt; flow.update(dt); magma.material.emissiveIntensity = 1 + Math.sin(t * 3) * .25; grains.children.forEach((g, i) => { g.position.y -= dt * (.4 + (i % 5) * .08); if (g.position.y < .8) g.position.y = 1 + Math.random() * 2; });
      if (mode === 3) { cool = Math.min(1, cool + dt * .25); press.position.y = 1.2 - cool * .25; before.scale.y = 1 - cool * .25; before.scale.x = 1 + cool * .12; heat.forEach((f, i) => { f.scale.y = .8 + Math.sin(t * 8 + i) * .25; }); if (cool > .95) { const k = mk; before.material.map = bandTex(k === 0 ? ['#2a2a2a', '#efe8e0', '#c8a898', '#f4f0ea'] : k === 1 ? ['#f8f6f2', '#e6e2da', '#ffffff'] : ['#efe4d6', '#e4d6c4'], k === 0 ? 16 : 6, k === 0 ? .6 : .2); before.material.needsUpdate = true; cool = 1.0001; } } },
    cam: { pos: [0, 4.2, 10], target: [0, .8, 0] }, inpage: { pos: [0, 3.2, 10.5], target: [0, .5, 0] }, fit: .92,
    controls: [
      { type: 'seg', label: 'نوع الصخور', options: ['الكل', 'نارية', 'رسوبية', 'متحولة'], value: 0, on: k => { mode = k; apply(); } },
      { type: 'seg', label: 'التحوّل (في وضع «متحولة»)', options: ['جرانيت ← نايس', 'جيري ← رخام', 'رملي ← كوارتزيت'], value: 0, on: k => { if (mode !== 3) { mode = 3; api.setControl(0, 3); apply(); } setMeta(k); } }
    ],
    legend: [['#ff5a10', 'صخورٌ منصهرة (ماجما/لابة)'], ['#c8a070', 'رواسب']],
    quiz: [{ q: 'المس صخرًا ناريًّا نسيجُه خشن.', a: 'granite' }, { q: 'المس الصخرَ الذي يطفو على الماء.', a: 'pumice' }, { q: 'المس طبقاتِ الرواسب.', a: 'layers' }]
  };
}

/* ═════════ ص ٢٥–٢٦: المياه الجوفية والبئر ═════════ */
export function wellModel(api) {
  const root = new THREE.Group(); let t = 0, pump = false, rain = true, lvl = .55;
  const W = 8, D = 3;
  // طبقات المقطع: تربة، رمل وحصى (خزان)، صخر صلب
  const rockM = mat('#6a5a50', { map: noiseTexture('#6e5e52', '#4a3e36', 2000), roughness: .95 });
  const bed = mesh(new THREE.BoxGeometry(W, 1, D), rockM, [0, -3.0, 0]); root.add(bed);
  const aqM = new THREE.MeshStandardMaterial({ map: noiseTexture('#c8a878', '#8a7050', 3000, 256, 256, 3), roughness: 1 });
  const aq = mesh(new THREE.BoxGeometry(W, 1.6, D), aqM, [0, -1.7, 0]); root.add(aq);
  const water = mesh(new THREE.BoxGeometry(W + .02, 1, D + .02), new THREE.MeshPhysicalMaterial({ color: '#2a7ad8', transparent: true, opacity: .45, roughness: .2 }), [0, -2, 0]); root.add(water);
  const soil = mesh(new THREE.BoxGeometry(W, .7, D), mat('#7a5232', { map: noiseTexture('#7c5434', '#5a3a22', 2500), roughness: 1 }), [0, -.55, 0]); root.add(soil);
  const grass = mesh(new THREE.BoxGeometry(W, .08, D), mat('#5a9a3a', { map: noiseTexture('#62a240', '#3e7a2a', 3000, 256, 256, 2) }), [0, -.16, 0]); root.add(grass);
  // شقوق
  const cracks = new THREE.Group(); root.add(cracks); [[-3, 0], [-1.2, .4], [2.2, -.3]].forEach(([x, z]) => cracks.add(tube([[x, -.9, z + 1.5], [x + .15, -1.3, z + 1.5], [x - .1, -1.8, z + 1.5]], .03, mat('#2a1a10'), 12, 6)));
  // البئر والمضخة
  const well = new THREE.Group(); well.position.set(1.8, 0, .4); root.add(well);
  const casing = mesh(new THREE.CylinderGeometry(.16, .16, 2.9, 20, 1, true), mat('#b8bcc4', { metalness: .7, roughness: .35, side: THREE.DoubleSide }), [0, -1.35, 0]); well.add(casing);
  const head = mesh(new THREE.BoxGeometry(.6, .6, .5), mat('#2a6ac0', { metalness: .3, roughness: .4 }), [0, .2, 0]); well.add(head);
  const spout = tube([[0, .35, 0], [.5, .45, 0], [.7, .25, 0]], .06, mat('#b8bcc4', { metalness: .7 }), 12, 8); well.add(spout);
  const tank = mesh(new THREE.CylinderGeometry(.45, .45, .6, 24), mat('#e8eef4', { roughness: .4 }), [1.2, .15, 0]); well.add(tank);
  const tankW = mesh(new THREE.CylinderGeometry(.42, .42, .01, 24), new THREE.MeshStandardMaterial({ color: '#3a8ae0' }), [1.2, -.12, 0]); well.add(tankW);
  // أشجار ونخيل بسيط
  const palm = new THREE.Group(); palm.position.set(-2.8, -.1, -.6); root.add(palm);
  palm.add(tube([[0, 0, 0], [.1, .8, 0], [.05, 1.6, 0]], .08, mat('#8a6a42', { roughness: .9 }), 12, 8));
  for (let i = 0; i < 7; i++) { const f = mesh(new THREE.ConeGeometry(.12, 1, 6), mat('#3e8a32'), [0, 1.6, 0]); f.rotation.z = Math.PI / 2.4; const h = new THREE.Group(); h.position.set(.05, 1.6, 0); h.rotation.y = i / 7 * TAU; f.position.set(.45, 0, 0); h.add(f); palm.add(h); }
  // المطر والتسرّب
  const drops = new Flow(root, '#5ab0ff', .05, 70); drops.rate = 8;
  [-3.4, -2, -.6, .8, 3.2].forEach(x => drops.addPath(curve([[x, 2.6, 0], [x, -.1, .2], [x + .1, -.9, .4], [x - .05, -1.6, .6]]), .35));
  const pumped = new Flow(well, '#3a8ae0', .05, 30); pumped.rate = 8; pumped.addPath(curve([[0, -2.6, 0], [0, -.5, 0], [0, .3, 0], [.5, .45, 0], [.75, .2, 0], [1.1, 0, 0]]), .7);
  const cl = new THREE.Group(); root.add(cl); for (let i = 0; i < 6; i++) { const c = mesh(new THREE.SphereGeometry(.45 + Math.random() * .2, 16, 12), new THREE.MeshStandardMaterial({ color: '#c8ced8', roughness: 1 }), [-2.5 + i * .55, 2.9 + Math.random() * .2, 0]); cl.add(c); }
  const st = label(root, '', [0, 3.9, 0], .28);
  label(root, 'تربة', [-4.6, -.55, 1.6], .22, '#5a3a20'); label(root, 'خزّانُ المياهِ الجوفيّة', [-3.6, -1.7, 1.6], .22, '#1a4a8a'); label(root, 'صخرٌ صلب', [-4.4, -3, 1.6], .22, '#3a2a20');
  function apply() { drops.on = rain; if (!rain) drops.clear(); cl.visible = rain; pumped.on = pump; if (!pump) pumped.clear(); setTxt(st, pump ? 'المضخّةُ تسحبُ المياهَ الجوفيّةَ إلى السطح' : rain ? 'يتسرّبُ ماءُ المطرِ عبرَ التربةِ والشقوقِ إلى أسفل' : 'يتجمّعُ الماءُ في الفراغاتِ فوقَ الصخرِ الصلب'); }
  apply();
  const parts = [
    { id: 'gw', name: 'المياه الجوفية', info: 'الماءُ المخزونُ في الفراغاتِ بينَ الصخورِ تحتَ سطحِ الأرض.', objs: [water, aq], at: anchor(root, [-1, -1.4, 1.6]) },
    { id: 'soil', name: 'التربة', info: 'يتخلّلُ ماءُ المطرِ التربة، فتستخدمُ النباتاتُ بعضَه، وما يتبقّى ينتقلُ إلى أسفل.', objs: [soil, grass], at: anchor(root, [-1.6, -.3, 1.6]) },
    { id: 'rock', name: 'الصخر الصلب', info: 'يصلُ الماءُ إلى صخرٍ صلبٍ فلا يستطيعُ النفاذَ منه، فيتجمّعُ في الفراغاتِ فوقَه.', objs: [bed], at: anchor(root, [0, -2.7, 1.6]) },
    { id: 'well', name: 'البئر', info: 'ثقبٌ يُحفَرُ في الأرضِ ليصلَ إلى المياهِ الجوفيّة.', objs: [casing], at: anchor(well, [0, -1, .3]) },
    { id: 'pump', name: 'المضخة', info: 'أغلبُ الآبارِ تحتاجُ إلى مضخّاتٍ ليصلَ الماءُ إلى السطح.', objs: [head, spout], at: anchor(well, [0, .7, 0]) },
    { id: 'tank', name: 'خزان الماء', info: 'يُخزَّنُ فيه الماءُ، ويجبُ تنقيتُه قبلَ الشربِ لأنّه قد يحتوي على بكتيريا أو موادَّ ضارّة.', objs: [tank], at: anchor(well, [1.2, .7, 0]) }
  ];
  return {
    root, parts,
    update(dt) { t += dt; drops.update(dt); pumped.update(dt); lvl = clamp(lvl + dt * ((rain ? .03 : 0) - (pump ? .05 : 0)), .2, 1); water.scale.y = lvl * 1.5; water.position.y = -2.5 + lvl * .75; tankW.position.y = pump ? Math.min(.4, tankW.position.y + dt * .05) : tankW.position.y; },
    cam: { pos: [0, 2.8, 9], target: [0, -.6, 0] }, inpage: { pos: [0, 2, 9.6], target: [0, -.6, 0] }, fit: .95,
    controls: [
      { type: 'button', label: '🌧 المطر', toggle: true, on: v => { rain = !v; apply(); } },
      { type: 'button', label: '⚙️ شغّلِ المضخّة', toggle: true, on: v => { pump = v; apply(); } }
    ],
    legend: [['#5ab0ff', 'ماءُ المطرِ المتسرّب'], ['#2a7ad8', 'المياهُ الجوفيّة']],
    quiz: [{ q: 'المس المكانَ الذي تُخزَّنُ فيه المياهُ الجوفيّة.', a: 'gw' }, { q: 'المس الطبقةَ التي لا ينفذُ منها الماء.', a: 'rock' }, { q: 'المس ما يسحبُ الماءَ إلى السطح.', a: 'pump' }]
  };
}
