// ===== ما كثافةُ الماء؟ — العلوم · الصف السادس · ف٢ · ص ٧٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, Beaker, makeBalance, makeBall, makeBoard, drawTable, AR } from '../../engine/ui.js';
let bal, cont, cyl, board, graph, pts = []; const rows = [['الحجم (مل)', 'الكتلة (جم)', 'الكثافة (جم/مل)'], ['٢٥', '…', '…'], ['٥٠', '…', '…'], ['٧٥', '…', '…'], ['١٠٠', '…', '…']];
const wp = (o) => o.getWorldPosition(V3()); const EMPTY = 42;
function drawG(x, w, h) { x.fillStyle = '#1d3b53'; x.font = `800 ${h * 0.07}px Tajawal`; x.textAlign = 'center'; x.fillText('الكتلة (جم) مقابلَ الحجم (مل)', w / 2, h * 0.08); const L = w * 0.12, R = w * 0.95, B = h * 0.86, T = h * 0.14;
  x.strokeStyle = '#90a4ae'; x.lineWidth = 3; x.beginPath(); x.moveTo(L, T); x.lineTo(L, B); x.lineTo(R, B); x.stroke(); x.fillStyle = '#607d8b'; x.font = `600 ${h * 0.045}px Tajawal`; [0, 25, 50, 75, 100].forEach((v) => { x.fillText(AR(v), L + (R - L) * v / 100, B + h * 0.07); x.textAlign = 'right'; x.fillText(AR(v), L - 8, B - (B - T) * v / 100 + 8); x.textAlign = 'center'; });
  if (pts.length > 1) { x.strokeStyle = '#1e88e5'; x.lineWidth = 5; x.beginPath(); x.moveTo(L, B); x.lineTo(L + (R - L) * pts[pts.length - 1][0] / 100, B - (B - T) * pts[pts.length - 1][1] / 100); x.stroke(); } pts.forEach(([v, m]) => { x.fillStyle = '#c62828'; x.beginPath(); x.arc(L + (R - L) * v / 100, B - (B - T) * m / 100, 9, 0, 7); x.fill(); }); }
