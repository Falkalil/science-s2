// ===== هل يمكنُني فصلُ مكوّناتِ المخلوط؟ — العلوم · الصف الأول · ف٢ · ص ٦١ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, Beaker, makeBowl, steel, choose, R, lab } from '../../engine/ui.js';
let cup, bowl, sieve, sandC, seedC, grains = [], seeds = [];
const sandM = new THREE.MeshStandardMaterial({ color: 0xd9b77a, roughness: 1 }), seedM = new THREE.MeshPhysicalMaterial({ color: 0x8a5a2b, roughness: 0.4, clearcoat: 0.5 });
function heap(col, x) { const m = new THREE.Mesh(new THREE.ConeGeometry(2.2, 1.6, 24), new THREE.MeshStandardMaterial({ color: col, roughness: 1 })); m.position.set(x, 0.8, 10); m.castShadow = m.receiveShadow = true; scene.add(m); return m; }
startLab({
  short: 'فصل المخلوط', title: 'هل يمكنُني فصلُ مكوّناتِ المخلوط؟', page: 61, grade: 'الأول',
  materials: ['كأس', 'رمل', 'بذور', 'مصفاة', 'وعاءٌ شفّاف'], safety: 'لا أضعُ الرملَ أو البذورَ في فمي، وأغسلُ يديَّ بعدَ التجربة.',
  hyp: { lead: 'أخلطُ الرملَ بالبذور، ثم أستعملُ المصفاة.', q: 'أتوقّعُ أنّ المصفاةَ …', opts: [{ k: 'sep', t: 'تفصلُ الرملَ عن البذور' }, { k: 'no', t: 'لا تفصلُ شيئًا' }], good: 'sep' },
  overview: [[0, 24, 34], [0, 3, 2]],
  build() { cup = new Beaker({ r: 3, h: 7 }); cup.group.position.set(-8, 0, 0); scene.add(cup.group); blob(cup.group, 3.5, 0.4);
    bowl = makeBowl(5.5, 4); bowl.position.set(8, 0, 0); scene.add(bowl); blob(bowl, 5.5, 0.4, false);
    sieve = new THREE.Group(); const mesh = new THREE.Mesh(new THREE.SphereGeometry(4, 32, 16, 0, 6.29, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x9aa3ab, metalness: 0.8, roughness: 0.4, wireframe: true })); sieve.add(mesh);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(4, 0.2, 8, 48), steel); rim.rotation.x = Math.PI / 2; sieve.add(rim); const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 7, 8), steel); hd.rotation.z = Math.PI / 2; hd.position.x = -7.5; sieve.add(hd);
    sieve.position.set(20, 4, 8); scene.add(sieve); blob(sieve, 4, 0.3);
    sandC = heap(0xd9b77a, -16); seedC = heap(0x8a5a2b, -24); },
  steps: [
    { title: 'أخلط', hint: 'الرمل والبذور', target: () => sandC, cam: [[-10, 18, 24], [-10, 3, 2]], text: 'ألاحظ: أخلطُ الرملَ بالبذورِ في الكأس. ماذا حدث؟',
      async run() { for (const [h, m, arr, n, s] of [[sandC, sandM, grains, 160, 0.12], [seedC, seedM, seeds, 40, 0.35]]) { sfx('sand', 1); await tween(900, (t) => h.scale.setScalar(1 - t * 0.98));
          for (let i = 0; i < n; i++) { const g = new THREE.Mesh(s > 0.2 ? new THREE.SphereGeometry(s, 8, 6) : new THREE.BoxGeometry(s * 2, s * 2, s * 2), m); g.scale.set(1, 0.7, s > 0.2 ? 1.6 : 1); const a = R(0, 6.28), r = Math.sqrt(R(0, 1)) * 2.4; g.position.set(-8 + Math.cos(a) * r, 0.5 + R(0, s > 0.2 ? 2.2 : 2), Math.sin(a) * r); g.rotation.set(R(0, 3), R(0, 3), 0); g.castShadow = true; scene.add(g); arr.push(g); } }
        addNote('بعدَ الخلط', 'تكوّنَ مخلوط، وبقيَ كلٌّ من الرملِ والبذورِ ظاهرًا'); },
      q: [{ p: 'هل تغيّرَ الرملُ أو البذورُ عندَ خلطِهما؟', o: ['لا؛ بقيَ كلٌّ منهما كما هو', 'نعم؛ صارا مادّةً جديدة', 'اختفتِ البذور'], a: 0, ex: 'في المخلوطِ يبقى كلُّ مكوّنٍ كما هو، ويمكنُ رؤيتُه.' }] },
    { title: 'أتوقّع', hint: 'المصفاة', target: () => sieve, cam: [[0, 20, 30], [4, 3, 2]], text: 'أتوقّع: كيف أفصلُ بينَ مكوّناتِ المخلوط؟', async run() { await choose('أختارُ أداةً لفصلِ المخلوط:', ['المصفاة', 'الملعقة']); },
      q: [{ p: 'لماذا تصلحُ المصفاةُ لفصلِ هذا المخلوط؟', o: ['لأنّ ثقوبَها تُنزلُ الرملَ الناعمَ وتحجزُ البذورَ الكبيرة', 'لأنّها تذيبُ الرمل', 'لأنّها تلوّنُ البذور'], a: 0, ex: 'حبيباتُ الرملِ أصغرُ من ثقوبِ المصفاة، والبذورُ أكبرُ منها.' }] },
    { title: 'أستقصي بالمصفاة', hint: 'المصفاة', target: () => sieve, cam: [[4, 20, 26], [6, 4, 0]], text: 'أستقصي: أضعُ المخلوطَ في المصفاةِ فوقَ الوعاءِ الشفّاف. ماذا حدث؟',
      async run() { await carry(sieve, [8, 9, 0], [0, 0, 0], { h: 2, ms: 700 }); const all = grains.concat(seeds); await moveTo(cup.group, [2, 12, 0], 600, [0, 0, -2]); sfx('sand', 1.5);
        await tween(900, (t) => all.forEach((g, i) => { const a = i * 2.4, r = (i % 7) / 7 * 3; const p = V3(8 + Math.cos(a) * r, 7 + R(0, 0.2) - (g.geometry.type === 'SphereGeometry' ? 0 : 0), Math.sin(a) * r); g.position.lerp(p, t); }));
        await moveTo(cup.group, [-8, 0, 0], 600, [0, 0, 0]); sfx('sand', 2.5); const y0 = sieve.position.clone();
        await tween(2600, (t) => { sieve.position.x = 8 + Math.sin(t * 50) * 0.5 * (1 - t); grains.forEach((g, i) => { const k = THREE.MathUtils.clamp(t * 2 - (i % 40) / 40, 0, 1); g.position.y = 7 - k * (6.3 - (i % 9) * 0.06); }); seeds.forEach((g, i) => { const a = i * 2.4, r = (i % 7) / 7 * 2.6; g.position.set(sieve.position.x + Math.cos(a) * r, 5.4 + (i % 3) * 0.3, Math.sin(a) * r); }); });
        addNote('بالمصفاة', 'نزلَ الرملُ إلى الوعاء، وبقيتِ البذورُ في المصفاة'); },
      q: [{ p: 'ماذا حدثَ عندما وضعتُ المخلوطَ في المصفاة؟', o: ['نزلَ الرملُ وبقيتِ البذورُ في المصفاة', 'بقيَ كلُّ شيءٍ في المصفاة', 'نزلَ كلُّ شيءٍ إلى الوعاء'], a: 0, ex: 'نزلَ الرملُ الناعمُ من الثقوب، وبقيتِ البذورُ الكبيرة؛ فانفصلتِ المكوّنات.' }] },
    { title: 'أرتّبُ الأحداث', hint: 'الوعاء', target: () => bowl, cam: [[4, 20, 26], [6, 3, 0]], text: 'أرتّبُ الأشياء: أكتبُ ما حدثَ بالترتيب.', async run() { await wait(200); },
      q: [{ p: 'ما الترتيبُ الصحيح؟', o: ['خلطتُ ← وضعتُ المخلوطَ في المصفاة ← نزلَ الرمل ← بقيتِ البذور', 'نزلَ الرمل ← خلطتُ ← وضعتُ في المصفاة', 'بقيتِ البذور ← خلطتُ'], a: 0, ex: 'أوّلًا أخلط، ثم أضعُ المخلوطَ في المصفاة، فينزلُ الرملُ وتبقى البذور.' }] },
    { title: 'أستقصي بالماء', hint: 'الوعاء', target: () => bowl, cam: [[4, 20, 26], [6, 3, 0]], text: 'أستقصي: هل أستطيعُ فصلَ مكوّناتِ المخلوطِ إذا أضفتُ الماءَ إليه؟', async run() { await wait(200); },
      q: [{ p: 'ماذا يحدثُ لبعضِ البذورِ إذا أضفتُ الماء؟', o: ['تطفو على سطحِ الماءِ فأفصلُها بالملعقة', 'تذوبُ في الماء', 'تصبحُ رملًا'], a: 0, ex: 'بعضُ البذورِ تطفو على سطحِ الماء، والرملُ يغوص، فأفصلُها بالملعقة.' }] }
  ],
  concl: '<p><b>أستنتج:</b> المخلوطُ يتكوّنُ من موادَّ يبقى كلٌّ منها كما هو. فصلتُ الرملَ عن البذورِ بالمصفاة: نزلَ الرملُ الناعمُ من ثقوبِها، وبقيتِ البذورُ الكبيرةُ فيها.</p>',
  more: 'إذا أضفتُ الماءَ فقد تطفو بعضُ البذورِ على سطحِه، فأفصلُها بالملعقة.'
});
