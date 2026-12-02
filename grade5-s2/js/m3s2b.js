// مجسّمات العلوم – الصف الثالث – الجزء الثاني (ب): الشغل والطاقة
import { THREE, mat, glass, mesh, tube, curve, anchor, V, Flow, clamp, lerp, ease, noiseTexture, arrowTube, proxy } from './kit.js';
import { txt, setTxt } from './txt.js';
import { label } from './m3s2a.js';
const TAU = Math.PI * 2;
const AR = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const floor = (w = 9, d = 4, c1 = '#e9dcc6', c2 = '#d8c8aa') => mesh(new THREE.BoxGeometry(w, .2, d), mat('#fff', { map: noiseTexture(c1, c2, 1500) }), [0, -.1, 0]);
// شخصيّة بسيطة (طالب بثوب أبيض)
function kid() {
  const g = new THREE.Group(); const skin = mat('#e0b48a', { roughness: .6 }), thobe = mat('#f8f8f6', { roughness: .7 });
  const body = new THREE.Mesh(new THREE.LatheGeometry([V(0, 0, 0), V(.42, 0, 0), V(.36, .8, 0), V(.3, 1.5, 0), V(.22, 1.75, 0), V(0, 1.8, 0)].map(v => new THREE.Vector2(v.x, v.y)), 32), thobe); g.add(body);
  g.add(mesh(new THREE.SphereGeometry(.26, 28, 20), skin, [0, 2.05, 0]));
  g.add(mesh(new THREE.SphereGeometry(.27, 28, 14, 0, TAU, 0, Math.PI / 2.2), mat('#2a1a10'), [0, 2.1, 0]));
  const arms = []; for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(.34 * s, 1.6, 0); a.add(mesh(new THREE.CapsuleGeometry(.08, .65, 6, 12), thobe, [0, -.38, 0])); a.add(mesh(new THREE.SphereGeometry(.09, 12, 8), skin, [0, -.78, 0])); g.add(a); arms.push(a); }
  for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(.16, .08, .3), mat('#5a3a2a'), [.14 * s, .04, .06]));
  g.userData.arms = arms; return g;
}

/* ───────── ص ١٢٤: كيف أبذل شغلًا؟ (الحالات الثلاث) ───────── */
export function workModel(api) {
  const root = new THREE.Group(); root.add(floor(6.4, 2.6));
  const k = kid(); root.add(k);
  const box = new THREE.Group(); root.add(box);
  box.add(mesh(new THREE.BoxGeometry(.9, .6, .6), mat('#c8955a', { map: noiseTexture('#c8955a', '#a8753a', 900), roughness: .85 })));
  box.add(mesh(new THREE.BoxGeometry(.92, .04, .1), mat('#b8854a'), [0, .3, 0]));
  const fArrow = new THREE.Group(), mArrow = new THREE.Group(); root.add(fArrow, mArrow);
  fArrow.add(arrowTube([[0, 0, 0], [0, 1.1, 0]], .05, '#d42020', .3));
  const mUp = arrowTube([[0, 0, 0], [0, 1.1, 0]], .05, '#1a6ad8', .3), mFwd = arrowTube([[0, 0, 0], [1.2, 0, 0]], .05, '#1a6ad8', .3); mArrow.add(mUp, mFwd);
  const lf = label(root, 'اتّجاهُ القوّة', [0, 0, 0], .2, '#b01818'), lm = label(root, 'اتّجاهُ الحركة', [0, 0, 0], .2, '#1a4ab0');
  const verdict = label(root, '', [0, 3.6, 0], .32);
  const eq = label(root, '', [0, 3.15, 0], .24, '#333');
  let mode = 0, t0 = 0;
  const TXT = ['الحالة ١: أرفعُ الصندوقَ إلى الأعلى ← أنجزتُ شغلًا', 'الحالة ٢: أحملُ الصندوقَ دونَ أن أتحرّك ← ليس شغلًا', 'الحالة ٣: أحملُ الصندوقَ وأتحرّكُ إلى الأمام ← ليس شغلًا'];
  function apply() { t0 = 0; setTxt(verdict, TXT[mode], mode === 0 ? '#1a7a3a' : '#b01818'); setTxt(eq, mode === 0 ? 'الشغلُ = القوّةُ × المسافة' : mode === 1 ? 'المسافةُ = صفر ← لا شغل' : 'القوّةُ إلى الأعلى والحركةُ إلى الأمام', '#333'); mUp.visible = mode === 0; mFwd.visible = mode === 2; mArrow.visible = mode !== 1; lm.visible = mode !== 1; }
  apply();
  const parts = [
    { id: 'force', name: 'اتّجاه القوّة (السهم الأحمر)', info: 'القوّةُ التي أبذلُها لحملِ الصندوقِ تتّجهُ إلى الأعلى.', objs: fArrow.children[0].children, at: anchor(fArrow, [0, 1.4, 0]) },
    { id: 'motion', name: 'اتّجاه الحركة (السهم الأزرق)', info: 'يتحقّقُ الشغلُ إذا كانتْ كلٌّ من القوّةِ المبذولةِ والمسافةِ التي يتحرّكُها الجسمُ في نفسِ الاتّجاه. يمكنُ استنتاجُ حدوثِ الشغلِ بملاحظةِ اتّجاهِ الأسهم.', objs: [...mUp.children, ...mFwd.children], at: anchor(mArrow, [.4, 1.2, 0]) },
    { id: 'box', name: 'الصندوق', info: 'عندما أرفعُ صندوقًا عن سطحِ الأرضِ فإنّني أبذلُ قوّةً تحرّكُه مسافةً معيّنةً إلى الأعلى، فأنجزُ شغلًا.', objs: box.children, at: anchor(box, [0, .6, 0]) },
    { id: 'kid', name: 'الطالب', info: 'الشغلُ هو القوّةُ المبذولةُ لتحريكِ جسمٍ ما مسافةً معيّنة. الشغلُ = القوّةُ × المسافة.', objs: k.children.filter(o => o.isMesh), at: anchor(k, [0, 2.6, 0]) }
  ];
  return {
    root, parts,
    update(dt) {
      t0 += dt; const c = (t0 % 4) / 4, e = ease(clamp(c * 1.6));
      let kx = -1.5, by = .55, bx = -1.5 + .55;
      if (mode === 0) { by = lerp(.3, 1.25, e); }
      if (mode === 1) { by = 1.05; }
      if (mode === 2) { kx = lerp(-2.6, .6, e); by = 1.05; }
      k.position.set(kx, 0, 0); box.position.set(kx + .62, by, 0);
      k.userData.arms.forEach(a => { a.rotation.z = (a.position.x > 0 ? 1 : -1) * 0; a.rotation.x = 0; a.rotation.z = (a.position.x > 0 ? .9 : -.2); });
      fArrow.position.set(kx + .62, by + .35, .45); mArrow.position.set(kx + .62, by + .35, -.45);
      lf.position.set(kx + .62 - .7, by + 1.4, .5); lm.position.set(kx + .62 + (mode === 2 ? .9 : .7), by + (mode === 2 ? .7 : 1.4), -.5);
    },
    cam: { pos: [0, 2.4, 8], target: [0, 1.4, 0] }, inpage: { pos: [0, 2, 8.5], target: [0, 1.5, 0] },
    controls: [{ type: 'seg', label: 'الحالة', options: ['١ رفع', '٢ حمل ثابت', '٣ حمل ومشي'], value: 0, on: v => { mode = v; apply(); } }],
    legend: [['#d42020', 'اتّجاه القوّة'], ['#1a6ad8', 'اتّجاه الحركة']],
    quiz: [{ q: 'المس السهمَ الذي يبيّنُ اتّجاهَ القوّة.', a: 'force' }]
  };
}

