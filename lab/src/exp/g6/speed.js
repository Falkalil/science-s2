// ===== هل تعتمدُ سرعةُ الجسمِ على المسافةِ التي يقطعُها؟ — العلوم · الصف السادس · ف٢ · ص ١٢٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBall, makeStopwatch, makeBoard, drawTable, makeRuler, tagAt, AR } from '../../engine/ui.js';
let ramp, ball, sw, board, marks = []; const U = 14; // وحدةٌ لكلِّ متر
const rows = [['المسافة (م)', 'الزمن (ث)', 'السرعة (م/ث)'], ['١', '…', '…'], ['٢', '…', '…'], ['٣', '…', '…']]; const TM = [0.9, 1.7, 2.6];
startLab({
  short: 'السرعة والمسافة', title: 'هل تعتمدُ سرعةُ الجسمِ على المسافةِ التي يقطعُها؟', page: 129, grade: 'السادس',
  materials: ['بطاقةُ ورقٍ مقوّى', 'شريطٌ لاصق', 'كرةٌ صغيرة', 'مسطرةٌ متريّة', 'ساعةُ إيقاف'], safety: 'أدحرجُ الكرةَ في ممرٍّ خالٍ من زملائي.',
  hyp: { lead: 'أقيسُ زمنَ وصولِ الكرةِ إلى ١ و٢ و٣ أمتار.', q: 'أتوقّعُ أنّ متوسّطَ سرعةِ الكرةِ عندما تزدادُ المسافة …', opts: [{ k: 'same', t: 'يبقى متقاربًا' }, { k: 'more', t: 'يزدادُ كثيرًا' }, { k: 'zero', t: 'يصبحُ صفرًا' }], good: 'same' },
  overview: [[0, 20, 40], [4, 0, 0]],
  build() { ramp = new THREE.Mesh(new THREE.BoxGeometry(8, 0.2, 3), new THREE.MeshStandardMaterial({ color: 0xd7b98a, roughness: 0.9 })); ramp.position.set(-22, 1.6, 0); ramp.rotation.z = -0.38; scene.add(ramp);
    ball = makeBall(0.8, 0xe53935); ball.position.set(-25.5, 3.6, 0); scene.add(ball); const r = makeRuler(46); r.position.set(-18 + 23, 0.06, 3); scene.add(r);
    sw = makeStopwatch(); sw.position.set(-10, 2, 10); scene.add(sw); board = makeBoard(12, 7, (x, w, h) => drawTable(x, w, h, 'السرعة = المسافة ÷ الزمن', rows, { font: 0.045 })); board.position.set(-24, 4, -10); board.rotation.y = 0.45; scene.add(board);
    const start = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 4), new THREE.MeshStandardMaterial({ color: 0x1565c0 })); start.position.set(-18, 0.05, 0); scene.add(start); },
  steps: [
    { title: 'أصنعُ المنحدر', hint: 'المنحدر', target: () => ramp, cam: [[-14, 12, 22], [-18, 2, 0]], text: 'أطوي الورقةَ المقوّاةَ لأصنعَ سطحًا مائلًا وأثبّتُه، وأضعُ علامةً عندَ بدايةِ المجرى.', async run() { sfx('foil'); await wait(300); } },
    { title: 'أقيسُ لمسافةِ ١ م', hint: 'الكرة', target: () => ball, cam: [[-8, 16, 30], [-8, 0, 0]], text: 'أضعُ علامةً على بُعدِ ١ مترٍ (المسافةُ متغيّرٌ مستقلّ)، وأتركُ الكرةَ تتدحرجُ وأقيسُ زمنَ وصولِها.', async run() { await roll(0); },
      q: [{ p: 'كيف أحسبُ متوسّطَ السرعة؟', o: ['أقسمُ المسافةَ على الزمن: ١ ÷ ٠٫٩ ≈ ١٫١ م/ث', 'أضربُ المسافةَ في الزمن', 'أجمعُ المسافةَ والزمن'], a: 0, ex: 'السرعة = المسافة ÷ الزمن، وتمثّلُ متوسّطَ سرعةِ الكرة.' }] },
    { title: 'أكرّرُ لـ ٢ و٣ أمتار', hint: 'الكرة', target: () => ball, cam: [[4, 20, 40], [4, 0, 0]], text: 'أكرّرُ مع تغييرِ نقطةِ النهايةِ لتصبحَ على بُعدِ ٢ متر، ثم ٣ أمتار.', async run() { await roll(1); await roll(2); },
      q: [{ p: 'هل حصلتُ على السرعةِ نفسِها في كلِّ مرّة؟', o: ['متقاربة (١٫١ ثم ١٫٢ ثم ١٫٢ م/ث)؛ تغيّرتْ قليلًا لأنّ الكرةَ تتباطأُ أو تتسارعُ أحيانًا', 'تضاعفتْ مع كلِّ متر', 'صارتْ صفرًا'], a: 0, ex: 'متوسّطُ السرعةِ لا يعتمدُ كثيرًا على المسافةِ إذا تحرّكتِ الكرةُ بانتظامٍ تقريبًا.' }] }
  ],
  concl: '<p><b>أستنتج:</b> قسمتُ المسافةَ على الزمنِ في كلِّ مرّةٍ فحصلتُ على <b>متوسّطِ السرعة</b>. كانتِ القيمُ متقاربة؛ فالسرعةُ لا تعتمدُ على طولِ المسافة، بل على المسافةِ المقطوعةِ في وحدةِ الزمن.</p>',
  more: 'أكرّرُ التجربةَ على سجّادة. هل تتغيّرُ السرعة؟ لماذا؟'
});
async function roll(i) { const d = i + 1; if (!marks[i]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 4), new THREE.MeshStandardMaterial({ color: 0xc62828 })); m.position.set(-18 + d * U, 0.05, 0); scene.add(m); marks[i] = m; tagAt(AR(d) + ' م', [-18 + d * U, 2.5, -2.5], { w: 2.4, h: 1.1 }); }
  ball.position.set(-25.5, 3.6, 0); await wait(300); sfx('beep'); await moveTo(ball, [-18, 0.8, 0], 400); const T = TM[i]; await tween(T * 900, (t) => { ball.position.x = -18 + d * U * t; ball.rotation.z -= 0.25; sw.userData.show(T * t); }, (t) => t); sfx('beep'); sw.userData.show(T);
  rows[d][1] = AR(T.toFixed(1)).replace('.', '٫'); rows[d][2] = AR((d / T).toFixed(1)).replace('.', '٫'); board.userData.redraw(); addNote(AR(d) + ' م', 'الزمن ' + rows[d][1] + ' ث — السرعة ' + rows[d][2] + ' م/ث'); await moveTo(ball, [-18 + d * U + 3, 0.8, 0], 300); }
