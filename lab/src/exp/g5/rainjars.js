// ===== كيف تتكوّنُ قطراتُ المطر؟ — العلوم · الصف الخامس · ف٢ · ص ٢٥ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, Beaker, makeIce, makeFX, lapse, tagAt, R, AR, lab } from '../../engine/ui.js';
let jars = [], lids = [], drops = [[], []], kettle, steam; const H = 9;
function lid(x) { const m = new THREE.Mesh(new THREE.CylinderGeometry(3.9, 3.9, 0.3, 40), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.85, roughness: 0.1, transparent: true, opacity: 0.6 })); m.position.set(x, 0.15, 12); scene.add(m); return m; }
startLab({
  short: 'التكاثف', title: 'كيف تتكوّنُ قطراتُ المطر؟', page: 25, grade: 'الخامس',
  materials: ['إناءانِ شفّافانِ بغطاءين', 'ماءٌ دافئ', 'كأسٌ بلاستيكيّ', 'مكعّباتُ جليد'], safety: 'أستعملُ ماءً دافئًا لا ساخنًا.',
  hyp: { lead: 'أضعُ مكعّباتِ جليدٍ فوقَ غطاءِ إناءٍ واحدٍ فقط.', q: 'أتوقّعُ أنّ القطراتِ تتكوّنُ أكثرَ تحتَ غطاءِ الإناءِ …', opts: [{ k: 'ice', t: 'الذي فوقَه الجليد' }, { k: 'noice', t: 'الذي ليسَ فوقَه جليد' }, { k: 'same', t: 'متساويةً في الإناءين' }], good: 'ice' },
  overview: [[0, 18, 32], [0, 6, 0]],
  build() { [-7, 7].forEach((x, i) => { const j = new Beaker({ r: 3.6, h: H, max: 400 }); j.group.position.set(x, 0, 0); scene.add(j.group); blob(j.group, 4, 0.4); jars.push(j); lids.push(lid(x * 2.4)); });
    kettle = new Beaker({ r: 3, h: 8, max: 400 }); kettle.setMl(360); kettle.group.position.set(22, 0, 6); scene.add(kettle.group); blob(kettle.group, 3.5, 0.4);
    steam = makeFX(new THREE.SphereGeometry(0.35, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, depthWrite: false }), 120, { grow: 0.3 }); },
  steps: [
    { title: 'أصبُّ الماء', hint: 'الإبريق', target: () => kettle.group, cam: [[4, 16, 28], [2, 5, 0]], text: 'أصبُّ كمّيّةً متساويةً من الماءِ الدافئِ في الإناءين، وأضعُ غطاءيهما مقلوبينِ فوقَهما.',
      async run() { for (const j of jars) { await carry(kettle.group, [j.group.position.x + 6, H + 3, 0], [0, 0, 0], { h: 2, ms: 700 }); await moveTo(kettle.group, kettle.group.position.clone(), 250, [0, 0, 1.2]); sfx('pour', 1); const m0 = kettle.ml; await tween(900, (t) => { j.setMl(150 * t); kettle.setMl(m0 - 150 * t); }); await moveTo(kettle.group, kettle.group.position.clone(), 250, [0, 0, 0]); }
        await carry(kettle.group, [22, 0, 6], [0, 0, 0], { h: 2, ms: 600 }); for (let i = 0; i < 2; i++) await carry(lids[i], [jars[i].group.position.x, H + 0.35, 0], null, { h: 4, ms: 700 });
        lab.hooks.push(() => jars.forEach((j) => { if (Math.random() < 0.15) steam.emit(V3(j.group.position.x + R(-2.5, 2.5), j.surfaceY(), R(-2.5, 2.5)), V3(0, R(1.2, 2.4), 0), R(0.6, 1), (H - 3) / 2); })); } },
    { title: 'أستخدمُ المتغيّرات', hint: 'غطاء الإناء الأول', target: () => lids[0], cam: [[-4, 16, 24], [-4, 8, 0]], text: 'أستخدمُ المتغيّرات: أضعُ ثلاثَ مكعّباتِ جليدٍ فوقَ غطاءِ الإناءِ الأوّلِ فقط.',
      async run() { for (let i = 0; i < 3; i++) { const ic = makeIce(1.5); const p = V3(-7 + (i - 1) * 1.8, H + 1.3, 0); ic.position.set(p.x, H + 9, 0); scene.add(ic); await moveTo(ic, p, 300); sfx('clink'); } tagAt('مع جليد', [-7, H + 4.5, 0], { w: 3.6, h: 1.2, font: 64 }); tagAt('دونَ جليد', [7, H + 4.5, 0], { w: 3.6, h: 1.2, color: '#455a64', font: 60 }); } },
    { title: 'ألاحظُ ١٠ دقائق', hint: 'الغطاءين', target: () => jars[0].group, cam: [[0, 11, 22], [0, 8, 0]], text: 'ألاحظ: أنظرُ إلى الغطاءينِ من الداخلِ كلَّ دقيقةٍ مدّةَ ١٠ دقائق، وأسجّلُ ملاحظاتي.',
      async run() { const dm = new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, transmission: 0.8, roughness: 0.02, clearcoat: 1 }); await lapse(7000, (t) => 'الدقيقة ' + AR(Math.round(t * 10)), (t) => { [0, 1].forEach((k) => { const rate = k ? 0.06 : 0.4; if (drops[k].length < (k ? 12 : 70) && Math.random() < rate) { const a = R(0, 6.28), r = Math.sqrt(R(0, 1)) * 3.2; const d = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), dm); d.scale.setScalar(0.1); d.position.set(jars[k].group.position.x + Math.cos(a) * r, H + 0.1, Math.sin(a) * r); scene.add(d); drops[k].push(d); } drops[k].forEach((d) => { d.scale.x = d.scale.z = Math.min(k ? 0.16 : 0.32, d.scale.x + 0.002); d.scale.y = d.scale.x * 1.3; }); }); });
        addNote('الإناءُ مع الجليد', 'تكوّنتْ قطراتٌ كثيرةٌ كبيرةٌ تحتَ الغطاء، وسقطَ بعضُها'); addNote('الإناءُ دونَ جليد', 'قطراتٌ قليلةٌ صغيرةٌ وضباب');
        for (const d of drops[0].slice(0, 5)) { sfx('drip'); const y0 = d.position.y; await tween(400, (t) => d.position.y = y0 - (y0 - jars[0].surfaceY()) * t * t); d.visible = false; } },
      q: [{ p: 'لماذا تكوّنتْ قطراتٌ أكثرُ تحتَ الغطاءِ البارد؟', o: ['لأنّ بخارَ الماءِ لامسَ السطحَ الباردَ ففقدَ حرارتَه وتكثّف', 'لأنّ الجليدَ تسرّبَ عبرَ الغطاء', 'لأنّ ماءَه أكثر'], a: 0, ex: 'البخارُ يتكثّفُ عندما يبرد، كما تتكوّنُ قطراتُ الغيوم.' }] },
    { title: 'أرسمُ مخطّطًا وأتوقّع', hint: 'الإناء', target: () => jars[0].group, cam: [[0, 16, 28], [0, 6, 0]], text: 'أرسمُ مخطّطًا يوضّحُ ما حدثَ للماءِ داخلَ كلِّ إناء.', async run() { await wait(300); },
      q: [{ p: 'ما الترتيبُ الصحيحُ لما حدثَ للماءِ في الإناءِ الأوّل؟', o: ['تبخّر ← صعدَ بخارًا ← بردَ عندَ الغطاء ← تكثّفَ قطرات ← سقط', 'تكثّف ← تبخّر ← تجمّد', 'سقط ← تبخّر ← اختفى'], a: 0, ex: 'هذه مراحلُ دورةِ الماءِ في الطبيعة.' }, { p: 'لو سلّطتُ مصباحًا على الإناءين، كيف تتغيّرُ النتائج؟', o: ['يتبخّرُ ماءٌ أكثرُ فتتكوّنُ قطراتٌ أكثرُ تحتَ الغطاءِ البارد', 'لا تتكوّنُ قطراتٌ أبدًا', 'يتجمّدُ الماء'], a: 0, ex: 'الحرارةُ تزيدُ التبخّر، والبرودةُ تزيدُ التكاثف.' }] }
  ],
  concl: '<p><b>أستنتج:</b> يتبخّرُ الماءُ الدافئ، وعندما يلامسُ البخارُ السطحَ الباردَ يفقدُ حرارتَه <b>ويتكثّف</b> قطراتٍ تكبرُ ثم تسقط. تكوّنتْ قطراتٌ أكثرُ تحتَ الغطاءِ الذي فوقَه جليد؛ وهكذا تتكوّنُ قطراتُ المطرِ في الغيومِ الباردة.</p>',
  more: 'أكرّرُ التجربةَ بماءٍ باردٍ في الإناءين. هل تتكوّنُ القطراتُ بالسرعةِ نفسِها؟'
});
