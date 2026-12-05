// ===== كيف تتكوّنُ قطراتُ المطر؟ — العلوم · الصف الثالث · ف٢ · ص ٣٧ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, Beaker, makeIce, makeMarble, makeFX, lapse, R, AR, lab } from '../../engine/ui.js';
let jar, film, marble, kettle, ices = [], drops = [], steam; const H = 12;
startLab({
  short: 'تكوّن قطرات المطر', title: 'كيف تتكوّنُ قطراتُ المطر؟', page: 37, grade: 'الثالث',
  materials: ['وعاءٌ زجاجيّ', 'غلافٌ بلاستيكيّ', 'رباطٌ مطّاطيّ', 'كرةٌ زجاجيّة', 'مكعّباتُ ثلج', 'ماءٌ دافئ'], safety: 'أستعملُ ماءً دافئًا لا ساخنًا، وأنتبهُ للزجاج.',
  hyp: { lead: 'أضعُ ماءً دافئًا في وعاء، وأبرّدُ الغطاءَ بالثلج.', q: 'أتوقّعُ أنّ قطراتِ الماءِ تتكوّنُ تحتَ الغطاءِ لأنّ …', opts: [{ k: 'cond', t: 'بخارَ الماءِ الدافئِ يبردُ عندَ الغطاءِ فيتكثّف' }, { k: 'leak', t: 'الماءَ يتسرّبُ من الثلجِ عبرَ الغطاء' }], good: 'cond' },
  overview: [[0, 20, 34], [0, 7, 0]],
  build() { jar = new Beaker({ r: 5, h: H, max: 900 }); jar.group.position.set(0, 0, 0); scene.add(jar.group); blob(jar.group, 6, 0.4);
    film = new THREE.Mesh(new THREE.CircleGeometry(5.6, 48, 0, 6.29), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, roughness: 0.15, transparent: true, opacity: 0.55, side: THREE.DoubleSide })); film.rotation.x = -Math.PI / 2; film.position.set(-18, 0.05, 10); scene.add(film);
    const p = film.geometry.attributes.position; film.userData.sag = (k) => { for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const r = Math.hypot(x, y) / 5; p.setZ(i, -k * 1.6 * Math.max(0, 1 - r * r)); } p.needsUpdate = true; film.geometry.computeVertexNormals(); };
    marble = makeMarble(0.9, 0x4dd0e1); marble.position.set(-10, 0.9, 12); scene.add(marble);
    kettle = new Beaker({ r: 3.4, h: 9, max: 500 }); kettle.setMl(420); kettle.group.position.set(16, 0, 6); scene.add(kettle.group); blob(kettle.group, 4, 0.4);
    steam = makeFX(new THREE.SphereGeometry(0.4, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, depthWrite: false }), 120, { grow: 0.4 }); },
  steps: [
    { title: 'أضعُ الماءَ الدافئ', hint: 'إبريق الماء الدافئ', target: () => kettle.group, cam: [[4, 18, 30], [4, 6, 0]], text: 'أملأُ ربعَ الوعاءِ الزجاجيِّ بالماءِ الدافئ.',
      async run() { await carry(kettle.group, [7.5, H + 4, 0], [0, 0, 0], { h: 2, ms: 800 }); await moveTo(kettle.group, kettle.group.position.clone(), 300, [0, 0, 1.2]); sfx('pour', 1.5); await tween(1400, (t) => { jar.setMl(230 * t); kettle.setMl(420 - 230 * t); }); await moveTo(kettle.group, kettle.group.position.clone(), 300, [0, 0, 0]); await carry(kettle.group, [16, 0, 6], [0, 0, 0], { h: 2, ms: 700 });
        lab.hooks.push(() => { if (Math.random() < 0.25) steam.emit(V3(R(-3.5, 3.5), jar.surfaceY(), R(-3.5, 3.5)), V3(0, R(1.5, 3), 0), R(0.6, 1), (H - 3) / 2.5); }); } },
    { title: 'أغطّي الوعاء', hint: 'الغلاف البلاستيكي', target: () => film, cam: [[0, 22, 28], [0, 8, 0]], text: 'أضعُ غلافًا بلاستيكيًّا على فوّهةِ الوعاءِ وأثبّتُه برباطٍ مطّاطيّ، وأضعُ كرةً زجاجيّةً في منتصفِه.',
      async run() { await carry(film, [0, H + 0.2, 0], [-Math.PI / 2, 0, 0], { h: 4, ms: 900 }); sfx('foil'); const band = new THREE.Mesh(new THREE.TorusGeometry(5.15, 0.15, 8, 48), new THREE.MeshStandardMaterial({ color: 0xc62828 })); band.rotation.x = Math.PI / 2; band.position.y = H - 0.6; scene.add(band);
        await carry(marble, [0, H + 1, 0], null, { h: 3, ms: 700 }); await tween(500, (t) => { film.userData.sag(t * 0.5); marble.position.y = H + 1 - 0.8 * t; }); } },
    { title: 'أعملُ نموذجًا', hint: 'الغطاء', target: () => film, cam: [[0, 20, 26], [0, 9, 0]], text: 'أعملُ نموذجًا: أضعُ مكعّباتِ الثلجِ فوقَ الغلافِ لتبريدِ الهواءِ فوقَ الماء؛ فهو يمثّلُ الغلافَ الجوّيّ.',
      async run() { for (let i = 0; i < 6; i++) { const ic = makeIce(1.6); const a = i / 6 * 6.28; const p = V3(Math.cos(a) * 2.6, H + 0.6, Math.sin(a) * 2.6); ic.position.set(p.x, H + 8, p.z); ic.rotation.y = a; scene.add(ic); ices.push(ic); await moveTo(ic, p, 250); sfx('clink'); } await tween(500, (t) => film.userData.sag(0.5 + 0.5 * t)); } },
    { title: 'أستنتج', hint: 'أسفل الغطاء', target: () => jar.group, cam: [[0, 9, 18], [0, 10, 0]], text: 'أستنتج: ألاحظُ الجزءَ السفليَّ من الغلافِ عدّةَ دقائق. ماذا تكوّنَ هناك؟ ومن أينَ أتى؟',
      async run() { const dm = new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, transmission: 0.8, roughness: 0.02, clearcoat: 1, ior: 1.33 });
        await lapse(7000, (t) => 'الدقيقة ' + AR(Math.round(t * 10)), (t) => { if (drops.length < 80 && Math.random() < 0.35) { const a = R(0, 6.28), r = Math.sqrt(R(0, 1)) * 4.6; const d = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), dm); d.scale.set(0.15, 0.2, 0.15); const rr = r / 5; d.position.set(Math.cos(a) * r, H + 0.2 - 1.6 * Math.max(0, 1 - rr * rr) - 0.15, Math.sin(a) * r); scene.add(d); drops.push(d); } drops.forEach((d) => { d.scale.x = d.scale.z = Math.min(0.35, d.scale.x + 0.0015); d.scale.y = d.scale.x * 1.3; }); });
        let fell = 0; const big = drops.filter((d) => Math.hypot(d.position.x, d.position.z) < 1.6).slice(0, 4); for (const d of big) { sfx('drip'); const y0 = d.position.y; await tween(450, (t) => d.position.y = y0 - (y0 - jar.surfaceY()) * t * t); d.visible = false; fell++; }
        addNote('تحتَ الغطاء', 'تكوّنتْ قطراتُ ماءٍ صغيرةٌ كبرتْ وسقطتْ مثلَ المطر'); },
      q: [{ p: 'من أينَ أتى الماءُ الذي كوّنَ القطرات؟', o: ['من الماءِ الدافئِ الذي تبخّرَ ثم بردَ عندَ الغطاءِ فتكثّف', 'من الثلجِ الذي تسرّبَ عبرَ الغطاء', 'من الكرةِ الزجاجيّة'], a: 0, ex: 'تبخّرَ الماءُ الدافئ، وعندما لامسَ البخارُ الغطاءَ الباردَ تكثّفَ قطراتٍ.' }] }
  ],
  concl: '<p><b>أستنتج:</b> يتبخّرُ الماءُ الدافئُ ويصعدُ بخارًا، وعندما يلامسُ الغطاءَ الباردَ يتكثّفُ قطراتٍ صغيرةً تتجمّعُ وتكبرُ ثم تسقط. هكذا تتكوّنُ قطراتُ المطرِ في الغيوم.</p>',
  more: 'أعيدُ التجربةَ بماءٍ باردٍ بدلَ الدافئ. هل تتكوّنُ القطراتُ بالسرعةِ نفسِها؟'
});
