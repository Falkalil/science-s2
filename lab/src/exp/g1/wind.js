// ===== ما الذي ألاحظُه على حركةِ الهواء؟ — العلوم · الصف الأول · ف٢ · ص ١٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, lab, makeFlag, makeTape, choose, Particles, AR, R } from '../../engine/ui.js';
let stick, flag, tape, wind = 0, puffs = [];
startLab({
  short: 'حركة الهواء', title: 'ما الذي ألاحظُه على حركةِ الهواء؟', page: 13, grade: 'الأول',
  materials: ['عصًا خشبيّة', 'شريطٌ ورقيّ', 'شريطٌ لاصق'], safety: 'أمسكُ العصا بعيدًا عن وجهي ووجوهِ زملائي.',
  hyp: { lead: 'أصنعُ أداةً من عصًا وشريطٍ ورقيّ، وأرفعُها في الهواء.', q: 'أتوقّعُ أنّ هذه الأداةَ تساعدُني على معرفةِ …', opts: [{ k: 'wind', t: 'حركةِ الهواءِ (الرياح)' }, { k: 'rain', t: 'كمّيّةِ المطر' }, { k: 'hot', t: 'درجةِ الحرارة' }], good: 'wind' },
  overview: [[0, 22, 58], [0, 12, 0]],
  build() {
    stick = new THREE.Group(); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 18, 12), new THREE.MeshStandardMaterial({ color: 0xb98a55, roughness: 0.7 })); s.position.y = 9; s.castShadow = true; stick.add(s);
    stick.position.set(-10, 0.3, 4); stick.rotation.z = Math.PI / 2; stick.position.y = 0.35; scene.add(stick); blob(stick, 6, 0.3);
    flag = makeFlag(8, 1.2, 1.1, 0x29b6f6); flag.position.set(8, 0.15, 6); flag.rotation.set(-Math.PI / 2, 0, 0.3); scene.add(flag);
    tape = makeTape(); tape.position.set(14, 0, -2); scene.add(tape); blob(tape, 2.5, 0.4);
    lab.hooks.push((dt, T) => { if (flag.parent === stick) flag.userData.pose(wind * 1.35, wind > 0.05 ? 0.4 + wind : 0.05, T); });
  },
  steps: [
    { title: 'أعملُ أداةَ الطقس', hint: 'العصا', target: () => stick, cam: [[0, 22, 30], [0, 4, 0]], text: 'أعملُ أداةً لمعرفةِ حالةِ الطقسِ باستخدامِ العصا الخشبيّةِ والشريطِ الورقيّ.',
      async run() { await carry(stick, [0, 0, 4], [0, 0, 0], { h: 3, ms: 900 }); await carry(flag, [0, 17.6, 4.2], [0, 0, 0], { h: 6, ms: 900 }); stick.attach(flag); flag.position.set(0, 17.4, 0.3); flag.rotation.set(0, 0, 0);
        sfx('foil'); await moveTo(tape, [0.6, 17.5, 4.6], 600); await moveTo(tape, [14, 0, -2], 500); addNote('الأداة', 'عصًا خشبيّةٌ مثبّتٌ في طرفِها شريطٌ ورقيّ'); } },
    { title: 'أتوقّع', hint: 'الشريط', target: () => flag, cam: [[0, 20, 40], [0, 16, 0]], text: 'أتوقّع: ما حالةُ الطقسِ التي تساعدُني هذه الأداةُ على تعرّفِها؟', async run() { await wait(200); },
      q: [{ p: 'هذه الأداةُ تساعدُني على تعرّفِ …', o: ['حركةِ الهواء', 'لونِ السماء', 'كمّيّةِ المطر'], a: 0, ex: 'الشريطُ الورقيُّ خفيف، فيتحرّكُ عندما يتحرّكُ الهواء.' }] },
    { title: 'ألاحظُ في الخارج', hint: 'الأداة', target: () => stick, cam: [[0, 22, 46], [0, 16, 0]], text: 'ألاحظ: أحملُ أداةَ الطقسِ إلى الخارج، وأرفعُها إلى أعلى. ماذا ألاحظ؟',
      async run() { await moveTo(stick, [0, 4, 4], 700); sfx('sand', 2); await tween(2600, (t) => { wind = 0.6 * Math.min(1, t * 2); }); addNote('عندَ رفعِ الأداة', 'تحرّكَ الشريطُ وطارَ مع الهواء'); },
      q: [{ p: 'ماذا حدثَ للشريطِ الورقيّ؟', o: ['تحرّكَ وطارَ في اتّجاهِ الهواء', 'بقيَ ساكنًا تمامًا', 'سقطَ على الأرض'], a: 0, ex: 'يتحرّكُ الشريطُ في اتّجاهِ حركةِ الهواء.' }] },
    { title: 'أقارنُ عدّةَ أيّام', hint: 'الشريط', target: () => flag, cam: [[0, 22, 46], [0, 16, 0]], text: 'أقارن: أستخدمُ أداةَ الطقسِ لأختبرَ حركةَ الهواءِ عدّةَ أيّام. ماذا ألاحظ؟',
      async run() { const days = [['الأحد', 0.05, 'هادئ'], ['الإثنين', 0.45, 'نسيمٌ خفيف'], ['الثلاثاء', 1, 'رياحٌ قويّة']];
        for (const [d, w, t] of days) { const w0 = wind; sfx('sand', 1.5 * w + 0.2); await tween(1600, (k) => { wind = w0 + (w - w0) * k; }); addNote('يوم ' + d, t); await wait(900); } },
      q: [{ p: 'متى ارتفعَ الشريطُ أكثر؟', o: ['عندما كانتِ الرياحُ قويّة', 'عندما كانَ الهواءُ هادئًا', 'لا فرق'], a: 0, ex: 'كلّما كانتِ الرياحُ أقوى ارتفعَ الشريطُ أكثر.' }] }
  ],
  concl: '<p><b>أستنتج:</b> يتحرّكُ الشريطُ الورقيُّ في اتّجاهِ حركةِ الهواء، وكلّما كانتِ الرياحُ أقوى ارتفعَ الشريطُ أكثر. هذه الأداةُ تساعدُني على معرفةِ حركةِ الهواء.</p>',
  more: 'أسجّلُ حركةَ الشريطِ كلَّ يومٍ في جدولٍ مدّةَ أسبوع، ثم أقارن.'
});