/* ───────── ص ١٣٣–١٣٤: الرافعة والبكرة والسطح المائل ───────── */
export function machinesModel(api) {
  const root = new THREE.Group(); root.add(floor(10, 4.4, '#bfe0a0', '#a2c884'));
  // الرافعة (أرجوحة التوازن)
  const lev = new THREE.Group(); root.add(lev);
  const fulcrum = mesh(new THREE.ConeGeometry(.45, .8, 3), mat('#2a5ad8', { roughness: .4 }), [0, .4, 0]); lev.add(fulcrum);
  const plank = new THREE.Group(); plank.position.y = .85; lev.add(plank);
  plank.add(mesh(new THREE.BoxGeometry(6, .14, .7), mat('#c8955a', { map: noiseTexture('#c8955a', '#a8753a', 900) })));
  const load = mesh(new THREE.BoxGeometry(.8, .8, .7), mat('#3aa84a'), [0, .47, 0]); plank.add(load);
  const effort = arrowTube([[0, 1.2, 0], [0, .15, 0]], .06, '#d42020', .3); plank.add(effort);
  const effL = label(plank, '', [0, 1.6, 0], .22, '#b01818');
  // البكرة
  const pul = new THREE.Group(); pul.position.x = 0; root.add(pul);
  const metal = mat('#8a8f96', { metalness: .8, roughness: .3 });
  pul.add(mesh(new THREE.BoxGeometry(.2, 4.2, .2), mat('#7a5a3a'), [-1.2, 2.1, 0])); pul.add(mesh(new THREE.BoxGeometry(1.8, .16, .2), mat('#7a5a3a'), [-.4, 4.2, 0]));
  const wheel = new THREE.Group(); wheel.position.set(0, 3.7, 0); pul.add(wheel);
  wheel.add(mesh(new THREE.CylinderGeometry(.42, .42, .16, 32), mat('#c03030', { roughness: .35 }), [0, 0, 0], [Math.PI / 2, 0, 0]));
  wheel.add(mesh(new THREE.TorusGeometry(.42, .04, 8, 40), metal));
  for (let i = 0; i < 4; i++) wheel.add(mesh(new THREE.BoxGeometry(.06, .7, .06), metal, [0, 0, .1], [0, 0, i * Math.PI / 4]));
  pul.add(mesh(new THREE.CylinderGeometry(.03, .03, .5, 8), metal, [0, 3.95, 0]));
  const ropeM = mat('#e0c060', { roughness: .8 });
  const ropeL = mesh(new THREE.CylinderGeometry(.025, .025, 1, 8), ropeM), ropeR = mesh(new THREE.CylinderGeometry(.025, .025, 1, 8), ropeM); pul.add(ropeL, ropeR);
  const bucket = new THREE.Group(); pul.add(bucket); bucket.add(mesh(new THREE.CylinderGeometry(.35, .27, .6, 24), mat('#6a8aa8', { metalness: .6, roughness: .35 }))); bucket.add(mesh(new THREE.CylinderGeometry(.33, .33, .05, 24), mat('#3a8fe0'), [0, .2, 0]));
  const handL = label(pul, 'أسحبُ إلى الأسفل', [.9, 1.2, 0], .2, '#b01818'), bucL = label(pul, 'يرتفعُ الجسم', [-1.1, 2.8, 0], .2, '#1a6a2a');
  const pa = arrowTube([[.42, 1.9, .2], [.42, 1.2, .2]], .04, '#d42020', .2); pul.add(pa);
  // السطح المائل
  const ramp = new THREE.Group(); root.add(ramp);
  const rshape = new THREE.Shape(); rshape.moveTo(-2.5, 0); rshape.lineTo(2.5, 0); rshape.lineTo(2.5, 1.6); rshape.lineTo(-2.5, 0);
  ramp.add(mesh(new THREE.ExtrudeGeometry(rshape, { depth: 1.2, bevelEnabled: false }), mat('#b88a5a', { map: noiseTexture('#b88a5a', '#98683a', 900) }), [0, 0, -.6]));
  const crate = mesh(new THREE.BoxGeometry(.6, .5, .6), mat('#3a7ad8'), [0, 0, 0]); ramp.add(crate);
  const step = mesh(new THREE.BoxGeometry(1.2, 1.6, 1.4), mat('#d8d8d8'), [3.1, .8, 0]); ramp.add(step);
  let mode = 0, fx = 0, t0 = 0;
  const NAMES = ['الرافعة', 'البكرة', 'السطح المائل'];
  function apply() { lev.visible = mode === 0; pul.visible = mode === 1; ramp.visible = mode === 2; api.refreshParts(); }
  const P = {
    lever: [
      { id: 'fulcrum', name: 'نقطة الارتكاز', info: 'الرافعةُ آلةٌ بسيطةٌ تتكوّنُ من لوحٍ أو قضيبٍ يرتكزُ عندَ نقطةٍ ثابتةٍ تسمّى نقطةَ الارتكاز.', objs: [fulcrum], at: anchor(lev, [0, .2, .7]) },
      { id: 'plank', name: 'لوح الرافعة', info: 'تقومُ الرافعةُ بمضاعفةِ الجهدِ أو المسافةِ أو السرعة، ومن الأمثلةِ عليها: المقصُّ، والملقط، والميزانُ ذو الكفّتين، والعتلة، وأرجوحةُ التوازن.', objs: [plank.children[0]], at: anchor(plank, [-2.4, .4, 0]) },
      { id: 'load', name: 'الجسم المراد رفعه', info: 'كلّما كانتْ نقطةُ الارتكازِ أقربَ إلى الجسمِ قلّتِ القوّةُ التي أحتاجُ إليها لرفعِه.', objs: [load], at: anchor(load, [0, .7, 0]) }
    ],
    pulley: [
      { id: 'wheel', name: 'البكرة', info: 'البكرةُ عجلةٌ يُلَفُّ حولَها حبلٌ أو سلكٌ قويّ، تُستخدَمُ في رفعِ الأجسامِ الثقيلة. تعملُ البكرةُ الثابتةُ على تغييرِ اتّجاهِ القوّة، وتُثبَّتُ من مركزِها بحيثُ لا يتغيّرُ موضعُها عندَ رفعِ الأثقال.', objs: wheel.children, at: anchor(wheel, [0, .7, 0]) },
      { id: 'bucket', name: 'الجسم المرفوع', info: 'يُربطُ الجسمُ المرادُ رفعُه بأحدِ طرفَي الحبل، ويُسحبُ الطرفُ الآخرُ للأسفل، فيرتفعُ الجسمُ إلى الأعلى.', objs: bucket.children, at: anchor(bucket, [0, .6, 0]) },
      { id: 'rope', name: 'الحبل', info: 'أسحبُ الحبلَ إلى الأسفلِ فترتفعُ الأجسامُ إلى الأعلى؛ لأنّ البكرةَ تغيّرُ اتّجاهَ القوّة. وتُستخدَمُ البكراتُ في المصاعدِ الكهربائيّة.', objs: [ropeL, ropeR], at: anchor(pul, [.6, 2.6, 0]) }
    ],
    ramp: [
      { id: 'incline', name: 'السطح المائل', info: 'سطحٌ مستوٍ يكونُ أحدُ طرفيه أعلى من الآخر، يُستخدَمُ لتقليلِ القوّةِ اللازمةِ لتحريكِ الأجسامِ إلى الأعلى أو الأسفل، مثلُ منحدرِ صعودِ الكرسيِّ المتحرّكِ إلى الحافلة.', objs: [ramp.children[0]], at: anchor(ramp, [0, 1.4, .6]) },
      { id: 'crate', name: 'الصندوق', info: 'دفعُ الصندوقِ على السطحِ المائلِ أسهلُ من رفعِه مباشرةً إلى الأعلى.', objs: [crate], at: anchor(crate, [0, .5, 0]) }
    ]
  };
  const out = {
    root, get parts() { return mode === 0 ? P.lever : mode === 1 ? P.pulley : P.ramp; },
    update(dt, t) {
      t0 += dt;
      // الرافعة: كلما اقتربت نقطة الارتكاز من الحمل قلّت القوّة
      plank.position.x = fx; load.position.x = -2.6; effort.position.x = 2.6;
      const ratio = (2.6 - fx) / (2.6 + fx); const need = Math.round(100 * ratio);
      if (effL.userData.v !== need) { effL.userData.v = need; setTxt(effL, 'القوّةُ اللازمة ≈ ' + AR(need) + ' ٪ من وزنِ الجسم', '#b01818'); }
      plank.rotation.z = Math.sin(t * 1.4) * .12;
      // البكرة
      const c = (t0 % 5) / 5, e = ease(clamp(c * 1.5)); const by = lerp(.4, 2.6, e);
      bucket.position.set(-.42, by, 0); wheel.rotation.z = -e * 6;
      const topY = 3.7; ropeL.position.set(-.42, (topY + by + .3) / 2, 0); ropeL.scale.y = topY - by - .3; ropeR.position.set(.42, (topY + 1.0 - e * .8) / 2, 0); ropeR.scale.y = topY - (1.0 - e * .8);
      // السطح المائل
      const r = (t0 % 4) / 4, k = ease(clamp(r * 1.3)); crate.position.set(lerp(-2.2, 2.1, k), lerp(0, 1.6, (lerp(-2.2, 2.1, k) + 2.5) / 5) + .25 + .06, 0); crate.rotation.z = Math.atan2(1.6, 5);
    },
    cam: { pos: [0, 3, 9], target: [0, 1.4, 0] }, inpage: { pos: [0, 2.2, 8], target: [0, 1, 0] },
    controls: [
      { type: 'seg', label: 'الآلة البسيطة', options: NAMES, value: 0, on: k => { mode = k; apply(); } },
      { type: 'slider', label: 'موضع نقطة الارتكاز (الرافعة)', min: -1.6, max: 1.6, step: .2, value: 0, fmt: v => v < 0 ? 'قريبة من القوّة' : v > 0 ? 'قريبة من الجسم' : 'في المنتصف', on: v => { fx = v; if (mode !== 0) { mode = 0; api.setControl(0, 0); apply(); } } }
    ],
    quiz: [{ q: 'المس نقطةَ الارتكاز.', a: 'fulcrum' }]
  };
  setTimeout(apply, 0);
  return out;
}

