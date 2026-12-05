// ===== كيف أصفُ الأجسامَ من حولي؟ — العلوم · الصف الثالث · ف٢ · ص ٦٥ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeMagnifier, makeBall, makeWoodBlock, makeEraser, makeSponge, makeSheet, choose, R } from '../../engine/ui.js';
let objsA = [], mag, web, pick = 0;
const D = [['كرةُ تنس', { لون: 'أصفرُ مخضرّ', ملمس: 'وبريٌّ ناعم', حجم: 'صغير', شكل: 'كرويّ' }], ['مكعّبٌ خشبيّ', { لون: 'بنّيٌّ فاتح', ملمس: 'خشن', حجم: 'صغير', شكل: 'مكعّب' }], ['ممحاة', { لون: 'وردي', ملمس: 'مطّاطيٌّ ليّن', حجم: 'صغيرٌ جدًّا', شكل: 'متوازي مستطيلات' }], ['إسفنجة', { لون: 'أصفر', ملمس: 'مسامي ليّن', حجم: 'متوسّط', شكل: 'متوازي مستطيلات' }]];
function drawWeb(x, w, h, d, name) { x.strokeStyle = '#1e88e5'; x.lineWidth = 6; const cx = w / 2, cy = h / 2; x.fillStyle = '#e3f2fd'; x.beginPath(); x.arc(cx, cy, 120, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#163044'; x.font = '800 52px Tajawal'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name || '؟', cx, cy);
  Object.entries(d).forEach(([k, v], i) => { const a = -Math.PI / 4 + i * Math.PI / 2; const X = cx + Math.cos(a) * 330, Y = cy + Math.sin(a) * 260; x.beginPath(); x.moveTo(cx + Math.cos(a) * 120, cy + Math.sin(a) * 120); x.lineTo(X, Y); x.stroke(); x.fillStyle = '#fff8e1'; x.beginPath(); x.roundRect(X - 170, Y - 60, 340, 120, 30); x.fill(); x.strokeStyle = '#f9a825'; x.stroke(); x.strokeStyle = '#1e88e5'; x.fillStyle = '#e65100'; x.font = '800 36px Tajawal'; x.fillText(k, X, Y - 24); x.fillStyle = '#222'; x.font = '700 38px Tajawal'; x.fillText(v, X, Y + 22); }); }
startLab({
  short: 'وصف الأجسام', title: 'كيف أصفُ الأجسامَ من حولي؟', page: 65, grade: 'الثالث',
  materials: ['أجسامٌ من غرفةِ الصفّ', 'عدسةٌ مكبّرة'], safety: 'أمسكُ العدسةَ المكبّرةَ بحذرٍ ولا أوجّهُها نحوَ الشمس.',
  hyp: { lead: 'أصفُ جسمًا في شبكةِ كلماتٍ دونَ ذكرِ اسمِه.', q: 'أتوقّعُ أنّ زميلي يعرفُ الجسمَ من وصفِ …', opts: [{ k: 'props', t: 'لونِه وملمسِه وحجمِه وشكلِه' }, { k: 'none', t: 'لا يمكنُ معرفتُه بالوصف' }], good: 'props' },
  overview: [[0, 20, 32], [0, 3, 2]],
  build() { [makeBall(1.6, 0xd4e157, { roughness: 0.9, clearcoat: 0 }), makeWoodBlock(2.6), makeEraser(0xf48fb1), makeSponge()].forEach((o, i) => { o.position.set(-12 + i * 5, 1.4, 8); scene.add(o); blob(o, 2, 0.4); objsA.push(o); });
    mag = makeMagnifier().group; mag.position.set(12, 0.6, 9); mag.scale.setScalar(0.8); scene.add(mag);
    web = makeSheet(18, 13, (x, w, h) => drawWeb(x, w, h, { لون: '…', ملمس: '…', حجم: '…', شكل: '…' })); web.rotation.x = -Math.PI / 2; web.position.set(0, 0.05, -4); scene.add(web); },
  steps: [
    { title: 'ألاحظ', hint: 'الأجسام', target: () => objsA[0], cam: [[-4, 14, 22], [-4, 1, 6]], text: 'ألاحظ: أختارُ أحدَ الأجسامِ دونَ أن أخبرَ زملائي، وأفحصُه بالعدسةِ المكبّرة: ما لونُه؟ ما ملمسُه؟ ما حجمُه؟ ما شكلُه؟',
      async run() { pick = await choose('أختارُ جسمًا سرًّا:', D.map((d) => d[0])); const o = objsA[pick]; await moveTo(o, [o.position.x, 4, o.position.z], 400); await carry(mag, [o.position.x + 0.5, 7, o.position.z + 1.5], [-0.9, 0, 0], { h: 2, ms: 800 }); await camTo([o.position.x, 9, o.position.z + 7], [o.position.x, 4, o.position.z], 900); await wait(800); await carry(mag, [12, 0.6, 9], [0, 0, 0], { h: 2, ms: 600 }); await moveTo(o, [o.position.x, 1.4, o.position.z], 400); } },
    { title: 'أتواصل: شبكةُ الكلمات', hint: 'شبكة الكلمات', target: () => web, cam: [[0, 24, 14], [0, 0, -4]], text: 'أتواصل: أسجّلُ ملاحظاتي عن الجسمِ في شبكةِ الكلمات.',
      async run() { web.userData.redraw((x, w, h) => drawWeb(x, w, h, D[pick][1])); sfx('click'); Object.entries(D[pick][1]).forEach(([k, v]) => addNote(k, v)); await wait(500); },
      q: [{ p: 'أيُّ هذه الكلماتِ تصفُ الملمس؟', o: ['خشن، ناعم، ليّن', 'أحمر، أزرق', 'كبير، صغير'], a: 0, ex: 'الملمسُ ما أشعرُ به عندما ألمسُ الجسم: خشن، ناعم، ليّن.' }] },
    { title: 'أستنتج: جسمُ زميلي', hint: 'شبكة زميلي', target: () => web, cam: [[0, 24, 14], [0, 0, -4]], text: 'أستنتج: أتبادلُ الشبكةَ مع زميلي. ما الجسمُ الذي وصفَه زميلي؟',
      async run() { const j = (pick + 2) % 4; web.userData.redraw((x, w, h) => drawWeb(x, w, h, D[j][1])); sfx('foil'); web.userData.j = j; await wait(400); },
      get q() { const j = (pick + 2) % 4; const o = [D[j][0], ...D.filter((_, i) => i !== j).slice(0, 2).map((d) => d[0])]; return [{ p: 'ما الجسمُ الذي وصفَه زميلي؟', o, a: 0, ex: 'عرفتُه من اللونِ والملمسِ والحجمِ والشكل.' }, { p: 'ما الصفاتُ التي ساعدتْني أكثرَ على معرفتِه؟', o: ['الشكلُ واللونُ غالبًا، ثم الملمسُ والحجم', 'لا شيء', 'اسمُ صاحبِه'], a: 0, ex: 'الشكلُ واللونُ يميّزانِ الجسمَ بسرعة، ويؤكّدُ الملمسُ والحجمُ ذلك.' }]; },
      async after() { const j = (pick + 2) % 4; const o = objsA[j]; await moveTo(o, [0, 1.6, -4], 700); sfx('clink'); addNote('جسمُ زميلي', D[j][0]); } }
  ],
  concl: '<p><b>أستنتج:</b> أستطيعُ وصفَ الأجسامِ بخصائصِها: اللونِ والملمسِ والحجمِ والشكل. هذه الخصائصُ تساعدُ على تمييزِ الجسمِ ومعرفتِه حتّى دونَ ذكرِ اسمِه.</p>',
  more: 'أصفُ جسمًا في بيتي لأحدِ أفرادِ أسرتي، وأطلبُ إليه أن يعرفَه.'
});
