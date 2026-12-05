// ===== ما الموادُّ التي يمرُّ الضوءُ عبرَها؟ — العلوم · الصف الأول · ف٢ · ص ٩٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBulb, canvasTex, noise, choose, tagAt } from '../../engine/ui.js';
let tube, cap, bulb, view, mats = [];
const M = [['ورقُ الألومنيوم', { color: 0xd9dee3, metalness: 0.9, roughness: 0.25 }, 0, 'لا يمرّ'], ['الورقُ المشمّع', { color: 0xf3efe2, roughness: 0.5, transparent: true, opacity: 0.75 }, 0.4, 'يمرُّ قليلًا'], ['ورقُ التغليفِ البلاستيكيّ', { color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.25, transmission: 0.9 }, 0.95, 'يمرُّ كثيرًا']];
function showView(k, label) { view.style.display = 'flex'; view.querySelector('i').style.background = `radial-gradient(circle, rgba(255,246,200,${k}) 0%, rgba(255,220,140,${k * 0.8}) 45%, rgba(0,0,0,1) 72%)`; view.querySelector('b').textContent = label; }
startLab({
  short: 'مرور الضوء', title: 'ما الموادُّ التي يمرُّ الضوءُ عبرَها؟', page: 99, grade: 'الأول',
  materials: ['أنبوبٌ كرتونيّ', 'ورقُ ألومنيوم', 'ورقٌ مشمّع', 'ورقُ تغليفٍ بلاستيكيّ', 'مطّاط'], safety: 'لا أنظرُ إلى الشمسِ أو المصباحِ القويِّ مباشرة.',
  hyp: { lead: 'أغطّي طرفَ الأنبوبِ بموادَّ مختلفة، وأنظرُ نحوَ الضوء.', q: 'أتوقّعُ أنّ الضوءَ يمرُّ عبرَ …', opts: [{ k: 'clear', t: 'ورقِ التغليفِ الشفّافِ أكثرَ من غيرِه' }, { k: 'foil', t: 'ورقِ الألومنيومِ أكثرَ من غيرِه' }, { k: 'all', t: 'كلِّ الموادِّ بالقدرِ نفسِه' }], good: 'clear' },
  overview: [[0, 18, 32], [0, 4, 0]],
  build() { const tx = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#b48a58'; c.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { c.strokeStyle = 'rgba(90,60,30,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(i * 22 - 40, 0); c.lineTo(i * 22 + 40, h); c.stroke(); } noise(c, w, h, 1500, '#6b4b28', 0.05, 0.15, 1, 2); });
    tube = new THREE.Group(); const t = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 12, 40, 1, true), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.85, side: THREE.DoubleSide })); t.rotation.z = Math.PI / 2; t.castShadow = true; tube.add(t); tube.position.set(-4, 1.7, 4); scene.add(tube); blob(tube, 6, 0.3);
    bulb = makeBulb(); bulb.position.set(12, 0, -2); bulb.scale.setScalar(1.6); scene.add(bulb); bulb.userData.on(true, 1.2); blob(bulb, 3, 0.4);
    M.forEach(([n, o], i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, ...o })); m.rotation.x = -Math.PI / 2; m.position.set(-14 + i * 5, 0.06, 14); m.receiveShadow = true; scene.add(m); mats.push(m); });
    view = document.createElement('div'); view.style.cssText = 'position:fixed;left:24px;top:90px;width:210px;height:236px;display:none;flex-direction:column;align-items:center;gap:6px;z-index:6;pointer-events:none';
    view.innerHTML = '<i style="display:block;width:190px;height:190px;border-radius:50%;border:10px solid #8a643c;box-shadow:0 8px 24px rgba(0,0,0,.5)"></i><b style="font:800 15px Tajawal;color:#fff;background:rgba(0,0,0,.6);padding:4px 12px;border-radius:12px"></b>'; document.body.appendChild(view); },
  steps: [
    { title: 'أنظرُ من الأنبوب', hint: 'الأنبوب', target: () => tube, cam: [[-14, 8, 10], [6, 3, -1]], text: 'ألاحظ: أنظرُ من خلالِ الأنبوبِ الكرتونيِّ نحوَ المصباح. هل أرى الضوء؟',
      async run() { await moveTo(tube, [2, 3.2, 0], 800, [0, -0.2, 0]); showView(1, 'أرى الضوءَ بوضوح'); sfx('click'); await wait(900); addNote('دونَ غطاء', 'أرى الضوءَ بوضوح'); },
      q: [{ p: 'هل أرى الضوءَ من خلالِ الأنبوب؟', o: ['نعم، بوضوح', 'لا', 'أرى ظلامًا'], a: 0, ex: 'الأنبوبُ مفتوح، فيمرُّ الضوءُ خلالَه إلى عيني.' }] },
    { title: 'أغطّيه بالألومنيوم', hint: 'ورق الألومنيوم', target: () => mats[0], cam: [[-14, 8, 10], [6, 3, -1]], text: 'أغطّي طرفَ الأنبوبِ بورقِ الألومنيوم. هل أرى الضوءَ الآن؟',
      async run() { await cover(0); }, q: [{ p: 'هل أرى الضوءَ عبرَ ورقِ الألومنيوم؟', o: ['لا؛ الألومنيومُ لا يسمحُ بمرورِ الضوء', 'نعم بوضوح', 'نعم قليلًا'], a: 0, ex: 'ورقُ الألومنيومِ يمنعُ مرورَ الضوءِ تمامًا.' }] },
    { title: 'أسجّلُ البيانات', hint: 'الورق المشمّع', target: () => mats[1], cam: [[-14, 8, 10], [6, 3, -1]], text: 'أسجّلُ البيانات: أعيدُ التجربةَ بالورقِ المشمّع، ثم بورقِ التغليفِ البلاستيكيّ. هل أرى الضوءَ في كلِّ حالة؟',
      async run() { await cover(1); await wait(800); await cover(2); },
      q: [{ p: 'أيُّ مادّةٍ سمحتْ بمرورِ أكثرِ الضوء؟', o: ['ورقُ التغليفِ البلاستيكيُّ الشفّاف', 'الورقُ المشمّع', 'ورقُ الألومنيوم'], a: 0, ex: 'ورقُ التغليفِ الشفّافُ يسمحُ بمرورِ كثيرٍ من الضوء، والمشمّعُ يسمحُ بقليلٍ منه.' }] },
    { title: 'أستنتج', hint: 'الأنبوب', target: () => tube, cam: [[0, 16, 28], [0, 3, 4]], text: 'أستنتج: لماذا يمرُّ الضوءُ عبرَ بعضِ الموادِّ ولا يمرُّ عبرَ غيرِها؟',
      async run() { view.style.display = 'none'; M.forEach(([n, , , r], i) => tagAt(r, [-14 + i * 5, 3, 14], { w: 4.2, h: 1.3, color: i === 0 ? '#455a64' : '#0d6b62', font: 64 })); await wait(400); },
      q: [{ p: 'لماذا لا يمرُّ الضوءُ عبرَ ورقِ الألومنيوم؟', o: ['لأنّه معتمٌ يمنعُ الضوء', 'لأنّه شفّاف', 'لأنّه رقيقٌ جدًّا'], a: 0, ex: 'بعضُ الموادِّ معتمةٌ لا يمرُّ الضوءُ عبرَها، وبعضُها شفّافٌ يمرُّ عبرَه الضوء.' }, { p: 'أتوقّع: أيُّ هذه الموادِّ يسمحُ بمرورِ الضوء؟', o: ['زجاجُ النافذة', 'الكرتون', 'الخشب'], a: 0, ex: 'الزجاجُ شفّافٌ يمرُّ الضوءُ عبرَه، أمّا الكرتونُ والخشبُ فمعتمان.' }] }
  ],
  concl: '<p><b>أستنتج:</b> يمرُّ الضوءُ عبرَ بعضِ الموادِّ ولا يمرُّ عبرَ غيرِها: ورقُ الألومنيومِ يمنعُ الضوء، والورقُ المشمّعُ يسمحُ بمرورِ قليلٍ منه، وورقُ التغليفِ البلاستيكيُّ الشفّافُ يسمحُ بمرورِ كثيرٍ منه.</p>',
  more: 'أجرّبُ القماشَ والزجاجَ والكرتون.'
});
async function cover(i) { const m = mats[i]; const end = tube.localToWorld(V3(6.05, 0, 0)); await carry(m, [end.x, end.y, end.z], [0, Math.PI / 2 - 0.2, 0], { h: 3, ms: 800 }); m.scale.setScalar(0.85); sfx('foil'); showView(M[i][2], M[i][0] + ': ' + M[i][3]); addNote(M[i][0], M[i][3]); await wait(900); await carry(m, [-14 + i * 5, 0.06, 14], [-Math.PI / 2, 0, 0], { h: 3, ms: 600 }); m.scale.setScalar(1); }
