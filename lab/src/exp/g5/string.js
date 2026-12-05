// ===== كيف يعتمدُ الصوتُ على طريقةِ ضربِ الوتر؟ — العلوم · الصف الخامس · ف٢ · ص ١٥٥ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeCup, makeRuler, ac, lab, AR } from '../../engine/ui.js';
let cup, ruler, str, finger, amp = 0, waves = [];
function pluck(gain) { const c = ac(); if (!c) return; const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = 220; o2.type = 'sine'; o2.frequency.value = 440; g.gain.setValueAtTime(gain, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 1.8); o.connect(g); o2.connect(g); g.connect(c.destination); o.start(); o2.start(); o.stop(c.currentTime + 1.8); o2.stop(c.currentTime + 1.8); }
function ring(p, k) { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05 + 0.05 * k, 6, 40), new THREE.MeshBasicMaterial({ color: 0x80deea, transparent: true, opacity: 0.4 + 0.5 * k })); m.position.copy(p); scene.add(m); m.onBeforeRender = (r, s, cam) => m.quaternion.copy(cam.quaternion); tween(1000, (t) => { m.scale.setScalar(1 + t * (4 + 6 * k)); m.material.opacity = (0.4 + 0.5 * k) * (1 - t); }).then(() => scene.remove(m)); }
startLab({
  short: 'الوتر والصوت', title: 'كيف يعتمدُ الصوتُ على طريقةِ ضربِ الوتر؟', page: 155, grade: 'الخامس',
  materials: ['كأسٌ ورقيّة', 'وترٌ مطّاطيّ', 'عودُ أسنان', 'مسطرة', 'لاصق', 'نظّارةٌ واقية'], safety: 'أرتدي النظّارةَ الواقيةَ، ولا أشدُّ الوترَ بقوّةٍ كبيرة.',
  hyp: { lead: 'أضربُ الوترَ برفقٍ ثم بقوّة.', q: 'أتوقّعُ أنّني عندما أضربُ الوترَ بقوّةٍ يصبحُ الصوت …', opts: [{ k: 'loud', t: 'أعلى (أقوى)' }, { k: 'soft', t: 'أضعف' }, { k: 'same', t: 'كما هو' }], good: 'loud' },
  overview: [[0, 14, 26], [0, 6, 0]],
  build() { cup = makeCup(2.6, 5.5, 0xfafafa); cup.rotation.x = Math.PI; cup.position.set(0, 5.5, 0); scene.add(cup); blob(cup, 3, 0.4, false);
    ruler = makeRuler(14); ruler.rotation.z = Math.PI / 2; ruler.position.set(2.2, 12, 0); scene.add(ruler);
    const sg = new THREE.CylinderGeometry(0.07, 0.07, 1, 6); str = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0xc62828 })); str.visible = false; scene.add(str);
    finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 1.6, 4, 10), new THREE.MeshPhysicalMaterial({ color: 0xe0ac8a, roughness: 0.6 })); finger.rotation.z = Math.PI / 2; finger.position.set(8, 12, 0); scene.add(finger);
    lab.hooks.push((dt, T) => { if (!str.visible) return; amp *= Math.exp(-dt * 1.6); const top = V3(1.6, 18.5, 0), bot = V3(0, 5.6, 0); const mid = top.clone().lerp(bot, 0.5); mid.x += Math.sin(T * 60) * amp; const d1 = mid.clone().sub(top); str.position.copy(top).add(bot).multiplyScalar(0.5); str.position.x += Math.sin(T * 60) * amp * 0.5; str.scale.set(1 + amp * 4, top.distanceTo(bot), 1 + amp * 4); str.lookAt(bot); str.rotateX(Math.PI / 2); cup.rotation.z = Math.sin(T * 60) * amp * 0.02; }); },
  steps: [
    { title: 'أصنعُ الآلة', hint: 'الكأس', target: () => cup, cam: [[0, 14, 24], [0, 9, 0]], tip: 'أرتدي النظّارةَ الواقية.', text: 'أعملُ ثقبًا صغيرًا في أسفلِ الكأس، وأربطُ طرفَ الوترِ بعودِ الأسنانِ داخلَ الكأس، وأربطُ الطرفَ الآخرَ بالمسطرةِ المثبّتةِ بالكأس.', async run() { str.visible = true; sfx('tap'); await wait(400); } },
    { title: 'أضربُ الوتر', hint: 'الوتر', target: () => str, cam: [[2, 12, 18], [1, 11, 0]], text: 'ألاحظ: أمسكُ الكأسَ وأضربُ الوتر. ماذا أسمعُ وألاحظ؟', async run() { await moveTo(finger, [1.6, 12, 0], 500); amp = 0.35; pluck(0.18); for (let i = 0; i < 3; i++) { ring(V3(0, 4, 0), 0.4); await wait(300); } await moveTo(finger, [8, 12, 0], 400); addNote('عندَ ضربِ الوتر', 'اهتزَّ الوترُ وصدرَ صوت، واهتزّتِ الكأسُ معه') ; },
      q: [{ p: 'ما الذي يُحدثُ الصوت؟', o: ['اهتزازُ الوترِ الذي يهزُّ الكأسَ والهواء', 'لونُ الوتر', 'طولُ المسطرةِ فقط'], a: 0, ex: 'الوترُ يهتزُّ فيهزُّ جزيئاتِ الهواءِ والكأس، فتنتقلُ الاهتزازاتُ إلى أذني.' }] },
    { title: 'برفقٍ ثم بقوّة', hint: 'الوتر', target: () => str, cam: [[2, 12, 18], [1, 11, 0]], text: 'أضربُ الوترَ برفقٍ ثم بقوّة، وأسجّلُ كيف تغيّرَ الصوت.',
      async run() { for (const [k, g, n] of [[0.15, 0.05, 'برفق'], [0.7, 0.4, 'بقوّة']]) { await moveTo(finger, [1.6 + k * 2, 12, 0], 400); amp = k; pluck(g); for (let i = 0; i < 3; i++) { ring(V3(0, 4, 0), k); await wait(300); } await moveTo(finger, [8, 12, 0], 400); addNote('الضربُ ' + n, n === 'بقوّة' ? 'اهتزازٌ واسعٌ وصوتٌ أعلى' : 'اهتزازٌ صغيرٌ وصوتٌ منخفض'); await wait(900); } },
      q: [{ p: 'كيف تغيّرَ الصوتُ عندما ضربتُ الوترَ بقوّة؟', o: ['أصبحَ أعلى؛ لأنّ الوترَ اهتزَّ بطاقةٍ أكبر', 'أصبحَ أضعف', 'لم يتغيّر'], a: 0, ex: 'الضربُ بقوّةٍ يعطي الوترَ طاقةً أكبرَ فيهتزُّ اهتزازًا أوسعَ ويعلو الصوت.' }] }
  ],
  concl: '<p><b>أستنتج:</b> يحدثُ الصوتُ عندما يهتزُّ الوتر، فيهزُّ الكأسَ والهواءَ وتنتقلُ الاهتزازاتُ إلى الأذن. وكلّما ضربتُ الوترَ بقوّةٍ أكبرَ اهتزَّ بطاقةٍ أكبر، فأصبحَ <b>الصوتُ أعلى</b>.</p>',
  more: 'أشدُّ الوترَ أكثرَ ثم أضربُه. هل تتغيّرُ درجةُ الصوت (حدّتُه)؟'
});
