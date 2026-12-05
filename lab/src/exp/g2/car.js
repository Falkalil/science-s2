// ===== كيف أجعلُ الأشياءَ تتحرّك؟ — العلوم · الصف الثاني · ف٢ · ص ١٠٧ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeCar, makeRuler, makeTape, tagAt, easeOut, AR } from '../../engine/ui.js';
let car, hand, tape, tape2, scale; const X0 = -24;
function marker(x, col) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.06, 4.5), new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 })); m.position.set(x, 0.04, 0); scene.add(m); return m; }
async function push(dist, ms) { await moveTo(hand, [car.position.x - 4.5, 2, 0], 500); sfx('tap'); const x0 = car.position.x; await Promise.all([moveTo(hand, [x0 - 2.5, 2, 0], 200), tween(ms, (t) => { const nx = x0 + dist * t; car.userData.roll(nx - car.position.x); car.position.x = nx; }, easeOut)]); await moveTo(hand, [X0 - 6, 10, 6], 400); }
startLab({
  short: 'القوّة والحركة', title: 'كيف أجعلُ الأشياءَ تتحرّك؟', page: 107, grade: 'الثاني',
  materials: ['سيّارةُ لعبة', 'شريطٌ لاصق', 'مسطرةٌ متريّة'], safety: 'أدفعُ السيّارةَ في مكانٍ خالٍ من زملائي.',
  hyp: { lead: 'أدفعُ السيّارةَ برفقٍ ثم بقوّةٍ أكبر.', q: 'أتوقّعُ أنّ السيّارةَ تقطعُ مسافةً أكبرَ عندما …', opts: [{ k: 'strong', t: 'أدفعُها بقوّةٍ أكبر' }, { k: 'weak', t: 'أدفعُها برفق' }, { k: 'same', t: 'لا فرق' }], good: 'strong' },
  overview: [[0, 26, 40], [0, 0, 2]],
  build() { car = makeCar(0xe53935); car.position.set(X0 + 3, 0, 0); scene.add(car); blob(car, 3.5, 0.45);
    tape = marker(X0, 0x1565c0); tape.visible = false; scale = makeRuler(56); scale.position.set(X0 + 28, 0.06, 4); scale.visible = false; scene.add(scale);
    hand = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 16), new THREE.MeshPhysicalMaterial({ color: 0xe0ac8a, roughness: 0.6, sheen: 0.6 })); hand.scale.set(0.8, 0.8, 1.3); hand.position.set(X0 - 6, 10, 6); scene.add(hand); },
  steps: [
    { title: 'أدفعُ برفق', hint: 'السيّارة', target: () => car, cam: [[-6, 18, 30], [-8, 0, 0]], text: 'أضعُ السيّارةَ على سطحٍ مستوٍ بعدَ تعيينِ نقطةِ البداية، وأدفعُها برفق.',
      async run() { tape.visible = true; sfx('foil'); tagAt('البداية', [X0, 3, -3], { w: 3.6, h: 1.2, color: '#1565c0', font: 60 }); await wait(300); await push(14, 1600); tape2 = marker(car.position.x + 3, 0x2e7d32); } },
    { title: 'أقيس', hint: 'المسطرة', target: () => car, cam: [[-6, 22, 26], [-8, 0, 2]], text: 'أقيس: ما المسافةُ التي قطعتْها السيّارة؟',
      async run() { scale.visible = true; sfx('click'); tagAt('٥٠ سم', [car.position.x + 3, 3, -3], { w: 3.6, h: 1.2, color: '#2e7d32', font: 60 }); await wait(500); addNote('دفعةٌ رفيقة', 'قطعتِ السيّارةُ ٥٠ سم'); } },
    { title: 'أدفعُ بقوّةٍ أكبر', hint: 'السيّارة', target: () => car, cam: [[4, 26, 40], [4, 0, 2]], text: 'أعيدُ السيّارةَ إلى مكانِها الأوّل، ثم أدفعُها بقوّةٍ أكبرَ هذه المرّة. ألاحظُ ما يحدث.',
      async run() { await carry(car, [X0 + 3, 0, 0], null, { h: 3, ms: 800 }); await push(44, 2200); marker(car.position.x + 3, 0xc62828); tagAt('١٥٠ سم', [car.position.x + 3, 3, -3], { w: 3.8, h: 1.2, color: '#c62828', font: 60 }); addNote('دفعةٌ قويّة', 'قطعتِ السيّارةُ ١٥٠ سم'); },
      q: [{ p: 'متى قطعتِ السيّارةُ مسافةً أكبر؟', o: ['عندما دفعتُها بقوّةٍ أكبر', 'عندما دفعتُها برفق', 'المسافةُ نفسُها'], a: 0, ex: 'الدفعةُ القويّةُ جعلتِ السيّارةَ تقطعُ مسافةً أكبر.' }, { p: 'ماذا أستنتج؟', o: ['كلّما زادتِ القوّةُ تحرّكَ الجسمُ مسافةً أكبر', 'القوّةُ لا تؤثّرُ في الحركة', 'القوّةُ الصغيرةُ تحرّكُ الجسمَ أبعد'], a: 0, ex: 'كلّما زادتِ القوّةُ المؤثّرةُ في الجسمِ تحرّكَ مسافةً أكبر.' }] }
  ],
  concl: '<p><b>أستنتج:</b> الدفعُ قوّةٌ تجعلُ الأشياءَ تتحرّك. كلّما زادتِ القوّةُ المؤثّرةُ في السيّارةِ تحرّكتْ مسافةً أكبر.</p>',
  more: 'أدفعُ السيّارةَ بالقوّةِ نفسِها على سجّادةٍ وعلى أرضٍ ملساء، وأقارنُ المسافتين.'
});