/* ───────── ص ١٣٥: التروس والعجلة والمحور ───────── */
function gearGeo(R, n, th = .3, hole = .25) {
  const s = new THREE.Shape(); const r0 = R - .16, r1 = R + .1;
  for (let i = 0; i < n; i++) { const a = i / n * TAU, d = TAU / n; const pts = [[r0, a], [r1, a + d * .18], [r1, a + d * .45], [r0, a + d * .63]]; pts.forEach(([r, b], j) => { const x = Math.cos(b) * r, y = Math.sin(b) * r; if (i === 0 && j === 0) s.moveTo(x, y); else s.lineTo(x, y); }); }
  s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, hole, 0, TAU, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2, curveSegments: 6 }); g.translate(0, 0, -th / 2); return g;
}
export function gearsModel(api) {
  const root = new THREE.Group();
  const steel = mat('#a8b0ba', { metalness: .9, roughness: .28 });
  const G = [{ R: 1.5, n: 30, x: -1.8, y: 1.9 }, { R: .9, n: 18, x: 0, y: 1.9 }, { R: .6, n: 12, x: 1.5 - .0, y: 1.9 }];
  G[1].x = G[0].x + G[0].R + G[1].R - .03; G[2].x = G[1].x + G[1].R + G[2].R - .03;
  const gears = G.map((g, i) => { const m = mesh(gearGeo(g.R, g.n), steel, [g.x, g.y, 0]); root.add(m); m.add(mesh(new THREE.CylinderGeometry(.12, .12, .6, 16), mat('#5a6068', { metalness: .7 }), [0, 0, 0], [Math.PI / 2, 0, 0])); return m; });
  gears[1].rotation.z = Math.PI / G[1].n; gears[2].rotation.z = 0;
  // عجلة الدراجة والمحور
  const wh = new THREE.Group(); wh.position.set(4.4, 1.9, -.4); root.add(wh);
  wh.add(mesh(new THREE.TorusGeometry(1.3, .12, 16, 60), mat('#1a1a1a', { roughness: .8 })));
  wh.add(mesh(new THREE.TorusGeometry(1.18, .04, 8, 60), mat('#c8ced6', { metalness: .9, roughness: .2 })));
  for (let i = 0; i < 18; i++) wh.add(mesh(new THREE.CylinderGeometry(.008, .008, 1.18, 4), mat('#d8dde3', { metalness: .9 }), [Math.cos(i / 18 * TAU) * .59, Math.sin(i / 18 * TAU) * .59, 0], [0, 0, i / 18 * TAU + Math.PI / 2]));
  const axle = mesh(new THREE.CylinderGeometry(.08, .08, 1.4, 16), mat('#5a6068', { metalness: .8 }), [0, 0, 0], [Math.PI / 2, 0, 0]); wh.add(axle);
  wh.add(mesh(new THREE.CylinderGeometry(.18, .18, .3, 20), steel, [0, 0, 0], [Math.PI / 2, 0, 0]));
  const stand = mesh(new THREE.BoxGeometry(11, .2, 2), mat('#e6e2da'), [1.1, -.1, 0]); root.add(stand);
  let speed = 1, a = 0;
  const parts = [
    { id: 'big', name: 'الترس الكبير', info: 'التروسُ أقراصٌ مسنّنةٌ تُستخدَمُ لنقلِ الحركةِ من قرصٍ إلى آخر. عندما يدورُ الترسُ الكبيرُ تدفعُ أسنانُه أسنانَ الترسِ المجاورِ فيدورُ في الاتّجاهِ المعاكس.', objs: [gears[0]], at: anchor(root, [G[0].x, G[0].y + 1.8, 0]) },
    { id: 'mid', name: 'الترس الأوسط', info: 'توجدُ التروسُ بأحجامٍ غيرِ متساوية؛ والترسُ الأصغرُ يدورُ أسرعَ من الترسِ الأكبر.', objs: [gears[1]], at: anchor(root, [G[1].x, G[1].y + 1.2, 0]) },
    { id: 'small', name: 'الترس الصغير', info: 'كلّما صغرَ الترسُ زادتْ سرعةُ دورانِه.', objs: [gears[2]], at: anchor(root, [G[2].x, G[2].y + .9, 0]) },
    { id: 'wheel', name: 'العجلة', info: 'العجلةُ والمحور: عجلةٌ متّصلةٌ بعمودٍ صلبٍ يمرُّ في مركزِها يسهّلُ عمليّةَ تحريكِ الأشياء، مثلُ عجلةِ الدرّاجة.', objs: wh.children.slice(0, 2), at: anchor(wh, [0, 1.6, 0]) },
    { id: 'axle', name: 'المحور', info: 'يؤدّي دورانُ المحورِ في الدرّاجةِ الهوائيّةِ إلى دورانِ العجلة.', objs: [axle], at: anchor(wh, [0, 0, .9]) }
  ];
  return {
    root, parts,
    update(dt) { a += dt * speed; gears[0].rotation.z = a; gears[1].rotation.z = -a * G[0].n / G[1].n + Math.PI / G[1].n; gears[2].rotation.z = a * G[0].n / G[2].n; wh.rotation.z = -a * 1.5; },
    cam: { pos: [1.1, 2.6, 9.5], target: [1.1, 1.8, 0] }, inpage: { pos: [1.1, 2.2, 9.5], target: [1.1, 1.8, 0] },
    controls: [{ type: 'slider', label: 'سرعة الدوران', min: 0, max: 3, step: .25, value: 1, fmt: v => v, on: v => { speed = v; } }, { type: 'button', label: 'ماذا ألاحظ؟', on: () => api.toast('الترسُ الصغيرُ يدورُ أسرعَ من الكبير، والتروسُ المتجاورةُ تدورُ في اتّجاهينِ متعاكسين.') }],
    quiz: [{ q: 'المس الترسَ الذي يدورُ أسرع.', a: 'small' }, { q: 'المس المحور.', a: 'axle' }]
  };
}

