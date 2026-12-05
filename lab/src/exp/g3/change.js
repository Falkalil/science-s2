// ===== كيف يمكنُني تغييرُ شكلِ ومظهرِ المادّة؟ — العلوم · الصف الثالث · ف٢ · ص ٩٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeClay, makeIce, makePuddle, makeScissors, makePlate, makeBoard, drawTable, lapse, R, AR } from '../../engine/ui.js';
let paper, clay, ices = [], pud, sc, board, bits = []; const rows = [['الجسم', 'التغيّر', 'الخاصيّةُ التي تغيّرت'], ['الورق', '…', '…'], ['الصلصال', '…', '…'], ['مكعّباتُ الجليد', '…', '…']];
startLab({
  short: 'تغيير شكل المادّة', title: 'كيف يمكنُني تغييرُ شكلِ ومظهرِ المادّة؟', page: 93, grade: 'الثالث',
  materials: ['ورق', 'صلصال', 'ماء', 'مكعّباتُ جليد', 'مقصّ'], safety: 'أحذر: أنتبهُ عندَ استعمالِ المقصّ.',
  hyp: { lead: 'أُحدثُ تغييرًا في الورقِ والصلصالِ والجليد.', q: 'أتوقّعُ أنّ تغييرَ الشكلِ أو الحالة …', opts: [{ k: 'same', t: 'لا يغيّرُ نوعَ المادّة' }, { k: 'new', t: 'يُنتجُ مادّةً جديدة' }], good: 'same' },
  overview: [[0, 18, 34], [0, 4, 0]],
  build() { paper = new THREE.Mesh(new THREE.PlaneGeometry(7, 9), new THREE.MeshStandardMaterial({ color: 0xf7f4ea, roughness: 0.85, side: THREE.DoubleSide })); paper.rotation.x = -Math.PI / 2; paper.position.set(-13, 0.05, 4); paper.castShadow = true; scene.add(paper);
    clay = makeClay(0x7e57c2, 2); clay.position.set(-2, 1.6, 4); scene.add(clay); blob(clay, 2.5, 0.4);
    const pl = makePlate(4.5); pl.position.set(9, 0, 4); scene.add(pl); for (let i = 0; i < 3; i++) { const ic = makeIce(1.6); ic.position.set(8 + i * 1.3, 1.25, 3.5 + (i % 2)); ic.userData.y0 = 1.25; scene.add(ic); ices.push(ic); } pud = makePuddle(3); pud.position.set(9, 0.4, 4); scene.add(pud);
    sc = makeScissors(); sc.position.set(-20, 0.3, 12); scene.add(sc);
    board = makeBoard(17, 8, (x, w, h) => drawTable(x, w, h, 'جدولُ التغيّرات', rows)); board.position.set(2, 4.3, -10); scene.add(board); },
  steps: [
    { title: 'أنظّمُ جدولًا', hint: 'الجدول', target: () => board, cam: [[0, 12, 22], [1, 4, -8]], text: 'أنظّمُ جدولًا فيه: الجسم، والتغيّر، والخاصيّةُ التي تتغيّر.', async run() { sfx('click'); await wait(300); } },
    { title: 'ألاحظُ وأخطّط', hint: 'الأجسام', target: () => clay, cam: [[0, 16, 26], [-2, 2, 4]], text: 'ألاحظ: أتفحّصُ الأجسامَ التي لديّ. ما خواصُّ كلٍّ منها؟ وكيف يمكنُني تغييرُها؟', async run() { await wait(300); },
      q: [{ p: 'كيف يمكنُني تغييرُ مكعّباتِ الجليد؟', o: ['أتركُها في مكانٍ دافئٍ فتنصهر', 'أقصُّها بالمقصّ', 'أضغطُها مثلَ الصلصال'], a: 0, ex: 'الحرارةُ تغيّرُ حالةَ الجليدِ من صلبٍ إلى سائل.' }] },
    { title: 'أقصُّ الورق', hint: 'المقصّ', target: () => sc, cam: [[-10, 14, 20], [-12, 1, 4]], tip: 'أنتبهُ عندَ استعمالِ المقصّ.', text: 'أجرّب: أقصُّ الورقةَ قطعًا صغيرة، وأسجّلُ الخاصيّةَ التي تغيّرت.',
      async run() { await carry(sc, [-13, 1, 8], [0, Math.PI / 2, 0], { h: 2, ms: 600 }); paper.visible = false; for (let i = 0; i < 12; i++) { sfx('foil'); const b = new THREE.Mesh(new THREE.PlaneGeometry(R(1.2, 2.2), R(1.2, 2.2)), paper.material); b.rotation.set(-Math.PI / 2, 0, R(0, 3)); b.position.set(-13 + R(-3, 3), 0.06 + i * 0.002, 4 + R(-3.5, 3.5)); b.castShadow = true; scene.add(b); bits.push(b); await wait(90); } await carry(sc, [-20, 0.3, 12], [0, 0, 0], { h: 2, ms: 500 });
        rows[1][1] = 'قصصتُه'; rows[1][2] = 'الشكلُ والحجم'; board.userData.redraw(); addNote('الورق', 'صارَ قطعًا صغيرة؛ تغيّرَ شكلُه وحجمُه'); } },
    { title: 'أشكّلُ الصلصال', hint: 'الصلصال', target: () => clay, cam: [[-2, 12, 18], [-2, 2, 4]], text: 'أجرّب: أشكّلُ الصلصالَ شكلًا جديدًا.',
      async run() { sfx('tap'); await tween(1300, (t) => { clay.scale.set(1 + 1.6 * t, 1 - 0.55 * t, 1 - 0.45 * t); clay.position.y = 1.6 - 0.75 * t; clay.rotation.y = t * 1.2; }); rows[2][1] = 'شكّلتُه'; rows[2][2] = 'الشكل'; board.userData.redraw(); addNote('الصلصال', 'تغيّرَ شكلُه، وبقيَ صلصالًا'); } },
    { title: 'أصهرُ الجليد', hint: 'مكعّبات الجليد', target: () => ices[0], cam: [[9, 12, 18], [9, 1, 4]], text: 'أجرّب: أتركُ مكعّباتِ الجليدِ في مكانٍ دافئ.',
      async run() { await lapse(5000, (t) => 'الدقيقة ' + AR(Math.round(t * 20)), (t) => { ices.forEach((ic) => { ic.userData.melt(t); ic.visible = t < 0.97; }); pud.scale.setScalar(0.2 + 0.8 * t); }); rows[3][1] = 'انصهر'; rows[3][2] = 'الحالة (صلب ← سائل)'; board.userData.redraw(); addNote('الجليد', 'انصهرَ وصارَ ماءً؛ تغيّرتْ حالتُه'); } },
    { title: 'أستنتج', hint: 'الجدول', target: () => board, cam: [[0, 12, 24], [1, 3, -6]], text: 'أستنتج: هل تغيّرَ نوعُ المادّةِ التي يتكوّنُ منها كلُّ جسم؟ أوضّحُ إجابتي.', async run() { await wait(300); },
      q: [{ p: 'كيف اختلفتِ الأجسامُ بعدَ التغيير؟', o: ['تغيّرَ شكلُها أو حجمُها أو حالتُها', 'صارتْ موادَّ جديدة', 'لم تتغيّرْ أبدًا'], a: 0, ex: 'الورقُ صارَ قطعًا، والصلصالُ أخذَ شكلًا جديدًا، والجليدُ انصهرَ ماءً.' }, { p: 'هل تغيّرَ نوعُ المادّة؟', o: ['لا؛ الورقُ بقيَ ورقًا، والصلصالُ صلصالًا، والجليدُ صارَ ماءً وهو المادّةُ نفسُها', 'نعم؛ صارَ الورقُ صلصالًا', 'نعم؛ اختفى الجليد'], a: 0, ex: 'هذه تغيّراتٌ فيزيائيّة: يتغيّرُ الشكلُ أو الحالةُ دونَ تكوّنِ مادّةٍ جديدة.' }] }
  ],
  concl: '<p><b>أستنتج:</b> يمكنُني تغييرُ شكلِ المادّةِ أو حجمِها أو حالتِها بالقصِّ أو التشكيلِ أو التسخين، لكنّ نوعَ المادّةِ لا يتغيّر: الورقُ يبقى ورقًا، والصلصالُ صلصالًا، والجليدُ يصيرُ ماءً وهو المادّةُ نفسُها. هذه تغيّراتٌ فيزيائيّة.</p>',
  more: 'أضعُ الماءَ الناتجَ في المجمّد. ماذا يحدثُ له؟'
});
