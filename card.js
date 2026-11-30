// 결과 썸네일: 화면의 운세 카드 그대로, 1080×1920 세로(스토리용). 위·아래 250px은 인스타 UI 자리라 비움
import { ELEMENTS } from './saju.js';

const W = 1080, H = 1920, GROUND = '#1E1A3C', PAPER = '#F7F9FA', INK = '#1E1A3C', SOFT = '#4B4868', FIRE = '#F05A5A';
const DISPLAY = '"Hahmlet", "Noto Sans KR", serif', TEXT = '"Noto Sans KR", sans-serif';
const NORA = new URL('assets/nora/excited.webp', import.meta.url).href;

function wrap(ctx, text, maxW) {
  const words = text.split(/(\s+)/), lines = [];
  let line = '';
  for (const w of words) {
    const next = line + w;
    if (ctx.measureText(next).width > maxW && line.trim()) { lines.push(line.trim()); line = w.trimStart(); }
    else line = next;
  }
  if (line.trim()) lines.push(line.trim());
  // 띄어쓰기 없는 글(일본어)이 넘치면 글자 단위로 자름
  return lines.flatMap(l => {
    if (ctx.measureText(l).width <= maxW) return [l];
    const out = []; let cur = '';
    for (const ch of l) { if (ctx.measureText(cur + ch).width > maxW) { out.push(cur); cur = ch; } else cur += ch; }
    return cur ? [...out, cur] : out;
  });
}
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };

// d: { brand, title, where, dish, sub, why, score, scoreLabel, lucky: [[label, value]], el, eff, img, url }
export async function makeCard(d) {
  await Promise.all([document.fonts.load(`600 110px ${DISPLAY}`, d.dish), document.fonts.load(`400 38px ${TEXT}`, d.why)]).catch(() => {});
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const ctx = c.getContext('2d');
  ctx.fillStyle = GROUND; ctx.fillRect(0, 0, W, H);

  // 종이 카드 (안전 영역 안쪽)
  const X = 60, Y = 230, CW = W - 120, CH = H - 460;
  ctx.save(); rr(ctx, X, Y, CW, CH, 28); ctx.clip();
  ctx.fillStyle = PAPER; ctx.fillRect(X, Y, CW, CH);
  const band = ['#4fb07f', '#F05A5A', '#f2b632', '#d9d3c4', '#05070f'];
  for (let i = 0, x = X; x < X + CW; i++, x += 36) { ctx.fillStyle = band[i % 5]; ctx.fillRect(x, Y, 36, 72); }
  ctx.restore();

  const L = X + 64, R = X + CW - 64;
  let y = Y + 150;
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = INK; ctx.font = `600 40px ${DISPLAY}`; ctx.fillText(d.brand, L, y);
  ctx.fillStyle = SOFT; ctx.font = `400 32px ${TEXT}`; ctx.fillText(d.where, L, y + 52);

  // 그릇(사진이 있으면 원 안에 사진, 없으면 오늘의 다섯 칸)
  const cx = W / 2, cy = Y + 540, Rr = 250;
  ctx.fillStyle = GROUND; ctx.beginPath(); ctx.arc(cx, cy, Rr + 20, 0, Math.PI * 2); ctx.fill();
  let photo = false;
  if (d.img) {
    try {
      const im = await loadImg(d.img), s = Math.max((2 * Rr) / im.width, (2 * Rr) / im.height);
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, Rr, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(im, cx - (im.width * s) / 2, cy - (im.height * s) / 2, im.width * s, im.height * s);
      ctx.restore(); photo = true;
    } catch {}
  }
  if (!photo) {
    ctx.fillStyle = '#2A2452'; ctx.beginPath(); ctx.arc(cx, cy, Rr, 0, Math.PI * 2); ctx.fill();
    const max = Math.max(...d.eff, 1);
    ELEMENTS.forEach((e, k) => {
      const r = d.eff[k] ? Rr * 0.95 * (0.3 + 0.7 * Math.sqrt(d.eff[k] / max)) : 0, a0 = (-90 + 72 * k + 1.5) * Math.PI / 180;
      ctx.fillStyle = e.color; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a0, a0 + 69 * Math.PI / 180); ctx.closePath(); ctx.fill();
    });
  }
  // 도장: 오늘 모자란 기운
  ctx.save(); ctx.translate(R - 70, cy + Rr - 40); ctx.rotate(-8 * Math.PI / 180);
  ctx.fillStyle = FIRE; rr(ctx, -70, -70, 140, 140, 24); ctx.fill();
  ctx.fillStyle = PAPER; ctx.font = `600 84px ${DISPLAY}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ELEMENTS[d.el].han, 0, 4);
  ctx.restore();
  // 노라
  try { const n = await loadImg(NORA); const h = 250, w = n.width * h / n.height; ctx.drawImage(n, L - 20, cy + Rr - h + 60, w, h); } catch {}

  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  y = cy + Rr + 120;
  ctx.fillStyle = SOFT; ctx.font = `400 34px ${TEXT}`; ctx.fillText(d.title, L, y);
  ctx.fillStyle = INK; ctx.font = `600 110px ${DISPLAY}`;
  for (const l of wrap(ctx, d.dish, R - L).slice(0, 2)) { y += 124; ctx.fillText(l, L, y); }
  if (d.sub) { y += 60; ctx.fillStyle = SOFT; ctx.font = `400 34px ${TEXT}`; ctx.fillText(d.sub, L, y); }
  y += 64; ctx.fillStyle = INK; ctx.font = `400 34px ${TEXT}`;
  for (const l of wrap(ctx, d.why, R - L).slice(0, 3)) { ctx.fillText(l, L, y); y += 50; }
  y += 20; ctx.fillStyle = FIRE; ctx.font = `600 44px ${DISPLAY}`; ctx.fillText(`${d.scoreLabel} ${d.score}`, L, y);
  y += 54; ctx.fillStyle = INK; ctx.font = `400 30px ${TEXT}`;
  ctx.fillText(d.lucky.map(([k, v]) => `${k} ${v}`).join('  ·  '), L, Math.min(y, Y + CH - 70));
  ctx.fillStyle = SOFT; ctx.font = `400 30px ${TEXT}`; ctx.fillText(d.url, L, Y + CH - 30 > H - 250 ? H - 260 : Y + CH - 30);
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