/* ───────── ص ١٥٢: تركيب الأذن وانتقال الصوت ───────── */
export function earModel(api) {
  const root = new THREE.Group();
  const skin = mat('#f0b898', { roughness: .5, clearcoat: .4 }), inner = mat('#e89a88', { roughness: .45 }), bone = mat('#f4ecd8', { roughness: .4 });
  // صيوان الأذن
  const pinna = new THREE.Group(); pinna.position.set(-3, 1.6, 0); root.add(pinna);
  const es = new THREE.Shape(); es.moveTo(.35, -1.3); es.bezierCurveTo(-.3, -1.5, -.75, -.9, -.8, -.2); es.bezierCurveTo(-.9, .7, -.5, 1.45, .2, 1.45); es.bezierCurveTo(.85, 1.45, 1.05, .85, .85, .35); es.bezierCurveTo(.7, 0, .45, -.1, .45, -.35); es.bezierCurveTo(.45, -.75, .7, -1.1, .35, -1.3);
  const hole = new THREE.Path(); hole.absellipse(.2, .1, .28, .38, 0, TAU, true); es.holes.push(hole);
  const pm = mesh(new THREE.ExtrudeGeometry(es, { depth: .18, bevelEnabled: true, bevelThickness: .12, bevelSize: .12, bevelSegments: 4, curveSegments: 24 }), skin); pm.rotation.y = .5; pinna.add(pm);
  pinna.add(mesh(new THREE.TorusGeometry(.62, .1, 12, 40, Math.PI * 1.3), mat('#e8a888', { roughness: .5 }), [.05, .25, .3], [0, .5, .6]));
  // القناة السمعية
  const canalPts = [[-2.8, 1.4, 0], [-1.8, 1.45, 0], [-.9, 1.5, 0], [-.2, 1.55, 0]];
  const canal = tube(canalPts, .32, glass('#f0b8a0', .45, { side: THREE.DoubleSide }), 40, 20); root.add(canal);
  // طبلة الأذن
  const drum = mesh(new THREE.CircleGeometry(.36, 32), mat('#ffd2b0', { side: THREE.DoubleSide, transparent: true, opacity: .9 }), [-.15, 1.55, 0], [0, Math.PI / 2, 0]); root.add(drum);
  // العظيمات الثلاث
  const oss = new THREE.Group(); oss.position.set(.25, 1.6, 0); root.add(oss);
  const ham = tube([[-.35, -.15, 0], [-.2, .1, 0], [0, .3, 0]], .07, bone, 16, 8); oss.add(ham); oss.add(mesh(new THREE.SphereGeometry(.13, 16, 12), bone, [0, .32, 0]));
  const anv = tube([[.05, .35, 0], [.25, .3, 0], [.35, .05, 0]], .06, bone, 16, 8); oss.add(anv);
  const stir = new THREE.Group(); stir.position.set(.45, 0, 0); oss.add(stir); stir.add(mesh(new THREE.TorusGeometry(.12, .03, 8, 20, Math.PI), bone, [0, 0, 0], [0, 0, -Math.PI / 2])); stir.add(mesh(new THREE.BoxGeometry(.04, .3, .18), bone, [.12, 0, 0]));
  // القوقعة والعصب السمعي
  const coch = []; for (let i = 0; i <= 60; i++) { const t = i / 60, a = t * Math.PI * 5, r = .55 * (1 - t * .75); coch.push([1.35 + Math.cos(a) * r, 1.4 + Math.sin(a) * r, t * .35]); }
  const cochlea = tube(coch, .12, mat('#c89ad8', { roughness: .35, clearcoat: .6 }), 120, 12); root.add(cochlea);
  root.add(tube([[.75, 1.55, 0], [1, 1.55, 0], [1.3, 1.5, 0]], .1, mat('#c89ad8', { roughness: .35 }), 10, 10));
  const nerve = tube([[1.5, 1.6, .2], [2.2, 2.1, .1], [2.9, 2.7, 0], [3.6, 3.1, 0]], .09, mat('#f0d040', { roughness: .4, emissive: '#806000', emissiveIntensity: .2 }), 40, 10); root.add(nerve);
  const brain = mesh(new THREE.SphereGeometry(.45, 24, 16), mat('#f0b0c0', { roughness: .5 }), [3.9, 3.3, 0]); root.add(brain);
  // موجات الصوت
  const waves = []; const wm = new THREE.MeshBasicMaterial({ color: '#3a7ae0', transparent: true, opacity: .6, side: THREE.DoubleSide, depthWrite: false });
  for (let i = 0; i < 5; i++) { const w = new THREE.Mesh(new THREE.TorusGeometry(.5, .025, 6, 40, Math.PI * .8), wm.clone()); w.rotation.set(0, Math.PI / 2, Math.PI * .6); root.add(w); waves.push(w); }
  const sig = new Flow(root, '#ffe040', .08, 30); sig.addPath(curve([[1.5, 1.6, .2], [2.2, 2.1, .1], [2.9, 2.7, 0], [3.6, 3.1, 0]]), .8); sig.rate = 4;
  const nums = [['١', -3.4, 3.2], ['٢', -.15, 2.3], ['٣', .3, 2.4], ['٤', 2.6, 3.2]].map(([n, x, y]) => label(root, n, [x, y, .2], .3, '#1a5ad8'));
  let loud = 1, t1 = 0;
  const parts = [
    { id: 'pinna', name: '١ صيوان الأذن', info: 'يقومُ صيوانُ الأذنِ بتجميعِ موجاتِ الصوتِ وتوجيهِها عبرَ القناةِ السمعيّةِ نحوَ طبلةِ الأذن.', objs: pinna.children, at: anchor(pinna, [0, 1.6, 0]) },
    { id: 'canal', name: 'القناة السمعية', info: 'تنتقلُ عبرَها موجاتُ الصوتِ نحوَ طبلةِ الأذن.', objs: [canal], at: anchor(root, [-1.5, 2.1, 0]) },
    { id: 'drum', name: '٢ طبلة الأذن', info: 'تهتزُّ طبلةُ الأذنِ عندما تصلُها موجاتُ الصوت، ممّا يسبّبُ اهتزازَ العظيماتِ الثلاثةِ داخلَ الأذن.', objs: [drum], at: anchor(drum, [0, .6, 0]) },
    { id: 'bones', name: '٣ العظيمات', info: 'ثلاثُ عظيماتٍ صغيرةٍ داخلَ الأذنِ تهتزُّ وتنقلُ الاهتزاز.', objs: [ham, anv, ...stir.children, oss.children[1]], at: anchor(oss, [.2, .7, 0]) },
    { id: 'nerve', name: '٤ العصب السمعي', info: 'تقومُ الأعصابُ بنقلِ هذه الاهتزازاتِ إلى الدماغ، فأسمعُ الصوت.', objs: [nerve, brain], at: anchor(root, [3, 3.1, 0]) },
    { id: 'cochlea', name: 'القوقعة', info: 'إثراء: القوقعةُ جزءٌ حلزونيٌّ في الأذنِ الداخليّة، تحوّلُ الاهتزازاتِ إلى إشاراتٍ ينقلُها العصبُ السمعيّ.', objs: [cochlea], at: anchor(root, [1.35, 2.2, .3]) }
  ];
  const steps = ['pinna', 'canal', 'drum', 'bones', 'nerve'].map(id => { const p = parts.find(x => x.id === id); return { t: p.name, d: p.info, id }; });
  return {
    root, parts,
    update(dt, t) {
      t1 += dt; waves.forEach((w, i) => { const k = ((t1 * .5 + i / waves.length) % 1); w.position.set(-5 + k * 2.4, 1.5, 0); w.scale.setScalar(1.6 - k * .9); w.material.opacity = (1 - k) * .7 * Math.min(1, loud); });
      const v = Math.sin(t * 30) * .04 * loud; drum.position.x = -.15 + v; oss.position.x = .25 + v * .6; sig.rate = 3 * loud; sig.update(dt);
    },
    cam: { pos: [0, 2.2, 9], target: [0, 1.9, 0] }, inpage: { pos: [0, 2.2, 8.5], target: [0, 1.9, 0] },
    controls: [{ type: 'steps', steps, value: -1, on: i => api.select(steps[i].id) }, { type: 'slider', label: 'علو الصوت', min: 0, max: 3, step: .5, value: 1, fmt: v => v === 0 ? 'صامت' : v < 2 ? 'منخفض' : 'عالٍ', on: v => { loud = v; if (v >= 2.5) api.toast('الأصواتُ العاليةُ جدًّا قد تؤذي أذني؛ لذا أتجنّبُ سماعَها.'); } }],
    legend: [['#3a7ae0', 'موجات الصوت'], ['#ffe040', 'إشارة عصبية']],
    quiz: [{ q: 'المس الجزءَ الذي يجمعُ موجاتِ الصوت.', a: 'pinna' }, { q: 'المس الجزءَ الذي يهتزُّ أوّلًا داخلَ الأذن.', a: 'drum' }, { q: 'المس ما ينقلُ الاهتزازاتِ إلى الدماغ.', a: 'nerve' }]
  };
}

