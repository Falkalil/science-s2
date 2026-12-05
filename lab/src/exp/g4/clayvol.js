// ===== هل نستطيعُ تغييرَ خصائصِ المادّةِ الصلبة؟ — العلوم · الصف الرابع · ف٢ · ص ٨٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBalance, makeClay, Beaker, makeBoard, drawTable, makeBall, R, AR } from '../../engine/ui.js';
let bal, clay, cyl, board, wts = [], pieces = []; const rows = [['الشكل', 'الكتلة (جم)', 'الحجم (مل)'], ['كتلةٌ واحدة', '…', '…'], ['مسطّحة', '…', '…'], ['قطعٌ صغيرة', '…', '…']];
const wp = (o) => o.getWorldPosition(V3());
async function weigh(row) { const p = wp(bal.userData.pans[0].slot); const objs = pieces.length ? pieces : [clay]; for (const o of objs) await carry(o, [p.x + (pieces.length ? R(-1.2, 1.2) : 0), p.y + 1, p.z + (pieces.length ? R(-1.2, 1.2) : 0)], null, { h: 4, ms: pieces.length ? 260 : 700 });
  await tween(800, (t) => { bal.userData.tilt(-0.25 + 0.25 * t); objs.forEach((o) => { const q = wp(bal.userData.pans[0].slot); o.position.y = q.y + 1; }); wts.forEach((w, i) => { const q = wp(bal.userData.pans[1].slot); w.position.set(q.x - 1 + i * 1.2, q.y + 0.6, q.z); }); }); sfx('clink'); rows[row][1] = AR(60); board.userData.redraw(); }
async function volume(row) { const objs = pieces.length ? pieces : [clay]; for (const o of objs) { await carry(o, [cyl.group.position.x + R(-0.6, 0.6), 13, 0], null, { h: 3, ms: pieces.length ? 220 : 600 }); } sfx('drip'); await tween(900, (t) => { cyl.setMl(50 + 40 * t); objs.forEach((o, i) => o.position.y = 13 - (12 - 0.8 - (i % 3) * 0.4) * t); }); rows[row][2] = AR(40); board.userData.redraw(); await wait(400);
  for (const o of objs) await carry(o, [10 + R(-1, 1), 1, 10 + R(-1, 1)], null, { h: 6, ms: pieces.length ? 220 : 600 }); await tween(500, (t) => cyl.setMl(90 - 40 * t)); }
