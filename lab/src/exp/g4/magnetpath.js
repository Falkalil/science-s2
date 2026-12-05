// ===== كيف يغيّرُ المغناطيسُ اتّجاهَ حركةِ الكرة؟ — العلوم · الصف الرابع · ف٢ · ص ١٢٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBooks, makeMagnet, makeBall, makeSheet, steel, lab } from '../../engine/ui.js';
let books, board, ball, mag, paper, paths = []; const L = 26, H = 4.86, W = 10; const ang = Math.asin(H / L), run = Math.sqrt(L * L - H * H);
function onPlane(u, v) { return V3(-run / 2 + u * run, H * (1 - u) + 0.75, v); }
function sim(mz) { const pts = []; let u = 0, v = 0, vu = 0, vv = 0; for (let i = 0; i < 400 && u < 1; i++) { const p = onPlane(u, v); pts.push(p); let fv = 0; if (mz !== null) { const dz = mz - v, dx = (onPlane(u, 0).x - mag.position.x); const d2 = dz * dz + dx * dx + 1; fv = 60 * dz / Math.pow(d2, 1.5); } vu += 0.0009; vv += fv * 0.0009; vv *= 0.995; u += vu * 0.6; v = Math.max(-W / 2 + 0.8, Math.min(W / 2 - 0.8, v + vv * 0.6)); } return pts; }
function drawPaths(x, w, h) { x.lineWidth = 8; paths.forEach(([pts, c]) => { x.strokeStyle = c; x.beginPath(); pts.forEach((p, i) => { const X = (p.x + run / 2) / run * w, Y = (p.z + W / 2) / W * h; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.stroke(); }); }
async function roll(pts, col) { ball.visible = true; sfx('sand', 0.8); for (let i = 0; i < pts.length; i += 3) { ball.position.copy(pts[i]); ball.rotation.z -= 0.3; await wait(16); } paths.push([pts, col]); paper.userData.redraw(); sfx('tap'); }
startLab({
  short: 'المغناطيس والمسار', title: 'كيف يغيّرُ المغناطيسُ اتّجاهَ حركةِ الكرة؟', page: 123, grade: 'الرابع',
  materials: ['أربعةُ كتب', 'لوحُ كرتون', 'كرةٌ حديديّة', 'مغناطيس', 'ورقٌ وقلم'], safety: 'أبقي المغناطيسَ بعيدًا عن الأجهزةِ الإلكترونيّة.',
  hyp: { lead: 'أدحرجُ كرةً حديديّةً على مستوًى مائلٍ قربَ مغناطيس.', q: 'أتوقّعُ أنّ مسارَ الكرةِ قربَ المغناطيس …', opts: [{ k: 'bend', t: 'ينحرفُ نحوَ المغناطيس' }, { k: 'away', t: 'ينحرفُ بعيدًا عنه' }, { k: 'same', t: 'لا يتغيّر' }], good: 'bend' },
  overview: [[0, 26, 26], [0, 2, 0]],
  build() { books = makeBooks(3, 7, 12); books.position.set(-run / 2 - 3, 0, 0); scene.add(books); const st = makeBooks(1, 3, 12); st.position.set(run / 2 + 1.8, 0, 0); scene.add(st);
    board = new THREE.Mesh(new THREE.BoxGeometry(L, 0.3, W), new THREE.MeshStandardMaterial({ color: 0xc8a06a, roughness: 0.85 })); board.position.set(0, H / 2, 0); board.rotation.z = -ang; board.receiveShadow = true; scene.add(board);
    paper = makeSheet(run, W, drawPaths, { color: '#fbfaf3' }); paper.rotation.set(-Math.PI / 2, 0, 0); paper.position.set(0, H / 2 + 0.17, 0); const pv = new THREE.Group(); pv.rotation.z = -ang; pv.position.set(0, H / 2 + 0.16, 0); paper.position.set(0, 0, 0); paper.scale.x = L / run; pv.add(paper); scene.add(pv);
    ball = new THREE.Mesh(new THREE.SphereGeometry(0.6, 24, 16), steel); ball.castShadow = true; ball.visible = false; scene.add(ball);
    mag = makeMagnet('bar', 5); mag.position.set(3, 1, 14); scene.add(mag); blob(mag, 3, 0.4); },
  steps: [
    { title: 'أبني المستوى المائل', hint: 'لوح الكرتون', target: () => board, cam: [[0, 22, 26], [0, 2, 0]], text: 'أضعُ ثلاثةَ كتبٍ بعضَها فوقَ بعض، وأثبّتُ طرفَ لوحِ الكرتونِ عندَ حافّتِها، وأضعُ كتابًا رابعًا عندَ نهايتِه لإيقافِ الكرة.', async run() { sfx('foil'); await wait(300); } },
    { title: 'ألاحظُ المسار', hint: 'الكرة', target: () => board, cam: [[0, 26, 20], [0, 2, 0]], text: 'ألاحظ: أفلتُ الكرةَ من أعلى المستوى، وأرسمُ مسارَ حركتِها.', async run() { await roll(sim(null), '#1565c0'); addNote('دونَ مغناطيس', 'تحرّكتِ الكرةُ في خطٍّ مستقيم'); } },
    { title: 'أضعُ المغناطيس', hint: 'المغناطيس', target: () => mag, cam: [[0, 26, 22], [0, 2, 2]], text: 'ألاحظ: أضعُ المغناطيسَ قربَ أحدِ جانبَي المستوى، وأدحرجُ الكرةَ وأرسمُ المسارَ الجديد.',
      async run() { await carry(mag, [3, 3.6, 10], [0, Math.PI / 2, 0], { h: 2, ms: 800 }); await roll(sim(10), '#e53935'); addNote('المغناطيسُ بعيد', 'انحرفَ المسارُ قليلًا نحوَ المغناطيس'); },
      q: [{ p: 'ماذا حدثَ لمسارِ الكرةِ عندَ وجودِ المغناطيس؟', o: ['انحرفَ نحوَ المغناطيس؛ تغيّرَ اتّجاهُها', 'بقيَ مستقيمًا', 'توقّفتِ الكرةُ فورًا'], a: 0, ex: 'المغناطيسُ جذبَ الكرةَ الحديديّةَ فغيّرَ اتّجاهَ حركتِها، وتغيّرُ الاتّجاهِ تسارع.' }] },
    { title: 'أقرّبُ المغناطيس', hint: 'المغناطيس', target: () => mag, cam: [[0, 26, 22], [0, 2, 2]], text: 'أستخدمُ المتغيّرات: أقرّبُ المغناطيسَ أكثرَ وأكرّر.', async run() { await moveTo(mag, [3, 3.6, 6.8], 700); await roll(sim(6.8), '#2e7d32'); addNote('المغناطيسُ قريب', 'انحرفَ المسارُ كثيرًا'); },
      q: [{ p: 'أينَ كانتْ قوّةُ جذبِ المغناطيسِ للكرةِ أكبر؟', o: ['عندما كانتِ الكرةُ أقربَ إلى المغناطيس', 'عندما كانتْ بعيدةً عنه', 'لا فرق'], a: 0, ex: 'قوّةُ المغناطيسِ أكبرُ كلّما اقتربَ الجسمُ منه.' }] }
  ],
  concl: '<p><b>أستنتج:</b> المغناطيسُ يجذبُ الكرةَ الحديديّةَ فيغيّرُ اتّجاهَ حركتِها (وهذا تسارع). وكلّما كانَ المغناطيسُ أقربَ إلى الكرةِ كانتْ قوّةُ جذبِه أكبرَ وانحرافُ المسارِ أكثر.</p>',
  more: 'أضعُ المغناطيسَ أمامَ الكرةِ مباشرة. هل تتوقّفُ أم تتسارع؟'
});
