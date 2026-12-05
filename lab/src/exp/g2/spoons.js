// ===== ما خواصُّ هذه الموادِّ الصلبة؟ — العلوم · الصف الثاني · ف٢ · ص ٦١ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeTub, makeSpoon, makeBoard, drawTable, R } from '../../engine/ui.js';
let tub, board, spoons = []; const D = [['ملعقةٌ معدنيّة', 0xc0c6cc, true, 0], ['ملعقةٌ بلاستيكيّة', 0xe53935, false, 1], ['ملعقةٌ خشبيّة', 0xc49a6c, false, 1], ['ملعقةٌ معدنيّةٌ صغيرة', 0xd4af37, true, 0]];
const rows = [['الملعقة', 'المادّة', 'تطفو أم تغوص؟']]; D.forEach(([n, , m]) => rows.push([n, m ? 'معدن' : n.includes('خشب') ? 'خشب' : 'بلاستيك', '؟']));
startLab({
  short: 'تطفو أم تغوص', title: 'ما خواصُّ هذه الموادِّ الصلبة؟', page: 61, grade: 'الثاني',
  materials: ['ملاعقُ متنوّعة', 'حوضُ ماء'], safety: 'أمسحُ الماءَ المنسكبَ على الأرضِ فورًا.',
  hyp: { lead: 'أضعُ ملاعقَ من موادَّ مختلفةٍ في حوضِ الماء.', q: 'أتوقّعُ أنّ …', opts: [{ k: 'some', t: 'بعضَ الملاعقِ تطفو وبعضَها يغوص' }, { k: 'all', t: 'كلَّ الملاعقِ تطفو' }, { k: 'none', t: 'كلَّ الملاعقِ تغوص' }], good: 'some' },
  overview: [[0, 24, 34], [0, 3, 0]],
  build() { tub = makeTub(22, 7, 12); tub.position.set(-4, 0, -2); tub.userData.fill(5); scene.add(tub); blob(tub, 11, 0.3, false);
    D.forEach(([n, c, m], i) => { const s = makeSpoon(c, m); if (!m && n.includes('خشب')) s.traverse((o) => o.material && (o.material = new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 }))); if (i === 3) s.scale.setScalar(0.7); s.position.set(-16 + i * 6, 0, 12); s.rotation.y = Math.PI / 2; scene.add(s); blob(s, 2, 0.3); spoons.push(s); });
    board = makeBoard(14, 9, (x, w, h) => drawTable(x, w, h, 'جدولُ ملاحظاتي', rows)); board.position.set(17, 4.8, -6); board.rotation.y = -0.4; scene.add(board); },
  steps: [
    { title: 'ألاحظُ الملاعق', hint: 'الملاعق', target: () => spoons[0], cam: [[-6, 14, 26], [-7, 1, 10]], text: 'ألاحظ: أتفحّصُ الملاعق. ما خواصُّ كلٍّ منها؟',
      async run() { for (const s of spoons) { await moveTo(s, [s.position.x, 3, s.position.z], 300, [0, Math.PI / 2, 0.5]); await moveTo(s, [s.position.x, 0, s.position.z], 300, [0, Math.PI / 2, 0]); } addNote('الخواصّ', 'تختلفُ الملاعقُ في اللونِ والحجمِ والمادّة (معدن، بلاستيك، خشب)'); },
      q: [{ p: 'ما الخاصيّةُ التي تختلفُ فيها الملاعق؟', o: ['المادّةُ المصنوعةُ منها واللونُ والحجم', 'لا تختلفُ في شيء', 'كلُّها من المادّةِ نفسِها'], a: 0, ex: 'الملاعقُ مصنوعةٌ من موادَّ مختلفة: معدنٍ وبلاستيكٍ وخشب.' }] },
    { title: 'أتوقّعُ وأجرّب', hint: 'حوض الماء', target: () => tub, cam: [[-4, 18, 24], [-4, 2, 0]], text: 'أتوقّع: أيُّ الملاعقِ ستطفو على الماء، وأيُّها ستنغمرُ فيه؟ أجرّبُ ذلك.',
      async run() { const surf = 0.3 + 5; for (let i = 0; i < spoons.length; i++) { const s = spoons[i], fl = D[i][3]; const x = -12 + i * 5.3; await carry(s, [x, surf + 2, -2], [0, Math.PI / 2, 0], { h: 4, ms: 700 }); sfx('drip');
          if (fl) await tween(900, (t) => { s.position.y = surf + 2 - 2.15 * t + Math.sin(t * 9) * 0.15 * (1 - t); }); else await tween(1100, (t) => { s.position.y = surf + 2 - (surf + 1.7) * t; s.rotation.z = 0.3 * t; });
          rows[i + 1][2] = fl ? 'تطفو' : 'تغوص'; board.userData.redraw(); addNote(D[i][0], fl ? 'طفتْ على سطحِ الماء' : 'غاصتْ إلى القاع'); } } },
    { title: 'أسجّلُ البيانات', hint: 'الجدول', target: () => board, cam: [[8, 14, 22], [12, 5, -4]], text: 'أسجّلُ البيانات: أعملُ جدولًا أسجّلُ فيه ما ألاحظُه.', async run() { await wait(300); },
      q: [{ p: 'هل طفتْ كلُّ الملاعق؟', o: ['لا؛ البلاستيكيّةُ والخشبيّةُ طفتا، والمعدنيّتانِ غاصتا', 'نعم كلُّها', 'غاصتْ كلُّها'], a: 0, ex: 'بعضُ الموادِّ الصلبةِ يطفو على الماء، وبعضُها الآخرُ يغوصُ فيه.' }] }
  ],
  concl: '<p><b>أستنتج:</b> للموادِّ الصلبةِ خواصُّ مثلُ اللونِ والشكلِ والحجمِ والمادّةِ المصنوعةِ منها. بعضُ الموادِّ الصلبةِ يطفو على الماء (البلاستيك، الخشب)، وبعضُها يغوصُ فيه (المعدن).</p>',
  more: 'أجرّبُ أشياءَ أخرى: ممحاة، قطعةَ فلّين، مسمارًا. أيُّها يطفو؟'
});
