// ===== كيف تختلطُ الموادُّ الصلبةُ مع الماء؟ — العلوم · الصف الرابع · ف٢ · ص ٩٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, Beaker, makeSpoon, tagAt, lapse, R, AR } from '../../engine/ui.js';
let cups = [], spoon, specks = []; const D = [['رمل', 0xd2b48c, 'لم يذبْ وترسّبَ في القاع'], ['ملح', 0xffffff, 'ذابَ واختفى؛ تكوّنَ محلول'], ['سكّر', 0xfffbe6, 'ذابَ واختفى؛ تكوّنَ محلول'], ['جيلاتين', 0xef9a9a, 'امتزجَ بالماءِ وغيّرَ قوامَه (هلام)']];
function sprinkle(c, col) { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 }); for (let i = 0; i < 70; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), m); const a = R(0, 6.28), r = Math.sqrt(R(0, 1)) * 2.1; s.position.set(Math.cos(a) * r, R(0, 0.2), Math.sin(a) * r); g.add(s); } g.position.set(c.group.position.x, c.surfaceY(), 0); scene.add(g); return g; }
async function stir(c) { await carry(spoon, [c.group.position.x + 0.4, 8, 0], [0, 0, -1.25], { h: 3, ms: 500 }); sfx('pour', 0.7); const x0 = c.group.position.x; await tween(1100, (t) => { spoon.position.x = x0 + Math.cos(t * 20) * 1.2; spoon.position.z = Math.sin(t * 20) * 1.2; }); await carry(spoon, [20, 0.3, 10], [0, 0, 0], { h: 3, ms: 450 }); }
startLab({
  short: 'الذوبان في الماء', title: 'كيف تختلطُ الموادُّ الصلبةُ مع الماء؟', page: 93, grade: 'الرابع',
  materials: ['٤ أكوابٍ شفّافة', 'كوبُ قياس', 'ماء', 'رملٌ وملحٌ وسكّرٌ وجيلاتين', '٤ ملاعقَ بلاستيكيّة'], safety: 'لا أتذوّقُ الموادَّ في المختبر.',
  hyp: { lead: 'أخلطُ ملعقةً من كلِّ مادّةٍ في ١٠٠ مل من الماء.', q: 'أتوقّعُ أنّ …', opts: [{ k: 'some', t: 'بعضَ الموادِّ يذوبُ في الماءِ وبعضَها لا يذوب' }, { k: 'all', t: 'كلَّ الموادِّ تذوب' }, { k: 'none', t: 'لا تذوبُ أيُّ مادّة' }], good: 'some' },
  overview: [[0, 18, 32], [0, 4, 0]],
  build() { D.forEach(([n], i) => { const c = new Beaker({ r: 2.8, h: 7, max: 150 }); c.group.position.set(-12 + i * 8, 0, 0); scene.add(c.group); blob(c.group, 3.2, 0.4); cups.push(c); tagAt(n, [-12 + i * 8, 9, 0], { w: 3.2, h: 1.2, font: 70 }); });
    spoon = makeSpoon(0x42a5f5, false); spoon.position.set(20, 0.3, 10); scene.add(spoon); },
  steps: [
    { title: 'أكتبُ على الأكواب', hint: 'الأكواب', target: () => cups[0].group, cam: [[0, 16, 28], [0, 4, 0]], text: 'أكتبُ على كلِّ كوبٍ اسمَ المادّة: رمل، ملح، سكّر، جيلاتين.', async run() { sfx('click'); await wait(300); } },
    { title: 'أقيسُ الماء', hint: 'الأكواب', target: () => cups[1].group, cam: [[0, 16, 28], [0, 4, 0]], text: 'أقيس: أضعُ ١٠٠ مل من الماءِ في كلِّ كوب.', async run() { sfx('pour', 1.6); await tween(1400, (t) => cups.forEach((c) => c.setMl(100 * t))); } },
    { title: 'الرملُ والملح', hint: 'كوب الرمل', target: () => cups[0].group, cam: [[-8, 12, 22], [-8, 4, 0]], text: 'أضيفُ ملعقةَ رملٍ إلى الكوبِ الأوّلِ وملعقةَ ملحٍ إلى الثاني، وأحرّكُهما جيّدًا. ماذا حدث؟',
      async run() { for (const i of [0, 1]) { const g = sprinkle(cups[i], D[i][1]); specks[i] = g; sfx('sand', 0.6); await stir(cups[i]);
          if (i === 0) { cups[0].waterMat.color = new THREE.Color(0xd9c7a0); await tween(1500, (t) => { g.position.y = cups[0].surfaceY() - (cups[0].surfaceY() - 0.6) * t; g.scale.y = 1 - 0.6 * t; cups[0].waterMat.color.lerp(new THREE.Color(0xffffff), t * 0.1); }); }
          else await tween(1500, (t) => g.scale.setScalar(Math.max(0.01, 1 - t))); addNote(D[i][0], D[i][2]); } },
      q: [{ p: 'ماذا حدثَ للرملِ والملح؟', o: ['ذابَ الملحُ واختفى، ولم يذبِ الرملُ وترسّب', 'ذابَ الاثنان', 'لم يذبْ أيٌّ منهما'], a: 0, ex: 'الملحُ يذوبُ في الماءِ فيكوّنُ محلولًا، أمّا الرملُ فلا يذوب.' }] },
    { title: 'السكّرُ والجيلاتين', hint: 'كوب السكّر', target: () => cups[2].group, cam: [[8, 12, 22], [8, 4, 0]], text: 'أكرّرُ الخطواتِ مع السكّرِ والجيلاتين، وأتركُ الكوبينِ مدّةَ ١٠ دقائق.',
      async run() { for (const i of [2, 3]) { const g = sprinkle(cups[i], D[i][1]); specks[i] = g; sfx('sand', 0.6); await stir(cups[i]); } await lapse(5000, (t) => 'الدقيقة ' + AR(Math.round(t * 10)), (t) => { specks[2].scale.setScalar(Math.max(0.01, 1 - t)); specks[3].scale.setScalar(1 - 0.6 * t); cups[3].waterMat.color = new THREE.Color().setRGB(1, 1 - 0.3 * t, 1 - 0.3 * t); });
        specks[2].visible = false; addNote(D[2][0], D[2][2]); addNote(D[3][0], D[3][2]); },
      q: [{ p: 'ماذا حدثَ للجيلاتينِ بعدَ ١٠ دقائق؟', o: ['امتزجَ بالماءِ وأصبحَ قوامُه هلاميًّا', 'ترسّبَ مثلَ الرمل', 'طفا على السطح'], a: 0, ex: 'الجيلاتينُ يمتزجُ بالماءِ ويغيّرُ قوامَه.' }] },
    { title: 'أتواصل', hint: 'الأكواب', target: () => cups[1].group, cam: [[0, 16, 28], [0, 4, 0]], text: 'أتواصل: أصفُ أوجهَ التشابهِ والاختلافِ عندَ خلطِ كلِّ مادّةٍ مع الماء.', async run() { await wait(300); },
      q: [{ p: 'أيُّ الموادِّ تكوّنُ محلولًا مع الماء؟', o: ['الملحُ والسكّر', 'الرملُ فقط', 'كلُّ الموادّ'], a: 0, ex: 'الملحُ والسكّرُ يذوبانِ في الماءِ فيكوّنانِ محلولًا.' }] }
  ],
  concl: '<p><b>أستنتج:</b> الملحُ والسكّرُ ذابا في الماءِ واختفيا فتكوّنَ <b>محلول</b>، والرملُ لم يذبْ وترسّبَ في القاع، والجيلاتينُ امتزجَ بالماءِ وغيّرَ قوامَه. فبعضُ الموادِّ الصلبةِ يذوبُ في الماءِ وبعضُها لا يذوب.</p>',
  more: 'أجرّبُ الذوبانَ في ماءٍ دافئٍ وماءٍ بارد. أيُّهما يذيبُ السكّرَ أسرع؟'
});
