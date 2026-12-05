// ===== كيف أعرفُ أنّ الشيءَ قد تحرّك؟ — العلوم · الصف الأول · ف٢ · ص ٧٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeEraser, makePencil, makeBall, makeSheet, dark, choose, lab } from '../../engine/ui.js';
let items = [], map, eyes;
const homes = [[-8, 0, -2], [0, 0, 4], [8, 0, -3]];
function drawMap(x, w, h, pts) { x.strokeStyle = '#555'; x.lineWidth = 6; x.strokeRect(20, 20, w - 40, h - 40); x.font = '800 54px Tajawal'; x.textAlign = 'center'; x.fillStyle = '#1d3b53'; x.fillText('خريطةُ الطاولة', w / 2, 80);
  [['ممحاة', '#ec407a'], ['قلم', '#f2c230'], ['كرة', '#43a047']].forEach(([n, c], i) => { const [px, , pz] = pts[i]; const X = w / 2 + px * w / 30, Y = h / 2 + 40 + pz * h / 24; x.fillStyle = c; x.beginPath(); x.arc(X, Y, 26, 0, 7); x.fill(); x.fillStyle = '#222'; x.font = '700 40px Tajawal'; x.fillText(n, X, Y + 68); }); }
startLab({
  short: 'أيّ شيءٍ تحرّك؟', title: 'كيف أعرفُ أنّ الشيءَ قد تحرّك؟', page: 73, grade: 'الأول',
  materials: ['أشياءُ أستخدمُها في الصفّ'], safety: 'أحرّكُ الأشياءَ بهدوء.',
  hyp: { lead: 'يحرّكُ زميلي شيئًا وأنا مغمضُ العينين.', q: 'أتوقّعُ أنّني أعرفُ الشيءَ الذي تحرّكَ من …', opts: [{ k: 'pos', t: 'تغيّرِ موقعِه بالنسبةِ إلى الأشياءِ الأخرى' }, { k: 'color', t: 'تغيّرِ لونِه' }], good: 'pos' },
  overview: [[0, 24, 26], [0, 0, 1]],
  build() { const mk = [makeEraser(), makePencil(0xf2c230, 7), makeBall(1.3, 0x43a047)]; mk.forEach((o, i) => { o.position.set(homes[i][0], i === 2 ? 1.3 : 0.45, homes[i][2]); if (i === 1) o.rotation.z = Math.PI / 2; scene.add(o); blob(o, 2, 0.4); items.push(o); });
    map = makeSheet(10, 8, (x, w, h) => drawMap(x, w, h, homes)); map.rotation.x = -Math.PI / 2; map.position.set(22, 0.06, 6); map.visible = false; scene.add(map);
    eyes = document.createElement('div'); eyes.style.cssText = 'position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .5s;z-index:5;display:flex;align-items:center;justify-content:center;color:#fff;font:800 28px Tajawal'; eyes.textContent = '🙈 عينايَ مغمضتان…'; document.body.appendChild(eyes); },
  steps: [
    { title: 'أضعُ الأشياء', hint: 'الكرة', target: () => items[2], cam: [[0, 22, 24], [0, 0, 1]], text: 'أضعُ ثلاثةَ أشياءَ على الطاولة.', async run() { for (const o of items) { await moveTo(o, [o.position.x, o.position.y + 2, o.position.z], 250); sfx('tap'); await moveTo(o, [o.position.x, o.position.y - 2, o.position.z], 250); } } },
    { title: 'ألاحظُ المواقع', hint: 'الأشياء', target: () => items[0], cam: [[0, 26, 14], [0, 0, 1]], text: 'ألاحظ: أينَ توجدُ الأشياءُ على الطاولة؟', async run() { await wait(300); },
      q: [{ p: 'أينَ توجدُ الكرة؟', o: ['على اليمين، والقلمُ بينَ الممحاةِ والكرة', 'فوقَ الممحاة', 'تحتَ الطاولة'], a: 0, ex: 'القلمُ في الوسطِ بينَ الممحاةِ والكرة.' }] },
    { title: 'أغمضُ عينيّ', hint: 'الأشياء', target: () => items[1], cam: [[0, 26, 14], [0, 0, 1]], text: 'أغمضُ عينيَّ، ثم أطلبُ إلى زميلي أن يحرّكَ أحدَ هذه الأشياء.',
      async run() { eyes.style.opacity = 1; await wait(900); sfx('tap'); await carry(items[1], [-2, 0.45, -6], [0, 1.1, Math.PI / 2], { h: 2, ms: 900 }); await wait(500); eyes.style.opacity = 0; await wait(500); } },
    { title: 'أستنتج', hint: 'الأشياء', target: () => items[1], cam: [[0, 26, 14], [0, 0, 1]], text: 'أستنتج: أفتحُ عينيَّ. ما الشيءُ الذي تمَّ تحريكُه؟ كيف أعرفُ ذلك؟', async run() { await wait(300); },
      q: [{ p: 'ما الشيءُ الذي تحرّك؟', o: ['القلم', 'الكرة', 'الممحاة'], a: 0, ex: 'القلمُ تغيّرَ موقعُه؛ لم يعدْ بينَ الممحاةِ والكرة.' }, { p: 'كيف عرفتُ ذلك؟', o: ['تغيّرَ موقعُه مقارنةً بالأشياءِ الأخرى', 'تغيّرَ لونُه', 'صارَ أطول'], a: 0, ex: 'نعرفُ الحركةَ بتغيّرِ موقعِ الشيءِ بالنسبةِ إلى ما حولَه.' }] },
    { title: 'أستقصي بالخريطة', hint: 'الخريطة', target: () => map, cam: [[10, 26, 18], [10, 0, 2]], text: 'أستقصي: هل يساعدُني عملُ خريطةٍ للطاولةِ والأشياءِ التي عليها؟ أجرّب.',
      async run() { map.visible = true; sfx('click'); await wait(500); eyes.style.opacity = 1; await wait(800); sfx('tap'); await carry(items[2], [12, 1.3, -5], null, { h: 2, ms: 800 }); await wait(400); eyes.style.opacity = 0; await wait(600); await camTo([10, 26, 18], [10, 0, 2], 800); addNote('بالخريطة', 'قارنتُ الخريطةَ بالطاولة فعرفتُ أنّ الكرةَ تحرّكت'); },
      q: [{ p: 'ما الذي تحرّكَ هذه المرّة؟', o: ['الكرة؛ موقعُها على الطاولةِ يختلفُ عن موقعِها في الخريطة', 'الممحاة', 'لم يتحرّكْ شيء'], a: 0, ex: 'الخريطةُ تسجّلُ مواقعَ الأشياءِ قبلَ الحركة، فأقارنُ بعدَها.' }] }
  ],
  concl: '<p><b>أستنتج:</b> أعرفُ أنّ الشيءَ قد تحرّكَ عندما يتغيّرُ موقعُه بالنسبةِ إلى الأشياءِ من حولِه. والخريطةُ تساعدُني لأنّها تسجّلُ مواقعَ الأشياءِ قبلَ الحركة.</p>',
  more: 'أستخدمُ كلماتِ الموقع: يمين، يسار، أمام، خلف، بين.'
});
