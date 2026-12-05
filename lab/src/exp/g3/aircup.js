// ===== كيف أُثبتُ أنّ الهواءَ موجودٌ حولي؟ — العلوم · الصف الثالث · ف٢ · ص ١٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeTub, makeFX, R, lab } from '../../engine/ui.js';
let tub, cup, towel, water, bub; const SURF = 0.3 + 6;
startLab({
  short: 'الهواء يشغل حيّزًا', title: 'كيف أُثبتُ أنّ الهواءَ موجودٌ حولي؟', page: 13, grade: 'الثالث',
  materials: ['حوضٌ بلاستيكيٌّ عميق', 'ماء', 'مناشفُ ورقيّة', 'كأسٌ بلاستيكيّ', 'لاصق'], safety: 'أمسحُ الماءَ المنسكبَ فورًا حتى لا أنزلق.',
  hyp: { lead: 'أقلبُ كأسًا فيها منشفةٌ ورقيّةٌ وأغمرُها في الماءِ رأسيًّا.', q: 'أتوقّعُ أنّ المنشفةَ داخلَ الكأسِ المقلوبة …', opts: [{ k: 'dry', t: 'تبقى جافّة؛ لأنّ الهواءَ يشغلُ الكأس' }, { k: 'wet', t: 'تبتلّ' }], good: 'dry' },
  overview: [[0, 20, 32], [0, 5, 0]],
  build() { tub = makeTub(20, 9, 13, 0x4fa3d8); tub.position.set(0, 0, 0); scene.add(tub); blob(tub, 12, 0.3, false);
    cup = new THREE.Group(); const gl = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [1.8, 0], [2.4, 6], [2.28, 6], [1.7, 0.2], [0, 0.2]].map((p) => new THREE.Vector2(...p)), 48), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.92, roughness: 0.05, thickness: 0.2, side: THREE.DoubleSide })); gl.renderOrder = 6; cup.add(gl);
    towel = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.5, 1.4, 24), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 })); towel.position.y = 0.95; cup.add(towel);
    water = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 1.75, 1, 32), new THREE.MeshPhysicalMaterial({ color: 0x9fd4f0, transmission: 0.6, transparent: true, opacity: 0.7 })); water.geometry.translate(0, -0.5, 0); water.position.y = 6; water.scale.y = 0.001; cup.add(water);
    cup.position.set(-16, 0, 6); scene.add(cup); blob(cup, 2.5, 0.4);
    bub = makeFX(new THREE.SphereGeometry(0.28, 10, 8), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, roughness: 0, clearcoat: 1 }), 120); },
  steps: [
    { title: 'أجهّزُ الأدوات', hint: 'الحوض', target: () => tub, cam: [[0, 18, 30], [0, 4, 0]], text: 'أملأُ الحوضَ البلاستيكيَّ إلى ثلثيه بالماء، وأضعُ منشفةً ورقيّةً في قعرِ الكأسِ وأثبّتُها بلاصق.',
      async run() { sfx('pour', 2); await tween(1800, (t) => tub.userData.fill(6 * t)); sfx('foil'); await moveTo(towel, [0, 0.95, 0], 300); addNote('المنشفة', 'جافّةٌ ومثبّتةٌ في قعرِ الكأس'); } },
    { title: 'أجرّب: أدفعُ الكأسَ رأسيًّا', hint: 'الكأس', target: () => cup, cam: [[0, 12, 22], [0, 3, 0]], text: 'أجرّب: أقلبُ الكأسَ وأدفعُه رأسيًّا برفقٍ في الحوضِ حتّى يصلَ إلى قعرِه.',
      async run() { await carry(cup, [0, 14, 0], [Math.PI, 0, 0], { h: 6, ms: 1000 }); sfx('drip'); await moveTo(cup, [0, 6.4, 0], 1400); await wait(600); addNote('داخلَ الماء', 'الماءُ لم يدخلْ إلى الكأسِ إلّا قليلًا'); } },
    { title: 'ألاحظ: أرفعُ الكأس', hint: 'الكأس', target: () => cup, cam: [[-8, 14, 20], [-6, 8, 0]], text: 'ألاحظ: أرفعُ الكأسَ من الماءِ دونَ أن أُميلَه. كيف تبدو المنشفة؟',
      async run() { await moveTo(cup, [0, 14, 0], 1000); await carry(cup, [-12, 0, 6], [0, 0, 0], { h: 2, ms: 900 }); addNote('بعدَ الرفعِ الرأسيّ', 'المنشفةُ بقيتْ جافّة'); },
      q: [{ p: 'كيف تبدو المنشفةُ الورقيّة؟', o: ['جافّة', 'مبتلّة', 'ممزّقة'], a: 0, ex: 'بقيتِ المنشفةُ جافّة؛ لأنّ الهواءَ داخلَ الكأسِ منعَ الماءَ من الدخول.' }] },
    { title: 'ألاحظ: أُميلُ الكأس', hint: 'الكأس', target: () => cup, cam: [[0, 12, 22], [0, 4, 0]], text: 'ألاحظ: أعيدُ التجربة، وأجعلُ الكأسَ هذه المرّةَ مائلًا، وأرفعُه من الماءِ ببطء. ماذا ألاحظ؟',
      async run() { await carry(cup, [0, 14, 0], [Math.PI, 0, 0], { h: 6, ms: 900 }); await moveTo(cup, [0, 6.4, 0], 1100); await moveTo(cup, [0, 6.4, 0], 700, [Math.PI - 0.7, 0, 0.0]); sfx('drip', 2);
        const top = cup.localToWorld(V3(0, 6, 0)); await tween(2200, (t) => { if (Math.random() < 0.5) bub.emit(V3(top.x + R(-1, 1), top.y + 0.5, top.z + R(-1.5, 0)), V3(R(-0.3, 0.3), R(4, 6), R(-0.3, 0.3)), R(0.6, 1.3), (SURF - top.y) / 5); water.scale.y = 6 * t; towel.material.color.setRGB(1 - 0.25 * t, 1 - 0.18 * t, 1 - 0.05 * t); });
        await moveTo(cup, [0, 14, 0], 1200); addNote('عندَ إمالةِ الكأس', 'خرجتْ فقاعاتُ هواء، ودخلَ الماءُ فابتلّتِ المنشفة'); },
      q: [{ p: 'ما الذي خرجَ من الكأسِ عندما أملتُه؟', o: ['الهواءُ على شكلِ فقاعات', 'الماء', 'لا شيء'], a: 0, ex: 'خرجَ الهواءُ فقاعات، فدخلَ الماءُ مكانَه وابتلّتِ المنشفة.' }] },
    { title: 'أستنتج', hint: 'الكأس', target: () => cup, cam: [[0, 16, 26], [0, 6, 0]], text: 'أستنتج: كيف أعرفُ أنّ الهواءَ موجودٌ حولي؟', async run() { await wait(300); },
      q: [{ p: 'كيف عرفتُ أنّ الهواءَ موجود؟', o: ['شغلَ حيّزًا داخلَ الكأسِ ومنعَ الماءَ من الدخول، وخرجَ فقاعاتٍ عندَ الإمالة', 'لأنّ الماءَ أزرق', 'لأنّ الكأسَ بلاستيكيّة'], a: 0, ex: 'الهواءُ مادّةٌ تشغلُ حيّزًا، وإن كنّا لا نراه.' }] }
  ],
  concl: '<p><b>أستنتج:</b> الهواءُ موجودٌ حولي ويشغلُ حيّزًا: بقيتِ المنشفةُ جافّةً لأنّ الهواءَ داخلَ الكأسِ منعَ الماءَ من الدخول، وعندما أملتُ الكأسَ خرجَ الهواءُ فقاعاتٍ ودخلَ الماءُ مكانَه.</p>',
  more: 'أنفخُ بالونًا وأقارنُ حجمَه قبلَ النفخِ وبعدَه. ماذا يملؤُه؟'
});
