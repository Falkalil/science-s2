// ===== كيف نميّزُ بينَ الكوكبِ والنجم؟ — العلوم · الصف السادس · ف٢ · ص ٤١ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeSheet, makeBoard, AR } from '../../engine/ui.js';
let sky, sheets = [], night = 0;
const STARS = [[0.2, 0.3], [0.27, 0.38], [0.33, 0.28], [0.4, 0.36], [0.6, 0.6], [0.66, 0.52], [0.72, 0.64], [0.8, 0.55], [0.5, 0.2], [0.15, 0.7], [0.85, 0.25]]; const PL = (n) => [0.42 + n * 0.07, 0.5 - n * 0.025];
function drawSky(x, w, h, n, trace) { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#06102a'); g.addColorStop(1, '#14284d'); x.fillStyle = g; x.fillRect(0, 0, w, h); STARS.forEach(([a, b]) => { x.fillStyle = '#fff'; x.beginPath(); x.arc(a * w, b * h, 6, 0, 7); x.fill(); });
  x.strokeStyle = 'rgba(160,200,255,.35)'; x.lineWidth = 2; [[0, 1, 2, 3], [4, 5, 6, 7]].forEach((grp) => { x.beginPath(); grp.forEach((i, k) => { const [a, b] = STARS[i]; k ? x.lineTo(a * w, b * h) : x.moveTo(a * w, b * h); }); x.stroke(); });
  const [pa, pb] = PL(n); x.fillStyle = '#ffcc80'; x.beginPath(); x.arc(pa * w, pb * h, 9, 0, 7); x.fill(); if (trace) for (let k = 0; k < n; k++) { const [qa, qb] = PL(k); x.fillStyle = 'rgba(255,204,128,.5)'; x.beginPath(); x.arc(qa * w, qb * h, 6, 0, 7); x.fill(); }
  x.fillStyle = '#9fd'; x.font = `800 ${h * 0.06}px Tajawal`; x.textAlign = 'right'; x.fillText('الليلة ' + AR(n + 1), w - 20, h * 0.08); }
function drawSheet(n) { return (x, w, h) => { x.fillStyle = '#1d3b53'; x.font = `800 ${h * 0.09}px Tajawal`; x.textAlign = 'center'; x.fillText('رسمُ الليلة ' + AR(n + 1), w / 2, h * 0.12); STARS.forEach(([a, b]) => { x.fillStyle = '#263238'; x.beginPath(); x.arc(a * w, b * h, 7, 0, 7); x.fill(); }); const [pa, pb] = PL(n); x.fillStyle = '#e65100'; x.beginPath(); x.arc(pa * w, pb * h, 10, 0, 7); x.fill(); }; }
startLab({
  short: 'الكوكب والنجم', title: 'كيف نميّزُ بينَ الكوكبِ والنجم؟', page: 41, grade: 'السادس',
  materials: ['خريطةُ نجوم', 'ورقٌ شفّاف', 'أقلام'], safety: 'أرصدُ السماءَ مع أحدِ أفرادِ أسرتي في مكانٍ آمن.',
  hyp: { lead: 'أرسمُ مواقعَ النقاطِ المضيئةِ في السماءِ عدّةَ ليالٍ وأقارن.', q: 'أتوقّعُ أنّ النقطةَ التي تغيّرُ موقعَها بالنسبةِ إلى النقاطِ الأخرى هي …', opts: [{ k: 'planet', t: 'كوكب' }, { k: 'star', t: 'نجم' }], good: 'planet' },
  overview: [[0, 14, 34], [0, 9, -6]],
  build() { sky = makeBoard(30, 16, (x, w, h) => drawSky(x, w, h, 0, false)); sky.position.set(0, 10, -14); sky.rotation.x = 0.05; scene.add(sky); },
  steps: [
    { title: 'أرسمُ الليلةَ الأولى', hint: 'السماء', target: () => sky, cam: [[0, 12, 26], [0, 9, -10]], text: 'أرسمُ مواقعَ مجموعةٍ من النقاطِ المضيئةِ في السماءِ ليلةً ما على ورقٍ شفّاف.', async run() { await addSheet(0); } },
    { title: 'أكرّرُ بعدَ عدّةِ ليال', hint: 'السماء', target: () => sky, cam: [[0, 12, 26], [0, 9, -10]], text: 'أكرّرُ الرسمَ للنقاطِ نفسِها بعدَ عدّةِ ليالٍ في الوقتِ نفسِه.',
      async run() { for (const n of [1, 2, 3]) { await tween(900, () => { }); sky.userData.redraw((x, w, h) => drawSky(x, w, h, n, false)); sfx('click'); await addSheet(n); } } },
    { title: 'أقارنُ الرسوم', hint: 'الرسوم', target: () => sheets[0], cam: [[0, 22, 20], [0, 0, 8]], text: 'أقارنُ الرسوم: أضعُ الأوراقَ الشفّافةَ فوقَ بعضِها. أيُّ النقاطِ غيّرتْ موقعَها بالنسبةِ إلى غيرِها؟',
      async run() { for (const s of sheets) await moveTo(s, [0, 0.1 + sheets.indexOf(s) * 0.02, 8], 500, [-Math.PI / 2, 0, 0]); sky.userData.redraw((x, w, h) => drawSky(x, w, h, 3, true)); addNote('المقارنة', 'النجومُ حافظتْ على أشكالِ مجموعاتِها، ونقطةٌ واحدةٌ برتقاليّةٌ تحرّكتْ'); },
      q: [{ p: 'كيف أعرفُ أنّ النقطةَ المضيئةَ كوكب؟', o: ['إذا غيّرتْ موقعَها بالنسبةِ إلى النجومِ التي تحافظُ على أشكالِ مجموعاتِها', 'إذا كانتْ أكثرَ لمعانًا فقط', 'إذا كانتْ بيضاء'], a: 0, ex: 'كلمةُ «كوكب» عندَ القدماءِ تعني «المتجوّل»؛ لأنّه يتحرّكُ بينَ النجوم.' }] }
  ],
  concl: '<p><b>أستنتج:</b> النجومُ تبدو ثابتةً في مواقعِها بعضِها بالنسبةِ إلى بعض، وتحافظُ على أشكالِ مجموعاتِها (الكوكبات)، أمّا <b>الكوكبُ</b> فيغيّرُ موقعَه بينَ النجومِ من ليلةٍ إلى أخرى؛ لأنّه يدورُ حولَ الشمسِ وقريبٌ منّا.</p>',
  more: 'أبحثُ عن كوكبِ المشتري أو الزهرةِ في السماءِ هذا الشهر، وأتابعُ حركتَه.'
});
async function addSheet(n) { const s = makeSheet(9, 5, drawSheet(n), { color: '#eef7fb' }); s.material.transparent = true; s.material.opacity = 0.82; s.rotation.x = -Math.PI / 2; s.position.set(-15 + n * 10, 0.1, 12); scene.add(s); sheets.push(s); sfx('foil'); addNote('رسمُ الليلة ' + AR(n + 1), 'سجّلتُ مواقعَ النقاط'); await wait(300); }
