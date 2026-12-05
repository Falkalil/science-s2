// ===== ما خصائصُ السائل؟ — العلوم · الصف الأول · ف٢ · ص ٤٥ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeDropper, makeSheet, Beaker, glassMaterial, R } from '../../engine/ui.js';
let drop, sheet, stick, cup, D = [];
const dropMat = new THREE.MeshPhysicalMaterial({ color: 0x1e88e5, transmission: 0.5, roughness: 0.03, clearcoat: 1, ior: 1.33, thickness: 0.6 });
function bead(r) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, 6.29, 0, Math.PI / 2), dropMat); m.scale.set(r, r * 0.55, r); m.userData.r = r; m.castShadow = true; return m; }
startLab({
  short: 'خصائص السائل', title: 'ما خصائصُ السائل؟', page: 45, grade: 'الأول',
  materials: ['قطّارة', 'ماءٌ ملوّن', 'ورقٌ مشمّع', 'عيدانٌ خشبيّة'], safety: 'أمسحُ الماءَ المنسكبَ فورًا.',
  hyp: { lead: 'أضعُ قطراتِ ماءٍ ملوّنٍ على ورقةٍ مشمّعة وأحرّكُها.', q: 'أتوقّعُ أنّ القطراتِ عندما أحرّكُها …', opts: [{ k: 'flow', t: 'تتحرّكُ ويتغيّرُ شكلُها، وتتّحدُ إذا تقاربت' }, { k: 'fixed', t: 'لا يتغيّرُ شكلُها أبدًا' }], good: 'flow' },
  overview: [[0, 22, 30], [0, 0, 2]],
  build() { sheet = makeSheet(20, 14, null, { color: '#f4f1e4' }); sheet.rotation.x = -Math.PI / 2; sheet.position.set(0, 0.05, 2); sheet.material.roughness = 0.15; scene.add(sheet);
    cup = new Beaker({ r: 2.4, h: 6 }); cup.setMl(60); cup.waterMat.color = new THREE.Color(0x1e88e5); cup.group.position.set(-16, 0, -4); scene.add(cup.group); blob(cup.group, 3, 0.4);
    drop = makeDropper().group; drop.position.set(-13, 1, 8); drop.rotation.z = Math.PI / 2; scene.add(drop);
    stick = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 10, 8), new THREE.MeshStandardMaterial({ color: 0xd8b07a })); stick.rotation.z = Math.PI / 2; stick.position.set(14, 0.2, 8); stick.castShadow = true; scene.add(stick); },
  steps: [
    { title: 'أضعُ القطرات', hint: 'القطّارة', target: () => drop, cam: [[0, 18, 22], [0, 0, 2]], text: 'أقيس: أملأُ القطّارةَ بماءٍ ملوّن، ثم أضعُ قطراتٍ منه بعضَها بجانبِ بعضٍ على الورقةِ المشمّعة.',
      async run() { await carry(drop, [-16, 9, -4], [0, 0, 0], { h: 2, ms: 700 }); await moveTo(drop, [-16, 6, -4], 300); sfx('pour', 0.3); await tween(400, (t) => cup.setMl(60 - 4 * t)); await moveTo(drop, [-16, 10, -4], 300);
        for (let i = 0; i < 5; i++) { const x = -6 + i * 3, z = 2 + (i % 2) * 0.6; await moveTo(drop, [x, 6, z], 350); sfx('drip'); const b = bead(0.7 + R(0, 0.15)); b.position.set(x, 0.07, z); b.scale.multiplyScalar(0.01); scene.add(b); D.push(b); await tween(250, (t) => b.scale.set(b.userData.r * t, b.userData.r * 0.55 * t, b.userData.r * t)); }
        await carry(drop, [-13, 1, 8], [0, 0, Math.PI / 2], { h: 2, ms: 600 }); addNote('القطرات', 'خمسُ قطراتٍ صغيرةٍ مستديرة على الورقِ المشمّع'); } },
    { title: 'أحرّكُ القطرات', hint: 'العود الخشبي', target: () => stick, cam: [[0, 16, 18], [0, 0, 2]], text: 'ألاحظ: أستخدمُ عودًا خشبيًّا لتحريكِ القطرات. ماذا يحدثُ للقطرات؟',
      async run() { await carry(stick, [6, 0.6, 2], [0, 0.5, Math.PI / 2], { h: 3, ms: 700 });
        for (let i = D.length - 1; i > 0; i--) { const a = D[i], b = D[i - 1]; await moveTo(stick, [a.position.x + 2.5, 0.6, a.position.z], 250, [0, 0.5, Math.PI / 2]);
          const p0 = a.position.clone(); await tween(500, (t) => { a.position.lerpVectors(p0, b.position, t); a.scale.x = a.userData.r * (1 + 0.5 * Math.sin(t * 3.14)); stick.position.x = a.position.x + 2.5; });
          sfx('drip'); scene.remove(a); const r = Math.cbrt(b.userData.r ** 3 + a.userData.r ** 3); await tween(300, (t) => { const q = b.userData.r + (r - b.userData.r) * t; b.scale.set(q, q * 0.55, q); }); b.userData.r = r; }
        D = [D[0]]; await moveTo(D[0], [0, 0.07, 2], 700); D[0].scale.set(D[0].userData.r * 1.5, D[0].userData.r * 0.4, D[0].userData.r * 0.8); await carry(stick, [14, 0.2, 8], [0, 0, Math.PI / 2], { h: 3, ms: 600 }); addNote('عندَ التحريك', 'تحرّكتِ القطراتُ وتغيّرَ شكلُها، واتّحدتْ في قطرةٍ كبيرة'); },
      q: [{ p: 'ماذا حدثَ للقطراتِ عندما قرّبتُها بعضَها من بعض؟', o: ['اتّحدتْ في قطرةٍ أكبر', 'انكسرتْ مثلَ الزجاج', 'بقيتْ منفصلة'], a: 0, ex: 'القطراتُ تتحرّكُ وتنساب، وإذا تقاربتْ تتّحدُ في قطرةٍ أكبر.' }] },
    { title: 'أتواصل', hint: 'القطرة الكبيرة', target: () => D[0], cam: [[0, 12, 14], [0, 0, 2]], text: 'أتواصل: أذكرُ بعضَ خصائصِ الماء.', async run() { await wait(300); },
      q: [{ p: 'أيُّ هذه من خصائصِ الماء؟', o: ['يتحرّكُ وينسابُ ويتغيّرُ شكلُه', 'صلبٌ وقاسٍ', 'له شكلٌ ثابت'], a: 0, ex: 'الماءُ سائل؛ ينسابُ ويتغيّرُ شكلُه.' }] },
    { title: 'أستنتج', hint: 'كأس الماء', target: () => cup.group, cam: [[0, 18, 26], [-6, 2, 0]], text: 'أستنتج: هل للسوائلِ شكلٌ محدّد؟ كيف أعرفُ ذلك؟', async run() { await wait(300); },
      q: [{ p: 'هل للسوائلِ شكلٌ محدّد؟', o: ['لا؛ يتغيّرُ شكلُها وتأخذُ شكلَ الوعاء', 'نعم؛ شكلُها ثابت', 'نعم؛ دائمًا مربّعة'], a: 0, ex: 'السائلُ يتغيّرُ شكلُه ويأخذُ شكلَ الوعاءِ الذي يوضعُ فيه.' }] }
  ],
  concl: '<p><b>أستنتج:</b> القطراتُ تتحرّكُ وتنسابُ ويتغيّرُ شكلُها، وتتّحدُ إذا تقاربت. ليس للسائلِ شكلٌ محدّد؛ فهو يأخذُ شكلَ الوعاءِ الذي يوضعُ فيه.</p>',
  more: 'أسكبُ كمّيّةَ الماءِ نفسَها في كأسٍ طويلةٍ وأخرى عريضة، وأقارنُ الشكل.'
});
