// ===== كيف أقارنُ بينَ بعضِ الأشياءِ الصلبة؟ — العلوم · الصف الأول · ف٢ · ص ٣٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBalance, makeEraser, makePencil, makeWoodBlock, makeBall, makeBooks, tagAt, AR } from '../../engine/ui.js';
let bal, items = [], onPan = [];
async function clear() { await tween(400, (t) => bal.userData.tilt(bal.userData.a * (1 - t))); for (const o of onPan) await carry(o, o.userData.home, null, { h: 3, ms: 450 }); onPan = []; }
const W = { 'الكتاب': 300, 'المكعّب': 120, 'الكرة': 60, 'الممحاة': 20, 'القلم': 8 };
const wpos = (o) => o.getWorldPosition(new THREE.Vector3());
async function put(o, pan) { onPan.push(o); const p = wpos(bal.userData.pans[pan].slot); await carry(o, [p.x, p.y + o.userData.h, p.z], null, { h: 4, ms: 700 }); }
async function weigh(a, b) { const d = THREE.MathUtils.clamp((W[b.userData.n] - W[a.userData.n]) / 150, -1, 1) * 0.28; const a0 = bal.userData.a;
  await tween(900, (t) => { bal.userData.tilt(a0 + (d - a0) * t); [[a, 0], [b, 1]].forEach(([o, i]) => { const p = wpos(bal.userData.pans[i].slot); o.position.set(p.x, p.y + o.userData.h, p.z); }); }); sfx('clink'); }
