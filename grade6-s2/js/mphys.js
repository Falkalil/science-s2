// مجسّمات فيزيائية مشتركة (الجزء الثاني – الصفوف العليا): السرعة على المنحدر، الكهرباء الساكنة، دوائر التوالي والتوازي، المغناطيس الكهربائي والمحرك والمولد
import { THREE, mat, glass, mesh, tube, curve, anchor, V, Flow, clamp, lerp, noiseTexture, arrowTube } from './kit.js';
import { txt, setTxt } from './txt.js';
const TAU = Math.PI * 2;
const AR = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const label = (root, s, pos, size = .3, color = '#1a3a2a') => { const l = txt(s, size, color); l.position.set(...pos); root.add(l); return l; };
const wood = () => mat('#fff', { map: noiseTexture('#c89a66', '#a87a48', 1800, 256, 256, 3), roughness: .8 });
function book(w, h, d, c) { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(w, h, d), mat(c, { roughness: .6 }), [0, 0, 0])); g.add(mesh(new THREE.BoxGeometry(w - .06, h - .04, d + .01), mat('#f4efe2', { roughness: .9 }), [.04, 0, 0])); return g; }

/* ═════════ السرعة: كرة على منحدر وساعة إيقاف ═════════ */
export function rampModel(api) {
  const root = new THREE.Group(); let t = 0, books = 3, run = false, x = 0, v = 0, time = 0, done = false;
  root.add(mesh(new THREE.BoxGeometry(9, .2, 3.4), wood(), [0, -.1, 0]));
  const stack = new THREE.Group(); stack.position.set(-3.4, 0, 0); root.add(stack);
  const cols = ['#c0392b', '#2a6ac0', '#2f8f4a', '#d8a020'];
  const B = cols.map((c, i) => { const b = book(1.4, .34, 1.9, c); b.position.y = .17 + i * .34; stack.add(b); return b; });
  const stopBook = book(1.4, .34, 1.9, '#8a4ac0'); stopBook.position.set(3.6, .17, 0); stopBook.rotation.y = Math.PI / 2; root.add(stopBook);
  const tubeG = new THREE.Group(); root.add(tubeG);
  const tubeM = new THREE.MeshStandardMaterial({ color: '#d8b888', roughness: .8, side: THREE.DoubleSide, transparent: true, opacity: .55 });
  let pipe = null, L = 6, ang = .2;
  const ball = mesh(new THREE.SphereGeometry(.16, 24, 16), new THREE.MeshPhysicalMaterial({ color: '#3ab0e0', roughness: .05, transmission: .5, thickness: .3, clearcoat: 1 }), [0, 0, 0]); root.add(ball);
  const watch = new THREE.Group(); watch.position.set(1.2, 2.6, -.8); root.add(watch);
  watch.add(mesh(new THREE.CylinderGeometry(.55, .55, .14, 40), mat('#222', { metalness: .4, roughness: .3 }), [0, 0, 0], [Math.PI / 2, 0, 0]));
  watch.add(mesh(new THREE.CylinderGeometry(.47, .47, .15, 40), mat('#f4f6f2'), [0, 0, .01], [Math.PI / 2, 0, 0]));
  watch.add(mesh(new THREE.CylinderGeometry(.08, .08, .2, 12), mat('#c8c8c8', { metalness: .8 }), [0, .65, 0]));
  const hand = mesh(new THREE.BoxGeometry(.03, .4, .02), mat('#c0392b'), [0, .18, .1]); const hp = new THREE.Group(); hp.position.z = .02; hp.add(hand); watch.add(hp);
  const tl = label(watch, '٠٫٠ ث', [0, -.85, 0], .3, '#1a1a1a');
  const st = label(root, '', [0, 3.8, 0], .3);
  function build() {
    if (pipe) { tubeG.remove(pipe); pipe.geometry.dispose(); }
    B.forEach((b, i) => b.visible = i < books);
    const h = books * .34; const x0 = -3.4, x1 = 3.0; L = Math.hypot(x1 - x0, h); ang = Math.atan2(h, x1 - x0);
    pipe = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, L, 24, 1, true), tubeM); pipe.position.set((x0 + x1) / 2, h / 2 + .22, 0); pipe.rotation.z = Math.PI / 2 - ang; tubeG.add(pipe);
    reset();
  }
  function pos(s) { const x0 = -3.4, h = books * .34; const k = s / L; return [x0 + (3.0 - x0) * k, h * (1 - k) + .22, 0]; }
  function reset() { run = false; x = 0; v = 0; time = 0; done = false; ball.position.set(...pos(0)); setTxt(tl, '٠٫٠ ث'); hp.rotation.z = 0; setTxt(st, 'ارتفاعُ المنحدر: ' + AR(books) + (books === 1 ? ' كتاب' : books === 2 ? ' كتابان' : ' كتب') + ' — اضغطْ «أطلقِ الكرة»'); }
  build();
  const parts = [
    { id: 'ball', name: 'الكرة الزجاجية', info: 'تتدحرجُ إلى أسفلِ المنحدرِ فيتغيّرُ موقعُها؛ إذن هي في حالةِ حركة.', objs: [ball], at: anchor(ball, [0, .4, 0]) },
    { id: 'ramp', name: 'المنحدر (الأنبوب)', info: 'كلّما زادَ ارتفاعُه زادتْ سرعةُ الكرةِ وقلَّ زمنُ وصولِها.', objs: [], at: anchor(root, [0, 1.4, 0]) },
    { id: 'watch', name: 'ساعة الإيقاف', info: 'تقيسُ الزمن. السرعة = المسافة ÷ الزمن.', objs: watch.children, at: anchor(watch, [0, .8, 0]) },
    { id: 'stop', name: 'الكتاب الرابع', info: 'تصطدمُ به الكرةُ فتتوقّف؛ وصوتُ الاصطدامِ يعني إيقافَ الساعة.', objs: stopBook.children, at: anchor(stopBook, [0, .5, 0]) }
  ];
  parts[1].objs = [pipe];
  return {
    root, parts,
    update(dt) { t += dt; if (run && !done) { const g = 9.8 * Math.sin(ang) * .55; v += g * dt * .6; x += v * dt; time += dt; if (x >= L) { x = L; done = true; run = false; const sp = L / time; setTxt(st, 'الزمن ' + AR(time.toFixed(1)) + ' ث — السرعة ≈ ' + AR((L * 10).toFixed(0)) + ' سم ÷ ' + AR(time.toFixed(1)) + ' ث = ' + AR((L * 10 / time).toFixed(0)) + ' سم/ث'); } ball.position.set(...pos(x)); ball.rotation.z -= v * dt / .16; setTxt(tl, AR(time.toFixed(1)) + ' ث'); hp.rotation.z = -time * 2; } parts[1].objs[0] = pipe; },
    cam: { pos: [0, 3.6, 8.4], target: [0, .8, 0] }, inpage: { pos: [0, 3, 9], target: [0, .7, 0] }, fit: .95,
    controls: [
      { type: 'seg', label: 'ارتفاع المنحدر (عدد الكتب)', options: ['كتاب', 'كتابان', '٣ كتب', '٤ كتب'], value: 2, on: k => { books = k + 1; build(); } },
      { type: 'button', label: '▶ أطلقِ الكرة', on: () => { reset(); run = true; } },
      { type: 'button', label: '↺ إعادة', on: () => reset() }
    ],
    quiz: [{ q: 'المس الأداةَ التي تقيسُ الزمن.', a: 'watch' }, { q: 'المس الجسمَ المتحرّك.', a: 'ball' }]
  };
}

