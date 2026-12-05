// ===== كيف تتغيّرُ المادّة؟ — العلوم · الصف الثالث · ف٢ · ص ١٠٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBottle, makeBalloon, makeFX, glassMaterial, tagAt, R, lab } from '../../engine/ui.js';
let bt = [], bl = [], fizz, foam = [];
function bottle(x) { const g = new THREE.Group(); const gl = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [2.4, 0], [2.5, 0.3], [2.5, 6], [1.2, 8], [0.7, 8.6], [0.7, 9.6], [0.6, 9.6], [0.6, 8.6], [1.1, 8], [2.38, 6], [2.38, 0.3], [0, 0.3]].map((p) => new THREE.Vector2(...p)), 48), glassMaterial()); gl.renderOrder = 5; g.add(gl);
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 1, 40), new THREE.MeshPhysicalMaterial({ color: 0xfff3d6, transmission: 0.6, roughness: 0.05, transparent: true, opacity: 0.8 })); liq.geometry.translate(0, 0.5, 0); liq.position.y = 0.3; liq.scale.y = 0.001; liq.renderOrder = 3; g.add(liq);
  const fm = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 1, 40), new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 1 })); fm.geometry.translate(0, 0.5, 0); fm.scale.y = 0.001; fm.visible = false; g.add(fm);
  g.position.set(x, 0, 0); g.userData = { liq, fm }; scene.add(g); return g; }
