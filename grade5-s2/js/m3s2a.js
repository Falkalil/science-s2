// مجسّمات العلوم – الصف الثالث – الجزء الثاني (أ): الطقس والمناخ والمادة
import { THREE, mat, glass, mesh, tube, curve, anchor, V, Flow, clamp, lerp, ease, noiseTexture, cloud, arrowTube, terrain, strataTexture, proxy, smooth, fbm, pine, tree, house } from './kit.js';
import { txt, setTxt } from './txt.js';
const TAU = Math.PI * 2;
const AR = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
export const ground = (r = 4, c1 = '#cfe3a8', c2 = '#a9c97f') => mesh(new THREE.CylinderGeometry(r, r + .15, .3, 64), mat('#fff', { map: noiseTexture(c1, c2, 2500) }), [0, -.15, 0]);
export const label = (root, s, pos, size = .3, color = '#1a3a2a') => { const l = txt(s, size, color); l.position.set(...pos); root.add(l); return l; };
const glow = (r, c, o = .35) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false })); m.userData.glow = true; return m; };

/* ───────── ص ١٦–١٧: أدوات قياس الطقس ───────── */
export function wxtoolsModel(api) {
  const root = new THREE.Group(); root.add(ground(4.6, '#d9e8c0', '#b9d39a'));
  const metal = mat('#c9ced6', { metalness: .8, roughness: .28 }), dark = mat('#2a2f36', { metalness: .4, roughness: .4 });
  // الترمومتر
  const th = new THREE.Group(); th.position.set(-3, 0, .6); root.add(th);
  th.add(mesh(new THREE.BoxGeometry(.7, 3.2, .12), mat('#f4f7fb'), [0, 1.7, -.08]));
  th.add(mesh(new THREE.CylinderGeometry(.11, .11, 2.8, 20), glass('#e8f4ff', .45), [0, 1.75, 0]));
  th.add(mesh(new THREE.SphereGeometry(.2, 20, 14), mat('#d42020', { roughness: .25 }), [0, .3, 0]));
  const liq = mesh(new THREE.CylinderGeometry(.06, .06, 1, 14), mat('#d42020', { roughness: .25, emissive: '#7a0000', emissiveIntensity: .2 }), [0, .4, 0]); th.add(liq);
  for (let i = 0; i <= 10; i++) th.add(mesh(new THREE.BoxGeometry(i % 2 ? .12 : .22, .015, .02), dark, [.22, .55 + i * .24, 0]));
  const thL = label(th, '', [0, 3.6, 0], .3, '#b01818');
  // مقياس المطر
  const rg = new THREE.Group(); rg.position.set(-1.2, 0, -.8); root.add(rg);
  rg.add(mesh(new THREE.CylinderGeometry(.42, .42, 2.2, 32, 1, true), glass('#dfefff', .35, { side: THREE.DoubleSide }), [0, 1.1, 0]));
  rg.add(mesh(new THREE.CylinderGeometry(.42, .42, .04, 32), mat('#aab'), [0, 0, 0]));
  rg.add(mesh(new THREE.ConeGeometry(.5, .35, 32, 1, true), metal, [0, 2.35, 0], [Math.PI, 0, 0]));
  const water = mesh(new THREE.CylinderGeometry(.39, .39, 1, 32), glass('#3a8fe0', .7), [0, .2, 0]); water.scale.y = .3; rg.add(water);
  for (let i = 1; i <= 8; i++) rg.add(mesh(new THREE.BoxGeometry(.14, .015, .02), dark, [0, i * .25, .43]));
  // دوّارة الرياح
  const wv = new THREE.Group(); wv.position.set(.8, 0, .4); root.add(wv);
  wv.add(mesh(new THREE.CylinderGeometry(.05, .07, 3.4, 12), mat('#4a7a6a', { metalness: .5, roughness: .4 }), [0, 1.7, 0]));
  wv.add(mesh(new THREE.SphereGeometry(.16, 20, 14), dark, [0, 2.8, 0]));
  const dirs = [['ش', 0], ['ج', Math.PI], ['ق', Math.PI / 2], ['غ', -Math.PI / 2]];
  for (const [n, a] of dirs) { const g = new THREE.Group(); g.position.y = 2.95; g.rotation.y = a; g.add(mesh(new THREE.CylinderGeometry(.02, .02, .9, 8), mat('#4a7a6a'), [0, 0, .45], [Math.PI / 2, 0, 0])); wv.add(g); const l = txt(n, .22, '#2a5a4a'); l.position.set(Math.sin(a) * 1, 2.95, Math.cos(a) * 1); wv.add(l); }
  const arrow = new THREE.Group(); arrow.position.y = 3.3; wv.add(arrow);
  const am = mat('#5f9a8a', { metalness: .6, roughness: .35 });
  arrow.add(mesh(new THREE.CylinderGeometry(.03, .03, 1.8, 8), am, [0, 0, 0], [0, 0, Math.PI / 2]));
  arrow.add(mesh(new THREE.ConeGeometry(.12, .35, 12), am, [-1, 0, 0], [0, 0, Math.PI / 2]));
  arrow.add(mesh(new THREE.BoxGeometry(.45, .35, .02), am, [.75, 0, 0]));
  // الأنيمومتر
  const an = new THREE.Group(); an.position.set(2.7, 0, -.6); root.add(an);
  an.add(mesh(new THREE.BoxGeometry(.55, 1.6, .3), dark, [0, .8, 0]));
  an.add(mesh(new THREE.BoxGeometry(.4, .32, .02), mat('#c8d8a8', { emissive: '#4a5a2a', emissiveIntensity: .3 }), [0, 1.2, .16]));
  const spdL = label(an, '', [0, 1.2, .3], .2, '#1a2a0a');
  an.add(mesh(new THREE.CylinderGeometry(.04, .04, .8, 10), metal, [0, 2, 0]));
  const cups = new THREE.Group(); cups.position.y = 2.4; an.add(cups);
  for (let i = 0; i < 3; i++) { const g = new THREE.Group(); g.rotation.y = i / 3 * TAU; g.add(mesh(new THREE.CylinderGeometry(.02, .02, .8, 8), metal, [.4, 0, 0], [0, 0, Math.PI / 2])); const c = mesh(new THREE.SphereGeometry(.22, 20, 12, 0, TAU, 0, Math.PI / 2), mat('#1a1a1a', { side: THREE.DoubleSide, roughness: .3 }), [.82, 0, 0], [0, 0, Math.PI / 2]); g.add(c); cups.add(g); }
  // البارومتر
  const ba = new THREE.Group(); ba.position.set(2.4, 1.4, 1.6); ba.rotation.y = -.35; root.add(ba);
  ba.add(mesh(new THREE.TorusGeometry(.72, .08, 16, 48), mat('#c9a03a', { metalness: .9, roughness: .25 })));
  const face = document.createElement('canvas'); face.width = face.height = 256; { const g = face.getContext('2d'); g.fillStyle = '#fbf7ea'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.strokeStyle = '#333'; for (let i = 0; i <= 40; i++) { const a = Math.PI * .8 + i / 40 * Math.PI * 1.4; g.lineWidth = i % 5 ? 1 : 3; g.beginPath(); g.moveTo(128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110); g.lineTo(128 + Math.cos(a) * (i % 5 ? 100 : 92), 128 + Math.sin(a) * (i % 5 ? 100 : 92)); g.stroke(); } g.fillStyle = '#333'; g.font = 'bold 20px sans-serif'; g.textAlign = 'center'; g.fillText('منخفض', 70, 200); g.fillText('مرتفع', 186, 200); }
  const ft = new THREE.CanvasTexture(face); ft.colorSpace = THREE.SRGBColorSpace;
  ba.add(mesh(new THREE.CircleGeometry(.7, 48), new THREE.MeshStandardMaterial({ map: ft, roughness: .6 }), [0, 0, -.01]));
  ba.add(mesh(new THREE.CircleGeometry(.7, 48), glass('#ffffff', .15), [0, 0, .04]));
  const needle = new THREE.Group(); needle.position.z = .02; ba.add(needle); needle.add(mesh(new THREE.BoxGeometry(.03, .6, .01), mat('#b01010'), [0, .28, 0]));
  ba.add(mesh(new THREE.CylinderGeometry(.04, .04, .05, 12), dark, [0, 0, .03], [Math.PI / 2, 0, 0]));
  // المطر
  const cl = cloud(1.1); cl.position.set(-1.2, 4.3, -.8); root.add(cl); cl.visible = false;
  const rain = new Flow(root, '#4a9ae8', .045, 120); for (let i = 0; i < 10; i++) { const x = -1.9 + Math.random() * 1.4, z = -1.4 + Math.random() * 1.2; rain.addPath(curve([[x, 3.9, z], [x, 0, z]]), 1.2); } rain.on = false;
  let T = 25, wind = 8, wdir = 0, raining = false, rainAmt = .3, cupA = 0;
  function apply() { const k = clamp((T + 10) / 60); liq.scale.y = .1 + k * 2.4; liq.position.y = .3 + liq.scale.y / 2; setTxt(thL, AR(T) + '° س', '#b01818'); setTxt(spdL, AR(wind)); needle.rotation.z = -(.7 - (raining ? .45 : 0)) + .7; }
  apply();
  const parts = [
    { id: 'thermo', name: 'مقياس درجة الحرارة (الترمومتر)', info: 'يقيسُ درجةَ الحرارة، وهي مقياسُ مدى سخونةِ الشيءِ أو برودتِه. عند ٣٠° س يكونُ الهواءُ ساخنًا، وعند ١٠° س يكونُ باردًا، وعند ٠° س يتجمّدُ الماء.', objs: th.children, at: anchor(th, [0, 3.3, 0]) },
    { id: 'rain', name: 'مقياس المطر', info: 'يقيسُ مقدارَ الهطول؛ أي كمّيّةَ الماءِ المتساقطِ من الغلافِ الجوّيّ.', objs: rg.children, at: anchor(rg, [0, 2.7, 0]) },
    { id: 'vane', name: 'دوّارة الرياح', info: 'تبيّنُ اتّجاهَ الرياح.', objs: [...wv.children.filter(o => o.isMesh), ...arrow.children], at: anchor(wv, [0, 3.7, 0]) },
    { id: 'anemo', name: 'مقياس سرعة الرياح (الأنيمومتر)', info: 'يقيسُ سرعةَ الرياح؛ فكلّما زادتْ سرعةُ الرياحِ دارتِ الكؤوسُ أسرع.', objs: [...an.children.filter(o => o.isMesh), ...cups.children.flatMap(g => g.children)], at: anchor(an, [0, 2.9, 0]) },
    { id: 'baro', name: 'مقياس الضغط الجوي (البارومتر)', info: 'يقيسُ الضغطَ الجوّيّ: وزنَ الهواءِ الذي يضغطُ على الأشياء، فيغيّرُ من حالةِ الطقس.', objs: ba.children.filter(o => o.isMesh), at: anchor(ba, [0, .95, 0]) }
  ];
  return {
    root, parts,
    update(dt, t) {
      cupA += dt * wind * .35; cups.rotation.y = cupA;
      arrow.rotation.y = lerp(arrow.rotation.y, wdir + Math.sin(t * 2) * .05 * (wind / 10), .05);
      rain.update(dt); if (raining) { rainAmt = Math.min(1.4, rainAmt + dt * .08); water.scale.y = rainAmt; water.position.y = rainAmt / 2 + .02; }
    },
    cam: { pos: [0, 3.4, 9], target: [0, 1.5, 0] }, inpage: { pos: [0, 2.6, 9.5], target: [0, 1.5, 0] },
    controls: [
      { type: 'slider', label: 'درجة حرارة الهواء', min: -10, max: 50, step: 1, value: 25, fmt: v => v + '° س', on: v => { T = v; apply(); api.toast(v >= 30 ? 'الهواءُ ساخن: إنّه يومٌ جيّدٌ للسباحة.' : v <= 0 ? 'يتجمّدُ الماء، والهواءُ بارد؛ لذا يجبُ أن أرتديَ معطفًا ثقيلًا.' : v <= 10 ? 'الهواءُ بارد: يجبُ أن أرتديَ معطفًا.' : ''); } },
      { type: 'slider', label: 'سرعة الرياح', min: 0, max: 40, step: 1, value: 8, fmt: v => v + ' كم/س', on: v => { wind = v; apply(); } },
      { type: 'seg', label: 'اتّجاه الرياح (تشير إليه الدوّارة)', options: ['شمال', 'شرق', 'جنوب', 'غرب'], value: 0, on: k => { wdir = [Math.PI / 2, 0, -Math.PI / 2, Math.PI][k]; } },
      { type: 'button', label: '🌧 أمطري (يتغيّرُ الضغطُ ويمتلئُ مقياسُ المطر)', toggle: true, on: v => { raining = v; rain.on = v; cl.visible = v; apply(); } }
    ],
    quiz: [{ q: 'المس الأداةَ التي تقيسُ مقدارَ الهطول.', a: 'rain' }, { q: 'المس الأداةَ التي تبيّنُ اتّجاهَ الرياح.', a: 'vane' }, { q: 'المس الأداةَ التي تقيسُ الضغطَ الجوّي.', a: 'baro' }, { q: 'المس الأداةَ التي تقيسُ سرعةَ الرياح.', a: 'anemo' }]
  };
}

