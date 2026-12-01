// 결과 썸네일: 화면처럼 위는 음식 사진(없으면 밝은 빛 위에 그릇), 아래는 읽는 칸. 1080×1920 세로(스토리용)
// 위·아래 250px은 인스타 UI 자리라 비움. 오행 팔레트로 다섯 장이 한 벌: 바탕 = 그 기운의 면 색, 큰 글자 = 먹(물이면 종이),
// 작은 글자·점수 = 짙은 빛(물이면 밝은 빛, 모두 4.8:1 이상), 그릇 칸 = 음식 색. 사진은 assets/에서 이미 그 기운 색으로 보정돼 있음
import { ELEMENTS } from './saju.js';

const W = 1080, H = 1920, SAFE = 250, INK = '#1c1c1c', ACCENT = '#b51f2e', PAPER = '#f4f3f0';
const SERIF = '"EB Garamond", "Gowun Batang", "Yu Mincho", serif';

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
// 줄 수를 넘으면 마지막 줄 끝을 …로
function clip(ctx, lines, n, maxW) {
  if (lines.length <= n) return lines;
  let l = lines[n - 1];
  while (l && ctx.measureText(l + '…').width > maxW) l = l.slice(0, -1);
  return [...lines.slice(0, n - 1), l.trimEnd() + '…'];
}
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

// d: { brand, title, where, dish, sub, why, score, scoreLabel, lucky: [[label, value]], el, seal, eff, img, url }
export async function makeCard(d) {
  await Promise.all([document.fonts.load(`400 120px ${SERIF}`, d.dish), document.fonts.load(`400 36px ${SERIF}`, d.why)]).catch(() => {});
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const ctx = c.getContext('2d');
  const e = ELEMENTS[d.el], dark = d.el === 4, FG = dark ? e.on : INK, MUTED = dark ? e.bright : e.deep;
  ctx.fillStyle = e.color; ctx.fillRect(0, 0, W, H);

  // 위: 사진 또는 밝은 빛 + 그릇(검은 칠 테두리, 붉은 안쪽, 음식 색 다섯 칸)
  const X = 60, Y = SAFE, PW = W - 120, PH = 580;
  ctx.fillStyle = e.bright; ctx.fillRect(X, Y, PW, PH);
  let photo = false;
  if (d.img) {
    try {
      const im = await loadImg(d.img), s = Math.max(PW / im.width, PH / im.height);
      ctx.save(); ctx.beginPath(); ctx.rect(X, Y, PW, PH); ctx.clip();
      ctx.drawImage(im, X + (PW - im.width * s) / 2, Y + (PH - im.height * s) / 2, im.width * s, im.height * s);
      ctx.restore(); photo = true;
    } catch {}
  }
  if (!photo) {
    const cx = X + PW / 2, cy = Y + PH / 2, R = 230, max = Math.max(...d.eff, 1);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.arc(cx, cy, R * 0.91, 0, Math.PI * 2); ctx.fill();
    ELEMENTS.forEach((x, k) => {
      const r = d.eff[k] ? R * 0.86 * (0.3 + 0.7 * Math.sqrt(d.eff[k] / max)) : 0, a0 = (-90 + 72 * k + 1.5) * Math.PI / 180;
      if (!r) return;
      ctx.fillStyle = x.food; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a0, a0 + 69 * Math.PI / 180); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
  }
  // 도장: 오늘 모자란 기운 이름(한자 없이)
  ctx.save(); ctx.translate(X + 110, Y + 110); ctx.rotate(-6 * Math.PI / 180);
  ctx.font = `400 48px ${SERIF}`;
  const sw = Math.max(150, ctx.measureText(d.seal).width + 56);
  ctx.fillStyle = ACCENT; ctx.fillRect(-sw / 2, -75, sw, 150);
  ctx.fillStyle = PAPER; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(d.seal, 0, 4);
  ctx.restore();

  // 아래: 읽는 칸
  const L = X, R2 = X + PW;
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  let y = Y + PH + 72;
  ctx.fillStyle = MUTED; ctx.font = `400 32px ${SERIF}`; ctx.fillText(`${d.brand} · ${d.where}`, L, y);
  y += 56; ctx.fillText(d.title, L, y);
  ctx.fillStyle = FG; ctx.font = `400 116px ${SERIF}`;
  for (const l of clip(ctx, wrap(ctx, d.dish, R2 - L), 2, R2 - L)) { y += 124; ctx.fillText(l, L, y); }
  if (d.sub) { y += 56; ctx.fillStyle = MUTED; ctx.font = `400 34px ${SERIF}`; ctx.fillText(d.sub, L, y); }
  y += 72; ctx.fillStyle = FG; ctx.font = `400 38px ${SERIF}`;
  for (const l of clip(ctx, wrap(ctx, d.why, R2 - L), 2, R2 - L)) { ctx.fillText(l, L, y); y += 54; }
  // 양쪽 끝 줄: 저녁 운 점수, 그 아래 행운 항목(자리가 모자라면 한 줄로)
  const row = (k, v, h, size, color) => {
    y += h;
    ctx.fillStyle = MUTED; ctx.font = `400 32px ${SERIF}`; ctx.textAlign = 'left'; ctx.fillText(k, L, y);
    ctx.fillStyle = color; ctx.font = `400 ${size}px ${SERIF}`; ctx.textAlign = 'right'; ctx.fillText(v, R2, y);
  };
  const LIMIT = H - SAFE - 64;
  y += 8; row(d.scoreLabel, String(d.score), 84, 72, MUTED);
  if (y + 56 * d.lucky.length <= LIMIT) d.lucky.forEach(([k, v]) => row(k, v, 56, 40, FG));
  else { y += 56; ctx.textAlign = 'left'; ctx.fillStyle = FG; ctx.font = `400 34px ${SERIF}`; ctx.fillText(d.lucky.map(([k, v]) => `${k} ${v}`).join('  ·  '), L, y); }
  ctx.textAlign = 'left'; ctx.fillStyle = MUTED; ctx.font = `400 30px ${SERIF}`; ctx.fillText(d.url, L, H - SAFE - 10);
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
