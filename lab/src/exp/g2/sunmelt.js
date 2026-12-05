// ===== كيف تغيّرُ الحرارةُ الأشياء؟ — العلوم · الصف الثاني · ف٢ · ص ٩١ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makePlate, makePuddle, RoundedBoxGeometry, makeSheet, lapse, sun, AR } from '../../engine/ui.js';
let plates = [], butter, choc, bp, cp, pad, drawn = 0;
function bar(col, w, h, d) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, 0.15), new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.35, clearcoat: 0.4 })); m.castShadow = true; return m; }
function sketch(x, w, h) { x.fillStyle = '#1d3b53'; x.font = '800 54px Tajawal'; x.textAlign = 'center'; x.fillText('قبل', w * 0.25, 70); x.fillText('بعدَ ساعة', w * 0.75, 70); x.strokeStyle = '#999'; x.lineWidth = 4; x.beginPath(); x.moveTo(w / 2, 20); x.lineTo(w / 2, h - 20); x.stroke();
  const one = (cx, k) => { x.fillStyle = '#f6dc7a'; x.beginPath(); x.ellipse(cx - 70, h * 0.55, 60 + 40 * k, 34 - 18 * k, 0, 0, 7); x.fill(); x.fillStyle = '#5d3a1a'; x.beginPath(); x.ellipse(cx + 70, h * 0.55, 60 + 40 * k, 34 - 18 * k, 0, 0, 7); x.fill(); };
  one(w * 0.25, 0); if (drawn) one(w * 0.75, 1); }
startLab({
  short: 'الحرارة والانصهار', title: 'كيف تغيّرُ الحرارةُ الأشياء؟', page: 91, grade: 'الثاني',
  materials: ['أطباقٌ ورقيّة', 'زبدة', 'شوكولاتة'], safety: 'لا آكلُ الموادَّ المستعملةَ في التجربة.',
  hyp: { lead: 'أضعُ الزبدةَ والشوكولاتةَ تحتَ أشعّةِ الشمس.', q: 'أتوقّعُ أنّ الزبدةَ والشوكولاتةَ تحتَ أشعّةِ الشمس …', opts: [{ k: 'melt', t: 'تنصهرانِ وتصبحانِ ليّنتين' }, { k: 'hard', t: 'تزدادانِ صلابة' }, { k: 'none', t: 'لا تتغيّران' }], good: 'melt' },
  overview: [[0, 20, 30], [0, 2, 0]],
  build() { [-6, 6].forEach((x) => { const p = makePlate(4.5, 0xffffff); p.position.set(x, 0, 0); scene.add(p); blob(p, 4.5, 0.4, false); plates.push(p); });
    butter = bar(0xf6dc7a, 3, 1.6, 2); butter.position.set(-6, 1.1, 0); scene.add(butter); choc = bar(0x5d3a1a, 3.4, 0.7, 2.4); choc.position.set(6, 0.75, 0); scene.add(choc);
    bp = makePuddle(2.2, 0xf3d36a); bp.material.transmission = 0; bp.material.opacity = 1; bp.position.set(-6, 0.38, 0); scene.add(bp); cp = makePuddle(2.3, 0x4a2c12); cp.material.transmission = 0; cp.material.opacity = 1; cp.position.set(6, 0.38, 0); scene.add(cp);
    pad = makeSheet(14, 7, sketch); pad.rotation.x = -Math.PI / 2; pad.position.set(0, 0.05, 12); scene.add(pad); },
  steps: [
    { title: 'أتوقّع', hint: 'الزبدة', target: () => butter, cam: [[0, 16, 22], [0, 1, 0]], text: 'أتوقّع: ماذا يحدثُ للزبدةِ والشوكولاتةِ تحتَ أشعّةِ الشمس؟', async run() { await wait(200); },
      q: [{ p: 'ما الذي سيسبّبُ التغيّر؟', o: ['حرارةُ الشمس', 'لونُ الطبق', 'الهواءُ البارد'], a: 0, ex: 'أشعّةُ الشمسِ تُدفئُ الأشياءَ التي تسقطُ عليها.' }] },
    { title: 'ألاحظُ وأرسم', hint: 'دفتر الرسم', target: () => pad, cam: [[0, 22, 26], [0, 0, 6]], text: 'ألاحظ: أضعُ الزبدةَ والشوكولاتةَ في طبقين، وأرسمُهما.', async run() { sfx('click'); await wait(400); addNote('قبل', 'الزبدةُ والشوكولاتةُ صلبتانِ لهما شكلٌ ثابت'); } },
    { title: 'أضعُهما في الشمس', hint: 'الطبقين', target: () => plates[1], cam: [[0, 18, 24], [0, 1, 0]], text: 'أتوقّع: كيف تغيّرُ حرارةُ الشمسِ ما في الطبقين؟ أتركُ الطبقينِ في مكانٍ مشمس.',
      async run() { const i0 = sun.intensity; await tween(800, (t) => sun.intensity = i0 * (1 + 0.6 * t)); await lapse(7000, (t) => 'الدقيقة ' + AR(Math.round(t * 60)), (t) => { const k = Math.min(1, t * 1.15); butter.scale.set(1 + 0.3 * k, 1 - 0.6 * k, 1 + 0.3 * k); butter.position.y = 1.1 - 0.5 * k; bp.scale.setScalar(k); choc.scale.set(1 + 0.25 * t, 1 - 0.6 * t, 1 + 0.25 * t); choc.position.y = 0.75 - 0.22 * t; cp.scale.setScalar(t * 0.95); }); sun.intensity = i0; } },
    { title: 'أتواصل', hint: 'دفتر الرسم', target: () => pad, cam: [[0, 22, 26], [0, 0, 6]], text: 'أتواصل: ماذا يحدثُ لكلٍّ منهما بعدَ ساعة؟ أوضّحُ ذلك بالرسم، ثم أقارنُ بينَ الرسمين.',
      async run() { drawn = 1; pad.userData.redraw(); sfx('click'); addNote('بعدَ ساعة', 'انصهرتِ الزبدةُ والشوكولاتةُ وأصبحتا ليّنتينِ تسيلان'); },
      q: [{ p: 'ماذا حدثَ للزبدةِ والشوكولاتةِ بعدَ ساعةٍ في الشمس؟', o: ['انصهرتا وأصبحتا ليّنتين', 'تجمّدتا', 'لم تتغيّرا'], a: 0, ex: 'حرارةُ الشمسِ صهرتِ الزبدةَ والشوكولاتة.' }, { p: 'ماذا أستنتج؟', o: ['الحرارةُ تحوّلُ بعضَ الموادِّ الصلبةِ إلى سائلة', 'الحرارةُ تجعلُ الموادَّ أصلب', 'الحرارةُ لا تغيّرُ شيئًا'], a: 0, ex: 'تحوّلُ المادّةِ الصلبةِ إلى سائلةٍ بالحرارةِ يسمّى الانصهار.' }] }
  ],
  concl: '<p><b>أستنتج:</b> حرارةُ الشمسِ صهرتِ الزبدةَ والشوكولاتةَ فأصبحتا ليّنتين؛ فالحرارةُ يمكنُ أن تحوّلَ المادّةَ الصلبةَ إلى سائلة، وهذا يسمّى الانصهار.</p>',
  more: 'أضعُ الطبقينِ بعدَ ذلك في الثلّاجة. ماذا يحدثُ للزبدةِ والشوكولاتة؟'
});