/* ───────── ص ٢٤–٢٦: الطقس القاسي (عاصفة رملية – إعصار قمعي – إعصار حلزوني) ───────── */
export function stormsModel(api) {
  const root = new THREE.Group();
  const land = mesh(new THREE.CylinderGeometry(4.4, 4.5, .3, 64), mat('#fff', { map: noiseTexture('#9fc27a', '#7fa45e', 2500) }), [0, -.15, 0]); root.add(land);
  const houses = new THREE.Group(); root.add(houses); for (const [x, z] of [[2.4, 1.2], [2.9, -.6], [1.6, 2.4]]) { const h = house(.7); h.position.set(x, 0, z); houses.add(h); }
  const trees = new THREE.Group(); root.add(trees); for (let i = 0; i < 8; i++) { const t = tree(.5 + Math.random() * .2); t.position.set(-3 + Math.random() * 1.5, 0, -2.5 + i * .65); trees.add(t); }
  // الإعصار القمعي
  const tor = new THREE.Group(); root.add(tor);
  const tPts = []; for (let i = 0; i <= 20; i++) { const y = i / 20 * 4.2; tPts.push(new THREE.Vector2(.12 + Math.pow(i / 20, 1.8) * 1.6, y)); }
  const tGeo = new THREE.LatheGeometry(tPts, 48); const tMat = new THREE.MeshPhysicalMaterial({ color: '#b9bec6', transparent: true, opacity: .62, roughness: 1, side: THREE.DoubleSide, depthWrite: false, map: noiseTexture('#c8ccd2', '#8a9098', 3000) });
  const funnel = mesh(tGeo, tMat); tor.add(funnel); const funnel2 = mesh(tGeo, tMat.clone()); funnel2.scale.set(.85, 1, .85); funnel2.material.opacity = .4; tor.add(funnel2);
  const stormCloud = cloud(2.2, '#8a929c'); stormCloud.position.set(0, 4.6, 0); stormCloud.scale.set(2.4, .9, 2.4); tor.add(stormCloud);
  const debris = new Flow(tor, '#7a6a52', .06, 120); for (let i = 0; i < 8; i++) { const pts = []; const a0 = i / 8 * TAU; for (let k = 0; k <= 24; k++) { const y = k / 24 * 3.6, r = .3 + Math.pow(y / 4.2, 1.8) * 1.5; pts.push([Math.cos(a0 + k * .7) * r, y, Math.sin(a0 + k * .7) * r]); } debris.addPath(curve(pts), .35); } debris.rate = 18;
  // العاصفة الرملية
  const sand = new THREE.Group(); root.add(sand);
  const wallMat = new THREE.MeshPhysicalMaterial({ color: '#c9935a', transparent: true, opacity: .55, roughness: 1, depthWrite: false, map: noiseTexture('#d8a868', '#a8743e', 4000) });
  const wall = new THREE.Group(); sand.add(wall); for (let i = 0; i < 9; i++) { const c = mesh(new THREE.SphereGeometry(1, 24, 16), wallMat, [-4 + i * .2, 1 + Math.random() * 1.2, -3 + i * .75], null, [1.4, 1.6 + Math.random(), 1.2]); wall.add(c); }
  const dust = new Flow(sand, '#c8955a', .05, 220); for (let i = 0; i < 16; i++) { const z = -3.4 + i * .45, y = .2 + Math.random() * 2; dust.addPath(curve([[-4.2, y, z], [0, y + .3, z + .2], [4.2, y - .1, z]]), .35); } dust.rate = 40;
  // الإعصار الحلزوني (منظر من الفضاء فوق المحيط)
  const hur = new THREE.Group(); hur.position.y = .05; root.add(hur);
  const ocean = mesh(new THREE.CylinderGeometry(4.3, 4.3, .06, 64), mat('#1f5f9a', { roughness: .25, metalness: .1 }), [0, .03, 0]); hur.add(ocean);
  const spiral = new THREE.Group(); spiral.position.y = .5; hur.add(spiral);
  const cm = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .85, roughness: 1, depthWrite: false });
  for (let arm = 0; arm < 3; arm++) for (let k = 0; k < 26; k++) { const a = arm / 3 * TAU + k * .28, r = .55 + k * .13; const s = .25 + k * .02; spiral.add(mesh(new THREE.SphereGeometry(1, 14, 10), cm, [Math.cos(a) * r, Math.random() * .15, Math.sin(a) * r], null, [s * 1.6, s * .45, s])); }
  const eye = mesh(new THREE.CircleGeometry(.4, 32), mat('#14467a'), [0, .08, 0], [-Math.PI / 2, 0, 0]); hur.add(eye);
  const rainH = new Flow(hur, '#9ad0ff', .04, 120); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = 1 + Math.random() * 2; rainH.addPath(curve([[Math.cos(a) * r, 1, Math.sin(a) * r], [Math.cos(a) * r, .1, Math.sin(a) * r]]), 1.4); } rainH.rate = 25;
  const lab = label(root, '', [0, 5.6, 0], .34);
  let mode = 0;
  const NAMES = ['الإعصار القمعي', 'العاصفة الرملية', 'الإعصار الحلزوني'];
  function apply() { tor.visible = mode === 0; sand.visible = mode === 1; hur.visible = mode === 2; land.visible = houses.visible = trees.visible = mode !== 2; land.material.map = noiseTexture(...(mode === 1 ? ['#e2c28a', '#c9a46a'] : ['#9fc27a', '#7fa45e']), 2500); setTxt(lab, NAMES[mode], '#7a2a10'); api.refreshParts(); }
  const parts = [
    { id: 'funnel', name: 'الإعصار القمعي', info: 'عاصفةٌ قويّةٌ مع رياحٍ دوّارةٍ تتشكّلُ على الأرض، ويبدو كقمعٍ كبيرٍ وطويل، ويعملُ على تدميرِ معظمِ الأشياءِ التي تواجهُه في طريقِه. رياحُه تتحرّكُ بشكلٍ دائريٍّ بسرعةِ ١٦٠ كم في الساعةِ أو أكثر.', objs: [funnel, funnel2], at: anchor(tor, [1.2, 2.6, 0]) },
    { id: 'sand', name: 'العاصفة الرملية', info: 'عاصفةٌ تحملُ فيها الرياحُ كمّيّاتٍ من الرملِ والغبارِ في الهواء، وتشكّلُ الرمالُ المحمولةُ سحابةً فوقَ سطحِ الأرضِ تحجبُ الرؤية، وتسبّبُ مشكلاتٍ صحّيّةً للأنفِ والعيونِ والجهازِ التنفّسيّ.', objs: wall.children, at: anchor(sand, [-3, 3, 0]) },
    { id: 'hurr', name: 'الإعصار الحلزوني', info: 'عاصفةٌ كبيرةٌ مصحوبةٌ برياحٍ قويّةٍ وأمطارٍ غزيرة، وتتكوّنُ فوقَ المحيطات. يتحرّكُ بشكلٍ دائريّ، وتبلغُ سرعةُ رياحِه ١١٨ كم في الساعةِ وقد تزيد.', objs: spiral.children, at: anchor(hur, [2.4, 1.2, 0]) },
    { id: 'houses', name: 'البيوت والأشجار', info: 'تتأثّرُ البيوتُ والأشجارُ بالطقسِ القاسي؛ لذلك أتّبعُ قواعدَ السلامة: أبقى داخلَ البناياتِ القويّة، وأغلقُ الأبوابَ والنوافذَ في العاصفةِ الرمليّة.', objs: houses.children.flatMap(h => h.children), at: anchor(houses, [2.4, 1.4, 1]) }
  ];
  const P = parts.slice();
  const out = {
    root, get parts() { return mode === 0 ? [P[0], P[3]] : mode === 1 ? [P[1], P[3]] : [P[2]]; },
    update(dt, t) { if (mode === 0) { funnel.rotation.y += dt * 3; funnel2.rotation.y -= dt * 2; tor.position.x = Math.sin(t * .4) * 1.2; tor.position.z = Math.cos(t * .3) * .6; debris.update(dt); } if (mode === 1) { dust.update(dt); wall.position.x = Math.sin(t * .3) * .6; } if (mode === 2) { spiral.rotation.y -= dt * .6; rainH.update(dt); } },
    cam: { pos: [0, 4.5, 10], target: [0, 1.8, 0] }, inpage: { pos: [0, 3, 10], target: [0, 2, 0] },
    controls: [{ type: 'seg', label: 'نوع الطقس القاسي', options: NAMES, value: 0, on: k => { mode = k; apply(); api.toast(['يبدو الإعصارُ القمعيُّ كقمعٍ كبيرٍ وطويل، ورياحُه دوّارة.', 'تحملُ الرياحُ الرملَ والغبارَ من المناطقِ الجافّةِ التي لا يغطّيها غطاءٌ نباتيّ.', 'صورةٌ للإعصارِ الحلزونيِّ من الفضاءِ الخارجيّ؛ يتكوّنُ فوقَ المحيطات.'][k]); } }],
    quiz: [{ q: 'المس العاصفةَ التي تبدو كقمعٍ كبيرٍ وطويل.', a: 'funnel' }]
  };
  setTimeout(apply, 0);
  return out;
}

