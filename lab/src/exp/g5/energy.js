// ===== ما الذي يحدثُ للطاقة؟ — العلوم · الصف الخامس · ف٢ · ص ١٢٧ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeMarble, makeStopwatch, makeBoard, drawTable, makeRuler, tagAt, AR, lab } from '../../engine/ui.js';
let track, ball, sw, board, tape; const R0 = 12, CY = 14; const rows = [['ارتفاعُ الإفلات (سم)', 'أقصى ارتفاعٍ في الطرفِ الآخر (سم)', 'زمنُ التوقّف (ث)'], ['٣٠', '…', '…'], ['٢٠', '…', '…'], ['١٠', '…', '…']];
const at = (th) => V3(Math.sin(th) * R0, CY - Math.cos(th) * R0 + 0.8, 0); // th = 0 في القاع
async function run(row, th0, cmA, cmB, sec) { ball.position.copy(at(-th0)); ball.visible = true; tape.position.copy(at(-th0)).add(V3(0, 0, 1.2)); tape.visible = true; await wait(400); sfx('beep');
  let th = -th0, w = 0, amp = th0; const peaks = []; let lastSign = 0, t = 0; await tween(5200, (k) => { t = k * sec; const a = th0 * Math.exp(-t * 0.35); const ph = Math.cos(t * 2.4); th = -a * ph; ball.position.copy(at(th)); ball.rotation.z += 0.2 * Math.sign(Math.sin(t * 2.4)); sw.userData.show(t); }, (k) => k);
  sfx('beep'); rows[row][1] = AR(cmB); rows[row][2] = AR(sec); board.userData.redraw(); addNote('الإفلاتُ من ' + AR(cmA) + ' سم', 'وصلتْ إلى ' + AR(cmB) + ' سم في الطرفِ الآخر، وتوقّفتْ بعدَ ' + AR(sec) + ' ث'); }
