// ===== ما أوجهُ الشبهِ بينَ المداراتِ وما أوجهُ الاختلافِ بينها؟ — العلوم · الصف الثاني · ف٢ · ص ٤٥ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeSheet, makeRuler, makePencil, makeBall, AR, lab } from '../../engine/ui.js';
let sheet, ruler, pen, p1, p2; let draw = { x: false, o1: 0, o2: 0 };
const S = 30 / 22; // سم ← وحدات: اللوح ٢٢ سم عرضًا
function paint(x, w, h) { const cx = w / 2, cy = h / 2, k = w / 44; const g = x.createRadialGradient(cx, cy, 0, cx, cy, 60); g.addColorStop(0, '#fff59d'); g.addColorStop(1, '#ff9800'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 50, 0, 7); x.fill(); x.fillStyle = '#e65100'; x.font = '800 40px Tajawal'; x.textAlign = 'center'; x.fillText('الشمس', cx, cy + 100);
  x.strokeStyle = '#c62828'; x.lineWidth = 6; if (draw.x) [6, 12].forEach((d) => { const X = cx + d * k; x.beginPath(); x.moveTo(X - 14, cy - 14); x.lineTo(X + 14, cy + 14); x.moveTo(X + 14, cy - 14); x.lineTo(X - 14, cy + 14); x.stroke(); x.fillStyle = '#333'; x.font = '700 30px Tajawal'; x.fillText(AR(d) + ' سم', X, cy - 30); });
  [[6, draw.o1, '#1565c0'], [12, draw.o2, '#2e7d32']].forEach(([d, t, c]) => { if (t > 0) { x.strokeStyle = c; x.lineWidth = 5; x.beginPath(); x.arc(cx, cy, d * k, 0, t * Math.PI * 2); x.stroke(); } }); }
startLab({
  short: 'المدارات', title: 'ما أوجهُ الشبهِ بينَ المدارات، وما أوجهُ الاختلافِ بينها؟', page: 45, grade: 'الثاني',
  materials: ['ورقٌ مقوّى', 'أقلامُ تلوين', 'مسطرة'], safety: 'أستعملُ المسطرةَ والأقلامَ بهدوء.',
  hyp: { lead: 'أرسمُ مدارينِ حولَ الشمس على بُعدَينِ مختلفين.', q: 'أتوقّعُ أنّ المدارَ الأبعدَ عن الشمسِ يكونُ …', opts: [{ k: 'big', t: 'أكبر' }, { k: 'small', t: 'أصغر' }, { k: 'same', t: 'مساويًا للآخر' }], good: 'big' },
  overview: [[0, 34, 14], [0, 0, 1]],
  build() { sheet = makeSheet(30, 30, paint, { color: '#0f2440' }); sheet.rotation.x = -Math.PI / 2; sheet.position.set(0, 0.05, 0); scene.add(sheet);
    ruler = makeRuler(18); ruler.position.set(-24, 0.1, 10); scene.add(ruler); pen = makePencil(0x1565c0, 7); pen.position.set(24, 0.4, 10); scene.add(pen); blob(pen, 2, 0.3);
    p1 = makeBall(0.7, 0x42a5f5); p2 = makeBall(0.9, 0x66bb6a); [p1, p2].forEach((p) => { p.visible = false; scene.add(p); }); },
  steps: [
    { title: 'أرسمُ الشمس', hint: 'اللوح', target: () => sheet, cam: [[0, 34, 14], [0, 0, 1]], text: 'أرسمُ شمسًا في منتصفِ لوحِ ورقٍ مقوّى.', async run() { sfx('click'); await wait(400); } },
    { title: 'أقيسُ وأضعُ العلامات', hint: 'المسطرة', target: () => ruler, cam: [[6, 26, 12], [6, 0, 0]], text: 'أقيس: أرسمُ علامةَ (×) على بُعدِ ٦ سم يمينَ الشمس، ثم علامةً أخرى على بُعدِ ١٢ سم.',
      async run() { await carry(ruler, [8.2, 0.12, 0.9], [0, 0, 0], { h: 3, ms: 900 }); await carry(pen, [4.1, 1, 0], null, { h: 2, ms: 500 }); sfx('tap'); await moveTo(pen, [8.2, 1, 0], 500); draw.x = true; sheet.userData.redraw(); sfx('tap'); await carry(ruler, [-24, 0.1, 10], [0, 0, 0], { h: 3, ms: 700 }); addNote('العلامتان', 'على بُعدِ ٦ سم و١٢ سم من الشمس'); } },
    { title: 'أعملُ نموذجًا', hint: 'القلم', target: () => pen, cam: [[0, 34, 14], [0, 0, 1]], text: 'أعملُ نموذجًا: أرسمُ مسارينِ حولَ الشمسِ يمرُّ كلٌّ منهما بعلامة. كلُّ مسارٍ يمثّلُ مدارًا.',
      async run() { for (const [key, r] of [['o1', 4.1], ['o2', 8.2]]) { await tween(1600, (t) => { draw[key] = t; sheet.userData.redraw(); pen.position.set(Math.cos(t * 6.28) * r, 1, Math.sin(t * 6.28) * r); }, (t) => t); }
        await carry(pen, [24, 0.4, 10], null, { h: 2, ms: 500 }); p1.visible = p2.visible = true; lab.hooks.push((dt, T) => { p1.position.set(Math.cos(T * 1.2) * 4.1, 0.8, -Math.sin(T * 1.2) * 4.1); p2.position.set(Math.cos(T * 0.45) * 8.2, 1, -Math.sin(T * 0.45) * 8.2); }); addNote('المداران', 'مدارٌ صغيرٌ قريبٌ من الشمس، ومدارٌ كبيرٌ بعيد'); } },
    { title: 'أستخلصُ النتائج', hint: 'المدارين', target: () => sheet, cam: [[0, 30, 18], [0, 0, 1]], text: 'أستخلصُ النتائج: أيُّ المدارينِ أكبر؟ كيف أعرفُ ذلك؟', async run() { await wait(1500); },
      q: [{ p: 'أيُّ المدارينِ أكبر؟', o: ['المدارُ الذي يمرُّ بالعلامةِ البعيدة (١٢ سم)', 'المدارُ القريبُ من الشمس', 'متساويان'], a: 0, ex: 'المدارُ الأبعدُ عن الشمسِ أكبر.' }, { p: 'ماذا أستنتجُ عن الكوكبِ البعيدِ عن الشمس؟', o: ['مدارُه أكبر، فيحتاجُ إلى زمنٍ أطولَ لإتمامِ دورتِه', 'مدارُه أصغر', 'يدورُ أسرعَ من القريب'], a: 0, ex: 'الكوكبُ البعيدُ يقطعُ مسارًا أطول، فتستغرقُ دورتُه زمنًا أطول.' }] }
  ],
  concl: '<p><b>أستنتج:</b> المداراتُ تتشابهُ في أنّها مساراتٌ حولَ الشمس، وتختلفُ في حجمِها: المدارُ الأبعدُ عن الشمسِ أكبر، والكوكبُ الذي يدورُ فيه يحتاجُ إلى زمنٍ أطولَ لإتمامِ دورتِه.</p>',
  more: 'أرسمُ مدارًا ثالثًا على بُعدِ ١٨ سم، وأقارنُه بالمدارينِ الآخرين.'
});