/* ───────── ص ٤٠–٤١: دورة الماء ───────── */
export function wcycleModel(api) {
  const root = new THREE.Group();
  const W = 12, D = 7;
  const mountain = (x, z) => 3.6 * Math.exp(-((x + 4.3) ** 2 / 2.2 + (z + 1.2) ** 2 / 4)) + 2.2 * Math.exp(-((x + 2.8) ** 2 / 1.5 + (z + 2.4) ** 2 / 2));
  const h = (x, z) => { const base = 0.55 - smooth(1.2, 3.0, x + .3 * Math.sin(z)) * 1.6; return base + mountain(x, z) + (fbm(x * .9 + 3, z * .9) - .5) * .35 * (1 - smooth(1, 2.6, x)); };
  const col = (x, z, y) => y > 2.7 ? '#f4f6f8' : y > 1.5 ? '#8a7a6a' : y < 0.05 ? '#d8c690' : (x > -2.2 && x < 1.6) ? '#2f6a35' : '#5f9a45';
  const st = strataTexture([['#7a5636', 2], ['#8d6a45', 2], ['#9a7a52', 2], ['#6e4b2e', 1]]);
  root.add(terrain({ w: W, d: D, nx: 120, nz: 70, h, color: col, bottom: -2.2, top: 4, sideTex: st }));
  root.add(mesh(new THREE.BoxGeometry(W / 2 - 1.6, 2.2, D), glass('#2f86c9', .62, { depthWrite: false }), [W / 4 + .8, -1.1, 0]));
  const seaTop = mesh(new THREE.PlaneGeometry(W / 2 - 1.6, D), mat('#2d7fc1', { transparent: true, opacity: .85, roughness: .15 }), [W / 4 + .8, 0.001, 0], [-Math.PI / 2, 0, 0]); root.add(seaTop);
  const forest = new THREE.Group(); root.add(forest);
  for (let i = 0; i < 50; i++) { const x = -2.2 + Math.random() * 3.6, z = -3.2 + Math.random() * 6.4, y = h(x, z); if (y < .15 || y > 1.4) continue; const t = pine(.5 + Math.random() * .3); t.position.set(x, y, z); forest.add(t); }
  const rpts = []; for (let i = 0; i <= 24; i++) { const t = i / 24, x = lerp(-3.3, 2.6, t), z = lerp(-.3, 1.6, t) + Math.sin(t * 9) * .35; rpts.push(V(x, h(x, z) + .04, z)); }
  const river = tube(rpts, .09, mat('#4aa3e0', { roughness: .2, emissive: '#1d6aa8', emissiveIntensity: .2 }), 80, 6); river.scale.y = .4; root.add(river);
  const sun = mesh(new THREE.SphereGeometry(.55, 24, 16), new THREE.MeshBasicMaterial({ color: '#ffd23a' }), [5.2, 5.4, -2]); root.add(sun);
  const sg = glow(.9, '#ffe680', .3); sg.position.copy(sun.position); root.add(sg);
  const cl = cloud(1.3); cl.position.set(-.6, 4.6, -.6); root.add(cl);
  const gw = mesh(new THREE.BoxGeometry(7.5, .5, .02), glass('#3aa0ff', .35), [-1.4, -1.0, D / 2 + .02]); root.add(gw);
  const evap = new Flow(root, '#9ad7ff', .07, 160), rain = new Flow(root, '#3a8fe0', .05, 200), run = new Flow(root, '#2f86d9', .07, 80), gwf = new Flow(root, '#4aa3ff', .06, 60);
  for (let i = 0; i < 8; i++) { const x = 2.6 + Math.random() * 3, z = -3 + Math.random() * 6; evap.addPath(curve([[x, .05, z], [x - .3, 1.6, z * .7], [x - 1.8, 3.2, z * .4], [-.2 + Math.random(), 4.4, -.6 + Math.random() * .6]]), .28); }
  for (let i = 0; i < 14; i++) { const x = -2.8 + Math.random() * 3.6, z = -2.4 + Math.random() * 3.8; rain.addPath(curve([[x, 4.2, z], [x + .2, h(x, z) + .05, z]]), .9); }
  run.addPath(curve(rpts), .14);
  gwf.addPath(curve([[-3.6, -.2, D / 2 + .03], [-2.6, -.9, D / 2 + .03], [-.4, -1.05, D / 2 + .03], [1.8, -1.0, D / 2 + .03], [2.8, -.8, D / 2 + .03]]), .12);
  let temp = 6, cloudAmt = .4, snow = false;
  function rates() { evap.rate = temp * 1.6; sg.scale.setScalar(.5 + temp / 9); }
  rates();
  const parts = [
    { id: 'evap', name: 'الماءُ يتبخّر', info: 'تعملُ الطاقةُ الشمسيّةُ على تبخّرِ مياهِ البحارِ والمحيطات، فيتحوّلُ الماءُ السائلُ إلى بخارِ ماء.', objs: [proxy(root, [4, 1.6, 0], [2.4, 2.6, 3]), seaTop], at: anchor(root, [4.2, 2.4, 1]) },
    { id: 'cond', name: 'الماءُ يتكثّف', info: 'يصعدُ بخارُ الماءِ إلى أعلى فيبرد، ثم يتكثّفُ على شكلِ قطراتِ ماء، وتتشكّلُ الغيوم.', objs: cl.children, at: anchor(cl, [0, .9, 0]) },
    { id: 'precip', name: 'الماءُ يهطل', info: 'عندما يزدادُ تكثّفُ بخارِ الماءِ في الغيومِ يهطلُ على هيئةِ مطرٍ أو ثلجٍ أو بَرَد.', objs: [proxy(root, [-1.2, 3.0, -.4], [3, 1.6, 2.5])], at: anchor(root, [-1.4, 3.2, .8]) },
    { id: 'runoff', name: 'الماءُ يسيل', info: 'يجري الماءُ الساقطُ على شكلِ سيول، ويصبُّ في الأنهارِ والبحار.', objs: [river], at: anchor(root, [.6, h(.6, 1.2) + .2, 1.2]) },
    { id: 'ground', name: 'المياه الجوفية', info: 'يتسرّبُ بعضُ الماءِ الساقطِ في باطنِ الأرضِ ويصبحُ مياهًا جوفيّة. وفي أثناءِ ذلك يتبخّرُ بعضُ الماء، فتبدأُ دورةُ ماءٍ جديدة.', objs: [gw], at: anchor(root, [-2.6, -.8, D / 2 + .05]) },
    { id: 'sun', name: 'الشمس', info: 'لا يمكنُ أن تتشكّلَ دورةُ الماءِ من دونِ الشمس؛ فالطاقةُ الشمسيّةُ تسخّنُ الماءَ على سطحِ الأرضِ وتؤدّي إلى تبخّرِه.', objs: [sun], at: anchor(sun, [0, .8, 0]) }
  ];
  const steps = [['الماءُ يتبخّر', 'evap'], ['الماءُ يتكثّف', 'cond'], ['الماءُ يهطل', 'precip'], ['الماءُ يسيل', 'runoff'], ['المياه الجوفية', 'ground']].map(([t, id]) => ({ t, d: parts.find(p => p.id === id).info, id }));
  return {
    root, parts,
    update(dt) {
      cloudAmt = clamp(cloudAmt + evap.items.length * .0025 * dt - (rain.on ? .09 * dt : 0), .15, 1.2);
      cl.scale.setScalar(.9 + cloudAmt * .9); cl.userData.mat && cl.userData.mat.color.set(cloudAmt > .8 ? '#9aa6b4' : '#ffffff');
      if (cloudAmt > .85) rain.on = true; if (cloudAmt < .35) rain.on = false;
      rain.rate = rain.on ? 22 : 0; snow = temp < 3; rain.mat.color.set(snow ? '#ffffff' : '#3a8fe0'); rain.mat.emissive.set(snow ? '#ffffff' : '#3a8fe0');
      rain.paths.forEach(p => p.speed = snow ? .35 : .9);
      run.rate = rain.on ? 6 : 2; gwf.rate = rain.on ? 2.5 : .6;
      [evap, rain, run, gwf].forEach(f => f.update(dt));
    },
    cam: { pos: [2, 6.5, 11.5], target: [0, 1.0, 0] }, inpage: { pos: [1.2, 5.2, 11.5], target: [0, .8, 0] },
    controls: [
      { type: 'steps', steps, value: -1, on: i => api.select(steps[i].id) },
      { type: 'slider', label: 'حرارة الشمس', min: 0, max: 10, step: 1, value: 6, fmt: v => v < 3 ? 'باردة' : v < 7 ? 'معتدلة' : 'حارة', on: v => { temp = v; rates(); api.toast(v >= 8 ? 'كلّما زادتْ حرارةُ الشمسِ زادَ تبخّرُ الماء.' : v < 3 ? 'الجوُّ بارد: يقلُّ التبخّر، ويتجمّدُ الماءُ تحتَ الصفرِ فيهطلُ ثلجًا.' : ''); } },
      { type: 'button', label: 'أمطري الآن', on: () => { cloudAmt = 1.1; } }
    ],
    legend: [['#9ad7ff', 'بخار ماء'], ['#3a8fe0', 'هطول وماء جارٍ'], ['#4aa3ff', 'مياه جوفية']],
    quiz: [{ q: 'المس المرحلةَ التي يتحوّلُ فيها الماءُ السائلُ إلى بخارِ ماء.', a: 'evap' }, { q: 'أين يتكثّفُ بخارُ الماءِ فتتشكّلُ الغيوم؟', a: 'cond' }, { q: 'المس الماءَ الذي يجري ويصبُّ في البحار.', a: 'runoff' }, { q: 'المس الماءَ الذي يتسرّبُ في باطنِ الأرض.', a: 'ground' }]
  };
}

