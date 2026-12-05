// ===== ما الذي يستطيعُ المغناطيسُ جذبَه؟ — العلوم · الصف الثاني · ف٢ · ص ١١٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeMagnet, makePencil, makeString, makeClip, makeCoin, makeNail, makeEraser, makeWoodBlock, canvasTex, noise, R } from '../../engine/ui.js';
let bag, mag, pen, thread, items = [], stuck = [];
const D = [['مشبكُ ورق', () => makeClip(), true], ['مسمار', () => makeNail(2.6), true], ['ممحاة', () => makeEraser(0x90caf9), false], ['قطعةُ خشب', () => makeWoodBlock(1.2), false], ['قطعةُ نقودٍ نحاسيّة', () => makeCoin(0.7, 0xb87333), false], ['دبّوس', () => makeNail(1.4), true]];
startLab({
  short: 'جذب المغناطيس', title: 'ما الذي يستطيعُ المغناطيسُ جذبَه؟', page: 119, grade: 'الثاني',
  materials: ['أجسامٌ صغيرة', 'كيسٌ ورقيّ', 'خيط', 'قلمُ رصاص', 'مغناطيس'], safety: 'أبقي المغناطيسَ بعيدًا عن الأجهزةِ الإلكترونيّة.',
  hyp: { lead: 'أستعملُ مغناطيسًا لسحبِ أجسامٍ من كيسٍ ورقيّ.', q: 'أتوقّعُ أنّ المغناطيسَ يجذبُ …', opts: [{ k: 'iron', t: 'الأجسامَ المصنوعةَ من الحديدِ فقط' }, { k: 'all', t: 'كلَّ الأجسام' }, { k: 'none', t: 'لا يجذبُ شيئًا وهي داخلَ الكيس' }], good: 'iron' },
  overview: [[0, 22, 34], [0, 4, 2]],
  build() { const tx = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#b98b55'; c.fillRect(0, 0, w, h); noise(c, w, h, 3000, '#7a5a30', 0.05, 0.2, 1, 2); for (let i = 0; i < 8; i++) { c.strokeStyle = 'rgba(80,50,20,.2)'; c.beginPath(); c.moveTo(R(0, w), 0); c.lineTo(R(0, w), h); c.stroke(); } });
    bag = new THREE.Mesh(new THREE.BoxGeometry(8, 9, 5, 4, 4, 4), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.95, side: THREE.DoubleSide, transparent: true, opacity: 1 })); bag.position.set(0, 4.5, 0); bag.castShadow = true; scene.add(bag); blob(bag, 5, 0.4, false);
    D.forEach(([n, f], i) => { const o = f(); o.position.set(-14 + i * 5.6, 0.5, 13); scene.add(o); blob(o, 1.5, 0.35); o.userData.n = n; items.push(o); });
    pen = makePencil(0xf2c230, 9); pen.position.set(18, 0.4, 4); scene.add(pen); mag = makeMagnet('bar', 4); mag.position.set(18, 0.6, -2); mag.rotation.z = 0; scene.add(mag); },
  steps: [
    { title: 'أتوقّع', hint: 'الأجسام', target: () => items[0], cam: [[0, 18, 28], [0, 1, 10]], text: 'أتوقّع: أضعُ الأجسامَ في الكيسِ الورقيّ. أيُّ هذه الأجسامِ سيلتصقُ بالمغناطيس؟',
      async run() { for (const o of items) { await carry(o, [R(-2, 2), 2 + R(0, 2), R(-1, 1)], null, { h: 10, ms: 520 }); sfx('tap'); } await tween(300, (t) => bag.material.opacity = 1); },
      q: [{ p: 'أيُّ الأجسامِ أتوقّعُ أن يجذبَها المغناطيس؟', o: ['المشبكُ والمسمارُ والدبّوس', 'الممحاةُ والخشب', 'كلُّها'], a: 0, ex: 'المغناطيسُ يجذبُ الأجسامَ المصنوعةَ من الحديد.' }] },
    { title: 'أربطُ المغناطيس', hint: 'المغناطيس', target: () => mag, cam: [[10, 18, 24], [10, 4, 0]], text: 'أربطُ طرفَ الخيطِ حولَ قلمِ الرصاص، ثم أربطُ المغناطيسَ في الطرفِ الآخرِ للخيط.',
      async run() { await carry(pen, [0, 18, 0], [0, 0, 0], { h: 4, ms: 800 }); await carry(mag, [0, 11, 0], [0, 0, 0], { h: 6, ms: 800 }); thread = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 6), new THREE.MeshStandardMaterial({ color: 0xf4efe2 })); scene.add(thread);
        const sync = () => { const a = pen.position, b = mag.position; thread.position.set((a.x + b.x) / 2, (a.y + b.y + 0.6) / 2, (a.z + b.z) / 2); thread.scale.y = Math.max(0.1, a.y - b.y - 0.6); }; sync(); mag.userData.sync = sync; sfx('tap'); } },
    { title: 'أسحبُ الأجسام', hint: 'الكيس', target: () => bag, cam: [[0, 16, 26], [0, 6, 0]], text: 'أستعملُ المغناطيسَ لسحبِ الأجسامِ من الكيسِ الورقيّ.',
      async run() { await tween(400, (t) => bag.material.opacity = 1 - 0.6 * t); bag.material.depthWrite = false; for (let k = 0; k < 2; k++) { await tween(900, (t) => { pen.position.y = 18 - 11 * t; mag.position.y = 11 - 8.8 * t; mag.userData.sync(); });
          items.forEach((o, i) => { if (D[i][2] && !stuck.includes(o)) { stuck.push(o); o.userData.off = V3(-1.4 + stuck.length * 0.7, -0.9, R(-0.5, 0.5)); sfx('clink'); } }); await tween(900, (t) => { pen.position.y = 7 + 11 * t; mag.position.y = 2.2 + 11 * t; mag.userData.sync(); stuck.forEach((o) => o.position.copy(mag.position).add(o.userData.off)); }); }
        await moveTo(bag, [0, 4.5, 0], 1); addNote('التصقتْ بالمغناطيس', 'مشبكُ الورق، المسمار، الدبّوس'); addNote('لم تلتصق', 'الممحاة، قطعةُ الخشب، قطعةُ النقودِ النحاسيّة'); },
      q: [{ p: 'أيُّ الأجسامِ التصقتْ بالمغناطيس؟', o: ['المصنوعةُ من الحديد: المشبكُ والمسمارُ والدبّوس', 'الممحاةُ وقطعةُ الخشب', 'قطعةُ النقودِ النحاسيّة'], a: 0, ex: 'المغناطيسُ يجذبُ الأجسامَ المصنوعةَ من الحديد.' }, { p: 'هل جذبَ المغناطيسُ الأجسامَ وهي داخلَ الكيسِ الورقيّ؟', o: ['نعم؛ يمكنُه الجذبُ في وجودِ بعضِ الحواجز', 'لا؛ الكيسُ يمنعُ الجذبَ تمامًا', 'جذبَ الكيسَ نفسَه'], a: 0, ex: 'قوّةُ المغناطيسِ تنفذُ عبرَ الورقِ فتجذبُ الأجسامَ الحديديّة.' }] }
  ],
  concl: '<p><b>أستنتج:</b> المغناطيسُ يجذبُ الأجسامَ المصنوعةَ من الحديد، مثلَ المشابكِ والمساميرِ والدبابيس، ولا يجذبُ الخشبَ أو المطّاطَ أو النحاس. ويستطيعُ أن يجذبَها حتّى من خلالِ الكيسِ الورقيّ.</p>',
  more: 'أجرّبُ: هل يجذبُ المغناطيسُ مشبكًا موضوعًا خلفَ كتابٍ سميك؟'
});