startLab({
  short: 'الميزان ذو الكفّتين', title: 'كيف أقارنُ بينَ بعضِ الأشياءِ الصلبة؟', page: 39, grade: 'الأول',
  materials: ['أشياءُ مختلفةٌ من غرفةِ الصفّ', 'ميزانٌ ذو كفّتين'], safety: 'أضعُ الأشياءَ في الكفّتينِ برفق.',
  hyp: { lead: 'أضعُ شيئينِ في كفّتَي الميزان.', q: 'أتوقّعُ أنّ الكفّةَ التي فيها الشيءُ الأثقل …', opts: [{ k: 'down', t: 'تنزلُ إلى أسفل' }, { k: 'up', t: 'ترتفعُ إلى أعلى' }], good: 'down' },
  overview: [[0, 24, 40], [0, 6, 0]],
  build() { bal = makeBalance(); bal.position.set(0, 0, -2); scene.add(bal); blob(bal, 7, 0.4, false);
    const mk = [['الكتاب', makeBooks(1, 5, 6.5), 1.6], ['المكعّب', makeWoodBlock(2.6), 1.3], ['الكرة', makeBall(1.4, 0x43a047), 1.4], ['الممحاة', makeEraser(), 0.4], ['القلم', makePencil(0xf2c230, 6), 0.3]];
    mk.forEach(([n, o, h], i) => { o.userData.n = n; o.userData.h = n === 'الكتاب' ? 0 : h; o.position.set(-16 + i * 8, n === 'الكتاب' ? 0 : h, 12); if (n === 'القلم') o.rotation.set(0, 0, Math.PI / 2); o.userData.home = o.position.toArray(); scene.add(o); blob(o, 2.2, 0.4); items.push(o); }); },
  steps: [
    { title: 'أجمعُ خمسةَ أشياء', hint: 'الأشياء', target: () => items[2], cam: [[0, 20, 34], [0, 2, 8]], text: 'أجمعُ خمسةَ أشياءَ صلبةٍ من غرفةِ الصفّ: كتاب، مكعّب، كرة، ممحاة، قلم.', async run() { for (const o of items) { await moveTo(o, [o.position.x, o.position.y + 1.5, o.position.z], 200); sfx('tap'); await moveTo(o, [o.position.x, o.position.y - 1.5, o.position.z], 200); } } },
    { title: 'أقارنُ الخصائص', hint: 'الأشياء', target: () => items[0], cam: [[0, 20, 34], [0, 2, 8]], text: 'أقارنُ بينَ خصائصِ هذه الأشياء، ثم أرتّبُها بحسبِ خصائصِها.', async run() { await wait(300); },
      q: [{ p: 'ما الخصائصُ التي أرتّبُ بها الأشياء؟', o: ['اللونُ والشكلُ والحجمُ والملمس', 'اسمُ صاحبِها فقط', 'لا يمكنُ ترتيبُها'], a: 0, ex: 'يمكنُ ترتيبُ الأشياءِ حسبَ اللونِ أو الشكلِ أو الحجمِ أو الملمس.' }] },
    { title: 'أقيسُ بالميزان', hint: 'الميزان', target: () => bal, cam: [[0, 16, 30], [0, 8, 0]], text: 'أقيس: أضعُ الكتابَ في كفّةٍ والكرةَ في الكفّةِ الأخرى.',
      async run() { await put(items[0], 0); await put(items[2], 1); await weigh(items[0], items[2]); addNote('الكتاب مقابل الكرة', 'نزلتْ كفّةُ الكتاب؛ فالكتابُ أثقل'); },
      q: [{ p: 'أيُّهما أثقل؟', o: ['الكتاب؛ لأنّ كفّتَه نزلت', 'الكرة؛ لأنّ كفّتَها ارتفعت', 'متساويان'], a: 0, ex: 'الكفّةُ التي فيها الشيءُ الأثقلُ تنزلُ إلى أسفل.' }] },
    { title: 'أرتّبُ من الأثقلِ إلى الأخفّ', hint: 'الميزان', target: () => bal, cam: [[0, 16, 30], [0, 8, 0]], text: 'أكرّرُ المقارنةَ بالميزان، وأرتّبُ الأشياءَ من الأثقلِ إلى الأخفّ.',
      async run() { for (const [i, j] of [[1, 2], [1, 3], [3, 4]]) { await clear(); await put(items[i], 0); await put(items[j], 1); await weigh(items[i], items[j]); await wait(300); } await clear();
        for (let i = 0; i < items.length; i++) { const o = items[i]; o.userData.home = [-16 + i * 8, o.userData.h, 18]; await carry(o, o.userData.home, null, { h: 3, ms: 400 }); tagAt(AR(i + 1), [-16 + i * 8, 5.5, 18], { w: 1.6, h: 1.6 }); }
        addNote('الترتيب', 'الكتاب ← المكعّب ← الكرة ← الممحاة ← القلم'); },
      q: [{ p: 'ما أخفُّ هذه الأشياء؟', o: ['القلم', 'الكتاب', 'المكعّب'], a: 0, ex: 'القلمُ أخفُّ الأشياء، والكتابُ أثقلُها.' }] },
    { title: 'أصنّف', hint: 'الأشياء', target: () => items[1], cam: [[0, 18, 34], [0, 2, 12]], text: 'أصنّف: ما الخصائصُ الأخرى التي أراها في هذه الأشياء؟', async run() { await wait(300); },
      q: [{ p: 'ما الخاصيّةُ التي قسناها بالميزان؟', o: ['الثقل (الكتلة)', 'اللون', 'الطول'], a: 0, ex: 'الميزانُ ذو الكفّتينِ يقارنُ بينَ ثقلِ الأشياء.' }] }
  ],
  concl: '<p><b>أستنتج:</b> الكفّةُ التي فيها الشيءُ الأثقلُ تنزلُ إلى أسفل. رتّبتُ الأشياءَ من الأثقلِ إلى الأخفّ: الكتاب، المكعّب، الكرة، الممحاة، القلم. ولها خصائصُ أخرى مثلُ اللونِ والشكلِ والحجمِ والملمس.</p>',
  more: 'أرتّبُ الأشياءَ نفسَها حسبَ الطولِ باستخدامِ المسطرة.'
});
