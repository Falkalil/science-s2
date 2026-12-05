// ===== ما سببُ تعاقبِ الليلِ والنهار؟ — العلوم · الصف الرابع · ف٢ · ص ٣٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeTorch, makeGlobe, makeTag, dark, choose, tagAt } from '../../engine/ui.js';
let torch, globe, note, base = 0;
startLab({
  short: 'الليل والنهار', title: 'ما سببُ تعاقبِ الليلِ والنهار؟', page: 39, grade: 'الرابع',
  materials: ['كرةٌ أرضيّة', 'مصباحٌ يدويّ', 'ورقةٌ لاصقة'], safety: 'لا أوجّهُ ضوءَ المصباحِ إلى العيون.',
  hyp: { lead: 'أكوّنُ فرضيّةً عن سببِ الليلِ والنهار.', q: 'أتوقّعُ أنّ الليلَ والنهارَ يحدثانِ بسبب …', opts: [{ k: 'spin', t: 'دورانِ الأرضِ حولَ محورِها' }, { k: 'sun', t: 'دورانِ الشمسِ حولَ الأرضِ كلَّ يوم' }], good: 'spin' },
  overview: [[0, 20, 38], [0, 7, 0]],
  build() { globe = makeGlobe(6); globe.position.set(8, 8.2, 0); scene.add(globe); blob(globe, 4, 0.4, false);
    note = makeTag('وطني', { w: 2.2, h: 0.9, color: '#fff59d', ink: '#c62828', font: 90 }); note.material.depthWrite = true; note.renderOrder = 0; const s = globe.userData.sphere; const p = V3().setFromSphericalCoords(6.05, Math.PI * 0.38, Math.PI * 0.2 + Math.PI / 2); note.position.copy(p); note.lookAt(p.clone().multiplyScalar(2)); note.visible = false; s.add(note);
    torch = makeTorch(); torch.position.set(-14, 1, 10); torch.rotation.z = Math.PI / 2; scene.add(torch); },
  steps: [
    { title: 'ألصقُ الورقة', hint: 'الكرة الأرضية', target: () => globe, cam: [[8, 12, 22], [8, 8, 0]], text: 'أكتبُ على ورقةٍ لاصقةٍ كلمةَ «وطني»، وأضعُها فوقَ موقعِ بلدي على الكرةِ الأرضيّة.',
      async run() { const s = globe.userData.sphere; await tween(900, (t) => s.rotation.y = -0.9 * t); base = s.rotation.y; note.visible = true; sfx('tap'); await wait(300); } },
    { title: 'أعملُ نموذجًا', hint: 'المصباح', target: () => torch, cam: [[0, 18, 34], [0, 7, 0]], text: 'أعملُ نموذجًا: أجعلُ الغرفةَ مظلمة، ثم أضيءُ المصباحَ الذي يمثّلُ الشمس.',
      async run() { await tween(900, (t) => dark(t * 0.93)); await carry(torch, [-14, 8.2, 0], [0, Math.PI / 2, 0], { h: 2, ms: 800 }); sfx('click'); torch.userData.on(true, 1500); torch.userData.light.angle = 0.5; } },
    { title: 'ألاحظ', hint: 'الكرة الأرضية', target: () => globe, cam: [[2, 16, 26], [6, 8, 0]], text: 'ألاحظ: أيُّ أجزاءِ العالمِ مضاءٌ وأيُّها مظلم؟ أسجّلُ ملاحظاتي.', async run() { await wait(500); addNote('الجزءُ المضاء', 'نصفُ الكرةِ المواجهُ للمصباح (نهار)'); addNote('الجزءُ المظلم', 'النصفُ الآخرُ البعيدُ عن المصباح (ليل)'); },
      q: [{ p: 'ما مقدارُ الجزءِ المضاءِ من الأرض؟', o: ['نصفُها تقريبًا؛ وهو النصفُ المواجهُ للشمس', 'كلُّها', 'ربعُها فقط'], a: 0, ex: 'يضيءُ المصباحُ نصفَ الكرةِ المواجهَ له، والنصفُ الآخرُ مظلم.' }] },
    { title: 'أختبرُ الفرضيّة', hint: 'الكرة الأرضية', target: () => globe, cam: [[0, 18, 34], [0, 7, 0]], text: 'أعملُ خطّتينِ لاختبارِ الفرضيّة: أديرُ المصدرَ الضوئيّ حولَ الكرة، أو أديرُ الكرةَ الأرضيّةَ حولَ محورِها.',
      async run() { const s = globe.userData.sphere; for (const c of [0, 1]) { if (c === 0) { sfx('click'); await tween(3500, (t) => { const a = Math.PI + t * Math.PI * 2; torch.position.set(8 + Math.cos(a) * 22, 8.2, Math.sin(a) * 22); torch.lookAt(globe.position); }); addNote('الخطّة ١ (تحريكُ المصباح)', 'يتعاقبُ الضوءُ على «وطني»، لكنّ الشمسَ لا تدورُ حولَ الأرضِ في الحقيقة'); }
          else { sfx('click'); await tween(4500, (t) => { s.rotation.y = base + t * Math.PI * 2; }); addNote('الخطّة ٢ (تدويرُ الكرة)', 'يمرُّ «وطني» بالنهارِ ثم الليلِ مع كلِّ دورة'); } } },
      q: [{ p: 'أيُّ النموذجينِ يمثّلُ ما يحدثُ في الحقيقة؟', o: ['تدويرُ الكرةِ الأرضيّةِ حولَ محورِها أمامَ مصدرِ ضوءٍ ثابت', 'تدويرُ المصباحِ حولَ الكرة', 'لا أحدَ منهما'], a: 0, ex: 'الأرضُ هي التي تدورُ حولَ محورِها مرّةً كلَّ يوم، فيتعاقبُ الليلُ والنهار.' }] }
  ],
  concl: '<p><b>أستنتج:</b> تدورُ الأرضُ حولَ محورِها مرّةً كلَّ ٢٤ ساعةً تقريبًا. النصفُ المواجهُ للشمسِ يكونُ فيه نهار، والنصفُ الآخرُ يكونُ فيه ليل؛ ولهذا يتعاقبُ الليلُ والنهار.</p>',
  more: 'أضعُ ورقةً لاصقةً ثانيةً على بلدٍ بعيد. متى يكونُ فيه نهارٌ عندما يكونُ عندنا ليل؟'
});
