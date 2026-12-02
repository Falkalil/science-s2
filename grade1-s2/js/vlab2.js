// المختبراتُ الافتراضيّة — العلوم الصف الأول – الجزء الثاني (أنشطة «أستكشف» من الكتاب)
const AR = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
function css() { if (document.getElementById('vlCSS2')) return; const s = document.createElement('style'); s.id = 'vlCSS2'; s.textContent = `
.vl2{margin-top:8px}.vl2 .stage{background:linear-gradient(180deg,#dff1ff 0%,#f4fbff 62%,#e9dcc4 62%,#dccaa8 100%);border-radius:16px;border:1px solid #c9dcef;overflow:hidden;position:relative}
.vl2 .stage svg{display:block;width:100%;height:auto;touch-action:manipulation}
.vl2 .ctl{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
.vl2 .ctl button{border:0;border-radius:12px;padding:10px 14px;font:inherit;font-weight:800;background:#3a7ae0;color:#fff;box-shadow:0 3px 0 #2a5ab0;min-height:44px}
.vl2 .ctl button.g{background:#2f8f6a;box-shadow:0 3px 0 #1f6f50}.vl2 .ctl button.s{background:#fff;color:#5a4a36;box-shadow:0 3px 0 #d9c9a8;border:1px solid #d9c9a8}.vl2 .ctl button.o{background:#ff8a1e;box-shadow:0 3px 0 #c8600a}
.vl2 .ctl button.on{outline:3px solid #ffcf3a}
.vl2 .msg{background:#fffbea;border-top:2px solid #f0d890;padding:8px 14px;font-weight:800;color:#3a2a10;text-align:center;font-size:16px;min-height:24px}
.vl2 .pred{background:#fff8e6;border:1px dashed #e0a830;border-radius:14px;padding:10px;margin:8px 0}
.vl2 table{width:100%;border-collapse:collapse;margin-top:6px;font-size:15px;background:#fff}.vl2 th,.vl2 td{border:1px solid #d9e4f0;padding:6px;text-align:center}.vl2 th{background:#eaf3ff;color:#1a4a9a}
.vl2 .concl{background:#eefaf3;border:1px solid #bfe3cf;border-radius:14px;padding:10px 12px;margin-top:8px;display:none;font-weight:700;line-height:1.8}.vl2 .concl.show{display:block}
.vl2 input[type=range]{width:100%;accent-color:#3a7ae0;height:30px}
`; document.head.appendChild(s); }
function shell(box, html) { css(); box.innerHTML = `<div class="vl2">${html}</div>`; return box.firstElementChild; }
function loop(box, fn) { let last = performance.now(); const f = t => { if (!box.isConnected) return; fn(Math.min(.1, (t - last) / 1000), t / 1000); last = t; requestAnimationFrame(f); }; requestAnimationFrame(f); }
function predict(root, q, opts, good, onPick) {
  const p = root.querySelector('.pred'); p.innerHTML = `<b>أتوقّعُ أوّلًا:</b> ${q}<div class="chips">${opts.map((o, i) => `<button class="chip" data-p="${i}">${o}</button>`).join('')}</div>`;
  let v = null; p.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { p.querySelectorAll('[data-p]').forEach(x => x.classList.remove('on')); b.classList.add('on'); v = +b.dataset.p; onPick && onPick(v); });
  return { get: () => v, check: () => { if (v === null) return null; p.querySelectorAll('[data-p]').forEach((b, i) => { b.classList.toggle('ok', i === good); b.classList.toggle('no', i === v && v !== good); }); return v === good; } };
}

/* ١) أداةُ الطقس: الشريطُ الورقيّ (ص ١٣) */
export function labWindstrip(box, api) {
  const R = shell(box, `<div class="pred"></div><div class="stage"><svg viewBox="0 0 600 300"></svg><div class="msg">اخترْ يومًا، ثم ارفعِ الأداةَ في الخارج.</div></div>
    <div class="ctl"><button data-d="0">🌤️ يومٌ هادئ</button><button data-d="1">🌬️ نسيمٌ خفيف</button><button data-d="2">💨 رياحٌ قويّة</button><button class="o" id="up">⬆️ أرفعُ الأداة</button></div>
    <table><thead><tr><th>اليوم</th><th>حركةُ الشريط</th></tr></thead><tbody id="tb"></tbody></table><div class="concl"></div>`);
  const pr = predict(R, 'ما حالةُ الطقسِ التي تساعدُني هذه الأداةُ على تعرّفِها؟', ['درجةُ الحرارة', 'حركةُ الهواء (الرياح)', 'كمّيّةُ المطر'], 1);
  const svg = R.querySelector('svg'), msg = R.querySelector('.msg'); let d = 0, up = false, t = 0; const seen = {};
  const N = ['يومٌ هادئ', 'نسيمٌ خفيف', 'رياحٌ قويّة'], A = ['يتدلّى إلى أسفل', 'يتحرّكُ قليلًا', 'يطيرُ عاليًا ويرفرف'];
  R.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { d = +b.dataset.d; up = false; R.querySelectorAll('[data-d]').forEach(x => x.classList.toggle('on', x === b)); msg.textContent = 'اليوم: ' + N[d] + '. ارفعِ الأداة!'; });
  R.querySelector('#up').onclick = () => {
    up = true; msg.textContent = 'الشريطُ ' + A[d] + '.';
    if (!seen[d]) { seen[d] = 1; R.querySelector('#tb').insertAdjacentHTML('beforeend', `<tr><td>${N[d]}</td><td>${A[d]}</td></tr>`); api.award(1, 'سجّلتَ ملاحظة'); }
    if (Object.keys(seen).length === 3) { const c = R.querySelector('.concl'); c.classList.add('show'); const ok = pr.check(); c.innerHTML = `✅ <b>أستنتج:</b> الشريطُ الورقيُّ يتحرّكُ مع حركةِ الهواء؛ فهو يساعدُني على معرفةِ <b>الرياح</b>: هل هي هادئةٌ أم قويّة، وفي أيِّ اتّجاهٍ تهبّ. ${ok === true ? '🌟 توقّعُك صحيح!' : ''}`; if (!R._aw) { R._aw = 1; api.award(2, 'أكملتَ المختبر'); } }
  };
  loop(box, dt => {
    t += dt; const lift = up ? [0, .45, 1][d] : 0, y0 = up ? 70 : 150; let pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12, ang = (1 - lift) * 1.45 + .08; const x = 300 - 6 - u * 170 * Math.sin(ang) - (up ? Math.sin(t * (4 + d * 5) + u * 6) * 6 * u * (d + .3) : 0), y = y0 + u * 170 * Math.cos(ang) + (up ? Math.sin(t * (5 + d * 4) + u * 5) * 8 * u * d : 0); pts.push([x, y]); }
    const path = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    svg.innerHTML = `<rect width="600" height="300" fill="${['#e8f6ff', '#dff0ff', '#cfe4f4'][d]}"/>${d === 2 ? [0, 1, 2, 3].map(i => `<path d="M${(t * 300 + i * 160) % 700 - 100} ${60 + i * 50} q40 -14 80 0" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>`).join('') : ''}
      <rect x="0" y="250" width="600" height="50" fill="#8bc26a"/><g transform="translate(0 ${up ? 0 : 80})"><rect x="300" y="${y0 - 10}" width="12" height="230" rx="5" fill="#d9a35a" stroke="#a87430"/>
      <path d="${path}" stroke="#e02424" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="292" y="${y0 - 6}" width="28" height="16" rx="4" fill="#ffd94a" stroke="#c8a020"/></g>`;
  });
}

