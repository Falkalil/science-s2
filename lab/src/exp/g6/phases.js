// ===== لماذا يظهرُ القمرُ بأشكالٍ مختلفة؟ — العلوم · الصف السادس · ف٢ · ص ٢٣ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeTorch, makeMoonBall, dark, AR } from '../../engine/ui.js';
let torch, moon, head, inset, R = 9, ang = 0; const C = V3(6, 8, 0);
const names = ['محاق', 'هلالٌ متزايد', 'تربيعٌ أوّل', 'أحدبُ متزايد', 'بدر', 'أحدبُ متناقص', 'تربيعٌ أخير', 'هلالٌ متناقص'];
startLab({
  short: 'أطوار القمر', title: 'لماذا يظهرُ القمرُ بأشكالٍ مختلفة؟', page: 23, grade: 'السادس',
  materials: ['مصباحٌ يدويّ', 'كرةٌ بيضاءُ تمثّلُ القمر', 'غرفةٌ مظلمة'], safety: 'لا أنظرُ إلى ضوءِ المصباحِ مباشرة.',
  hyp: { lead: 'أدورُ حولَ نفسي وأنا أمسكُ كرةً أمامَ مصباحٍ ثابت.', q: 'أتوقّعُ أنّ الجزءَ المضاءَ الذي أراه من الكرة …', opts: [{ k: 'change', t: 'يتغيّرُ حسبَ موقعِ الكرةِ بالنسبةِ إليّ وإلى المصباح' }, { k: 'same', t: 'يبقى نفسَه دائمًا' }], good: 'change' },
  overview: [[6, 26, 30], [6, 6, 0]],
  build() { torch = makeTorch(0xffb300); torch.position.set(-24, 8, 0); torch.rotation.y = Math.PI / 2; scene.add(torch);
    head = new THREE.Mesh(new THREE.SphereGeometry(2, 30, 20), new THREE.MeshStandardMaterial({ color: 0xd7a17a })); head.position.copy(C); scene.add(head); const body = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.4, 6, 20), new THREE.MeshStandardMaterial({ color: 0x1565c0 })); body.position.set(C.x, 3, 0); scene.add(body);
    moon = makeMoonBall(1.3); scene.add(moon); place(Math.PI);
    
    inset = document.createElement('div'); inset.style.cssText = 'position:fixed;left:24px;top:90px;z-index:6;display:none;flex-direction:column;align-items:center;gap:6px;pointer-events:none'; inset.innerHTML = '<canvas width="200" height="200" style="border-radius:50%;border:5px solid #263238;background:#000"></canvas><b style="font:800 14px Tajawal;color:#fff;background:rgba(0,0,0,.6);padding:4px 12px;border-radius:12px"></b>'; document.body.appendChild(inset); },
  steps: [
    { title: 'أثبّتُ المصباح', hint: 'المصباح', target: () => torch, cam: [[6, 26, 30], [0, 6, 0]], text: 'أثبّتُ المصباحَ في طرفِ الغرفةِ ليمثّلَ الشمس، وأطفئُ الأضواء.', async run() { await tween(900, (t) => dark(t * 0.95)); sfx('click'); torch.userData.on(true, 2500); torch.userData.light.angle = 0.6; } },
    { title: 'أمسكُ الكرة', hint: 'الكرة', target: () => moon, cam: [[6, 26, 30], [6, 6, 0]], text: 'أمسكُ الكرةَ أمامي بذراعٍ ممدودة (أنا الأرض).', async run() { inset.style.display = 'flex'; snap(); await wait(400); } },
    { title: 'أدورُ وأراقب', hint: 'الكرة', target: () => moon, cam: [[6, 30, 22], [6, 6, 0]], text: 'أدورُ حولَ نفسي ببطءٍ وأراقبُ الجزءَ المضاءَ من الكرةِ في كلِّ موقع، وأرسمُه.',
      async run() { for (let i = 0; i < 8; i++) { const a0 = ang, a1 = Math.PI + (i + 0) * Math.PI / 4 + (i ? 0 : 0.001); await tween(700, (t) => { place(a0 + (a1 - a0) * t); snap(); }); inset.querySelector('b').textContent = names[i]; snap(); addNote('الموقع ' + AR(i + 1), names[i]); await wait(700); } },
      q: [{ p: 'ماذا لاحظتُ عن الجزءِ المضاءِ من الكرة؟', o: ['نصفُها مضاءٌ دائمًا، لكنّ الجزءَ الذي أراه منه يتغيّرُ حسبَ موقعِها', 'يتغيّرُ الجزءُ المضاءُ نفسُه لأنّ المصباحَ يتحرّك', 'أرى الكرةَ مضاءةً كلَّها دائمًا'], a: 0, ex: 'المصباحُ يضيءُ نصفَ الكرةِ دائمًا، والذي يتغيّرُ هو ما أراه منه.' }] },
    { title: 'أستنتج', hint: 'الكرة', target: () => moon, cam: [[6, 26, 30], [6, 6, 0]], text: 'أستنتج: لماذا يظهرُ القمرُ بأشكالٍ مختلفة؟', async run() { await wait(300); },
      q: [{ p: 'لماذا يظهرُ القمرُ بأشكالٍ مختلفة؟', o: ['لأنّه يدورُ حولَ الأرضِ فتتغيّرُ مساحةُ الجزءِ المضاءِ المواجهِ لنا', 'لأنّ ظلَّ الأرضِ يغطّيه كلَّ ليلة', 'لأنّ الغيومَ تغطّي أجزاءً منه'], a: 0, ex: 'هذه أطوارُ القمر، وتتكرّرُ كلَّ ٢٩٫٥ يومًا تقريبًا.' }] }
  ],
  concl: '<p><b>أستنتج:</b> الشمسُ تضيءُ نصفَ القمرِ دائمًا. وبما أنّ القمرَ يدورُ حولَ الأرض، يتغيّرُ الجزءُ المضاءُ الذي نراه منه، فيظهرُ بأشكالٍ مختلفة تسمّى <b>أطوارَ القمر</b>: محاق، هلال، تربيع، أحدب، بدر.</p>',
  more: 'أرصدُ القمرَ كلَّ ليلةٍ مدّةَ شهر، وأرسمُ شكلَه وأقارنُه بنموذجي.'
});
function place(a) { ang = a; moon.position.set(C.x + Math.cos(a) * R, 9.5, Math.sin(a) * R); head.lookAt(moon.position); }
function snap() { if (!inset || inset.style.display === 'none') return; const toSun = V3(-1, 0, 0), toObs = head.position.clone().sub(moon.position).normalize(); const k = (1 + toSun.dot(toObs)) / 2; const right = Math.sin(ang) < 0 ? 1 : -1; drawPhase(inset.querySelector('canvas').getContext('2d'), k, right); }
function drawPhase(c, k, right) { const W = 200, r = 88; c.fillStyle = '#000'; c.fillRect(0, 0, W, W); c.save(); c.translate(W / 2, W / 2); c.fillStyle = '#2a2a2e'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#eceae4';
  c.beginPath(); c.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, right < 0); c.closePath(); c.fill(); c.fillStyle = k < 0.5 ? '#2a2a2e' : '#eceae4'; c.beginPath(); c.ellipse(0, 0, Math.max(0.5, r * Math.abs(1 - 2 * k)), r, 0, 0, 7); c.fill(); c.restore(); }
