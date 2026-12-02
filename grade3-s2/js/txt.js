// نصوص ثلاثية الأبعاد (لوحات أسماء) — مأخوذة من models6a.js
import { THREE } from './kit.js';
/* ── أدوات ── */
function rr(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
function drawTxt(c, str, color, bg) {
  const g0 = c.getContext('2d'); g0.font = 'bold 72px Tajawal,Arial,sans-serif'; const w = Math.max(256, Math.ceil(g0.measureText(str).width) + 70);
  if (c.width !== w) c.width = w; const g = c.getContext('2d'); g.clearRect(0, 0, c.width, 128);
  if (bg) { g.fillStyle = bg; rr(g, 6, 14, w - 12, 100, 30); g.fill(); }
  g.fillStyle = color; g.font = 'bold 72px Tajawal,Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(str, w / 2, 68); return w;
}
export function txt(str, s = 1, color = '#222', bg = 'rgba(255,255,255,.92)') {
  const c = document.createElement('canvas'); c.height = 128; const w = drawTxt(c, str, color, bg);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); sp.scale.set(s * w / 128, s, 1); sp.renderOrder = 5; sp.userData.ts = { s, bg }; return sp;
}
function setTxt(sp, str, color = '#222') {
  const c = sp.material.map.image; const w = drawTxt(c, str, color, sp.userData.ts ? sp.userData.ts.bg : 'rgba(255,255,255,.92)');
  sp.material.map.dispose(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; sp.material.map = t; sp.material.needsUpdate = true;
  const s = sp.userData.ts ? sp.userData.ts.s : sp.scale.y; sp.scale.set(s * w / 128, s, 1);
}
export { setTxt };