/* ٢) كيف تدفئُنا الملابس؟ (ص ١٩) */
export function labWarmjar(box, api) {
  const R = shell(box, `<div class="pred"></div><div class="stage"><svg viewBox="0 0 600 300"></svg><div class="msg">اضغطْ «ابدأ» وراقبْ مقياسَي الحرارة.</div></div>
    <div class="ctl"><button class="g" id="go">▶ ابدأ: ماءٌ دافئٌ في الوعاءين</button><button id="ff">⏩ مرّتْ ١٠ دقائق</button><button class="s" id="rs">🔄 من البداية</button></div>
    <table><thead><tr><th>الوعاء</th><th>في البداية</th><th>بعدَ ١٠ دقائق</th></tr></thead><tbody><tr><td>ملفوفٌ بالقماش</td><td id="a0">—</td><td id="a1">—</td></tr><tr><td>بلا قماش</td><td id="b0">—</td><td id="b1">—</td></tr></tbody></table><div class="concl"></div>`);
  const pr = predict(R, 'أيُّ الوعاءينِ سيبقى دافئًا؟', ['الوعاءُ الملفوفُ بالقماش', 'الوعاءُ بلا قماش', 'كلاهما بالدرجةِ نفسِها'], 0);
  const svg = R.querySelector('svg'), msg = R.querySelector('.msg'); let run = false, m = 0, TA = 40, TB = 40;
  const draw = () => { const col = (x, T, lab, wrap) => `<g transform="translate(${x} 0)">${wrap ? `<rect x="-62" y="96" width="124" height="150" rx="16" fill="#2a5cc8"/><path d="M-62 120 h124 M-62 150 h124 M-62 180 h124 M-62 210 h124" stroke="#1a3c90" stroke-width="3"/>` : ''}<rect x="-52" y="100" width="104" height="142" rx="12" fill="#e8f6ff" stroke="#8ab" stroke-width="3" opacity="${wrap ? .25 : 1}"/><rect x="-46" y="${242 - 120}" width="92" height="116" rx="8" fill="#ffb07a" opacity="${wrap ? .25 : .5 + (T - 20) / 60}"/>
      ${[0, 1, 2].map(i => run || m ? `<path d="M${-20 + i * 20} 90 q-8 -14 0 -28 q8 -14 0 -28" stroke="#ccc" stroke-width="3" fill="none" opacity="${(T - 24) / 20}"/>` : '').join('')}
      <rect x="66" y="40" width="16" height="200" rx="8" fill="#fff" stroke="#999"/><circle cx="74" cy="244" r="14" fill="#e02424"/><rect x="70" y="${240 - (T - 10) * 5}" width="8" height="${(T - 10) * 5}" fill="#e02424"/><text x="74" y="30" text-anchor="middle" font-size="20" font-weight="800" fill="#b01818">${AR(Math.round(T))}°</text>
      <text x="0" y="285" text-anchor="middle" font-size="18" font-weight="800" fill="#2a2a2a">${lab}</text></g>`;
    svg.innerHTML = `<rect width="600" height="300" fill="#f4f8fb"/><rect x="0" y="246" width="600" height="54" fill="#5ab05a"/>${col(170, TA, 'ملفوفٌ بالقماش', true)}${col(420, TB, 'بلا قماش', false)}`; };
  draw();
  R.querySelector('#go').onclick = () => { run = true; m = 0; TA = TB = 40; R.querySelector('#a0').textContent = R.querySelector('#b0').textContent = AR(40) + '°'; msg.textContent = 'الوقتُ يمرّ…'; };
  R.querySelector('#ff').onclick = () => { if (!run && !m) return R.querySelector('#go').click(); m = 10; TA = 37; TB = 30; finish(); };
  R.querySelector('#rs').onclick = () => { run = false; m = 0; TA = TB = 40; ['a0', 'a1', 'b0', 'b1'].forEach(i => R.querySelector('#' + i).textContent = '—'); R.querySelector('.concl').classList.remove('show'); msg.textContent = 'اضغطْ «ابدأ» وراقبْ مقياسَي الحرارة.'; draw(); };
  function finish() { run = false; R.querySelector('#a1').textContent = AR(Math.round(TA)) + '°'; R.querySelector('#b1').textContent = AR(Math.round(TB)) + '°'; msg.textContent = 'بعدَ ١٠ دقائق: الملفوفُ أدفأ!'; const c = R.querySelector('.concl'); c.classList.add('show'); const ok = pr.check(); c.innerHTML = `✅ <b>أستنتج:</b> بقيَ الماءُ في الوعاءِ الملفوفِ بالقماشِ أدفأ. القماشُ السميكُ يحفظُ الدفء، كما يحفظُ <b>المعطفُ</b> دفءَ أجسامِنا في الطقسِ البارد. ${ok ? '🌟 توقّعُك صحيح!' : ''}<br><small>(الأرقامُ هنا للتوضيح؛ قِسْها بنفسِك في الصفّ.)</small>`; draw(); if (!R._aw) { R._aw = 1; api.award(2, 'أكملتَ المختبر'); } }
  loop(box, dt => { if (!run) return; m += dt * 2; TA = 40 - m * .3; TB = 40 - m * 1; draw(); if (m >= 10) finish(); });
}

