// ===== ماذا يحدثُ للماءِ في الأوعيةِ الزجاجيّةِ ذاتِ الأشكالِ المختلفة؟ — العلوم · الصف الثاني · ف٢ · ص ٦٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, Beaker, glassMaterial, waterMaterial, makeTub, tagAt } from '../../engine/ui.js';
let meas, tray, V = []; const blue = 0x1e88e5;
function vessel(r, h, x) { const g = new THREE.Group(); const gl = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [r, 0], [r, h], [r - 0.12, h], [r - 0.12, 0.25], [0, 0.25]].map((p) => new THREE.Vector2(...p)), 48), glassMaterial()); gl.renderOrder = 5; g.add(gl);
  const lq = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.15, r - 0.15, 1, 40), new THREE.MeshPhysicalMaterial({ color: blue, transmission: 0.35, roughness: 0.05, transparent: true, opacity: 0.82 })); lq.geometry.translate(0, 0.5, 0); lq.position.y = 0.25; lq.scale.y = 0.001; lq.renderOrder = 3; g.add(lq);
  const mark = new THREE.Mesh(new THREE.TorusGeometry(r + 0.05, 0.06, 6, 40), new THREE.MeshBasicMaterial({ color: 0xd32f2f })); mark.rotation.x = Math.PI / 2; mark.visible = false; g.add(mark);
  g.position.set(x, 0.3, 0); g.userData = { r, h, lq, mark, lvl: 120 / (Math.PI * (r - 0.15) ** 2) }; scene.add(g); return g; }
