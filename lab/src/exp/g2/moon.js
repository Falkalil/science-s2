// ===== كيف يمكنُنا رؤيةُ القمرِ في الليل؟ — العلوم · الصف الثاني · ف٢ · ص ٣٥ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeTorch, makeMoonBall, makeBeam, dark, tagAt } from '../../engine/ui.js';
let torch, ball, stand, beam;
startLab({
  short: 'ضوء القمر', title: 'كيف يمكنُنا رؤيةُ القمرِ في الليل؟', page: 35, grade: 'الثاني',
  materials: ['مصباحٌ يدويّ', 'كرةٌ بيضاء'], safety: 'لا أوجّهُ الضوءَ إلى عيونِ زملائي.',
  hyp: { lead: 'الكرةُ البيضاءُ تمثّلُ القمر، والمصباحُ يمثّلُ الشمس.', q: 'أتوقّعُ أنّ ضوءَ القمرِ يأتي من …', opts: [{ k: 'sun', t: 'الشمس؛ فالقمرُ يعكسُ ضوءَها' }, { k: 'self', t: 'القمرِ نفسِه؛ فهو يُصدرُ الضوء' }], good: 'sun' },
  overview: [[0, 18, 34], [0, 6, 0]],
  build() { stand = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 6, 10), new THREE.MeshStandardMaterial({ color: 0x333333 })); stand.position.set(8, 3, 0); scene.add(stand); const base = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.2, 0.5, 30), new THREE.MeshStandardMaterial({ color: 0x333333 })); base.position.set(8, 0.25, 0); scene.add(base);
    ball = makeMoonBall(2.6); ball.position.set(8, 8.6, 0); scene.add(ball); blob(base, 3, 0.4, false);
    torch = makeTorch(0xffb300); torch.position.set(-16, 1, 10); torch.rotation.set(0, 0, Math.PI / 2); scene.add(torch); },
  steps: [
    { title: 'أطفئُ الأضواء', hint: 'الكرة البيضاء', target: () => ball, cam: [[0, 14, 28], [4, 7, 0]], text: 'أستخدمُ الكرةَ البيضاءَ على أنّها القمر. أطفئُ الأضواءَ في الغرفة. هل من السهلِ أن أرى القمر؟',
      async run() { sfx('click'); await tween(1200, (t) => dark(t)); addNote('في الظلام', 'من الصعبِ رؤيةُ الكرة'); },
      q: [{ p: 'هل رأيتُ الكرةَ بسهولةٍ في الغرفةِ المظلمة؟', o: ['لا؛ لأنّ الكرةَ لا تُصدرُ ضوءًا', 'نعم؛ لأنّها تضيءُ وحدَها', 'نعم؛ لأنّها كبيرة'], a: 0, ex: 'الكرةُ لا تُصدرُ ضوءًا من نفسِها، فلا نراها في الظلام.' }] },
    { title: 'أعملُ نموذجًا', hint: 'المصباح', target: () => torch, cam: [[0, 16, 32], [-2, 7, 0]], text: 'أعملُ نموذجًا: أضيءُ المصباحَ اليدويّ، وأوجّهُه إلى الكرةِ البيضاء؛ حيثُ يمثّلُ المصباحُ الشمس. هل من السهلِ أن أرى القمرَ الآن؟',
      async run() { await carry(torch, [-14, 8.6, 0], [0, Math.PI / 2, 0], { h: 2, ms: 900 }); sfx('click'); torch.userData.on(true, 1400); tagAt('الشمس', [-14, 12.5, 0], { w: 3.6, h: 1.3, color: '#ef6c00' }); tagAt('القمر', [8, 12.5, 0], { w: 3.6, h: 1.3, color: '#455a64' }); await wait(700); addNote('مع المصباح', 'أرى الكرةَ بوضوحٍ لأنّ الضوءَ يسقطُ عليها وينعكس'); },
      q: [{ p: 'لماذا صارَ من السهلِ رؤيةُ الكرة؟', o: ['لأنّ ضوءَ المصباحِ يسقطُ عليها فتعكسُه إلى عيني', 'لأنّها صارتْ أكبر', 'لأنّها صارتْ ساخنة'], a: 0, ex: 'الكرةُ تعكسُ ضوءَ المصباحِ الذي يسقطُ عليها، فنراها.' }] },
    { title: 'أستخلصُ النتائج', hint: 'الكرة', target: () => ball, cam: [[14, 12, 18], [8, 8, 0]], text: 'أستخلصُ النتائج: من أينَ يأتي ضوءُ القمر؟', async run() { await wait(300); },
      q: [{ p: 'من أينَ يأتي ضوءُ القمر؟', o: ['من الشمس؛ فالقمرُ يعكسُ ضوءَها', 'من القمرِ نفسِه', 'من النجوم'], a: 0, ex: 'القمرُ لا يُصدرُ ضوءًا، بل يعكسُ ضوءَ الشمسِ الذي يسقطُ عليه.' }] }
  ],
  concl: '<p><b>أستنتج:</b> القمرُ لا يُصدرُ ضوءًا من نفسِه. نرى القمرَ في الليلِ لأنّه يعكسُ ضوءَ الشمسِ الذي يسقطُ عليه.</p>',
  more: 'أراقبُ القمرَ عدّةَ ليالٍ وأرسمُ شكلَه كلَّ ليلة.'
});
