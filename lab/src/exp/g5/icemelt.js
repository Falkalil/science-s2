// ===== ماذا يحدثُ عندما ينصهرُ الجليد؟ — العلوم · الصف الخامس · ف٢ · ص ٩٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, Beaker, makeIce, makeThermo, makeBoard, lcdTex, RoundedBoxGeometry, lapse, R, AR } from '../../engine/ui.js';
let cup, ices = [], th, scaleB, lcd, lamp, chart; const pts = [];
const temp = (m) => m < 12 ? 0 + m * 0.05 : (m - 12) * 1.6; // ثابتٌ عندَ الصفرِ تقريبًا حتى ينصهرَ الجليد
function draw(x, w, h) { x.fillStyle = '#1d3b53'; x.font = `800 ${h * 0.08}px Tajawal`; x.textAlign = 'center'; x.fillText('درجةُ الحرارة (°س) مع الزمن (دقيقة)', w / 2, h * 0.09); const L = w * 0.1, R0 = w * 0.95, B = h * 0.86, T = h * 0.16;
  x.strokeStyle = '#90a4ae'; x.lineWidth = 3; x.beginPath(); x.moveTo(L, T); x.lineTo(L, B); x.lineTo(R0, B); x.stroke(); x.fillStyle = '#607d8b'; x.font = `600 ${h * 0.045}px Tajawal`; [0, 5, 10, 15, 20].forEach((m) => x.fillText(AR(m), L + (R0 - L) * m / 20, B + h * 0.07)); x.textAlign = 'right'; [0, 5, 10, 15].forEach((v) => x.fillText(AR(v), L - 8, B - (B - T) * v / 15 + 8));
  x.strokeStyle = '#e53935'; x.lineWidth = 6; x.beginPath(); pts.forEach(([m, v], i) => { const X = L + (R0 - L) * m / 20, Y = B - (B - T) * v / 15; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.stroke(); pts.forEach(([m, v]) => { x.fillStyle = '#c62828'; x.beginPath(); x.arc(L + (R0 - L) * m / 20, B - (B - T) * v / 15, 7, 0, 7); x.fill(); }); }
startLab({
  short: 'انصهار الجليد', title: 'ماذا يحدثُ عندما ينصهرُ الجليد؟', page: 99, grade: 'الخامس',
  materials: ['كوبٌ ورقيٌّ أو بلاستيكيّ', 'ماءٌ باردٌ وجليد', 'ساعةُ إيقاف', 'مقياسُ حرارة', 'ميزان', 'مصدرٌ حراريّ (مصباح)'], safety: 'لا ألمسُ المصباحَ الساخن.',
  hyp: { lead: 'أسخّنُ كوبًا فيه ماءٌ وجليدٌ وأقيسُ الحرارةَ والكتلة.', q: 'أتوقّعُ أنّ درجةَ الحرارةِ في أثناءِ انصهارِ الجليد …', opts: [{ k: 'const', t: 'تبقى ثابتةً تقريبًا حتى ينصهرَ الجليدُ كلُّه' }, { k: 'rise', t: 'ترتفعُ بسرعةٍ من البداية' }], good: 'const' },
  overview: [[0, 18, 32], [0, 5, 0]],
  build() { scaleB = new THREE.Group(); const body = new THREE.Mesh(new RoundedBoxGeometry(8, 1.2, 7, 3, 0.3), new THREE.MeshPhysicalMaterial({ color: 0xeceff1, clearcoat: 0.6 })); body.position.y = 0.6; scaleB.add(body); lcd = lcdTex(['#c5e1a5', '#aed581'], '#1b2a1b'); lcd.write('0.0'); const sc = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.4), new THREE.MeshStandardMaterial({ map: lcd })); sc.position.set(0, 0.62, 3.51); scaleB.add(sc); scaleB.position.set(-6, 0, 2); scene.add(scaleB); blob(scaleB, 5, 0.4, false);
    cup = new Beaker({ r: 2.8, h: 7, max: 200 }); cup.group.position.set(-6, 1.2, 2); scene.add(cup.group);
    th = makeThermo(9, 30); th.position.set(-4.8, 3, 2); th.rotation.z = 0.2; th.visible = false; th.userData.set(4); scene.add(th);
    lamp = new THREE.Group(); const sh = new THREE.Mesh(new THREE.ConeGeometry(3, 3, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xb0bec5, metalness: 0.6, roughness: 0.3, side: THREE.DoubleSide })); sh.position.y = 15; lamp.add(sh); const L = new THREE.PointLight(0xffa64d, 0, 30, 1.5); L.userData.keep = true; L.position.y = 13.6; lamp.add(L); lamp.userData.L = L; lamp.position.set(-6, 0, 2); lamp.visible = false; scene.add(lamp);
    chart = makeBoard(14, 9, draw); chart.position.set(12, 5, -6); chart.rotation.y = -0.35; scene.add(chart); },
  steps: [
    { title: 'أقيس: الماءُ والجليد', hint: 'الكوب', target: () => cup.group, cam: [[-4, 14, 24], [-5, 4, 2]], text: 'أقيس: أملأُ الكوبَ إلى نصفِه بالماءِ الباردِ وأضيفُ الجليد.',
      async run() { sfx('pour', 1); await tween(800, (t) => cup.setMl(90 * t)); for (let i = 0; i < 4; i++) { const ic = makeIce(1.4); ic.position.set(-6 + (i % 2 ? 0.9 : -0.9), 10, 2 + (i < 2 ? 0.8 : -0.8)); scene.add(ic); ices.push(ic); await moveTo(ic, [ic.position.x, cup.surfaceY() - 0.3, ic.position.z], 280); sfx('clink'); } } },
    { title: 'أسجّلُ الكتلة', hint: 'الميزان', target: () => scaleB, cam: [[-6, 8, 16], [-6, 2, 4]], text: 'أسجّلُ كتلةَ الكوبِ مع محتوياتِه.', async run() { await tween(600, (t) => lcd.write((185.4 * t).toFixed(1))); sfx('beep'); addNote('الكتلةُ في البداية', '١٨٥٫٤ جم'); } },
    { title: 'أقيسُ وأسخّن', hint: 'مقياس الحرارة', target: () => th, cam: [[0, 16, 28], [-2, 6, 0]], text: 'ألاحظ: أحرّكُ الماءَ والجليدَ وأقيسُ درجةَ الحرارة، ثم أضعُ الكوبَ تحتَ مصدرٍ حراريّ، وأسجّلُ القراءاتِ كلَّ بضعِ دقائقَ حتى ينصهرَ الجليد.',
      async run() { th.visible = true; await tween(600, (t) => th.userData.set(4 - 4 * t)); lamp.visible = true; lamp.userData.L.intensity = 90; sfx('click');
        let next = 0; await lapse(9000, (t) => 'الدقيقة ' + AR(Math.round(t * 20)), (t) => { const m = t * 20; const k = Math.min(1, m / 12); ices.forEach((ic) => { ic.scale.setScalar(Math.max(0.02, 1 - k)); ic.visible = k < 0.98; }); cup.setMl(90 + 25 * k); th.userData.set(temp(m)); if (m >= next) { pts.push([next, temp(next)]); chart.userData.redraw(); next += 2; } });
        addNote('في أثناءِ الانصهار', 'بقيتِ الحرارةُ قريبةً من ٠° س حتى الدقيقةِ ١٢ تقريبًا'); addNote('بعدَ الانصهار', 'بدأتِ الحرارةُ ترتفعُ حتى ١٣° س'); } },
    { title: 'أسجّلُ الكتلةَ مرّةً أخرى', hint: 'الميزان', target: () => scaleB, cam: [[-6, 8, 16], [-6, 2, 4]], text: 'أسجّلُ الكتلةَ مرّةً أخرى بعدَ انصهارِ الجليد.', async run() { lamp.userData.L.intensity = 0; lcd.write('185.4'); sfx('beep'); addNote('الكتلةُ في النهاية', '١٨٥٫٤ جم (لم تتغيّر)'); } },
    { title: 'أرسمُ العلاقةَ وأفسّر', hint: 'الرسم البياني', target: () => chart, cam: [[6, 10, 20], [11, 5, -5]], text: 'أرسمُ العلاقةَ بينَ الزمنِ ودرجةِ الحرارة. كيف تغيّرتْ درجةُ الحرارةِ وكتلةُ الكوب؟', async run() { await wait(300); },
      q: [{ p: 'كيف تغيّرتْ درجةُ الحرارةِ وكتلةُ الكوب؟', o: ['بقيتِ الحرارةُ ثابتةً تقريبًا حتى انصهرَ الجليدُ ثم ارتفعت، وبقيتِ الكتلةُ ثابتة', 'ارتفعتِ الحرارةُ بانتظامٍ ونقصتِ الكتلة', 'انخفضتِ الحرارةُ وزادتِ الكتلة'], a: 0, ex: 'الطاقةُ الحراريّةُ استُعملتْ أوّلًا في صهرِ الجليد، ثم في رفعِ درجةِ الحرارة. والمادّةُ لم تُفقدْ فبقيتِ الكتلةُ ثابتة.' }] }
  ],
  concl: '<p><b>أستنتج:</b> في أثناءِ انصهارِ الجليدِ بقيتْ درجةُ الحرارةِ ثابتةً تقريبًا عندَ ٠° س؛ لأنّ الحرارةَ تُستعملُ في تغييرِ الحالة. وبعدَ انصهارِه بدأتْ ترتفع. وبقيتِ الكتلةُ ثابتة؛ فالانصهارُ <b>تغيّرٌ فيزيائيّ</b> لا تُفقدُ فيه المادّة.</p>',
  more: 'أتوقّعُ شكلَ الرسمِ البيانيِّ لو استمررتُ في التسخينِ حتى يغليَ الماء.'
});