/* ٣) الميزانُ ذو الكفّتين: أرتّبُ الأشياءَ من الأثقلِ إلى الأخفّ (ص ٣٩) */
export function labBalance(box, api) {
  const O = [['📕', 'الكتاب', 6], ['✏️', 'القلم', 1], ['🧽', 'الممحاة', 1.5], ['🧴', 'زجاجةُ الصمغ', 3], ['🧊', 'المكعّبُ الخشبيّ', 4.5]];
  const R = shell(box, `<p style="margin:4px 0">اخترْ شيئًا لكلِّ كفّة، ثم رتّبِ الأشياءَ الخمسةَ <b>من الأثقلِ إلى الأخفّ</b>.</p><div class="stage"><svg viewBox="0 0 600 280"></svg><div class="msg">اخترِ الكفّةَ اليمنى ثم الشيء.</div></div>
    <div class="ctl" id="side"><button data-s="0" class="on">الكفّةُ اليمنى</button><button data-s="1">الكفّةُ اليسرى</button></div><div class="ctl" id="obj">${O.map((o, i) => `<button class="s" data-o="${i}">${o[0]} ${o[1]}</button>`).join('')}</div>
    <b>رتّبْ (اضغطْ بالترتيبِ من الأثقلِ إلى الأخفّ):</b><div class="ctl" id="ord">${O.map((o, i) => `<button class="s" data-r="${i}">${o[0]} ${o[1]}</button>`).join('')}</div><div id="ordOut" style="font-weight:800;min-height:24px"></div><div class="concl"></div>`);
  const svg = R.querySelector('svg'), msg = R.querySelector('.msg'); let side = 0, P = [null, null], ang = 0, ord = [];
  R.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { side = +b.dataset.s; R.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', x === b)); });
  R.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { P[side] = +b.dataset.o; side = 1 - side; R.querySelectorAll('[data-s]').forEach((x, i) => x.classList.toggle('on', i === side)); if (P[0] !== null && P[1] !== null) { const a = O[P[0]], c = O[P[1]]; msg.textContent = a[2] === c[2] ? 'الكفّتانِ متساويتان.' : (a[2] > c[2] ? a[1] : c[1]) + ' أثقل؛ نزلتْ كفّتُه إلى أسفل.'; } });
  R.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { if (ord.includes(+b.dataset.r)) return; ord.push(+b.dataset.r); b.disabled = true; R.querySelector('#ordOut').textContent = ord.map(i => O[i][1]).join(' ← ');
    if (ord.length === 5) { const right = O.map((o, i) => i).sort((a, b) => O[b][2] - O[a][2]); const ok = ord.every((v, i) => v === right[i]); const c = R.querySelector('.concl'); c.classList.add('show'); c.innerHTML = ok ? '✅ ترتيبٌ صحيح! الكفّةُ التي فيها الشيءُ الأثقلُ تنزلُ إلى أسفل.' : '❌ ليس تمامًا. الترتيبُ الصحيح: ' + right.map(i => O[i][1]).join(' ← ') + '<br><button class="chip" id="again">🔄 حاولْ مرّةً أخرى</button>'; if (ok && !R._aw) { R._aw = 1; api.award(2, 'رتّبتَ الأشياء'); } const ag = c.querySelector('#again'); if (ag) ag.onclick = () => { ord = []; R.querySelectorAll('[data-r]').forEach(x => x.disabled = false); R.querySelector('#ordOut').textContent = ''; c.classList.remove('show'); }; } });
  loop(box, dt => {
    const m0 = P[0] === null ? 0 : O[P[0]][2], m1 = P[1] === null ? 0 : O[P[1]][2]; const tg = clamp((m0 - m1) / 5, -1, 1) * .2; ang += (tg - ang) * Math.min(1, dt * 4);
    const cx = 300, cy = 140, L = 180, dx = Math.cos(ang) * L, dy = Math.sin(ang) * L; const pan = (x, y, c, o) => `<g transform="translate(${x} ${y})"><path d="M-60 0 L60 0 L46 50 L-46 50 Z" fill="${c}" stroke="#0003" stroke-width="2"/>${o !== null ? `<text x="0" y="-4" text-anchor="middle" font-size="44">${O[o][0]}</text>` : ''}</g>`;
    svg.innerHTML = `<rect width="600" height="280" fill="#f8f4ec"/><rect x="270" y="150" width="60" height="110" fill="#f2c614"/><rect x="220" y="250" width="160" height="20" rx="6" fill="#f2c614"/>
      <g transform="rotate(${ang * 180 / Math.PI} ${cx} ${cy})"><rect x="${cx - L - 20}" y="${cy - 10}" width="${2 * L + 40}" height="20" rx="8" fill="#f2c614" stroke="#c89a00"/><rect x="${cx - 20}" y="${cy - 20}" width="40" height="40" rx="6" fill="#2aa84a"/></g>
      ${pan(cx + dx, cy + dy - 10, '#d8322a', P[0])}${pan(cx - dx, cy - dy - 10, '#2a5cc8', P[1])}<text x="${cx + 200}" y="270" font-size="16" font-weight="800" fill="#7a2a1a" text-anchor="middle">اليمنى</text><text x="${cx - 200}" y="270" font-size="16" font-weight="800" fill="#1a3a8a" text-anchor="middle">اليسرى</text>`;
  });
}

