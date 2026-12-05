// ===== كيف ينتشرُ الضوء؟ — العلوم · الصف الثالث · ف٢ · ص ١٥٧ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeTorch, makeMirror, makeBeam, dark, RoundedBoxGeometry, lab } from '../../engine/ui.js';
let torch, mirror, wall, spot, b1, b2, target, ang = 0.35, live = false; const MY = 6;
function trace() { [b1, b2].forEach((b) => b && scene.remove(b)); if (!live) return; const s = torch.localToWorld(V3(0, 0, 5)); const m = mirror.position.clone(); const n = V3(0, 0, 1).applyQuaternion(mirror.quaternion); const d = m.clone().sub(s).normalize(); const r = d.clone().sub(n.clone().multiplyScalar(2 * d.dot(n)));
  const t = (-20 - m.z) / r.z; const hit = m.clone().add(r.clone().multiplyScalar(t > 0 ? t : 40)); b1 = makeBeam(s, m, 0xfff2a8, 0.15); b2 = makeBeam(m, hit, 0xfff2a8, 0.15); scene.add(b1, b2); spot.position.set(hit.x, hit.y, -19.8); spot.visible = t > 0 && hit.y > 0; spot.userData.hit = hit; }
startLab({
  short: 'انعكاس الضوء', title: 'كيف ينتشرُ الضوء؟', page: 157, grade: 'الثالث',
  materials: ['مصباح', 'مرآة', 'ورقة'], safety: 'لا أوجّهُ الضوءَ المنعكسَ إلى عيونِ زملائي.',
  hyp: { lead: 'يسلّطُ زميلي ضوءَ المصباحِ على مرآةٍ أمسكُها.', q: 'أتوقّعُ أنّ الضوءَ عندما يسقطُ على المرآة …', opts: [{ k: 'reflect', t: 'يرتدُّ عنها في خطٍّ مستقيمٍ باتّجاهٍ جديد' }, { k: 'stop', t: 'يختفي داخلَها' }, { k: 'bend', t: 'ينحني ويدورُ حولَها' }], good: 'reflect' },
  overview: [[0, 22, 40], [0, 6, -6]],
  build() { wall = new THREE.Mesh(new RoundedBoxGeometry(40, 16, 0.6, 2, 0.2), new THREE.MeshStandardMaterial({ color: 0xeeeeee, roughness: 0.9 })); wall.position.set(0, 8, -20.4); wall.receiveShadow = true; scene.add(wall);
    target = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.6, 32), new THREE.MeshBasicMaterial({ color: 0xd32f2f })); target.position.set(-10, 7, -19.9); scene.add(target);
    spot = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshBasicMaterial({ color: 0xfff7c2, toneMapped: false })); spot.visible = false; scene.add(spot);
    mirror = makeMirror(5, 4); mirror.position.set(4, MY, 0); mirror.rotation.y = ang; scene.add(mirror); blob(mirror, 3, 0.35, false);
    torch = makeTorch(); torch.position.set(18, 1, 14); torch.rotation.z = Math.PI / 2; scene.add(torch); lab.hooks.push(trace); },
  steps: [
    { title: 'أستعدّ', hint: 'المصباح', target: () => torch, cam: [[10, 18, 34], [4, 5, 0]], text: 'أحملُ مرآةً وأضعُها أمامي، ثم أطلبُ إلى زميلي تسليطَ الضوءِ على المرآة.',
      async run() { await tween(800, (t) => dark(t * 0.75)); await carry(torch, [20, MY, 14], [0, 0, 0], { h: 3, ms: 900 }); torch.lookAt(mirror.position); sfx('click'); torch.userData.on(true, 600); live = true; } },
    { title: 'ألاحظ', hint: 'المرآة', target: () => mirror, cam: [[0, 26, 30], [0, 4, -4]], text: 'ألاحظ: ماذا يحدثُ لشعاعِ المصباحِ المضاء؟', async run() { await wait(800); addNote('الشعاع', 'سقطَ على المرآةِ وارتدَّ في خطٍّ مستقيمٍ إلى الحائط'); },
      q: [{ p: 'ماذا يحدثُ لشعاعِ الضوءِ عندَ سقوطِه على المرآة؟', o: ['يرتدُّ (ينعكس) في خطٍّ مستقيم', 'يختفي', 'ينحني حولَ المرآة'], a: 0, ex: 'الضوءُ ينعكسُ عن المرآةِ في خطٍّ مستقيم.' }] },
    { title: 'أحرّكُ المرآة', hint: 'المرآة', target: () => mirror, cam: [[0, 26, 30], [0, 4, -6]], text: 'أحرّكُ المرآةَ قليلًا. ماذا يحدثُ للبقعةِ المضيئةِ على الحائط؟',
      async run() { await tween(2200, (t) => { mirror.rotation.y = ang + Math.sin(t * 6.28) * 0.18; }); mirror.rotation.y = ang; addNote('عندَ تحريكِ المرآة', 'تحرّكتِ البقعةُ المضيئةُ على الحائط'); },
      q: [{ p: 'ماذا حدثَ عندما حرّكتُ المرآة؟', o: ['تغيّرَ مكانُ البقعةِ المضيئةِ على الحائط', 'انطفأ المصباح', 'بقيتِ البقعةُ في مكانِها'], a: 0, ex: 'تغييرُ ميلِ المرآةِ يغيّرُ اتّجاهَ الضوءِ المنعكس.' }] },
    { title: 'أصيبُ الهدف', hint: 'المرآة', target: () => mirror, cam: [[0, 24, 30], [-4, 5, -8]], text: 'أجرّب: أختارُ موقعًا على الحائط (الدائرةُ الحمراء). هل يمكنُ أن أجعلَ الضوءَ يرتدُّ ويسقطُ عليه؟',
      async run() { let best = ang, bd = 1e9; for (let a = -0.2; a < 1.2; a += 0.01) { mirror.rotation.y = a; mirror.updateMatrixWorld(); trace(); const h = spot.userData.hit; const d = Math.abs(h.x - target.position.x); if (d < bd) { bd = d; best = a; } } mirror.rotation.y = ang;
        await tween(1600, (t) => mirror.rotation.y = ang + (best - ang) * t); sfx('clink'); target.material.color.set(0x2e7d32); addNote('الهدف', 'أدرتُ المرآةَ حتّى سقطَ الضوءُ المنعكسُ على الهدف'); },
      q: [{ p: 'كيف يتحرّكُ الضوءُ عندما يسقطُ على المرآة؟', o: ['خطٌّ مستقيمٌ إلى المرآة، ثم خطٌّ مستقيمٌ آخرُ يرتدُّ في اتّجاهٍ مختلف', 'خطٌّ منحنٍ', 'يتوقّفُ عندَ المرآة'], a: 0, ex: 'ينتشرُ الضوءُ في خطوطٍ مستقيمة، ويغيّرُ اتّجاهَه عندما ينعكسُ عن المرآة.' }] }
  ],
  concl: '<p><b>أستنتج:</b> ينتشرُ الضوءُ في خطوطٍ مستقيمة. وعندما يسقطُ على المرآةِ يرتدُّ (ينعكس) في خطٍّ مستقيمٍ باتّجاهٍ جديد، ويتغيّرُ مكانُ البقعةِ المضيئةِ عندما أحرّكُ المرآةَ أو المصباح.</p>',
  more: 'أستعملُ مرآتينِ لأوصلَ الضوءَ إلى مكانٍ لا يصلُ إليه مباشرة.'
});