startLab({
  short: 'كثافة الماء', title: 'ما كثافةُ الماء؟', page: 73, grade: 'السادس',
  materials: ['ميزانٌ ذو كفّتين', 'كتلٌ معياريّة', 'كأسٌ معياريٌّ شفّاف', 'ماء', 'مخبارٌ مدرّج'], safety: 'أمسحُ الماءَ المنسكب، وأقرأُ المخبارَ ومستوى نظري على مستوى سطحِ الماء.',
  hyp: { lead: 'أقيسُ كتلةَ كمّيّاتٍ مختلفةٍ من الماءِ وأحسبُ كثافتَها.', q: 'أتوقّعُ أنّ كثافةَ الماءِ عندما تزدادُ كمّيّتُه …', opts: [{ k: 'same', t: 'تبقى ثابتة (نحوَ ١ جم/مل)' }, { k: 'more', t: 'تزداد' }, { k: 'less', t: 'تقلّ' }], good: 'same' },
  overview: [[0, 18, 36], [2, 6, 0]],
  build() { bal = makeBalance(); bal.position.set(-10, 0, -2); scene.add(bal); blob(bal, 7, 0.4, false);
    cont = new Beaker({ r: 2.2, h: 5, max: 150 }); cont.group.position.set(-18, 0, 10); scene.add(cont.group); cyl = new Beaker({ r: 1.5, h: 13, max: 100 }); cyl.group.position.set(4, 0, 8); scene.add(cyl.group); blob(cyl.group, 2, 0.4);
    board = makeBoard(12, 7.5, (x, w, h) => drawTable(x, w, h, 'الكتلةُ والحجم', rows, { font: 0.045 })); board.position.set(14, 4, -8); board.rotation.y = -0.35; scene.add(board);
    graph = makeBoard(11, 8, drawG); graph.position.set(26, 4.3, 0); graph.rotation.y = -0.7; scene.add(graph); },
  steps: [
    { title: 'أقيسُ كتلةَ الوعاءِ فارغًا', hint: 'الكأس', target: () => cont.group, cam: [[-8, 14, 26], [-10, 6, 2]], text: 'أقيسُ كتلةَ الوعاءِ الشفّافِ الجافّ.',
      async run() { const p = wp(bal.userData.pans[0].slot); await carry(cont.group, [p.x, p.y, p.z], null, { h: 4, ms: 700 }); await tween(700, (t) => { bal.userData.tilt(-0.2 * (1 - t)); const q = wp(bal.userData.pans[0].slot); cont.group.position.set(q.x, q.y, q.z); }); sfx('clink'); addNote('كتلةُ الوعاءِ فارغًا', AR(EMPTY) + ' جم'); } },
    { title: 'أقيسُ ٢٥ مل', hint: 'المخبار المدرّج', target: () => cyl.group, cam: [[2, 12, 20], [3, 6, 4]], text: 'أصبُّ ماءً في المخبارِ إلى تدريجِ ٢٥ مل وأقرأُ القراءةَ بمستوى نظري، ثم أسكبُه في الوعاءِ وأقيسُ كتلتَهما معًا.', async run() { await trial(1, 25); },
      q: [{ p: 'كيف أحسبُ كتلةَ الماء؟', o: ['كتلةُ الوعاءِ والماء − كتلةُ الوعاءِ فارغًا', 'كتلةُ الوعاءِ فارغًا فقط', 'الحجم × ٢'], a: 0, ex: '٦٧ − ٤٢ = ٢٥ جم.' }, { p: 'كم كثافةُ الماء؟', o: ['٢٥ ÷ ٢٥ = ١ جم/مل', '٢٥ × ٢٥', '٤٢ ÷ ٢٥'], a: 0, ex: 'الكثافة = الكتلة ÷ الحجم.' }] },
    { title: 'أكرّرُ بكمّيّاتٍ أخرى', hint: 'المخبار المدرّج', target: () => cyl.group, cam: [[6, 14, 26], [8, 5, 0]], text: 'أكرّرُ الخطواتِ مستخدمًا ٥٠ مل و٧٥ مل و١٠٠ مل من الماء، وأمثّلُ النتائجَ برسمٍ بيانيّ: الحجمُ أفقيًّا والكتلةُ رأسيًّا.', async run() { for (const [r, v] of [[2, 50], [3, 75], [4, 100]]) await trial(r, v); },
      q: [{ p: 'هل تغيّرتْ كثافةُ الماءِ بتغيّرِ كمّيّتِه؟', o: ['لا؛ بقيتْ نحوَ ١ جم/مل لأنّ الكتلةَ والحجمَ يزدادانِ بالنسبةِ نفسِها', 'نعم؛ زادتْ مع الكمّيّة', 'نعم؛ قلّتْ'], a: 0, ex: 'الرسمُ البيانيُّ خطٌّ مستقيمٌ يمرُّ بنقطةِ الأصل؛ ميلُه هو الكثافة.' }] }
  ],
  concl: '<p><b>أستنتج:</b> كثافةُ الماءِ نحوَ <b>١ جم/مل</b> مهما تغيّرتْ كمّيّتُه؛ لأنّ الكتلةَ تزدادُ بالنسبةِ نفسِها التي يزدادُ بها الحجم. الكثافةُ خاصيّةٌ فيزيائيّةٌ تميّزُ المادّة: <b>الكثافة = الكتلة ÷ الحجم</b>.</p>',
  more: 'أكرّرُ التجربةَ بزيتِ الطبخ. هل كثافتُه أكبرُ أم أقلُّ من الماء؟'
});
async function trial(r, v) { const p0 = cont.group.position.clone(); sfx('pour', 0.8); await tween(800, (t) => cyl.setMl(v * t)); await wait(300); await carry(cyl.group, [p0.x + 3.5, p0.y + 9, p0.z], [0, 0, 0], { h: 2, ms: 700 }); await moveTo(cyl.group, cyl.group.position.clone(), 300, [0, 0, 1.8]); sfx('pour', 0.8); await tween(800, (t) => { cyl.setMl(v * (1 - t)); cont.setMl(v * t); }); await moveTo(cyl.group, cyl.group.position.clone(), 300, [0, 0, 0]); await carry(cyl.group, [4, 0, 8], [0, 0, 0], { h: 2, ms: 600 });
  await tween(600, (t) => { bal.userData.tilt(-0.25 * Math.sin(t * Math.PI) * 0.5); }); sfx('clink'); rows[r][1] = AR(EMPTY + v) + ' − ' + AR(EMPTY) + ' = ' + AR(v); rows[r][2] = '١'; board.userData.redraw(); pts.push([v, v]); graph.userData.redraw(); addNote(AR(v) + ' مل من الماء', 'الكتلة ' + AR(v) + ' جم — الكثافة ١ جم/مل'); await tween(400, (t) => cont.setMl(v * (1 - t))); }
