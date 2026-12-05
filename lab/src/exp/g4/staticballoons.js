// ===== كيف تتفاعلُ البالوناتُ المدلوكة؟ — العلوم · الصف الرابع · ف٢ · ص ١٤٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBalloon, canvasTex, noise, RoundedBoxGeometry, makeTag, lab } from '../../engine/ui.js';
let bA, bB, wool, bar, sA = 0, sB = 0, sw = 0, threadA, threadB, charges = []; const TOP = 22, Lth = 10;
function line(a, b, m) { const d = b.clone().sub(a); m.scale.y = d.length(); m.position.copy(a).add(d.multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(V3(0, 1, 0), b.clone().sub(a).normalize()); }
function mkThread() { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 5), new THREE.MeshStandardMaterial({ color: 0xffffff })); scene.add(m); return m; }
function sign(t, col) { const m = makeTag(t, { w: 0.9, h: 0.9, color: col, font: 150 }); return m; }
startLab({
  short: 'الكهرباء الساكنة', title: 'كيف تتفاعلُ البالوناتُ المدلوكة؟', page: 149, grade: 'الرابع',
  materials: ['بالونان', 'خيط', 'قطعةُ صوف'], safety: 'لا أنفخُ البالونَ أكثرَ من اللازمِ حتى لا ينفجر.',
  hyp: { lead: 'أدلكُ بالونينِ معلّقينِ بقطعةِ صوف.', q: 'أتوقّعُ أنّ البالونينِ بعدَ دلكِهما …', opts: [{ k: 'repel', t: 'يتنافرانِ ويتباعدان' }, { k: 'attract', t: 'يتجاذبانِ ويتلامسان' }, { k: 'none', t: 'لا يتأثّران' }], good: 'repel' },
  overview: [[0, 16, 34], [0, 14, 0]],
  build() { bar = new THREE.Mesh(new RoundedBoxGeometry(24, 0.6, 0.6, 2, 0.2), new THREE.MeshStandardMaterial({ color: 0x795548 })); bar.position.set(0, TOP, -1); scene.add(bar); [-11, 11].forEach((x) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, TOP, 10), new THREE.MeshStandardMaterial({ color: 0x795548 })); p.position.set(x, TOP / 2, -1); scene.add(p); });
    bA = makeBalloon(0xe53935); bB = makeBalloon(0x1e88e5); [bA, bB].forEach((b) => { b.userData.size(2.3); b.rotation.x = Math.PI; scene.add(b); });
    threadA = mkThread(); threadB = mkThread();
    wool = new THREE.Mesh(new RoundedBoxGeometry(4, 0.8, 3, 3, 0.35), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, map: canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#e8e0d0'; c.fillRect(0, 0, w, h); noise(c, w, h, 4000, '#b0a48c', 0.2, 0.5, 1, 3); }) })); wool.position.set(-16, 0.4, 10); scene.add(wool); blob(wool, 2.5, 0.4);
    lab.hooks.push((dt) => { const k = (sA && sB) ? 1 : 0; sw += (k - sw) * Math.min(1, dt * 3); const off = sw * 3.4; const pA = V3(-2.6, TOP, -1), pB = V3(2.6, TOP, -1);
      const eA = V3(-2.6 - off, TOP - Math.sqrt(Lth * Lth - off * off), -1), eB = V3(2.6 + off, eA.y, -1);
      if (bA.userData.free !== false) { bA.position.copy(eA); bA.rotation.z = -Math.asin(off / Lth); line(pA, eA, threadA); } if (bB.userData.free !== false) { bB.position.copy(eB); bB.rotation.z = Math.asin(off / Lth); line(pB, eB, threadB); }
      charges.forEach((c) => c.position.copy(c.userData.b.position).add(c.userData.o)); }); },
  steps: [
    { title: 'أعلّقُ البالونين', hint: 'البالونين', target: () => bA, cam: [[0, 16, 30], [0, 14, 0]], text: 'أنفخُ بالونينِ وأربطُ كلًّا منهما بخيط، ويعلّقُهما زميلي بحيثُ تكونُ المسافةُ بينَهما نحوَ نصفِ متر.', async run() { sfx('click'); await wait(400); } },
    { title: 'أدلكُ البالونَ الأوّل', hint: 'قطعة الصوف', target: () => wool, cam: [[-6, 14, 24], [-3, 12, 0]], text: 'ألاحظ: أدلكُ أحدَ البالونينِ بقطعةِ الصوفِ عشرَ مرّات. ماذا يحدث؟',
      async run() { await rub(bA); sA = 1; addNote('بعدَ دلكِ بالونٍ واحد', 'لم يتغيّرْ وضعُ البالونينِ كثيرًا'); } },
    { title: 'أدلكُ البالونَ الثاني', hint: 'قطعة الصوف', target: () => wool, cam: [[6, 14, 24], [3, 12, 0]], text: 'أدلكُ البالونَ الثانيَ بقطعةِ الصوفِ عشرَ مرّات، وأسجّلُ ملاحظاتي.',
      async run() { await rub(bB); sB = 1; sfx('foil'); await wait(1200); addNote('بعدَ دلكِ البالونين', 'تباعدَ البالونانِ (تنافرا)'); },
      q: [{ p: 'كيف تفاعلَ البالونانِ بعدَ دلكِهما معًا؟', o: ['تنافرا وتباعدا؛ لأنّ شحناتِهما متشابهة', 'تجاذبا', 'لم يتحرّكا'], a: 0, ex: 'كلٌّ منهما اكتسبَ شحناتٍ سالبة، والشحناتُ المتشابهةُ تتنافر.' }] },
    { title: 'أقرّبُ قطعةَ الصوف', hint: 'قطعة الصوف', target: () => wool, cam: [[0, 15, 26], [0, 13, 0]], text: 'أضعُ قطعةَ الصوفِ بينَ البالونين، ثم أضعُ يدي بينَهما، وألاحظُ ما يحدث.',
      async run() { await carry(wool, [0, 12, 1], [Math.PI / 2, 0, 0], { h: 3, ms: 900 }); bA.userData.free = bB.userData.free = false; const a0 = bA.position.clone(), b0 = bB.position.clone(); sfx('tap'); await tween(900, (t) => { bA.position.lerpVectors(a0, V3(-2.6, 11.5, 0.5), t); bB.position.lerpVectors(b0, V3(2.6, 11.5, 0.5), t); line(V3(-2.6, TOP, -1), bA.position, threadA); line(V3(2.6, TOP, -1), bB.position, threadB); }); addNote('عندَ تقريبِ الصوف', 'انجذبَ البالونانِ نحوَ قطعةِ الصوف'); },
      q: [{ p: 'كيف أثّرتْ قطعةُ الصوفِ في البالونين؟', o: ['نقلتْ إليهما شحناتٍ سالبةً فأصبحتْ هي موجبةً فجذبتْهما', 'لم تؤثّر', 'دفعتْهما بعيدًا'], a: 0, ex: 'الشحناتُ المختلفةُ تتجاذب: الصوفُ موجبٌ والبالونانِ سالبان.' }] }
  ],
  concl: '<p><b>أستنتج:</b> دلكُ البالونِ بالصوفِ ينقلُ إليه شحناتٍ كهربائيّةً سالبة. البالونانِ المشحونانِ بشحناتٍ متشابهةٍ <b>يتنافران</b>، والصوفُ الذي أصبحَ موجبًا <b>يجذبُهما</b>؛ فالشحناتُ المختلفةُ تتجاذب. هذه هي الكهرباءُ الساكنة.</p>',
  more: 'أدلكُ بالونًا بالصوفِ وأقرّبُه من قصاصاتِ ورقٍ صغيرة. ماذا يحدث؟'
});
async function rub(b) { await carry(wool, [b.position.x * 0.6, b.position.y - 2.8, 2.4], [Math.PI / 2, 0, 0], { h: 3, ms: 700 }); for (let i = 0; i < 10; i++) { sfx('foil', 0.15); await moveTo(wool, [b.position.x * 0.6 + (i % 2 ? 1 : -1), b.position.y - 2.8, 2.4], 90, [Math.PI / 2, 0, 0]); }
  for (let i = 0; i < 8; i++) { const c = sign('−', '#1565c0'); const a = i / 8 * 6.28; c.userData = { b, o: V3(Math.cos(a) * 2.2, -2.8 + Math.sin(a) * 2.4, 2.4) }; scene.add(c); charges.push(c); } await carry(wool, [-16, 0.4, 10], [0, 0, 0], { h: 3, ms: 600 }); }
