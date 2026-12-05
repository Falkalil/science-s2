// ===== كيف تدفئُنا الملابس؟ — العلوم · الصف الأول · ف٢ · ص ١٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, Beaker, makeThermo, lapse, canvasTex, noise, AR, tagAt } from '../../engine/ui.js';
let A, B, cloth, tA, tB, kettle;
const wrapTex = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#b23a48'; c.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 16) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(i, 0, 6, h); c.fillRect(0, i, w, 6); } noise(c, w, h, 3000, '#5a1520', 0.1, 0.3, 1, 2); });
startLab({
  short: 'الملابس تدفئنا', title: 'كيف تدفئُنا الملابس؟', page: 19, grade: 'الأول',
  materials: ['وعاءان زجاجيّان', 'ماء', 'قطعةُ قماشٍ سميكة', 'مقياسا حرارة'], safety: 'أستخدمُ ماءً دافئًا لا ساخنًا.',
  hyp: { lead: 'ألفُّ أحدَ الوعاءينِ بقطعةِ قماشٍ سميكة.', q: 'أتوقّعُ أنّ الوعاءَ الذي يبقى دافئًا أكثرَ هو …', opts: [{ k: 'wrap', t: 'الوعاءُ الملفوفُ بالقماش' }, { k: 'open', t: 'الوعاءُ غيرُ الملفوف' }, { k: 'same', t: 'لا فرقَ بينهما' }], good: 'wrap' },
  overview: [[0, 20, 36], [0, 5, 0]],
  build() {
    A = new Beaker({ r: 3.2, h: 8.5 }); A.group.position.set(-6, 0, 0); scene.add(A.group); blob(A.group, 4, 0.4);
    B = new Beaker({ r: 3.2, h: 8.5 }); B.group.position.set(6, 0, 0); scene.add(B.group); blob(B.group, 4, 0.4);
    kettle = new Beaker({ r: 3.6, h: 10, max: 500 }); kettle.setMl(480); kettle.group.position.set(20, 0, 6); scene.add(kettle.group); blob(kettle.group, 4, 0.4);
    cloth = new THREE.Mesh(new THREE.CylinderGeometry(3.75, 3.75, 7.4, 40, 1, true), new THREE.MeshStandardMaterial({ map: wrapTex, roughness: 0.95, side: THREE.DoubleSide })); cloth.position.set(-20, 0.3, 6); cloth.scale.set(1, 0.08, 1); cloth.castShadow = true; scene.add(cloth);
    tA = makeThermo(11); tA.position.set(-6.6, 1.2, 0); tA.rotation.z = 0.12; tA.visible = false; scene.add(tA);
    tB = makeThermo(11); tB.position.set(5.4, 1.2, 0); tB.rotation.z = 0.12; tB.visible = false; scene.add(tB);
    tagAt('ملفوف', [-6, 13.5, 0], { w: 5, h: 1.5 }); tagAt('غيرُ ملفوف', [6, 13.5, 0], { w: 6, h: 1.5, color: '#455a64' });
  },
  steps: [
    { title: 'أملأُ وألفّ', hint: 'إبريق الماء الدافئ', target: () => kettle.group, cam: [[0, 22, 34], [0, 5, 0]], text: 'أملأُ الوعاءينِ بماءٍ دافئ، وألفُّ أحدَهما بقطعةِ قماشٍ سميكة.',
      async run() { for (const [b, x] of [[A, -6], [B, 6]]) { await carry(kettle.group, [x + 5, 10, 0], [0, 0, 0], { h: 2, ms: 700 }); await moveTo(kettle.group, [x + 5, 10, 0], 300, [0, 0, 1]); sfx('pour', 1); await tween(1000, (t) => { b.setMl(180 * t); kettle.setMl(480 - 180 * t - (x > 0 ? 180 : 0)); }); await moveTo(kettle.group, [x + 5, 10, 0], 300, [0, 0, 0]); }
        await carry(kettle.group, [20, 0, 6], [0, 0, 0], { h: 2, ms: 600 }); await carry(cloth, [-6, 0.6, 0], [0, 0, 0], { h: 10, ms: 900 }); sfx('foil'); await tween(700, (t) => cloth.scale.y = 0.08 + 0.92 * t); cloth.position.y = 0.6 + 3.7; } },
    { title: 'أتوقّع', hint: 'الوعاء الملفوف', target: () => cloth, cam: [[0, 18, 30], [0, 5, 0]], text: 'أتوقّع: أيُّ الوعاءينِ سيبقى دافئًا؟ لماذا؟', async run() { await wait(200); },
      q: [{ p: 'لماذا يبقى الوعاءُ الملفوفُ دافئًا مدّةً أطول؟', o: ['لأنّ القماشَ السميكَ يحفظُ الدفء', 'لأنّ القماشَ يصنعُ الحرارة', 'لأنّ ماءَه أقلّ'], a: 0, ex: 'القماشُ السميكُ يمنعُ الدفءَ من الخروجِ بسرعة.' }] },
    { title: 'أقيسُ الآن', hint: 'مقياسا الحرارة', target: () => B.group, cam: [[0, 16, 24], [0, 7, 0]], text: 'أقيسُ درجةَ حرارةِ الماءِ في كلِّ وعاء، وأسجّلُها.',
      async run() { tA.visible = tB.visible = true; await tween(1200, (t) => { tA.userData.set(20 + 20 * t); tB.userData.set(20 + 20 * t); }); addNote('في البداية', 'الوعاءُ الملفوف ٤٠° — غيرُ الملفوف ٤٠°'); },
      q: [{ p: 'كم كانت درجةُ الحرارةِ في الوعاءينِ في البداية؟', o: ['٤٠° في كلٍّ منهما', 'الملفوفُ أبرد', 'غيرُ الملفوفِ أدفأ'], a: 0, ex: 'بدأ الوعاءانِ بالدرجةِ نفسِها؛ فالمقارنةُ عادلة.' }] },
    { title: 'أقيسُ بعدَ ١٠ دقائق', hint: 'الوعاءين', target: () => A.group, cam: [[0, 16, 24], [0, 7, 0]], text: 'أقيسُها مرّةً ثانيةً بعدَ ١٠ دقائق.',
      async run() { await lapse(6000, (t) => 'الدقيقة ' + AR(Math.round(t * 10)), (t) => { tA.userData.set(40 - 4 * t); tB.userData.set(40 - 13 * t); }); addNote('بعدَ ١٠ دقائق', 'الوعاءُ الملفوف ٣٦° — غيرُ الملفوف ٢٧°'); },
      q: [{ p: 'أيُّ الوعاءينِ بقيَ ماؤه أدفأ؟', o: ['الوعاءُ الملفوفُ بالقماش (٣٦°)', 'الوعاءُ غيرُ الملفوف (٢٧°)', 'تساويا'], a: 0, ex: 'الوعاءُ الملفوفُ بقيَ أدفأ لأنّ القماشَ حفظَ دفءَ الماء.' }] },
    { title: 'أستنتج', hint: 'القماش', target: () => cloth, cam: [[0, 18, 30], [0, 5, 0]], text: 'أستنتج: كيف يشبهُ لفُّ القماشِ حولَ الوعاءِ ارتداءَ المعطفِ في الطقسِ البارد؟', async run() { await wait(200); },
      q: [{ p: 'كيف يشبهُ ذلك ارتداءَ المعطف؟', o: ['المعطفُ يحفظُ دفءَ أجسامِنا كما حفظَ القماشُ دفءَ الماء', 'المعطفُ يبرّدُ الجسم', 'لا يشبهُه'], a: 0, ex: 'الملابسُ السميكةُ تحفظُ دفءَ أجسامِنا في الطقسِ البارد.' }] }
  ],
  concl: '<p><b>أستنتج:</b> بقيَ ماءُ الوعاءِ الملفوفِ بالقماشِ أدفأ؛ لأنّ القماشَ السميكَ حفظَ دفأَه. وكذلك تحفظُ الملابسُ السميكةُ دفءَ أجسامِنا في الطقسِ البارد.</p>',
  more: 'أجرّبُ قماشًا رقيقًا وقماشًا سميكًا، وأقارنُ بينهما.'
});
