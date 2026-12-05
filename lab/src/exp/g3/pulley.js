// ===== كيف تستطيعُ رفعَ قارورةِ الماء؟ — العلوم · الصف الثالث · ف٢ · ص ١٣١ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBottle, RoundedBoxGeometry, steel, makeBeam } from '../../engine/ui.js';
let bot, rodA, rodB, hand, wheel; const PX = 0, PY = 22; let pull = 0;
function rope() { [rodA, rodB].forEach((r) => r && scene.remove(r)); const top = V3(PX, PY + 1.2, 0); const b = bot.position.clone().add(V3(0, 12.5, 0)); rodA = mk(b, V3(PX - 1.2, PY, 0)); rodB = mk(V3(PX + 1.2, PY, 0), hand.position.clone()); }
function mk(a, b) { const d = b.clone().sub(a); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1, 6), new THREE.MeshStandardMaterial({ color: 0xf4efe2 })); m.scale.y = d.length(); m.position.copy(a).add(d.multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(V3(0, 1, 0), b.clone().sub(a).normalize()); scene.add(m); return m; }
startLab({
  short: 'البكرة الثابتة', title: 'كيف تستطيعُ رفعَ قارورةِ الماء؟', page: 131, grade: 'الثالث',
  materials: ['طاولة', 'قارورةُ ماء', 'خيطُ سحب'], safety: 'أسحبُ الخيطَ ببطء، ولا أقفُ تحتَ القارورة.',
  hyp: { lead: 'أربطُ خيطًا بالقارورةِ وأمرّرُه فوقَ حاملٍ في الطاولة، ثم أسحبُه إلى أسفل.', q: 'أتوقّعُ أنّني عندما أسحبُ الخيطَ إلى أسفل …', opts: [{ k: 'up', t: 'ترتفعُ القارورةُ إلى أعلى' }, { k: 'down', t: 'تنزلُ القارورة' }, { k: 'none', t: 'لا تتحرّك' }], good: 'up' },
  overview: [[0, 18, 46], [0, 12, 0]],
  build() { const frame = new THREE.Group(); [[-8, 0], [8, 0]].forEach(([x]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, PY + 2, 0.8), new THREE.MeshStandardMaterial({ color: 0x6d4c41 })); p.position.set(x, (PY + 2) / 2, -2); frame.add(p); }); const top = new THREE.Mesh(new RoundedBoxGeometry(18, 1, 4, 2, 0.2), new THREE.MeshStandardMaterial({ color: 0x8d6e63 })); top.position.set(0, PY + 2.4, -0.5); frame.add(top);
    const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 2, 8), steel); hook.position.set(PX, PY + 1.4, 0); frame.add(hook); wheel = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.3, 10, 30), steel); wheel.position.set(PX, PY, 0); frame.add(wheel);
    frame.traverse((m) => { m.castShadow = true; }); scene.add(frame);
    bot = makeBottle({ r: 2.2, h: 11, cap: 0x1e88e5 }); bot.position.set(0, 0, 0); scene.add(bot); blob(bot, 3, 0.45);
    hand = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshPhysicalMaterial({ color: 0xe0ac8a, roughness: 0.6 })); hand.scale.set(1, 1.3, 0.8); hand.position.set(PX + 1.2, 14, 0); scene.add(hand); },
  steps: [
    { title: 'أربطُ الخيط', hint: 'القارورة', target: () => bot, cam: [[0, 14, 30], [0, 8, 0]], text: 'أربطُ خيطًا حولَ فوّهةِ القارورة.', async run() { sfx('tap'); rope(); await wait(400); } },
    { title: 'أمرّرُ الخيطَ فوقَ الحامل', hint: 'الحامل', target: () => wheel, cam: [[0, 18, 40], [0, 13, 0]], text: 'أضعُ القارورةَ على الأرض، وأمرّرُ الخيطَ عبرَ الحاملِ الموجودِ في الطاولة.', async run() { sfx('click'); await wait(400); } },
    { title: 'أتوقّع', hint: 'الخيط', target: () => hand, cam: [[0, 18, 40], [0, 13, 0]], text: 'أتوقّع: ما الذي يحدثُ إذا سحبتُ الخيطَ إلى الأسفل؟', async run() { await wait(200); },
      q: [{ p: 'في أيِّ اتّجاهٍ أسحبُ الخيط؟', o: ['إلى الأسفل', 'إلى الأعلى', 'إلى الجانب'], a: 0, ex: 'أسحبُ الخيطَ إلى الأسفل، فأستعملُ وزنَ جسمي لمساعدتي.' }] },
    { title: 'أتحقّق', hint: 'الخيط', target: () => hand, cam: [[0, 18, 40], [0, 13, 0]], text: 'أتحقّق: أسحبُ الخيط. ما الذي يحدثُ للقارورة؟',
      async run() { sfx('sand', 2); await tween(2600, (t) => { hand.position.y = 14 - 9 * t; bot.position.y = 9 * t; wheel.rotation.z = -t * 6; rope(); }); addNote('عندَ سحبِ الخيطِ لأسفل', 'ارتفعتِ القارورةُ إلى أعلى'); },
      q: [{ p: 'ما الذي حدثَ للقارورةِ عندما سحبتُ الخيطَ إلى الأسفل؟', o: ['ارتفعتْ إلى الأعلى؛ لأنّ الحاملَ غيّرَ اتّجاهَ القوّة', 'نزلتْ إلى الأسفل', 'لم تتحرّك'], a: 0, ex: 'الحاملُ يعملُ مثلَ البكرةِ الثابتة: يغيّرُ اتّجاهَ القوّة؛ أسحبُ لأسفلَ فترتفعُ القارورة.' }] }
  ],
  concl: '<p><b>أستنتج:</b> عندما سحبتُ الخيطَ إلى الأسفلِ ارتفعتِ القارورةُ إلى الأعلى؛ لأنّ الحاملَ يعملُ مثلَ <b>البكرةِ الثابتة</b> التي تغيّرُ اتّجاهَ القوّةِ فتسهّلُ رفعَ الأشياء.</p>',
  more: 'أبحثُ عن بكراتٍ في حياتي اليوميّة: سارية العلم، الستائر، البئر.'
});
