// ===== كيف أقارنُ أحجامَ الأجرامِ في النظامِ الشمسيّ؟ — العلوم · الصف الرابع · ف٢ · ص ٥١ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBoard, drawTable, makeScissors, canvasTex, tagAt, AR } from '../../engine/ui.js';
let discs = [], board, sc; const D = [['القمر', 0.27, '#bdbdbd'], ['المرّيخ', 0.53, '#d84315'], ['الأرض', 1, '#1e88e5'], ['الزهرة', 0.95, '#fbc02d'], ['المشتري', 11.2, '#a1887f']];
const rows = [['الجرم', 'القطرُ مقارنةً بالأرض']].concat(D.map((d) => [d[0], AR(d[1]).replace('.', '٫')]));
function disc(n, r, col) { const tex = canvasTex(256, 256, (c, w, h) => { c.fillStyle = col; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 2, 0, 7); c.fill(); if (n === 'المشتري') for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.18)' : 'rgba(120,60,30,.2)'; c.fillRect(0, h * (0.1 + i * 0.09), w, h * 0.05); } c.fillStyle = '#fff'; c.font = `800 ${n === 'القمر' ? 60 : 44}px Tajawal`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, w / 2, h / 2); });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.12, 64), [new THREE.MeshStandardMaterial({ color: 0xdddddd }), new THREE.MeshStandardMaterial({ map: tex, transparent: true }), new THREE.MeshStandardMaterial({ color: 0xdddddd })]); m.castShadow = true; return m; }
startLab({
  short: 'أحجام الأجرام', title: 'كيف أقارنُ أحجامَ الأجرامِ في النظامِ الشمسيّ؟', page: 51, grade: 'الرابع',
  materials: ['ورقٌ مقوّى', 'مقصّ', 'فرجارٌ أو مسطرة', 'أقلام'], safety: 'أحذرُ وأنا أستعملُ المقصّ.',
  hyp: { lead: 'أصنعُ دوائرَ بأقطارٍ تناسبُ أحجامَ الأجرام.', q: 'أتوقّعُ أنّ أكبرَ هذه الأجرامِ هو …', opts: [{ k: 'jup', t: 'المشتري' }, { k: 'earth', t: 'الأرض' }, { k: 'moon', t: 'القمر' }], good: 'jup' },
  overview: [[0, 30, 30], [0, 0, 2]],
  build() { board = makeBoard(12, 8, (x, w, h) => drawTable(x, w, h, 'أقطارُ الأجرام', rows)); board.position.set(-20, 4.3, -10); board.rotation.y = 0.4; scene.add(board); sc = makeScissors(); sc.position.set(22, 0.3, 12); scene.add(sc); },
  steps: [
    { title: 'أستخدمُ الأرقام', hint: 'الجدول', target: () => board, cam: [[-12, 12, 14], [-18, 4, -8]], text: 'أستخدمُ الأرقام: أدرسُ الجدولَ وأقارنُ بينَ أقطارِ الأجرامِ السماويّة.', async run() { await wait(300); },
      q: [{ p: 'كم مرّةً تقريبًا قطرُ المشتري أكبرُ من قطرِ الأرض؟', o: ['١١ مرّةً تقريبًا', 'مرّتين', 'نصفُ قطرِ الأرض'], a: 0, ex: 'قطرُ المشتري يساوي ١١٫٢ ضعفَ قطرِ الأرض.' }] },
    { title: 'أقيسُ وأقصّ', hint: 'المقصّ', target: () => sc, cam: [[0, 30, 26], [0, 0, 2]], tip: 'أحذرُ وأنا أستعملُ المقصّ.', text: 'أقيس: أقصُّ دائرةً تمثّلُ الأرض، ثم دوائرَ أخرى بأقطارٍ مناسبةٍ للنسبِ في الجدول، وأكتبُ عليها أسماءَ الأجرام.',
      async run() { const E = 1.4; for (let i = 0; i < D.length; i++) { const [n, k, c] = D[i]; const r = E * k; const d = disc(n, r, c); d.position.set(i < 4 ? -14 + i * 6 : 14, 0.07, i < 4 ? 12 : -15); d.scale.setScalar(0.01); scene.add(d); discs.push(d); await moveTo(sc, [d.position.x + r, 0.6, d.position.z], 300); sfx('foil'); await tween(500, (t) => d.scale.setScalar(Math.max(0.01, t))); addNote(n, 'نصفُ قطرِ الدائرة ' + AR(r.toFixed(1)).replace('.', '٫') + ' سم'); } await moveTo(sc, [22, 0.3, 12], 400); } },
    { title: 'أصنّف: أرتّب', hint: 'الدوائر', target: () => discs[0], cam: [[0, 34, 22], [0, 0, 0]], text: 'أصنّف: أرتّبُ الأجرامَ بطريقةٍ تمكّنُني من المقارنةِ بينَها، من الأصغرِ إلى الأكبر.',
      async run() { const order = [0, 1, 3, 2]; let x = -22; for (const i of order) { const r = 1.4 * D[i][1]; x += r + 0.6; await carry(discs[i], [x, 0.07, 14], null, { h: 3, ms: 500 }); x += r; } tagAt('← الأصغر', [-20, 2.5, 18], { w: 4, h: 1.2, font: 60 }); tagAt('الأكبر: المشتري', [14, 3, 2], { w: 6, h: 1.4, color: '#6d4c41' }); },
      q: [{ p: 'كيف يمكنُ مقارنةُ أحجامِ أجرامٍ مختلفة؟', o: ['بنماذجَ بمقياسِ رسمٍ واحدٍ وترتيبِها من الأصغرِ إلى الأكبر', 'بالنظرِ إليها في السماءِ فقط', 'بوزنِ الورق'], a: 0, ex: 'النماذجُ بمقياسٍ واحدٍ تُظهرُ الفرقَ الحقيقيَّ بينَ الأحجام.' }] },
    { title: 'أستنتج', hint: 'القمر', target: () => discs[0], cam: [[0, 30, 26], [-4, 0, 6]], text: 'أستنتج: لماذا يبدو القمرُ أكبرَ من المرّيخِ في السماء؟ ولماذا تبدو الشمسُ أكبرَ وأشدَّ لمعانًا من أيِّ نجمٍ آخر؟', async run() { await wait(300); },
      q: [{ p: 'لماذا يبدو القمرُ أكبرَ من المرّيخِ في السماء مع أنّه أصغر؟', o: ['لأنّ القمرَ أقربُ إلينا كثيرًا', 'لأنّ القمرَ أكبرُ فعلًا', 'لأنّ المرّيخَ مظلم'], a: 0, ex: 'الأجسامُ القريبةُ تبدو أكبرَ من الأجسامِ البعيدة.' }, { p: 'لماذا تبدو الشمسُ أكبرَ من النجومِ الأخرى؟', o: ['لأنّها أقربُ النجومِ إلى الأرض', 'لأنّها أكبرُ نجمٍ في الكون', 'لأنّها تدورُ حولَ الأرض'], a: 0, ex: 'الشمسُ نجمٌ متوسّطُ الحجم، لكنّها أقربُ النجومِ إلينا.' }] }
  ],
  concl: '<p><b>أستنتج:</b> أقارنُ أحجامَ الأجرامِ بنماذجَ بمقياسِ رسمٍ واحد: المشتري أكبرُها بكثير، ثم الأرض والزهرة، ثم المرّيخ، والقمرُ أصغرُها. والأجرامُ القريبةُ تبدو أكبرَ ممّا هي عليه؛ لذلك يبدو القمرُ أكبرَ من المرّيخ، والشمسُ أكبرَ من النجومِ الأخرى.</p>',
  more: 'لو صنعتُ دائرةً للشمسِ بالمقياسِ نفسِه لكانَ قطرُها نحوَ ٣٫٥ مترًا! أقيسُ ذلك في الساحة.'
});
