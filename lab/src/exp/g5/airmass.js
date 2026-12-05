// ===== ماذا يحدثُ عندَ التقاءِ كتلتينِ من الهواءِ مختلفتينِ في درجةِ الحرارة؟ — العلوم · الصف الخامس · ف٢ · ص ٤٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeScissors, Beaker, glassMaterial, tagAt, AR } from '../../engine/ui.js';
let box, wall, cold, hot, sc, jugC, jugH; const W = 20, D = 8, H = 9;
startLab({
  short: 'الكتل الهوائية', title: 'ماذا يحدثُ عندَ التقاءِ كتلتينِ من الهواءِ مختلفتينِ في درجةِ الحرارة؟', page: 43, grade: 'الخامس',
  materials: ['صندوقٌ بلاستيكيٌّ شفّاف', 'قطعةُ كرتونٍ مغلّفةٌ بالألومنيوم', 'ماءٌ باردٌ وماءٌ ساخن', 'صبغاتُ طعامٍ حمراءُ وزرقاء', 'مقصّ'], safety: 'أحذرُ عندَ استعمالِ المقصِّ والماءِ الساخن.',
  hyp: { lead: 'أضعُ ماءً باردًا أزرقَ وماءً ساخنًا أحمرَ في جانبَي صندوق، ثم أرفعُ الحاجز.', q: 'أتوقّعُ أنّ الماءَ الباردَ عندَ رفعِ الحاجز …', opts: [{ k: 'sink', t: 'يغوصُ تحتَ الماءِ الساخن، ويرتفعُ الساخنُ إلى أعلى' }, { k: 'float', t: 'يرتفعُ فوقَ الماءِ الساخن' }, { k: 'mix', t: 'يختلطانِ فورًا بلونٍ واحد' }], good: 'sink' },
  overview: [[0, 14, 34], [0, 5, 0]],
  build() { box = new THREE.Mesh(new THREE.BoxGeometry(W, H + 1, D), glassMaterial()); box.position.set(0, (H + 1) / 2, 0); box.renderOrder = 6; scene.add(box); blob(box, 12, 0.3, false);
    const mk = () => { const m = new THREE.Mesh(new THREE.BoxGeometry(W / 2 - 0.3, H - 0.5, D - 0.4), new THREE.MeshPhysicalMaterial({ color: 0x1e5fd0, transparent: true, opacity: 0.6, roughness: 0.1, depthWrite: false })); m.renderOrder = 3; return m; };
    cold = mk(); cold.position.set(-W / 4, H / 2, 0); cold.scale.y = 0.001; scene.add(cold); hot = mk(); hot.material.color.set(0xd02020); hot.position.set(W / 4, H / 2, 0); hot.scale.y = 0.001; scene.add(hot);
    wall = new THREE.Mesh(new THREE.BoxGeometry(0.2, H + 1, D - 0.1), new THREE.MeshStandardMaterial({ color: 0xd6dce2, metalness: 0.9, roughness: 0.25 })); wall.position.set(-24, 0.1, 10); wall.rotation.z = Math.PI / 2; scene.add(wall);
    sc = makeScissors(); sc.position.set(-20, 0.3, 16); scene.add(sc);
    jugC = new Beaker({ r: 2.6, h: 7 }); jugC.setMl(200); jugC.waterMat.color = new THREE.Color(0x1e5fd0); jugC.group.position.set(-18, 0, -8); scene.add(jugC.group); jugH = new Beaker({ r: 2.6, h: 7 }); jugH.setMl(200); jugH.waterMat.color = new THREE.Color(0xd02020); jugH.group.position.set(18, 0, -8); scene.add(jugH.group);
    tagAt('باردٌ أزرق', [-18, 9.5, -8], { w: 4, h: 1.2, color: '#1565c0', font: 60 }); tagAt('ساخنٌ أحمر', [18, 9.5, -8], { w: 4, h: 1.2, color: '#c62828', font: 60 }); },
  steps: [
    { title: 'أجهّزُ الحاجز', hint: 'المقصّ', target: () => sc, cam: [[-14, 14, 24], [-18, 1, 10]], tip: 'أحذرُ عندَ استعمالِ المقصّ.', text: 'أقطعُ الكرتونَ ليناسبَ عرضَ الصندوقِ وأغلّفُه برقائقِ الألومنيوم.', async run() { await moveTo(sc, [-24, 0.8, 10], 600); sfx('foil'); await wait(300); await moveTo(sc, [-20, 0.3, 16], 400); } },
    { title: 'أثبّتُ الحاجز', hint: 'الحاجز', target: () => wall, cam: [[0, 14, 30], [0, 5, 0]], text: 'أثبّتُ الكرتونَ رأسيًّا في منتصفِ الصندوق.', async run() { await carry(wall, [0, (H + 1) / 2, 0], [0, 0, 0], { h: 6, ms: 900 }); sfx('tap'); } },
    { title: 'أصبُّ الماء', hint: 'الماء البارد', target: () => jugC.group, cam: [[0, 14, 30], [0, 5, 0]], text: 'أصبُّ الماءَ الباردَ المصبوغَ بالأزرقِ في جانب، والماءَ الساخنَ المصبوغَ بالأحمرِ في الجانبِ الآخر.',
      async run() { for (const [j, m, x] of [[jugC, cold, -5], [jugH, hot, 5]]) { await carry(j.group, [x * 2.4, H + 4, 0], [0, 0, 0], { h: 2, ms: 700 }); await moveTo(j.group, j.group.position.clone(), 250, [0, 0, x < 0 ? -1.4 : 1.4]); sfx('pour', 1); await tween(1000, (t) => { j.setMl(200 * (1 - t)); m.scale.y = Math.max(0.001, t); m.position.y = (H - 0.5) * t / 2 + 0.25; }); await moveTo(j.group, j.group.position.clone(), 250, [0, 0, 0]); } } },
    { title: 'أرفعُ الحاجز', hint: 'الحاجز', target: () => wall, cam: [[0, 10, 26], [0, 5, 0]], text: 'ألاحظ: أرفعُ الكرتونَ وأراقبُ ما يحدثُ من أحدِ جانبَي الصندوق.',
      async run() { await moveTo(wall, [0, H + 8, 0], 900); sfx('pour', 2); const Hh = H - 0.5; await tween(4000, (t) => { const e = 1 - Math.pow(1 - t, 2); cold.scale.set(1 + e, 1 - 0.5 * e, 1); cold.position.set(-W / 4 + e * W / 4, (Hh * (1 - 0.5 * e)) / 2 + 0.25, 0); hot.scale.set(1 + e, 1 - 0.5 * e, 1); hot.position.set(W / 4 - e * W / 4, 0.25 + Hh * 0.5 * e + (Hh * (1 - 0.5 * e)) / 2, 0); });
        addNote('بعدَ رفعِ الحاجز', 'غاصَ الماءُ الباردُ الأزرقُ إلى الأسفل، وارتفعَ الساخنُ الأحمرُ فوقَه'); },
      q: [{ p: 'ماذا حدثَ عندما رُفعَ الكرتون؟', o: ['غاصَ الماءُ الباردُ تحتَ الساخن، وارتفعَ الساخنُ إلى أعلى', 'ارتفعَ الباردُ إلى أعلى', 'بقيَ كلٌّ في جانبِه'], a: 0, ex: 'الماءُ الباردُ أكثفُ فيغوص، والساخنُ أقلُّ كثافةً فيرتفع.' }] },
    { title: 'أعيدُ التجربة', hint: 'الصندوق', target: () => box, cam: [[0, 10, 26], [0, 5, 0]], text: 'أعيدُ التجربةَ مستعملًا الماءَ الساخنَ في الجانبين، وأقارن.',
      async run() { await tween(800, (t) => { cold.material.color.lerpColors(new THREE.Color(0x1e5fd0), new THREE.Color(0xd02020), t); }); await wait(600); addNote('ساخنٌ مع ساخن', 'لم يحدثْ تحرّكٌ واضح؛ امتزجا بهدوء'); },
      q: [{ p: 'أيُّ الاختبارينِ يشبهُ تكوّنَ العاصفة؟', o: ['الأوّل (باردٌ وساخن)؛ لأنّ العاصفةَ تتكوّنُ عندما يلتقي هواءٌ باردٌ بهواءٍ دافئٍ فيرتفعُ الدافئ', 'الثاني (ساخنٌ وساخن)', 'لا يشبهُها أيٌّ منهما'], a: 0, ex: 'عندَ التقاءِ كتلتينِ هوائيّتينِ مختلفتينِ يرتفعُ الهواءُ الدافئُ فوقَ البارد، فتتكوّنُ الغيومُ والعواصف.' }] }
  ],
  concl: '<p><b>أستنتج:</b> الماءُ الباردُ غاصَ تحتَ الماءِ الساخن، وارتفعَ الساخنُ فوقَه. وكذلك عندما تلتقي <b>كتلةٌ هوائيّةٌ باردة</b> بكتلةٍ دافئة، يرتفعُ الهواءُ الدافئُ فوقَ البارد، فقد تتكوّنُ الغيومُ والعواصف عندَ هذه <b>الجبهة</b>.</p>',
  more: 'أكرّرُ التجربةَ بماءٍ فاترٍ بدلَ الساخن. هل يحدثُ الشيءُ نفسُه بالسرعةِ نفسِها؟'
});
