// ===== كيف يؤثّرُ بعدُ النجمِ عن الأرضِ في سطوعِه؟ — العلوم · الصف السادس · ف٢ · ص ٥٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeTorch, makeRuler, dark, tagAt } from '../../engine/ui.js';
let A, B, glowA, glowB, meter;
function glow() { const tex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(0.3, 'rgba(255,230,150,.6)'); g.addColorStop(1, 'rgba(255,200,100,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })(); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(6); return s; }
function setBright(g, d) { g.scale.setScalar(6 * 20 / d); g.material.opacity = Math.min(1, (20 / d) ** 2); }
startLab({
  short: 'سطوع النجوم', title: 'كيف يؤثّرُ بعدُ النجمِ عن الأرضِ في سطوعِه؟', page: 53, grade: 'السادس',
  materials: ['مصباحانِ يدويّانِ متماثلان', 'مسطرةٌ متريّة', 'غرفةٌ مظلمة'], safety: 'لا أنظرُ إلى ضوءِ المصباحِ مباشرةً مدّةً طويلة.',
  hyp: { lead: 'أبعدُ أحدَ مصباحينِ متماثلينِ ضعفَ المسافة.', q: 'أتوقّعُ أنّ المصباحَ الأبعدَ يبدو …', opts: [{ k: 'dim', t: 'أقلَّ سطوعًا' }, { k: 'bright', t: 'أكثرَ سطوعًا' }, { k: 'same', t: 'بالسطوعِ نفسِه' }], good: 'dim' },
  overview: [[0, 8, 26], [0, 5, -20]],
  build() { A = makeTorch(); B = makeTorch(); [A, B].forEach((t, i) => { t.position.set(-4 + i * 8, 5, -20); t.rotation.y = 0; scene.add(t); }); glowA = glow(); glowB = glow(); scene.add(glowA, glowB);
    meter = makeRuler(40); meter.rotation.y = Math.PI / 2; meter.position.set(10, 0.1, -10); scene.add(meter); },
  steps: [
    { title: 'المسافةُ نفسُها', hint: 'المصباحين', target: () => A, cam: [[0, 8, 26], [0, 5, -20]], text: 'أطفئُ أضواءَ الغرفة، وأضعُ المصباحينِ على البعدِ نفسِه، وأقارنُ سطوعَهما.',
      async run() { await tween(900, (t) => dark(t * 0.97)); sfx('click'); A.userData.on(true, 500); B.userData.on(true, 500); [glowA, glowB].forEach((g, i) => { g.position.set(-4 + i * 8, 5, -15); setBright(g, 20); }); addNote('على البعدِ نفسِه', 'يبدوانِ بالسطوعِ نفسِه'); },
      q: [{ p: 'كيف يبدو المصباحانِ على البعدِ نفسِه؟', o: ['بالسطوعِ نفسِه؛ لأنّهما متماثلان', 'أحدُهما أسطعُ بكثير', 'لا يضيئان'], a: 0, ex: 'المصباحانِ متماثلانِ وعلى البعدِ نفسِه، فيبدوانِ متساويينِ في السطوع.' }] },
    { title: 'أبعدُ أحدَهما', hint: 'المصباح الأيمن', target: () => B, cam: [[0, 8, 26], [0, 5, -30]], text: 'أبعدُ أحدَ المصباحينِ ضعفَ المسافة، وأقارنُ سطوعَهما مرّةً أخرى.',
      async run() { await tween(1600, (t) => { B.position.z = -20 - 20 * t; glowB.position.set(4, 5, -15 - 20 * t); setBright(glowB, 20 + 20 * t); }); tagAt('ضعفُ المسافة', [4, 9, -40], { w: 5, h: 1.4 }); addNote('بعدَ إبعادِ المصباحِ ضعفَ المسافة', 'بدا أقلَّ سطوعًا (نحوَ الربع)'); },
      q: [{ p: 'كيف بدا المصباحُ الأبعد؟', o: ['أقلَّ سطوعًا مع أنّه مماثلٌ للآخر', 'أكثرَ سطوعًا', 'لم يتغيّر'], a: 0, ex: 'كلّما زادتِ المسافةُ قلَّ السطوعُ الظاهريّ.' }] },
    { title: 'أستنتج', hint: 'المصباحين', target: () => A, cam: [[0, 8, 26], [0, 5, -26]], text: 'أستنتج: هل يدلُّ السطوعُ الظاهريُّ على السطوعِ الحقيقيِّ للنجم؟', async run() { await wait(300); },
      q: [{ p: 'هل يدلُّ السطوعُ الظاهريُّ على السطوعِ الحقيقيِّ للنجم؟', o: ['لا؛ فالنجمُ القريبُ قد يبدو أسطعَ من نجمٍ أسطعَ منه حقيقةً لكنّه أبعد', 'نعم دائمًا', 'النجومُ كلُّها متساويةُ السطوع'], a: 0, ex: 'السطوعُ الظاهريُّ يعتمدُ على السطوعِ الحقيقيِّ وعلى البعدِ معًا.' }] }
  ],
  concl: '<p><b>أستنتج:</b> المصباحانِ متماثلان، لكنّ الأبعدَ بدا أقلَّ سطوعًا. وكذلك النجوم: <b>السطوعُ الظاهريّ</b> يعتمدُ على بعدِ النجمِ عنّا وعلى سطوعِه الحقيقيّ، فقد يبدو نجمٌ قريبٌ أسطعَ من نجمٍ أكبرَ منه لكنّه أبعد.</p>',
  more: 'أبعدُ المصباحَ ثلاثةَ أضعافِ المسافة. كيف يتغيّرُ سطوعُه؟'
});