/* ───────── ص ٤٩: أشعة الشمس المباشرة والمائلة ───────── */
function earthTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#2a6fb8'; g.fillRect(0, 0, 512, 256);
  const land = [[110, 90, 60, 40, '#5a9a42'], [150, 150, 40, 55, '#6aa848'], [270, 80, 70, 35, '#7aa64a'], [300, 120, 45, 50, '#c9a65a'], [350, 70, 80, 35, '#6a9a44'], [420, 170, 35, 25, '#8ab05a'], [80, 60, 40, 20, '#7aa64a']];
  for (const [x, y, rx, ry, cl] of land) { g.fillStyle = cl; g.beginPath(); g.ellipse(x, y, rx, ry, .3, 0, 7); g.fill(); }
  g.fillStyle = '#f4f8fb'; g.fillRect(0, 0, 512, 16); g.fillRect(0, 240, 512, 16);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function sunraysModel(api) {
  const root = new THREE.Group();
  const sun = mesh(new THREE.SphereGeometry(1.6, 40, 28), new THREE.MeshBasicMaterial({ color: '#ffb020' }), [-6.5, 0, 0]); root.add(sun);
  const sg = glow(2.2, '#ffd060', .35); sg.position.copy(sun.position); root.add(sg);
  const earthG = new THREE.Group(); earthG.position.set(1.5, 0, 0); earthG.rotation.z = -.41; root.add(earthG);
  const earth = mesh(new THREE.SphereGeometry(1.8, 64, 40), mat('#fff', { map: earthTexture(), roughness: .6 })); earthG.add(earth);
  const axis = mesh(new THREE.CylinderGeometry(.03, .03, 5, 8), mat('#d42020'), [0, 0, 0]); earthG.add(axis);
  // المنطقتان (أ) و(ب)
  const zA = mesh(new THREE.SphereGeometry(1.83, 32, 16, -.35, .7, Math.PI / 2 - .18, .36), new THREE.MeshBasicMaterial({ color: '#ffe060', transparent: true, opacity: .45, depthWrite: false }), [0, 0, 0]); earthG.add(zA);
  const zB = mesh(new THREE.SphereGeometry(1.83, 32, 16, -.35, .7, .25, .5), new THREE.MeshBasicMaterial({ color: '#ffe060', transparent: true, opacity: .45, depthWrite: false }), [0, 0, 0]); earthG.add(zB);
  const lA = label(root, 'أ', [-.4, -.2, 1.2], .4, '#a05000'), lB = label(root, 'ب', [.2, 1.9, .9], .4, '#a05000');
  const rays = new THREE.Group(); root.add(rays); const rm = mat('#ffc020', { emissive: '#ffa000', emissiveIntensity: .6 });
  const rayYs = [1.4, 1.1, .8, .2, -.1, -.4, -1.0, -1.3];
  for (const y of rayYs) { const end = -Math.sqrt(Math.max(.01, 3.24 - (y) ** 2)) + 1.5 - .05; const a = arrowTube([[-4.6, y, 0], [end - .15, y, 0]], .035, '#ffb000', .25); rays.add(a); }
  const lab = label(root, '', [-1.5, 2.9, 0], .3);
  let season = 0;
  const parts = [
    { id: 'direct', name: 'أشعّةٌ مباشرة – المنطقة (أ)', info: 'تسقطُ أشعّةُ الشمسِ بشكلٍ مباشرٍ تقريبًا على بعضِ الأماكن، فيكونُ الجوُّ فيها حارًّا.', objs: [zA], at: anchor(root, [-.3, .1, 1.4]) },
    { id: 'oblique', name: 'أشعّةٌ مائلة – المنطقة (ب)', info: 'في أماكنَ أخرى تسقطُ الأشعّةُ على الأرضِ بخطٍّ مائل، فيكونُ مناخُها باردًا بسببِ ميلانِ أشعّةِ الشمس؛ لأنّ الأشعّةَ تنتشرُ على مساحةٍ أكبر.', objs: [zB], at: anchor(root, [.3, 2.1, 1]) },
    { id: 'axis', name: 'المحور', info: 'تدورُ الأرضُ حولَ نفسِها بشكلٍ مائلٍ قليلًا مقابلةً للشمس؛ وبذلك تتفاوتُ كمّيّاتُ أشعّتِها الساقطةِ على الأرض.', objs: [axis], at: anchor(earthG, [0, 2.6, 0]) },
    { id: 'sun', name: 'الشمس', info: 'تؤثّرُ الشمسُ في المناخ؛ فمناخُ الأماكنِ المختلفةِ يعتمدُ على موقعِها على سطحِ الكرةِ الأرضيّةِ وكمّيّةِ الأشعّةِ التي تصلُها.', objs: [sun], at: anchor(sun, [0, 2, 0]) },
    { id: 'earth', name: 'الأرض', info: 'يعتمدُ مناخُ الأماكنِ المختلفةِ على موقعِها على سطحِ الكرةِ الأرضيّة.', objs: [earth], at: anchor(earthG, [1.6, -1.4, 0]) }
  ];
  return {
    root, parts,
    update(dt, t) { if (!earth.userData.stop) earth.rotation.y += dt * .25; sg.scale.setScalar(1 + Math.sin(t * 2) * .04); },
    cam: { pos: [-1.5, 1.2, 10], target: [-1.5, 0, 0] }, inpage: { pos: [-1.5, .6, 10], target: [-1.5, 0, 0] },
    controls: [
      { type: 'seg', label: 'المنطقة', options: ['(أ) أشعّة مباشرة', '(ب) أشعّة مائلة'], value: 0, on: k => { api.select(k ? 'oblique' : 'direct'); setTxt(lab, k ? 'المنطقة (ب): أبرد' : 'المنطقة (أ): أكثر دفئًا', k ? '#1a4a8a' : '#a03000'); } },
      { type: 'button', label: 'أوقفْ دورانَ الأرض', toggle: true, on: v => { earth.userData.stop = v; } }
    ],
    quiz: [{ q: 'المس المنطقةَ التي يكونُ مناخُها أكثرَ دفئًا.', a: 'direct' }, { q: 'المس المنطقةَ التي تسقطُ عليها الأشعّةُ مائلة.', a: 'oblique' }]
  };
}

