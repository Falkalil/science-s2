// ===== كيف يمكنُك بذلُ شغلٍ على كتابِك المدرسيّ؟ — العلوم · الصف الثالث · ف٢ · ص ١٢١ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBooks, makeBoard, drawTable, RoundedBoxGeometry, tagAt, AR } from '../../engine/ui.js';
let book, board, tape; const L = [['طاولتُك', 0, 75, 8], ['مقعدُك', -14, 45, 4.8], ['رفُّ الكتب', 15, 150, 16], ['فوقَ رأسِك', 26, 180, 19.5]];
const rows = [['الموقع', 'الارتفاع (سم)']].concat(L.map((l) => [l[0], '…']));
startLab({
  short: 'الشغل والارتفاع', title: 'كيف يمكنُك بذلُ شغلٍ على كتابِك المدرسيّ؟', page: 121, grade: 'الثالث',
  materials: ['كتاب', 'شريطٌ متريّ'], safety: 'أرفعُ الكتابَ بحذرٍ وأقفُ في مكانٍ ثابت.',
  hyp: { lead: 'أرفعُ الكتابَ إلى ارتفاعاتٍ مختلفة.', q: 'أتوقّعُ أنّني أبذلُ شغلًا أكبرَ عندما أرفعُ الكتابَ إلى …', opts: [{ k: 'high', t: 'الارتفاعِ الأعلى' }, { k: 'low', t: 'الارتفاعِ الأقلّ' }, { k: 'same', t: 'لا فرق' }], good: 'high' },
  overview: [[0, 16, 50], [4, 9, 0]],
  build() { const wood = new THREE.MeshStandardMaterial({ color: 0x8d6e63, roughness: 0.6 });
    const seat = new THREE.Mesh(new RoundedBoxGeometry(7, 0.8, 6, 2, 0.2), new THREE.MeshStandardMaterial({ color: 0x1e88e5 })); seat.position.set(-14, 4.4, 2); scene.add(seat); [[-17, -1], [-11, -1], [-17, 5], [-11, 5]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 4.4, 8), wood); l.position.set(x, 2.2, z); scene.add(l); });
    const desk = new THREE.Mesh(new RoundedBoxGeometry(10, 0.8, 7, 2, 0.2), wood); desk.position.set(0, 7.6, 2); scene.add(desk); [[-4.5, -1], [4.5, -1], [-4.5, 5], [4.5, 5]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7.4, 0.5), wood); l.position.set(x, 3.7, z); scene.add(l); });
    const shelf = new THREE.Mesh(new RoundedBoxGeometry(9, 0.6, 5, 2, 0.15), wood); shelf.position.set(15, 15.4, -2); scene.add(shelf); const sp = new THREE.Mesh(new THREE.BoxGeometry(0.6, 15.4, 5), wood); sp.position.set(19.2, 7.7, -2); scene.add(sp);
    const head = new THREE.Group(); const hd = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 16), new THREE.MeshStandardMaterial({ color: 0xe0ac8a })); hd.position.y = 16.5; head.add(hd); const bd = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.8, 14, 20), new THREE.MeshStandardMaterial({ color: 0x43a047 })); bd.position.y = 7.2; head.add(bd); head.position.set(26, 0, 2); scene.add(head);
    [seat, desk, shelf].forEach((m) => { m.castShadow = m.receiveShadow = true; });
    book = makeBooks(1, 4, 5.5); book.position.set(-4, 0, 14); scene.add(book); blob(book, 3, 0.4);
    tape = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1, 0.1), new THREE.MeshStandardMaterial({ color: 0xffd54f })); tape.geometry.translate(0, 0.5, 0); tape.scale.y = 0.001; scene.add(tape);
    board = makeBoard(11, 8, (x, w, h) => drawTable(x, w, h, 'الارتفاعُ والشغل', rows)); board.position.set(-28, 4.3, -4); board.rotation.y = 0.45; scene.add(board); },
  steps: [
    { title: 'أنظّمُ جدولًا', hint: 'الجدول', target: () => board, cam: [[-18, 12, 22], [-24, 4, -4]], text: 'أنظّمُ جدولًا فيه: الموقع (طاولتُك، مقعدُك، رفُّ الكتب، فوقَ رأسِك) والارتفاع.', async run() { sfx('click'); await wait(300); } },
    { title: 'ألاحظُ وأقيس', hint: 'الكتاب', target: () => book, cam: [[0, 16, 50], [4, 9, 0]], text: 'ألاحظُ الأماكن، وأرفعُ الكتابَ إلى كلٍّ منها، وأقيسُ الارتفاعَ بالشريطِ المتريّ وأسجّلُه.',
      async run() { for (let i = 0; i < L.length; i++) { const [n, x, cm, y] = L[i]; const z = n === 'رفُّ الكتب' ? -2 : 2; await carry(book, [x, y, z], null, { h: 3, ms: 900 }); tape.position.set(x + 3.5, 0, z + 2.5); await tween(700, (t) => tape.scale.y = Math.max(0.001, y * t)); sfx('click');
          tagAt(AR(cm) + ' سم', [x, y + 4.5, z], { w: 3.8, h: 1.3, font: 64 }); rows[i + 1][1] = AR(cm); board.userData.redraw(); addNote(n, AR(cm) + ' سم'); await wait(300); tape.scale.y = 0.001; } } },
    { title: 'أقارن', hint: 'الجدول', target: () => board, cam: [[-18, 12, 22], [-24, 4, -4]], text: 'أقارنُ بينَ نتائجِ مجموعتي ونتائجِ المجموعاتِ الأخرى.', async run() { await wait(300); },
      q: [{ p: 'في أيِّ موقعٍ نبذلُ شغلًا أكبرَ على الكتاب؟', o: ['فوقَ الرأس (١٨٠ سم)؛ لأنّ المسافةَ أكبر', 'المقعد (٤٥ سم)', 'الشغلُ متساوٍ'], a: 0, ex: 'الشغلُ يزدادُ بزيادةِ المسافةِ التي يتحرّكُ فيها الكتاب.' }, { p: 'ماذا أستنتج؟', o: ['كلّما زادَ الارتفاعُ زادَ الشغلُ المبذول', 'كلّما زادَ الارتفاعُ قلَّ الشغل', 'الارتفاعُ لا يؤثّر'], a: 0, ex: 'رفعُ الكتابِ مسافةً أكبرَ يحتاجُ إلى شغلٍ أكبر.' }] }
  ],
  concl: '<p><b>أستنتج:</b> عندما أرفعُ الكتابَ أبذلُ عليه شغلًا. وكلّما زادَ الارتفاعُ الذي أرفعُه إليه زادتِ المسافةُ التي يتحرّكُها؛ فيزدادُ الشغلُ المبذول.</p>',
  more: 'أرفعُ كتابينِ إلى الارتفاعِ نفسِه. هل أبذلُ شغلًا أكبر؟'
});