/* ٤) الورق يتغيّر (ص ٥٧) */
export function labPaperchange(box, api) {
  const M = [['📄', 'الورقة', '#fffbe8', 'تبتلُّ قليلًا وتتجعّد'], ['🥈', 'رقائقُ الألومنيوم', '#d8dde2', 'تبقى القطرةُ على سطحِها ولا تمتصُّها'], ['🧻', 'المنديلُ الورقيّ', '#ffffff', 'يمتصُّ الماءَ بسرعةٍ وينتشرُ فيه']];
  const A = [['✂️', 'أمزّق'], ['🫴', 'أثني'], ['✊', 'أجعّد'], ['💧', 'أضعُ قطراتِ ماء']];
  const R = shell(box, `<p style="margin:4px 0">اخترْ مادّةً ثم طريقةً لتغييرِها، وسجّلْ ما تغيّرَ وما بقيَ دونَ تغيير.</p><div class="ctl" id="mm">${M.map((m, i) => `<button class="s${i ? '' : ' on'}" data-m="${i}">${m[0]} ${m[1]}</button>`).join('')}</div>
    <div class="stage"><svg viewBox="0 0 600 240"></svg><div class="msg">—</div></div><div class="ctl" id="aa">${A.map((a, i) => `<button data-a="${i}">${a[0]} ${a[1]}</button>`).join('')}<button class="s" id="rs">🔄 مادّةٌ جديدة</button></div>
    <table><thead><tr><th>المادّة</th><th>ماذا فعلت؟</th><th>ما الذي تغيّر؟</th><th>ما الذي بقي؟</th></tr></thead><tbody id="tb"></tbody></table><div class="concl"></div>`);
  const svg = R.querySelector('svg'), msg = R.querySelector('.msg'); let m = 0, a = -1; const done = new Set();
  const draw = () => { const c = M[m][2]; let g = '';
    if (a < 0) g = `<rect x="200" y="50" width="200" height="140" fill="${c}" stroke="#999" stroke-width="2"/>`;
    if (a === 0) g = [0, 1, 2, 3, 4, 5].map(i => `<path d="M${170 + (i % 3) * 90} ${50 + Math.floor(i / 3) * 80} l70 6 l-6 60 l-66 -4 Z" fill="${c}" stroke="#999" stroke-width="2" transform="rotate(${i * 13 - 30} ${200 + (i % 3) * 90} ${80 + Math.floor(i / 3) * 80})"/>`).join('');
    if (a === 1) g = `<path d="M200 190 L300 60 L400 190 Z" fill="${c}" stroke="#999" stroke-width="2"/><path d="M300 60 L300 190" stroke="#bbb" stroke-dasharray="6 4"/>`;
    if (a === 2) g = `<path d="M260 120 q10 -40 40 -30 q30 -20 40 15 q30 20 0 45 q-10 30 -45 15 q-40 10 -40 -20 q-25 -10 5 -25 Z" fill="${c}" stroke="#999" stroke-width="2"/><path d="M280 110 l20 15 l15 -20 M300 140 l25 -5" stroke="#bbb" stroke-width="2" fill="none"/>`;
    if (a === 3) g = `<rect x="200" y="50" width="200" height="140" fill="${c}" stroke="#999" stroke-width="2"/>${m === 1 ? [0, 1, 2].map(i => `<ellipse cx="${250 + i * 50}" cy="120" rx="12" ry="9" fill="#5ab0ff"/><ellipse cx="${247 + i * 50}" cy="116" rx="4" ry="3" fill="#fff"/>`).join('') : [0, 1, 2].map(i => `<circle cx="${250 + i * 50}" cy="120" r="${m === 2 ? 30 : 16}" fill="#5ab0ff" opacity="${m === 2 ? .35 : .5}"/>`).join('')}`;
    svg.innerHTML = `<rect width="600" height="240" fill="#f6f4ef"/>${g}<text x="300" y="228" text-anchor="middle" font-size="18" font-weight="800">${M[m][0]} ${M[m][1]}</text>`; };
  draw();
  R.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { m = +b.dataset.m; a = -1; R.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); msg.textContent = '—'; draw(); });
  R.querySelector('#rs').onclick = () => { a = -1; draw(); msg.textContent = '—'; };
  R.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { a = +b.dataset.a; draw(); const ch = a === 3 ? M[m][3] : 'تغيّرَ شكلُها', same = 'ما زالتْ ' + M[m][1].replace('الـ', '') + ' (المادّةُ نفسُها)'; msg.textContent = ch + ' — ' + same;
    const k = m + '-' + a; if (!done.has(k)) { done.add(k); R.querySelector('#tb').insertAdjacentHTML('beforeend', `<tr><td>${M[m][1]}</td><td>${A[a][1]}</td><td>${ch}</td><td>المادّةُ نفسُها</td></tr>`); if (done.size === 4) api.award(1, 'سجّلتَ ملاحظات'); }
    if (done.size >= 6 && !R._aw) { R._aw = 1; api.award(2, 'أكملتَ المختبر'); const c = R.querySelector('.concl'); c.classList.add('show'); c.innerHTML = '✅ <b>أستنتج:</b> عندما أمزّقُ المادّةَ الصلبةَ أو أثنيها أو أجعّدُها <b>يتغيّرُ شكلُها</b>، لكنّها <b>تبقى المادّةَ نفسَها</b>. والمنديلُ الورقيُّ يمتصُّ الماءَ أكثرَ من الورقة، ورقائقُ الألومنيوم لا تمتصُّه.'; } });
}

