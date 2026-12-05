// ===== ما المسارُ الذي يسلكُه الضوءُ عندَ انعكاسِه؟ — العلوم · الصف الخامس · ف٢ · ص ١٦٧ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeSheet, makeMirror, makePencil, makeBeam, tagAt, AR, lab } from '../../engine/ui.js';
let sheet, mirror, p1, p2, beams = [], deg = 0; const O = V3(0, 0.1, -4);
function paint(x, w, h) { x.strokeStyle = '#2196f3'; x.lineWidth = 10; const cx = w / 2, cy = h * 0.1; x.beginPath(); x.moveTo(w * 0.15, cy); x.lineTo(w * 0.85, cy); x.stroke(); x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, h * 0.95); x.stroke(); x.fillStyle = '#d32f2f'; x.beginPath(); x.arc(cx, cy, 14, 0, 7); x.fill();
  if (deg) { x.strokeStyle = 'rgba(0,0,0,.6)'; x.lineWidth = 4; x.setLineDash([12, 8]); const a = deg * Math.PI / 180, L = h * 0.8; [-1, 1].forEach((s) => { x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + s * Math.sin(a) * L, cy + Math.cos(a) * L); x.stroke(); }); x.setLineDash([]); x.strokeStyle = '#e65100'; x.lineWidth = 5; [-1, 1].forEach((s) => { x.beginPath(); x.arc(cx, cy, 120, Math.PI / 2, Math.PI / 2 - s * a, s > 0); x.stroke(); }); x.fillStyle = '#e65100'; x.font = '800 44px Tajawal'; x.textAlign = 'center'; x.fillText(AR(deg) + '°', cx - 95, cy + 170); x.fillText(AR(deg) + '°', cx + 95, cy + 170); } }
async function place(d) { deg = d; sheet.userData.redraw(); const a = d * Math.PI / 180, L = 9; await carry(p1, [O.x - Math.sin(a) * L, 3, O.z + Math.cos(a) * L], [0, 0, 0], { h: 3, ms: 600 }); const t = V3(O.x + Math.sin(a) * L, 3, O.z + Math.cos(a) * L); await carry(p2, t, [0, 0, 0], { h: 3, ms: 600 });
  beams.forEach((b) => scene.remove(b)); const img = V3(p1.position.x, 3.5, 2 * O.z - p1.position.z); beams = [makeBeam(V3(p1.position.x, 3.5, p1.position.z), V3(O.x, 3.5, O.z), 0xffeb3b, 0.08), makeBeam(V3(O.x, 3.5, O.z), V3(t.x, 3.5, t.z), 0xffeb3b, 0.08), makeBeam(V3(O.x, 3.5, O.z), img, 0xffffff, 0.05)]; beams[2].material.opacity = 0.3; beams.forEach((b) => scene.add(b)); sfx('click'); }
startLab({
  short: 'زاوية الانعكاس', title: 'ما المسارُ الذي يسلكُه الضوءُ عندَ انعكاسِه؟', page: 167, grade: 'الخامس',
  materials: ['مرآةٌ مستوية', 'شريطٌ لاصق', 'قلما رصاصٍ بممحاة', 'منقلة', 'ورقةٌ عليها الشكل'], safety: 'أمسكُ المرآةَ من إطارِها بحذر.',
  hyp: { lead: 'أقيسُ زاويةَ السقوطِ وزاويةَ الانعكاسِ على مرآةٍ مستوية.', q: 'أتوقّعُ أنّ زاويةَ الانعكاس …', opts: [{ k: 'equal', t: 'تساوي زاويةَ السقوط' }, { k: 'bigger', t: 'أكبرُ من زاويةِ السقوط' }, { k: 'smaller', t: 'أصغرُ منها دائمًا' }], good: 'equal' },
  overview: [[0, 26, 18], [0, 0, 0]],
  build() { sheet = makeSheet(20, 14, paint); sheet.rotation.x = -Math.PI / 2; sheet.position.set(0, 0.05, 2.9); scene.add(sheet);
    mirror = makeMirror(12, 6); mirror.position.set(0, 3.3, -4.3); scene.add(mirror);
    p1 = makePencil(0xf2c230, 6); p1.rotation.set(0, 0, 0); p1.position.set(-16, 0.4, 12); scene.add(p1); p2 = makePencil(0x43a047, 6); p2.position.set(16, 0.4, 12); scene.add(p2); },
  steps: [
    { title: 'أجهّزُ الشكل', hint: 'الورقة', target: () => sheet, cam: [[0, 24, 18], [0, 0, 1]], text: 'ألصقُ قطعتَي الشريطِ على شكلِ حرفِ T وأضعُ علامةً عندَ التقائِهما، وأضعُ المرآةَ رأسيّةً على الحافّةِ العليا.', async run() { sfx('foil'); await wait(300); } },
    { title: 'أثبّتُ القلمين', hint: 'القلم الأصفر', target: () => p1, cam: [[0, 9, 22], [0, 3, -2]], text: 'أجرّب: أثبّتُ أحدَ القلمينِ أمامَ المرآة، وأحرّكُ رأسي لأرى صورتَه، ثم أثبّتُ القلمَ الثانيَ على استقامةِ الصورة.', async run() { await place(30); addNote('المحاولةُ الأولى', 'السقوط ٣٠° — الانعكاس ٣٠°'); } },
    { title: 'أقيسُ بالمنقلة', hint: 'الورقة', target: () => sheet, cam: [[0, 26, 12], [0, 0, 0]], text: 'أقيس: أضعُ المنقلةَ عندَ العلامة، وأقيسُ الزاويةَ بينَ الخطِّ العموديِّ والقلمِ الأوّل (المتغيّرُ المستقلّ)، ثم بينَه وبينَ القلمِ الثاني (المتغيّرُ التابع).',
      async run() { for (const d of [45, 60]) { await place(d); addNote('سقوط ' + AR(d) + '°', 'انعكاس ' + AR(d) + '°'); await wait(500); } },
      q: [{ p: 'ما العلاقةُ بينَ الزاويتين؟', o: ['زاويةُ السقوطِ تساوي زاويةَ الانعكاس', 'زاويةُ الانعكاسِ ضعفُ زاويةِ السقوط', 'لا علاقة'], a: 0, ex: 'هذا هو قانونُ الانعكاس: زاويةُ السقوطِ = زاويةَ الانعكاس، وتُقاسانِ من الخطِّ العموديّ.' }] }
  ],
  concl: '<p><b>أستنتج:</b> عندما ينعكسُ الضوءُ عن مرآةٍ مستويةٍ تكونُ <b>زاويةُ السقوطِ مساويةً لزاويةِ الانعكاس</b>، وتُقاسُ الزاويتانِ من الخطِّ العموديِّ على المرآة. والضوءُ يسيرُ في خطوطٍ مستقيمةٍ قبلَ الانعكاسِ وبعدَه.</p>',
  more: 'أجرّبُ زاويةَ سقوطٍ صفرًا (القلمُ على الخطِّ العموديّ). أينَ تظهرُ صورتُه؟'
});
