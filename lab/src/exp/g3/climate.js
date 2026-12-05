// ===== ما العلاقةُ بينَ درجةِ الحرارةِ وهطولِ الأمطار؟ — العلوم · الصف الثالث · ف٢ · ص ٤٧ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBoard, RoundedBoxGeometry, lcdTex, AR } from '../../engine/ui.js';
let bA, bB, calc, lcd; let showA = 0, showB = 0;
const M = ['ينا', 'فبر', 'مار', 'أبر', 'ماي', 'يون', 'يول', 'أغس', 'سبت', 'أكت', 'نوف', 'ديس'];
const TA = [20, 22, 26, 31, 37, 42, 43, 42, 39, 33, 26, 21], RA = [14.4, 9.4, 25.1, 26.5, 5.5, 0, 0, 0, 0, 1.6, 6.7, 8.1];
const TB = [20, 21, 22, 23, 25, 26, 26, 27, 26, 24, 22, 21], RB = [5, 4, 3, 10, 30, 60, 120, 140, 100, 60, 40, 22];
function chart(name, T, Rn, k) { return (x, w, h) => { x.fillStyle = '#1d3b53'; x.font = `800 ${h * 0.07}px Tajawal`; x.textAlign = 'center'; x.fillText('المدينة ' + name, w / 2, h * 0.08); const L = w * 0.08, Rr = w * 0.94, B = h * 0.88, Tp = h * 0.16, bw = (Rr - L) / 12;
  x.strokeStyle = '#90a4ae'; x.lineWidth = 2; x.beginPath(); x.moveTo(L, Tp); x.lineTo(L, B); x.lineTo(Rr, B); x.stroke();
  const rmax = 150; Rn.forEach((r, i) => { const hh = (B - Tp) * Math.min(r, rmax) / rmax * k; x.fillStyle = 'rgba(30,136,229,.75)'; x.fillRect(Rr - (i + 1) * bw + bw * 0.15, B - hh, bw * 0.7, hh); x.fillStyle = '#333'; x.font = `700 ${h * 0.035}px Tajawal`; x.fillText(M[i], Rr - (i + 0.5) * bw, B + h * 0.05); });
  x.strokeStyle = '#e53935'; x.lineWidth = 6; x.beginPath(); T.forEach((t, i) => { if (i / 11 > k + 0.01) return; const X = Rr - (i + 0.5) * bw, Y = B - (B - Tp) * (t - 10) / 40; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.stroke();
  x.font = `700 ${h * 0.04}px Tajawal`; x.fillStyle = '#e53935'; x.textAlign = 'right'; x.fillText('— الحرارة (°س)', w * 0.95, h * 0.13); x.fillStyle = '#1e88e5'; x.textAlign = 'left'; x.fillText('▮ الأمطار (ملم)', w * 0.06, h * 0.13); }; }
startLab({
  short: 'الحرارة والأمطار', title: 'ما العلاقةُ بينَ درجةِ الحرارةِ وهطولِ الأمطار؟', page: 47, grade: 'الثالث',
  materials: ['أوراق', 'أقلام', 'آلةٌ حاسبة'], safety: 'أرتّبُ أوراقي وأدواتي على الطاولة.',
  hyp: { lead: 'أدرسُ بياناتِ الحرارةِ والأمطارِ لمدينتين (أ) و(ب).', q: 'أتوقّعُ أنّ المدينةَ التي تتغيّرُ حرارتُها أكثرَ خلالَ السنةِ هي …', opts: [{ k: 'a', t: 'المدينة (أ)' }, { k: 'b', t: 'المدينة (ب)' }], good: 'a' },
  overview: [[0, 16, 36], [0, 7, 0]],
  build() { bA = makeBoard(16, 11, chart('(أ)', TA, RA, 0)); bA.position.set(-9, 5.8, -4); bA.rotation.y = 0.15; scene.add(bA); bB = makeBoard(16, 11, chart('(ب)', TB, RB, 0)); bB.position.set(9, 5.8, -4); bB.rotation.y = -0.15; scene.add(bB);
    calc = new THREE.Group(); const body = new THREE.Mesh(new RoundedBoxGeometry(5, 0.6, 7, 3, 0.25), new THREE.MeshPhysicalMaterial({ color: 0x263238, clearcoat: 0.5 })); calc.add(body); lcd = lcdTex(['#c5d9b4', '#aac59a'], '#1b2a1b'); lcd.write('0'); const sc = new THREE.Mesh(new THREE.PlaneGeometry(4, 1.6), new THREE.MeshStandardMaterial({ map: lcd })); sc.rotation.x = -Math.PI / 2; sc.position.set(0, 0.32, -2.2); calc.add(sc);
    for (let i = 0; i < 16; i++) { const k = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.3, 0.8, 2, 0.1), new THREE.MeshStandardMaterial({ color: i % 4 === 3 ? 0xff7043 : 0xeceff1 })); k.position.set(-1.6 + (i % 4) * 1.07, 0.35, -0.6 + Math.floor(i / 4) * 1.05); calc.add(k); } calc.position.set(0, 0.3, 12); calc.rotation.y = 0.1; scene.add(calc); blob(calc, 4, 0.4); },
  steps: [
    { title: 'أدرسُ البيانات', hint: 'المخطّطين', target: () => bA, cam: [[0, 12, 30], [0, 6, -2]], text: 'أدرسُ البياناتِ الموضّحةَ لمعدّلِ درجةِ الحرارة (°س) ومعدّلِ هطولِ الأمطار (ملم) للمدينتين (أ) و(ب) خلالَ أشهرِ السنة.',
      async run() { await tween(2400, (t) => { bA.userData.redraw(chart('(أ)', TA, RA, t)); bB.userData.redraw(chart('(ب)', TB, RB, t)); }, (t) => t); sfx('click'); } },
    { title: 'أستخدمُ الأرقام: الحرارة', hint: 'المدينة (أ)', target: () => bA, cam: [[-6, 10, 20], [-8, 6, -3]], text: 'أستخدمُ الأرقام: ما أعلى وما أقلُّ درجةِ حرارةٍ في كلٍّ من المدينتين؟ وأيُّهما تتغيّرُ حرارتُها أكثر؟',
      async run() { lcd.write('43-20'); await wait(500); lcd.write('23'); sfx('beep'); await wait(600); lcd.write('27-20'); await wait(500); lcd.write('7'); sfx('beep'); addNote('المدينة (أ)', 'أعلى ٤٣° وأقلُّ ٢٠° — الفرق ٢٣ درجة'); addNote('المدينة (ب)', 'أعلى ٢٧° وأقلُّ ٢٠° — الفرق ٧ درجات'); },
      q: [{ p: 'أيُّ المدينتينِ تتغيّرُ حرارتُها أكثرَ خلالَ السنة؟', o: ['المدينة (أ): الفرقُ ٢٣ درجة', 'المدينة (ب): الفرقُ ٧ درجات', 'متساويتان'], a: 0, ex: 'الفرقُ بينَ أعلى وأقلِّ حرارةٍ في (أ) ٢٣ درجة، وفي (ب) ٧ درجاتٍ فقط.' }] },
    { title: 'أستخدمُ الآلةَ الحاسبة', hint: 'الآلة الحاسبة', target: () => calc, cam: [[0, 14, 26], [0, 2, 8]], text: 'أستخدمُ الآلةَ الحاسبة: ما كمّيّةُ الأمطارِ التي تهطلُ على كلٍّ من المدينتينِ سنويًّا؟',
      async run() { let s = 0; for (const r of RA) { s += r; lcd.write(s.toFixed(1)); sfx('click'); await wait(160); } sfx('beep'); addNote('مجموعُ أمطارِ (أ)', '٩٧٫٣ ملم تقريبًا'); await wait(500); s = 0; for (const r of RB) { s += r; lcd.write(String(s)); sfx('click'); await wait(160); } sfx('beep'); addNote('مجموعُ أمطارِ (ب)', '٥٩٤ ملم'); },
      q: [{ p: 'أيُّ المدينتينِ أكثرُ أمطارًا؟', o: ['المدينة (ب): ٥٩٤ ملم', 'المدينة (أ): ٩٧٫٣ ملم', 'متساويتان'], a: 0, ex: 'أمطارُ المدينةِ (ب) أكثرُ بكثيرٍ من أمطارِ (أ).' }] },
    { title: 'أفسّرُ وأستنتج', hint: 'المخطّطين', target: () => bB, cam: [[0, 12, 30], [0, 6, -2]], text: 'أفسّرُ البيانات: أقارنُ الحرارةَ والأمطارَ في المدينتين. أيُّهما أفضلُ لنموِّ شجرةِ الرمّان؟', async run() { await wait(300); },
      q: [{ p: 'كيف أصفُ مناخَ كلِّ مدينة؟', o: ['(أ) حارّةٌ جافّة، و(ب) معتدلةٌ رطبة', '(أ) باردةٌ ماطرة، و(ب) حارّةٌ جافّة', 'مناخُهما واحد'], a: 0, ex: 'المدينةُ (أ) حارّةٌ صيفًا قليلةُ الأمطار، و(ب) معتدلةٌ طوالَ السنةِ كثيرةُ الأمطار.' }, { p: 'أيُّ المدينتينِ أفضلُ لنموِّ شجرةِ الرمّان؟', o: ['(ب)؛ مناخُها معتدلٌ وأمطارُها أكثر', '(أ)؛ لأنّها أحرّ', 'لا تنمو في أيٍّ منهما'], a: 0, ex: 'شجرةُ الرمّانِ تنمو في المناطقِ المعتدلةِ التي يتوافرُ فيها الماء.' }] }
  ],
  concl: '<p><b>أستنتج:</b> المدينةُ (أ) حارّةٌ جدًّا صيفًا وقليلةُ الأمطار (مناخٌ حارٌّ جافّ)، والمدينةُ (ب) معتدلةُ الحرارةِ طوالَ السنةِ وأمطارُها كثيرة (مناخٌ معتدلٌ رطب). درجةُ الحرارةِ وكمّيّةُ الأمطارِ تحدّدانِ نوعَ المناخِ والنباتاتِ التي تنمو فيه.</p>',
  more: 'أبحثُ عن بياناتِ الحرارةِ والأمطارِ لمدينتي وأقارنُها بالمدينتين.'
});