/* ٥) فصلُ مخلوطِ الرملِ والبذورِ بالمصفاة (ص ٦١) */
export function labSieve(box, api) {
  const R = shell(box, `<div class="pred"></div><div class="stage"><svg viewBox="0 0 600 300"></svg><div class="msg">١) اخلطِ الرملَ بالبذور.</div></div>
    <div class="ctl"><button id="mix">🥄 أخلطُ الرملَ بالبذور</button><button id="sv" class="o">🫗 أضعُ المخلوطَ في المصفاة</button><button id="sh" class="g">↔️ أهزُّ المصفاة</button><button id="wt">💧 أضيفُ الماء</button><button class="s" id="rs">🔄</button></div>
    <div id="steps" style="font-weight:700;line-height:1.9"></div><div class="concl"></div>`);
  const pr = predict(R, 'كيف أفصلُ بينَ مكوّناتِ المخلوط؟', ['بالمصفاة: الرملُ الناعمُ ينزلُ والبذورُ تبقى', 'لا يمكنُ فصلُهما أبدًا', 'بالمغناطيس'], 0);
  const svg = R.querySelector('svg'), msg = R.querySelector('.msg'); let st = 0, shake = 0, water = 0, t = 0; const log = [];
  const sand = Array.from({ length: 160 }, () => [Math.random(), Math.random()]), seeds = Array.from({ length: 26 }, () => [Math.random(), Math.random(), Math.random() * 3]);
  const add = s => { log.push(s); R.querySelector('#steps').innerHTML = log.map((x, i) => AR(i + 1) + '. ' + x).join('<br>'); };
  R.querySelector('#mix').onclick = () => { if (st) return; st = 1; msg.textContent = 'صارَ لدينا مخلوطٌ: الرملُ والبذورُ مجتمعانِ معًا، ونرى كلًّا منهما.'; add('خلطتُ الرملَ بالبذور: كوّنتُ مخلوطًا.'); };
  R.querySelector('#sv').onclick = () => { if (st !== 1) return msg.textContent = st ? 'المخلوطُ في المصفاةِ الآن.' : 'اخلطْ أوّلًا!'; st = 2; msg.textContent = 'المخلوطُ في المصفاة. هزَّ المصفاة!'; add('وضعتُ المخلوطَ في المصفاة.'); };
  R.querySelector('#sh').onclick = () => { if (st !== 2) return msg.textContent = 'ضعِ المخلوطَ في المصفاةِ أوّلًا.'; shake = 1; };
  R.querySelector('#wt').onclick = () => { if (st < 1) return; water = 1; msg.textContent = 'أضفتُ الماء: بعضُ البذورِ يطفو على سطحِ الماء، والرملُ ينغمرُ في القاع.'; add('أضفتُ الماءَ إلى المخلوط: طفتْ بعضُ البذور.'); api.award(1, 'جرّبتَ الماء'); };
  R.querySelector('#rs').onclick = () => { st = 0; shake = 0; water = 0; log.length = 0; R.querySelector('#steps').innerHTML = ''; R.querySelector('.concl').classList.remove('show'); msg.textContent = '١) اخلطِ الرملَ بالبذور.'; };
  loop(box, dt => {
    t += dt; if (shake > 0 && st === 2) { shake += dt * .5; if (shake >= 2) { shake = 0; st = 3; msg.textContent = 'نزلَ الرملُ الناعمُ من ثقوبِ المصفاة، وبقيتِ البذورُ فيها!'; add('هززتُ المصفاة: نزلَ الرملُ وبقيتِ البذور.'); const c = R.querySelector('.concl'); c.classList.add('show'); const ok = pr.check(); c.innerHTML = `✅ <b>أستنتج:</b> يمكنُني فصلُ مكوّناتِ هذا المخلوطِ <b>بالمصفاة</b>؛ لأنّ حبّاتِ الرملِ صغيرةٌ تمرُّ من الثقوب، والبذورُ أكبرُ منها فتبقى. لم يتغيّرِ الرملُ ولا البذورُ عندَ خلطِهما. ${ok ? '🌟 توقّعُك صحيح!' : ''}`; if (!R._aw) { R._aw = 1; api.award(2, 'فصلتَ المخلوط'); } } }
    const k = st >= 3 ? 1 : st === 2 ? clamp(shake - 1) : 0, jig = shake > 0 ? Math.sin(t * 30) * 6 : 0;
    const cupX = st >= 2 ? 300 : 300, sieveY = 70;
    let g = `<rect width="600" height="300" fill="#f4f8fb"/><rect x="0" y="270" width="600" height="30" fill="#5ab05a"/>`;
    g += `<rect x="200" y="190" width="200" height="80" rx="8" fill="#e8f6ff" stroke="#8ab" stroke-width="3"/>`; // الوعاءُ الشفّاف
    if (water) g += `<rect x="204" y="200" width="192" height="66" fill="#5ab0ff" opacity=".35"/>`;
    if (st >= 2) g += `<g transform="translate(${jig} 0)"><path d="M200 ${sieveY} Q300 ${sieveY + 100} 400 ${sieveY}" fill="#e6e6e6" stroke="#888" stroke-width="3"/><path d="M210 ${sieveY + 8} Q300 ${sieveY + 90} 390 ${sieveY + 8}" fill="none" stroke="#bbb" stroke-dasharray="3 4"/><rect x="400" y="${sieveY - 6}" width="110" height="12" rx="6" fill="#c0306a"/></g>`;
    sand.forEach(([a, b], i) => { let x, y; if (st === 0) { x = 60 + a * 100; y = 230 + b * 36; } else if (st === 1) { x = 210 + a * 180; y = 220 + b * 46; } else { const top = [215 + a * 170, sieveY + 15 + b * 40], bot = [210 + a * 180, 250 + b * 16 - (water ? 0 : 0)]; x = top[0] + (bot[0] - top[0]) * clamp(k * 1.3 - b * .3) + jig; y = top[1] + (bot[1] - top[1]) * clamp(k * 1.3 - b * .3); }
      g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#d8b66a"/>`; });
    seeds.forEach(([a, b, r], i) => { let x, y; if (st === 0) { x = 450 + a * 100; y = 230 + b * 36; } else if (st === 1) { x = 210 + a * 180; y = 215 + b * 50; if (water && i % 2) y = 205; } else { x = 225 + a * 150 + jig; y = sieveY + 18 + b * 30; } g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="4" transform="rotate(${r * 60} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#5a3a20"/>`; });
    if (st === 0) g += `<text x="110" y="222" text-anchor="middle" font-size="16" font-weight="800">رمل</text><text x="500" y="222" text-anchor="middle" font-size="16" font-weight="800">بذور</text>`;
    svg.innerHTML = g;
  });
}

/* ٦) ركلُ الكرة: قوّةٌ صغيرةٌ وكبيرة (ص ٧٩، ٨٢) */
export function labKick(box, api) {
  const R = shell(box, `<div class="pred"></div><p style="margin:4px 0">اخترْ مقدارَ قوّةِ الدفع، ثم اركلِ الكرةَ وقِسِ المسافة.</p><label style="font-weight:800">قوّةُ الدفع: <span id="fv">متوسّطة</span></label><input type="range" id="f" min="1" max="10" value="5">
    <div class="stage"><svg viewBox="0 0 600 220"></svg><div class="msg">اركلِ الكرة!</div></div><div class="ctl"><button class="o" id="k">⚽ اركلِ الكرة</button><button id="ice">🧊 الملعبُ: عشب</button></div>
    <table><thead><tr><th>القوّة</th><th>السطح</th><th>المسافة</th></tr></thead><tbody id="tb"></tbody></table><div class="concl"></div>`);
  const pr = predict(R, 'إذا ركلتُ الكرةَ بقوّةٍ كبيرة، فإنّها تقطع:', ['مسافةً أطول', 'مسافةً أقصر', 'المسافةَ نفسَها'], 0);
  const svg = R.querySelector('svg'), msg = R.querySelector('.msg'), fr = R.querySelector('#f'); let x = 60, v = 0, run = false, ice = false, kicks = 0; const res = [];
  const nm = f => f <= 3 ? 'صغيرة' : f <= 7 ? 'متوسّطة' : 'كبيرة'; fr.oninput = () => R.querySelector('#fv').textContent = nm(+fr.value);
  R.querySelector('#ice').onclick = e => { ice = !ice; e.target.textContent = ice ? '🧊 الملعبُ: جليد (احتكاكٌ قليل)' : '🌱 الملعبُ: عشب'; };
  R.querySelector('#k').onclick = () => { if (run) return; x = 60; v = 40 + +fr.value * 38; run = true; msg.textContent = 'الكرةُ تتحرّك…'; };
  loop(box, (dt, T) => {
    if (run) { x += v * dt; v -= (ice ? 25 : 90) * dt; if (v <= 0 || x > 560) { run = false; v = 0; x = Math.min(x, 560); const d = Math.round((x - 60) / 50 * 10) / 10; msg.textContent = 'قطعتِ الكرةُ ' + AR(d) + ' متر'; R.querySelector('#tb').insertAdjacentHTML('beforeend', `<tr><td>${nm(+fr.value)}</td><td>${ice ? 'جليد' : 'عشب'}</td><td>${AR(d)} م</td></tr>`); res.push([+fr.value, ice, d]); kicks++;
      const small = res.find(r => r[0] <= 3 && !r[1]), big = res.find(r => r[0] >= 8 && !r[1]); if (small && big && !R._aw) { R._aw = 1; const c = R.querySelector('.concl'); c.classList.add('show'); const ok = pr.check(); c.innerHTML = `✅ <b>أستنتج:</b> قوّةُ الدفعِ الكبيرةُ تحرّكُ الكرةَ بسرعةٍ أكبرَ وإلى مسافةٍ أطولَ من قوّةِ الدفعِ الصغيرة. ${ok ? '🌟 توقّعُك صحيح!' : ''} <br>💡 جرّبِ الجليد: الاحتكاكُ القليلُ يجعلُ الكرةَ تذهبُ أبعد، والاحتكاكُ الكبيرُ يبطئُها.`; api.award(2, 'قارنتَ بينَ القوّتين'); } else if (kicks === 1) api.award(1); } }
    const kickLeg = run && x < 110 ? 30 : 0;
    svg.innerHTML = `<rect width="600" height="220" fill="#e4f2fb"/><rect y="170" width="600" height="50" fill="${ice ? '#d8f0ff' : '#5ab05a'}"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${60 + i * 50}" y1="190" x2="${60 + i * 50}" y2="200" stroke="#fff" stroke-width="2"/><text x="${60 + i * 50}" y="214" font-size="12" text-anchor="middle" fill="#234">${AR(i)}</text>`).join('')}
      <g transform="translate(30 70)"><circle cx="0" cy="0" r="16" fill="#d9a77c"/><rect x="-12" y="16" width="24" height="44" rx="10" fill="#f28a2a"/><rect x="-10" y="58" width="8" height="40" fill="#fff"/><rect x="2" y="58" width="8" height="40" fill="#fff" transform="rotate(${-kickLeg} 6 58)"/></g>
      <g transform="translate(${x} 156) rotate(${x * 3})"><circle r="14" fill="#fff" stroke="#222" stroke-width="2"/><path d="M0 -6 l6 4 -2 7 h-8 l-2 -7z" fill="#222"/></g>`;
  });
}

/* ٧) كيف تغيّرُ الحرارةُ الأشياء؟ (ص ٩٣) */
export function labMelt(box, api) {
  const R = shell(box, `<div class="pred"></div><div class="stage"><svg viewBox="0 0 600 260"></svg><div class="msg">ضعِ الطبقينِ ثم انتظرْ.</div></div>
    <div class="ctl"><button class="g" id="go">⏱ أنتظرُ ١٠ دقائق</button><button id="go2">⏱ أنتظرُ ساعتين</button><button class="s" id="rs">🔄 من البداية</button></div>
    <table><thead><tr><th></th><th>المكانُ الدافئ ☀️</th><th>المكانُ البارد ❄️</th></tr></thead><tbody><tr><td>الثلج</td><td id="i1">—</td><td id="i2">—</td></tr><tr><td>الزبدة</td><td id="b1">—</td><td id="b2">—</td></tr><tr><td>أقلامُ الشمع</td><td id="c1">—</td><td id="c2">—</td></tr></tbody></table><div class="concl"></div>`);
  const pr = predict(R, 'ماذا يحدثُ للأشياءِ في الطبقِ الذي في المكانِ الدافئ؟', ['تنصهرُ أو تلين', 'تتجمّد', 'لا تتغيّرُ أبدًا'], 0);
  const svg = R.querySelector('svg'), msg = R.querySelector('.msg'); let m = 0, tgt = 0;
  const set = (id, s) => R.querySelector('#' + id).textContent = s;
  const draw = () => { const w = clamp(m / 120), c = clamp(m / 120) * .15; const plate = (x, warm) => { const k = warm ? w : w * .08; return `<g transform="translate(${x} 0)"><ellipse cx="0" cy="190" rx="130" ry="30" fill="#7a9ad8"/><ellipse cx="0" cy="185" rx="110" ry="22" fill="#9ab4e8"/>
      <ellipse cx="-50" cy="185" rx="${20 + k * 40}" ry="${6 + k * 10}" fill="#bfe4ff" opacity="${k}"/><rect x="${-68 + k * 6}" y="${150 + k * 26}" width="${36 - k * 18}" height="${36 - k * 30}" rx="5" fill="#e8f8ff" stroke="#9cd" opacity="${1 - k * .9}"/>
      <rect x="${10 - k * 6}" y="${162 + k * 12}" width="${44 + k * 18}" height="${22 - k * 12}" rx="4" fill="#f6e27a"/>${[0, 1, 2].map(i => `<rect x="${-20 + i * 16}" y="${196 - (warm ? c * 6 : 0)}" width="10" height="${30}" rx="3" fill="${['#e83a3a', '#3a8ae8', '#3ac85a'][i]}" transform="rotate(${70 + i * 8 + (warm ? c * 40 : 0)} ${-15 + i * 16} 210)"/>`).join('')}
      <text x="0" y="250" text-anchor="middle" font-size="18" font-weight="800">${warm ? '☀️ مكانٌ دافئ' : '❄️ مكانٌ بارد'}</text></g>`; };
    svg.innerHTML = `<rect width="600" height="260" fill="#f8f2e6"/><circle cx="40" cy="40" r="26" fill="#ffd34a"/>${plate(430, true)}${plate(160, false)}<text x="300" y="30" text-anchor="middle" font-size="18" font-weight="800" fill="#3a2a10">الوقت: ${AR(Math.round(m))} دقيقة</text>`; };
  draw();
  const fin = () => { if (m >= 10) { set('i1', 'بدأَ ينصهر 💧'); set('i2', 'لم يتغيّر تقريبًا'); set('b1', 'لانتْ'); set('b2', 'بقيتْ صلبة'); set('c1', 'لم تتغيّرْ كثيرًا'); set('c2', 'لم تتغيّر'); }
    if (m >= 120) { set('i1', 'انصهرَ وصارَ ماءً 💧'); set('b1', 'ذابتْ وصارتْ طريّة'); set('c1', 'لانتْ قليلًا'); const c = R.querySelector('.concl'); c.classList.add('show'); const ok = pr.check(); c.innerHTML = `✅ <b>أستنتج:</b> <b>الحرارةُ</b> هي التي غيّرتِ الأشياء؛ فالأشياءُ في المكانِ الدافئِ انصهرتْ أو لانت، أمّا في المكانِ الباردِ فتغيّرتْ قليلًا جدًّا. ${ok ? '🌟 توقّعُك صحيح!' : ''}`; if (!R._aw) { R._aw = 1; api.award(2, 'أكملتَ المختبر'); } } };
  R.querySelector('#go').onclick = () => { tgt = Math.max(tgt, 10); msg.textContent = 'ننتظرُ عشرَ دقائق…'; };
  R.querySelector('#go2').onclick = () => { tgt = 120; msg.textContent = 'ننتظرُ ساعتين…'; };
  R.querySelector('#rs').onclick = () => { m = tgt = 0; ['i1', 'i2', 'b1', 'b2', 'c1', 'c2'].forEach(i => set(i, '—')); R.querySelector('.concl').classList.remove('show'); msg.textContent = 'ضعِ الطبقينِ ثم انتظرْ.'; draw(); };
  loop(box, dt => { if (m < tgt) { m = Math.min(tgt, m + dt * (tgt > 10 ? 40 : 5)); draw(); if (m >= tgt) { fin(); msg.textContent = tgt >= 120 ? 'مرّتْ ساعتان.' : 'مرّتْ عشرُ دقائق. كيف تغيّرتِ الأشياء؟'; } } });
}

/* ٨) ما الموادُّ التي يمرُّ الضوءُ عبرَها؟ (ص ٩٩) */
export function labLighttube(box, api) {
  const M = [['⭕', 'بلا غطاء', 1, 'أرى الضوءَ بوضوح'], ['🥈', 'ورقُ الألومنيوم', 0, 'لا أرى الضوء'], ['🧾', 'الورقُ المشمّع', .45, 'أرى قليلًا من الضوء'], ['🛍️', 'ورقُ التغليفِ البلاستيكيّ', .9, 'أرى الضوءَ بوضوح']];
  const R = shell(box, `<div class="pred"></div><p style="margin:4px 0">اخترْ ما تغطّي به طرفَ الأنبوبِ الكرتونيّ، ثم انظرْ من خلالِه.</p><div class="ctl">${M.map((m, i) => `<button class="s" data-m="${i}">${m[0]} ${m[1]}</button>`).join('')}</div>
    <div class="stage"><svg viewBox="0 0 600 240"></svg><div class="msg">—</div></div><table><thead><tr><th>الغطاء</th><th>هل أرى الضوء؟</th></tr></thead><tbody id="tb"></tbody></table><div class="concl"></div>`);
  const pr = predict(R, 'هل يمرُّ الضوءُ عبرَ ورقِ الألومنيوم؟', ['نعم', 'لا'], 1);
  const svg = R.querySelector('svg'), msg = R.querySelector('.msg'); let m = 0; const seen = new Set();
  const draw = () => { const k = M[m][2]; svg.innerHTML = `<rect width="600" height="240" fill="#1d2633"/><circle cx="540" cy="60" r="34" fill="#ffe27a"/>${[0, 1, 2, 3, 4].map(i => `<line x1="510" y1="${60 + i * 6}" x2="${400}" y2="${110 + i * 4}" stroke="#ffe27a" stroke-width="3" opacity=".7"/>`).join('')}
      <rect x="140" y="90" width="260" height="70" rx="10" fill="#c49a6a" stroke="#8a6a40" stroke-width="3"/><ellipse cx="400" cy="125" rx="14" ry="35" fill="${['#2a2a2a', '#c8cdd2', '#f2ecd0', '#e8f6ff'][m]}" opacity="${m === 0 ? .3 : .95}" stroke="#999"/>
      <ellipse cx="140" cy="125" rx="14" ry="35" fill="#ffe27a" opacity="${k}"/>${k > 0 ? `<polygon points="140,95 40,70 40,180 140,155" fill="#ffe27a" opacity="${k * .35}"/>` : ''}
      <text x="70" y="40" text-anchor="middle" font-size="40">👁️</text><text x="270" y="210" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${M[m][3]}</text>`; };
  draw();
  R.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { m = +b.dataset.m; R.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); draw(); msg.textContent = M[m][1] + ': ' + M[m][3];
    if (!seen.has(m)) { seen.add(m); R.querySelector('#tb').insertAdjacentHTML('beforeend', `<tr><td>${M[m][1]}</td><td>${M[m][3]}</td></tr>`); }
    if (seen.size === 4 && !R._aw) { R._aw = 1; const c = R.querySelector('.concl'); c.classList.add('show'); const ok = pr.check(); c.innerHTML = `✅ <b>أستنتج:</b> بعضُ الموادِّ تسمحُ للضوءِ بالمرورِ عبرَها (ورقُ التغليفِ الشفّاف)، وبعضُها يسمحُ بمرورِ قليلٍ منه (الورقُ المشمّع)، وبعضُها لا يسمحُ بمرورِه (ورقُ الألومنيوم). ${ok ? '🌟 توقّعُك صحيح!' : ''}`; api.award(2, 'أكملتَ المختبر'); } });
}

export const LABS2 = { windstrip: labWindstrip, warmjar: labWarmjar, balance: labBalance, paperchange: labPaperchange, sieve: labSieve, kick: labKick, melt: labMelt, lighttube: labLighttube };