/* ═════════ الكهرباء الساكنة: البالونان وقطعة الصوف ═════════ */
export function staticModel(api) {
  const root = new THREE.Group(); let t = 0, rubA = 0, rubB = 0, mode = 0;
  root.add(mesh(new THREE.BoxGeometry(8, .15, 3), mat('#e8e4dc'), [0, -.08, 0]));
  const bar = mesh(new THREE.CylinderGeometry(.05, .05, 6, 12), mat('#8a6a42'), [0, 4.4, 0], [0, 0, Math.PI / 2]); root.add(bar);
  function balloon(c, x) {
    const g = new THREE.Group(); g.position.set(x, 4.4, 0); root.add(g);
    const piv = new THREE.Group(); g.add(piv);
    const str = tube([[0, 0, 0], [0, -1.6, 0]], .012, mat('#fafafa'), 4, 4); piv.add(str);
    const b = mesh(new THREE.SphereGeometry(.55, 40, 28), new THREE.MeshPhysicalMaterial({ color: c, roughness: .25, clearcoat: 1, clearcoatRoughness: .1 }), [0, -2.25, 0]); b.scale.set(1, 1.2, 1); piv.add(b);
    piv.add(mesh(new THREE.ConeGeometry(.08, .14, 12), mat(c), [0, -1.6, 0], [Math.PI, 0, 0]));
    const chg = new THREE.Group(); b.add(chg); return { g, piv, b, chg };
  }
  const A = balloon('#e03a3a', -.9), Bb = balloon('#2a7ad8', .9);
  const wool = mesh(new THREE.BoxGeometry(1.1, .12, .8, 8, 2, 8), mat('#fff', { map: noiseTexture('#f2ead8', '#d8ccb0', 4000, 256, 256, 2), roughness: 1 }), [0, .06, 1]); root.add(wool);
  const wchg = new THREE.Group(); wool.add(wchg);
  const wall = mesh(new THREE.BoxGeometry(.3, 4.5, 3), mat('#efe6d0', { map: noiseTexture('#f2ead6', '#e0d6bc', 1500) }), [3.6, 2.25, 0]); root.add(wall); wall.visible = false;
  const signTex = (s, c) => { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'); g.fillStyle = c; g.beginPath(); g.arc(32, 32, 28, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 32, 35); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx; };
  const NEG = new THREE.SpriteMaterial({ map: signTex('−', '#2a5ad8'), depthTest: false }), POS = new THREE.SpriteMaterial({ map: signTex('+', '#d83a2a'), depthTest: false });
  function fill(grp, n, m, r = .6, y = 0) { grp.clear(); for (let i = 0; i < n; i++) { const s = new THREE.Sprite(m); const a = i * 2.4, h = ((i * .37) % 1 - .5) * 1.3; s.position.set(Math.cos(a) * r, h + y, Math.sin(a) * r); s.scale.setScalar(.22); grp.add(s); } }
  const st = label(root, '', [0, 5.3, 0], .28);
  function apply() {
    fill(A.chg, rubA ? 7 : 0, NEG); fill(Bb.chg, rubB ? 7 : 0, NEG); fill(wchg, (rubA + rubB) * 5, POS, .4, .15);
    wall.visible = mode === 1;
    setTxt(st, mode === 1 ? (rubA ? 'البالونُ السالبُ يلتصقُ بالجدار: تجاذبٌ معَ الشحناتِ الموجبة' : 'ادلكِ البالونَ الأحمرَ ثم قرّبْه من الجدار') : rubA && rubB ? 'شحنتانِ متشابهتان (سالبة وسالبة) ← تنافر' : rubA || rubB ? 'البالونُ المدلوكُ اكتسبَ شحناتٍ سالبةً من الصوف' : 'البالونانِ متعادلان: لا تجاذبَ ولا تنافر');
  }
  apply();
  const parts = [
    { id: 'ba', name: 'البالون الأحمر', info: 'عندَ دلكِه بالصوفِ تنتقلُ إليه شحناتٌ سالبةٌ فيصبحُ سالبَ الشحنة.', objs: [A.b], at: anchor(A.b, [0, .9, 0]) },
    { id: 'bb', name: 'البالون الأزرق', info: 'إذا دُلكَ هو الآخرُ اكتسبَ شحناتٍ سالبةً فيتنافرُ مع الأحمر.', objs: [Bb.b], at: anchor(Bb.b, [0, .9, 0]) },
    { id: 'wool', name: 'قطعة الصوف', info: 'تفقدُ شحناتٍ سالبةً عندَ الدلكِ فتصبحُ موجبة، فتجذبُ البالونات.', objs: [wool], at: anchor(wool, [0, .5, 0]) }
  ];
  return {
    root, parts,
    update(dt) { t += dt;
      let ta = 0, tb = 0; const wx = mode === 1;
      if (wx) { ta = rubA ? -.32 : 0; tb = 0; A.g.position.x = lerp(A.g.position.x, rubA ? 2.4 : -.9, dt * 2); }
      else { A.g.position.x = lerp(A.g.position.x, -.9, dt * 2); if (rubA && rubB) { ta = -.32; tb = .32; } }
      A.piv.rotation.z = lerp(A.piv.rotation.z, wx && rubA ? .02 : ta, dt * 3) + Math.sin(t * 1.3) * .002; Bb.piv.rotation.z = lerp(Bb.piv.rotation.z, tb, dt * 3) + Math.sin(t * 1.1 + 1) * .002;
      [A.chg, Bb.chg, wchg].forEach((g, i) => g.rotation.y += dt * (.5 + i * .2)); },
    cam: { pos: [0, 3, 8], target: [0, 2.3, 0] }, inpage: { pos: [0, 3, 8.6], target: [0, 2.3, 0] }, fit: .95,
    controls: [
      { type: 'button', label: '🧶 ادلكِ البالونَ الأحمر', on: () => { rubA = 1; apply(); } },
      { type: 'button', label: '🧶 ادلكِ البالونَ الأزرق', on: () => { rubB = 1; apply(); } },
      { type: 'seg', label: 'التجربة', options: ['بالونان', 'بالون وجدار'], value: 0, on: k => { mode = k; apply(); } },
      { type: 'button', label: '↺ تفريغ الشحنات', on: () => { rubA = rubB = 0; apply(); } }
    ],
    legend: [['#2a5ad8', 'شحنة سالبة (−)'], ['#d83a2a', 'شحنة موجبة (+)']],
    quiz: [{ q: 'المس الجسمَ الذي أصبحَ موجبَ الشحنةِ بعدَ الدلك.', a: 'wool' }, { q: 'المس بالونًا يكتسبُ شحناتٍ سالبةً عندَ دلكِه.', a: 'ba' }]
  };
}

/* ═════════ دوائر التوالي والتوازي ═════════ */
export function circuit2Model(api, variant = 0) {
  const root = new THREE.Group(); let t = 0, par = variant === 1, closed = true, out = -1;
  root.add(mesh(new THREE.BoxGeometry(8, .2, 5), wood(), [0, -.1, 0]));
  const wireM = mat('#d83a2a', { roughness: .4 }), wireB = mat('#222', { roughness: .4 });
  const bat = new THREE.Group(); bat.position.set(0, .35, 2); root.add(bat);
  bat.add(mesh(new THREE.CylinderGeometry(.3, .3, 1.5, 32), mat('#2a2a2a', { metalness: .4, roughness: .3 }), [0, 0, 0], [0, 0, Math.PI / 2]));
  bat.add(mesh(new THREE.CylinderGeometry(.31, .31, .6, 32), mat('#d8a020', { metalness: .4, roughness: .3 }), [-.45, 0, 0], [0, 0, Math.PI / 2]));
  bat.add(mesh(new THREE.CylinderGeometry(.1, .1, .12, 12), mat('#c8ced6', { metalness: .9 }), [-.81, 0, 0], [0, 0, Math.PI / 2]));
  label(bat, '+', [-.45, .5, 0], .3, '#b01818'); label(bat, '−', [.45, .5, 0], .3, '#222');
  const sw = new THREE.Group(); sw.position.set(2.8, .15, 2); root.add(sw); sw.add(mesh(new THREE.BoxGeometry(.9, .14, .6), mat('#8ac04a'), [0, 0, 0]));
  const lev = new THREE.Group(); lev.position.set(-.35, .1, 0); sw.add(lev); lev.add(mesh(new THREE.BoxGeometry(.75, .05, .08), mat('#c8ced6', { metalness: .9, roughness: .2 }), [.37, 0, 0]));
  function lamp(x, z) {
    const g = new THREE.Group(); g.position.set(x, .2, z); root.add(g);
    g.add(mesh(new THREE.BoxGeometry(.7, .2, .5), mat('#5a4a3a'), [0, 0, 0]));
    g.add(mesh(new THREE.CylinderGeometry(.18, .18, .3, 20), mat('#b8bcc4', { metalness: .8 }), [0, .25, 0]));
    const gl = mesh(new THREE.SphereGeometry(.42, 32, 24), glass('#fff8d0', .4), [0, .75, 0]); g.add(gl);
    const fil = tube([[-.1, .5, 0], [-.06, .72, 0], [0, .64, 0], [.06, .72, 0], [.1, .5, 0]], .014, mat('#6a4a2a'), 16, 6); g.add(fil);
    const halo = mesh(new THREE.SphereGeometry(.8, 24, 16), new THREE.MeshBasicMaterial({ color: '#ffe680', transparent: true, opacity: 0, depthWrite: false }), [0, .75, 0]); g.add(halo);
    const pl = new THREE.PointLight('#ffd870', 0, 6); pl.position.set(0, .9, 0); g.add(pl);
    return { g, gl, fil, halo, pl, on: 0 };
  }
  const L1 = lamp(-1.6, -1.2), L2 = lamp(1.6, -1.2);
  const wires = new THREE.Group(); root.add(wires);
  const flow = new Flow(root, '#ffe040', .06, 90); flow.rate = 8;
  const st = label(root, '', [0, 3.2, 0], .28);
  function build() {
    wires.clear(); flow.paths = []; flow.clear();
    const w = (pts, m = wireM) => wires.add(tube(pts, .04, m, 30, 8));
    if (!par) { // توالٍ: البطارية → المفتاح → م٢ → م١ → البطارية
      w([[.8, .35, 2], [2.35, .2, 2]]); w([[3.2, .2, 2], [3.6, .2, 2], [3.6, .2, -1.2], [1.95, .3, -1.2]]); w([[1.25, .3, -1.2], [-1.25, .3, -1.2]], wireB); w([[-1.95, .3, -1.2], [-3.6, .2, -1.2], [-3.6, .2, 2], [-.8, .35, 2]], wireB);
      flow.addPath(curve([[.8, .4, 2], [3.6, .25, 2], [3.6, .25, -1.2], [1.6, .35, -1.2], [-1.6, .35, -1.2], [-3.6, .25, -1.2], [-3.6, .25, 2], [-.8, .4, 2]]), .22);
    } else { // توازٍ: فرعان
      w([[.8, .35, 2], [2.35, .2, 2]]); w([[3.2, .2, 2], [3.6, .2, 2], [3.6, .2, -2.2], [-3.6, .2, -2.2]]); w([[1.6, .2, -2.2], [1.6, .3, -1.45]]); w([[-1.6, .2, -2.2], [-1.6, .3, -1.45]]);
      w([[1.6, .3, -.95], [1.6, .2, .4], [-3.2, .2, .4]], wireB); w([[-1.6, .3, -.95], [-1.6, .2, .4]], wireB); w([[-3.2, .2, .4], [-3.2, .2, 2], [-.8, .35, 2]], wireB);
      flow.addPath(curve([[.8, .4, 2], [3.6, .25, 2], [3.6, .25, -2.2], [1.6, .25, -2.2], [1.6, .4, -1.2], [1.6, .25, .4], [-3.2, .25, .4], [-3.2, .25, 2], [-.8, .4, 2]]), .22, 1);
      flow.addPath(curve([[.8, .4, 2], [3.6, .25, 2], [3.6, .25, -2.2], [-1.6, .25, -2.2], [-1.6, .4, -1.2], [-1.6, .25, .4], [-3.2, .25, .4], [-3.2, .25, 2], [-.8, .4, 2]]), .22, 1);
    }
    apply();
  }
  function apply() {
    L1.g.visible = out !== 0; L2.g.visible = out !== 1;
    const path1 = closed && out !== 0, path2 = closed && out !== 1;
    if (!par) { const on = closed && out < 0; L1.on = L2.on = on ? .55 : 0; flow.on = on; }
    else { L1.on = path1 && out !== 0 ? 1 : 0; L2.on = path2 && out !== 1 ? 1 : 0; flow.on = closed; if (flow.paths.length === 2) { flow.paths[0].weight = L2.on ? 1 : 0.0001; flow.paths[1].weight = L1.on ? 1 : 0.0001; } }
    if (!flow.on) flow.clear(); lev.rotation.z = closed ? 0 : .6;
    setTxt(st, !closed ? 'المفتاحُ مفتوح: الدائرةُ مفتوحةٌ فلا يسري التيّار' : !par ? (out < 0 ? 'دائرةُ توالٍ: مسارٌ واحدٌ يمرُّ بالمصباحين' : 'توالٍ: نُزعَ مصباحٌ فانفتحتِ الدائرةُ وانطفأَ الآخر') : (out < 0 ? 'دائرةُ توازٍ: يتفرّعُ التيّارُ في مسارين' : 'توازٍ: نُزعَ مصباحٌ وبقيَ الآخرُ مضيئًا'));
  }
  build();
  const parts = [
    { id: 'battery', name: 'البطارية (مصدر الطاقة)', info: 'توفّرُ الطاقةَ اللازمةَ لتحريكِ الشحناتِ الكهربائيّةِ في الدائرة.', objs: bat.children.filter(o => o.isMesh), at: anchor(bat, [0, .8, 0]) },
    { id: 'switch', name: 'المفتاح الكهربائي', info: 'يغلقُ الدائرةَ فيسري التيّار، أو يفتحُها فينقطع.', objs: [...sw.children.filter(o => o.isMesh), ...lev.children], at: anchor(sw, [0, .6, 0]) },
    { id: 'lamp1', name: 'المصباح ١ (مقاومة)', info: 'جهازٌ يزوّدُه المصدرُ بالطاقةِ فيحوّلُها إلى ضوء.', objs: [L1.gl], at: anchor(L1.g, [0, 1.5, 0]) },
    { id: 'lamp2', name: 'المصباح ٢ (مقاومة)', info: 'جهازٌ يزوّدُه المصدرُ بالطاقةِ فيحوّلُها إلى ضوء.', objs: [L2.gl], at: anchor(L2.g, [0, 1.5, 0]) },
    { id: 'wires', name: 'أسلاك التوصيل', info: 'تنقلُ الشحناتِ الكهربائيّةَ من المصدرِ وإليه.', objs: wires.children, at: anchor(root, [-3.6, .7, 0]) }
  ];
  return {
    root, get parts() { parts[4].objs = wires.children; return parts; },
    update(dt, tt) { t += dt; flow.update(dt); [L1, L2].forEach(L => { L.halo.material.opacity = L.on * (.25 + Math.sin(tt * 40) * .02); L.pl.intensity = L.on * 3; L.fil.material.emissive.set(L.on ? '#ffb020' : '#000000'); L.fil.material.emissiveIntensity = L.on * 2; }); },
    cam: { pos: [0, 5.6, 6.8], target: [0, .3, 0] }, inpage: { pos: [0, 6, 5], target: [0, .2, 0] }, fit: .95,
    controls: [
      { type: 'seg', label: 'نوع الدائرة', options: ['توالٍ', 'توازٍ'], value: par ? 1 : 0, on: k => { par = k === 1; out = -1; api.setControl(2, 0); build(); } },
      { type: 'button', label: '🔌 افتحْ/أغلقِ المفتاح', on: () => { closed = !closed; apply(); } },
      { type: 'seg', label: 'انزعْ مصباحًا', options: ['لا شيء', 'المصباح ١', 'المصباح ٢'], value: 0, on: k => { out = k - 1; apply(); } }
    ],
    legend: [['#ffe040', 'التيّار الكهربائي']],
    quiz: [{ q: 'المس مصدرَ الطاقةِ في الدائرة.', a: 'battery' }, { q: 'المس الجزءَ الذي يفتحُ الدائرةَ ويغلقُها.', a: 'switch' }]
  };
}

/* ═════════ المغناطيس الكهربائي والمحرك والمولد ═════════ */
export function emagnetModel(api) {
  const root = new THREE.Group(); let t = 0, mode = 0, turns = 1, cells = 1, on = true, rot = 0;
  root.add(mesh(new THREE.BoxGeometry(6.6, .2, 4.2), wood(), [0, -.1, 0]));
  // ١) المغناطيس الكهربائي
  const em = new THREE.Group(); root.add(em);
  const nail = new THREE.Group(); nail.position.set(-1, .5, 0); em.add(nail);
  nail.add(mesh(new THREE.CylinderGeometry(.09, .09, 3, 16), mat('#9aa2ac', { metalness: .9, roughness: .3 }), [0, 0, 0], [0, 0, Math.PI / 2]));
  nail.add(mesh(new THREE.CylinderGeometry(.22, .22, .08, 20), mat('#9aa2ac', { metalness: .9, roughness: .3 }), [-1.52, 0, 0], [0, 0, Math.PI / 2]));
  nail.add(mesh(new THREE.ConeGeometry(.09, .3, 16), mat('#9aa2ac', { metalness: .9, roughness: .3 }), [1.64, 0, 0], [0, 0, -Math.PI / 2]));
  const coil = new THREE.Group(); nail.add(coil); const cu = mat('#c8742a', { metalness: .8, roughness: .3 });
  function buildCoil() { coil.clear(); const n = turns === 1 ? 10 : 22, len = 2.2; const pts = []; for (let i = 0; i <= n * 24; i++) { const a = i / 24 * TAU, x = -len / 2 + len * i / (n * 24); pts.push(V(x, Math.cos(a) * .16, Math.sin(a) * .16)); } coil.add(tube(pts, .025, cu, n * 24, 6)); }
  buildCoil();
  const cellsG = new THREE.Group(); cellsG.position.set(-1, .35, 1.6); em.add(cellsG);
  function buildCells() { cellsG.clear(); for (let i = 0; i < cells; i++) { const c = new THREE.Group(); c.position.x = (i - (cells - 1) / 2) * 1.6; cellsG.add(c); c.add(mesh(new THREE.CylinderGeometry(.28, .28, 1.4, 28), mat('#2a2a2a', { metalness: .4, roughness: .3 }), [0, 0, 0], [0, 0, Math.PI / 2])); c.add(mesh(new THREE.CylinderGeometry(.29, .29, .5, 28), mat('#d8a020', { metalness: .4 }), [-.45, 0, 0], [0, 0, Math.PI / 2])); } }
  buildCells();
  em.add(tube([[-2.1, .5, 0], [-2.4, .3, .8], [-2.2, .35, 1.6]], .03, mat('#d83a2a'), 16, 6)); em.add(tube([[.1, .5, 0], [.5, .3, .8], [.4, .35, 1.6]], .03, mat('#222'), 16, 6));
  const clips = []; for (let i = 0; i < 14; i++) { const c = mesh(new THREE.TorusGeometry(.12, .02, 6, 16, Math.PI * 1.6), mat('#c8ced6', { metalness: .9, roughness: .25 }), [1.8 + (i % 4) * .3, .05, -1.3 + Math.floor(i / 4) * .35], [Math.PI / 2, 0, i]); c.userData.home = c.position.clone(); em.add(c); clips.push(c); }
  const field = new THREE.Group(); nail.add(field);
  for (let k = 0; k < 6; k++) { const r = .45 + k * .18; const pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI; pts.push(V(Math.cos(a) * (1.4 + k * .25), Math.sin(a) * r, 0)); } const ln = tube(pts, .012, new THREE.MeshBasicMaterial({ color: '#4ac0ff', transparent: true, opacity: .5 }), 40, 4); field.add(ln); const l2 = ln.clone(); l2.rotation.x = Math.PI; field.add(l2); }
  // ٢) المحرك/المولد
  const mo = new THREE.Group(); root.add(mo); mo.visible = false;
  const mag = (c, x) => { const g = new THREE.Group(); g.position.set(x, 1.1, 0); g.add(mesh(new THREE.BoxGeometry(.6, 1.6, 1.2), mat(c, { roughness: .4 }), [0, 0, 0])); mo.add(g); return g; };
  const MN = mag('#d83a2a', -1.6), MS = mag('#2a6ad8', 1.6); label(MN, 'N', [0, 1.05, 0], .35, '#b01818'); label(MS, 'S', [0, 1.05, 0], .35, '#1a4ab0');
  const axle = new THREE.Group(); axle.position.set(0, 1.1, 0); mo.add(axle);
  axle.add(mesh(new THREE.CylinderGeometry(.05, .05, 3.4, 12), mat('#c8ced6', { metalness: .9 }), [0, 0, 0], [Math.PI / 2, 0, 0]));
  const loop = tube([[0, .7, -.5], [-0, .7, .5], [0, -.7, .5], [0, -.7, -.5], [0, .7, -.5]].map(p => [p[0], p[1], p[2]]), .05, cu, 40, 8); loop.rotation.y = Math.PI / 2; axle.add(loop);
  const loop2 = tube([[-.9, .7, 0], [.9, .7, 0], [.9, -.7, 0], [-.9, -.7, 0], [-.9, .7, 0]], .05, cu, 40, 8); axle.add(loop2); loop.visible = false;
  const wheel = mesh(new THREE.CylinderGeometry(.5, .5, .1, 30), mat('#3a3a3a'), [0, 0, 1.7], [Math.PI / 2, 0, 0]); axle.add(wheel); for (let i = 0; i < 4; i++) wheel.add(mesh(new THREE.BoxGeometry(.9, .04, .08), mat('#e0e0e0'), [0, .06, 0], [0, i * Math.PI / 4, 0]));
  const bulbM = mesh(new THREE.SphereGeometry(.3, 24, 18), glass('#fff8d0', .4), [2.8, .5, 1.4]); mo.add(bulbM); const halo = mesh(new THREE.SphereGeometry(.6, 20, 14), new THREE.MeshBasicMaterial({ color: '#ffe680', transparent: true, opacity: 0, depthWrite: false }), [2.8, .5, 1.4]); mo.add(halo);
  const mbat = new THREE.Group(); mbat.position.set(-2.8, .3, 1.4); mo.add(mbat); mbat.add(mesh(new THREE.CylinderGeometry(.26, .26, 1.2, 24), mat('#2a2a2a'), [0, 0, 0], [0, 0, Math.PI / 2])); mbat.add(mesh(new THREE.CylinderGeometry(.27, .27, .4, 24), mat('#d8a020'), [-.4, 0, 0], [0, 0, Math.PI / 2]));
  const st = label(root, '', [0, 3.6, 0], .28);
  function strength() { return on ? turns * cells : 0; }
  function apply() {
    em.visible = mode === 0; mo.visible = mode > 0; bulbM.visible = halo.visible = mode === 2; mbat.visible = mode === 1;
    field.visible = mode === 0 && on; field.scale.setScalar(.8 + strength() * .18); field.children.forEach(c => c.material.opacity = .25 + strength() * .1);
    if (mode === 0) setTxt(st, !on ? 'التيّارُ مفصول: لا مجالَ مغناطيسيًّا فتسقطُ المشابك' : 'مغناطيسٌ كهربائيّ — اللفّات: ' + (turns === 1 ? 'قليلة' : 'كثيرة') + '، البطاريّات: ' + AR(cells) + ' ← يجذبُ ' + AR(Math.min(14, strength() * 3)) + ' مشابك');
    else setTxt(st, mode === 1 ? 'المحرّك: طاقةٌ كهربائيّة ← طاقةٌ حركيّة (يدورُ الملفّ)' : 'المولّد: أدرِ الملفَّ بينَ القطبين ← طاقةٌ كهربائيّة (يضيءُ المصباح)');
    api.refreshParts && api.refreshParts();
  }
  apply();
  const parts = [
    { id: 'coil', name: 'الملف السلكي', info: 'سلكٌ ملفوفٌ يمرُّ فيه تيّارٌ فينشأُ حولَه مجالٌ مغناطيسي؛ وكلّما زادتِ اللفّاتُ زادتْ قوّتُه.', objs: coil.children, at: anchor(nail, [0, .5, 0]) },
    { id: 'core', name: 'قلب الحديد (المسمار)', info: 'يركّزُ خطوطَ المجالِ المغناطيسيِّ فيقوّي المغناطيسَ الكهربائي.', objs: nail.children.filter(o => o.isMesh), at: anchor(nail, [1.6, .4, 0]) },
    { id: 'cell', name: 'البطارية', info: 'مصدرُ التيّار؛ زيادةُ البطاريّاتِ تزيدُ شدّةَ التيّارِ فتقوى المغناطيسيّة.', objs: [], at: anchor(cellsG, [0, .6, 0]), hidden: () => mode !== 0 },
    { id: 'magnets', name: 'قطبا المغناطيس', info: 'في المحرّكِ يتجاذبُ الملفُّ ويتنافرُ معهما فيدور، وفي المولّدِ يولّدُ دورانُ الملفِّ بينَهما تيّارًا.', objs: [...MN.children, ...MS.children].filter(o => o.isMesh), at: anchor(mo, [0, 2.3, 0]) },
    { id: 'axle', name: 'محور الدوران', info: 'قضيبٌ حرُّ الدوران يتّصلُ عادةً بعجلةٍ أو تروس.', objs: [wheel], at: anchor(axle, [0, 0, 2.2]) }
  ];
  const vis = o => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true; };
  parts.forEach(p => { if (!p.hidden && p.objs.length) p.hidden = () => !p.objs.some(vis); });
  return {
    root, get parts() { parts[2].objs = cellsG.children.flatMap(c => c.children); return mode === 0 ? parts.slice(0, 3) : parts.slice(3); },
    update(dt) { t += dt; const n = Math.min(14, strength() * 3);
      clips.forEach((c, i) => { const tgt = i < n ? V(.62 + (i % 3) * .12, .5 - .12 - Math.floor(i / 3) * .16, (i % 2 ? .1 : -.1)) : c.userData.home; c.position.lerp(tgt, Math.min(1, dt * 4)); });
      if (mode === 1) { rot += dt * 3; } else if (mode === 2) { rot += dt * 2.2; halo.material.opacity = .25 + Math.abs(Math.sin(rot)) * .2; }
      axle.rotation.z = rot; },
    cam: { pos: [0, 3.6, 7.6], target: [0, .8, 0] }, inpage: { pos: [0, 3.4, 8], target: [0, .8, 0] }, fit: .95,
    controls: [
      { type: 'seg', label: 'الجهاز', options: ['مغناطيس كهربائي', 'محرك كهربائي', 'مولد كهربائي'], value: 0, on: k => { mode = k; apply(); } },
      { type: 'seg', label: 'عدد اللفات', options: ['قليلة', 'كثيرة'], value: 0, on: k => { turns = k + 1; buildCoil(); apply(); } },
      { type: 'seg', label: 'عدد البطاريات', options: ['١', '٢'], value: 0, on: k => { cells = k + 1; buildCells(); apply(); } },
      { type: 'button', label: '🔌 افصلْ/صِلِ التيّار', on: () => { on = !on; apply(); } }
    ],
    legend: [['#4ac0ff', 'خطوط المجال المغناطيسي'], ['#c8742a', 'سلك نحاسي']],
    quiz: [{ q: 'المس الجزءَ الذي يركّزُ المجالَ المغناطيسي.', a: 'core' }, { q: 'المس الملفَّ السلكي.', a: 'coil' }]
  };
}