/* ───────── ص ١٥٩–١٦٢: الانعكاس والمنشور الزجاجي وألوان الطيف ───────── */
export function prismModel(api) {
  const root = new THREE.Group();
  root.add(mesh(new THREE.BoxGeometry(10, .2, 4), mat('#2a2a34', { roughness: .6 }), [0, -.1, 0]));
  const beamM = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .85 });
  const beam = (a, b, c, r = .05) => { const d = b.clone().sub(a), L = d.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 10), beamM(c)); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.userData.glow = true; return m; };
  // المنشور
  const pr = new THREE.Group(); root.add(pr);
  const tri = new THREE.Shape(); tri.moveTo(-.9, 0); tri.lineTo(.9, 0); tri.lineTo(0, 1.55); tri.closePath();
  const prism = mesh(new THREE.ExtrudeGeometry(tri, { depth: 1.4, bevelEnabled: false }), glass('#dff4ff', .4, { side: THREE.DoubleSide, transmission: .6, ior: 1.5, thickness: 1 }), [0, .4, -.7]); pr.add(prism);
  const torch = new THREE.Group(); torch.position.set(-4.2, 1.1, 0); pr.add(torch); torch.add(mesh(new THREE.CylinderGeometry(.22, .18, 1, 20), mat('#2a8a3a', { metalness: .3 }), [0, 0, 0], [0, 0, Math.PI / 2])); torch.add(mesh(new THREE.CylinderGeometry(.3, .22, .2, 20), mat('#c8ced6', { metalness: .8 }), [.6, 0, 0], [0, 0, Math.PI / 2]));
  const white = beam(V(-3.5, 1.1, 0), V(-.4, 1.1, 0), '#ffffff', .07); pr.add(white);
  const inside = beam(V(-.4, 1.1, 0), V(.38, .95, 0), '#ffffff', .05); pr.add(inside);
  const COLS = ['#ff2020', '#ff8a10', '#ffe020', '#30c040', '#2080ff', '#3a30c0', '#9a30e0'];
  const spec = COLS.map((c, i) => { const m = beam(V(.38, .95, 0), V(4.3, .1 - i * .22, 0), c, .045); pr.add(m); return m; });
  const screen = mesh(new THREE.BoxGeometry(.08, 2.4, 1.6), mat('#f4f4f4'), [4.4, .6, 0]); pr.add(screen);
  // المرآة والانعكاس
  const mi = new THREE.Group(); root.add(mi); mi.visible = false;
  const mirror = new THREE.Group(); mirror.position.set(0, .05, 0); mi.add(mirror); mirror.add(mesh(new THREE.CylinderGeometry(1.3, 1.3, .08, 48), mat('#e8f0f8', { metalness: 1, roughness: .05 }))); mirror.add(mesh(new THREE.TorusGeometry(1.32, .06, 10, 48), mat('#2a4a8a'), [0, 0, 0], [Math.PI / 2, 0, 0]));
  const lamp = new THREE.Group(); mi.add(lamp); lamp.add(mesh(new THREE.ConeGeometry(.35, .7, 24, 1, true), mat('#6a6a7a', { metalness: .7, side: THREE.DoubleSide })));
  const inB = beam(V(-3, 3, 0), V(0, .1, 0), '#fff2a0', .06), outB = beam(V(0, .1, 0), V(3, 3, 0), '#fff2a0', .06); mi.add(inB, outB);
  const lin = label(mi, 'الضوءُ الساقط', [-2.4, 3.3, 0], .24, '#fff8c0'), lout = label(mi, 'الضوءُ المنعكس', [2.4, 3.3, 0], .24, '#fff8c0');
  let mode = 0, ang = 45;
  function reflect() { const a = ang * Math.PI / 180; const s = V(-Math.sin(a) * 4, Math.cos(a) * 4 + .1, 0), e = V(Math.sin(a) * 4, Math.cos(a) * 4 + .1, 0); mi.remove(inB); mi.remove(outB); const b1 = beam(s, V(0, .1, 0), '#fff2a0', .06), b2 = beam(V(0, .1, 0), e, '#fff2a0', .06); mi.add(b1, b2); inB.geometry = b1.geometry; inB.position.copy(b1.position); inB.quaternion.copy(b1.quaternion); outB.geometry = b2.geometry; outB.position.copy(b2.position); outB.quaternion.copy(b2.quaternion); mi.remove(b1); mi.remove(b2); mi.add(inB, outB); lamp.position.copy(s); lamp.quaternion.setFromUnitVectors(V(0, 1, 0), s.clone().normalize()); lin.position.set(s.x, s.y + .5, 0); lout.position.set(e.x, e.y + .3, 0); }
  reflect();
  function apply() { pr.visible = mode === 0; mi.visible = mode === 1; api.refreshParts(); }
  const P = [
    [{ id: 'prism', name: 'المنشور الزجاجي', info: 'قطعةٌ من الزجاجِ تحلّلُ الضوءَ إلى ألوانِه السبعة.', objs: [prism], at: anchor(pr, [0, 2.2, 0]) },
     { id: 'white', name: 'الضوء الأبيض', info: 'ضوءُ الشمسِ يتكوّنُ من عدّةِ ألوان؛ فالضوءُ الأبيضُ يتكوّنُ من جميعِ ألوانِ الضوءِ السبعة.', objs: [white], at: anchor(pr, [-2.2, 1.5, 0]) },
     { id: 'spectrum', name: 'ألوان الطيف', info: 'عندَ مرورِ الضوءِ الأبيضِ خلالَ المنشورِ الزجاجيِّ فإنّه يتحلّلُ إلى الألوانِ السبعة، كما في قوسِ المطر؛ وعندما تتجمّعُ الألوانُ السبعةُ مع بعضِها نرى ضوءًا أبيضَ مرّةً أخرى.', objs: spec, at: anchor(pr, [2.6, 1.2, 0]) }],
    [{ id: 'mirror', name: 'المرآة', info: 'سطوحُ المرايا ملساءُ وساطعة؛ فهي تعكسُ الضوءَ الساقطَ عليها.', objs: mirror.children, at: anchor(mirror, [0, .5, 1]) },
     { id: 'rays', name: 'انعكاس الضوء', info: 'يحدثُ انعكاسُ الضوءِ عندَ سقوطِه على بعضِ الأجسامِ وارتدادِه عنها، فيغيّرُ اتّجاهَه، ثم يستمرُّ في السيرِ في خطوطٍ مستقيمة.', objs: [inB, outB], at: anchor(mi, [0, 2.4, 0]) }]
  ];
  const out = {
    root, get parts() { return P[mode]; },
    update(dt, t) { spec.forEach((m, i) => m.material.opacity = .65 + Math.sin(t * 3 + i) * .15); },
    cam: { pos: [0, 2.4, 9], target: [0, 1.2, 0] }, inpage: { pos: [0, 1.6, 7], target: [0, 1, 0] },
    controls: [
      { type: 'seg', label: 'التجربة', options: ['المنشور الزجاجي', 'المرآة والانعكاس'], value: 0, on: k => { mode = k; apply(); } },
      { type: 'slider', label: 'زاوية سقوط الضوء على المرآة', min: 15, max: 75, step: 5, value: 45, fmt: v => v + '°', on: v => { ang = v; if (mode !== 1) { mode = 1; api.setControl(0, 1); apply(); } reflect(); } }
    ],
    quiz: [{ q: 'المس ما يحلّلُ الضوءَ إلى ألوانِه السبعة.', a: 'prism' }]
  };
  setTimeout(apply, 0);
  return out;
}

