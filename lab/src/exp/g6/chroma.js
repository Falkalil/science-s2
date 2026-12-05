// ===== هل يمكنُ فصلُ مكوّناتِ حبرِ قلمِ التخطيط؟ — العلوم · الصف السادس · ف٢ · ص ٨٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, Beaker, makePencil, canvasTex, lapse, AR } from '../../engine/ui.js';
let cup, strip, tex, pen, clip; let wet = 0, dot = false;
function paint() { const c = tex.image.getContext('2d'), w = 128, h = 512; c.fillStyle = '#fbfbf7'; c.fillRect(0, 0, w, h); const wy = h - wet * h * 0.85; c.fillStyle = 'rgba(180,210,230,.35)'; c.fillRect(0, wy, w, h - wy);
  if (dot) { const base = h * 0.82; const bands = [['#212121', 0], ['#5e35b1', 0.25], ['#1e88e5', 0.45], ['#ec407a', 0.62], ['#fdd835', 0.8]]; bands.forEach(([col, f]) => { const y = base - (base - wy) * f * Math.min(1, wet * 1.6) * (f ? 1 : 0); const a = f === 0 ? 1 - Math.min(0.85, wet * 1.2) : Math.min(1, wet * 1.5); c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.ellipse(w / 2, y, 30 + 10 * f * wet, 16 + 18 * f * wet, 0, 0, 7); c.fill(); }); c.globalAlpha = 1; } tex.needsUpdate = true; }
startLab({
  short: 'الفصل الكروماتوجرافي', title: 'هل يمكنُ فصلُ مكوّناتِ حبرِ قلمِ التخطيط؟', page: 83, grade: 'السادس',
  materials: ['ورقُ ترشيح', 'قلمُ تخطيطٍ أسودُ قابلٌ للذوبانِ في الماء', 'كأسُ ماء', 'مشبك'], safety: 'لا أتذوّقُ الماءَ أو الحبر.',
  hyp: { lead: 'أضعُ نقطةً من الحبرِ الأسودِ على ورقِ ترشيحٍ يلامسُ طرفُه الماء.', q: 'أتوقّعُ أنّ الحبرَ الأسودَ …', opts: [{ k: 'mix', t: 'ينفصلُ إلى عدّةِ ألوان؛ فهو مخلوط' }, { k: 'pure', t: 'يبقى أسودَ؛ فهو مادّةٌ واحدة' }], good: 'mix' },
  overview: [[0, 14, 26], [0, 7, 0]],
  build() { cup = new Beaker({ r: 3, h: 9 }); cup.setMl(40); scene.add(cup.group); blob(cup.group, 3.5, 0.4);
    tex = canvasTex(128, 512, () => { }); strip = new THREE.Mesh(new THREE.PlaneGeometry(2, 8), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, side: THREE.DoubleSide })); strip.rotation.x = -Math.PI / 2; strip.position.set(-12, 0.05, 8); scene.add(strip); paint();
    pen = makePencil(0x212121, 7); pen.position.set(10, 0.4, 8); scene.add(pen);
    clip = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.8, 0.6), new THREE.MeshStandardMaterial({ color: 0x9e9e9e, metalness: 0.8, roughness: 0.3 })); clip.position.set(14, 0.4, 4); scene.add(clip); },
  steps: [
    { title: 'أضعُ نقطةَ الحبر', hint: 'قلم التخطيط', target: () => pen, cam: [[-6, 12, 18], [-10, 0, 8]], text: 'أرسمُ نقطةً سميكةً بقلمِ التخطيطِ قربَ طرفِ شريطٍ من ورقِ الترشيح.', async run() { await carry(pen, [-12, 2.5, 8 + 8 * 0.32], [Math.PI / 2, 0, 0], { h: 2, ms: 700 }); sfx('tap'); dot = true; paint(); await carry(pen, [10, 0.4, 8], [0, 0, 0], { h: 2, ms: 500 }); } },
    { title: 'أعلّقُ الشريط', hint: 'الشريط', target: () => strip, cam: [[0, 12, 22], [0, 6, 0]], text: 'أعلّقُ الشريطَ في الكأسِ بمشبكٍ بحيثُ يلامسُ طرفُه الماءَ ولا تلامسُ النقطةُ الماء.',
      async run() { await carry(strip, [0, 4.9, 0], [0, 0, 0], { h: 4, ms: 900 }); await carry(clip, [0, 9.3, 0], [0, 0, 0], { h: 3, ms: 600 }); sfx('click'); },
      q: [{ p: 'لماذا يجبُ ألّا تلامسَ نقطةُ الحبرِ الماء؟', o: ['حتى لا يذوبَ الحبرُ في ماءِ الكأسِ بدلَ أن يصعدَ مع الورقة', 'حتى لا تبتلَّ الورقة', 'لا يهمّ ذلك'], a: 0, ex: 'نريدُ أن يحملَ الماءُ الصاعدُ مكوّناتِ الحبرِ على الورقة.' }] },
    { title: 'ألاحظُ ١٠ دقائق', hint: 'الشريط', target: () => strip, cam: [[0, 9, 14], [0, 6, 0]], text: 'ألاحظُ صعودَ الماءِ في الورقةِ مدّةَ ١٠ دقائق، وأسجّلُ ما يحدثُ لنقطةِ الحبر.',
      async run() { await lapse(8000, (t) => 'الدقيقة ' + AR(Math.round(t * 10)), (t) => { wet = t; paint(); }); addNote('بعدَ ١٠ دقائق', 'انفصلَ الحبرُ الأسودُ إلى ألوان: بنفسجيّ، أزرق، وردي، أصفر'); },
      q: [{ p: 'ماذا حدثَ للحبرِ الأسود؟', o: ['انفصلَ إلى عدّةِ ألوانٍ صعدتْ مسافاتٍ مختلفة؛ فهو مخلوط', 'بقيَ أسودَ في مكانِه', 'اختفى تمامًا'], a: 0, ex: 'الحبرُ الأسودُ مخلوطٌ من عدّةِ موادّ ملوّنة.' }, { p: 'على أيِّ خاصيّةٍ اعتمدَ هذا الفصل؟', o: ['اختلافِ قابليّةِ ذوبانِ الألوانِ في الماءِ وانجذابِها إلى الورق (خصائصُ فيزيائيّة)', 'تفاعلٍ كيميائيٍّ مع الورق', 'الكتلةِ فقط'], a: 0, ex: 'هذه الطريقةُ تسمّى الفصلَ الكروماتوجرافيّ (الكروماتوجرافيا).' }] }
  ],
  concl: '<p><b>أستنتج:</b> انفصلَ الحبرُ الأسودُ إلى عدّةِ ألوانٍ صعدتْ مسافاتٍ مختلفة؛ إذن هو <b>مخلوط</b>. ويعتمدُ هذا الفصلُ (الكروماتوجرافيا) على خصائصَ فيزيائيّة: اختلافِ ذوبانِ المكوّناتِ في الماءِ وانجذابِها إلى الورق.</p>',
  more: 'أجرّبُ أقلامًا بألوانٍ أخرى. أيُّها مادّةٌ واحدة، وأيُّها مخلوط؟'
});
