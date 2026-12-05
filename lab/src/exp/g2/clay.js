// ===== كيف أغيّرُ الصلصال؟ — العلوم · الصف الثاني · ف٢ · ص ٨٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBalance, makeClay, steel, choose } from '../../engine/ui.js';
let bal, A, B, knife, halves = [];
const wpos = (o) => o.getWorldPosition(new THREE.Vector3());
const onPan = (o, i, lift) => { const p = wpos(bal.userData.pans[i].slot); o.position.set(p.x, p.y + lift, p.z); };
async function settle(a) { const a0 = bal.userData.a; await tween(900, (t) => { bal.userData.tilt(a0 + (a - a0) * t); onPan(A, 0, A.userData.lift); onPan(B, 1, B.userData.lift); }); sfx('clink'); }
startLab({
  short: 'تغيير الصلصال', title: 'كيف أغيّرُ الصلصال؟', page: 83, grade: 'الثاني',
  materials: ['صلصال', 'ميزانٌ ذو كفّتين', 'سكّينٌ بلاستيكيّة'], safety: 'أحذر! أستعملُ السكّينَ البلاستيكيّةَ بعيدًا عن يدي.',
  hyp: { lead: 'أغيّرُ شكلَ قطعةِ صلصالٍ ثم أزنُها.', q: 'أتوقّعُ أنّ كتلةَ الصلصالِ بعدَ تغييرِ شكلِه …', opts: [{ k: 'same', t: 'تبقى كما هي' }, { k: 'more', t: 'تزداد' }, { k: 'less', t: 'تقلّ' }], good: 'same' },
  overview: [[0, 22, 34], [0, 6, 0]],
  build() { bal = makeBalance(); bal.position.set(0, 0, -2); scene.add(bal); blob(bal, 7, 0.4, false);
    A = makeClay(0x2e9e5b, 1.8); B = makeClay(0x2e9e5b, 1.8); [A, B].forEach((c, i) => { c.scale.set(1.4, 0.8, 1); c.userData.lift = 1.4; c.position.set(-6 + i * 12, 1.4, 12); scene.add(c); blob(c, 2.5, 0.4); });
    knife = new THREE.Group(); const bl = new THREE.Mesh(new THREE.BoxGeometry(5, 0.9, 0.08), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.3 })); bl.position.x = 2.5; knife.add(bl); const hd = new THREE.Mesh(new THREE.BoxGeometry(3, 0.7, 0.5), new THREE.MeshStandardMaterial({ color: 0x1e88e5 })); hd.position.x = -1.5; knife.add(hd); knife.position.set(18, 0.5, 10); knife.rotation.x = Math.PI / 2; scene.add(knife); },
  steps: [
    { title: 'أختارُ قطعتينِ متساويتين', hint: 'الميزان', target: () => bal, cam: [[0, 16, 30], [0, 8, 0]], text: 'أختارُ قطعتَي صلصالٍ متساويتينِ في الكتلة. أستخدمُ الميزانَ ذا الكفّتينِ لأتأكّدَ من ذلك.',
      async run() { for (const [c, i] of [[A, 0], [B, 1]]) { const p = wpos(bal.userData.pans[i].slot); await carry(c, [p.x, p.y + c.userData.lift, p.z], null, { h: 4, ms: 700 }); sfx('tap'); } await settle(0); addNote('قبلَ التشكيل', 'الكفّتانِ متوازنتان؛ القطعتانِ متساويتانِ في الكتلة'); },
      q: [{ p: 'كيف عرفتُ أنّ القطعتينِ متساويتانِ في الكتلة؟', o: ['توازنتْ كفّتا الميزان', 'نزلتْ إحدى الكفّتين', 'لونُهما واحد'], a: 0, ex: 'عندما تتوازنُ الكفّتانِ تكونُ الكتلتانِ متساويتين.' }] },
    { title: 'أشكّلُ كرة', hint: 'قطعة الصلصال', target: () => A, cam: [[-8, 12, 20], [-8, 4, 6]], text: 'أضغطُ إحدى قطعتَي الصلصالِ لأشكّلَ منها كرة، ثم أصفُ خواصَّها.',
      async run() { await carry(A, [-8, 1.8, 10], null, { h: 3, ms: 700 }); sfx('tap'); await tween(1200, (t) => { A.scale.set(1.4 - 0.4 * t, 0.8 + 0.2 * t, 1); A.rotation.y = t * 6; }); A.userData.lift = 1.8; addNote('الكرة', 'ليّنةٌ خضراءُ مستديرة، وما زالتْ صلصالًا'); } },
    { title: 'أتوقّعُ وأزن', hint: 'الكرة', target: () => A, cam: [[0, 16, 30], [0, 8, 0]], text: 'أتوقّع: هل تغيّرتْ كتلةُ الصلصالِ بعدَ تشكيلِه؟ أضعُها في الميزانِ لأعرفَ ذلك.',
      async run() { const p = wpos(bal.userData.pans[0].slot); await carry(A, [p.x, p.y + A.userData.lift, p.z], null, { h: 4, ms: 700 }); await settle(0.06); await settle(0); addNote('بعدَ التشكيل', 'بقيتِ الكفّتانِ متوازنتين؛ لم تتغيّرِ الكتلة'); },
      q: [{ p: 'هل تغيّرتْ كتلةُ الصلصالِ بعدَ تشكيلِه كرة؟', o: ['لا؛ بقيتِ الكفّتانِ متوازنتين', 'نعم؛ زادتْ', 'نعم؛ قلّتْ'], a: 0, ex: 'تغيّرَ الشكلُ فقط، وبقيتِ الكتلةُ كما هي.' }] },
    { title: 'أقسمُ الكرة', hint: 'السكّين البلاستيكية', target: () => knife, cam: [[-8, 12, 20], [-8, 4, 6]], tip: 'أستعملُ السكّينَ البلاستيكيّةَ بحذر.', text: 'أحذر! أقسمُ كرةَ الصلصالِ نصفينِ بسكّينٍ بلاستيكيّة، وأكوّنُ منهما شكلين.',
      async run() { await carry(A, [-8, 1.8, 10], null, { h: 3, ms: 600 }); await carry(knife, [-10.5, 5, 10], [0, 0, 0], { h: 3, ms: 700 }); await moveTo(knife, [-10.5, 0.4, 10], 500); sfx('foil');
        A.visible = false; halves = [-1, 1].map((s) => { const h = makeClay(0x2e9e5b, 1.4); h.position.set(-8 + s * 0.4, 1.3, 10); scene.add(h); return h; }); await moveTo(knife, [18, 0.5, 10], 600, [Math.PI / 2, 0, 0]);
        const c = await choose('أيَّ شكلينِ أكوّن؟', ['أفعى وقرص', 'مكعّبٌ وهرم']); await Promise.all([tween(900, (t) => halves[0].scale.set(1 + (c ? 0 : 2.2) * t, 1 - 0.5 * t, 1 - (c ? 0 : 0.5) * t)), tween(900, (t) => halves[1].scale.set(1 + 0.6 * t, 1 - 0.65 * t, 1 + 0.6 * t)), moveTo(halves[0], [-12, 1, 10], 900), moveTo(halves[1], [-4, 0.8, 10], 900)]);
        addNote('بعدَ التقسيم', 'صارَ لديّ شكلانِ جديدانِ من الصلصالِ نفسِه'); } },
    { title: 'أستخلصُ النتائج', hint: 'الصلصال', target: () => halves[0], cam: [[0, 18, 30], [-2, 4, 4]], text: 'أستخلصُ النتائج: كيف غيّرتُ الصلصال؟', async run() { await wait(300); },
      q: [{ p: 'كيف غيّرتُ الصلصال؟', o: ['غيّرتُ شكلَه بالضغطِ والتقسيم، وبقيَ صلصالًا', 'صارَ مادّةً جديدة', 'لم يتغيّرْ شكلُه'], a: 0, ex: 'غيّرتُ شكلَ الصلصال، وبقيَ له الخواصُّ نفسُها؛ وهذا تغيّرٌ فيزيائيّ.' }] }
  ],
  concl: '<p><b>أستنتج:</b> غيّرتُ شكلَ الصلصالِ بالضغطِ والتقسيم، وبقيتْ كتلتُه كما هي، وبقيَ صلصالًا له الخواصُّ نفسُها. هذا تغيّرٌ فيزيائيّ.</p>',
  more: 'أزنُ الشكلينِ معًا في كفّةٍ والقطعةَ الأخرى في الكفّةِ الثانية. هل تتوازنان؟'
});
