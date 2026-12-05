// ===== كيف تؤثّرُ مقاومةُ الهواءِ في سقوطِ ثقلٍ إلى الأرض؟ — العلوم · الصف السادس · ف٢ · ص ١٣٩ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, steel, makeBall, tagAt, lab } from '../../engine/ui.js';
let wA, wB, chute, lines = [], paper; const TOP = 26;
function weight() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.4, 24), new THREE.MeshPhysicalMaterial({ color: 0x9e9e9e, metalness: 0.9, roughness: 0.3 })); g.add(b); const h = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.08, 6, 16), steel); h.position.y = 1.1; g.add(h); g.traverse((m) => m.castShadow = true); return g; }
function syncLines() { const top = chute.position; const corners = [[-3, -3], [3, -3], [-3, 3], [3, 3]]; corners.forEach(([x, z], i) => { const a = V3(top.x + x, top.y - 0.1, top.z + z), b = wA.position.clone().add(V3(0, 1.2, 0)); const d = b.clone().sub(a); lines[i].scale.y = d.length(); lines[i].position.copy(a).add(d.multiplyScalar(0.5)); lines[i].quaternion.setFromUnitVectors(V3(0, 1, 0), b.clone().sub(a).normalize()); }); }
startLab({
  short: 'المظلّة ومقاومة الهواء', title: 'كيف تؤثّرُ مقاومةُ الهواءِ في سقوطِ ثقلٍ إلى الأرض؟', page: 139, grade: 'السادس',
  materials: ['ثقلانِ متماثلانِ بخطّافين', 'أربعةُ خيوطٍ متساويةِ الطول', 'ورقةُ طباعة', 'مثقبُ أوراق'], safety: 'أُسقطُ الثقلينِ في مكانٍ خالٍ ولا أقفُ تحتَهما.',
  hyp: { lead: 'أُسقطُ ثقلًا بمظلّةٍ وثقلًا دونَ مظلّةٍ في اللحظةِ نفسِها.', q: 'أتوقّعُ أنّ الثقلَ الذي يصلُ إلى الأرضِ أوّلًا هو …', opts: [{ k: 'plain', t: 'الثقلُ دونَ مظلّة' }, { k: 'chute', t: 'الثقلُ ذو المظلّة' }, { k: 'same', t: 'يصلانِ معًا' }], good: 'plain' },
  overview: [[0, 16, 44], [0, 12, 0]],
  build() { wA = weight(); wA.position.set(-5, 0.7, 10); wB = weight(); wB.position.set(5, 0.7, 10); scene.add(wA, wB); blob(wA, 1.5, 0.4); blob(wB, 1.5, 0.4);
    paper = new THREE.Mesh(new THREE.PlaneGeometry(7, 7, 8, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, roughness: 0.8 })); paper.rotation.x = -Math.PI / 2; paper.position.set(-16, 0.05, 10); scene.add(paper);
    chute = new THREE.Mesh(new THREE.SphereGeometry(4.3, 24, 10, 0, 6.29, 0, 0.9), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, roughness: 0.8 })); chute.scale.y = 0.6; chute.visible = false; chute.castShadow = true; scene.add(chute);
    for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 4), new THREE.MeshStandardMaterial({ color: 0xffffff })); l.visible = false; scene.add(l); lines.push(l); } },
  steps: [
    { title: 'أثقبُ الورقة', hint: 'الورقة', target: () => paper, cam: [[-12, 12, 22], [-16, 0, 10]], text: 'أثقبُ قطعةَ الورقِ عندَ كلِّ زاويةٍ بالمثقب.', async run() { for (let i = 0; i < 4; i++) { sfx('tap'); await wait(250); } } },
    { title: 'أصنعُ المظلّة', hint: 'الثقل الأوّل', target: () => wA, cam: [[-6, 12, 26], [-6, 3, 8]], text: 'أصنعُ مظلّةً بربطِ خيطٍ عندَ كلِّ ثقب، ثم أربطُ الطرفَ الآخرَ لكلٍّ منها بخطّافِ أحدِ الثقلين.',
      async run() { paper.visible = false; chute.visible = true; lines.forEach((l) => l.visible = true); chute.position.set(-5, 7, 10); syncLines(); sfx('foil'); lab.hooks.push(syncLines); await wait(300); } },
    { title: 'أُسقطُهما معًا', hint: 'الثقلين', target: () => wB, cam: [[0, 14, 44], [0, 12, 0]], text: 'أجرّب: أُسقطُ الثقلَ المربوطَ بالمظلّةِ والثقلَ الآخرَ من الارتفاعِ نفسِه في اللحظةِ نفسِها، وأسجّلُ: هل وصلا معًا؟',
      async run() { await Promise.all([moveTo(wA, [-5, TOP, 0], 900), moveTo(wB, [5, TOP, 0], 900), moveTo(chute, [-5, TOP + 6, 0], 900)]); await wait(500); sfx('tap');
        let landedB = false; await tween(3600, (t) => { const yB = TOP - (TOP - 0.7) * (t / 0.35) ** 2; wB.position.y = Math.max(0.7, yB); if (wB.position.y <= 0.7 && !landedB) { landedB = true; sfx('clink'); tagAt('وصلَ أوّلًا', [5, 4, 0], { w: 4, h: 1.2, color: '#c62828' }); }
          wA.position.y = Math.max(0.7, TOP - (TOP - 0.7) * t); wA.position.x = -5 + Math.sin(t * 8) * 0.6; chute.position.set(wA.position.x, wA.position.y + 6, 0); chute.rotation.z = Math.sin(t * 8) * 0.08; }, (t) => t); sfx('clink');
        addNote('الثقلُ دونَ مظلّة', 'وصلَ إلى الأرضِ أوّلًا وبسرعة'); addNote('الثقلُ ذو المظلّة', 'سقطَ ببطءٍ ووصلَ متأخّرًا'); },
      q: [{ p: 'هل أثّرَ وجودُ المظلّةِ في سرعةِ سقوطِ الثقل؟', o: ['نعم؛ وصلَ متأخّرًا لأنّ مقاومةَ الهواءِ على سطحِ المظلّةِ العريضِ أبطأتْه', 'لا؛ وصلا معًا', 'نعم؛ وصلَ أسرع'], a: 0, ex: 'المساحةُ الكبيرةُ للمظلّةِ تزيدُ مقاومةَ الهواء.' }, { p: 'ما القوى المؤثّرةُ في كلٍّ من الثقلين؟', o: ['الجاذبيّةُ إلى أسفل، ومقاومةُ الهواءِ إلى أعلى (أكبرُ في الثقلِ ذي المظلّة)', 'الجاذبيّةُ فقط', 'المغناطيسيّة'], a: 0, ex: 'الجاذبيّةُ متساويةٌ على الثقلين، والفرقُ في مقاومةِ الهواء.' }] }
  ],
  concl: '<p><b>أستنتج:</b> الثقلانِ متماثلان، لكنّ الثقلَ ذا المظلّةِ سقطَ ببطءٍ ووصلَ متأخّرًا؛ لأنّ <b>مقاومةَ الهواء</b> على سطحِ المظلّةِ العريضِ تؤثّرُ إلى أعلى عكسَ <b>الجاذبيّة</b> فتبطئُ السقوط.</p>',
  more: 'أصنعُ مظلّةً أكبرَ وأخرى أصغر. أيُّهما تهبطُ أبطأ؟'
});
