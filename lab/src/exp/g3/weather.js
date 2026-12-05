// ===== ما حالةُ الطقس؟ — العلوم · الصف الثالث · ف٢ · ص ٢٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBoard, makeThermo, makeFlag, emoji, lab, AR } from '../../engine/ui.js';
let board, thermo, flag, sky; const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const W = [['☀️', 'مشمس', 31, 0.1], ['⛅', 'غائمٌ جزئيًّا', 29, 0.3], ['☁️', 'غائم', 26, 0.5], ['🌧️', 'ماطر', 22, 0.6], ['🌬️', 'عاصف', 24, 1], ['☀️', 'مشمس', 28, 0.2], ['☀️', 'مشمس', 30, 0.15]]; let n = 0, wind = 0.1;
function tbl(x, w, h) { x.fillStyle = '#1d3b53'; x.font = `800 ${h * 0.07}px Tajawal`; x.textAlign = 'center'; x.fillText('جدولُ حالةِ الطقسِ خلالَ الأسبوع', w / 2, h * 0.08); const cw = w * 0.94 / 7, x0 = w * 0.03;
  days.forEach((d, i) => { const X = w - x0 - (i + 1) * cw; x.fillStyle = '#d7ecf5'; x.fillRect(X, h * 0.14, cw, h * 0.12); x.strokeStyle = '#9bb3c2'; x.lineWidth = 3; x.strokeRect(X, h * 0.14, cw, h * 0.12); x.strokeRect(X, h * 0.26, cw, h * 0.7); x.fillStyle = '#163044'; x.font = `800 ${h * 0.05}px Tajawal`; x.fillText(d, X + cw / 2, h * 0.215);
    if (i < n) { emoji(x, W[i][0], X + cw / 2, h * 0.42, h * 0.16); x.fillStyle = '#222'; x.font = `700 ${h * 0.045}px Tajawal`; x.fillText(W[i][1], X + cw / 2, h * 0.62); x.fillStyle = '#c62828'; x.font = `800 ${h * 0.06}px Tajawal`; x.fillText(AR(W[i][2]) + '°', X + cw / 2, h * 0.78); } }); }
startLab({
  short: 'حالة الطقس', title: 'ما حالةُ الطقس؟', page: 23, grade: 'الثالث',
  materials: ['أوراق', 'أقلامُ تلوين'], safety: 'لا أنظرُ إلى الشمسِ مباشرةً عندَ ملاحظةِ السماء.',
  hyp: { lead: 'ألاحظُ حالةَ الطقسِ كلَّ يومٍ مدّةَ أسبوع.', q: 'أتوقّعُ أنّ حالةَ الطقس …', opts: [{ k: 'change', t: 'تتغيّرُ من يومٍ إلى آخر' }, { k: 'fixed', t: 'تبقى نفسَها طوالَ الأسبوع' }], good: 'change' },
  overview: [[0, 16, 34], [0, 7, 0]],
  build() { board = makeBoard(26, 12, tbl); board.position.set(0, 6.4, -4); scene.add(board);
    thermo = makeThermo(10); thermo.position.set(-17, 0.3, 4); scene.add(thermo);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 12, 10), new THREE.MeshStandardMaterial({ color: 0x8d6e63 })); pole.position.set(17, 6, 4); scene.add(pole); flag = makeFlag(7, 1, 1, 0xff7043); flag.position.set(17, 11.8, 4.3); scene.add(flag);
    lab.hooks.push((dt, T) => flag.userData.pose(wind * 1.4, 0.2 + wind, T)); },
  steps: [
    { title: 'ألاحظُ كلَّ يوم', hint: 'جدول الطقس', target: () => board, cam: [[0, 14, 32], [0, 7, 0]], text: 'ألاحظُ حالةَ الطقسِ كلَّ يومٍ مدّةَ أسبوع: السماءُ والحرارةُ والرياح.',
      async run() { for (let i = 0; i < 7; i++) { const w0 = wind, t0 = thermo.userData.t; await tween(700, (t) => { wind = w0 + (W[i][3] - w0) * t; thermo.userData.set(t0 + (W[i][2] - t0) * t); }); n = i + 1; board.userData.redraw(); sfx('click'); await wait(350); } } },
    { title: 'أسجّلُ البيانات', hint: 'الجدول', target: () => board, cam: [[0, 12, 26], [0, 7, -2]], text: 'أسجّلُ البيانات: أصمّمُ جدولًا (الأحد – السبت)، وأسجّلُ فيه ما لاحظتُه.',
      async run() { W.forEach((w, i) => addNote(days[i], w[1] + '، ' + AR(w[2]) + '°س')); await wait(300); },
      q: [{ p: 'أيُّ يومٍ كانَ الأبردَ هذا الأسبوع؟', o: ['الأربعاء (٢٢°)، وكانَ ماطرًا', 'الأحد', 'السبت'], a: 0, ex: 'يومُ الأربعاءِ كانَ ماطرًا وأقلَّ الأيّامِ حرارة.' }] },
    { title: 'أقارن', hint: 'الجدول', target: () => board, cam: [[0, 14, 30], [0, 7, -2]], text: 'أقارنُ بينَ حالةِ الطقسِ من يومٍ إلى آخر.', async run() { await wait(300); },
      q: [{ p: 'فيمَ تتشابهُ حالةُ الطقسِ من يومٍ إلى آخر، وفيمَ تختلف؟', o: ['قد تتشابهُ في الحرارةِ أو صفاءِ السماء، وتختلفُ في الرياحِ والغيومِ والمطر', 'لا تتغيّرُ أبدًا', 'تختلفُ في كلِّ شيءٍ ولا تتشابهُ مطلقًا'], a: 0, ex: 'حالةُ الطقسِ تتغيّرُ من يومٍ إلى آخر، وقد تتشابهُ بعضُ الأيّام.' }] }
  ],
  concl: '<p><b>أستنتج:</b> حالةُ الطقسِ تتغيّرُ من يومٍ إلى آخر في درجةِ الحرارةِ وحالةِ السماءِ والرياحِ والهطول. تسجيلُ الملاحظاتِ في جدولٍ يساعدُني على المقارنةِ بينَ الأيّام.</p>',
  more: 'أقارنُ جدولي بنشرةِ الأرصادِ الجوّيّةِ لمدينتي.'
});