/* ───────── ص ٥٠–٥١: الجبال تؤثر في المناخ ───────── */
export function mountainModel(api) {
  const root = new THREE.Group();
  const W = 11, D = 5;
  const h = (x, z) => 3.4 * Math.exp(-(x * x) / 2.2) * (1 + .15 * Math.sin(z * 1.3)) + (fbm(x * .8 + 5, z * .8) - .5) * .4 - .2;
  const col = (x, z, y) => y > 2.8 ? '#eef2f4' : x < -.2 ? (y > 1.6 ? '#4f8a3a' : '#3f7a32') : (y > 1.6 ? '#9a7a52' : '#cfa96a');
  const st = strataTexture([['#7a5636', 2], ['#8d6a45', 2], ['#9a7a52', 2]]);
  root.add(terrain({ w: W, d: D, nx: 120, nz: 50, h: (x, z) => x < -4 ? -.2 : h(x, z), color: col, bottom: -1.6, top: 4, sideTex: st }));
  const sea = mesh(new THREE.BoxGeometry(2.4, .4, D), glass('#2f86c9', .8), [-W / 2 + 1.2, -.05, 0]); root.add(sea);
  const trees = new THREE.Group(); root.add(trees); for (let i = 0; i < 22; i++) { const x = -3.4 + Math.random() * 2.6, z = -2 + Math.random() * 4; const t = pine(.45 + Math.random() * .3); t.position.set(x, h(x, z), z); trees.add(t); }
  const cls = new THREE.Group(); root.add(cls); for (const [x, y] of [[-1.8, 3.2], [-.9, 3.9], [-2.7, 2.7]]) { const c = cloud(.8, '#e8eef4'); c.position.set(x, y, 0); cls.add(c); }
  const moist = new Flow(root, '#8fd0ff', .07, 140), rainF = new Flow(root, '#3a8fe0', .045, 160), dry = new Flow(root, '#e0b070', .07, 80);
  for (let i = 0; i < 6; i++) { const z = -1.8 + i * .7; moist.addPath(curve([[-5.2, .4, z], [-3.2, 1, z], [-1.6, 2.6, z], [-.6, 3.8, z]]), .22); dry.addPath(curve([[.2, 4, z], [1.6, 2.8, z], [3.2, 1.2, z], [5.2, .5, z]]), .22); }
  for (let i = 0; i < 12; i++) { const x = -3 + Math.random() * 2.4, z = -2 + Math.random() * 4; rainF.addPath(curve([[x, 3, z], [x, h(x, z), z]]), 1); }
  moist.rate = 10; rainF.rate = 22; dry.rate = 6;
  label(root, 'البحر', [-4.6, 1.2, 0], .3, '#1a4a8a'); label(root, 'جهةٌ رطبة', [-2.6, 4.6, 0], .3, '#1a5a2a'); label(root, 'جهةٌ جافّة', [2.8, 3.6, 0], .3, '#8a4a10');
  const parts = [
    { id: 'sea', name: 'البحر', info: 'يتحرّكُ الهواءُ الرطبُ من البحرِ نحوَ الجبالِ على طولِ الشاطئ. والبحارُ تخفّفُ درجاتِ الحرارةِ لليابسةِ القريبة، فيكونُ مناخُها معتدلًا لطيفًا.', objs: [sea], at: anchor(root, [-4.4, .8, 0]) },
    { id: 'wet', name: 'الجهة المواجهة للبحر (رطبة)', info: 'تدفعُ الجبالُ الهواءَ إلى أعلى بقوّة، فيبردُ الهواءُ الصاعد، وتتكوّنُ الغيوم، وبعدَها تهطلُ الأمطارُ أو تتساقطُ الثلوج؛ وهذا يجعلُ جهةَ الجبالِ المواجهةَ للبحرِ رطبة.', objs: [...trees.children.flatMap(t => t.children), ...cls.children.flatMap(c => c.children)], at: anchor(root, [-2.2, 2.6, 1]) },
    { id: 'dry', name: 'الجهة البعيدة عن البحر (جافّة)', info: 'يهبُّ على الجهةِ الأخرى من الجبالِ هواءٌ جافّ؛ لأنّ الهواءَ قد فقدَ رطوبتَه على جانبِ البحر. مثلُ جبالِ السرواتِ التي تمنعُ بخارَ الماءِ من الوصولِ إلى الجهةِ الأخرى منها.', objs: [proxy(root, [2.6, 1, 0], [3, 2, 4])], at: anchor(root, [2.6, 2.2, 1]) },
    { id: 'peak', name: 'قمّة الجبل (ارتفاع المكان)', info: 'درجةُ الحرارةِ تصبحُ أقلَّ كلّما ارتفعْنا في الغلافِ الجوّي؛ فالمناطقُ الجبليّةُ تميلُ إلى البرودةِ أكثرَ من المناطقِ المنخفضة، مثلُ أبها.', objs: [proxy(root, [0, 3.2, 0], [1.4, 1, 3])], at: anchor(root, [0, 3.9, 0]) }
  ];
  return {
    root, parts,
    update(dt) { moist.update(dt); rainF.update(dt); dry.update(dt); },
    cam: { pos: [0, 4.5, 11], target: [0, 1.6, 0] }, inpage: { pos: [0, 3.5, 11], target: [0, 1.6, 0] },
    controls: [{ type: 'steps', value: -1, steps: [{ t: '١. هواءٌ رطبٌ من البحر', d: parts[0].info, id: 'sea' }, { t: '٢. يصعدُ ويبردُ فتتكوّنُ الغيومُ وتهطلُ الأمطار', d: parts[1].info, id: 'wet' }, { t: '٣. يصلُ الهواءُ جافًّا إلى الجهةِ الأخرى', d: parts[2].info, id: 'dry' }], on: i => api.select(['sea', 'wet', 'dry'][i]) }],
    legend: [['#8fd0ff', 'هواء رطب'], ['#3a8fe0', 'أمطار'], ['#e0b070', 'هواء جاف']],
    quiz: [{ q: 'المس الجهةَ الرطبةَ من الجبل.', a: 'wet' }, { q: 'المس الجهةَ التي يهبُّ عليها هواءٌ جافّ.', a: 'dry' }]
  };
}

/* ───────── ص ٦٨: الطفو والانغمار والمغناطيسية ───────── */
export function floatsinkModel(api) {
  const root = new THREE.Group();
  const table = mesh(new THREE.BoxGeometry(9, .3, 4), mat('#c89a6a', { map: noiseTexture('#c89a6a', '#a87a4a', 1500) }), [0, -.15, 0]); root.add(table);
  // الحوض
  const tank = new THREE.Group(); tank.position.x = -1.6; root.add(tank);
  tank.add(mesh(new THREE.BoxGeometry(4, 2.6, 2.4), glass('#e8f6ff', .22, { side: THREE.DoubleSide }), [0, 1.3, 0]));
  const water = mesh(new THREE.BoxGeometry(3.9, 2, 2.3), glass('#4aa8e8', .45), [0, 1, 0]); tank.add(water);
  const surf = 2.0;
  const objs = [
    { id: 'apple', name: 'التفّاحة', info: 'تطفو التفّاحةُ على الماء؛ لأنّ كتلتَها صغيرةٌ بالنسبةِ إلى حجمِها.', m: (() => { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(.38, 32, 24), mat('#c81e1e', { roughness: .35, clearcoat: .8 }))); g.add(mesh(new THREE.CylinderGeometry(.025, .02, .2, 8), mat('#5a3a1a'), [0, .42, 0])); g.add(mesh(new THREE.SphereGeometry(.12, 12, 8), mat('#3a8a2a'), [.12, .45, 0], null, [1, .4, .6])); return g; })(), x: -1.2, float: true },
    { id: 'rock', name: 'قطعة الصخر', info: 'تنغمرُ قطعةُ الصخرِ في الماء؛ لأنّ كتلتَها كبيرةٌ وحجمَها صغير.', m: (() => { const g = new THREE.Group(); const geo = new THREE.DodecahedronGeometry(.36, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * (1 + Math.sin(i) * .12), p.getY(i) * .75, p.getZ(i) * (1 + Math.cos(i * 1.7) * .1)); geo.computeVertexNormals(); g.add(mesh(geo, mat('#7a7068', { map: noiseTexture('#8a8078', '#5a524a', 2000), roughness: .9 }))); return g; })(), x: 0, float: false },
    { id: 'ring', name: 'طوق النجاة', info: 'يطفو طوقُ النجاةِ فوقَ سطحِ الماء؛ لأنّه خفيفٌ (كتلتُه صغيرة) وحجمُه كبير.', m: (() => { const g = new THREE.Group(); g.add(mesh(new THREE.TorusGeometry(.42, .14, 16, 40), mat('#ff5a1a', { roughness: .4 }), [0, 0, 0], [Math.PI / 2, 0, 0])); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.TorusGeometry(.42, .145, 8, 6, .35), mat('#f4f4f4'), [0, 0, 0], [Math.PI / 2, 0, i * Math.PI / 2])); return g; })(), x: 1.2, float: true }
  ];
  objs.forEach(o => { o.m.position.set(o.x, 3.2, 0); tank.add(o.m); });
  // المغناطيس ومشابك الحديد
  const mg = new THREE.Group(); mg.position.set(2.6, 2.6, 0); root.add(mg);
  const mPts = []; for (let i = 0; i <= 20; i++) { const a = Math.PI * i / 20; mPts.push(V(Math.cos(a) * .45, Math.sin(a) * .45 + .4, 0)); }
  const mPath = [V(.45, -.3, 0), V(.45, .4, 0), ...mPts.slice(1, -1), V(-.45, .4, 0), V(-.45, -.3, 0)];
  mg.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mPath), 60, .14, 14), mat('#d41e1e', { roughness: .35 })));
  for (const x of [.45, -.45]) mg.add(mesh(new THREE.CylinderGeometry(.145, .145, .3, 14), mat('#d8dde3', { metalness: .9, roughness: .2 }), [x, -.42, 0]));
  mg.rotation.z = Math.PI;
  const clips = new THREE.Group(); root.add(clips); const steel = mat('#c4cad2', { metalness: .9, roughness: .25 });
  for (let i = 0; i < 6; i++) { const c = mesh(new THREE.TorusGeometry(.12, .018, 8, 20), steel, [2.1 + (i % 3) * .45, .05, -.5 + Math.floor(i / 3) * .6], [Math.PI / 2, 0, i]); c.scale.set(1, 1.8, 1); c.userData.home = c.position.clone(); clips.add(c); }
  const others = new THREE.Group(); root.add(others);
  const paper = mesh(new THREE.BoxGeometry(.6, .02, .8), mat('#ffffff'), [3.7, .02, .5]); others.add(paper);
  const wood = mesh(new THREE.BoxGeometry(.5, .2, .3), mat('#b07a40', { map: noiseTexture('#b07a40', '#8a5a2a', 900) }), [3.7, .1, -.5]); others.add(wood);
  const plastic = mesh(new THREE.CylinderGeometry(.15, .15, .35, 16), mat('#3aa0ff', { roughness: .3 }), [3.2, .18, -1.2]); others.add(plastic);
  let dropT = -1, magOn = false, mT = 0;
  function drop() { dropT = 0; objs.forEach(o => o.m.position.y = 3.2); }
  const parts = [
    ...objs.map(o => ({ id: o.id, name: o.name, info: o.info, objs: o.m.children, at: anchor(o.m, [0, .7, 0]) })),
    { id: 'magnet', name: 'المغناطيس', info: 'تنجذبُ بعضُ الموادِّ إلى المغناطيس، ومنها الحديدُ والفولاذُ والأشياءُ المصنوعةُ منهما، مثلُ مشابكِ الحديد.', objs: mg.children, at: anchor(mg, [0, -.9, 0]) },
    { id: 'clips', name: 'مشابك الحديد', info: 'مشابكُ الحديدِ يجذبُها المغناطيس.', objs: clips.children.slice(), at: anchor(root, [2.6, .5, 0]) },
    { id: 'others', name: 'الورق والخشب والبلاستيك', info: 'لا تنجذبُ معظمُ الموادِّ إلى المغناطيس، ومنها الورقُ والخشبُ والبلاستيك.', objs: others.children, at: anchor(others, [3.5, .6, -.4]) }
  ];
  setTimeout(drop, 300);
  return {
    root, parts,
    update(dt, t) {
      if (dropT >= 0) { dropT += dt; objs.forEach(o => { const target = o.float ? surf + .05 : .45; const y = o.m.position.y; const v = y > surf ? 2.6 : (o.float ? 1.2 : .7); o.m.position.y = Math.max(target, y - v * dt); if (o.float && Math.abs(o.m.position.y - target) < .01) o.m.position.y = target + Math.sin(t * 2 + o.x) * .04; }); }
      mT = clamp(mT + (magOn ? dt : -dt) * 1.5, 0, 1);
      mg.position.y = 2.6 - mT * 1.6;
      clips.children.filter(c => c.userData.home).forEach((c, i) => { const tgt = V(2.6 + (i % 3 - 1) * .2, 2.6 - mT * 1.6 - .9 - Math.floor(i / 3) * .25, 0); c.position.lerpVectors(c.userData.home, tgt, ease(clamp(mT * 1.4 - .2 - i * .05))); });
    },
    cam: { pos: [0, 3.2, 9], target: [.4, 1.2, 0] }, inpage: { pos: [0, 2.6, 9], target: [.4, 1.2, 0] },
    controls: [
      { type: 'button', label: '⬇ أسقطِ الأجسامَ في الماء', on: drop },
      { type: 'button', label: '🧲 قرّبِ المغناطيس', toggle: true, on: v => { magOn = v; api.toast(v ? 'انجذبتْ مشابكُ الحديدِ إلى المغناطيس، أمّا الورقُ والخشبُ والبلاستيكُ فلم تنجذب.' : ''); } }
    ],
    quiz: [{ q: 'المس الجسمَ الذي ينغمرُ في الماء.', a: 'rock' }, { q: 'المس ما يجذبُه المغناطيس.', a: 'clips' }]
  };
}

