// ===== ما سرعةُ الكرةِ الزجاجيّة؟ — العلوم · الصف الرابع · ف٢ · ص ١١٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBooks, makeMarble, makeStopwatch, makeBoard, drawTable, glassMaterial, AR } from '../../engine/ui.js';
let stack, tube, ball, stop, sw, board; const rows = [['عددُ الكتب', 'الزمن (ث)'], ['٣ كتب', '…'], ['كتابان', '…'], ['كتابٌ واحد', '…']]; const X0 = -12, X1 = 14;
function setTube(h) { if (tube) scene.remove(tube); const a = V3(X0, h + 0.8, 0), b = V3(X1 - 2, 0.9, 0); const d = b.clone().sub(a); tube = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, d.length(), 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xc8a06a, roughness: 0.8, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })); tube.position.copy(a).add(d.clone().multiplyScalar(0.5)); tube.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); tube.castShadow = true; scene.add(tube); tube.userData = { a, b }; }
async function roll(row, sec) { const { a, b } = tube.userData; ball.position.copy(a); ball.visible = true; sfx('beep'); await tween(sec * 700, (t) => { ball.position.lerpVectors(a, b, t); ball.rotation.z -= 0.4; sw.userData.show(sec * t); if (Math.random() < 0.3) sfx('sand', 0.1); }, (t) => t * t); await moveTo(ball, [X1 - 0.6, 0.9, 0], 200); sfx('clink'); sw.userData.show(sec); rows[row][1] = AR(sec.toFixed(1)).replace('.', '٫'); board.userData.redraw(); }
startLab({
  short: 'سرعة الكرة', title: 'ما سرعةُ الكرةِ الزجاجيّة؟', page: 113, grade: 'الرابع',
  materials: ['أربعةُ كتب', 'أنبوبٌ من الورقِ المقوّى', 'شريطٌ لاصق', 'ساعةُ إيقاف', 'كرةٌ زجاجيّة'], safety: 'ألتقطُ الكرةَ الزجاجيّةَ حتى لا تسقطَ على الأرض.',
  hyp: { lead: 'أدحرجُ الكرةَ في أنبوبٍ مائلٍ بارتفاعاتٍ مختلفة.', q: 'أتوقّعُ أنّ الكرةَ تكونُ أسرعَ عندما يكونُ المنحدرُ …', opts: [{ k: 'high', t: 'أعلى (٣ كتب)' }, { k: 'low', t: 'أقلَّ ارتفاعًا (كتابٌ واحد)' }, { k: 'same', t: 'لا فرق' }], good: 'high' },
  overview: [[0, 16, 34], [0, 3, 0]],
  build() { stack = makeBooks(3, 7, 9); stack.position.set(X0 - 2, 0, 0); scene.add(stack); blob(stack, 6, 0.4, false); stop = makeBooks(1, 3, 9); stop.position.set(X1 + 0.8, 0, 0); scene.add(stop);
    ball = makeMarble(0.7, 0x29b6f6); ball.visible = false; scene.add(ball); sw = makeStopwatch(); sw.position.set(2, 2, 10); scene.add(sw);
    board = makeBoard(10, 6, (x, w, h) => drawTable(x, w, h, 'زمنُ وصولِ الكرة', rows)); board.position.set(21, 3.3, -6); board.rotation.y = -0.5; scene.add(board); },
  steps: [
    { title: 'أعملُ نموذجًا', hint: 'الأنبوب', target: () => stack, cam: [[0, 14, 30], [0, 3, 0]], text: 'أعملُ نموذجًا: أضعُ ثلاثةَ كتبٍ بعضَها فوقَ بعض، وأثبّتُ أنبوبَ الورقِ المقوّى مائلًا بينَها وبينَ الكتابِ الرابع.', async run() { setTube(4.86); sfx('foil'); await wait(300); } },
    { title: 'أدحرجُ الكرة', hint: 'الكرة', target: () => tube, cam: [[0, 12, 26], [0, 3, 0]], text: 'أدحرجُ الكرةَ في الأنبوبِ وأشغّلُ ساعةَ الإيقاف، وأوقفُها عندما أسمعُ اصطدامَ الكرةِ بالكتابِ الرابع.', async run() { await roll(1, 1.2); addNote('٣ كتب', '١٫٢ ثانية'); } },
    { title: 'أستخدمُ المتغيّرات', hint: 'الكتب', target: () => stack, cam: [[0, 12, 26], [0, 3, 0]], text: 'أكرّرُ ذلك بكتابينِ ثم بكتابٍ واحد، وأسجّلُ النتائج.',
      async run() { for (const [n, row, sec] of [[2, 2, 1.6], [1, 3, 2.4]]) { ball.visible = false; const top = stack.children.filter((c) => c.geometry.type !== 'BoxGeometry'); const books = stack.children; const keep = n * 2; books.forEach((c, i) => { if (i >= keep) c.visible = false; }); setTube(n * 1.62); sfx('tap'); await wait(300); await roll(row, sec); addNote(n === 2 ? 'كتابان' : 'كتابٌ واحد', AR(sec.toFixed(1)).replace('.', '٫') + ' ثانية'); } },
      q: [{ p: 'في أيِّ المحاولاتِ كانتِ الكرةُ أسرع؟', o: ['المنحدرُ الأعلى (٣ كتب)؛ لأنّها قطعتِ المسافةَ في زمنٍ أقلّ', 'المنحدرُ الأقلُّ ارتفاعًا', 'كانتْ متساوية'], a: 0, ex: 'كلّما زادَ ارتفاعُ المنحدرِ قلَّ الزمنُ وزادتِ السرعة.' }] },
    { title: 'أستنتج', hint: 'الجدول', target: () => board, cam: [[8, 12, 20], [16, 3, -4]], text: 'هل تتّفقُ نتائجي مع توقّعي؟', async run() { await wait(300); },
      q: [{ p: 'ما العلاقةُ بينَ ارتفاعِ المنحدرِ وسرعةِ الكرة؟', o: ['كلّما زادَ الارتفاعُ زادتِ السرعة', 'كلّما زادَ الارتفاعُ قلّتِ السرعة', 'لا علاقة'], a: 0, ex: 'المسافةُ نفسُها والزمنُ أقلّ؛ إذن السرعةُ أكبر.' }] }
  ],
  concl: '<p><b>أستنتج:</b> قطعتِ الكرةُ المسافةَ نفسَها في زمنٍ أقلَّ عندما كانَ المنحدرُ أعلى؛ فكلّما زادَ ارتفاعُ المنحدرِ زادتْ سرعةُ الكرة. <b>السرعة = المسافة ÷ الزمن</b>.</p>',
  more: 'أكرّرُ التجربةَ بكرةٍ أكبر. هل تتغيّرُ السرعة؟'
});