startLab({
  short: 'السائل وشكل الوعاء', title: 'ماذا يحدثُ للماءِ في الأوعيةِ الزجاجيّةِ ذاتِ الأشكالِ المختلفة؟', page: 69, grade: 'الثاني',
  materials: ['كأسُ قياس', 'أوعيةٌ زجاجيّةٌ مختلفة', 'وعاءٌ عميق'], safety: 'أتعاملُ مع الأوعيةِ الزجاجيّةِ بحذر.',
  hyp: { lead: 'أسكبُ الكمّيّةَ نفسَها من الماءِ في أوعيةٍ مختلفةِ الأشكال.', q: 'أتوقّعُ أنّ ارتفاعَ الماءِ في الأوعيةِ يكونُ …', opts: [{ k: 'diff', t: 'مختلفًا؛ لأنّ الماءَ يأخذُ شكلَ كلِّ وعاء' }, { k: 'same', t: 'متساويًا في كلِّ الأوعية' }], good: 'diff' },
  overview: [[0, 18, 34], [0, 4, 0]],
  build() { tray = makeTub(30, 2.5, 12, 0x90a4ae); tray.position.set(0, 0, 0); scene.add(tray); blob(tray, 14, 0.3, false);
    V = [vessel(1.6, 11, -9), vessel(2.8, 7, -2), vessel(4.2, 5, 7)];
    meas = new Beaker({ r: 2.6, h: 8, max: 250 }); meas.waterMat.color = new THREE.Color(blue); meas.setMl(240); meas.group.position.set(-20, 0, 8); scene.add(meas.group); blob(meas.group, 3, 0.4); },
  steps: [
    { title: 'أقيسُ وأسكب', hint: 'كأس القياس', target: () => meas.group, cam: [[-6, 16, 26], [-8, 4, 0]], text: 'أقيسُ كوبًا من الماءِ الملوّنِ بكأسِ القياس، ثم أسكبُه في الوعاءِ الأوّل، وأعيّنُ مستوى ارتفاعِه.',
      async run() { await pour(0); } },
    { title: 'أتوقّع', hint: 'الأوعية', target: () => V[2], cam: [[0, 16, 28], [0, 4, 0]], text: 'أتوقّع: ما ارتفاعُ الكمّيّةِ نفسِها لو سكبتُها في كلِّ وعاءٍ من الأوعيةِ الأخرى؟', async run() { await wait(200); },
      q: [{ p: 'في أيِّ وعاءٍ أتوقّعُ أن يكونَ الماءُ أقلَّ ارتفاعًا؟', o: ['الوعاءُ العريض', 'الوعاءُ النحيلُ الطويل', 'سيكونُ متساويًا'], a: 0, ex: 'في الوعاءِ العريضِ ينتشرُ الماءُ على مساحةٍ أكبر فيكونُ أقلَّ ارتفاعًا.' }] },
    { title: 'أسكبُ في بقيّةِ الأوعية', hint: 'كأس القياس', target: () => meas.group, cam: [[0, 16, 28], [0, 4, 0]], text: 'أسكبُ كأسًا واحدةً من الماءِ في الوعاءِ الثاني، وأضعُ علامةً عندَ مستوى ارتفاعِه. أكرّرُ مع بقيّةِ الأوعية.',
      async run() { await pour(1); await pour(2); } },
    { title: 'أستخلصُ النتائج', hint: 'الأوعية', target: () => V[1], cam: [[0, 10, 28], [0, 4, 0]], text: 'أستخلصُ النتائج: هل كانت توقّعاتي صحيحة؟ أوضّحُ ذلك.', async run() { await wait(300); },
      q: [{ p: 'هل كانَ ارتفاعُ الماءِ متساويًا في كلِّ الأوعية؟', o: ['لا؛ اختلفَ الارتفاعُ مع أنّ الكمّيّةَ نفسُها', 'نعم، متساوٍ', 'لم يبقَ ماء'], a: 0, ex: 'الماءُ أخذَ شكلَ كلِّ وعاء؛ فاختلفَ الارتفاع، والكمّيّةُ (الحجمُ) نفسُها.' }, { p: 'ماذا أستنتجُ عن السائل؟', o: ['يأخذُ شكلَ الوعاءِ ويبقى حجمُه ثابتًا', 'له شكلٌ ثابت', 'يتغيّرُ حجمُه في كلِّ وعاء'], a: 0, ex: 'السائلُ يأخذُ شكلَ الوعاءِ الذي يوضعُ فيه، ويبقى حجمُه ثابتًا.' }] }
  ],
  concl: '<p><b>أستنتج:</b> سكبتُ الكمّيّةَ نفسَها من الماءِ في أوعيةٍ مختلفة، فاختلفَ ارتفاعُها: عاليًا في الوعاءِ النحيل، ومنخفضًا في الوعاءِ العريض. السائلُ يأخذُ شكلَ الوعاءِ ويبقى حجمُه ثابتًا.</p>',
  more: 'أسكبُ الماءَ من الوعاءِ العريضِ إلى كأسِ القياسِ مرّةً أخرى. هل تغيّرتِ الكمّيّة؟'
});
async function pour(i) { const v = V[i]; await moveTo(meas.group, [-20, 0, 8], 1); if (meas.ml < 100) { sfx('pour', 0.6); await tween(500, (t) => meas.setMl(120 + 120 * t)); }
  await carry(meas.group, [v.position.x - v.userData.r - 3.2, v.userData.h + 4, 0], [0, 0, 0], { h: 2, ms: 700 }); await moveTo(meas.group, meas.group.position.clone(), 300, [0, 0, -1.7]); sfx('pour', 1.1);
  const m0 = meas.ml; await tween(1100, (t) => { meas.setMl(m0 - 120 * t); v.userData.lq.scale.y = Math.max(0.001, v.userData.lvl * t); }); await moveTo(meas.group, meas.group.position.clone(), 300, [0, 0, 0]);
  v.userData.mark.position.y = 0.25 + v.userData.lvl; v.userData.mark.visible = true; sfx('click'); tagAt('١٢٠ مل', [v.position.x, v.userData.h + 2.2, 0], { w: 3.6, h: 1.2, color: '#1565c0', font: 60 }); await carry(meas.group, [-20, 0, 8], [0, 0, 0], { h: 2, ms: 600 }); addNote(['الوعاءُ النحيل', 'الوعاءُ المتوسّط', 'الوعاءُ العريض'][i], ['ارتفعَ الماءُ كثيرًا', 'ارتفاعٌ متوسّط', 'ارتفاعٌ قليل'][i]); }