startLab({
  short: 'التغيّر الكيميائي', title: 'كيف تتغيّرُ المادّة؟', page: 103, grade: 'الثالث',
  materials: ['صودا الخبز', 'طحين', 'خلّ', 'نظّاراتٌ واقية', 'ملاعق', 'قارورتانِ بلاستيكيّتان', 'قمع', 'كأسُ قياس', 'بالونان'], safety: 'أرتدي النظّارةَ الواقية، ولا أتذوّقُ الموادّ.',
  hyp: { lead: 'أضعُ الطحينَ في بالونٍ وصودا الخبزِ في بالونٍ آخر، وأسكبُهما في الخلّ.', q: 'أتوقّعُ أنّ البالونَ الذي ينتفخُ هو بالونُ …', opts: [{ k: 'soda', t: 'صودا الخبز' }, { k: 'flour', t: 'الطحين' }, { k: 'both', t: 'الاثنين معًا' }], good: 'soda' },
  overview: [[0, 18, 32], [0, 6, 0]],
  build() { bt = [bottle(-7), bottle(7)]; bt.forEach((b) => blob(b, 3, 0.4)); bl = [0xffb300, 0x1e88e5].map((c, i) => { const b = makeBalloon(c); b.userData.size(0.9); b.position.set(-16 + i * 32, 0.3, 8); b.rotation.z = Math.PI / 2; scene.add(b); return b; });
    tagAt('طحين', [-7, 15, 0], { w: 3, h: 1.2, color: '#8d6e63', font: 64 }); tagAt('صودا الخبز', [7, 15, 0], { w: 4.6, h: 1.2, color: '#1565c0', font: 60 });
    fizz = makeFX(new THREE.SphereGeometry(0.12, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), 200); },
  steps: [
    { title: 'ألاحظُ الخواصّ', hint: 'القارورتين', target: () => bt[0], cam: [[0, 14, 26], [0, 4, 0]], text: 'ألاحظ: أكتبُ خواصَّ كلٍّ من الخلّ، والطحين، وصودا الخبز.', async run() { await wait(300); },
      q: [{ p: 'أيُّ هذه من خواصِّ الخلّ؟', o: ['سائلٌ شفّافٌ له رائحةٌ قويّة', 'مسحوقٌ أبيضُ ناعم', 'صلبٌ قاسٍ'], a: 0, ex: 'الخلُّ سائل، أمّا الطحينُ وصودا الخبزِ فمسحوقانِ أبيضانِ ناعمان.' }] },
    { title: 'أقيسُ الموادّ', hint: 'البالون الأول', target: () => bl[0], cam: [[0, 16, 28], [0, 4, 2]], tip: 'أرتدي النظّارةَ الواقية.', text: 'أقيس: أضعُ بالقمعِ ملعقتينِ من الطحينِ في البالونِ الأوّل، وملعقتينِ من صودا الخبزِ في الثاني، وأسكبُ ٥٠ مل من الخلِّ في كلِّ قارورة.',
      async run() { for (const b of bl) { sfx('sand', 0.8); await tween(600, (t) => b.userData.size(0.9 + 0.25 * t)); } sfx('pour', 1.2); await tween(1000, (t) => bt.forEach((b) => b.userData.liq.scale.y = Math.max(0.001, 2.2 * t))); addNote('القارورتان', '٥٠ مل من الخلِّ في كلٍّ منهما'); } },
    { title: 'أجرّبُ الطحين', hint: 'البالون الأصفر', target: () => bl[0], cam: [[-6, 14, 22], [-7, 8, 0]], text: 'أجرّب: أثبّتُ فوّهةَ البالونِ على القارورةِ الأولى، ثم أرفعُه لينسكبَ الطحينُ في الخلّ، وأسجّلُ ملاحظاتي.',
      async run() { const b = bl[0]; await carry(b, [-7, 9.6, 0], [Math.PI, 0, 0], { h: 4, ms: 900 }); await moveTo(b, [-7, 9.6, 0], 500, [0, 0, 0]); sfx('sand', 0.6); await tween(700, (t) => { b.userData.size(1.15 - 0.25 * t); bt[0].userData.liq.material.color.setRGB(1, 0.97, 0.9 - 0.05 * t); }); await wait(1500); addNote('بالونُ الطحين', 'لم ينتفخْ تقريبًا؛ اختلطَ الطحينُ بالخلِّ فقط'); } },
    { title: 'أكرّرُ بصودا الخبز', hint: 'البالون الأزرق', target: () => bl[1], cam: [[6, 14, 22], [7, 9, 0]], text: 'أكرّرُ الخطواتِ بالبالونِ الثاني وصودا الخبزِ بدلًا من الطحين.',
      async run() { const b = bl[1], B = bt[1]; await carry(b, [7, 9.6, 0], [Math.PI, 0, 0], { h: 4, ms: 900 }); await moveTo(b, [7, 9.6, 0], 500, [0, 0, 0]); sfx('sand', 0.6); B.userData.fm.visible = true; sfx('pour', 3);
        await tween(4000, (t) => { b.userData.size(0.9 + 3 * Math.min(1, t * 1.3)); B.userData.fm.position.y = 0.3 + 2.2; B.userData.fm.scale.y = Math.max(0.001, 2.5 * Math.sin(Math.min(1, t * 2) * Math.PI / 2) * (1 - 0.5 * t)); if (Math.random() < 0.7) fizz.emit(V3(7 + R(-2, 2), 2.6 + R(0, 1.5), R(-2, 2)), V3(0, R(1, 3), 0), 1, 0.4); }, (t) => t);
        addNote('بالونُ صودا الخبز', 'ظهرتْ فقاعاتٌ ورغوة، وانتفخَ البالونُ كثيرًا'); },
      q: [{ p: 'هل اتّفقتِ النتائجُ مع توقّعاتي؟', o: ['انتفخَ بالونُ صودا الخبزِ ولم ينتفخْ بالونُ الطحين', 'انتفخَ بالونُ الطحينِ فقط', 'لم ينتفخْ أيٌّ منهما'], a: 0, ex: 'صودا الخبزِ تفاعلتْ مع الخلّ، أمّا الطحينُ فلم يتفاعل.' }] },
    { title: 'أستنتج', hint: 'البالون الأزرق', target: () => bl[1], cam: [[0, 16, 30], [0, 8, 0]], text: 'أستنتج: ما سببُ الاختلافِ بينَ البالونين؟', async run() { await wait(300); },
      q: [{ p: 'ما سببُ انتفاخِ البالون؟', o: ['تفاعلَ الخلُّ مع صودا الخبزِ فتكوّنَ غازٌ جديد (ثاني أكسيدِ الكربون)', 'دخلَ هواءٌ من الخارج', 'سخنَ الخلّ'], a: 0, ex: 'تكوّنتْ مادّةٌ جديدةٌ هي غازُ ثاني أكسيدِ الكربون؛ وهذا تغيّرٌ كيميائيّ.' }] }
  ],
  concl: '<p><b>أستنتج:</b> عندما خلطتُ صودا الخبزِ بالخلِّ تكوّنتْ فقاعاتٌ وغازٌ جديدٌ هو ثاني أكسيدِ الكربونِ نفخَ البالون؛ وهذا <b>تغيّرٌ كيميائيّ</b> تتكوّنُ فيه مادّةٌ جديدة. أمّا الطحينُ فلم يتفاعلْ مع الخلّ.</p>',
  more: 'أجرّبُ كمّيّةً أكبرَ من صودا الخبز. هل ينتفخُ البالونُ أكثر؟'
});
