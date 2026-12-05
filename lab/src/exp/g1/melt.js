// ===== كيف تغيّرُ الحرارةُ الأشياء؟ — العلوم · الصف الأول · ف٢ · ص ٩٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makePlate, makeIce, makePuddle, RoundedBoxGeometry, lapse, tagAt, AR } from '../../engine/ui.js';
const sets = []; let lamp;
function mkSet(x) { const plate = makePlate(5.5, 0xffffff); plate.position.set(x, 0, 0); scene.add(plate); blob(plate, 5.5, 0.4, false);
  const butter = new THREE.Mesh(new RoundedBoxGeometry(2.6, 1.4, 1.8, 3, 0.2), new THREE.MeshPhysicalMaterial({ color: 0xf6dc7a, roughness: 0.35, clearcoat: 0.3 })); butter.position.set(x - 2, 1.05, -1); butter.castShadow = true; scene.add(butter);
  const ice = makeIce(1.8); ice.position.set(x + 2, 1.25, -1); ice.userData.y0 = 1.25; scene.add(ice);
  const pud = makePuddle(2, 0xd6ecff); pud.position.set(x + 2, 0.42, -1); scene.add(pud);
  const bpud = makePuddle(1.9, 0xf3d36a); bpud.material.transmission = 0; bpud.material.opacity = 0.95; bpud.position.set(x - 2, 0.41, -1); scene.add(bpud);
  const cr = [0xe53935, 0x1e88e5, 0x43a047].map((c, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 4, 6), new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 })); m.rotation.z = Math.PI / 2; m.rotation.y = 0.2 * i; m.position.set(x - 0.5 + i * 0.4, 0.75, 2 + i * 0.75); m.castShadow = true; scene.add(m); return m; });
  return { plate, butter, ice, pud, bpud, cr }; }
