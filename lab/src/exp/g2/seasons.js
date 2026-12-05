// ===== ماذا يلبسُ الناسُ في كلِّ فصل؟ — العلوم · الصف الثاني · ف٢ · ص ٢١ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeSheet, picCard, makeScissors, AR } from '../../engine/ui.js';
let sheet, cards = [], sc; const S = [['الشتاء', '#bbdefb', [-6.5, 4.5]], ['الربيع', '#c8e6c9', [6.5, 4.5]], ['الصيف', '#ffe0b2', [6.5, -4.5]], ['الخريف', '#ffccbc', [-6.5, -4.5]]];
const C = [['معطف', '🧥', 0], ['وشاح', '🧣', 0], ['قفّازات', '🧤', 0], ['قبّعة شمس', '👒', 2], ['شورت', '🩳', 2], ['نظّارة شمسيّة', '🕶️', 2], ['قميصٌ خفيف', '👕', 1], ['سترةٌ خفيفة', '🧶', 3]];
startLab({
  short: 'ملابس الفصول', title: 'ماذا يلبسُ الناسُ في كلِّ فصل؟', page: 21, grade: 'الثاني',
  materials: ['ورق', 'أقلامُ تلوين', 'مجلّات', 'مقصّ', 'مادّةٌ لاصقة'], safety: 'أستعملُ المقصَّ بحذر.',
  hyp: { lead: 'أصنّفُ صورَ الملابسِ حسبَ فصولِ السنة.', q: 'أتوقّعُ أنّ الناسَ يلبسونَ في الشتاءِ …', opts: [{ k: 'heavy', t: 'ملابسَ ثقيلةً دافئة' }, { k: 'light', t: 'ملابسَ خفيفة' }], good: 'heavy' },
  overview: [[0, 30, 24], [0, 0, 2]],
  build() { sheet = makeSheet(28, 20, (x, w, h) => { S.forEach(([n, c, [px, pz]]) => { const X = w / 2 + px * w / 28 - w / 4 * 0.95, Y = h / 2 + pz * h / 20 - h / 4 * 0.95; x.fillStyle = c; x.fillRect(w / 2 + (px > 0 ? 0 : -w / 2) + 8, h / 2 + (pz > 0 ? 0 : -h / 2) + 8, w / 2 - 16, h / 2 - 16); x.fillStyle = '#1d3b53'; x.font = '800 70px Tajawal'; x.textAlign = 'center'; x.fillText(n, w / 2 + (px > 0 ? w / 4 : -w / 4), h / 2 + (pz > 0 ? h / 2 - 40 : 90)); }); });
    sheet.rotation.x = -Math.PI / 2; sheet.position.set(0, 0.05, 0); scene.add(sheet);
    C.forEach(([n, e], i) => { const c = picCard(n, e, { w: 4, h: 4.4, font: 64 }); c.rotation.x = -Math.PI / 2; c.position.set(-21 + i * 6, 0.1, 17); scene.add(c); cards.push(c); });
    sc = makeScissors(); sc.position.set(24, 0.3, 4); scene.add(sc); },
  steps: [
    { title: 'أكتبُ الفصول', hint: 'الورقة', target: () => sheet, cam: [[0, 30, 22], [0, 0, 2]], text: 'أحضرُ ورقةً، وأكتبُ في كلِّ زاويةٍ منها اسمَ أحدِ الفصول.', async run() { sfx('click'); await wait(500); } },
    { title: 'أقصُّ الصور', hint: 'المقصّ', target: () => sc, cam: [[0, 26, 30], [0, 0, 10]], text: 'أقصُّ من المجلّاتِ صورًا لملابسَ مختلفة.', async run() { for (const c of cards) { await moveTo(sc, [c.position.x + 2, 0.6, c.position.z], 220); sfx('foil'); await moveTo(c, [c.position.x, 0.6, c.position.z], 120); await moveTo(c, [c.position.x, 0.1, c.position.z], 120); } await moveTo(sc, [24, 0.3, 4], 400); } },
    { title: 'أصنّف', hint: 'صور الملابس', target: () => cards[0], cam: [[0, 32, 20], [0, 0, 4]], text: 'أصنّف: ألصقُ كلَّ مجموعةٍ من صورِ الملابسِ بجانبِ اسمِ الفصلِ الذي تناسبُه.',
      async run() { const cnt = [0, 0, 0, 0]; for (let i = 0; i < C.length; i++) { const s = C[i][2], k = cnt[s]++; const [px, pz] = S[s][2]; await carry(cards[i], [px + (k - 1) * 4.4 * Math.sign(-px) * -1, 0.12, pz + (pz > 0 ? -1 : 1.4)], [-Math.PI / 2, 0, 0], { h: 3, ms: 520 }); sfx('tap'); }
        addNote('الشتاء', 'معطف، وشاح، قفّازات'); addNote('الصيف', 'قبّعة شمس، شورت، نظّارة شمسيّة'); addNote('الربيع والخريف', 'قميصٌ خفيف، سترةٌ خفيفة'); },
      q: [{ p: 'في أيِّ فصلٍ أضعُ المعطفَ والقفّازات؟', o: ['الشتاء', 'الصيف', 'لا يناسبانِ أيَّ فصل'], a: 0, ex: 'في الشتاءِ يصيرُ الهواءُ باردًا فنلبسُ الملابسَ الثقيلة.' }] },
    { title: 'أستخلصُ النتائج', hint: 'الورقة', target: () => sheet, cam: [[0, 30, 22], [0, 0, 2]], text: 'أستخلصُ النتائج: ماذا يلبسُ الناسُ في كلِّ فصلٍ من فصولِ السنة؟', async run() { await wait(300); },
      q: [{ p: 'ماذا يلبسُ الناسُ في الصيف؟ ولماذا؟', o: ['ملابسَ خفيفة؛ لأنّ الصيفَ أكثرُ الفصولِ حرارة', 'ملابسَ ثقيلة؛ لأنّ الصيفَ بارد', 'لا يلبسونَ شيئًا مختلفًا'], a: 0, ex: 'الصيفُ أكثرُ الفصولِ ارتفاعًا في درجةِ الحرارة، فنلبسُ ملابسَ خفيفة.' }] }
  ],
  concl: '<p><b>أستنتج:</b> يختارُ الناسُ ملابسَهم حسبَ الطقسِ في كلِّ فصل: في الشتاءِ ملابسُ ثقيلةٌ دافئة، وفي الصيفِ ملابسُ خفيفة، وفي الربيعِ والخريفِ ملابسُ معتدلة.</p>',
  more: 'أسألُ أسرتي عن الملابسِ التي نلبسُها في المطرِ أو العواصف.'
});
