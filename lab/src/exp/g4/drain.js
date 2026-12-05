// ===== أيُّهما يسرّبُ الماءَ أسرع: التربةُ أم الحصى؟ — العلوم · الصف الرابع · ف٢ · ص ٢٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, Beaker, makeCup, makeStopwatch, makePencil, makeBoard, drawTable, lumpGeo, soilTex, R, AR } from '../../engine/ui.js';
let cups = [], fills = [], bowls = [], meas, sw, pen, board; const rows = [['المادّة', 'زمنُ نزولِ الماء (ث)'], ['التربة', '…'], ['الحصى', '…']];
startLab({
  short: 'تسرّب الماء', title: 'أيُّهما يسرّبُ الماءَ أسرع: التربةُ أم الحصى؟', page: 23, grade: 'الرابع',
  materials: ['قلمُ رصاص', 'كوبانِ من الورق', 'تربة', 'حصى', 'وعاءٌ بلاستيكيّ', '١٠٠ مللتر ماء', 'كوبُ قياس'], safety: 'أثقبُ الكوبَ بحذرٍ وأغسلُ يديَّ بعدَ لمسِ التربة.',
  hyp: { lead: 'أسكبُ ١٠٠ مل من الماءِ في كوبِ تربةٍ وكوبِ حصى مثقوبين.', q: 'أتوقّعُ أنّ الماءَ ينزلُ أسرعَ من …', opts: [{ k: 'gravel', t: 'الحصى' }, { k: 'soil', t: 'التربة' }, { k: 'same', t: 'الاثنينِ بالسرعةِ نفسِها' }], good: 'gravel' },
  overview: [[0, 18, 34], [0, 6, 0]],
  build() { [-7, 7].forEach((x, i) => { const b = new Beaker({ r: 3.4, h: 5, max: 200 }); b.group.position.set(x, 0, 0); scene.add(b.group); blob(b.group, 4, 0.4); bowls.push(b);
      const c = makeCup(2.6, 6, 0xfafafa); c.position.set(x, 5.2, 0); scene.add(c); cups.push(c); });
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2, 4.4, 30), new THREE.MeshStandardMaterial({ map: soilTex(), roughness: 1 })); soil.position.set(-7, 5.2 + 2.4, 0); soil.scale.y = 0.001; scene.add(soil); fills.push(soil);
    const grav = new THREE.Group(); for (let i = 0; i < 60; i++) { const s = new THREE.Mesh(lumpGeo(0.5, 0.25, i, 10), new THREE.MeshStandardMaterial({ color: [0x9e9e9e, 0x8d8073, 0xbdb5a6][i % 3], roughness: 0.8 })); const a = R(0, 6.28), r = Math.sqrt(R(0, 1)) * 1.8; s.position.set(Math.cos(a) * r, R(0.3, 4.3), Math.sin(a) * r); grav.add(s); } grav.position.set(7, 5.4, 0); grav.visible = false; scene.add(grav); fills.push(grav);
    meas = new Beaker({ r: 2.4, h: 7, max: 150 }); meas.setMl(100); meas.group.position.set(-20, 0, 8); scene.add(meas.group); blob(meas.group, 3, 0.4);
    sw = makeStopwatch(); sw.position.set(0, 2, 10); scene.add(sw); pen = makePencil(0xf2c230, 7); pen.position.set(18, 0.4, 10); scene.add(pen);
    board = makeBoard(11, 6, (x, w, h) => drawTable(x, w, h, 'زمنُ التسرّب', rows)); board.position.set(21, 3.3, -6); board.rotation.y = -0.5; scene.add(board); },
  steps: [
    { title: 'أثقبُ الكوبين', hint: 'قلم الرصاص', target: () => pen, cam: [[0, 16, 24], [0, 5, 0]], text: 'أعملُ ثقبًا صغيرًا في قعرِ الكوبِ الورقيِّ بطرفِ قلمِ الرصاص، وأضعُ علامةً أعلى الكوبِ من الداخل.',
      async run() { for (const c of cups) { await carry(pen, [c.position.x, 2.5, 0], [Math.PI / 2, 0, 0], { h: 3, ms: 600 }); await moveTo(pen, [c.position.x, 4.6, 0], 300, [Math.PI / 2, 0, 0]); sfx('tap'); await moveTo(pen, [c.position.x, 2.5, 0], 300, [Math.PI / 2, 0, 0]); } await carry(pen, [18, 0.4, 10], [0, 0, 0], { h: 3, ms: 600 }); } },
    { title: 'أقيسُ وأسكب', hint: 'كوب القياس', target: () => meas.group, cam: [[-6, 16, 24], [-7, 6, 0]], text: 'أقيس: أملأُ الكوبَ بالتربةِ إلى العلامة، ثم يسكبُ زميلي فيه ١٠٠ مللتر من الماء وأنا أغلقُ الثقبَ بإصبعي.',
      async run() { sfx('sand', 1); await tween(900, (t) => { fills[0].scale.y = Math.max(0.001, t); fills[0].position.y = 5.4 + 2.2 * t; }); await pourInto(-7); } },
    { title: 'أبعدُ إصبعي وأحسب', hint: 'ساعة الإيقاف', target: () => sw, cam: [[-3, 14, 22], [-5, 4, 2]], text: 'أبعدُ إصبعي، وأحسبُ كم يستغرقُ نزولُ الماء، وأسجّلُ الزمنَ في الجدول.',
      async run() { await drip(0, 64); rows[1][1] = AR(64); board.userData.redraw(); addNote('التربة', 'نزلَ الماءُ في ٦٤ ثانية، وبقيَ جزءٌ منه في التربة'); } },
    { title: 'أكرّرُ بالحصى', hint: 'الكوب الثاني', target: () => cups[1], cam: [[6, 14, 22], [6, 4, 2]], text: 'أكرّرُ الخطواتِ مستخدمًا الحصى والكوبَ الثاني.',
      async run() { fills[1].visible = true; sfx('sand', 1); await wait(300); await pourInto(7); await drip(1, 9); rows[2][1] = AR(9); board.userData.redraw(); addNote('الحصى', 'نزلَ الماءُ في ٩ ثوانٍ فقط'); },
      q: [{ p: 'ما المادّةُ التي تخلّلَها الماءُ أسرع؟', o: ['الحصى؛ لأنّ الفراغاتِ بينَ حبيباتِه كبيرة', 'التربة', 'تساويا'], a: 0, ex: 'الفراغاتُ الكبيرةُ بينَ قطعِ الحصى تسمحُ للماءِ بالمرورِ بسرعة.' }] },
    { title: 'أستنتج', hint: 'الجدول', target: () => board, cam: [[8, 12, 20], [16, 4, -4]], text: 'ماذا يحدثُ لماءِ المطرِ عندما يسقطُ على التربةِ وعلى الحصى؟ وأيُّهما يفيدُ نموَّ النباتِ أكثر؟', async run() { await wait(300); },
      q: [{ p: 'أيُّ المادّتينِ تفيدُ نموَّ النباتِ أكثر؟', o: ['التربة؛ لأنّها تحتفظُ بالماءِ مدّةً أطول', 'الحصى؛ لأنّ الماءَ يمرُّ عبرَه بسرعة', 'لا فرق'], a: 0, ex: 'التربةُ تحتفظُ بجزءٍ من الماءِ فتستفيدُ منه جذورُ النبات.' }] }
  ],
  concl: '<p><b>أستنتج:</b> تسرّبَ الماءُ عبرَ الحصى أسرعَ بكثيرٍ من التربة؛ لأنّ الفراغاتِ بينَ قطعِ الحصى كبيرة. أمّا التربةُ فتحتفظُ بجزءٍ من الماءِ مدّةً أطول، وهذا يفيدُ جذورَ النبات.</p>',
  more: 'أجرّبُ الرملَ أيضًا وأرتّبُ الموادَّ الثلاثَ حسبَ سرعةِ تسرّبِ الماء.'
});
async function pourInto(x) { await carry(meas.group, [x - 4.5, 13, 0], [0, 0, 0], { h: 2, ms: 700 }); await moveTo(meas.group, meas.group.position.clone(), 300, [0, 0, -1.6]); sfx('pour', 1); await tween(900, (t) => meas.setMl(100 * (1 - t))); await moveTo(meas.group, meas.group.position.clone(), 300, [0, 0, 0]); await carry(meas.group, [-20, 0, 8], [0, 0, 0], { h: 2, ms: 600 }); meas.setMl(100); }
async function drip(i, sec) { sfx('beep'); const b = bowls[i]; await tween(sec > 30 ? 6000 : 2200, (t) => { sw.userData.show(sec * t); b.setMl((i ? 92 : 70) * t); if (Math.random() < 0.5) sfx('drip', 0.2); }, (t) => t); sfx('beep'); }