startLab({
  short: 'تحوّل الطاقة', title: 'ما الذي يحدثُ للطاقة؟', page: 127, grade: 'الخامس',
  materials: ['قطعةٌ من إطارِ درّاجةٍ قديمٍ أو أنبوبِ ريّ', 'كرةٌ زجاجيّةٌ صغيرة', 'شريطٌ لاصق', 'مسطرة', 'ساعةُ إيقاف'], safety: 'ألتقطُ الكرةَ الزجاجيّةَ بعدَ توقّفِها حتى لا تسقط.',
  hyp: { lead: 'أفلتُ كرةً من طرفِ مسارٍ منحنٍ وأقيسُ أقصى ارتفاعٍ تصلُ إليه في الطرفِ الآخر.', q: 'أتوقّعُ أنّ الكرةَ في الطرفِ الآخرِ تصلُ إلى ارتفاعٍ …', opts: [{ k: 'less', t: 'أقلَّ قليلًا من ارتفاعِ الإفلات' }, { k: 'same', t: 'مساوٍ تمامًا لارتفاعِ الإفلات' }, { k: 'more', t: 'أعلى من ارتفاعِ الإفلات' }], good: 'less' },
  overview: [[0, 14, 32], [0, 7, 0]],
  build() { track = new THREE.Mesh(new THREE.TorusGeometry(R0, 0.6, 12, 80, Math.PI * 0.62), new THREE.MeshStandardMaterial({ color: 0x212121, roughness: 0.8 })); track.rotation.z = -Math.PI / 2 - Math.PI * 0.31; track.position.set(0, CY, 0); track.castShadow = true; scene.add(track); blob(track, 10, 0.3, false);
    ball = makeMarble(0.7, 0xff7043); ball.visible = false; scene.add(ball); tape = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.4, 0.1), new THREE.MeshStandardMaterial({ color: 0xffeb3b })); tape.visible = false; scene.add(tape);
    const r = makeRuler(14); r.rotation.z = Math.PI / 2; r.position.set(13.5, 7, 1.5); scene.add(r); sw = makeStopwatch(); sw.position.set(-4, 2, 9); scene.add(sw);
    board = makeBoard(16, 7.5, (x, w, h) => drawTable(x, w, h, 'الارتفاعُ والزمن', rows, { font: 0.04 })); board.position.set(-22, 4, -6); board.rotation.y = 0.45; scene.add(board); },
  steps: [
    { title: 'أجهّزُ المسار', hint: 'المسار', target: () => track, cam: [[0, 12, 30], [0, 6, 0]], text: 'نعملُ في مجموعة: يمسكُ زميلي بالإطار، وأحدّدُ بالشريطِ اللاصقِ نقطةَ الإفلاتِ وأقيسُ ارتفاعَها، ويقيسُ زميلٌ ثالثٌ الزمن.', async run() { sfx('foil'); await wait(300); } },
    { title: 'أُفلتُ وأقيس', hint: 'الكرة', target: () => track, cam: [[0, 12, 28], [0, 6, 0]], text: 'أقيس: أُفلتُ الكرةَ وأحدّدُ أقصى ارتفاعٍ تصلُ إليه في الطرفِ الآخر، وأقيسُ الزمنَ حتى تتوقّف.', async run() { await run(1, 1.0, 30, 27, 14); },
      q: [{ p: 'هل وصلتِ الكرةُ إلى الارتفاعِ نفسِه في الطرفِ الآخر؟', o: ['وصلتْ إلى ارتفاعٍ أقلَّ قليلًا؛ لأنّ جزءًا من الطاقةِ تحوّلَ إلى حرارةٍ بالاحتكاك', 'وصلتْ إلى ارتفاعٍ أعلى', 'وصلتْ إلى الارتفاعِ نفسِه تمامًا'], a: 0, ex: 'الطاقةُ لا تُفنى، لكنّ جزءًا منها يتحوّلُ إلى حرارةٍ وصوت.' }] },
    { title: 'أستخدمُ المتغيّرات', hint: 'الكرة', target: () => track, cam: [[0, 12, 28], [0, 6, 0]], text: 'أكرّرُ ذلك من ارتفاعاتٍ مختلفة.', async run() { await run(2, 0.8, 20, 18, 11); await run(3, 0.55, 10, 9, 8); } },
    { title: 'أفسّرُ البيانات', hint: 'الجدول', target: () => board, cam: [[-12, 12, 22], [-18, 4, -4]], text: 'أفسّرُ البيانات: لماذا توقّفتِ الكرةُ في النهاية؟', async run() { await wait(300); },
      q: [{ p: 'لماذا توقّفتِ الكرةُ في النهاية؟', o: ['لأنّ الاحتكاكَ ومقاومةَ الهواءِ حوّلا جزءًا من طاقتِها إلى حرارةٍ في كلِّ مرّة', 'لأنّ طاقتَها فُنيتْ فجأة', 'لأنّ الجاذبيّةَ توقّفت'], a: 0, ex: 'تتحوّلُ طاقةُ الوضعِ إلى طاقةِ حركةٍ وبالعكس، ويُفقدُ جزءٌ منها حرارةً حتى تتوقّف.' }, { p: 'ما علاقةُ ارتفاعِ الإفلاتِ بزمنِ التوقّف؟', o: ['كلّما زادَ ارتفاعُ الإفلاتِ زادتِ الطاقةُ وزادَ زمنُ الحركة', 'لا علاقة', 'كلّما زادَ الارتفاعُ قلَّ الزمن'], a: 0, ex: 'الارتفاعُ الأكبرُ يعطي طاقةَ وضعٍ أكبر.' }] }
  ],
  concl: '<p><b>أستنتج:</b> عندَ الإفلاتِ تتحوّلُ <b>طاقةُ الوضع</b> إلى <b>طاقةِ حركة</b> في أسفلِ المسار، ثم تعودُ طاقةَ وضعٍ في الطرفِ الآخر. لا تصلُ الكرةُ إلى الارتفاعِ نفسِه لأنّ الاحتكاكَ ومقاومةَ الهواءِ يحوّلانِ جزءًا من الطاقةِ إلى حرارة، حتى تتوقّفَ الكرة. الطاقةُ لا تُفنى بل تتحوّل.</p>',
  more: 'أكرّرُ التجربةَ بكرةٍ أثقل. هل يتغيّرُ زمنُ التوقّف؟'
});
