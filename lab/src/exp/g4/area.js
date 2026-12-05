// ===== كيف أحدّدُ أكبرَ الأشكالِ وأصغرَها؟ — العلوم · الصف الرابع · ف٢ · ص ٧٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeSheet, makeRuler, makePencil, choose, AR } from '../../engine/ui.js';
let sheet, ruler, pen; let grid = [0, 0, 0];
// الأشكال: أ مستطيل ٤×٣ سم، ب شكلٌ على هيئةِ حرف L مساحتُه ١٣، ج دائرةٌ نصفُ قطرِها ٢ سم (≈ ١٢٫٦)
const S = 64; // بكسل لكلِّ سم
const shapes = [{ n: 'أ', x: 60, y: 150, path: (c, x, y) => c.rect(x, y, 4 * S, 3 * S), area: 12 }, { n: 'ب', x: 400, y: 120, path: (c, x, y) => { c.moveTo(x, y); c.lineTo(x + 2 * S, y); c.lineTo(x + 2 * S, y + 2 * S); c.lineTo(x + 4.5 * S, y + 2 * S); c.lineTo(x + 4.5 * S, y + 4 * S); c.lineTo(x, y + 4 * S); c.closePath(); }, area: 13 }, { n: 'ج', x: 880, y: 270, path: (c, x, y) => c.arc(x, y, 2 * S, 0, 7), area: 12.6 }];
function paint(x, w, h) { shapes.forEach((s, i) => { x.save(); x.beginPath(); s.path(x, s.x, s.y); x.fillStyle = ['#bbdefb', '#c8e6c9', '#ffe0b2'][i]; x.fill(); if (grid[i]) { x.clip(); x.strokeStyle = 'rgba(30,60,90,.55)'; x.lineWidth = 2; const ox = i === 2 ? s.x - 2 * S : s.x, oy = i === 2 ? s.y - 2 * S : s.y; for (let k = 0; k <= 5 * grid[i]; k++) { x.beginPath(); x.moveTo(ox + k * S, oy - 10); x.lineTo(ox + k * S, oy + 5 * S); x.stroke(); x.beginPath(); x.moveTo(ox - 10, oy + k * S); x.lineTo(ox + 5 * S, oy + k * S); x.stroke(); } }
  x.restore(); x.beginPath(); s.path(x, s.x, s.y); x.strokeStyle = '#263238'; x.lineWidth = 5; x.stroke(); x.fillStyle = '#263238'; x.font = '800 54px Tajawal'; x.textAlign = 'center'; x.fillText(s.n, i === 2 ? s.x : s.x + 2 * S, i === 2 ? s.y + 2 * S + 60 : s.y - 18); if (grid[i] >= 1) { x.fillStyle = '#c62828'; x.font = '800 40px Tajawal'; x.fillText('≈ ' + AR(s.area).replace('.', '٫') + ' مربّعًا', i === 2 ? s.x : s.x + 2 * S, (i === 2 ? s.y + 2 * S : s.y + (i ? 4 : 3) * S) + 110); } }); }
