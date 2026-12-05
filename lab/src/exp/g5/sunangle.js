// ===== كيف تؤثّرُ زاويةُ ميلِ أشعّةِ الشمسِ في درجاتِ الحرارة؟ — العلوم · الصف الخامس · ف٢ · ص ١١ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeThermo, makeBoard, drawTable, makeScissors, makeBeam, lapse, sun, tagAt, AR } from '../../engine/ui.js';
let units = [], board, sc, rays = []; const ANG = [90, 45, 20]; const rows = [['الدقيقة', '٩٠°', '٤٥°', '٢٠°'], ['٠', '…', '…', '…'], ['٢', '…', '…', '…'], ['٤', '…', '…', '…'], ['٦', '…', '…', '…']];
const T = (deg, m) => 24 + (m / 6) * [14, 9, 4][ANG.indexOf(deg)];
function unit(x) { const g = new THREE.Group(); const card = new THREE.Mesh(new THREE.BoxGeometry(6, 0.25, 8), new THREE.MeshStandardMaterial({ color: 0xc9a66b, roughness: 0.9 })); g.add(card); const blk = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.06, 7.8), new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.7 })); blk.position.y = 0.16; g.add(blk);
  const th = makeThermo(6.5); th.rotation.x = -Math.PI / 2; th.position.set(0, 0.35, 3.4); th.userData.set(22); g.add(th); g.userData.th = th; g.position.set(x, 0, 2); scene.add(g); return g; }
