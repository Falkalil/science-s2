// ===== كيف تحافظُ الثدييّاتُ على دفءِ أجسامِها في الأماكنِ الباردة؟ — العلوم · الصف الرابع · ف٢ · ص ١٣٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeTub, makeIce, makeStopwatch, makeBoard, drawTable, R, AR } from '../../engine/ui.js';
let tub, hand, fat, sw, board, ices = [], tubFat; const rows = [['المحاولة', 'قفّازٌ عاديّ (ث)', 'قفّازٌ بالدهن (ث)'], ['١', '…', '…'], ['٢', '…', '…'], ['٣', '…', '…'], ['المتوسّط', '…', '…']];
function mkHand() { const g = new THREE.Group(); const m = new THREE.MeshPhysicalMaterial({ color: 0x5c9ded, roughness: 0.35, clearcoat: 0.6 }); const palm = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.6, 1.2), m); g.add(palm); for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 2.2, 4, 10), m); f.position.set(-1.2 + i * 0.8, -3, 0); g.add(f); } const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 1.6, 4, 10), m); th.position.set(1.9, -1.2, 0); th.rotation.z = 0.6; g.add(th); const cuff = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 3, 20), m); cuff.position.y = 3; g.add(cuff); g.userData.m = m; return g; }
async function dunk(sec, col, row) { await moveTo(hand, [0, 5, 0], 800); sfx('drip'); await tween(1200 + sec * 30, (t) => { sw.userData.show(sec * t); hand.position.x = Math.sin(t * 40) * 0.08 * t; }, (t) => t); sfx('beep'); await moveTo(hand, [0, 14, 0], 600); rows[row][col] = AR(sec); board.userData.redraw(); }
startLab({
  short: 'الدهن العازل', title: 'كيف تحافظُ الثدييّاتُ على دفءِ أجسامِها في الأماكنِ الباردة؟', page: 139, grade: 'الرابع',
  materials: ['قفّازٌ مطّاطيّ', 'وعاءُ ماءٍ مثلج', 'سمنٌ نباتيّ', 'ساعةُ إيقاف'], safety: 'أحذر: أسحبُ يدي فورًا إذا شعرتُ ببرودةٍ شديدة.',
  hyp: { lead: 'أقارنُ زمنَ تحمّلِ الماءِ المثلجِ بقفّازٍ عاديٍّ وقفّازٍ مدهونٍ بالسمن.', q: 'أتوقّعُ أنّني أتحمّلُ مدّةً أطولَ بـ…', opts: [{ k: 'fat', t: 'القفّازِ المدهونِ بطبقةٍ سميكةٍ من السمن' }, { k: 'plain', t: 'القفّازِ العاديّ' }, { k: 'same', t: 'لا فرق' }], good: 'fat' },
  overview: [[0, 18, 32], [0, 6, 0]],
  build() { tub = makeTub(14, 6, 10, 0x90caf9); scene.add(tub); tub.userData.fill(4.5); blob(tub, 9, 0.3, false); for (let i = 0; i < 9; i++) { const ic = makeIce(1.4); ic.position.set(R(-5, 5), 4.6, R(-3.5, 3.5)); ic.rotation.y = R(0, 3); scene.add(ic); ices.push(ic); }
    hand = mkHand(); hand.position.set(0, 14, 0); scene.add(hand);
    tubFat = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 2.2, 30), new THREE.MeshStandardMaterial({ color: 0xfff3c4, roughness: 0.5 })); tubFat.position.set(-14, 1.1, 8); scene.add(tubFat); blob(tubFat, 2.4, 0.4);
    sw = makeStopwatch(); sw.position.set(12, 2, 8); scene.add(sw); board = makeBoard(13, 8, (x, w, h) => drawTable(x, w, h, 'زمنُ تحمّلِ الماءِ المثلج', rows)); board.position.set(20, 4.3, -6); board.rotation.y = -0.5; scene.add(board); },
  steps: [
    { title: 'القفّازُ العاديّ', hint: 'القفّاز', target: () => hand, cam: [[0, 14, 26], [0, 6, 0]], tip: 'أسحبُ يدي فورًا إذا شعرتُ ببرودةٍ شديدة.', text: 'ألبسُ القفّازَ المطّاطيَّ وأضعُ يدي في الماءِ المثلج، ويقيسُ زميلي الزمنَ الذي أحتملُه.',
      async run() { await dunk(14, 1, 1); addNote('قفّازٌ عاديّ', '١٤ ثانية'); } },
    { title: 'أعملُ نموذجًا: طبقةُ الدهن', hint: 'السمن النباتي', target: () => tubFat, cam: [[-6, 14, 24], [-6, 6, 4]], text: 'أعملُ نموذجًا: أدهنُ القفّازَ بطبقةٍ سميكةٍ من السمنِ النباتيِّ تغطّي اليدَ وما بينَ الأصابع، ثم أضعُ يدي في الماءِ المثلجِ وأقيسُ الزمن.',
      async run() { await moveTo(hand, [-14, 6, 8], 800); sfx('foil'); await tween(1000, (t) => { hand.userData.m.color.lerpColors(new THREE.Color(0x5c9ded), new THREE.Color(0xfff0b8), t); hand.scale.setScalar(1 + 0.12 * t); }); await moveTo(hand, [0, 14, 0], 700); await dunk(48, 2, 1); addNote('قفّازٌ مدهونٌ بالسمن', '٤٨ ثانية'); },
      q: [{ p: 'في أيِّ الحالتينِ أبقيتُ يدي مدّةً أطول؟', o: ['القفّازُ المدهونُ بالسمن', 'القفّازُ العاديّ', 'تساوتا'], a: 0, ex: 'طبقةُ الدهنِ قلّلتِ انتقالَ الحرارةِ من يدي إلى الماءِ البارد.' }] },
    { title: 'أستخدمُ الأرقام', hint: 'الجدول', target: () => board, cam: [[8, 12, 22], [16, 4, -4]], text: 'أستخدمُ الأرقام: أعيدُ النشاطَ عدّةَ مرّاتٍ وأحسبُ متوسّطَ الزمن.',
      async run() { const A = [[14, 48], [16, 52], [12, 47]]; for (let r = 1; r < 3; r++) { rows[r + 1][1] = AR(A[r][0]); rows[r + 1][2] = AR(A[r][1]); board.userData.redraw(); sfx('click'); await wait(400); } rows[4][1] = AR(14); rows[4][2] = AR(49); board.userData.redraw(); sfx('beep'); addNote('المتوسّط', 'عاديّ ١٤ ث — بالدهن ٤٩ ث'); },
      q: [{ p: 'ما متوسّطُ زمنِ التحمّلِ بالقفّازِ المدهون؟', o: ['٤٩ ثانية = (٤٨ + ٥٢ + ٤٧) ÷ ٣', '١٤ ثانية', '١٤٧ ثانية'], a: 0, ex: 'المتوسّط = مجموعُ القيمِ ÷ عددِها.' }] },
    { title: 'أستنتج', hint: 'القفّاز', target: () => hand, cam: [[0, 16, 28], [0, 6, 0]], text: 'أستنتج: ما أهمّيّةُ وجودِ طبقةِ دهنٍ إضافيّةٍ في أجسامِ الثدييّاتِ التي تعيشُ في الأماكنِ الباردة؟', async run() { await wait(300); },
      q: [{ p: 'ما أهمّيّةُ طبقةِ الدهنِ للثدييّاتِ في الأماكنِ الباردة؟', o: ['مادّةٌ عازلةٌ تحفظُ دفءَ الجسمِ وتمنعُ تسرّبَ حرارتِه', 'تجعلُ الجسمَ أخفّ', 'تساعدُها على الرؤية'], a: 0, ex: 'الدهنُ (مثلُ دهنِ الحوتِ والفقمة) عازلٌ يحفظُ حرارةَ الجسم.' }] }
  ],
  concl: '<p><b>أستنتج:</b> تحمّلتُ الماءَ المثلجَ مدّةً أطولَ بالقفّازِ المدهونِ بالسمن؛ لأنّ الدهنَ مادّةٌ <b>عازلة</b> تقلّلُ انتقالَ الحرارةِ من اليدِ إلى الماء. وكذلك تحافظُ طبقةُ الدهنِ تحتَ جلدِ الثدييّاتِ (كالحوتِ والفقمةِ والدبِّ القطبيّ) على دفءِ أجسامِها.</p>',
  more: 'أبحثُ عن تكيّفاتٍ أخرى تساعدُ الحيواناتِ على العيشِ في البرد، مثلَ الفروِ الكثيف.'
});