startLab({
  short: 'الكتلة والحجم', title: 'هل نستطيعُ تغييرَ خصائصِ المادّةِ الصلبة؟', page: 83, grade: 'الرابع',
  materials: ['قطعةُ صلصال', 'ميزانٌ ذو كفّتين', 'مخبارٌ مدرّج', 'ماء'], safety: 'أمسحُ الماءَ المنسكب، وأتعاملُ مع المخبارِ الزجاجيِّ بحذر.',
  hyp: { lead: 'أقيسُ كتلةَ الصلصالِ وحجمَه قبلَ تغييرِ شكلِه وبعدَه.', q: 'أتوقّعُ أنّ الكتلةَ والحجمَ بعدَ تغييرِ الشكلِ …', opts: [{ k: 'same', t: 'يبقيانِ كما هما' }, { k: 'change', t: 'يتغيّران' }], good: 'same' },
  overview: [[0, 20, 36], [0, 6, 0]],
  build() { bal = makeBalance(); bal.position.set(-10, 0, -2); scene.add(bal); blob(bal, 7, 0.4, false); bal.userData.tilt(0.25);
    for (let i = 0; i < 3; i++) { const w = makeBall(0.55, 0xc9a24a, { metalness: 0.9, roughness: 0.3 }); scene.add(w); wts.push(w); } wts.forEach((w, i) => { const q = wp(bal.userData.pans[1].slot); w.position.set(q.x - 1 + i * 1.2, q.y + 0.6, q.z); });
    cyl = new Beaker({ r: 2.2, h: 12, max: 150 }); cyl.setMl(50); cyl.group.position.set(6, 0, 0); scene.add(cyl.group); blob(cyl.group, 3, 0.4);
    clay = makeClay(0xef6c00, 1.6); clay.position.set(10, 1.4, 10); scene.add(clay); blob(clay, 2, 0.4);
    board = makeBoard(13, 7.5, (x, w, h) => drawTable(x, w, h, 'الكتلةُ والحجم', rows)); board.position.set(20, 4, -6); board.rotation.y = -0.45; scene.add(board); },
  steps: [
    { title: 'أقيسُ الكتلة', hint: 'الميزان', target: () => bal, cam: [[-6, 14, 26], [-8, 7, 0]], text: 'أقيس: أزنُ قطعةَ الصلصالِ لأعيّنَ كتلتَها، وأسجّلُ البيانات.', async run() { await weigh(1); addNote('الكتلةُ الأولى', '٦٠ جم'); } },
    { title: 'أقيسُ الحجم', hint: 'المخبار المدرّج', target: () => cyl.group, cam: [[6, 12, 20], [6, 7, 0]], text: 'أعيّنُ حجمَ الصلصالِ بالمخبارِ المدرّج: أقرأُ ارتفاعَ الماءِ قبلَ وضعِه وبعدَه.', async run() { await volume(1); addNote('الحجمُ الأوّل', 'ارتفعَ الماءُ من ٥٠ إلى ٩٠ مل؛ الحجم ٤٠ مل'); },
      q: [{ p: 'كيف عرفتُ حجمَ الصلصال؟', o: ['من الفرقِ بينَ قراءتَي المخبار: ٩٠ − ٥٠ = ٤٠ مل', 'من وزنِه', 'من لونِه'], a: 0, ex: 'الصلصالُ أزاحَ ماءً بقدرِ حجمِه.' }] },
    { title: 'أجعلُها مسطّحة', hint: 'الصلصال', target: () => clay, cam: [[10, 12, 22], [10, 1, 8]], text: 'أغيّرُ شكلَ قطعةِ الصلصال: أجعلُها مسطّحة، ثم أقيسُ كتلتَها وحجمَها.',
      async run() { await moveTo(clay, [10, 1, 10], 300); sfx('tap'); await tween(800, (t) => clay.scale.set(1 + 0.9 * t, 1 - 0.6 * t, 1 + 0.9 * t)); bal.userData.tilt(0.25); await weigh(2); await volume(2); addNote('مسطّحة', 'الكتلة ٦٠ جم — الحجم ٤٠ مل'); } },
    { title: 'أقطّعُها قطعًا صغيرة', hint: 'الصلصال', target: () => clay, cam: [[10, 12, 22], [10, 1, 8]], text: 'أقطّعُ قطعةَ الصلصالِ قطعًا صغيرة، ثم أقيسُ كتلتَها وحجمَها.',
      async run() { sfx('tap'); clay.visible = false; for (let i = 0; i < 9; i++) { const p = makeClay(0xef6c00, 0.7); p.position.set(10 + R(-2, 2), 0.6, 10 + R(-2, 2)); scene.add(p); pieces.push(p); } bal.userData.tilt(0.25); await weigh(3); await volume(3); addNote('قطعٌ صغيرة', 'الكتلة ٦٠ جم — الحجم ٤٠ مل'); } },
    { title: 'أفسّرُ البيانات', hint: 'الجدول', target: () => board, cam: [[10, 12, 22], [18, 4, -4]], text: 'أفسّرُ البيانات: هل تغيّرتْ كتلةُ الصلصالِ أو حجمُه بعدَ تغييرِ شكلِه؟', async run() { await wait(300); },
      q: [{ p: 'هل تغيّرتِ الكتلةُ أو الحجم؟', o: ['لا؛ بقيا كما هما وتغيّرَ الشكلُ فقط', 'زادتِ الكتلة', 'قلَّ الحجم'], a: 0, ex: 'تغييرُ الشكلِ لا يغيّرُ كمّيّةَ المادّة.' }, { p: 'ماذا أستنتجُ عن هذا التغيّر؟', o: ['تغيّرٌ فيزيائيٌّ لا ينتجُ عنه مادّةٌ جديدة', 'تغيّرٌ كيميائيّ', 'تكوّنتْ مادّةٌ جديدة'], a: 0, ex: 'تغييرُ الشكلِ تغيّرٌ فيزيائيّ: لا تتغيّرُ معه الكتلةُ ولا الحجم.' }] }
  ],
  concl: '<p><b>أستنتج:</b> غيّرتُ شكلَ الصلصال (مسطّحًا ثم قطعًا صغيرة)، فبقيتْ كتلتُه ٦٠ جم وحجمُه ٤٠ مل. تغييرُ الشكلِ <b>تغيّرٌ فيزيائيّ</b> لا تتكوّنُ فيه مادّةٌ جديدة، ولا تتغيّرُ معه الكتلةُ ولا الحجم.</p>',
  more: 'أصنعُ من الصلصالِ قاربًا مجوّفًا. هل يطفو؟ هل تغيّرتْ كتلتُه؟'
});