/* ───────── ص ١٦٤: كيف نرى الأجسام؟ (العين) ───────── */
export function eyeModel(api) {
  const root = new THREE.Group();
  // التفّاحة
  const apple = new THREE.Group(); apple.position.set(-3, 1.6, 0); root.add(apple);
  const ag = new THREE.SphereGeometry(.75, 40, 30); const p = ag.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setY(i, y * .92 - Math.exp(-((Math.hypot(p.getX(i), p.getZ(i))) ** 2) * 8) * .18 * Math.sign(y)); } ag.computeVertexNormals();
  apple.add(mesh(ag, mat('#d02a20', { roughness: .3, clearcoat: 1 }))); apple.add(mesh(new THREE.CylinderGeometry(.03, .025, .3, 8), mat('#5a3a1a'), [0, .78, 0]));
  // كرة العين (مقطع)
  const eye = new THREE.Group(); eye.position.set(2, 1.6, 0); root.add(eye);
  const sclera = mesh(new THREE.SphereGeometry(1.2, 48, 32, Math.PI, Math.PI), mat('#fbf6f0', { roughness: .45, side: THREE.DoubleSide })); eye.add(sclera);
  const retina = mesh(new THREE.SphereGeometry(1.13, 40, 28, Math.PI, Math.PI / 2, .35, 2.45), mat('#d84a4a', { side: THREE.DoubleSide, roughness: .5 })); eye.add(retina);
  eye.add(mesh(new THREE.SphereGeometry(1.15, 40, 28, Math.PI * 1.5, Math.PI / 2, .1, 2.94), glass('#e8f0ff', .25, { side: THREE.DoubleSide })));
  const cornea = mesh(new THREE.SphereGeometry(.62, 32, 20, 0, TAU, 0, Math.PI / 3.2), glass('#bfe0ff', .45, { side: THREE.DoubleSide }), [-.78, 0, 0], [0, 0, Math.PI / 2]); eye.add(cornea);
  const irisM = mat('#3a7a5a', { roughness: .5 });
  const irisT = mesh(new THREE.BoxGeometry(.07, .34, .5), irisM, [-1.02, .44, 0]), irisB = mesh(new THREE.BoxGeometry(.07, .34, .5), irisM, [-1.02, -.44, 0]); eye.add(irisT, irisB);
  const iris = new THREE.Group(); iris.add(irisT, irisB); eye.add(iris);
  const pupil = mesh(new THREE.BoxGeometry(.02, .54, .02), new THREE.MeshBasicMaterial({ color: '#111', transparent: true, opacity: .35 }), [-1.03, 0, 0]); eye.add(pupil);
  const lens = mesh(new THREE.SphereGeometry(.34, 32, 20), glass('#dff0ff', .7), [-.78, 0, 0], null, [.42, 1, 1]); eye.add(lens);
  const nerve = tube([[1.15, 0, 0], [1.6, .05, 0], [2.3, .2, 0]], .17, mat('#f0d040', { roughness: .4 }), 20, 12); eye.add(nerve);
  // الأشعة
  const rays = new THREE.Group(); root.add(rays);
  const rm = new THREE.MeshBasicMaterial({ color: '#ffd040', transparent: true, opacity: .75 });
  const seg = (a, b) => { const d = b.clone().sub(a), L = d.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, L, 6), rm); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.userData.glow = true; rays.add(m); };
  for (const y of [-.5, 0, .5]) { const A = V(-2.4, 1.6 + y, 0), L1 = V(1.2 - .78, 1.6 + y * .35, 0), R = V(3.1, 1.6 - y * .25, 0); seg(A, L1); seg(L1, R); }
  const img = new THREE.Group(); img.position.set(3.05, 1.6, 0); img.rotation.z = Math.PI; img.scale.setScalar(.22); root.add(img); img.add(mesh(new THREE.SphereGeometry(.75, 20, 14), mat('#d02a20'))); img.add(mesh(new THREE.CylinderGeometry(.03, .025, .3, 8), mat('#5a3a1a'), [0, .78, 0]));
  let light = 1;
  const parts = [
    { id: 'cornea', name: 'القرنية', info: 'عندَ سقوطِ الضوءِ على العينِ يمرُّ أوّلًا بنسيجٍ شفّافٍ يغطّي العينَ يسمّى القرنيّة.', objs: [cornea], at: anchor(eye, [-1.5, .7, 0]) },
    { id: 'pupil', name: 'البؤبؤ (الحدقة)', info: 'فتحةٌ سوداءُ في وسطِ العينِ يمرُّ منها الضوء.', objs: [pupil], at: anchor(eye, [-1.4, -.4, .3]) },
    { id: 'iris', name: 'القزحية', info: 'الجزءُ الملوّنُ من العين، وهناك عضلاتٌ تعملُ على توسيعِ أو تضييقِ القزحيّةِ المحيطةِ بالبؤبؤ لتتحكّمَ في كمّيّةِ الضوءِ الذي يدخلُ فيه.', objs: [irisT, irisB], at: anchor(eye, [-1.3, -.8, 0]) },
    { id: 'lens', name: 'العدسة', info: 'يمرُّ الضوءُ بالعدسةِ التي تكسرُه وتركّزُه في مؤخّرِ العين.', objs: [lens], at: anchor(eye, [-.78, .6, 0]) },
    { id: 'nerve', name: 'العصب البصري', info: 'ينقلُ العصبُ البصريُّ المعلوماتِ عن الضوءِ إلى الدماغِ الذي يستخدمُها لتكوينِ الصورة.', objs: [nerve], at: anchor(eye, [1.9, .6, 0]) },
    { id: 'image', name: 'الصورة', info: 'تتكوّنُ الصورةُ في مؤخّرِ العين، والدماغُ يكوّنُ الصورة. يمكنُ للطفلةِ رؤيةُ التفّاحةِ عندما يدخلُ الضوءُ المنعكسُ عنها إلى عينيها.', objs: [...img.children, retina], at: anchor(root, [3.1, 2.6, 0]) },
    { id: 'apple', name: 'التفّاحة', info: 'لكي نرى الأجسامَ لا بدَّ للضوءِ أن ينعكسَ عن هذه الأجسامِ ويدخلَ العين.', objs: apple.children, at: anchor(apple, [0, 1.2, 0]) }
  ];
  const steps = ['apple', 'cornea', 'pupil', 'lens', 'image', 'nerve'].map(id => { const q = parts.find(x => x.id === id); return { t: q.name, d: q.info, id }; });
  return {
    root, parts,
    update(dt, t) { const r = lerp(.3, .08, clamp(light / 3)); irisT.position.y = r + .17; irisB.position.y = -r - .17; pupil.scale.y = r / .27; rm.opacity = .4 + light * .15; },
    cam: { pos: [.3, 2.4, 9.5], target: [.3, 1.6, 0] }, inpage: { pos: [.3, 2, 8.5], target: [.3, 1.6, 0] },
    controls: [{ type: 'steps', steps, value: -1, on: i => api.select(steps[i].id) }, { type: 'slider', label: 'شدّة الضوء', min: 0, max: 3, step: .5, value: 1, fmt: v => v < 1 ? 'خافت' : v < 2 ? 'متوسط' : 'شديد', on: v => { light = v; api.toast(v >= 2 ? 'في الضوءِ الشديدِ تضيّقُ القزحيّةُ البؤبؤَ فيدخلُ ضوءٌ أقلّ.' : v < 1 ? 'في الضوءِ الخافتِ يتّسعُ البؤبؤُ ليدخلَ ضوءٌ أكثر.' : ''); } }],
    quiz: [{ q: 'المس النسيجَ الشفّافَ الذي يغطّي العين.', a: 'cornea' }, { q: 'المس الجزءَ الملوّنَ من العين.', a: 'iris' }, { q: 'المس ما ينقلُ المعلوماتِ إلى الدماغ.', a: 'nerve' }]
  };
}

