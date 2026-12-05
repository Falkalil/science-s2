// ===== لماذا لا نرى الشمسَ في الليل؟ — العلوم · الصف الثاني · ف٢ · ص ١٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeTorch, makeGlobe, dark, tagAt, lab } from '../../engine/ui.js';
let torch, globe, face, sign;
startLab({
  short: 'الليل والنهار', title: 'لماذا لا نرى الشمسَ في الليل؟', page: 13, grade: 'الثاني',
  materials: ['مصباحٌ يدويّ'], safety: 'لا أوجّهُ ضوءَ المصباحِ إلى عينَي زميلي مباشرة.',
  hyp: { lead: 'المصباحُ يمثّلُ الشمس، وزميلي يمثّلُ الأرضَ ويدورُ حولَ نفسِه.', q: 'أتوقّعُ أنّ زميلي وهو يدورُ حولَ نفسِه …', opts: [{ k: 'some', t: 'يرى الضوءَ عندما يواجهُ المصباحَ فقط' }, { k: 'always', t: 'يرى الضوءَ دائمًا' }, { k: 'never', t: 'لا يرى الضوءَ أبدًا' }], good: 'some' },
  overview: [[0, 26, 40], [0, 5, 0]],
  build() { torch = makeTorch(); torch.position.set(-22, 6, 0); torch.rotation.y = Math.PI / 2; scene.add(torch); blob(torch, 3, 0.3);
    globe = makeGlobe(5); globe.position.set(10, 7, 0); scene.add(globe); blob(globe, 5, 0.4, false);
    face = new THREE.Group(); const f = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffcc80, emissive: 0x332200 })); f.position.x = 5.4; face.add(f); globe.userData.sphere.add(face);
    face.rotation.y = Math.PI; sign = document.createElement('div'); sign.style.cssText = 'position:fixed;left:24px;top:90px;z-index:6;font:800 20px Tajawal;color:#fff;background:rgba(0,0,0,.6);padding:8px 16px;border-radius:14px;display:none'; document.body.appendChild(sign); },
  steps: [
    { title: 'أستعدّ', hint: 'المصباح', target: () => torch, cam: [[0, 22, 36], [-2, 5, 0]], text: 'أقفُ على بُعدِ عشرِ خطواتٍ مواجهًا لزميلي، ونُطفئُ أضواءَ الغرفة.', async run() { await tween(1000, (t) => dark(t * 0.92)); } },
    { title: 'أوجّهُ الضوء', hint: 'المصباح', target: () => torch, cam: [[0, 22, 36], [-2, 5, 0]], text: 'أوجّهُ ضوءَ المصباحِ نحوَ زميلي. المصباحُ يمثّلُ الشمس، وزميلي (الكرةُ الأرضيّة) يمثّلُ الأرض.',
      async run() { sfx('click'); torch.userData.on(true, 1500); tagAt('الشمس', [-22, 10.5, 0], { w: 4, h: 1.4, color: '#ef6c00' }); tagAt('الأرض', [10, 14.5, 0], { w: 4, h: 1.4, color: '#1565c0' }); await wait(800); } },
    { title: 'أتوقّعُ وأجرّب', hint: 'الكرة الأرضية', target: () => globe, cam: [[0, 26, 34], [4, 5, 0]], text: 'أتوقّع: أطلبُ إلى زميلي أن يدورَ حولَ نفسِه ببطءٍ أمامَ الضوء. هل سيظلُّ يرى الضوءَ دائمًا؟ أجرّب.',
      async run() { sign.style.display = 'block'; const s = globe.userData.sphere; await tween(9000, (t) => { s.rotation.y = t * Math.PI * 2 * 1.5; const w = face.getWorldPosition(V3()); const day = w.x < globe.position.x - 0.5; sign.textContent = day ? '☀️ زميلي يرى الضوءَ (نهار)' : '🌙 زميلي لا يرى الضوءَ (ليل)'; }, (t) => t); sign.style.display = 'none'; addNote('عندَ الدوران', 'يرى الضوءَ عندما يواجهُ المصباح، ولا يراه عندما يديرُ ظهرَه'); },
      q: [{ p: 'هل ظلَّ زميلي يرى الضوءَ وهو يدورُ حولَ نفسِه؟', o: ['لا؛ يراه عندما يواجهُ المصباحَ فقط', 'نعم؛ يراه دائمًا', 'لم يرَه أبدًا'], a: 0, ex: 'يرى الضوءَ عندما يكونُ وجهُه مواجهًا للمصباح، ولا يراه عندما يديرُ ظهرَه إليه.' }] },
    { title: 'أستنتج', hint: 'الكرة الأرضية', target: () => globe, cam: [[16, 18, 22], [8, 6, 0]], text: 'أستنتج: كيف يبيّنُ هذا النموذجُ عدمَ رؤيتِنا للشمسِ في الليل؟', async run() { await camTo([22, 14, 18], [10, 7, 0], 900); },
      q: [{ p: 'لماذا لا نرى الشمسَ في الليل؟', o: ['لأنّ الأرضَ تدورُ حولَ نفسِها فيصبحُ جانبُنا بعيدًا عن الشمس', 'لأنّ الشمسَ تنطفئُ ليلًا', 'لأنّ الغيومَ تغطّيها دائمًا'], a: 0, ex: 'الأرضُ تدورُ حولَ نفسِها؛ فعندما يكونُ جانبُنا بعيدًا عن الشمسِ لا نراها فيكونُ الليل.' }] }
  ],
  concl: '<p><b>أستنتج:</b> الأرضُ تدورُ حولَ نفسِها. الجانبُ المواجهُ للشمسِ يكونُ فيه نهار، والجانبُ البعيدُ عنها يكونُ فيه ليل؛ لذلك لا نرى الشمسَ في الليل.</p>',
  more: 'أرسمُ الأرضَ والشمس، وألوّنُ الجانبَ الذي فيه نهارٌ والجانبَ الذي فيه ليل.'
});
