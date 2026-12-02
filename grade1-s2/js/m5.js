// مجسّمات الصف الأول – الجزء الثاني (الطقس • المادة • الحركة والطاقة) — مطابقة لأشكال الكتاب
import { THREE, mat, glass, mesh, tube, anchor, V, noiseTexture, organGeo, fbm3, tissue, proxy } from './kit.js';
import { txt, setTxt } from './models6a.js';
const TAU = Math.PI * 2;
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

function ground(r, c1, c2, y = -.15, h = .3) { return mesh(new THREE.CylinderGeometry(r, r + .12, h, 72), mat('#fff', { map: noiseTexture(c1, c2, 4000) }), [0, y, 0]); }
function blobShadow(r = .6, op = .35) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, `rgba(0,0,0,${op})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.userData.glow = true; return m;
}
function glowOn(objs, on, color = '#ffd84a') { objs.forEach(o => o.traverse && o.traverse(m => { if (m.isMesh && m.material && m.material.emissive) { m.material.emissive.set(on ? color : '#000'); m.material.emissiveIntensity = on ? .35 : 0; } })); }
// طفلٌ مبسّط (للمشاهد التي فيها أشخاص)
function kid(shirt = '#f2d84a', pants = '#2a3550', skin = '#d9a77c', hair = '#2a1a10') {
  const g = new THREE.Group(); const sk = mat(skin, { roughness: .6 });
  const torso = mesh(new THREE.CapsuleGeometry(.2, .42, 8, 18), mat(shirt, { roughness: .8 }), [0, 1.0, 0]); g.add(torso);
  const head = mesh(new THREE.SphereGeometry(.19, 28, 20), sk, [0, 1.52, 0]); g.add(head);
  const hr = mesh(new THREE.SphereGeometry(.2, 28, 16, 0, TAU, 0, 1.5), mat(hair, { roughness: .9 }), [0, 1.56, -.01]); g.add(hr);
  const legs = [], arms = [];
  for (const s of [-1, 1]) {
    const lg = new THREE.Group(); lg.position.set(s * .1, .74, 0); g.add(lg); lg.add(mesh(new THREE.CapsuleGeometry(.08, .5, 6, 12), mat(pants, { roughness: .85 }), [0, -.33, 0])); lg.add(mesh(new THREE.BoxGeometry(.13, .07, .24), mat('#f4f4f4'), [0, -.68, .05])); legs.push(lg);
    const am = new THREE.Group(); am.position.set(s * .27, 1.22, 0); g.add(am); am.add(mesh(new THREE.CapsuleGeometry(.06, .42, 6, 12), mat(shirt, { roughness: .8 }), [0, -.22, 0])); am.add(mesh(new THREE.SphereGeometry(.065, 14, 10), sk, [0, -.5, 0])); arms.push(am);
  }
  g.userData = { torso, head, legs, arms }; return g;
}
// ظلٌّ مسقطٌ على مستوى الأرض (بدلَ خرائطِ الظلال الثقيلة)
function planarShadow(src, matS) {
  const g = new THREE.Group(); src.updateMatrixWorld(true);
  src.traverse(o => { if (o.isMesh && !o.userData.glow) { const m = new THREE.Mesh(o.geometry, matS); m.matrixAutoUpdate = false; m.userData.src = o; m.userData.glow = true; g.add(m); } });
  g.userData.update = (L, y = .012) => { // L: اتّجاهٌ نحوَ الضوء
    const P = new THREE.Matrix4().set(1, -L.x / L.y, 0, L.x / L.y * y, 0, 0, 0, y, 0, -L.z / L.y, 1, L.z / L.y * y, 0, 0, 0, 1);
    g.children.forEach(m => { m.userData.src.updateMatrixWorld(true); m.matrix.multiplyMatrices(P, m.userData.src.matrixWorld); m.matrixWorldNeedsUpdate = true; });
  };
  return g;
}

/* ═════════ ١) أدوات قياس الطقس (ص ١٦) ═════════ */
export function wtoolsModel(api) {
  const root = new THREE.Group(); let temp = 25, rain = .35, dir = 1, t = 0, vaneA = 0;
  root.add(ground(3.6, '#6fa64a', '#4f8a32'));
  // ── مقياسُ الحرارة على لوحٍ أبيض ──
  const TH = new THREE.Group(); TH.position.set(2.2, 0, 0); root.add(TH);
  TH.add(mesh(new THREE.CylinderGeometry(.035, .035, 2.6, 12), mat('#9aa4ac', { metalness: .6, roughness: .35 }), [0, 1.3, -.12]));
  const board = mesh(new THREE.BoxGeometry(.5, 2.2, .06), mat('#fbfbf8', { roughness: .4 }), [0, 1.65, 0]); TH.add(board);
  const scaleC = document.createElement('canvas'); scaleC.width = 128; scaleC.height = 512; { const g = scaleC.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 512); g.strokeStyle = '#c33'; g.fillStyle = '#c33'; g.font = 'bold 18px Tajawal,Arial'; for (let k = 0; k <= 50; k += 2) { const y = 470 - k * 8.4; g.lineWidth = k % 10 ? 1.5 : 3; g.beginPath(); g.moveTo(k % 10 ? 84 : 76, y); g.lineTo(100, y); g.stroke(); if (k % 10 === 0) g.fillText(AR(k), 34, y + 6); } }
  const sTex = new THREE.CanvasTexture(scaleC); sTex.colorSpace = THREE.SRGBColorSpace;
  TH.add(mesh(new THREE.PlaneGeometry(.46, 2.1), new THREE.MeshStandardMaterial({ map: sTex, roughness: .5 }), [0, 1.65, .032]));
  const tubeG = mesh(new THREE.CylinderGeometry(.045, .045, 1.9, 20), glass('#eaf6ff', .35), [.07, 1.75, .07]); TH.add(tubeG);
  const bulb = mesh(new THREE.SphereGeometry(.085, 24, 16), mat('#d42020', { roughness: .25, clearcoat: 1 }), [.07, .76, .07]); TH.add(bulb);
  const col = mesh(new THREE.CylinderGeometry(.022, .022, 1, 12), mat('#e02424', { roughness: .3, emissive: '#600', emissiveIntensity: .2 }), [.07, 0, .07]); TH.add(col);
  const tLbl = txt('', .22, '#b01818'); tLbl.position.set(0, 3.05, .1); TH.add(tLbl);
  // ── مقياسُ المطر على عمودٍ أحمر ──
  const RG = new THREE.Group(); RG.position.set(0, 0, .3); root.add(RG);
  RG.add(mesh(new THREE.CylinderGeometry(.06, .06, 1.4, 16), mat('#c0262a', { roughness: .4 }), [0, .7, 0]));
  RG.add(mesh(new THREE.BoxGeometry(.5, .06, .5), mat('#c0262a'), [0, 1.42, 0]));
  const cyl = mesh(new THREE.CylinderGeometry(.22, .2, 1.3, 40, 1, true), glass('#f4fbff', .3, { side: THREE.DoubleSide }), [0, 2.1, 0]); RG.add(cyl);
  RG.add(mesh(new THREE.CylinderGeometry(.34, .22, .22, 40, 1, true), glass('#f4fbff', .35, { side: THREE.DoubleSide }), [0, 2.86, 0]));
  RG.add(mesh(new THREE.CylinderGeometry(.21, .21, .03, 32), mat('#ddd'), [0, 1.46, 0]));
  for (let k = 1; k < 12; k++) RG.add(mesh(new THREE.BoxGeometry(k % 5 ? .06 : .12, .01, .01), mat('#1a3a8a'), [-.16, 1.48 + k * .1, .14]));
  const water = mesh(new THREE.CylinderGeometry(.195, .195, 1, 32), glass('#3aa0ff', .6), [0, 1.5, 0]); RG.add(water);
  const rLbl = txt('', .22, '#1a4a9a'); rLbl.position.set(0, 3.25, 0); RG.add(rLbl);
  const drops = new THREE.Group(); root.add(drops); const dm = new THREE.MeshBasicMaterial({ color: '#7cc4ff', transparent: true, opacity: .8 }); const dg = new THREE.SphereGeometry(.03, 6, 5);
  for (let i = 0; i < 70; i++) { const d = new THREE.Mesh(dg, dm); d.scale.y = 2.4; d.position.set(-3 + Math.random() * 6, Math.random() * 4.2, -1.8 + Math.random() * 3.6); d.userData.glow = true; drops.add(d); }
  // ── دوّارةُ الرياح ──
  const WV = new THREE.Group(); WV.position.set(-2.2, 0, 0); root.add(WV);
  WV.add(mesh(new THREE.CylinderGeometry(.04, .05, 2.6, 14), mat('#6b7178', { metalness: .7, roughness: .35 }), [0, 1.3, 0]));
  const cross = new THREE.Group(); cross.position.y = 2.25; WV.add(cross); const cm = mat('#7a8088', { metalness: .7, roughness: .3 });
  [['ش', 0, -1], ['ج', 0, 1], ['ق', 1, 0], ['غ', -1, 0]].forEach(([l, x, z]) => { cross.add(mesh(new THREE.CylinderGeometry(.015, .015, .62, 8), cm, [x * .31, 0, z * .31], [x ? 0 : Math.PI / 2, 0, x ? Math.PI / 2 : 0])); const s = txt(l, .2, '#222'); s.position.set(x * .72, .05, z * .72); cross.add(s); });
  const vane = new THREE.Group(); vane.position.y = 2.62; WV.add(vane);
  const am = mat('#5a6068', { metalness: .8, roughness: .28 });
  vane.add(mesh(new THREE.CylinderGeometry(.018, .018, 1.4, 10), am, [0, 0, 0], [0, 0, Math.PI / 2]));
  vane.add(mesh(new THREE.ConeGeometry(.08, .26, 4), am, [.78, 0, 0], [0, 0, -Math.PI / 2]));
  const tail = new THREE.Shape(); tail.moveTo(0, 0); tail.lineTo(-.34, .2); tail.lineTo(-.34, -.2); tail.lineTo(0, 0);
  vane.add(mesh(new THREE.ExtrudeGeometry(tail, { depth: .015, bevelEnabled: false }), am, [-.5, 0, -.008]));
  const vLbl = txt('', .22, '#333'); vLbl.position.set(0, 3.25, 0); WV.add(vLbl);
  const DIRS = ['الشمال', 'الشرق', 'الجنوب', 'الغرب'];
  function apply() {
    const h = clamp(temp / 50) * 1.75; col.scale.y = Math.max(.02, h); col.position.y = .8 + h / 2;
    setTxt(tLbl, AR(Math.round(temp)) + '° س', '#b01818');
    const w = clamp(rain) * 1.15; water.scale.y = Math.max(.01, w); water.position.y = 1.49 + w / 2; setTxt(rLbl, 'المطر: ' + AR(Math.round(rain * 50)) + ' مم', '#1a4a9a');
    drops.visible = rain > .05; setTxt(vLbl, 'الرياح من ' + DIRS[dir], '#333');
  }
  apply();
  const parts = [
    { id: 'thermo', name: 'مقياسُ الحرارة', info: 'يقيسُ درجةَ الحرارة.\nعندما يسخنُ الهواءُ يرتفعُ السائلُ الأحمرُ في الأنبوب، وعندما يبردُ ينخفض.', objs: [board, tubeG, bulb, col], at: anchor(TH, [0, 2.85, 0]) },
    { id: 'rain', name: 'مقياسُ المطر', info: 'يقيسُ كمّيّةَ المطر.\nيتجمّعُ ماءُ المطرِ في الأسطوانةِ المدرّجة، فنقرأُ ارتفاعَه.', objs: [cyl, water], at: anchor(RG, [0, 3.05, 0]) },
    { id: 'vane', name: 'دوّارةُ الرياح', info: 'تحدّدُ اتّجاهَ حركةِ الرياح.\nيشيرُ رأسُ السهمِ إلى الجهةِ التي تهبُّ منها الرياح.', objs: vane.children, at: anchor(WV, [0, 3, 0]) }
  ];
  return {
    root, parts,
    update(dt) {
      t += dt; const tg = [Math.PI / 2, 0, -Math.PI / 2, Math.PI][dir] + Math.sin(t * 2.3) * .12; vaneA = damp(vaneA, tg, 3, dt); vane.rotation.y = vaneA;
      if (drops.visible) drops.children.forEach((d, i) => { d.position.y -= dt * (3 + rain * 3); if (d.position.y < 0) d.position.y = 4.2; d.visible = i < 10 + rain * 60; });
    },
    cam: { pos: [0, 2.6, 8.2], target: [0, 1.6, 0] }, inpage: { pos: [0, 2.2, 8.4], target: [0, 1.6, 0] },
    controls: [
      { type: 'slider', label: '🌡️ درجةُ حرارةِ الهواء', min: 0, max: 50, step: 1, value: temp, fmt: v => v + '° س', on: v => { temp = v; apply(); } },
      { type: 'slider', label: '🌧️ كمّيّةُ المطر', min: 0, max: 1, step: .02, value: rain, fmt: v => Math.round(v * 50) + ' مم', on: v => { rain = v; apply(); } },
      { type: 'seg', label: '🧭 من أينَ تهبُّ الرياح؟', options: ['شمال', 'شرق', 'جنوب', 'غرب'], value: dir, on: k => { dir = k; apply(); } }
    ],
    legend: [['#e02424', 'السائلُ في مقياسِ الحرارة'], ['#3aa0ff', 'ماءُ المطرِ المتجمّع']],
    quiz: [{ q: 'المس الأداةَ التي تقيسُ كمّيّةَ المطر.', a: 'rain' }, { q: 'المس الأداةَ التي تحدّدُ اتّجاهَ حركةِ الرياح.', a: 'vane' }, { q: 'المس الأداةَ التي تقيسُ درجةَ الحرارة.', a: 'thermo' }]
  };
}

/* ═════════ ٢) الشجرة في الفصول الأربعة (ص ٢٥) ═════════ */
export function seasonsModel(api) {
  const root = new THREE.Group(); let season = 0, t = 0, k = 1;
  const grassM = mat('#fff', { map: noiseTexture('#7cc35a', '#5aa83a', 4000) });
  const gnd = mesh(new THREE.CylinderGeometry(3.2, 3.3, .3, 72), grassM, [0, -.15, 0]); root.add(gnd);
  const snow = mesh(new THREE.CylinderGeometry(3.22, 3.22, .06, 72), mat('#f6fbff', { roughness: .9 }), [0, .02, 0]); root.add(snow);
  const T = new THREE.Group(); root.add(T); const bark = tissue('#5e4532', { kind: 'vein', bumpScale: 2.4, roughness: .9, clearcoat: 0, sheen: 0 });
  const trunk = tube([[0, 0, 0], [.05, .8, 0], [-.04, 1.6, .02]], .18, bark, 24, 14); T.add(trunk);
  const branches = new THREE.Group(); T.add(branches); const tips = [];
  [[.0, 1.6, 0, .9, 2.8, .2], [0, 1.5, 0, -1.0, 2.6, -.1], [0, 1.4, 0, .2, 3.0, -.6], [0, 1.7, 0, -.3, 3.1, .5], [0, 1.2, 0, 1.2, 2.1, -.3], [0, 1.25, 0, -1.2, 2.0, .3], [0, 1.8, 0, .6, 3.2, .4]].forEach(([x0, y0, z0, x1, y1, z1]) => {
    const mid = [(x0 + x1) / 2 + (Math.random() - .5) * .2, (y0 + y1) / 2 + .1, (z0 + z1) / 2]; branches.add(tube([[x0, y0, z0], mid, [x1, y1, z1]], .06, bark, 16, 8)); tips.push(V(x1, y1, z1));
    for (let s = 0; s < 3; s++) { const e = V(x1 + (Math.random() - .5) * .7, y1 + .2 + Math.random() * .4, z1 + (Math.random() - .5) * .7); branches.add(tube([[x1, y1, z1], e], .022, bark, 6, 6)); tips.push(e); }
  });
  const leafM = new THREE.MeshPhysicalMaterial({ color: '#4f9a32', roughness: .7, sheen: .6, sheenColor: new THREE.Color('#e8ffcc') });
  const crown = new THREE.Group(); T.add(crown); const blobG = organGeo(1, v => v.multiplyScalar(1 + fbm3(v.x * 2.4, v.y * 2.4, v.z * 2.4) * .3), 28, 20);
  [[0, 2.7, 0, 1.15], [.8, 2.45, .2, .8], [-.85, 2.4, -.1, .82], [.1, 3.25, -.2, .8], [-.2, 2.6, .7, .7], [.4, 2.6, -.7, .72], [-.5, 3.05, .3, .6]].forEach(([x, y, z, r]) => crown.add(mesh(blobG, leafM, [x, y, z], null, [r, r * .85, r])));
  const flowers = new THREE.Group(); T.add(flowers); const fm = mat('#ffffff', { roughness: .5, emissive: '#ffe0f0', emissiveIntensity: .15 }); const fg = new THREE.SphereGeometry(.07, 8, 6);
  const fruits = new THREE.Group(); T.add(fruits); const frm = mat('#d8352a', { roughness: .3, clearcoat: .8 }); const frg = new THREE.SphereGeometry(.11, 16, 12);
  for (let i = 0; i < 70; i++) { const b = crown.children[i % crown.children.length], d = V(Math.random() - .5, Math.random() - .3, Math.random() - .5).normalize(); const p = b.position.clone().add(d.multiplyScalar(b.scale.x * .95)); if (i < 60) flowers.add(mesh(fg, fm, p.toArray())); if (i % 3 === 0) fruits.add(mesh(frg, frm, p.clone().add(V(0, -.05, 0)).toArray())); }
  const falling = new THREE.Group(); root.add(falling); const lfG = new THREE.CircleGeometry(.08, 6); lfG.scale(1, 1.6, 1);
  const lfM = [mat('#e2892a', { side: THREE.DoubleSide }), mat('#c9561f', { side: THREE.DoubleSide }), mat('#e8b630', { side: THREE.DoubleSide })];
  for (let i = 0; i < 40; i++) { const l = mesh(lfG, lfM[i % 3], [(Math.random() - .5) * 3.6, Math.random() * 3.4, (Math.random() - .5) * 3.6], [Math.random() * 3, Math.random() * 3, 0]); l.userData.v = .4 + Math.random() * .5; falling.add(l); }
  const litter = new THREE.Group(); root.add(litter); for (let i = 0; i < 90; i++) { const a = Math.random() * TAU, r = Math.random() * 2.4; litter.add(mesh(lfG, lfM[i % 3], [Math.cos(a) * r, .02, Math.sin(a) * r], [-Math.PI / 2, 0, Math.random() * 3])); }
  const sflakes = new THREE.Group(); root.add(sflakes); const sfm = new THREE.MeshBasicMaterial({ color: '#ffffff' }); const sfg = new THREE.SphereGeometry(.035, 6, 5);
  for (let i = 0; i < 80; i++) { const s = new THREE.Mesh(sfg, sfm); s.position.set((Math.random() - .5) * 6, Math.random() * 4.5, (Math.random() - .5) * 6); s.userData.glow = true; sflakes.add(s); }
  const sun = mesh(new THREE.SphereGeometry(.35, 24, 16), mat('#ffd34a', { emissive: '#ffb020', emissiveIntensity: .9 }), [2.4, 4.1, -1]); root.add(sun);
  const lbl = txt('', .36, '#1a5a1a'); lbl.position.set(0, 4.6, 0); root.add(lbl);
  const S = [
    { n: 'الربيع', c: '#4f9a32', crown: 1, info: 'الجوُّ معتدل، تنمو الأوراقُ الخضراءُ وتتفتّحُ الأزهار.', g: ['#7cc35a', '#5aa83a'] },
    { n: 'الصيف', c: '#2f7a22', crown: 1, info: 'أشدُّ الفصولِ حرارة، تكتملُ الأوراقُ وتظهرُ الثمار.', g: ['#8fbf4a', '#6a9a32'] },
    { n: 'الخريف', c: '#d0782a', crown: .7, info: 'الطقسُ دافئ، تتغيّرُ ألوانُ الأوراقِ وتتساقط.', g: ['#b8a04a', '#94803a'] },
    { n: 'الشتاء', c: '#4f9a32', crown: 0, info: 'أشدُّ الفصولِ برودة، الأغصانُ بلا أوراق، وقد تتساقطُ الثلوج.', g: ['#d8dde0', '#c4cacd'] }];
  function apply() {
    const s = S[season]; leafM.color.set(s.c); flowers.visible = season === 0; fruits.visible = season === 1; falling.visible = season === 2; litter.visible = season === 2; sflakes.visible = season === 3; snow.visible = season === 3;
    sun.scale.setScalar(season === 1 ? 1.35 : season === 3 ? .7 : 1); sun.material.emissiveIntensity = season === 1 ? 1.2 : season === 3 ? .3 : .8;
    gnd.material.map = noiseTexture(s.g[0], s.g[1], 4000); gnd.material.needsUpdate = true;
    setTxt(lbl, s.n, '#1a5a1a'); api.toast(s.n + ': ' + s.info); api.setControl(0, season);
  }
  setTimeout(apply, 0);
  const parts = [
    { id: 'leaves', name: 'الأوراق', info: 'خضراءُ في الربيعِ والصيف، تتغيّرُ ألوانُها وتتساقطُ في الخريف، وتختفي في الشتاء.', objs: crown.children, at: anchor(T, [0, 3.6, 0]) },
    { id: 'branches', name: 'الجذعُ والأغصان', info: 'تبقى في كلِّ الفصول، وتظهرُ عاريةً في الشتاء.', objs: [trunk, ...branches.children], at: anchor(T, [.4, 1.1, .3]) },
    { id: 'flowers', name: 'الأزهار', info: 'في الربيعِ تبدأُ أزهارُ النباتاتِ في الظهور.', objs: flowers.children, at: anchor(T, [-1, 3, .5]) },
    { id: 'fruits', name: 'الثمار', info: 'كثيرٌ من النباتاتِ تثمرُ في فصلِ الصيف.', objs: fruits.children, at: anchor(T, [1, 2.6, .5]) }
  ];
  return {
    root, parts,
    update(dt) {
      t += dt; k = damp(k, S[season].crown, 2.5, dt); crown.visible = k > .03; crown.scale.setScalar(.2 + .8 * k); crown.position.y = (1 - (.2 + .8 * k)) * 2.7;
      if (falling.visible) falling.children.forEach(l => { l.position.y -= dt * l.userData.v; l.rotation.x += dt * 2; l.position.x += Math.sin(t * 2 + l.position.y) * dt * .3; if (l.position.y < .03) l.position.y = 3.2; });
      if (sflakes.visible) sflakes.children.forEach(s => { s.position.y -= dt * .6; s.position.x += Math.sin(t + s.position.y * 3) * dt * .1; if (s.position.y < 0) s.position.y = 4.5; });
    },
    cam: { pos: [0, 3, 8.2], target: [0, 2, 0] }, inpage: { pos: [0, 2.6, 8.4], target: [0, 2, 0] },
    controls: [
      { type: 'seg', label: 'اخترِ الفصل', options: ['الربيع', 'الصيف', 'الخريف', 'الشتاء'], value: 0, on: v => { season = v; apply(); } },
      { type: 'steps', value: -1, steps: S.map(s => ({ t: s.n, d: s.info })), on: i => { season = i; apply(); } }
    ],
    legend: [['#4f9a32', 'أوراقٌ خضراء'], ['#d0782a', 'أوراقُ الخريف'], ['#ffffff', 'أزهارٌ أو ثلج']],
    quiz: [{ q: 'اخترِ «الربيع» ثم المس الأزهار.', a: 'flowers' }, { q: 'المس الجزءَ الذي تتساقطُ منه الأوراقُ في الخريف.', a: 'leaves' }, { q: 'في الشتاءِ يبقى هذا الجزءُ ظاهرًا. المسْه.', a: 'branches' }]
  };
}

/* ═════════ ٣) الميزان ذو الكفّتين (ص ٣٦) ═════════ */
function rabbitShape() {
  const s = new THREE.Shape(); s.moveTo(-.55, 0); s.bezierCurveTo(-.7, .35, -.55, .7, -.2, .72); s.bezierCurveTo(-.05, .75, .05, .78, .12, .9);
  s.bezierCurveTo(.02, 1.3, .05, 1.6, .16, 1.62); s.bezierCurveTo(.24, 1.6, .26, 1.25, .24, 1.0); s.bezierCurveTo(.3, 1.35, .42, 1.5, .48, 1.42); s.bezierCurveTo(.54, 1.3, .44, 1.05, .34, .9);
  s.bezierCurveTo(.5, .82, .52, .62, .38, .52); s.bezierCurveTo(.5, .3, .45, .05, .3, 0); s.lineTo(-.55, 0); return s;
}
export function balanceModel(api) {
  const root = new THREE.Group(); let mode = 0, ang = 0, va = 0, t = 0;
  const yel = mat('#f2c614', { roughness: .35, clearcoat: .6 }), grn = mat('#2aa84a', { roughness: .3, clearcoat: .7 });
  root.add(blobShadow(2.6, .25));
  const base = new THREE.Group(); root.add(base);
  base.add(mesh(new THREE.BoxGeometry(1.4, .12, .9), yel, [0, .06, 0])); base.add(mesh(new THREE.BoxGeometry(.32, 1.0, .5), yel, [0, .6, 0]));
  const beam = new THREE.Group(); beam.position.y = 1.15; root.add(beam);
  beam.add(mesh(new THREE.BoxGeometry(4.6, .16, .5), yel, [0, 0, 0]));
  const piv = mesh(new THREE.BoxGeometry(.3, .34, .56), grn, [0, .02, 0]); beam.add(piv);
  const needle = mesh(new THREE.ConeGeometry(.06, .3, 4), mat('#1e1e1e'), [0, .32, .3], [0, 0, 0]); beam.add(needle);
  const panGeo = new THREE.CylinderGeometry(.78, .55, .62, 4, 1, true); panGeo.rotateY(Math.PI / 4);
  function pan(color, x) {
    const g = new THREE.Group(); g.position.set(x, .18, 0); beam.add(g); const m = mat(color, { roughness: .35, clearcoat: .6, side: THREE.DoubleSide });
    const w = mesh(panGeo, m, [0, .42, 0]); g.add(w); const bt = new THREE.BoxGeometry(.77, .05, .77); g.add(mesh(bt, m, [0, .13, 0])); g.add(mesh(new THREE.BoxGeometry(.18, .2, .18), m, [0, .02, 0])); return { g, w };
  }
  const L = pan('#2a5cc8', -1.75), R = pan('#d8322a', 1.75);
  const rS = rabbitShape(); const rGeo = new THREE.ExtrudeGeometry(rS, { depth: .22, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3, curveSegments: 16 }); rGeo.translate(0, 0, -.11);
  const metal = mesh(rGeo, new THREE.MeshPhysicalMaterial({ color: '#a7adb4', metalness: .95, roughness: .28, clearcoat: .4 }), [0, .16, 0], [0, 0, 0], .62);
  const eye = mesh(new THREE.SphereGeometry(.05, 10, 8), mat('#222'), [.3 * .62, .78 * .62 + .16, .14]);
  const sponge = mesh(rGeo, mat('#fff', { map: noiseTexture('#e8b440', '#c89020', 6000), roughness: .95 }), [0, .16, 0], [0, Math.PI, 0], .62);
  R.g.add(metal); R.g.add(eye); L.g.add(sponge);
  function car(color) { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(.6, .2, .32), mat(color, { roughness: .3, clearcoat: 1 }), [0, .2, 0])); g.add(mesh(new THREE.BoxGeometry(.32, .16, .3), mat(color, { roughness: .3, clearcoat: 1 }), [-.04, .38, 0])); for (const x of [-.2, .2]) for (const z of [-.17, .17]) g.add(mesh(new THREE.CylinderGeometry(.09, .09, .07, 16), mat('#222'), [x, .1, z], [Math.PI / 2, 0, 0])); return g; }
  const carBig = car('#d83a2a'); carBig.scale.setScalar(1.15); carBig.position.y = .16; R.g.add(carBig);
  const carSm = car('#f2c82a'); carSm.scale.setScalar(.85); carSm.position.y = .16; L.g.add(carSm);
  const M = [[0, 0], [8, 2], [5, 3], [0, 0]]; // [يمين، يسار] كتلٌ نسبيّة
  const info = txt('', .26, '#333'); info.position.set(0, 2.9, 0); root.add(info);
  function apply() {
    metal.visible = eye.visible = sponge.visible = mode === 0; carBig.visible = carSm.visible = mode === 1;
    setTxt(info, mode === 0 ? 'كتلةُ الأرنبِ المعدنيِّ أكبر' : mode === 1 ? 'السيّارةُ الحمراءُ كتلتُها أكبر' : 'كفّتانِ فارغتان: الميزانُ متوازن');
  }
  apply();
  const parts = [
    { id: 'beam', name: 'ذراعُ الميزان', info: 'تميلُ نحوَ الكفّةِ التي فيها الشيءُ الأثقل (كتلتُه أكبر).', objs: [beam.children[0], piv], at: anchor(beam, [0, .4, 0]) },
    { id: 'heavy', name: 'الكفّةُ الحمراء', info: 'نزلتْ إلى أسفل؛ لأنّ الشيءَ الذي فيها كتلتُه أكبر.', objs: [R.w], at: anchor(R.g, [0, 1.1, 0]) },
    { id: 'light', name: 'الكفّةُ الزرقاء', info: 'ارتفعتْ إلى أعلى؛ لأنّ الشيءَ الذي فيها كتلتُه أصغر.', objs: [L.w], at: anchor(L.g, [0, 1.1, 0]) },
    { id: 'metal', name: 'الأرنبُ المعدنيّ', info: 'كتلتُه أكبرُ من كتلةِ الأرنبِ الإسفنجيّ؛ فهو أثقل.', objs: [metal], at: anchor(R.g, [0, .9, 0]) },
    { id: 'sponge', name: 'الأرنبُ الإسفنجيّ', info: 'كتلتُه أصغر؛ فهو أخفّ.', objs: [sponge], at: anchor(L.g, [0, .9, 0]) }
  ];
  return {
    root, parts,
    update(dt) {
      t += dt; const [r, l] = mode === 0 ? M[1] : mode === 1 ? M[2] : M[0]; const target = -clamp((r - l) / 8, -1, 1) * .22;
      va += (target - ang) * 30 * dt; va *= Math.exp(-4 * dt); ang += va * dt; beam.rotation.z = ang;
      L.g.rotation.z = R.g.rotation.z = -ang; L.g.position.y = R.g.position.y = .18;
    },
    cam: { pos: [0, 2.4, 7], target: [0, 1.1, 0] }, inpage: { pos: [0, 2.4, 7.2], target: [0, 1.1, 0] },
    controls: [{ type: 'seg', label: 'ماذا نضعُ في الكفّتين؟', options: ['الأرنبان', 'السيّارتان', 'لا شيء'], value: 0, on: k => { mode = k; apply(); api.toast(k === 2 ? 'الكفّتانِ متساويتان: الذراعُ مستقيمة.' : 'الكفّةُ التي تنزلُ إلى أسفلَ فيها الشيءُ الذي كتلتُه أكبر.'); } }],
    quiz: [{ q: 'المس الشيءَ الذي كتلتُه أكبر.', a: 'metal' }, { q: 'المس الكفّةَ التي ارتفعتْ إلى أعلى.', a: 'light' }]
  };
}

/* ═════════ ٤) السائل يأخذ شكل الوعاء (ص ٤٧) ═════════ */
export function liquidModel(api) {
  const root = new THREE.Group(); let p = 0, pt = 0, t = 0;
  const table = mesh(new THREE.BoxGeometry(5, .16, 2.6), mat('#b8a2dc', { roughness: .5 }), [0, -.08, 0]); root.add(table);
  const cylG = new THREE.Group(); cylG.position.set(-.9, 0, 0); root.add(cylG);
  const H1 = 3.0, r1 = .22; const gm = glass('#f2f8ff', .28, { side: THREE.DoubleSide });
  const cBase = new THREE.Shape(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; cBase[i ? 'lineTo' : 'moveTo'](Math.cos(a) * .5, Math.sin(a) * .5); }
  cylG.add(mesh(new THREE.ExtrudeGeometry(cBase, { depth: .08, bevelEnabled: false }), glass('#eef6ff', .5), [0, .08, 0], [Math.PI / 2, 0, 0]));
  const cylW = mesh(new THREE.CylinderGeometry(r1, r1, H1, 40, 1, true), gm, [0, .1 + H1 / 2, 0]); cylG.add(cylW);
  const sc = document.createElement('canvas'); sc.width = 64; sc.height = 512; { const g = sc.getContext('2d'); g.strokeStyle = '#d0402a'; for (let k = 0; k <= 50; k++) { const y = 500 - k * 9.6; g.lineWidth = k % 10 ? 1.5 : 3; g.beginPath(); g.moveTo(k % 5 ? 30 : 14, y); g.lineTo(50, y); g.stroke(); } }
  const scT = new THREE.CanvasTexture(sc); cylG.add(mesh(new THREE.CylinderGeometry(r1 + .004, r1 + .004, H1 * .94, 24, 1, true, -.5, 1), new THREE.MeshBasicMaterial({ map: scT, transparent: true, depthWrite: false }), [0, .1 + H1 / 2, 0]));
  const liq1 = mesh(new THREE.CylinderGeometry(r1 - .02, r1 - .02, 1, 32), mat('#22b4d0', { transparent: true, opacity: .82, roughness: .1, clearcoat: 1 }), [0, 0, 0]); cylG.add(liq1);
  const bkG = new THREE.Group(); bkG.position.set(1.0, 0, 0); root.add(bkG);
  const r2 = .62, H2 = 1.1; const bkW = mesh(new THREE.CylinderGeometry(r2, r2 * .96, H2, 48, 1, true), gm, [0, .02 + H2 / 2, 0]); bkG.add(bkW); bkG.add(mesh(new THREE.CylinderGeometry(r2 * .96, r2 * .96, .03, 48), glass('#eef6ff', .5), [0, .03, 0]));
  const liq2 = mesh(new THREE.CylinderGeometry(r2 - .03, r2 * .95 - .03, 1, 48), mat('#22a0d8', { transparent: true, opacity: .82, roughness: .1, clearcoat: 1 }), [0, 0, 0]); bkG.add(liq2);
  const stream = mesh(new THREE.CylinderGeometry(.035, .05, 1, 12), mat('#22b4d0', { transparent: true, opacity: .8 }), [0, 0, 0]); root.add(stream);
  const V0 = Math.PI * (r1 - .02) ** 2 * 2.4; // حجمُ السائل
  const info = txt('', .24, '#333'); info.position.set(0, 3.7, 0); root.add(info);
  function apply() {
    const h1 = 2.4 * (1 - p), h2 = V0 * p / (Math.PI * (r2 - .04) ** 2);
    liq1.visible = h1 > .01; liq1.scale.y = Math.max(.001, h1); liq1.position.y = .12 + h1 / 2;
    liq2.visible = h2 > .01; liq2.scale.y = Math.max(.001, h2); liq2.position.y = .05 + h2 / 2;
    setTxt(info, p < .02 ? 'السائلُ في المخبارِ الطويل' : p > .98 ? 'كمّيّةُ السائلِ نفسُها، لكنْ تغيّرَ شكلُه!' : 'السائلُ ينسابُ ويأخذُ شكلَ الوعاء…');
  }
  apply();
  const parts = [
    { id: 'cyl', name: 'المخبارُ المدرّج (الكأسُ المدرّجة)', info: 'وعاءٌ طويلٌ عليه تدريجٌ نقيسُ به كمّيّةَ السائل.', objs: [cylW], at: anchor(cylG, [0, 3.3, 0]) },
    { id: 'beaker', name: 'الكأسُ العريضة', info: 'وعاءٌ قصيرٌ عريض؛ عندما نسكبُ فيه السائلَ يأخذُ شكلَه.', objs: [bkW], at: anchor(bkG, [0, 1.35, 0]) },
    { id: 'liquid', name: 'السائل', info: 'المادّةُ السائلةُ لها كتلة، وليس لها شكلٌ محدّد؛ فهي تأخذُ شكلَ الوعاءِ الذي توضعُ فيه.\nكمّيّةُ السائلِ متساويةٌ في الوعاءين.', objs: [liq1, liq2], at: anchor(root, [0, 2.2, 0]) }
  ];
  return {
    root, parts,
    update(dt) {
      t += dt; const was = p; p = damp(p, pt, 1.2, dt); if (Math.abs(p - was) > 1e-4) apply();
      const pouring = Math.abs(pt - p) > .01; cylG.rotation.z = damp(cylG.rotation.z, pouring && pt > p ? -1.9 : 0, 4, dt); cylG.position.y = damp(cylG.position.y, pouring && pt > p ? 2.1 : 0, 4, dt); cylG.position.x = damp(cylG.position.x, pouring && pt > p ? -.2 : -.9, 4, dt);
      stream.visible = pouring && pt > p && cylG.rotation.z < -1.4; if (stream.visible) { stream.position.set(.75, 1.9 - .6, 0); stream.scale.y = 1.4; }
    },
    cam: { pos: [0, 2.2, 7], target: [0, 1.5, 0] }, inpage: { pos: [0, 2, 7], target: [0, 1.5, 0] },
    controls: [
      { type: 'steps', value: -1, steps: [{ t: '١. السائلُ في المخبار', d: 'نملأُ المخبارَ المدرّجَ بالسائلِ الأزرق، ونقرأُ كمّيّتَه.' }, { t: '٢. نسكبُ السائل', d: 'نسكبُ السائلَ في الكأسِ العريضة: ينسابُ من مكانٍ إلى مكانٍ آخر.' }, { t: '٣. نقارن', d: 'كمّيّةُ السائلِ متساويةٌ في الوعاءين، لكنّه أخذَ شكلَ الوعاءِ الجديد.' }], on: i => { pt = i === 0 ? 0 : 1; } },
      { type: 'button', label: '↺ أعِدِ السائلَ إلى المخبار', on: () => { pt = 0; p = 0; apply(); } }
    ],
    quiz: [{ q: 'المس الأداةَ التي نقيسُ بها كمّيّةَ السائل.', a: 'cyl' }, { q: 'المس المادّةَ التي تأخذُ شكلَ الوعاء.', a: 'liquid' }]
  };
}

/* ═════════ ٥) تمزيق الورقة وحرقها (ص ٥٩) ═════════ */
export function paperModel(api) {
  const root = new THREE.Group(); let mode = 0, tear = 0, burn = 0, t = 0;
  root.add(mesh(new THREE.BoxGeometry(6.4, .12, 3), mat('#f2f0ea', { roughness: .6 }), [0, -.06, 0]));
  // وعاءٌ معدنيٌّ للتمزيق
  const B = new THREE.Group(); B.position.set(1.6, 0, 0); root.add(B);
  const bowlPts = []; for (let i = 0; i <= 16; i++) { const a = i / 16; bowlPts.push(new THREE.Vector2(1.4 * Math.sin(a * 1.45), .05 + .5 * (1 - Math.cos(a * 1.45)))); }
  B.add(mesh(new THREE.LatheGeometry(bowlPts, 64), new THREE.MeshPhysicalMaterial({ color: '#c8ccd2', metalness: 1, roughness: .22, side: THREE.DoubleSide })));
  const pieces = new THREE.Group(); B.add(pieces); const pc = [mat('#4ab0e8', { side: THREE.DoubleSide }), mat('#f2d24a', { side: THREE.DoubleSide })];
  const sheet = new THREE.Group(); B.add(sheet);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
    const s = new THREE.Shape(); const w = .26, h = .3; s.moveTo(0, 0); s.lineTo(w + (Math.random() - .5) * .06, (Math.random() - .5) * .05); s.lineTo(w + (Math.random() - .5) * .06, h + (Math.random() - .5) * .05); s.lineTo((Math.random() - .5) * .05, h); s.lineTo(0, 0);
    const m = mesh(new THREE.ShapeGeometry(s), pc[(i + j) % 2]); m.rotation.x = -Math.PI / 2; m.userData.a = [-.78 + i * .26, .62, .6 - j * .3]; const ang = Math.random() * TAU, rr = Math.random() * .7; m.userData.b = [Math.cos(ang) * rr - .13, .12 + Math.random() * .2, Math.sin(ang) * rr + .15]; m.userData.rz = Math.random() * 3; pieces.add(m);
  }
  // طبقٌ زجاجيٌّ للحرق
  const G = new THREE.Group(); G.position.set(-1.6, 0, 0); root.add(G);
  const dishPts = [new THREE.Vector2(0, 0), new THREE.Vector2(.75, 0), new THREE.Vector2(.85, .05), new THREE.Vector2(.9, .4), new THREE.Vector2(.86, .42)];
  G.add(mesh(new THREE.LatheGeometry(dishPts, 64), glass('#eaf4ff', .35, { side: THREE.DoubleSide })));
  const paperM = mat('#f6f2e4', { side: THREE.DoubleSide, roughness: .8 });
  const pg = new THREE.PlaneGeometry(.9, .7, 12, 10); { const P = pg.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, Math.sin(P.getX(i) * 4) * .05 + Math.cos(P.getY(i) * 5) * .04); pg.computeVertexNormals(); }
  const bp = mesh(pg, paperM, [0, .2, 0], [-Math.PI / 2 + .3, 0, .2]); G.add(bp);
  const ash = new THREE.Group(); G.add(ash); const ashM = mat('#3a3634', { roughness: 1 }); for (let i = 0; i < 18; i++) ash.add(mesh(organGeo(.1, v => v.multiplyScalar(1 + fbm3(v.x * 9 + i, v.y * 9, v.z * 9) * .5), 12, 8), ashM, [(Math.random() - .5) * .9, .07, (Math.random() - .5) * .6], null, [1 + Math.random(), .35, 1 + Math.random()]));
  const flame = new THREE.Group(); G.add(flame); const fl = [];
  [['#ffcf3a', .22, .7], ['#ff8a1a', .3, .5], ['#ff5a10', .36, .35]].forEach(([c, r, h], i) => { for (let k = 0; k < 4; k++) { const f = mesh(new THREE.ConeGeometry(r * (.6 + Math.random() * .4), h * 1.6, 16, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .7, depthWrite: false, side: THREE.DoubleSide }), [(Math.random() - .5) * .5, .35 + h * .5, (Math.random() - .5) * .35]); f.userData.glow = true; f.userData.ph = Math.random() * 6; fl.push(f); flame.add(f); } });
  const smoke = new THREE.Group(); G.add(smoke); for (let i = 0; i < 10; i++) { const s = mesh(new THREE.SphereGeometry(.12, 10, 8), new THREE.MeshBasicMaterial({ color: '#8a8580', transparent: true, opacity: .25, depthWrite: false }), [0, 1 + i * .15, 0]); s.userData.glow = true; smoke.add(s); }
  const lT = txt('أمزّقُ الورقة', .24, '#1a4a9a'); lT.position.set(1.6, 1.9, 0); root.add(lT); const lB = txt('أحرقُ الورقة', .24, '#b0401a'); lB.position.set(-1.6, 1.9, 0); root.add(lB);
  const info = txt('', .22, '#333'); info.position.set(0, 2.45, 0); root.add(info);
  function apply() { setTxt(info, mode === 0 ? 'ورقتان: سنغيّرُ كلًّا منهما' : mode === 1 ? 'الممزّقةُ قطعٌ صغيرةٌ من المادّةِ نفسِها' : 'المحترقةُ تحوّلتْ إلى رماد: مادّةٌ أخرى'); }
  apply();
  const parts = [
    { id: 'pieces', name: 'قطعُ الورقِ الممزّقة', info: 'تحوّلتِ الورقةُ إلى قطعٍ صغيرة، لكنّها لا تزالُ مكوّنةً من المادّةِ نفسِها (ورق).', objs: pieces.children, at: anchor(B, [0, 1.2, 0]) },
    { id: 'ash', name: 'الرماد', info: 'عندما تحترقُ الورقةُ تتحوّلُ إلى رماد؛ لقد تغيّرتْ وتحوّلتْ إلى مادّةٍ أخرى.', objs: ash.children, at: anchor(G, [0, .6, 0]) },
    { id: 'flame', name: 'النار (الاحتراق)', info: 'الاحتراقُ عمليّةٌ تتغيّرُ فيها الأشياءُ بسببِ الحرارة.\n⚠️ الحرقُ بإشرافِ المعلّمِ فقط.', objs: [bp], at: anchor(G, [0, 1.3, 0]) }
  ];
  return {
    root, parts,
    update(dt) {
      t += dt; tear = damp(tear, mode >= 1 ? 1 : 0, 2.2, dt); burn = damp(burn, mode === 2 ? 1 : 0, .7, dt);
      pieces.children.forEach(m => { const a = m.userData.a, b = m.userData.b; m.position.set(a[0] + (b[0] - a[0]) * tear + (tear > .05 && tear < .95 ? Math.sin(t * 9 + a[0] * 7) * .03 : 0), a[1] + (b[1] - a[1]) * tear, a[2] + (b[2] - a[2]) * tear); m.rotation.z = m.userData.rz * tear; m.rotation.x = -Math.PI / 2 + Math.sin(m.userData.rz) * .4 * tear; });
      const live = mode === 2 && burn < .9; flame.visible = live; smoke.visible = mode === 2 && burn > .15;
      fl.forEach(f => { const s = (1 - burn) * (.8 + .3 * Math.sin(t * 13 + f.userData.ph)); f.scale.set(s, s * (1 + .2 * Math.sin(t * 17 + f.userData.ph)), s); });
      smoke.children.forEach((s, i) => { s.position.y = .9 + ((t * .5 + i * .15) % 1.6); s.position.x = Math.sin(t + i) * .12; s.material.opacity = .22 * (1 - ((t * .5 + i * .15) % 1.6) / 1.6); });
      bp.visible = burn < .97; paperM.color.setRGB(.96 - .8 * burn, .95 - .82 * burn, .9 - .8 * burn); bp.scale.setScalar(1 - .6 * burn);
      ash.visible = burn > .4; ash.scale.setScalar(clamp((burn - .4) / .6));
    },
    cam: { pos: [0, 3.2, 6.4], target: [0, .6, 0] }, inpage: { pos: [0, 3.4, 6], target: [0, .6, 0] },
    controls: [{ type: 'seg', label: 'ماذا أفعلُ بالورق؟', options: ['ورقٌ كامل', 'أمزّقُ الورقة', 'أحرقُ الورقة'], value: 0, on: k => { mode = k; apply(); if (k === 2) api.toast('⚠️ الحرقُ يكونُ بإشرافِ المعلّمِ فقط.'); } }],
    legend: [['#4ab0e8', 'ورقٌ ممزّق (المادّةُ نفسُها)'], ['#3a3634', 'رماد (مادّةٌ أخرى)']],
    quiz: [{ q: 'اخترْ «أحرقُ الورقة» ثم المس المادّةَ الجديدةَ التي تكوّنت.', a: 'ash' }, { q: 'المس الورقَ الذي بقيَ من المادّةِ نفسِها.', a: 'pieces' }]
  };
}

/* ═════════ ٦) يطفو وينغمر: فصل المخلوط (ص ٦٢–٦٣) ═════════ */
export function mixtureModel(api) {
  const root = new THREE.Group(); let water = 0, wt = 0, t = 0;
  root.add(mesh(new THREE.BoxGeometry(5, .1, 3), mat('#d6e6f4', { roughness: .4 }), [0, -.05, 0]));
  const W = 1.5, D = 1.0, H = 2.6;
  const jar = new THREE.Group(); root.add(jar); const gm = glass('#f0f8ff', .22, { side: THREE.DoubleSide });
  jar.add(mesh(new THREE.BoxGeometry(W + .1, .16, D + .1), glass('#e8f4ff', .45), [0, .08, 0]));
  for (const [x, z, w, d] of [[0, D / 2, W, .04], [0, -D / 2, W, .04], [W / 2, 0, .04, D], [-W / 2, 0, .04, D]]) jar.add(mesh(new THREE.BoxGeometry(w, H, d), gm, [x, .16 + H / 2, z]));
  const marbles = new THREE.Group(); jar.add(marbles); const mg = new THREE.SphereGeometry(.085, 18, 14);
  const mm = ['#2a8a6a', '#2a6ab0', '#3aa070', '#246a8a'].map(c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .05, transmission: .3, thickness: .2, clearcoat: 1, metalness: 0 }));
  for (let i = 0; i < 120; i++) { const x = -W / 2 + .1 + (i % 8) * .18 + (Math.floor(i / 8) % 2) * .09, z = -D / 2 + .1 + (Math.floor(i / 8) % 5) * .19, y = .25 + Math.floor(i / 40) * .15; marbles.add(mesh(mg, mm[i % 4], [x, y, z])); }
  const balls = new THREE.Group(); jar.add(balls); const bm = mat('#e01e1e', { roughness: .25, clearcoat: .9 });
  [[-.45, 0], [0, .05], [.45, -.05], [-.2, -.25], [.25, .25]].forEach(([x, z], i) => { const b = mesh(new THREE.SphereGeometry(.24, 28, 20), bm, [x, .72, z], null, [1, .86, 1]); b.userData.x = x; b.userData.z = z; b.userData.ph = i; balls.add(b); });
  const wat = mesh(new THREE.BoxGeometry(W - .06, 1, D - .06), new THREE.MeshPhysicalMaterial({ color: '#bfe4ff', transparent: true, opacity: .32, roughness: .05, clearcoat: 1, depthWrite: false }), [0, 0, 0]); jar.add(wat);
  const surf = mesh(new THREE.PlaneGeometry(W - .06, D - .06, 20, 14), new THREE.MeshPhysicalMaterial({ color: '#a8d8ff', transparent: true, opacity: .45, roughness: .05, side: THREE.DoubleSide, depthWrite: false }), [0, 0, 0], [-Math.PI / 2, 0, 0]); jar.add(surf);
  const stream = mesh(new THREE.CylinderGeometry(.04, .06, 1, 12), new THREE.MeshPhysicalMaterial({ color: '#cfeaff', transparent: true, opacity: .6, depthWrite: false }), [.35, 0, 0]); root.add(stream);
  const bub = new THREE.Group(); jar.add(bub); for (let i = 0; i < 30; i++) { const b = mesh(new THREE.SphereGeometry(.025, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .7 }), [(Math.random() - .5) * .4 + .35, 0, (Math.random() - .5) * .3]); b.userData.glow = true; b.userData.s = Math.random(); bub.add(b); }
  const info = txt('', .22, '#333'); info.position.set(0, 3.3, 0); root.add(info);
  function msg() { setTxt(info, water < .05 ? 'مخلوطٌ من مادّتينِ صلبتين' : water < .95 ? 'نضيفُ الماء…' : 'الكراتُ الحمراءُ تطفو، والزجاجيّةُ تنغمر'); }
  msg();
  const parts = [
    { id: 'red', name: 'الكراتُ الحمراء', info: 'تطفو على سطحِ الماء؛ لذلك يسهلُ فصلُها عن الكراتِ الزجاجيّة.', objs: balls.children, at: anchor(jar, [0, 3, 0]) },
    { id: 'marbles', name: 'الكراتُ الزجاجيّة', info: 'تنغمرُ وتبقى في قاعِ الوعاء.', objs: marbles.children, at: anchor(jar, [-.9, .5, 0]) },
    { id: 'water', name: 'الماء', info: 'عندما أخلطُ الموادَّ الصلبةَ بالماءِ فإنّ بعضَها يطفو على سطحِ الماء، وبعضَها الآخرَ ينغمر.', objs: [wat], at: anchor(jar, [.9, 1.6, 0]) }
  ];
  return {
    root, parts,
    update(dt) {
      t += dt; const was = water; water = damp(water, wt, .9, dt); if ((was < .05) !== (water < .05) || (was < .95) !== (water < .95)) msg();
      const lvl = .16 + water * 2.1; wat.visible = surf.visible = water > .01; wat.scale.y = Math.max(.001, lvl - .16); wat.position.y = .16 + (lvl - .16) / 2; surf.position.y = lvl;
      const P = surf.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, Math.sin(P.getX(i) * 7 + t * 3) * .012 * water); P.needsUpdate = true;
      balls.children.forEach(b => { const fy = Math.max(.72, lvl - .06) + Math.sin(t * 2 + b.userData.ph) * .02 * (water > .3); b.position.y = damp(b.position.y, fy, 3, dt); });
      const pouring = Math.abs(wt - water) > .02 && wt > water; stream.visible = pouring; if (pouring) { stream.position.y = (3.4 + lvl) / 2; stream.scale.y = 3.4 - lvl; }
      bub.visible = pouring; bub.children.forEach(b => { b.userData.s = (b.userData.s + dt * .8) % 1; b.position.y = .2 + b.userData.s * (lvl - .2); });
    },
    cam: { pos: [0, 2.4, 6.4], target: [0, 1.3, 0] }, inpage: { pos: [0, 2.2, 6.6], target: [0, 1.3, 0] },
    controls: [
      { type: 'steps', value: -1, steps: [{ t: '١. المخلوط', d: 'كراتٌ حمراءُ وكراتٌ زجاجيّةٌ مجتمعةٌ معًا في الوعاء: هذا مخلوط.' }, { t: '٢. نضيفُ الماء', d: 'نسكبُ الماءَ في الوعاءِ ونراقب.' }, { t: '٣. يطفو وينغمر', d: 'طفتِ الكراتُ الحمراءُ على سطحِ الماء، وانغمرتِ الكراتُ الزجاجيّةُ في القاع.' }], on: i => { wt = i === 0 ? 0 : 1; } },
      { type: 'button', label: '↺ أفرغِ الماء', on: () => { wt = 0; } }
    ],
    legend: [['#e01e1e', 'تطفو'], ['#2a8a6a', 'تنغمر']],
    quiz: [{ q: 'أضفِ الماء، ثم المس الأشياءَ التي طفتْ على سطحِه.', a: 'red' }, { q: 'المس الأشياءَ التي انغمرتْ في الماء.', a: 'marbles' }]
  };
}

/* ═════════ ٧) كيف تتحرّك الأشياء؟ (ص ٧٦) ═════════ */
export function motionModel(api) {
  const root = new THREE.Group(); let t = 0, sp = 1, sel = -1;
  const panel = (x, z, c1, c2) => { const g = new THREE.Group(); g.position.set(x, 0, z); root.add(g); g.add(mesh(new THREE.BoxGeometry(2.6, .14, 2.2), mat('#fff', { map: noiseTexture(c1, c2, 3000) }), [0, -.07, 0])); return g; };
  // ١. خطٌّ مستقيم: مضمارُ جري
  const A = panel(1.45, -1.25, '#c8574a', '#b0483c'); for (const z of [-.5, .5]) A.add(mesh(new THREE.BoxGeometry(2.5, .01, .04), mat('#fff'), [0, .01, z]));
  const runner = kid('#2a5cc8', '#1a2a4a'); runner.scale.setScalar(.6); runner.rotation.y = -Math.PI / 2; A.add(runner);
  A.add(tube([[-1.1, .05, 0], [1.1, .05, 0]], .025, mat('#ffd400', { emissive: '#aa8a00', emissiveIntensity: .4 }), 4, 6));
  // ٢. متأرجحة: مرجيحة
  const Bp = panel(-1.45, -1.25, '#7cc35a', '#5aa83a'); const fr = mat('#c03a2a', { metalness: .3, roughness: .4 });
  for (const x of [-.8, .8]) for (const z of [-.35, .35]) Bp.add(mesh(new THREE.CylinderGeometry(.04, .04, 2.0, 10), fr, [x * (1 - Math.abs(z) * .3), .95, z * 1.6], [z > 0 ? -.28 : .28, 0, 0]));
  Bp.add(mesh(new THREE.CylinderGeometry(.05, .05, 1.8, 10), fr, [0, 1.92, 0], [0, 0, Math.PI / 2]));
  const swing = new THREE.Group(); swing.position.y = 1.9; Bp.add(swing);
  for (const x of [-.25, .25]) swing.add(mesh(new THREE.CylinderGeometry(.012, .012, 1.3, 6), mat('#888', { metalness: .8 }), [x, -.65, 0]));
  swing.add(mesh(new THREE.BoxGeometry(.6, .05, .3), mat('#f2a020'), [0, -1.32, 0]));
  const sk = kid('#d83a2a', '#3a5aa8'); sk.scale.setScalar(.45); sk.position.set(0, -1.62, 0); swing.add(sk);
  // ٣. دورانيّة: مروحةُ سقف
  const Cp = panel(1.45, 1.25, '#dfe6ea', '#cfd8de'); const pole = mesh(new THREE.CylinderGeometry(.04, .04, .7, 10), mat('#ddd'), [0, 1.25, 0]); Cp.add(pole);
  const fan = new THREE.Group(); fan.position.y = .9; Cp.add(fan); fan.add(mesh(new THREE.CylinderGeometry(.22, .18, .2, 24), mat('#f4f4f4', { roughness: .3 })));
  for (let i = 0; i < 4; i++) { const bl = mesh(new THREE.BoxGeometry(1, .025, .22), mat('#eef2f4', { roughness: .3 }), [Math.cos(i * TAU / 4) * .6, 0, Math.sin(i * TAU / 4) * .6], [0, -i * TAU / 4, .08]); fan.add(bl); }
  const circ = []; for (let i = 0; i <= 40; i++) circ.push([Math.cos(i / 40 * TAU) * 1.12, .9, Math.sin(i / 40 * TAU) * 1.12]); Cp.add(tube(circ, .02, mat('#ffd400', { emissive: '#aa8a00', emissiveIntensity: .4 }), 60, 6));
  // ٤. متعرّجة: تزلّجٌ على الثلج
  const Dp = panel(-1.45, 1.25, '#f6fbff', '#e4eef6'); const zz = []; for (let i = 0; i <= 30; i++) { const u = i / 30; zz.push(V(-1.1 + u * 2.2, .04, Math.sin(u * TAU * 1.5) * .6)); }
  const zc = new THREE.CatmullRomCurve3(zz); Dp.add(new THREE.Mesh(new THREE.TubeGeometry(zc, 80, .02, 6), mat('#ffd400', { emissive: '#aa8a00', emissiveIntensity: .4 })));
  const skier = kid('#f2d020', '#202020'); skier.scale.setScalar(.5); Dp.add(skier); for (const s of [-1, 1]) skier.add(mesh(new THREE.BoxGeometry(.06, .03, 1.1), mat('#d02020'), [s * .1, .02, .1]));
  
  const parts = [
    { id: 'straight', name: 'خطٌّ مستقيم', info: 'الولدُ يجري إلى الأمامِ في خطٍّ مستقيم.', objs: [runner], at: anchor(A, [0, 1.3, 0]) },
    { id: 'swing', name: 'حركةٌ متأرجحة', info: 'المرجيحةُ تتحرّكُ إلى الأمامِ وإلى الخلفِ مرّةً بعدَ مرّة.', objs: [swing], at: anchor(Bp, [0, 2.1, .6]) },
    { id: 'circle', name: 'حركةٌ دورانيّة', info: 'شفراتُ المروحةِ تتحرّكُ في شكلٍ دائريّ.', objs: fan.children, at: anchor(Cp, [0, 1.7, 0]) },
    { id: 'zigzag', name: 'مسارٌ متعرّج', info: 'المتزلّجُ يتحرّكُ في خطٍّ متعرّج على الثلج.', objs: [skier], at: anchor(Dp, [0, 1, 0]) }
  ];
  function apply() { [A, Bp, Cp, Dp].forEach((g, i) => { g.children[0].material.emissive && (g.children[0].material.emissive.set(sel === i ? '#3a3000' : '#000')); }); }
  return {
    root, parts,
    update(dt) {
      t += dt * sp; const u = (t * .25) % 1; runner.position.set(-1 + u * 2, 0, 0); const rs = Math.sin(t * 9); runner.userData.legs[0].rotation.x = rs * .6; runner.userData.legs[1].rotation.x = -rs * .6; runner.userData.arms[0].rotation.x = -rs * .5; runner.userData.arms[1].rotation.x = rs * .5;
      swing.rotation.x = Math.sin(t * 2.2) * .55; fan.rotation.y = t * 3.2;
      const v = (t * .18) % 1, p = zc.getPointAt(v), q = zc.getPointAt(Math.min(1, v + .01)); skier.position.copy(p); skier.lookAt(q.x, p.y, q.z);
    },
    cam: { pos: [0, 5.5, 6.8], target: [0, .8, 0] }, inpage: { pos: [0, 5.6, 6.4], target: [0, .8, 0] },
    controls: [
      { type: 'slider', label: 'السرعة', min: .2, max: 2.5, step: .1, value: 1, fmt: v => v < .7 ? 'بطيئة' : v < 1.6 ? 'متوسّطة' : 'سريعة', on: v => { sp = v; } },
      { type: 'seg', label: 'أبرزْ نوعَ الحركة', options: ['الكل', 'مستقيم', 'متأرجح', 'دورانيّ', 'متعرّج'], value: 0, on: k => { sel = k - 1; apply(); api.select(k ? ['straight', 'swing', 'circle', 'zigzag'][k - 1] : null); } }
    ],
    legend: [['#ffd400', 'مسارُ الحركة']],
    quiz: [{ q: 'المس الشيءَ الذي يتحرّكُ حركةً دورانيّة.', a: 'circle' }, { q: 'المس مَن يتحرّكُ في مسارٍ متعرّج.', a: 'zigzag' }, { q: 'المس مَن يتحرّكُ في خطٍّ مستقيم.', a: 'straight' }]
  };
}

/* ═════════ ٨) الدفع والسحب والجاذبية (ص ٨٠–٨٢) ═════════ */
export function pushpullModel(api) {
  const root = new THREE.Group(); let mode = 0, force = .5, fric = 0, t = 0, run = 0;
  const grass = mesh(new THREE.BoxGeometry(8, .14, 2.6), mat('#fff', { map: noiseTexture('#6cb04a', '#4f9a32', 5000) }), [0, -.07, 0]); root.add(grass);
  const ice = mesh(new THREE.BoxGeometry(8, .02, 2.6), new THREE.MeshPhysicalMaterial({ color: '#d8f0ff', roughness: .05, clearcoat: 1, transparent: true, opacity: .8 }), [0, .01, 0]); root.add(ice);
  const boy = kid('#f2e05a', '#1a2a4a'); boy.position.set(-2.6, 0, 0); boy.rotation.y = Math.PI / 2; root.add(boy);
  // كرةُ قدم
  const ballTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fafafa'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#151515'; for (let i = 0; i < 9; i++) { const x = (i * 57) % 256, y = (i * 37) % 128; g.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; g[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * 14, y + Math.sin(a) * 14); } g.fill(); } return new THREE.CanvasTexture(c); })();
  const ball = mesh(new THREE.SphereGeometry(.22, 32, 24), mat('#fff', { map: ballTex, roughness: .4 }), [-2.1, .22, 0]); root.add(ball);
  const ballSh = blobShadow(.3, .4); ballSh.position.y = .02; root.add(ballSh);
  // كيسُ الكرات للسحب
  const bag = new THREE.Group(); root.add(bag); const bbm = mat('#e8741a', { roughness: .6 });
  [[0, .2, 0], [.36, .2, .1], [.18, .2, -.32], [.18, .52, -.05]].forEach(p => bag.add(mesh(new THREE.SphereGeometry(.21, 24, 18), bbm, p)));
  const rope = mesh(new THREE.CylinderGeometry(.012, .012, 1, 6), mat('#f4f4f4'), [0, 0, 0]); root.add(rope);
  // كرةُ تنس للجاذبيّة
  const tennis = mesh(new THREE.SphereGeometry(.13, 24, 18), mat('#d4e83a', { roughness: .8 }), [0, 2, 0]); root.add(tennis);
  const arrow = new THREE.Group(); root.add(arrow); const am = mat('#e0301e', { emissive: '#801000', emissiveIntensity: .4 });
  const shaft = mesh(new THREE.CylinderGeometry(.04, .04, 1, 10), am, [0, 0, 0], [0, 0, Math.PI / 2]); arrow.add(shaft); const head = mesh(new THREE.ConeGeometry(.1, .25, 14), am, [0, 0, 0], [0, 0, -Math.PI / 2]); arrow.add(head);
  const lbl = txt('', .26, '#7a1a0a'); lbl.position.set(0, 2.9, 0); root.add(lbl); const dist = txt('', .22, '#1a3a6a'); dist.position.set(0, 2.45, 0); root.add(dist);
  let bx = -2.1, bv = 0, by = 2, vy = 0, bagx = 2.4;
  function reset() { run = 0; bx = -2.1; bv = 0; by = 2.1; vy = 0; bagx = 2.4; }
  function go() { reset(); run = 1; if (mode === 0) bv = 1.5 + force * 4.5; }
  function apply() {
    ball.visible = ballSh.visible = mode === 0; bag.visible = rope.visible = mode === 1; tennis.visible = mode === 2; ice.visible = fric === 1;
    boy.position.x = mode === 1 ? -1.2 : mode === 2 ? -.8 : -2.6; boy.rotation.y = Math.PI / 2;
    setTxt(lbl, mode === 0 ? 'الدفع: يحرّكُ الشيءَ بعيدًا عنّي' : mode === 1 ? 'السحب: يحرّكُ الشيءَ في اتّجاهي' : 'الجاذبيّة: تسحبُ الأشياءَ نحوَ الأرض'); setTxt(dist, mode === 0 ? 'اضغطْ «ابدأ» وغيّرِ القوّة' : mode === 1 ? 'اضغطْ «ابدأ» ليسحبَ الولدُ الكيس' : 'اضغطْ «ابدأ» ليتركَ الولدُ الكرة');
    reset();
  }
  apply();
  const parts = [
    { id: 'boy', name: 'الولد', info: 'يؤثّرُ بقوّة: يدفعُ أو يسحب.', objs: [boy.userData.torso], at: anchor(boy, [0, 1.9, 0]) },
    { id: 'ball', name: 'الكرة (الدفع)', info: 'قوّةُ الدفعِ الكبيرةُ تحرّكُ الكرةَ بسرعةٍ أكبرَ وإلى مسافةٍ أطولَ من قوّةِ الدفعِ الصغيرة.', objs: [ball], at: anchor(ball, [0, .5, 0]) },
    { id: 'bag', name: 'كيسُ الكرات (السحب)', info: 'قوّةُ السحبِ تحرّكُ الشيءَ في اتّجاهي.', objs: bag.children, at: anchor(bag, [.2, .9, 0]) },
    { id: 'tennis', name: 'كرةُ التنس (الجاذبيّة)', info: 'عندما أتركُ الكرةَ فإنّها تسقط؛ لأنّ الجاذبيّةَ تسحبُها إلى الأرض.', objs: [tennis], at: anchor(tennis, [0, .35, 0]) }
  ];
  return {
    root, parts,
    update(dt) {
      t += dt; const mu = fric ? .25 : 1.6;
      if (mode === 0) { if (run) { if (bv > 0) { bx += bv * dt; bv = Math.max(0, bv - mu * dt * 1.6); ball.rotation.z -= bv * dt / .22; } else if (run === 1) { run = 2; setTxt(dist, 'قطعتِ الكرةُ ' + AR(Math.round((bx + 2.1) * 10) / 10) + ' متر' + (fric ? ' (الاحتكاكُ قليلٌ على الجليد)' : '')); } } bx = Math.min(bx, 3.8); ball.position.x = bx; ballSh.position.x = bx; const kk = run && bx < -1.6 ? 1 : 0; boy.userData.legs[1].rotation.x = damp(boy.userData.legs[1].rotation.x, kk ? -1 : 0, 10, dt); arrow.visible = run === 1 && bv > .3; arrow.position.set(bx - .7, .25, 0); arrow.scale.set(.4 + force, 1, 1); head.position.x = .55; head.rotation.z = -Math.PI / 2; }
      if (mode === 1) { if (run && bagx > -.5) bagx -= (0.4 + force * 1.4) * dt * (fric ? 1.6 : 1); bag.position.set(bagx, 0, 0); const hx = -1.2 + .35, len = bagx - hx; rope.position.set(hx + len / 2, .55, 0); rope.scale.y = Math.max(.01, len); rope.rotation.z = Math.PI / 2; boy.userData.arms.forEach(a => a.rotation.x = -1.2); boy.rotation.y = Math.PI / 2; arrow.visible = run && bagx > -.45; arrow.position.set(bagx - .7, .9, 0); arrow.scale.set(.4 + force, 1, 1); head.position.x = -.55; head.rotation.z = Math.PI / 2; }
      if (mode === 2) { if (run) { vy -= 9.8 * dt * .6; by += vy * dt; if (by < .13) { by = .13; vy = -vy * .55; if (Math.abs(vy) < .3) { vy = 0; } } } tennis.position.set(-.2, by, 0); boy.userData.arms[1].rotation.x = run ? -1.3 : -1.5; arrow.visible = run && by > .3; arrow.position.set(.3, by, 0); arrow.scale.set(.8, 1, 1); arrow.rotation.z = -Math.PI / 2; head.position.x = .55; head.rotation.z = -Math.PI / 2; }
      if (mode !== 2) arrow.rotation.z = 0;
    },
    cam: { pos: [0, 2.6, 7.6], target: [0, .9, 0] }, inpage: { pos: [0, 2.4, 7.8], target: [0, .9, 0] },
    controls: [
      { type: 'seg', label: 'القوّة', options: ['الدفع', 'السحب', 'الجاذبيّة'], value: 0, on: k => { mode = k; apply(); } },
      { type: 'slider', label: 'مقدارُ القوّة', min: 0, max: 1, step: .05, value: .5, fmt: v => v < .35 ? 'صغيرة' : v < .7 ? 'متوسّطة' : 'كبيرة', on: v => { force = v; } },
      { type: 'seg', label: 'السطح (الاحتكاك)', options: ['عشب: احتكاكٌ كبير', 'جليد: احتكاكٌ قليل'], value: 0, on: k => { fric = k; apply(); } },
      { type: 'button', label: '▶ ابدأ', on: () => go() }
    ],
    legend: [['#e0301e', 'اتّجاهُ القوّة']],
    quiz: [{ q: 'اخترِ «الجاذبيّة» ثم المس الشيءَ الذي تسحبُه الجاذبيّةُ نحوَ الأرض.', a: 'tennis' }, { q: 'اخترِ «السحب» ثم المس الشيءَ الذي يتحرّكُ في اتّجاهِ الولد.', a: 'bag' }]
  };
}

/* ═════════ ٩) الطاقة الحرارية: نارُ الحطب (ص ٩٦) ═════════ */
export function heatModel(api) {
  const root = new THREE.Group(); let t = 0, fire = 1, dIce = 1.6, melt = 0, butter = 0;
  root.add(mesh(new THREE.CylinderGeometry(3, 3.1, .2, 64), mat('#fff', { map: noiseTexture('#6a5a48', '#4a3c30', 5000), roughness: 1 }), [0, -.1, 0]));
  const stones = new THREE.Group(); root.add(stones); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; stones.add(mesh(organGeo(.16, v => v.multiplyScalar(1 + fbm3(v.x * 6 + i, v.y * 6, v.z * 6) * .4), 14, 10), mat('#8a8278', { roughness: .95 }), [Math.cos(a) * .9, .08, Math.sin(a) * .9], null, [1.3, .8, 1])); }
  const logs = new THREE.Group(); root.add(logs); const bark = tissue('#4a3020', { kind: 'vein', bumpScale: 2.6, roughness: .95, clearcoat: 0, sheen: 0 }); const charM = mat('#2a1e16', { roughness: 1, emissive: '#c03000', emissiveIntensity: .08 });
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; const lg = mesh(new THREE.CylinderGeometry(.09, .11, 1.3, 14), i % 2 ? bark : charM, [Math.cos(a) * .25, .45, Math.sin(a) * .25], [Math.sin(a) * .55, 0, -Math.cos(a) * .55]); logs.add(lg); }
  const flame = new THREE.Group(); root.add(flame); const fl = [];
  [['#ffe27a', .2, 1.4], ['#ffb02a', .3, 1.1], ['#ff6a10', .42, .8], ['#e02a00', .5, .55]].forEach(([c, r, h], i) => { for (let k = 0; k < 5; k++) { const a = k / 5 * TAU + i; const f = mesh(new THREE.ConeGeometry(r * (.5 + Math.random() * .4), h, 18, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), [Math.cos(a) * r * .4, .35 + h / 2, Math.sin(a) * r * .4]); f.userData.glow = true; f.userData.ph = Math.random() * 6; f.userData.h = h; fl.push(f); flame.add(f); } });
  const embers = new THREE.Group(); root.add(embers); for (let i = 0; i < 40; i++) { const e = mesh(new THREE.SphereGeometry(.02, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffb040' }), [0, 0, 0]); e.userData.glow = true; e.userData.s = Math.random(); e.userData.a = Math.random() * TAU; embers.add(e); }
  const light = new THREE.PointLight(0xff8a30, 6, 6, 1.6); light.position.set(0, 1, 0); root.add(light);
  // صحنٌ عليه ثلجٌ وزبدة
  const plate = new THREE.Group(); root.add(plate); plate.add(mesh(new THREE.CylinderGeometry(.5, .42, .06, 40), mat('#7a9ad8', { roughness: .3, clearcoat: .8 }), [0, .03, 0]));
  const ice = mesh(new THREE.BoxGeometry(.3, .3, .3), new THREE.MeshPhysicalMaterial({ color: '#e8f8ff', roughness: .05, transmission: .6, thickness: .3, clearcoat: 1 }), [-.15, .21, 0]); plate.add(ice);
  const butterM = mesh(new THREE.BoxGeometry(.3, .16, .2), mat('#f6e27a', { roughness: .5 }), [.18, .14, .05]); plate.add(butterM);
  const puddle = mesh(new THREE.CircleGeometry(.3, 32), new THREE.MeshPhysicalMaterial({ color: '#cfeaff', transparent: true, opacity: .55, roughness: .02, clearcoat: 1 }), [-.1, .065, 0], [-Math.PI / 2, 0, 0]); plate.add(puddle);
  const thermo = txt('', .22, '#b0201a'); thermo.position.set(0, 1.25, 0); plate.add(thermo);
  const info = txt('', .24, '#5a2a0a', 'rgba(255,240,220,.92)'); info.position.set(0, 3.1, 0); root.add(info);
  function apply() { setTxt(info, fire ? 'احتراقُ الخشبِ يُنتجُ حرارةً وضوءًا' : 'أطفأنا النار: لا حرارةَ ولا ضوء', '#5a2a0a'); }
  apply();
  const parts = [
    { id: 'wood', name: 'الخشب', info: 'نحصلُ على الحرارةِ من احتراقِ أشياءَ، منها الخشبُ والنفطُ والغاز.', objs: logs.children, at: anchor(root, [.9, .8, .4]) },
    { id: 'flame', name: 'اللهب', info: 'احتراقُ الخشبِ ينتجُ عنه طاقةٌ حراريّةٌ وضوء.\nالحرارةُ طاقةٌ تسخّنُ الأشياء.', objs: [proxy(root, [0, 1.1, 0], [.8, 1.3, .8])], at: anchor(root, [0, 2.2, 0]) },
    { id: 'ice', name: 'مكعّبُ الثلج', info: 'الحرارةُ تغيّرُ الأشياء: ينصهرُ الثلجُ ويصيرُ ماءً عندما يقتربُ من مصدرِ الحرارة.', objs: [ice], at: anchor(plate, [-.15, .7, 0]) },
    { id: 'butter', name: 'الزبدة', info: 'تلينُ الزبدةُ وتذوبُ في المكانِ الدافئ.', objs: [butterM], at: anchor(plate, [.2, .6, 0]) }
  ];
  return {
    root, parts,
    update(dt) {
      t += dt; flame.visible = embers.visible = fire > .05; light.intensity = 6 * fire * (.85 + .15 * Math.sin(t * 17));
      fl.forEach(f => { const s = fire * (.75 + .3 * Math.sin(t * 11 + f.userData.ph)); f.scale.set(s, s * (1 + .25 * Math.sin(t * 15 + f.userData.ph)), s); f.position.y = .35 + f.userData.h * s / 2; f.rotation.y = t * .5; });
      embers.children.forEach(e => { e.userData.s = (e.userData.s + dt * .4) % 1; const s = e.userData.s; e.position.set(Math.cos(e.userData.a + s * 3) * .3 * s, .5 + s * 2.4, Math.sin(e.userData.a + s * 3) * .3 * s); e.material.opacity = 1 - s; });
      plate.position.set(dIce, 0, .4); const heat = fire * clamp((3 - dIce) / 2.2); melt = clamp(melt + heat * dt * .12); butter = clamp(butter + heat * dt * .08);
      ice.scale.setScalar(Math.max(.05, 1 - melt * .95)); ice.position.y = .06 + .15 * ice.scale.y; ice.visible = melt < .98; puddle.scale.setScalar(.2 + melt);
      butterM.scale.set(1 + butter * .5, Math.max(.2, 1 - butter * .75), 1 + butter * .5); butterM.position.y = .06 + .08 * butterM.scale.y;
      setTxt(thermo, '🌡️ ' + AR(Math.round(20 + heat * 40)) + '° س', '#b0201a');
    },
    cam: { pos: [0, 2.6, 6.2], target: [.4, .9, 0] }, inpage: { pos: [0, 2.2, 6.4], target: [.2, .9, 0] },
    controls: [
      { type: 'seg', label: 'النار', options: ['مشتعلة', 'مطفأة'], value: 0, on: k => { fire = k ? 0 : 1; apply(); } },
      { type: 'slider', label: 'بُعدُ الصحنِ عن النار', min: 1.2, max: 2.8, step: .05, value: 1.6, fmt: v => v < 1.6 ? 'قريبٌ جدًّا' : v < 2.2 ? 'قريب' : 'بعيد', on: v => { dIce = v; } },
      { type: 'button', label: '↺ ثلجٌ وزبدةٌ جديدان', on: () => { melt = 0; butter = 0; } }
    ],
    legend: [['#ff8a30', 'حرارةٌ وضوء'], ['#cfeaff', 'ماءٌ من الثلجِ المنصهر']],
    quiz: [{ q: 'المس الشيءَ الذي يُنتجُ احتراقُه حرارة.', a: 'wood' }, { q: 'المس الشيءَ الذي ينصهرُ بالحرارةِ ويصيرُ ماءً.', a: 'ice' }]
  };
}

/* ═════════ ١٠) الضوء والظل (ص ١٠١) ═════════ */
export function shadowModel(api) {
  const root = new THREE.Group(); let sunA = .6, obj = 0, t = 0;
  const tc = document.createElement('canvas'); tc.width = tc.height = 256; { const g = tc.getContext('2d'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#c8705a' : '#e4a48a'; g.fillRect(i * 64, j * 64, 64, 64); g.strokeStyle = '#f4e8e0'; g.lineWidth = 3; g.strokeRect(i * 64, j * 64, 64, 64); } }
  const tt = new THREE.CanvasTexture(tc); tt.wrapS = tt.wrapT = THREE.RepeatWrapping; tt.repeat.set(3, 3); tt.colorSpace = THREE.SRGBColorSpace;
  root.add(mesh(new THREE.BoxGeometry(6, .1, 6), new THREE.MeshStandardMaterial({ map: tt, roughness: .7 }), [0, -.05, 0]));
  const girl = kid('#d0305a', '#d0305a', '#c9946a', '#1a100a'); root.add(girl); girl.userData.arms.forEach((a, i) => a.rotation.z = (i ? -1 : 1) * 1.2);
  const pane = mesh(new THREE.BoxGeometry(1.2, 1.6, .05), new THREE.MeshPhysicalMaterial({ color: '#e8f6ff', transparent: true, opacity: .25, roughness: .02, clearcoat: 1 }), [0, .82, 0]); root.add(pane);
  const frameM = mat('#8a6a4a'); const frame = new THREE.Group(); root.add(frame); [[0, 1.64, 1.3, .08], [0, .02, 1.3, .08], [-.62, .82, .08, 1.7], [.62, .82, .08, 1.7]].forEach(([x, y, w, h]) => frame.add(mesh(new THREE.BoxGeometry(w, h, .08), frameM, [x, y, 0])));
  const sun = mesh(new THREE.SphereGeometry(.3, 24, 16), mat('#ffd34a', { emissive: '#ffb020', emissiveIntensity: 1 }), [0, 0, 0]); root.add(sun);
  const rays = new THREE.Group(); root.add(rays); for (let i = 0; i < 5; i++) { const r = mesh(new THREE.CylinderGeometry(.012, .012, 1, 6), new THREE.MeshBasicMaterial({ color: '#ffe27a', transparent: true, opacity: .6 }), [0, 0, 0]); r.userData.glow = true; rays.add(r); }
  const shM = new THREE.MeshBasicMaterial({ color: '#2a1a14', transparent: true, opacity: .55, depthWrite: false });
  const shGirl = planarShadow(girl, shM); root.add(shGirl);
  const shFrame = planarShadow(frame, shM); root.add(shFrame);
  const shPane = planarShadow(pane, new THREE.MeshBasicMaterial({ color: '#2a1a14', transparent: true, opacity: .1, depthWrite: false })); root.add(shPane);
  const info = txt('', .24, '#333'); info.position.set(0, 3.4, 0); root.add(info);
  function apply() { girl.visible = shGirl.visible = obj === 0; pane.visible = frame.visible = shFrame.visible = shPane.visible = obj === 1; setTxt(info, obj === 0 ? 'جسمي يحجبُ الضوءَ فيتكوّنُ الظلّ' : 'الزجاجُ يسمحُ للضوءِ بالمرور: ظلٌّ خفيفٌ جدًّا'); }
  apply();
  const parts = [
    { id: 'sun', name: 'مصدرُ الضوء (الشمس)', info: 'معظمُ الضوءِ على الأرضِ يأتي من الشمس.', objs: [sun], at: anchor(sun, [0, .5, 0]) },
    { id: 'girl', name: 'جسمٌ يحجبُ الضوء', info: 'جسمُ البنتِ لا يسمحُ للضوءِ بالمرورِ من خلالِه.', objs: [girl.userData.torso, girl.userData.head], at: anchor(girl, [0, 2, 0]) },
    { id: 'shadow', name: 'الظلّ', info: 'عندما يُحجَبُ الضوءُ يتكوّنُ الظلّ.\nحرّكِ الشمسَ وراقبْ: يتغيّرُ طولُ الظلِّ واتّجاهُه.', objs: shGirl.children, at: anchor(root, [1.2, .3, 1]) },
    { id: 'glass', name: 'زجاجٌ شفّاف', info: 'بعضُ الأجسامِ تسمحُ للضوءِ بالمرورِ عبرَها مثلُ الزجاج.', objs: [pane], at: anchor(root, [0, 2, 0]) }
  ];
  return {
    root, parts,
    update(dt) {
      t += dt; const a = sunA * Math.PI; const S = V(Math.cos(a) * 3.2, 1.2 + Math.sin(a) * 2.4, -1.6); sun.position.copy(S);
      const Ld = S.clone().normalize(); shGirl.userData.update(Ld); shFrame.userData.update(Ld); shPane.userData.update(Ld);
      rays.children.forEach((r, i) => { const tgt = V(-.4 + i * .2, .2 + i * .3, 0); const mid = S.clone().add(tgt).multiplyScalar(.5); r.position.copy(mid); r.scale.y = S.distanceTo(tgt); r.lookAt(tgt); r.rotateX(Math.PI / 2); });
    },
    cam: { pos: [0, 4.2, 6.8], target: [0, .8, 0] }, inpage: { pos: [0, 5.4, 5.2], target: [0, .6, 0] },
    controls: [
      { type: 'slider', label: '☀️ موقعُ الشمس', min: .1, max: .9, step: .01, value: .6, fmt: v => v < .35 ? 'شرق' : v > .65 ? 'غرب' : 'وسطُ السماء', on: v => { sunA = v; } },
      { type: 'seg', label: 'ماذا يقفُ أمامَ الضوء؟', options: ['البنت', 'لوحٌ زجاجيّ'], value: 0, on: k => { obj = k; apply(); } }
    ],
    legend: [['#2a1a14', 'الظلّ'], ['#ffe27a', 'أشعّةُ الضوء']],
    quiz: [{ q: 'المس الظلّ.', a: 'shadow' }, { q: 'المس مصدرَ الضوء.', a: 'sun' }]
  };
}

/* ═════════ ١١) الشوكة الرنانة: الصوت والاهتزاز (ص ١٠٣) ═════════ */
export function soundModel(api) {
  const root = new THREE.Group(); let amp = 0, t = 0, held = false;
  const steel = new THREE.MeshPhysicalMaterial({ color: '#b8bec6', metalness: 1, roughness: .2, clearcoat: .5 });
  const fork = new THREE.Group(); fork.position.y = .3; root.add(fork);
  const stem = mesh(new THREE.CylinderGeometry(.07, .07, 1.4, 20), steel, [0, .7, 0]); fork.add(stem);
  const ub = []; for (let i = 0; i <= 16; i++) { const a = Math.PI + i / 16 * Math.PI; ub.push(V(Math.cos(a) * .28, 1.55 + Math.sin(a) * .2, 0)); }
  fork.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ub), 24, .07, 14), steel));
  const prongs = [];
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * .28, 1.55, 0); fork.add(g); g.add(mesh(new THREE.BoxGeometry(.13, 2.0, .13), steel, [0, 1.0, 0])); prongs.push(g); }
  const grip = mesh(new THREE.CylinderGeometry(.13, .13, .5, 20), mat('#1e1e1e', { roughness: .7 }), [0, .25, 0]); fork.add(grip);
  // مطرقةٌ مطّاطيّة
  const mallet = new THREE.Group(); root.add(mallet); mallet.add(mesh(new THREE.CylinderGeometry(.04, .04, 1.4, 10), mat('#c89858'), [0, -.7, 0])); mallet.add(mesh(new THREE.SphereGeometry(.2, 24, 18), mat('#d02a2a', { roughness: .8 }), [0, 0, 0]));
  mallet.position.set(1.4, 3, 0); mallet.rotation.z = .6;
  const waves = new THREE.Group(); root.add(waves); const wm = []; for (let i = 0; i < 6; i++) { const m = new THREE.MeshBasicMaterial({ color: '#d02a2a', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }); const r = mesh(new THREE.TorusGeometry(1, .02, 6, 48, Math.PI * .7), m, [0, 3, 0], [0, 0, -Math.PI * .35]); r.userData.glow = true; r.userData.s = i / 6; waves.add(r); wm.push(r); const r2 = r.clone(); r2.rotation.z = Math.PI * .65; r2.userData = { glow: true, s: i / 6 }; waves.add(r2); wm.push(r2); }
  const info = txt('', .26, '#333'); info.position.set(0, 4.6, 0); root.add(info);
  let strikeT = -1;
  function strike() { held = false; strikeT = 0; }
  function setMsg(s) { setTxt(info, s); }
  setMsg('اطرقِ الشوكةَ لتسمعَ الصوت');
  let audio = null, osc = null, gain = null;
  function beep(on) { try { if (on) { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); osc && osc.stop(); osc = audio.createOscillator(); gain = audio.createGain(); osc.frequency.value = 440; osc.connect(gain); gain.connect(audio.destination); gain.gain.setValueAtTime(.18, audio.currentTime); gain.gain.exponentialRampToValueAtTime(.0005, audio.currentTime + 4); osc.start(); osc.stop(audio.currentTime + 4.1); } else if (gain && audio) { gain.gain.cancelScheduledValues(audio.currentTime); gain.gain.setValueAtTime(.0001, audio.currentTime); } } catch (e) {} }
  const parts = [
    { id: 'prongs', name: 'شُعبتا الشوكة', info: 'عندما نطرقُها تهتزُّ إلى الأمامِ وإلى الخلف، فيصدرُ الصوت.\nالاهتزازُ يعني الحركةَ إلى الأمامِ وإلى الخلف.', objs: prongs.flatMap(p => p.children), at: anchor(fork, [0, 3.7, 0]) },
    { id: 'stem', name: 'المقبض', info: 'نمسكُ الشوكةَ الرنّانةَ منه.', objs: [stem, grip], at: anchor(fork, [.4, .6, 0]) },
    { id: 'waves', name: 'الصوت', info: 'الصوتُ شكلٌ من أشكالِ الطاقة. لا نستطيعُ أن نراه، ولكنْ يمكنُ أن نسمعَه. (الدوائرُ هنا رسمٌ توضيحيّ فقط.)', objs: [proxy(root, [1.7, 3.2, 0], [.9, 1.4, .5])], at: anchor(root, [1.7, 4, 0]) }
  ];
  return {
    root, parts,
    update(dt) {
      t += dt;
      if (strikeT >= 0) { strikeT += dt; const k = strikeT / .35; mallet.rotation.z = k < .5 ? .6 + k * 1.2 : 1.2 - (k - .5) * 1.2; mallet.position.set(1.4 - Math.sin(Math.min(1, k) * Math.PI) * .95, 3, 0); if (strikeT > .17 && amp < .5 && k < .7) { amp = 1; beep(true); setMsg('الشوكةُ تهتزّ… فيصدرُ الصوت 🔊'); } if (k >= 1) { strikeT = -1; mallet.rotation.z = .6; mallet.position.set(1.4, 3, 0); } }
      if (held) amp = Math.max(0, amp - dt * 6); else amp = Math.max(0, amp - dt * .25);
      const w = Math.sin(t * 60) * amp * .05; prongs[0].rotation.z = w; prongs[1].rotation.z = -w;
      wm.forEach(r => { r.userData.s = (r.userData.s + dt * .6) % 1; const s = r.userData.s; r.scale.setScalar(.5 + s * 2.2); r.material.opacity = amp > .03 ? (1 - s) * .7 * amp : 0; });
      if (amp < .02 && info.userData.last !== 0) { info.userData.last = 0; if (strikeT < 0) setMsg(held ? 'توقّفَ الاهتزاز… فتوقّفَ الصوت' : 'اطرقِ الشوكةَ لتسمعَ الصوت'); } else if (amp >= .02) info.userData.last = 1;
    },
    cam: { pos: [0, 2.6, 7], target: [0, 2.2, 0] }, inpage: { pos: [0, 2.4, 7.2], target: [0, 2.2, 0] },
    controls: [
      { type: 'button', label: '🔨 اطرقِ الشوكةَ الرنّانة', on: () => strike() },
      { type: 'button', label: '✋ أمسكِ الشُّعبتين (أوقفِ الاهتزاز)', on: () => { held = true; beep(false); } }
    ],
    legend: [['#d02a2a', 'رسمٌ توضيحيٌّ لانتشارِ الصوت']],
    quiz: [{ q: 'المس الجزءَ الذي يهتزُّ فيصدرُ الصوت.', a: 'prongs' }, { q: 'المس المقبضَ الذي نمسكُ منه الشوكة.', a: 'stem' }]
  };
}
