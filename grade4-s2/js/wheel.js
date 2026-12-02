// العجلة الدوّارة (Canvas) — لاختيار طالب أو سؤال عشوائيًّا — تعمل دون إنترنت
const AR = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const COLS = ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#38d9a9', '#4dabf7', '#748ffc', '#da77f2', '#f783ac', '#20c997'];
const CSS = `#wheelOv{position:fixed;inset:0;z-index:9600;background:rgba(10,20,30,.78);display:flex;align-items:center;justify-content:center;padding:12px;font-family:Tajawal,sans-serif;direction:rtl}
#wheelOv .wb{background:#fffaf0;border-radius:22px;max-width:min(760px,96vw);width:100%;max-height:96vh;overflow:auto;padding:14px;box-shadow:0 20px 60px rgba(0,0,0,.5);text-align:center}
#wheelOv h3{margin:0 0 6px;font-size:20px;color:#1f6f50;display:flex;justify-content:space-between;align-items:center}
#wheelOv h3 button{border:0;background:#0001;border-radius:10px;width:38px;height:38px;font-size:20px;cursor:pointer}
#wheelOv .seg{display:inline-flex;gap:4px;background:#efe5cf;border-radius:12px;padding:3px;margin:4px 0 8px}#wheelOv .seg button{border:0;background:none;border-radius:10px;padding:7px 14px;font:inherit;font-weight:800;cursor:pointer}#wheelOv .seg button.on{background:#fff;color:#1f6f50;box-shadow:0 1px 4px rgba(0,0,0,.15)}
#wheelOv .cw{position:relative;width:min(440px,84vw);aspect-ratio:1;margin:0 auto}
#wheelOv canvas{width:100%;height:100%;display:block}
#wheelOv .ptr{position:absolute;top:-6px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:16px solid transparent;border-right:16px solid transparent;border-top:30px solid #d62828;filter:drop-shadow(0 2px 3px rgba(0,0,0,.4))}
#wheelOv .go{margin-top:10px;border:0;border-radius:16px;background:linear-gradient(135deg,#ff8a1e,#ff5a1e);color:#fff;font:inherit;font-weight:800;font-size:20px;padding:12px 34px;cursor:pointer;box-shadow:0 4px 0 #c0400a}
#wheelOv .go:disabled{opacity:.5}
#wheelOv .res{min-height:2.2em;margin-top:10px;font-size:19px;font-weight:800;color:#2a2418;line-height:1.7}
#wheelOv .res .ans{display:none;margin-top:6px;font-size:16px;font-weight:700;color:#1f6f50;background:#e9f7ef;border-radius:12px;padding:8px}
#wheelOv .res .ans.show{display:block}
#wheelOv .res button{border:0;border-radius:10px;background:#1f6f50;color:#fff;font:inherit;font-weight:800;padding:6px 14px;margin-top:6px;cursor:pointer}
#wheelOv .opt{font-size:13px;color:#6a5a44;margin-top:6px}`;
let ov = null;
export function openWheel({ questions = [], title = 'العجلة الدوّارة' } = {}) {
  if (!document.getElementById('wheelCSS')) { const s = document.createElement('style'); s.id = 'wheelCSS'; s.textContent = CSS; document.head.appendChild(s); }
  if (ov) ov.remove();
  ov = document.createElement('div'); ov.id = 'wheelOv';
  ov.innerHTML = `<div class="wb"><h3><span>🎡 ${title}</span><button data-x title="إغلاق">✕</button></h3>
    <div class="seg"><button data-m="q" class="on">❓ سؤال عشوائي</button><button data-m="s">🙋 طالب عشوائي</button></div>
    <div class="cw"><canvas width="880" height="880"></canvas><div class="ptr"></div></div>
    <button class="go">لِفّ العجلة</button><div class="res"></div><div class="opt">أسماءُ الطلابِ من إعداداتِ «👥 الصف» في وضعِ العرض، أو أرقامٌ من ١ إلى عددِ الطلاب.</div></div>`;
  document.body.appendChild(ov);
  const cv = ov.querySelector('canvas'), g = cv.getContext('2d'), res = ov.querySelector('.res'), go = ov.querySelector('.go');
  let mode = 'q', items = [], ang = 0, spinning = false;
  const students = () => { let names = []; try { names = (localStorage.getItem('sci-names') || '').split('\n').map(x => x.trim()).filter(Boolean); } catch (e) {} const n = Math.max(2, +(localStorage.getItem('sci-classn') || 25)); return names.length ? names : Array.from({ length: Math.min(n, 40) }, (_, i) => AR(i + 1)); };
  const build = () => { items = mode === 'q' ? questions.map((q, i) => ({ label: AR(i + 1), q })) : students().map(s => ({ label: s })); if (!items.length) items = [{ label: '—' }]; draw(); res.innerHTML = ''; };
  function draw() {
    const W = cv.width, R = W / 2 - 14, n = items.length, c = W / 2; g.clearRect(0, 0, W, W);
    g.save(); g.translate(c, c); g.rotate(ang);
    for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2 - Math.PI / 2, a1 = (i + 1) / n * Math.PI * 2 - Math.PI / 2; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, a0, a1); g.closePath(); g.fillStyle = COLS[i % COLS.length]; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke();
      g.save(); g.rotate((a0 + a1) / 2); g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillStyle = '#1a1a1a'; const fs = Math.max(16, Math.min(46, 900 / n)); g.font = `800 ${fs}px Tajawal, sans-serif`; let t = items[i].label; if (t.length > 14) t = t.slice(0, 13) + '…'; g.fillText(t, R - 22, 0); g.restore(); }
    g.restore();
    g.beginPath(); g.arc(c, c, 46, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#1f6f50'; g.stroke();
    g.beginPath(); g.arc(c, c, R + 6, 0, Math.PI * 2); g.lineWidth = 12; g.strokeStyle = '#2a2418'; g.stroke();
  }
  function spin() {
    if (spinning || items.length < 1) return; spinning = true; go.disabled = true; res.innerHTML = '';
    const n = items.length, pick = Math.floor(Math.random() * n), seg = Math.PI * 2 / n;
    // المؤشر في الأعلى: نريد منتصف القطاع pick عند الزاوية -PI/2
    const target = -(pick + .5) * seg; const start = ang; let end = target; while (end < start + Math.PI * 2 * 5) end += Math.PI * 2;
    const t0 = performance.now(), dur = 3800;
    const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); ang = start + (end - start) * e; draw(); if (k < 1) return requestAnimationFrame(step); ang = end % (Math.PI * 2); spinning = false; go.disabled = false; show(items[pick]); };
    requestAnimationFrame(step);
    try { const a = new (window.AudioContext || window.webkitAudioContext)(); const o = a.createOscillator(), gn = a.createGain(); o.frequency.value = 660; o.connect(gn); gn.connect(a.destination); gn.gain.setValueAtTime(.12, a.currentTime + 3.7); gn.gain.exponentialRampToValueAtTime(.001, a.currentTime + 4.1); o.start(a.currentTime + 3.7); o.stop(a.currentTime + 4.15); } catch (e) {}
  }
  function show(it) {
    if (it.q) { res.innerHTML = `<div>❓ ${it.q.q}</div>${it.q.a ? `<button data-a>اعرضِ الإجابة</button><div class="ans">✅ ${it.q.a}</div>` : ''}`; const b = res.querySelector('[data-a]'); if (b) b.onclick = () => res.querySelector('.ans').classList.toggle('show'); }
    else res.innerHTML = `🎉 ${/^[٠-٩]+$/.test(it.label) ? 'الطالبُ رقم ' : ''}<span style="color:#d62828;font-size:26px">${it.label}</span>`;
  }
  ov.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { if (spinning) return; mode = b.dataset.m; ov.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); build(); });
  ov.querySelector('[data-x]').onclick = () => { ov.remove(); ov = null; };
  ov.onclick = e => { if (e.target === ov) { ov.remove(); ov = null; } };
  go.onclick = spin; build();
}
