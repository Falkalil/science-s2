// ===== أينَ تنصهرُ مكعّباتُ الثلجِ أسرع؟ — العلوم · الصف الثاني · ف٢ · ص ١٣٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, Beaker, makeIce, makeStopwatch, makeBoard, drawTable, lapse, tagAt, AR } from '../../engine/ui.js';
let cups = [], ices = [[], []], sw, board, shade, sunL; const rows = [['المكان', 'زمنُ الانصهار']]; rows.push(['مكانٌ مشمس', '؟'], ['الظلّ', '؟']);
startLab({
  short: 'الثلج في الشمس والظلّ', title: 'أينَ تنصهرُ مكعّباتُ الثلجِ أسرع؟', page: 133, grade: 'الثاني',
  materials: ['مكعّباتُ ثلج', 'كأسان', 'ساعةُ إيقاف'], safety: 'أمسحُ الماءَ إذا انسكب.',
  hyp: { lead: 'أضعُ كأسًا في مكانٍ مشمسٍ وكأسًا في الظلّ.', q: 'أتوقّعُ أنّ الثلجَ ينصهرُ أسرعَ في …', opts: [{ k: 'sun', t: 'الكأسِ الموضوعةِ في مكانٍ مشمس' }, { k: 'shade', t: 'الكأسِ الموضوعةِ في الظلّ' }, { k: 'same', t: 'الاثنتينِ معًا' }], good: 'sun' },
  overview: [[0, 22, 36], [0, 4, 0]],
  build() { [-8, 8].forEach((x, k) => { const c = new Beaker({ r: 3, h: 7 }); c.group.position.set(x, 0, 0); scene.add(c.group); blob(c.group, 3.5, 0.4); cups.push(c); });
    shade = new THREE.Mesh(new THREE.BoxGeometry(14, 0.4, 12), new THREE.MeshStandardMaterial({ color: 0x546e7a, roughness: 0.8 })); shade.position.set(8, 16, 0); shade.castShadow = true; scene.add(shade); [[2, -5], [14, -5], [2, 5], [14, 5]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 16, 8), new THREE.MeshStandardMaterial({ color: 0x455a64 })); l.position.set(x, 8, z); scene.add(l); });
    sunL = new THREE.SpotLight(0xfff0c0, 0, 80, 0.35, 0.5, 1); sunL.userData.keep = true; sunL.position.set(-8, 30, 6); sunL.target.position.set(-8, 0, 0); scene.add(sunL, sunL.target);
    sw = makeStopwatch(); sw.position.set(0, 2, 8); scene.add(sw); board = makeBoard(10, 6, (x, w, h) => drawTable(x, w, h, 'زمنُ الانصهار', rows)); board.position.set(20, 3.3, -6); board.rotation.y = -0.5; scene.add(board);
    tagAt('مكانٌ مشمس ☀️', [-8, 11, 0], { w: 5.5, h: 1.5, color: '#e65100' }); tagAt('الظلّ', [8, 18.5, 0], { w: 3, h: 1.4, color: '#455a64' }); },
  steps: [
    { title: 'أملأُ الكأسين', hint: 'الكأسين', target: () => cups[0].group, cam: [[0, 18, 30], [0, 4, 0]], text: 'أملأُ الكأسينِ بكمّيّتينِ متساويتينِ من مكعّباتِ الثلج، وأضعُ إحداهما في مكانٍ مشمسٍ والأخرى في الظلّ.',
      async run() { sunL.intensity = 1200; for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) { const ic = makeIce(1.7); const x = cups[k].group.position.x + (i % 2 ? 1 : -1) * 0.95, y = 1.3 + Math.floor(i / 2) * 1.75; ic.position.set(x, 14, (i % 2 ? 0.6 : -0.6)); ic.rotation.y = i; scene.add(ic); ices[k].push(ic); await moveTo(ic, [x, y, ic.position.z], 260); ic.userData.y0 = y; sfx('clink'); } } },
    { title: 'أتوقّع', hint: 'الكأس المشمسة', target: () => cups[0].group, cam: [[0, 18, 30], [0, 4, 0]], text: 'أتوقّع: أيُّ الكأسينِ ينصهرُ الثلجُ فيها أسرع؟', async run() { await wait(200); },
      q: [{ p: 'لماذا أتوقّعُ أن ينصهرَ الثلجُ أسرعَ في الشمس؟', o: ['لأنّ أشعّةَ الشمسِ تُدفئُ الثلج', 'لأنّ الظلَّ أدفأ', 'لأنّ الكأسَ أكبر'], a: 0, ex: 'الشمسُ تعطي حرارةً أكبرَ للأشياءِ التي تسقطُ عليها أشعّتُها.' }] },
    { title: 'أسجّلُ الزمن', hint: 'ساعة الإيقاف', target: () => sw, cam: [[0, 16, 28], [2, 4, 0]], text: 'أسجّل: ما الزمنُ الذي يستغرقُه الثلجُ حتّى ينصهرَ في كلٍّ من الكأسين؟',
      async run() { sfx('beep'); let d1 = false; await lapse(9000, (t) => 'الدقيقة ' + AR(Math.round(t * 60)), (t) => { sw.userData.show(t * 60); const k1 = Math.min(1, t / 0.55), k2 = t * 0.82; ices[0].forEach((ic) => { ic.userData.melt(k1); ic.visible = k1 < 0.98; }); ices[1].forEach((ic) => ic.userData.melt(k2)); cups[0].setMl(90 * k1); cups[1].setMl(90 * k2);
          if (k1 >= 1 && !d1) { d1 = true; rows[1][1] = '٣٣ دقيقة'; board.userData.redraw(); sfx('beep'); } }); rows[2][1] = 'أكثرُ من ٦٠ دقيقة'; board.userData.redraw();
        addNote('في المكانِ المشمس', 'انصهرَ الثلجُ بعدَ ٣٣ دقيقة'); addNote('في الظلّ', 'لم ينصهرْ كلُّه بعدَ ٦٠ دقيقة'); },
      q: [{ p: 'أيُّ الكأسينِ انصهرَ الثلجُ فيها أسرع؟', o: ['الكأسُ الموضوعةُ في المكانِ المشمس', 'الكأسُ الموضوعةُ في الظلّ', 'انصهرا معًا'], a: 0, ex: 'انصهرَ الثلجُ أسرعَ في المكانِ المشمس.' }, { p: 'لماذا؟', o: ['لأنّ حرارةَ الشمسِ أكبرُ فتنتقلُ إلى الثلجِ وتصهرُه أسرع', 'لأنّ الظلَّ حارّ', 'لأنّ ثلجَ الشمسِ أصغر'], a: 0, ex: 'حرارةُ الشمسِ تنتقلُ إلى الثلجِ فتصهرُه أسرع.' }] }
  ],
  concl: '<p><b>أستنتج:</b> انصهرَ الثلجُ في المكانِ المشمسِ أسرعَ منه في الظلّ؛ لأنّ حرارةَ الشمسِ أكبر، فتنتقلُ إلى الثلجِ وتصهرُه بسرعة.</p>',
  more: 'أجرّبُ وضعَ كأسٍ ثالثةٍ ملفوفةٍ بقطعةِ قماش. متى ينصهرُ ثلجُها؟'
});
