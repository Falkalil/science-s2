// ===== كيف تحدثُ الأصوات؟ — العلوم · الصف الثالث · ف٢ · ص ١٤٧ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeRuler, makeBox, ac, tagAt } from '../../engine/ui.js';
let paper, ruler, box, band, hand, waves = [];
function tone(f, d, type = 'triangle', g = 0.25) { const c = ac(); if (!c) return; const o = c.createOscillator(), v = c.createGain(); o.type = type; o.frequency.value = f; v.gain.setValueAtTime(g, c.currentTime); v.gain.exponentialRampToValueAtTime(0.001, c.currentTime + d); o.connect(v).connect(c.destination); o.start(); o.stop(c.currentTime + d); }
function rustle(d) { const c = ac(); if (!c) return; const n = c.createBuffer(1, c.sampleRate * d, c.sampleRate), a = n.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * 0.3 * Math.abs(Math.sin(i / 900)); const s = c.createBufferSource(); s.buffer = n; s.connect(c.destination); s.start(); }
function ring(p) { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 40), new THREE.MeshBasicMaterial({ color: 0x80deea, transparent: true, opacity: 0.8 })); m.position.copy(p); scene.add(m); waves.push(m); tween(900, (t) => { m.scale.setScalar(1 + t * 6); m.material.opacity = 0.8 * (1 - t); }).then(() => scene.remove(m)); m.onBeforeRender = (r, s, cam) => m.quaternion.copy(cam.quaternion); }
startLab({
  short: 'الصوت والاهتزاز', title: 'كيف تحدثُ الأصوات؟', page: 147, grade: 'الثالث',
  materials: ['نظّارةٌ واقية', 'ورقة', 'مسطرةٌ بلاستيكيّة', 'رباطٌ مطّاطيّ', 'صندوقٌ من الكرتون'], safety: 'أرتدي النظّارةَ الواقيةَ عندَ شدِّ الرباطِ المطّاطيّ.',
  hyp: { lead: 'أحرّكُ الورقةَ والمسطرةَ والرباطَ المطّاطيّ.', q: 'أتوقّعُ أنّ الصوتَ يحدثُ عندما …', opts: [{ k: 'vib', t: 'تهتزُّ الأجسام' }, { k: 'still', t: 'تبقى الأجسامُ ساكنة' }], good: 'vib' },
  overview: [[0, 18, 34], [0, 4, 0]],
  build() { paper = new THREE.Mesh(new THREE.PlaneGeometry(6, 8, 10, 12), new THREE.MeshStandardMaterial({ color: 0xfaf8f0, side: THREE.DoubleSide, roughness: 0.85 })); paper.geometry.translate(0, -4, 0); paper.position.set(-14, 12, 2); paper.castShadow = true; scene.add(paper); paper.userData.base = paper.geometry.attributes.position.array.slice();
    ruler = makeRuler(14); ruler.position.set(2, 0.1, 4); scene.add(ruler);
    box = makeBox(8, 3, 6, '#c9a66b'); box.position.set(14, 1.5, 2); scene.add(box); blob(box, 5, 0.4, false); const hole = new THREE.Mesh(new THREE.CircleGeometry(1.6, 30), new THREE.MeshBasicMaterial({ color: 0x1a120a })); hole.rotation.x = -Math.PI / 2; hole.position.set(14, 3.02, 2); scene.add(hole);
    band = new THREE.Mesh(new THREE.TorusGeometry(1, 0.08, 6, 40), new THREE.MeshStandardMaterial({ color: 0xc62828 })); band.scale.set(4.1, 1, 1); band.rotation.x = Math.PI / 2; band.position.set(14, 3.1, 2); scene.add(band);
    hand = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshPhysicalMaterial({ color: 0xe0ac8a, roughness: 0.6 })); hand.scale.set(1.2, 0.8, 1); hand.position.set(-14, 12.6, 2); scene.add(hand); },
  steps: [
    { title: 'أهزُّ الورقة', hint: 'الورقة', target: () => paper, cam: [[-10, 12, 22], [-13, 8, 2]], text: 'ألاحظ: أمسكُ الورقةَ من إحدى زواياها، وأهزُّها بشدّة. ماذا حدث؟',
      async run() { rustle(1.6); const p = paper.geometry.attributes.position, b = paper.userData.base; await tween(1600, (t) => { for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(t * 60 + b[i * 3 + 1]) * 0.6 * (-b[i * 3 + 1] / 8)); p.needsUpdate = true; paper.rotation.z = Math.sin(t * 40) * 0.2; if (Math.random() < 0.2) ring(V3(-14, 8, 3)); }, (t) => t); paper.rotation.z = 0; for (let i = 0; i < p.count; i++) p.setZ(i, 0); p.needsUpdate = true; addNote('الورقة', 'اهتزّتْ وصدرَ عنها صوتُ خشخشة'); },
      q: [{ p: 'ماذا حدثَ عندما هززتُ الورقة؟', o: ['اهتزّتْ وصدرَ عنها صوت', 'لم يصدرْ صوت', 'تمزّقتْ'], a: 0, ex: 'اهتزازُ الورقةِ أحدثَ صوتًا.' }] },
    { title: 'أضربُ المسطرة', hint: 'المسطرة', target: () => ruler, cam: [[0, 12, 22], [4, 1, 3]], text: 'ألاحظ: أثبّتُ أحدَ طرفَي المسطرةِ على حافّةِ الطاولة، وأضربُ طرفَها الحرّ. ماذا يحدث؟',
      async run() { await moveTo(ruler, [2, 0.15, 4], 300); await moveTo(hand, [10, 2, 4], 600); sfx('tap'); tone(190, 1.4, 'sawtooth', 0.12); const r0 = ruler.rotation.z; await tween(1500, (t) => { ruler.rotation.z = Math.sin(t * 90) * 0.12 * (1 - t); if (Math.random() < 0.15) ring(V3(8, 1, 4)); }, (t) => t); ruler.rotation.z = r0; addNote('المسطرة', 'اهتزَّ طرفُها الحرُّ وصدرَ صوتُ طنين'); },
      q: [{ p: 'ماذا يحدثُ لطرفِ المسطرةِ الحرّ؟', o: ['يهتزُّ إلى أعلى وأسفلَ ويصدرُ صوتًا', 'يبقى ساكنًا', 'ينكسر'], a: 0, ex: 'المسطرةُ تهتزُّ فتُصدرُ صوتًا، ويتوقّفُ الصوتُ عندما يتوقّفُ الاهتزاز.' }] },
    { title: 'أضربُ الرباطَ المطّاطيّ', hint: 'الرباط المطاطي', target: () => band, cam: [[14, 12, 18], [14, 3, 2]], tip: 'أرتدي النظّارةَ الواقية.', text: 'ألاحظ: أشدُّ الرباطَ المطّاطيَّ على الصندوق، وأضربُه بإصبعي. ماذا يحدث؟',
      async run() { await moveTo(hand, [14, 5, 2.5], 700); sfx('tap'); tone(330, 1.6, 'triangle', 0.3); await tween(1600, (t) => { band.scale.y = 1 + Math.sin(t * 120) * 3 * (1 - t); if (Math.random() < 0.15) ring(V3(14, 4, 2)); }, (t) => t); band.scale.y = 1; addNote('الرباطُ المطّاطيّ', 'اهتزَّ وصدرَ صوتٌ كالوتر'); },
      q: [{ p: 'ماذا حدثَ عندما ضربتُ الرباطَ المطّاطيّ؟', o: ['اهتزَّ بسرعةٍ وصدرَ صوت', 'لم يتحرّك', 'انقطع'], a: 0, ex: 'الرباطُ المهتزُّ يُحدثُ صوتًا.' }] },
    { title: 'أستنتج', hint: 'الصندوق', target: () => box, cam: [[0, 18, 34], [0, 4, 0]], text: 'أستنتج: هل أستطيعُ إحداثَ صوتٍ بالورقةِ أو المسطرةِ أو المطّاطِ دونَ تحريكِها؟ كيف تحدثُ الأصوات؟', async run() { await wait(300); },
      q: [{ p: 'هل يحدثُ صوتٌ دونَ تحريكِ الأجسام؟', o: ['لا؛ لأنّ الصوتَ ينتجُ عن الاهتزاز', 'نعم دائمًا', 'نعم إذا نظرتُ إليها'], a: 0, ex: 'من دونِ الاهتزازِ لا يحدثُ صوت.' }, { p: 'كيف تحدثُ الأصوات؟', o: ['عندما تهتزُّ الأجسام', 'عندما تسخنُ الأجسام', 'عندما تتلوّنُ الأجسام'], a: 0, ex: 'تحدثُ الأصواتُ عندما تهتزُّ الأجسام.' }] }
  ],
  concl: '<p><b>أستنتج:</b> اهتزّتِ الورقةُ والمسطرةُ والرباطُ المطّاطيُّ فصدرَ عنها صوت. تحدثُ الأصواتُ عندما تهتزُّ الأجسام، ومن دونِ اهتزازٍ لا يحدثُ صوت.</p>',
  more: 'أضعُ يدي على حلقي وأنا أتكلّم. ماذا أشعر؟'
});