/* ───────── ص ٧١–٧٢: الميزان ذو الكفتين ───────── */
export function balanceModel(api) {
  const root = new THREE.Group();
  const metal = mat('#c8ced6', { metalness: .85, roughness: .25 }), dark = mat('#5a6068', { metalness: .6, roughness: .35 });
  root.add(mesh(new THREE.BoxGeometry(5.6, .3, 1.6), metal, [0, .15, 0]));
  root.add(mesh(new THREE.CylinderGeometry(.12, .16, 1.8, 16), metal, [0, 1.2, 0]));
  root.add(mesh(new THREE.ConeGeometry(.18, .3, 3), dark, [0, 2.15, 0]));
  const beam = new THREE.Group(); beam.position.y = 2.3; root.add(beam);
  beam.add(mesh(new THREE.BoxGeometry(5, .12, .2), dark));
  const needle = mesh(new THREE.BoxGeometry(.05, .9, .05), mat('#b01818'), [0, .5, .12]); beam.add(needle);
  const pans = [-1, 1].map(s => { const g = new THREE.Group(); root.add(g); g.add(mesh(new THREE.CylinderGeometry(1.05, .75, .18, 40, 1, true), mat('#f2f4f8', { metalness: .3, roughness: .2, side: THREE.DoubleSide }), [0, 0, 0])); g.add(mesh(new THREE.CylinderGeometry(.75, .75, .03, 40), mat('#f2f4f8', { metalness: .3, roughness: .2 }), [0, -.08, 0])); g.add(mesh(new THREE.CylinderGeometry(.06, .06, .6, 10), dark, [0, -.4, 0])); g.userData.s = s; return g; });
  // ما يُوزن: كيس كرات زجاجية / كيس فشار
  const bagM = glass('#ffffff', .35, { side: THREE.DoubleSide });
  const mkBag = (color, n, r) => { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(.62, 24, 18), bagM, [0, .55, 0], null, [1, 1.05, 1])); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, rr = Math.random() * .45, y = .1 + Math.random() * .8; g.add(mesh(new THREE.SphereGeometry(r, 10, 8), color, [Math.cos(a) * rr, y, Math.sin(a) * rr])); } return g; };
  const marbles = mkBag(glass('#3a8ae8', .85), 40, .1), popcorn = mkBag(mat('#f6e8b8', { roughness: .9 }), 30, .13);
  pans[0].add(marbles); pans[1].add(popcorn); marbles.position.y = .02; popcorn.position.y = .02;
  // كتل معيارية
  const weights = new THREE.Group(); pans[1].add(weights);
  const wm = mat('#2f6f7a', { metalness: .7, roughness: .3 });
  for (let i = 0; i < 6; i++) { const w = new THREE.Group(); w.add(mesh(new THREE.CylinderGeometry(.16, .16, .32, 20), wm, [0, .16, 0])); w.add(mesh(new THREE.CylinderGeometry(.06, .06, .1, 12), wm, [0, .37, 0])); w.position.set((i % 3 - 1) * .38, .02, Math.floor(i / 3) * .38 - .19); w.visible = false; weights.add(w); }
  const lab = label(root, '', [0, 4.1, 0], .3);
  let mode = 0, nW = 0, ang = 0;
  const MASS = { marbles: 600, popcorn: 150 };
  function target() { if (mode === 0) return Math.sign(MASS.popcorn - MASS.marbles) * .22; const L = MASS.marbles, R = nW * 100; return clamp((R - L) / 700, -1, 1) * .25; }
  function apply() { popcorn.visible = mode === 0; weights.children.forEach((w, i) => w.visible = mode === 1 && i < nW); if (mode === 0) setTxt(lab, 'الحجمانِ متقاربان، لكنّ كتلةَ كيسِ كراتِ الزجاجِ أكبر', '#1a3a6a'); else setTxt(lab, nW * 100 === MASS.marbles ? 'تساوتِ الكفّتان: الكتلة = ' + AR(nW * 100) + ' جرام' : 'الكتلُ المعياريّة: ' + AR(nW * 100) + ' جرام', nW * 100 === MASS.marbles ? '#1a7a3a' : '#333'); }
  apply();
  const parts = [
    { id: 'pans', name: 'الكفّتان', info: 'أضعُ الجسمَ في إحدى الكفّتين، ثم أضعُ عددًا من الكتلِ المعلومةِ (المعياريّة) في الكفّةِ الثانية، حتى تصبحَ الكفّتانِ في مستوًى واحد.', objs: pans.flatMap(p => p.children.filter(o => o.isMesh)), at: anchor(root, [2.4, 2.6, 0]) },
    { id: 'marbles', name: 'كيس كرات الزجاج', info: 'كتلةُ كيسِ كراتِ الزجاجِ أكبرُ من كتلةِ كيسِ الفشار؛ لأنّ جسيماتِ الزجاجِ متقاربةٌ ومتراصّة.', objs: marbles.children, at: anchor(marbles, [0, 1.4, 0]) },
    { id: 'popcorn', name: 'كيس الفشار', info: 'حجمُ حبّةِ الفشارِ يساوي تقريبًا حجمَ كرةِ الزجاجِ الصغيرة، لكنّ كتلتَها أصغر؛ لأنّ جسيماتِ الفشارِ متباعدة.', objs: popcorn.children, at: anchor(popcorn, [0, 1.4, 0]) },
    { id: 'weights', name: 'الكتل المعيارية', info: 'كتلٌ معلومةٌ تُستخدَمُ لإيجادِ كتلةِ المادّةِ باستعمالِ الميزانِ ذي الكفّتين. تُقاسُ الكتلةُ بالكيلوجرام، والكيلوجرامُ يساوي ١٠٠٠ جرام.', objs: weights.children.flatMap(w => w.children), at: anchor(weights, [0, .9, 0]) },
    { id: 'needle', name: 'المؤشّر', info: 'عندما يشيرُ المؤشّرُ إلى المنتصفِ تكونُ الكفّتانِ في مستوًى واحد، فتكونُ كتلةُ الجسمِ تساوي مجموعَ الكتلِ المعياريّة.', objs: [needle], at: anchor(beam, [0, 1.1, 0]) }
  ];
  return {
    root, parts,
    update(dt) { ang = lerp(ang, target(), .06); beam.rotation.z = ang; pans.forEach(p => { const s = p.userData.s; p.position.set(Math.cos(ang) * 2.3 * s, 2.3 + Math.sin(ang) * 2.3 * s + .45, 0); }); },
    cam: { pos: [0, 3.6, 8.5], target: [0, 2, 0] }, inpage: { pos: [0, 3, 8.5], target: [0, 1.9, 0] },
    controls: [
      { type: 'seg', label: 'التجربة', options: ['كرات الزجاج مقابل الفشار', 'أقيس الكتلة بالكتل المعيارية'], value: 0, on: k => { mode = k; apply(); } },
      { type: 'slider', label: 'عدد الكتل المعيارية (١٠٠ جرام لكلٍّ منها)', min: 0, max: 6, step: 1, value: 0, fmt: v => v, on: v => { nW = v; if (mode !== 1) { mode = 1; api.setControl(0, 1); } apply(); } }
    ],
    quiz: [{ q: 'المس الكيسَ الذي كتلتُه أكبر.', a: 'marbles' }, { q: 'المس ما يُستخدَمُ لإيجادِ كتلةِ الجسم.', a: 'weights' }]
  };
}