startLab({
  short: 'الحرارة تغيّر الأشياء', title: 'كيف تغيّرُ الحرارةُ الأشياء؟', page: 93, grade: 'الأول',
  materials: ['طبقانِ بلاستيكيّان', 'زبدة', 'مكعّبا ثلج', 'أقلامُ شمع'], safety: 'لا ألمسُ المصباحَ الساخن، وأطلبُ المساعدةَ من معلّمي.',
  hyp: { lead: 'أضعُ طبقًا في مكانٍ دافئٍ وطبقًا في مكانٍ بارد.', q: 'أتوقّعُ أنّ الأشياءَ تتغيّرُ أكثرَ في …', opts: [{ k: 'warm', t: 'الطبقِ الموضوعِ في المكانِ الدافئ' }, { k: 'cold', t: 'الطبقِ الموضوعِ في المكانِ البارد' }, { k: 'same', t: 'لا تتغيّرُ في أيٍّ منهما' }], good: 'warm' },
  overview: [[0, 22, 32], [0, 2, 0]],
  build() { sets.push(mkSet(-9), mkSet(9));
    lamp = new THREE.Group(); const sh = new THREE.Mesh(new THREE.ConeGeometry(3, 3, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xe0e0e0, metalness: 0.6, roughness: 0.3, side: THREE.DoubleSide })); sh.position.y = 14; lamp.add(sh); const glow = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), new THREE.MeshBasicMaterial({ color: 0xffb74d })); glow.position.y = 13; lamp.add(glow); const L = new THREE.PointLight(0xffa64d, 0, 30, 1.5); L.position.y = 12.5; L.userData.keep = true; lamp.add(L); lamp.userData.L = L; lamp.position.set(-9, 0, -1); lamp.visible = false; scene.add(lamp);
    tagAt('مكانٌ دافئ ☀️', [-9, 18, -1], { w: 6, h: 1.6, color: '#e65100' }); tagAt('مكانٌ بارد ❄️', [9, 9, -1], { w: 6, h: 1.6, color: '#1565c0' }); },
  steps: [
    { title: 'أضعُ الأشياء', hint: 'الطبقين', target: () => sets[0].plate, cam: [[0, 20, 28], [0, 2, 0]], text: 'أضعُ في كلٍّ من الطبقينِ زبدةً وأقلامَ شمعٍ ومكعّبَ ثلج، ثم أضعُ أحدَهما في مكانٍ دافئٍ والآخرَ في مكانٍ بارد.',
      async run() { lamp.visible = true; sfx('click'); await tween(600, (t) => lamp.userData.L.intensity = 80 * t); } },
    { title: 'أتوقّع', hint: 'الطبق الدافئ', target: () => sets[0].plate, cam: [[-9, 14, 16], [-9, 2, 0]], text: 'أتوقّع: ماذا يحدثُ للأشياءِ في كلٍّ من الطبقين؟', async run() { await wait(200); },
      q: [{ p: 'أيُّ الأشياءِ أتوقّعُ أن يتغيّرَ أوّلًا في المكانِ الدافئ؟', o: ['مكعّبُ الثلج', 'الطبق', 'لا شيء'], a: 0, ex: 'الثلجُ يذوبُ بسرعةٍ عندما يدفأ.' }] },
    { title: 'ألاحظُ بعدَ ١٠ دقائق', hint: 'الطبقين', target: () => sets[1].plate, cam: [[0, 18, 24], [0, 1, 0]], text: 'ألاحظ: أنتظرُ عشرَ دقائق. كيف تغيّرتِ الأشياء؟',
      async run() { const w = sets[0], c = sets[1]; await lapse(6000, (t) => 'الدقيقة ' + AR(Math.round(t * 10)), (t) => { w.ice.userData.melt(t * 0.95); w.pud.scale.setScalar(0.2 + t); w.butter.scale.set(1 + 0.25 * t, 1 - 0.35 * t, 1 + 0.25 * t); w.butter.position.y = 1.05 - 0.25 * t; w.bpud.scale.setScalar(t * 0.8); c.ice.userData.melt(t * 0.1); c.pud.scale.setScalar(t * 0.3); w.cr.forEach((m) => m.scale.y = 1 + 0.03 * t); });
        addNote('الطبقُ الدافئ', 'انصهرَ الثلجُ وصارَ ماءً، ولانتِ الزبدة'); addNote('الطبقُ البارد', 'تغيّرتِ الأشياءُ قليلًا جدًّا'); },
      q: [{ p: 'ماذا حدثَ في الطبقِ الدافئ؟', o: ['انصهرَ الثلجُ وصارَ ماءً، ولانتِ الزبدة', 'تجمّدَ الثلجُ أكثر', 'لم يتغيّرْ شيء'], a: 0, ex: 'في المكانِ الدافئِ انصهرَ الثلج، ولانتِ الزبدة.' }] },
    { title: 'أستنتج', hint: 'المصباح', target: () => lamp, cam: [[-9, 16, 22], [-9, 4, 0]], text: 'أستنتج: ما الذي غيّرَ الأشياء؟', async run() { await wait(200); },
      q: [{ p: 'ما الذي غيّرَ الأشياء؟', o: ['الحرارة', 'الظلّ', 'الطبق'], a: 0, ex: 'الحرارةُ غيّرتِ الأشياءَ في الطبقِ الدافئ.' }] },
    { title: 'أستقصي بعدَ ساعتين', hint: 'الطبقين', target: () => sets[0].plate, cam: [[0, 18, 24], [0, 1, 0]], text: 'أستقصي: أنتظرُ ساعتينِ أو أكثر، ثم أفحصُ الأشياء. هل تغيّرت؟',
      async run() { const w = sets[0], c = sets[1]; await lapse(5000, (t) => 'بعدَ ' + AR((1 + t * 1).toFixed(0)) + ' ساعة', (t) => { w.ice.userData.melt(0.95 + 0.05 * t); w.ice.visible = t < 0.9; w.pud.scale.setScalar(1.2 + 0.2 * t); w.butter.scale.set(1.25 + 0.3 * t, 0.65 - 0.4 * t, 1.25 + 0.3 * t); w.butter.position.y = 0.8 - 0.25 * t; w.bpud.scale.setScalar(0.8 + 0.4 * t); w.cr.forEach((m, i) => { m.scale.set(1, 1 + 0.05 * t, 1); m.rotation.x = 0.15 * t * (i - 1); }); c.ice.userData.melt(0.1 + 0.5 * t); c.pud.scale.setScalar(0.3 + 0.5 * t); });
        addNote('بعدَ ساعتين', 'في الطبقِ الدافئ: انصهرَ الثلجُ كلُّه وذابتِ الزبدة، ولانتْ أقلامُ الشمعِ قليلًا'); },
      q: [{ p: 'ماذا حدثَ للثلجِ في الطبقِ الباردِ بعدَ مدّةٍ طويلة؟', o: ['انصهرَ ببطءٍ أكثرَ من الطبقِ الدافئ', 'صارَ أكبر', 'انصهرَ أسرعَ من الطبقِ الدافئ'], a: 0, ex: 'في المكانِ الباردِ يحدثُ التغيّرُ ببطءٍ شديد.' }] }
  ],
  concl: '<p><b>أستنتج:</b> الحرارةُ تغيّرُ الأشياء: في المكانِ الدافئِ انصهرَ الثلجُ وصارَ ماءً، ولانتِ الزبدةُ وأقلامُ الشمع. أمّا في المكانِ الباردِ فتغيّرتِ الأشياءُ قليلًا جدًّا.</p>',
  more: 'الأشياءُ في الطبقِ الباردِ تغيّرتْ قليلًا جدًّا أو لم تتغيّر. أجرّبُ قطعةَ شوكولاتةٍ أيضًا.'
});