startLab({
  short: 'زاوية أشعّة الشمس', title: 'كيف تؤثّرُ زاويةُ ميلِ أشعّةِ الشمسِ في درجاتِ الحرارة؟', page: 11, grade: 'الخامس',
  materials: ['ثلاثةُ مقاييسِ حرارة', 'ثلاثُ أوراقٍ مقوّاةٍ سوداء', 'أوراقُ كرتون', 'لاصق', 'مقصّ', 'منقلة'], safety: 'لا أنظرُ إلى الشمسِ مباشرة، وأحذرُ عندَ استعمالِ المقصّ.',
  hyp: { lead: 'أضعُ ثلاثةَ مقاييسَ تحتَ أشعّةِ الشمسِ بزوايا مختلفة.', q: 'أتوقّعُ أنّ درجةَ الحرارةِ ترتفعُ أكثرَ عندما تسقطُ الأشعّةُ …', opts: [{ k: 'perp', t: 'عموديّةً (زاويةُ ٩٠°)' }, { k: 'slant', t: 'مائلةً جدًّا (زاويةُ ٢٠°)' }, { k: 'same', t: 'لا تؤثّرُ الزاوية' }], good: 'perp' },
  overview: [[0, 22, 34], [0, 3, 0]],
  build() { units = [-11, 0, 11].map(unit); sc = makeScissors(); sc.position.set(20, 0.3, 12); scene.add(sc);
    board = makeBoard(13, 8.5, (x, w, h) => drawTable(x, w, h, 'درجةُ الحرارة (°س)', rows)); board.position.set(-22, 4.5, -8); board.rotation.y = 0.45; scene.add(board); },
  steps: [
    { title: 'أجهّزُ الأوراق', hint: 'المقصّ', target: () => sc, cam: [[0, 18, 26], [0, 1, 2]], tip: 'أحذرُ عندَ استعمالِ المقصّ.', text: 'أعملُ شقًّا بالمقصِّ في وسطِ كلِّ ورقةٍ سوداء، وأثبّتُها فوقَ الكرتون، وأضعُ مستودعَ المقياسِ بينَهما.',
      async run() { for (const u of units) { await moveTo(sc, [u.position.x, 0.8, 3], 350); sfx('foil'); } await moveTo(sc, [20, 0.3, 12], 400); } },
    { title: 'أضعُها في الظلّ', hint: 'المقاييس', target: () => units[1], cam: [[0, 18, 26], [0, 1, 2]], text: 'أضعُ المقاييسَ في الظلِّ حتى تتساوى درجاتُها، وأسجّلُ درجةَ الحرارة.',
      async run() { await tween(900, (t) => units.forEach((u) => u.userData.th.userData.set(22 + 2 * t))); for (let j = 1; j <= 3; j++) rows[1][j] = AR(24); board.userData.redraw(); addNote('في الظلّ', '٢٤°س في المقاييسِ الثلاثة'); } },
    { title: 'أضعُها في الشمسِ بزوايا مختلفة', hint: 'المقاييس', target: () => units[0], cam: [[0, 24, 30], [0, 3, 0]], text: 'أضعُ المقاييسَ تحتَ أشعّةِ الشمسِ بزوايا مختلفة: ٩٠° و٤٥° و٢٠° (لا أنظرُ إلى الشمسِ مباشرة).',
      async run() { for (let i = 0; i < 3; i++) { const u = units[i]; await moveTo(u, [u.position.x, 4, 2], 700, [-(90 - ANG[i]) * Math.PI / 180, 0, 0]); tagAt(AR(ANG[i]) + '°', [u.position.x, 10, 2], { w: 2.6, h: 1.3 }); }
        units.forEach((u) => { u.updateMatrixWorld(); for (let k = 0; k < 5; k++) { const p = u.localToWorld(V3(-2 + k, 0.2, -2)); const b = makeBeam(p.clone().add(V3(0, 14, 0)), p, 0xffe082, 0.06); b.material.opacity = 0.35; scene.add(b); rays.push(b); } }); sfx('click'); } },
    { title: 'أسجّلُ البيانات', hint: 'الجدول', target: () => board, cam: [[-10, 16, 26], [-12, 4, -2]], text: 'أسجّلُ البيانات: أسجّلُ درجاتِ الحرارةِ كلَّ دقيقتين.',
      async run() { let last = 0; await lapse(6000, (t) => 'الدقيقة ' + AR(Math.round(t * 6)), (t) => { const m = t * 6; units.forEach((u, i) => u.userData.th.userData.set(T(ANG[i], m))); const r = Math.floor(m / 2); if (r > last && r <= 3) { last = r; for (let j = 1; j <= 3; j++) rows[r + 1][j] = AR(Math.round(T(ANG[j - 1], r * 2))); board.userData.redraw(); sfx('click'); } });
        ANG.forEach((a, i) => addNote('زاوية ' + AR(a) + '°', 'ارتفعتْ من ٢٤° إلى ' + AR(Math.round(T(a, 6))) + '°')); },
      q: [{ p: 'ما المتغيّرُ المستقلُّ والمتغيّرُ التابعُ في هذه التجربة؟', o: ['المستقلّ: زاويةُ سقوطِ الأشعّة، والتابع: درجةُ الحرارة', 'المستقلّ: درجةُ الحرارة، والتابع: الزاوية', 'لا يوجدُ متغيّرات'], a: 0, ex: 'غيّرتُ الزاويةَ (مستقلّ) وقستُ درجةَ الحرارةِ الناتجة (تابع).' }, { p: 'في أيِّ المقاييسِ ارتفعتْ درجةُ الحرارةِ أكثر؟', o: ['الذي سقطتْ عليه الأشعّةُ عموديّةً (٩٠°)؛ لأنّ الطاقةَ تتركّزُ في مساحةٍ أصغر', 'الذي سقطتْ عليه الأشعّةُ بزاويةِ ٢٠°', 'ارتفعتْ بالتساوي'], a: 0, ex: 'الأشعّةُ العموديّةُ تتركّزُ في مساحةٍ صغيرةٍ فتسخّنُها أكثر.' }] }
  ],
  concl: '<p><b>أستنتج:</b> كلّما كانتْ أشعّةُ الشمسِ أقربَ إلى العموديّةِ ارتفعتْ درجةُ الحرارةِ أكثر؛ لأنّ الطاقةَ تتركّزُ في مساحةٍ أصغر. ولهذا يكونُ الصيفُ (أشعّةٌ أقربُ إلى العموديّة) أحرَّ من الشتاء (أشعّةٌ مائلة).</p>',
  more: 'أكرّرُ التجربةَ صباحًا وظهرًا. متى ترتفعُ الحرارةُ أكثر؟ لماذا؟'
});