startLab({
  short: 'مقارنة المساحات', title: 'كيف أحدّدُ أكبرَ الأشكالِ وأصغرَها؟', page: 73, grade: 'الرابع',
  materials: ['الأشكالُ أ، ب، ج', 'مسطرة', 'قلمُ رصاص'], safety: 'أستعملُ المسطرةَ والقلمَ بهدوء.',
  hyp: { lead: 'أقارنُ مساحاتِ ثلاثةِ أشكالٍ بالمربّعات.', q: 'أتوقّعُ أنّ أكبرَ الأشكالِ مساحةً هو الشكلُ …', opts: [{ k: 'b', t: 'ب' }, { k: 'a', t: 'أ' }, { k: 'c', t: 'ج' }], good: 'b' },
  overview: [[0, 30, 18], [0, 0, 1]],
  build() { sheet = makeSheet(30, 16, paint); sheet.rotation.x = -Math.PI / 2; sheet.position.set(0, 0.05, 0); scene.add(sheet); ruler = makeRuler(16); ruler.position.set(-10, 0.1, 13); scene.add(ruler); pen = makePencil(0x37474f, 7); pen.position.set(12, 0.4, 13); scene.add(pen); },
  steps: [
    { title: 'أتوقّعُ بالنظر', hint: 'الأشكال', target: () => sheet, cam: [[0, 30, 18], [0, 0, 1]], text: 'أنظرُ إلى الأشكالِ الثلاثة. أيُّها يبدو أكبر؟', async run() { const c = await choose('أيُّ الشكلينِ (أ) و(ب) يبدو أكبر؟', ['أ', 'ب', 'متساويان']); addNote('توقّعي بالنظر', ['أ', 'ب', 'متساويان'][c]); } },
    { title: 'أقيسُ وأرسمُ المربّعات', hint: 'المسطرة', target: () => ruler, cam: [[-4, 26, 14], [-4, 0, 1]], text: 'أقيس: أستخدمُ المسطرةَ لرسمِ مربّعاتٍ طولُ ضلعِها ١ سم على الشكلينِ أ و ب.',
      async run() { await carry(ruler, [-11, 0.12, -2], null, { h: 2, ms: 700 }); for (const i of [0, 1]) { await moveTo(pen, [-14 + i * 10, 0.6, 0], 300); await tween(1400, (t) => { grid[i] = t; sheet.userData.redraw(); pen.position.x = -14 + i * 10 + t * 4; }); grid[i] = 1; sheet.userData.redraw(); sfx('click'); } await carry(ruler, [-10, 0.1, 13], null, { h: 2, ms: 500 }); addNote('الشكل أ', '١٢ مربّعًا'); addNote('الشكل ب', '١٣ مربّعًا'); } },
    { title: 'أستخدمُ الأرقام', hint: 'الشكل ب', target: () => sheet, cam: [[-4, 26, 14], [-4, 0, 1]], text: 'أستخدمُ الأرقام: أبيّنُ كيف أستخدمُ المربّعاتِ لتحديدِ أيِّ الشكلينِ أكبر.', async run() { await wait(300); },
      q: [{ p: 'أيُّ الشكلينِ أكبرُ مساحة؟', o: ['ب؛ لأنّه يغطّيه ١٣ مربّعًا مقابلَ ١٢ للشكلِ أ', 'أ', 'متساويان'], a: 0, ex: 'الشكلُ الذي يغطّيه عددٌ أكبرُ من المربّعاتِ مساحتُه أكبر.' }] },
    { title: 'ألاحظ: الشكلُ ج', hint: 'الشكل ج', target: () => sheet, cam: [[8, 26, 14], [8, 0, 1]], text: 'ألاحظ: أكرّرُ الخطوةَ على الشكلِ ج (الدائرة)، وأقدّرُ أجزاءَ المربّعاتِ عندَ الحافّة، ثم أقارنُ الأشكالَ الثلاثة.',
      async run() { await moveTo(pen, [6, 0.6, 0], 300); await tween(1500, (t) => { grid[2] = t; sheet.userData.redraw(); pen.position.x = 6 + t * 6; }); grid[2] = 1; sheet.userData.redraw(); sfx('click'); await moveTo(pen, [12, 0.4, 13], 400); addNote('الشكل ج', '١٢٫٦ مربّعًا تقريبًا (مع أجزاءِ المربّعات)'); },
      q: [{ p: 'ما ترتيبُ الأشكالِ من الأكبرِ إلى الأصغر؟', o: ['ب ثم ج ثم أ', 'أ ثم ب ثم ج', 'ج ثم أ ثم ب'], a: 0, ex: 'ب = ١٣، ج ≈ ١٢٫٦، أ = ١٢ مربّعًا.' }, { p: 'هل القياسُ أدقُّ من النظرِ وحدَه؟', o: ['نعم؛ عدُّ المربّعاتِ يعطي نتيجةً دقيقة', 'لا؛ النظرُ أدقّ', 'لا فرق'], a: 0, ex: 'قد تخدعُنا الأشكالُ بالنظر، أمّا القياسُ فأدقّ.' }] }
  ],
  concl: '<p><b>أستنتج:</b> أستطيعُ مقارنةَ مساحاتِ الأشكالِ بعدِّ المربّعاتِ التي تغطّي كلًّا منها (مع تقديرِ الأجزاءِ عندَ الحوافّ). الشكلُ الذي يغطّيه عددٌ أكبرُ من المربّعاتِ مساحتُه أكبر، والقياسُ أدقُّ من النظرِ وحدَه.</p>',
  more: 'أرسمُ شكلًا جديدًا مساحتُه ١٠ مربّعات بطريقتينِ مختلفتين.'
});
