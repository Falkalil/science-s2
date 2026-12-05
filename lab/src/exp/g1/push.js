// ===== كيف أحرّكُ الأشياء؟ — العلوم · الصف الأول · ف٢ · ص ٧٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeCard, choose, easeOut, R } from '../../engine/ui.js';
let card, tissue, hand;
function tent(col, tex) { const g = new THREE.Group(); const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.8, side: THREE.DoubleSide }); [-1, 1].forEach((s) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(5, 3), mat); p.position.set(0, 1.2, s * 0.7); p.rotation.x = s * (Math.PI / 2 - 0.55); p.castShadow = true; g.add(p); }); return g; }
async function slide(o, dx, ms) { const x0 = o.position.x; await tween(ms, (t) => o.position.x = x0 + dx * t, easeOut); }
startLab({
  short: 'تحريك الأشياء', title: 'كيف أحرّكُ الأشياء؟', page: 79, grade: 'الأول',
  materials: ['بطاقات'], safety: 'أحرّكُ البطاقةَ بلطفٍ دونَ أن أرميَها على زملائي.',
  hyp: { lead: 'أجرّبُ طرقًا مختلفةً لتحريكِ بطاقةٍ مطويّة.', q: 'أتوقّعُ أنّني أحرّكُ البطاقةَ عندما …', opts: [{ k: 'force', t: 'أدفعُها أو أسحبُها أو أنفخُها (أستخدمُ قوّة)' }, { k: 'look', t: 'أنظرُ إليها فقط' }], good: 'force' },
  overview: [[0, 18, 30], [0, 1, 0]],
  build() { card = makeCard({ w: 5, h: 6, color: '#ffe082', text: '' }); card.rotation.x = -Math.PI / 2; card.position.set(-10, 0.05, 2); scene.add(card);
    tissue = tent(0xffffff); tissue.position.set(14, 0, -4); tissue.scale.setScalar(0.9); scene.add(tissue);
    hand = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 16), new THREE.MeshPhysicalMaterial({ color: 0xe0ac8a, roughness: 0.6, sheen: 0.6 })); hand.scale.set(1.4, 0.7, 1); hand.position.set(-18, 10, 6); scene.add(hand); },
  steps: [
    { title: 'أطوي البطاقة', hint: 'البطاقة', target: () => card, cam: [[-6, 14, 18], [-8, 1, 2]], text: 'أطوي إحدى البطاقات.',
      async run() { sfx('foil'); const t2 = tent(0xffe082); t2.position.copy(card.position); t2.position.y = 0; scene.add(t2); scene.remove(card); card = t2; t2.scale.setScalar(0.01); await tween(600, (t) => t2.scale.setScalar(t)); blob(card, 3, 0.35); } },
    { title: 'أستقصي: أحرّكُها', hint: 'البطاقة المطويّة', target: () => card, cam: [[0, 16, 26], [0, 1, 2]], text: 'أستقصي: أجرّبُ طرقًا مختلفةً لتحريكِ البطاقة. كيف تتحرّكُ البطاقة؟',
      async run() { const ways = ['أدفعُها', 'أسحبُها', 'أنفخُها']; for (let k = 0; k < 3; k++) { const c = await choose('أختارُ طريقة:', ways);
          if (c === 0) { await moveTo(hand, [card.position.x - 3.4, 1.4, card.position.z], 500); sfx('tap'); await Promise.all([slide(card, 6, 700), slide(hand, 2, 300)]); }
          else if (c === 1) { await moveTo(hand, [card.position.x + 1, 2.6, card.position.z], 500); sfx('tap'); await Promise.all([slide(card, -6, 800), slide(hand, -6, 800)]); }
          else { await moveTo(hand, [card.position.x - 7, 2, card.position.z], 500); sfx('sand', 0.6); await slide(card, 4, 900); }
          addNote('طريقة ' + (k + 1), ways[c] + ' فتحرّكتِ البطاقة'); await moveTo(hand, [-18, 10, 6], 400); } },
      q: [{ p: 'ماذا استخدمتُ لتحريكِ البطاقة؟', o: ['قوّة: دفعًا أو سحبًا أو نفخًا', 'لا شيء', 'الضوء'], a: 0, ex: 'الدفعُ والسحبُ قوّةٌ تحرّكُ الأشياء.' }] },
    { title: 'ألاحظ', hint: 'البطاقة', target: () => card, cam: [[0, 14, 20], [card ? 0 : 0, 1, 2]], text: 'ألاحظ: ما الذي تغيّرَ في البطاقة؟ وما الذي بقيَ دونَ تغيير؟', async run() { await wait(300); },
      q: [{ p: 'ما الذي تغيّرَ في البطاقة؟', o: ['موقعُها، وبقيتِ البطاقةَ نفسَها', 'لونُها', 'صارتْ ورقةً أخرى'], a: 0, ex: 'تغيّرَ موقعُ البطاقة، وبقيتْ هي البطاقةَ نفسَها.' }] },
    { title: 'أستنتج: المنديل', hint: 'المنديل الورقي', target: () => tissue, cam: [[8, 14, 20], [12, 1, -2]], text: 'أستنتج: هل سيتحرّكُ المنديلُ الورقيُّ بالطريقةِ نفسِها؟ لماذا؟ أجرّبُ النفخ.',
      async run() { await moveTo(hand, [tissue.position.x - 7, 2, tissue.position.z], 500); sfx('sand', 0.6); await Promise.all([slide(tissue, 12, 1100), tween(1100, (t) => tissue.rotation.z = -Math.sin(t * 9) * 0.25 * (1 - t))]); await moveTo(hand, [-18, 10, 6], 400); addNote('المنديل', 'تحرّكَ مسافةً أكبرَ بنفخةٍ صغيرة؛ لأنّه أخفّ'); },
      q: [{ p: 'لماذا تحرّكَ المنديلُ مسافةً أكبر؟', o: ['لأنّه أخفُّ من البطاقة، فيكفيه قوّةٌ صغيرة', 'لأنّه أثقل', 'لأنّه لم يتحرّك'], a: 0, ex: 'الشيءُ الخفيفُ يحتاجُ إلى قوّةٍ صغيرة، والثقيلُ يحتاجُ إلى قوّةٍ كبيرة.' }] }
  ],
  concl: '<p><b>أستنتج:</b> أحرّكُ الأشياءَ بالدفعِ أو السحبِ أو النفخ؛ أي باستخدامِ قوّة. يتغيّرُ موقعُ الشيءِ ويبقى هو نفسَه. والشيءُ الخفيفُ يحتاجُ إلى قوّةٍ صغيرة.</p>',
  more: 'أقارنُ: الشيءُ الخفيفُ يحتاجُ إلى قوّةٍ صغيرة، والثقيلُ إلى قوّةٍ كبيرة.'
});