/* ───────── ص ٧٨–٨١: حالات المادة وجسيماتها ───────── */
export function particlesModel(api) {
  const root = new THREE.Group();
  root.add(mesh(new THREE.BoxGeometry(10, .2, 3.4), mat('#e8dcc4'), [0, -.1, 0]));
  const N = (n) => Array.from({ length: n });
  const pm = c => mat(c, { roughness: .25, clearcoat: 1 });
  const sphere = new THREE.SphereGeometry(.17, 16, 12);
  const mk = (g, n, c) => N(n).map(() => { const m = new THREE.Mesh(sphere, pm(c)); g.add(m); return m; });
  // صلب
  const sol = new THREE.Group(); sol.position.x = -3.3; root.add(sol);
  sol.add(mesh(new THREE.BoxGeometry(2.2, 2.4, 2.2), glass('#ffffff', .1), [0, 1.2, 0]));
  const sP = mk(sol, 64, '#7a5ad8'); sP.forEach((m, i) => { const x = i % 4, y = Math.floor(i / 16), z = Math.floor(i / 4) % 4; m.userData.h = V((x - 1.5) * .36, .3 + y * .36, (z - 1.5) * .36); m.position.copy(m.userData.h); });
  // سائل
  const liq = new THREE.Group(); root.add(liq);
  liq.add(mesh(new THREE.CylinderGeometry(1.2, 1.05, 2.4, 40, 1, true), glass('#e8f6ff', .22, { side: THREE.DoubleSide }), [0, 1.2, 0]));
  liq.add(mesh(new THREE.CylinderGeometry(1.05, 1.05, .04, 40), glass('#e8f6ff', .4), [0, .02, 0]));
  const lP = mk(liq, 70, '#8a5ad8'); lP.forEach(m => { const a = Math.random() * TAU, r = Math.random() * .85; m.position.set(Math.cos(a) * r, .2 + Math.random() * .9, Math.sin(a) * r); m.userData.v = V((Math.random() - .5) * .6, 0, (Math.random() - .5) * .6); });
  // غاز
  const gas = new THREE.Group(); gas.position.x = 3.3; root.add(gas);
  gas.add(mesh(new THREE.BoxGeometry(2.2, 2.4, 2.2), glass('#ffffff', .1), [0, 1.2, 0]));
  const gP = mk(gas, 16, '#9a6ae8'); gP.forEach(m => { m.position.set((Math.random() - .5) * 1.8, .2 + Math.random() * 2, (Math.random() - .5) * 1.8); m.userData.v = V(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize().multiplyScalar(1.4); });
  label(root, 'صلب', [-3.3, 2.9, 0], .34, '#4a2a9a'); label(root, 'سائل', [0, 2.9, 0], .34, '#4a2a9a'); label(root, 'غاز', [3.3, 2.9, 0], .34, '#4a2a9a');
  let heat = 1;
  const parts = [
    { id: 'solid', name: 'المادة الصلبة', info: 'لها حجمٌ ثابتٌ وشكلٌ ثابت. تكونُ الجسيماتُ في الحالةِ الصلبةِ متقاربةً ومتراصّةً بعضُها مع بعض، ولا مجالَ للانتقال؛ لذا تحتفظُ المادّةُ الصلبةُ بشكلِها وحجمِها ثابتين.', objs: sP, at: anchor(sol, [0, 2.4, 0]) },
    { id: 'liquid', name: 'السائل', info: 'له حجمٌ ثابت، وشكلٌ غيرُ ثابتٍ يتغيّرُ بحسبِ الإناءِ الذي يوضعُ فيه. تنزلقُ جسيماتُ السائلِ الواحدةُ على الأخرى؛ ولذلك يتغيّرُ شكلُ السائل.', objs: lP, at: anchor(liq, [0, 2.4, 0]) },
    { id: 'gas', name: 'الغاز', info: 'شكلُه غيرُ ثابت، وحجمُه غيرُ ثابت؛ يأخذُ شكلَ وحجمَ الوعاءِ الذي يوضعُ فيه. جسيماتُ الغازِ متباعدةٌ عن بعضِها، وتتحرّكُ بحرّيّة.', objs: gP, at: anchor(gas, [0, 2.4, 0]) }
  ];
  return {
    root, parts,
    update(dt, t) {
      sP.forEach((m, i) => { const h = m.userData.h; m.position.set(h.x + Math.sin(t * 20 + i) * .015 * heat, h.y + Math.cos(t * 23 + i * 1.3) * .015 * heat, h.z + Math.sin(t * 17 + i * .7) * .015 * heat); });
      lP.forEach((m, i) => { const v = m.userData.v; m.position.addScaledVector(v, dt * heat * .6); const r = Math.hypot(m.position.x, m.position.z); if (r > .88) { m.position.x *= .88 / r; m.position.z *= .88 / r; v.x *= -1; v.z *= -1; } m.position.y = clamp(m.position.y + Math.sin(t * 3 + i) * .004 * heat, .2, 1.15); if (Math.random() < .01) v.set((Math.random() - .5) * .6, 0, (Math.random() - .5) * .6); });
      gP.forEach(m => { const v = m.userData.v; m.position.addScaledVector(v, dt * heat); for (const [k, lo, hi] of [['x', -.92, .92], ['y', .2, 2.2], ['z', -.92, .92]]) { if (m.position[k] < lo) { m.position[k] = lo; v[k] = Math.abs(v[k]); } if (m.position[k] > hi) { m.position[k] = hi; v[k] = -Math.abs(v[k]); } } });
    },
    cam: { pos: [0, 3.4, 9], target: [0, 1.2, 0] }, inpage: { pos: [0, 2.6, 9.5], target: [0, 1.2, 0] },
    controls: [
      { type: 'seg', label: 'أتعرّفُ على', options: ['الصلب', 'السائل', 'الغاز'], value: -1, on: k => api.select(['solid', 'liquid', 'gas'][k]) },
      { type: 'slider', label: 'سرعة حركة الجسيمات', min: 0, max: 3, step: .5, value: 1, fmt: v => v, on: v => { heat = v; } }
    ],
    quiz: [{ q: 'المس الحالةَ التي جسيماتُها متباعدةٌ وتتحرّكُ بحرّيّة.', a: 'gas' }, { q: 'المس الحالةَ التي لها حجمٌ ثابتٌ وشكلٌ ثابت.', a: 'solid' }, { q: 'المس الحالةَ التي تنزلقُ جسيماتُها الواحدةُ على الأخرى.', a: 'liquid' }]
  };
}

/* ───────── ص ٩٧–٩٨: المحلول والتركيز والذوبان ───────── */
export function solutionModel(api) {
  const root = new THREE.Group();
  root.add(mesh(new THREE.BoxGeometry(7, .2, 3), mat('#e6eef4'), [0, -.1, 0]));
  const glassM = glass('#eef8ff', .25, { side: THREE.DoubleSide });
  const mkCup = x => { const g = new THREE.Group(); g.position.x = x; root.add(g); g.add(mesh(new THREE.CylinderGeometry(.95, .8, 2.6, 40, 1, true), glassM, [0, 1.3, 0])); g.add(mesh(new THREE.CylinderGeometry(.8, .8, .05, 40), glassM, [0, .03, 0])); const w = mesh(new THREE.CylinderGeometry(.9, .8, 2, 40), glass('#d8ecff', .45), [0, 1.05, 0]); g.add(w); g.userData.w = w; return g; };
  const cupA = mkCup(-1.6), cupB = mkCup(1.6);
  const grains = [new Flow(cupA, '#ffffff', .06, 80), new Flow(cupB, '#ffffff', .06, 160)];
  const dissolved = [0, 0];
  const lbls = [label(root, 'كمّيّةُ السكّرِ قليلة', [-1.6, 3.3, 0], .24), label(root, 'كمّيّةُ السكّرِ كبيرة', [1.6, 3.3, 0], .24)];
  const spoons = []; for (const x of [-1.6, 1.6]) { const s = new THREE.Group(); s.position.set(x + .3, 3, 0); s.rotation.z = .6; s.add(mesh(new THREE.CylinderGeometry(.04, .04, 1.4, 8), mat('#c8ced6', { metalness: .8, roughness: .3 }), [0, .7, 0])); s.add(mesh(new THREE.SphereGeometry(.2, 16, 10, 0, TAU, 0, Math.PI / 2), mat('#c8ced6', { metalness: .8, roughness: .3, side: THREE.DoubleSide }), [0, 0, 0], [Math.PI, 0, 0])); root.add(s); spoons.push(s); }
  const sand = new THREE.Group(); cupA.add(sand); sand.visible = false; for (let i = 0; i < 60; i++) sand.add(mesh(new THREE.SphereGeometry(.05, 6, 4), mat('#d8b878'), [(Math.random() - .5) * 1.3, .1 + Math.random() * .08, (Math.random() - .5) * 1.3]));
  let temp = 1, stir = false, kind = 0, spin = 0;
  function add(i, n) { for (let k = 0; k < n; k++) { const x = (Math.random() - .5) * .6, z = (Math.random() - .5) * .6; grains[i].addPath(curve([[x, 2.6, z], [x * 1.2, 1.6, z * 1.2], [x * 1.4, .15, z * 1.4]]), .5); grains[i].spawn(); } grains[i].paths.length = 0; }
  function color() { [cupA, cupB].forEach((c, i) => { const k = clamp(dissolved[i] / 60); c.userData.w.material.color.set(new THREE.Color('#d8ecff').lerp(new THREE.Color('#f8f0d0'), k)); c.userData.w.material.opacity = .45 + k * .3; }); }
  const parts = [
    { id: 'low', name: 'محلول تركيزه منخفض', info: 'عندَ إذابةِ ملعقةٍ من السكّرِ في كأسٍ مملوءٍ بالماء، سيذوبُ السكّرُ ونحصلُ على محلولٍ كمّيّةُ السكّرِ المذابةُ فيه قليلة (تركيزٌ منخفض).', objs: [cupA.userData.w], at: anchor(cupA, [0, 2.8, 0]) },
    { id: 'high', name: 'محلول تركيزه عالٍ', info: 'مع إضافةِ المزيدِ من ملاعقِ السكّرِ سيزدادُ تركيزُ المحلولِ بسببِ زيادةِ كمّيّةِ المادّةِ المذابة.', objs: [cupB.userData.w], at: anchor(cupB, [0, 2.8, 0]) },
    { id: 'spoon', name: 'السكّر (المادّة المذابة)', info: 'المحلولُ نوعٌ من المخاليطِ تمتزجُ فيه الموادُّ امتزاجًا تامًّا؛ فنحن لا نرى السكّرَ بعدَ ذوبانِه، ولكن يمكنُ استعادتُه بتبخيرِ الماء.', objs: spoons.flatMap(s => s.children), at: anchor(spoons[0], [0, 1.6, 0]) }
  ];
  setTimeout(() => { add(0, 12); add(1, 40); }, 400);
  return {
    root, parts,
    update(dt) {
      if (stir) spin += dt * 6;
      grains.forEach((g, i) => { g.update(dt); g.items.forEach(m => { m.userData.life = (m.userData.life || 0) + dt * temp * (stir ? 2.2 : 1); const k = 1 - clamp(m.userData.life / 2.2); m.scale.setScalar(Math.max(.01, k)); if (kind === 1 && i === 0) m.scale.setScalar(1); }); });
      grains.forEach((g, i) => { for (let j = g.items.length - 1; j >= 0; j--) { const m = g.items[j]; if (m.scale.x <= .02) { g.parent.remove(m); g.items.splice(j, 1); dissolved[i]++; color(); } } });
      cupB.userData.w.rotation.y = spin; cupA.userData.w.rotation.y = spin;
    },
    cam: { pos: [0, 3.6, 7.5], target: [0, 1.4, 0] }, inpage: { pos: [0, 2.8, 7.5], target: [0, 1.4, 0] },
    controls: [
      { type: 'button', label: '🥄 أضفْ ملعقةَ سكّرٍ إلى الكأسِ الثانية', on: () => { kind = 0; add(1, 14); api.toast('زادتْ كمّيّةُ المادّةِ المذابةِ فزادَ تركيزُ المحلول.'); } },
      { type: 'slider', label: 'درجة حرارة الماء', min: .5, max: 3, step: .5, value: 1, fmt: v => v < 1 ? 'بارد' : v < 2 ? 'دافئ' : 'ساخن', on: v => { temp = v; if (v >= 2) api.toast('بارتفاعِ درجةِ الحرارةِ تزدادُ سرعةُ الذوبان.'); } },
      { type: 'button', label: '🌀 حرّكِ المحلول', toggle: true, on: v => { stir = v; if (v) api.toast('تحريكُ المادّةِ المذابةِ يزيدُ من سرعةِ ذوبانِها.'); } },
      { type: 'button', label: '⏳ أضفِ الرملَ إلى الكأسِ الأولى', toggle: true, on: v => { sand.visible = v; api.toast(v ? 'الرملُ لا يكوّنُ محلولًا في الماءِ مهما حرّكناه؛ يبقى في القاع.' : ''); } }
    ],
    quiz: [{ q: 'المس الكأسَ التي فيها محلولٌ تركيزُه عالٍ.', a: 'high' }]
  };
}

/* ───────── ص ١٠٤–١٠٦: دلائل التغير الكيميائي ───────── */
export function chemModel(api) {
  const root = new THREE.Group();
  root.add(mesh(new THREE.BoxGeometry(10, .2, 3.2), mat('#ece4d6'), [0, -.1, 0]));
  // ١) الاحتراق: ضوء وحرارة
  const fire = new THREE.Group(); fire.position.x = -3.4; root.add(fire);
  const logM = mat('#6a4428', { map: noiseTexture('#6a4428', '#3a2414', 1500), roughness: .9 });
  for (let i = 0; i < 4; i++) fire.add(mesh(new THREE.CylinderGeometry(.16, .18, 1.6, 12), logM, [0, .25 + Math.floor(i / 2) * .28, (i % 2 - .5) * .5], [0, i < 2 ? 0 : Math.PI / 2, Math.PI / 2]));
  const ash = mesh(new THREE.CylinderGeometry(.9, 1, .08, 24), mat('#8a8680', { roughness: 1 }), [0, .04, 0]); fire.add(ash);
  const flames = new Flow(fire, '#ff7a1a', .17, 120); for (let i = 0; i < 8; i++) { const x = (Math.random() - .5) * .8, z = (Math.random() - .5) * .6; flames.addPath(curve([[x, .4, z], [x * .6, 1.2, z * .6], [x * .2, 2, z * .2]]), .9); } flames.rate = 40; flames.mat.emissiveIntensity = 1.4;
  const smoke = new Flow(fire, '#9a9a9a', .1, 40); smoke.addPath(curve([[0, 2, 0], [.3, 3, .1], [.8, 4, .2]]), .3); smoke.rate = 6;
  const fl = new THREE.PointLight('#ff9a3a', 6, 6); fl.position.set(0, 1.2, .6); fire.add(fl);
  // ٢) تكوّن الغاز: صودا الخبز + الخل
  const gasG = new THREE.Group(); root.add(gasG);
  gasG.add(mesh(new THREE.CylinderGeometry(.5, .5, 1.8, 32, 1, true), glass('#eef8ff', .25, { side: THREE.DoubleSide }), [0, .9, 0]));
  gasG.add(mesh(new THREE.CylinderGeometry(.18, .5, .5, 32, 1, true), glass('#eef8ff', .25, { side: THREE.DoubleSide }), [0, 2.05, 0]));
  const vin = mesh(new THREE.CylinderGeometry(.47, .47, .7, 32), glass('#f2ecd0', .6), [0, .36, 0]); gasG.add(vin);
  const balloon = mesh(new THREE.SphereGeometry(.45, 28, 20), mat('#ff5aa0', { roughness: .35, clearcoat: 1 }), [0, 2.55, 0]); balloon.scale.setScalar(.35); gasG.add(balloon);
  const bubbles = new Flow(gasG, '#ffffff', .05, 120); for (let i = 0; i < 6; i++) { const x = (Math.random() - .5) * .6, z = (Math.random() - .5) * .6; bubbles.addPath(curve([[x, .05, z], [x, .72, z]]), 1.4); } bubbles.rate = 0;
  // ٣) تغيّر اللون: التفّاحة والمسمار
  const col = new THREE.Group(); col.position.x = 3.4; root.add(col);
  const appleM = mat('#f4e8b0', { roughness: .6 });
  const half = mesh(new THREE.SphereGeometry(.7, 32, 24, 0, Math.PI), appleM, [-.6, .7, 0], [0, -Math.PI / 2, 0]); col.add(half);
  const skin = mesh(new THREE.SphereGeometry(.71, 32, 24, Math.PI, Math.PI), mat('#c82a2a', { roughness: .4 }), [-.6, .7, 0], [0, -Math.PI / 2, 0]); col.add(skin);
  const nail = new THREE.Group(); nail.position.set(.8, .1, .3); col.add(nail); const nailM = mat('#c8ced6', { metalness: .9, roughness: .3 });
  nail.add(mesh(new THREE.CylinderGeometry(.06, .06, 1.6, 12), nailM, [0, .8, 0], [0, 0, 0])); nail.add(mesh(new THREE.CylinderGeometry(.18, .18, .06, 20), nailM, [0, 1.62, 0])); nail.add(mesh(new THREE.ConeGeometry(.06, .2, 12), nailM, [0, -.1, 0], [Math.PI, 0, 0])); nail.rotation.z = .3;
  label(root, 'ضوءٌ وحرارة', [-3.4, 3.1, 0], .42, '#a03000'); label(root, 'تكوّنُ الغاز', [0, 3.4, 0], .42, '#1a4a8a'); label(root, 'تغيّرُ اللون', [3.4, 3.1, 0], .42, '#6a3a10');
  let T = 0, react = false, bal = .35;
  function setTime(v) { T = v; appleM.color.set(new THREE.Color('#f4e8b0').lerp(new THREE.Color('#a8642a'), v)); nailM.color.set(new THREE.Color('#c8ced6').lerp(new THREE.Color('#9a4a1a'), v)); nailM.metalness = .9 - v * .8; nailM.roughness = .3 + v * .6; }
  const parts = [
    { id: 'fire', name: 'احتراق الخشب', info: 'عندَ إشعالِ قطعةٍ من الخشبِ فإنّها تُشعُّ ضوءًا وحرارة، وتتحوّلُ إلى دخانٍ ورماد. فالضوءُ والحرارةُ من دلائلِ حدوثِ التغيّرِ الكيميائيّ.', objs: fire.children.filter(o => o.isMesh), at: anchor(fire, [0, 2.4, 0]) },
    { id: 'gas', name: 'صودا الخبز مع الخل', info: 'عندَ إضافةِ صودا الخبزِ إلى الخلِّ ألاحظُ خروجَ فقاعاتِ غاز، هو غازُ ثاني أكسيدِ الكربون، الذي ينطلقُ متحرّرًا من السائل، فينتفخُ البالون. ويدلُّ تكوّنُ الغازِ على حدوثِ تغيّرٍ كيميائيّ.', objs: [vin, balloon], at: anchor(gasG, [0, 3, 0]) },
    { id: 'apple', name: 'قطعة التفاح', info: 'قد يكونُ تغيّرُ اللونِ نتيجةً للتغيّرِ الكيميائيّ، مثلُ ما يحدثُ في قطعةٍ من التفّاحِ عندما يتغيّرُ لونُها وتصبحُ بنّيّةَ اللون.', objs: [half, skin], at: anchor(col, [-.6, 1.6, 0]) },
    { id: 'rust', name: 'صدأ الحديد', info: 'تحوّلُ الحديدِ إلى صدأٍ تغيّرٌ كيميائيٌّ غيرُ مفيد؛ تتكوّنُ مادّةٌ جديدةٌ بنّيّةٌ تختلفُ في خواصِّها عن الحديد.', objs: nail.children, at: anchor(col, [.9, 2, .3]) }
  ];
  return {
    root, parts,
    update(dt, t) { flames.update(dt); smoke.update(dt); fl.intensity = 5 + Math.sin(t * 17) * 1.2 + Math.sin(t * 7) * .8; bubbles.update(dt); if (react) { bal = Math.min(1.25, bal + dt * .25); if (bal >= 1.25) bubbles.rate = 6; } balloon.scale.setScalar(bal); },
    cam: { pos: [0, 3.4, 9.5], target: [0, 1.3, 0] }, inpage: { pos: [-3.4, 2, 5], target: [-3.4, 1, 0] },
    pageBox: [-4.6, -.1, -1, -2.2, 2.6, 1],
    controls: [
      { type: 'button', label: '🧪 أضفْ صودا الخبزِ إلى الخلّ', on: () => { react = true; bal = .35; bubbles.rate = 30; api.select('gas'); } },
      { type: 'slider', label: 'مرور الوقت (التفاحة والمسمار)', min: 0, max: 1, step: .1, value: 0, fmt: v => v === 0 ? 'الآن' : v < .5 ? 'بعد ساعات' : v < 1 ? 'بعد أيام' : 'بعد مدة طويلة', on: setTime }
    ],
    quiz: [{ q: 'المس ما يدلُّ على تكوّنِ الغاز.', a: 'gas' }, { q: 'المس ما يُشعُّ ضوءًا وحرارة.', a: 'fire' }, { q: 'المس التغيّرَ الكيميائيَّ غيرَ المفيد.', a: 'rust' }]
  };
}
