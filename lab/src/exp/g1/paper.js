// ===== كيف يمكنُني أن أغيّرَ بعضَ الموادِّ الصلبة؟ — العلوم · الصف الأول · ف٢ · ص ٥٧ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeDropper, lumpGeo, choose, tagAt, R } from '../../engine/ui.js';
let sheets = [], drop; const N = [['الورقة', 0xf8f6ef, 0.9], ['رقائقُ الألومنيوم', 0xd9dee3, 0.25], ['المنديلُ الورقيّ', 0xffffff, 1]];
function mkSheet([n, c, r], x) { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.PlaneGeometry(7, 7, 20, 20), new THREE.MeshPhysicalMaterial({ color: c, roughness: r, metalness: n.includes('الألومنيوم') ? 0.9 : 0, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.castShadow = m.receiveShadow = true; g.add(m); g.position.set(x, 0.06, 0); g.userData = { m, n, base: m.geometry.attributes.position.array.slice() }; scene.add(g); return g; }
function crumple(g, k, seed) { const p = g.userData.m.geometry.attributes.position, b = g.userData.base; for (let i = 0; i < p.count; i++) { const x = b[i * 3], y = b[i * 3 + 1]; const s = 1 - 0.72 * k; const n = Math.sin(x * 2.3 + seed) * Math.cos(y * 2.1 - seed) * 0.6 * k; p.setXYZ(i, x * s + n * 0.4, y * s + n * 0.4, n + k * 1.6 * Math.cos(x * 0.4) * Math.cos(y * 0.4)); } p.needsUpdate = true; g.userData.m.geometry.computeVertexNormals(); }
function fold(g, k) { const p = g.userData.m.geometry.attributes.position, b = g.userData.base; for (let i = 0; i < p.count; i++) { const x = b[i * 3], y = b[i * 3 + 1]; if (x > 0) { const a = k * Math.PI; p.setXYZ(i, x * Math.cos(a), y, x * Math.sin(a) + 0.02 * k); } } p.needsUpdate = true; g.userData.m.geometry.computeVertexNormals(); }
startLab({
  short: 'تغيير الموادّ الصلبة', title: 'كيف يمكنُني أن أغيّرَ بعضَ الموادِّ الصلبة؟', page: 57, grade: 'الأول',
  materials: ['أوراق', 'رقائقُ ألومنيوم', 'مناديلُ ورقيّة'], safety: 'أنتبهُ لحوافِّ رقائقِ الألومنيوم.',
  hyp: { lead: 'أغيّرُ شكلَ الورقةِ ورقائقِ الألومنيوم والمنديل.', q: 'أتوقّعُ أنّني عندما أغيّرُ شكلَ المادّة …', opts: [{ k: 'same', t: 'تبقى المادّةُ نفسَها ويتغيّرُ شكلُها فقط' }, { k: 'new', t: 'تصبحُ مادّةً جديدة' }], good: 'same' },
  overview: [[0, 22, 28], [0, 0, 1]],
  build() { sheets = N.map((d, i) => mkSheet(d, -10 + i * 10)); drop = makeDropper().group; drop.position.set(18, 1, 8); drop.rotation.z = Math.PI / 2; scene.add(drop); },
  steps: [
    { title: 'ألاحظ', hint: 'الورقة', target: () => sheets[0], cam: [[0, 16, 20], [0, 0, 0]], text: 'ألاحظ: أصفُ الأوراقَ ورقائقَ الألومنيوم والمناديلَ الورقيّة. ما شكلُ كلٍّ منها؟ وما ملمسُه؟',
      async run() { for (const g of sheets) { await moveTo(g, [g.position.x, 1.5, 0], 300, [0.3, 0, 0]); await moveTo(g, [g.position.x, 0.06, 0], 300, [0, 0, 0]); } addNote('قبلَ التغيير', 'الورقة: مسطّحةٌ ناعمة — الألومنيوم: لامعٌ رقيق — المنديل: ناعمٌ طريّ'); },
      q: [{ p: 'أيُّ الموادِّ لامعة؟', o: ['رقائقُ الألومنيوم', 'المنديلُ الورقيّ', 'الورقة'], a: 0, ex: 'رقائقُ الألومنيوم لامعةٌ تعكسُ الضوء.' }] },
    { title: 'أستقصي: أغيّرُها', hint: 'الموادّ', target: () => sheets[1], cam: [[0, 16, 20], [0, 0, 0]], text: 'أستقصي: كيف يمكنُ أن أغيّرَ كلًّا منها؟',
      async run() { const c = await choose('كيف أغيّرُ الورقة؟', ['أثنيها', 'أجعّدُها']); sfx('foil'); await tween(900, (t) => c ? crumple(sheets[0], t, 1) : fold(sheets[0], t));
        sfx('foil'); await tween(900, (t) => crumple(sheets[1], t, 2)); sfx('foil'); await tween(900, (t) => crumple(sheets[2], t * 0.8, 3));
        addNote('بعدَ التغيير', (c ? 'جعّدتُ' : 'ثنيتُ') + ' الورقة، وجعّدتُ الألومنيوم والمنديل'); } },
    { title: 'أتواصل', hint: 'رقائق الألومنيوم', target: () => sheets[1], cam: [[0, 14, 16], [0, 0, 0]], text: 'أتواصل: ما الذي تغيّرَ في كلِّ مادّة؟ وما الذي بقيَ دونَ تغيير؟', async run() { await wait(200); },
      q: [{ p: 'ما الذي تغيّرَ في الموادّ؟', o: ['شكلُها', 'نوعُ المادّة', 'لا شيء'], a: 0, ex: 'تغيّرَ شكلُها عندما ثنيتُها أو جعّدتُها.' }, { p: 'ما الذي بقيَ دونَ تغيير؟', o: ['بقيتْ كلُّ مادّةٍ هي نفسَها: الورقُ ورق، والألومنيومُ ألومنيوم', 'صارَ الورقُ ألومنيوم', 'صارَ المنديلُ ماءً'], a: 0, ex: 'تغيّرَ الشكلُ فقط، وبقيتِ المادّةُ نفسُها.' }] },
    { title: 'قطراتُ الماء', hint: 'القطّارة', target: () => drop, cam: [[0, 16, 20], [0, 0, 0]], text: 'أضعُ بضعَ قطراتٍ من الماءِ على كلٍّ منها، وأكتبُ ما ألاحظُه.',
      async run() { for (let i = 0; i < 3; i++) { const g = sheets[i]; await carry(drop, [g.position.x, 6, 0], [0, 0, 0], { h: 2, ms: 500 }); sfx('drip');
          const d = new THREE.Mesh(new THREE.SphereGeometry(0.6, 20, 10, 0, 6.29, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, transmission: 0.7, roughness: 0.03, clearcoat: 1 })); d.scale.y = 0.6; d.position.set(g.position.x, 1.6, 0); scene.add(d);
          if (i === 2) { await tween(1200, (t) => { d.scale.set(1 + t * 2, 0.6 * (1 - t), 1 + t * 2); g.userData.m.material.color.setRGB(1 - 0.12 * t, 1 - 0.1 * t, 1 - 0.05 * t); }); scene.remove(d); } else await wait(500); }
        await carry(drop, [18, 1, 8], [0, 0, Math.PI / 2], { h: 2, ms: 500 }); tagAt('يمتصّ', [10, 5, 0], { w: 3.4, h: 1.3 }); tagAt('لا يمتصّ', [0, 5, 0], { w: 4, h: 1.3, color: '#455a64' }); addNote('الماء', 'المنديلُ امتصَّ الماء، والألومنيومُ لم يمتصَّه'); },
      q: [{ p: 'أيُّ الموادِّ امتصّتِ الماء؟', o: ['المنديلُ الورقيّ', 'رقائقُ الألومنيوم', 'لا شيءَ منها'], a: 0, ex: 'المنديلُ الورقيُّ يمتصُّ الماء، أمّا رقائقُ الألومنيوم فلا تمتصُّه.' }] }
  ],
  concl: '<p><b>أستنتج:</b> يمكنُني أن أغيّرَ شكلَ الموادِّ الصلبةِ بالثني أو التجعيدِ أو التمزيق، لكنّ كلَّ مادّةٍ تبقى هي نفسَها. والمناديلُ الورقيّةُ تمتصُّ الماء، أمّا رقائقُ الألومنيوم فلا تمتصُّه.</p>',
  more: 'أجرّبُ موادَّ أخرى: قطعةَ قماشٍ وكيسًا بلاستيكيًّا، وأقارنُ امتصاصَها للماء.'
});