/* ───────── ص ١٧٠–١٧٢: الدائرة الكهربائية وتحولات الطاقة ───────── */
export function circuitModel(api) {
  const root = new THREE.Group();
  root.add(mesh(new THREE.BoxGeometry(7, .25, 4.2), mat('#d8c4a0', { map: noiseTexture('#d8c4a0', '#b8a07a', 1200) }), [0, -.125, 0]));
  const wireM = mat('#2a5ad8', { roughness: .4 });
  const C = [[-2.6, .15, 1.4], [2.6, .15, 1.4], [2.6, .15, -1.4], [-2.6, .15, -1.4]];
  // البطارية
  const bat = new THREE.Group(); bat.position.set(0, .4, 1.4); root.add(bat);
  bat.add(mesh(new THREE.CylinderGeometry(.32, .32, 1.6, 32), mat('#2a2a2a', { metalness: .4, roughness: .3 }), [0, 0, 0], [0, 0, Math.PI / 2]));
  bat.add(mesh(new THREE.CylinderGeometry(.33, .33, .7, 32), mat('#e8a020', { metalness: .4, roughness: .3 }), [-.45, 0, 0], [0, 0, Math.PI / 2]));
  bat.add(mesh(new THREE.CylinderGeometry(.12, .12, .14, 16), mat('#c8ced6', { metalness: .9 }), [-.86, 0, 0], [0, 0, Math.PI / 2]));
  label(bat, '+', [-.45, .55, 0], .3, '#b01818'); label(bat, '−', [.45, .55, 0], .3, '#222');
  // المفتاح
  const sw = new THREE.Group(); sw.position.set(2.6, .2, 0); root.add(sw);
  sw.add(mesh(new THREE.BoxGeometry(.7, .2, 1.2), mat('#8ac04a'), [0, 0, 0]));
  const lever = new THREE.Group(); lever.position.set(0, .15, .4); sw.add(lever); lever.add(mesh(new THREE.BoxGeometry(.1, .08, .9), mat('#c8ced6', { metalness: .9, roughness: .2 }), [0, 0, -.45]));
  // الجهاز: مصباح / جرس / مروحة
  const dev = new THREE.Group(); dev.position.set(0, .2, -1.4); root.add(dev);
  const bulb = new THREE.Group(); dev.add(bulb);
  bulb.add(mesh(new THREE.CylinderGeometry(.22, .22, .35, 20), mat('#b8bcc4', { metalness: .8 }), [0, .2, 0]));
  const glassB = mesh(new THREE.SphereGeometry(.55, 32, 24), glass('#fff8d0', .4), [0, .85, 0]); bulb.add(glassB);
  const fil = tube([[-.12, .55, 0], [-.08, .8, 0], [0, .7, 0], [.08, .8, 0], [.12, .55, 0]], .015, mat('#6a4a2a', { emissive: '#000' }), 20, 6); bulb.add(fil);
  const halo = mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: '#ffe680', transparent: true, opacity: 0, depthWrite: false }), [0, .85, 0]); halo.userData.glow = true; bulb.add(halo);
  const pl = new THREE.PointLight('#ffd870', 0, 8); pl.position.set(0, 1, 0); bulb.add(pl);
  const bell = new THREE.Group(); dev.add(bell); bell.add(mesh(new THREE.SphereGeometry(.55, 32, 20, 0, TAU, 0, Math.PI / 2), mat('#c8a040', { metalness: .9, roughness: .25, side: THREE.DoubleSide }), [0, .7, 0])); bell.add(mesh(new THREE.BoxGeometry(.3, .5, .3), mat('#555'), [0, .25, 0]));
  const fan = new THREE.Group(); dev.add(fan); fan.add(mesh(new THREE.CylinderGeometry(.08, .1, .9, 12), mat('#e8e8ec'), [0, .45, 0])); const blades = new THREE.Group(); blades.position.set(0, 1.0, .1); fan.add(blades); for (let i = 0; i < 3; i++) { const b = mesh(new THREE.BoxGeometry(.18, .55, .02), mat('#5ab0e0'), [0, .3, 0]); const h = new THREE.Group(); h.rotation.z = i / 3 * TAU; h.add(b); blades.add(h); } fan.add(mesh(new THREE.TorusGeometry(.65, .02, 6, 40), mat('#ccc'), [0, 1, .1]));
  // الأسلاك
  const wires = new THREE.Group(); root.add(wires);
  const segs = [[[-.86, .4, 1.4], [-2.6, .15, 1.4], [-2.6, .15, -1.4], [-.25, .2, -1.4]], [[.8, .4, 1.4], [2.6, .15, 1.4], [2.6, .3, .45]], [[2.6, .3, -.5], [2.6, .15, -1.4], [.25, .2, -1.4]]];
  segs.forEach(s => wires.add(tube(s, .045, wireM, 40, 8)));
  const flow = new Flow(root, '#ffe040', .06, 60); flow.addPath(curve([[.8, .45, 1.4], [2.6, .2, 1.4], [2.6, .2, -1.4], [0, .3, -1.4], [-2.6, .2, -1.4], [-2.6, .2, 1.4], [-.86, .45, 1.4]]), .25);
  const st = label(root, '', [0, 3.3, 0], .3);
  let closed = false, devK = 0;
  function apply() { bulb.visible = devK === 0; bell.visible = devK === 1; fan.visible = devK === 2; lever.rotation.x = closed ? 0 : -.7; flow.on = closed; if (!closed) flow.clear(); setTxt(st, closed ? ['الدائرةُ مغلقة: كهربائيّة ← ضوئيّة', 'الدائرةُ مغلقة: كهربائيّة ← صوتيّة', 'الدائرةُ مغلقة: كهربائيّة ← حركيّة'][devK] : 'الدائرةُ مفتوحة: لا يمرُّ التيّار', closed ? '#1a7a3a' : '#b01818'); api.refreshParts(); }
  const parts0 = [
    { id: 'battery', name: 'البطارية', info: 'مصدرُ الطاقةِ الكهربائيّةِ في الدائرة.', objs: bat.children.filter(o => o.isMesh), at: anchor(bat, [0, .8, 0]) },
    { id: 'wires', name: 'أسلاك التوصيل', info: 'تُصنعُ من موادَّ موصلةٍ كالنحاس، وتعملُ على نقلِ الكهرباءِ بينَ باقي مكوّناتِ الدائرةِ الكهربائيّة.', objs: wires.children, at: anchor(root, [-2.6, .6, 0]) },
    { id: 'switch', name: 'المفتاح الكهربائي', info: 'جهازٌ يعملُ على فتحِ وغلقِ الدائرة.', objs: [...sw.children.filter(o => o.isMesh), ...lever.children], at: anchor(sw, [0, .7, 0]) }
  ];
  const devParts = [
    { id: 'bulb', name: 'المصباح الكهربائي', info: 'الجهازُ الذي يستهلكُ الطاقةَ ويزوّدُنا بالضوء؛ تتحوّلُ فيه الطاقةُ الكهربائيّةُ إلى ضوء.', objs: [glassB, ...bulb.children.filter(o => o.isMesh && o !== halo)], at: anchor(dev, [0, 1.7, 0]) },
    { id: 'bell', name: 'الجرس', info: 'تتحوّلُ فيه الطاقةُ الكهربائيّةُ إلى طاقةٍ صوتيّة.', objs: bell.children, at: anchor(dev, [0, 1.5, 0]) },
    { id: 'fan', name: 'المروحة', info: 'تتحوّلُ فيها الطاقةُ الكهربائيّةُ إلى طاقةٍ حركيّة.', objs: [...fan.children.filter(o => o.isMesh), ...blades.children.flatMap(h => h.children)], at: anchor(dev, [0, 1.9, 0]) }
  ];
  const out = {
    root, get parts() { return [...parts0, devParts[devK]]; },
    update(dt, t) { flow.update(dt); const on = closed ? 1 : 0; if (devK === 0) { halo.material.opacity = on * (.28 + Math.sin(t * 40) * .02); pl.intensity = on * 4; fil.material.emissive.set(on ? '#ffb020' : '#000000'); fil.material.emissiveIntensity = on * 2; glassB.material.color.set(on ? '#fff2a0' : '#fff8d0'); } if (devK === 1) bell.rotation.z = on * Math.sin(t * 50) * .06; if (devK === 2) blades.rotation.z -= on * dt * 14; },
    cam: { pos: [0, 5.2, 6.4], target: [0, .5, 0] }, inpage: { pos: [0, 5.6, 4.2], target: [0, .4, 0] },
    controls: [
      { type: 'button', label: '🔌 أغلقِ الدائرة (المفتاح)', toggle: true, on: v => { closed = v; apply(); } },
      { type: 'seg', label: 'الجهاز في الدائرة', options: ['مصباح', 'جرس', 'مروحة'], value: 0, on: k => { devK = k; apply(); } }
    ],
    legend: [['#ffe040', 'التيّار الكهربائي']],
    quiz: [{ q: 'المس مصدرَ الطاقةِ في الدائرة.', a: 'battery' }, { q: 'المس ما يفتحُ الدائرةَ ويغلقُها.', a: 'switch' }]
  };
  setTimeout(apply, 0);
  return out;
}
