// ===== ما الذي يجعلُ المصباحَ الكهربائيَّ يضيء؟ — العلوم · الصف الثاني · ف٢ · ص ١٤١ =====
import { startLab, THREE, V3, scene, carry, moveTo, tween, wait, camTo, sfx, addNote, blob, makeBattery, makeBulb, makeWire, choose, tagAt, AR } from '../../engine/ui.js';
let bat, bulb, wires = [], ok = 0;
const PLUS = V3(-2.5, 1, 4), MINUS = V3(-12.5, 1, 4), B1 = V3(9.4, 1.4, 0), B2 = V3(10.6, 0.5, 0);
function setWires(mode) { wires.forEach((w) => scene.remove(w)); wires = [];
  const A = mode === 'none' ? [] : [[PLUS, V3(2, 2, 4), V3(7, 2, 1), B1]]; if (mode === 'closed') A.push([MINUS, V3(-12, 1.2, -4), V3(5, 1.2, -4), V3(12, 0.8, -1), B2]); if (mode === 'open') A.push([MINUS, V3(-12, 1.2, -4), V3(0, 1.2, -5), V3(4, 0.4, -4.5)]);
  A.forEach((p, i) => { const w = makeWire(p, i ? 0x212121 : 0xd32f2f); scene.add(w); wires.push(w); }); }
startLab({
  short: 'الدائرة الكهربائية', title: 'ما الذي يجعلُ المصباحَ الكهربائيَّ يضيء؟', page: 141, grade: 'الثاني',
  materials: ['أسلاك', 'بطّاريّة', 'مصباحٌ كهربائيّ'], safety: 'أحذر! لا ألمسُ مقابسَ الكهرباءِ في الجدار، وأستعملُ البطّاريّةَ فقط.',
  hyp: { lead: 'أصلُ البطّاريّةَ والمصباحَ والأسلاكَ بطرقٍ مختلفة.', q: 'أتوقّعُ أنّ المصباحَ يضيءُ عندما …', opts: [{ k: 'closed', t: 'تتّصلُ الأسلاكُ بطرفَي البطّاريّةِ والمصباحِ في مسارٍ مغلق' }, { k: 'one', t: 'أصلُ سلكًا واحدًا فقط' }, { k: 'touch', t: 'ألمسُ المصباحَ بالبطّاريّة دونَ أسلاك' }], good: 'closed' },
  overview: [[0, 22, 30], [0, 1, 0]],
  build() { bat = makeBattery(10); bat.scale.setScalar(1); bat.rotation.z = -Math.PI / 2; bat.position.set(-7.5, 1, 4); scene.add(bat); blob(bat, 5, 0.4);
    bulb = makeBulb(); bulb.position.set(10, 0, 0); bulb.scale.setScalar(1.6); scene.add(bulb); blob(bulb, 3, 0.4);
    tagAt('+', [-2.5, 3.4, 4], { w: 1.4, h: 1.4, color: '#c62828', font: 120 }); tagAt('−', [-12.5, 3.4, 4], { w: 1.4, h: 1.4, color: '#212121', font: 120 }); },
  steps: [
    { title: 'أتوقّع', hint: 'البطّاريّة', target: () => bat, cam: [[0, 20, 26], [0, 1, 0]], text: 'أتوقّع: كيف يمكنُ أن أوصلَ البطّاريّةَ والمصباحَ والأسلاكَ حتّى يضيءَ المصباح؟ أسجّلُ أفكاري.', async run() { await wait(300); } },
    { title: 'أجرّبُ أفكاري', hint: 'الأسلاك', target: () => bulb, cam: [[0, 22, 26], [0, 1, 0]], tip: 'لا أصلُ طرفَي البطّاريّةِ بسلكٍ وحدَه دونَ المصباح.', text: 'أحذر! أجرّبُ أفكاري. أيُّها جعلَ المصباحَ يضيء، وأيُّها لم ينجح؟',
      async run() { const opts = ['سلكٌ واحدٌ من الطرفِ (+) إلى المصباح', 'سلكانِ لكنّ أحدَهما غيرُ موصولٍ بالمصباح', 'سلكانِ يصلانِ طرفَي البطّاريّةِ بطرفَي المصباح'], modes = ['one', 'open', 'closed']; const tried = new Set();
        let left = [0, 1, 2]; while (left.length) { const k = await choose('أجرّبُ طريقة:', left.map((i) => opts[i])); const c = left[k]; left = left.filter((i) => i !== c); sfx('click'); setWires(modes[c]); await wait(400); const on = c === 2; bulb.userData.on(on, 1); sfx(on ? 'beep' : 'tap'); if (on) ok++; addNote('المحاولة: ' + opts[c], on ? 'أضاءَ المصباح ✔' : 'لم يضئِ المصباح'); await wait(900); }
        addNote('عددُ الطرقِ الناجحة', AR(ok)); },
      q: [{ p: 'متى أضاءَ المصباح؟', o: ['عندما اتّصلتِ الأسلاكُ بالبطّاريّةِ والمصباحِ في مسارٍ مغلقٍ تمامًا', 'عندما وصلتُ سلكًا واحدًا', 'عندما فصلتُ الأسلاك'], a: 0, ex: 'يضيءُ المصباحُ عندما تكتملُ الدائرةُ الكهربائيّة.' }] },
    { title: 'أسجّلُ البيانات', hint: 'المصباح', target: () => bulb, cam: [[6, 14, 18], [8, 3, 0]], text: 'أسجّلُ البيانات: أتناقشُ مع مجموعتي. لماذا لم يضئِ المصباحُ في بعضِ المحاولات؟',
      async run() { setWires('open'); bulb.userData.on(false); sfx('tap'); await wait(700); setWires('closed'); bulb.userData.on(true); sfx('beep'); },
      q: [{ p: 'لماذا لم يضئِ المصباحُ في بعضِ المحاولات؟', o: ['لأنّ المسارَ كانَ مفتوحًا فلم تتحرّكِ الكهرباء', 'لأنّ البطّاريّةَ كبيرة', 'لأنّ المصباحَ جديد'], a: 0, ex: 'إذا كانَ أحدُ الأسلاكِ غيرَ موصولٍ تكونُ الدائرةُ مفتوحةً فلا يضيءُ المصباح.' }] }
  ],
  concl: '<p><b>أستنتج:</b> يضيءُ المصباحُ عندما تتّصلُ الأسلاكُ بطرفَي البطّاريّةِ وبالمصباحِ في مسارٍ مغلقٍ تمامًا يسمّى الدائرةَ الكهربائيّةَ المغلقة. وإذا كانَ المسارُ مفتوحًا لا تتحرّكُ الكهرباءُ ولا يضيءُ المصباح.</p>',
  more: 'أضيفُ مفتاحًا كهربائيًّا إلى الدائرة، وأجرّبُ فتحَه وإغلاقَه.'
});
