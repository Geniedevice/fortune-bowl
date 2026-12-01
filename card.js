// 결과 카드 1080×1920(스토리). 사이트의 결과와 같은 한 벌: 바탕 = 그날 모자란 기운의 면 색, 가운데 = 판이 멎은 뒤의 그릇
// (먹 테두리 + 60갑자 눈금, 오늘 칸은 인주, 12시 바늘) 안에 음식 사진(없으면 그 기운 food 색 + 이름), 아래 = 이름·이유·점수·행운.
// 위·아래 250px은 인스타 화면 글자 자리라 비움. 물(검정 면)인 날은 그릇 테두리를 종이색으로(검은 면 위 먹 테두리는 안 보임)
import { ELEMENTS } from './saju.js';
import { R } from './board.js';

const W = 1080, H = 1920, SAFE = 250, M = 88, INK = '#1c1c1c', PAPER = '#f6f6f4', ACCENT = '#b51f2e';
const DISPLAY = '"Anton", "Black Han Sans", "Hiragino Sans", "Yu Gothic", sans-serif';
const TEXT = '"Work Sans", "Gothic A1", "Hiragino Sans", "Yu Gothic", sans-serif';

function wrap(ctx, text, maxW) {
  const words = String(text).split(/(\s+)/), lines = [];
  let line = '';
  for (const w of words) {
    const next = line + w;
    if (ctx.measureText(next).width > maxW && line.trim()) { lines.push(line.trim()); line = w.trimStart(); }
    else line = next;
  }
  if (line.trim()) lines.push(line.trim());
  return lines.flatMap(l => {   // 띄어쓰기 없는 글(일본어)은 글자 단위로
    if (ctx.measureText(l).width <= maxW) return [l];
    const out = []; let cur = '';
    for (const ch of l) { if (ctx.measureText(cur + ch).width > maxW) { out.push(cur); cur = ch; } else cur += ch; }
    return cur ? [...out, cur] : out;
  });
}
function clip(ctx, lines, n, maxW) {   // n줄을 넘으면 마지막 줄 끝을 …로
  if (lines.length <= n) return lines;
  let l = lines[n - 1];
  while (l && ctx.measureText(l + '…').width > maxW) l = l.slice(0, -1);
  return [...lines.slice(0, n - 1), l.trimEnd() + '…'];
}
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

// d: { title, date, where, dish, sub, why, score, scoreLabel, rank(상위 % 또는 보통 운), lucky: [[이름, 값]×3], el, img, tick(0..59), url, brand }
export async function makeCard(d) {
  await Promise.all([`400 150px ${DISPLAY}`, `400 40px ${TEXT}`, `600 40px ${TEXT}`].map((f, i) =>
    document.fonts.load(f, i ? d.why + d.title + d.date + d.where + (d.rank || '') + d.lucky.flat().join('') : d.dish + d.brand + d.score))).catch(() => {});
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), ctx = c.getContext('2d');
  const e = ELEMENTS[d.el], dark = d.el === 4, FG = dark ? PAPER : INK, SOFT = dark ? e.bright : e.deep;
  ctx.fillStyle = e.color; ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = 'alphabetic';

  // 위 줄: 이름(왼쪽) · 날짜(오른쪽)
  ctx.fillStyle = FG; ctx.font = `400 64px ${DISPLAY}`; ctx.textAlign = 'left';
  ctx.fillText(d.brand, M, SAFE + 64);
  ctx.fillStyle = SOFT; ctx.font = `400 34px ${TEXT}`; ctx.textAlign = 'right';
  ctx.fillText(d.date, W - M, SAFE + 60);

  // 그릇: 지름 600, 위 400부터
  const cx = W / 2, cy = SAFE + 150 + 300, s = 300 / R.cycle[1];
  const rimC = dark ? PAPER : INK, tickC = dark ? INK : PAPER;
  ctx.fillStyle = rimC; ctx.beginPath(); ctx.arc(cx, cy, R.cycle[1] * s, 0, Math.PI * 2); ctx.arc(cx, cy, R.cycle[0] * s, 0, Math.PI * 2, true); ctx.fill();
  for (let i = 0; i < 60; i++) {   // 오늘 칸이 12시(바늘 밑)에 오도록 돌린 눈금
    const a = (i - d.tick) * 6 * Math.PI / 180, long = i % 10 === 0;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
    ctx.fillStyle = i === d.tick ? ACCENT : tickC; ctx.globalAlpha = i === d.tick ? 1 : 0.55;
    ctx.fillRect(-5 * s, -(long ? 478 : 472) * s, 10 * s, (long ? 40 : 28) * s);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.moveTo(cx - 26 * s, cy - 500 * s - 8); ctx.lineTo(cx + 26 * s, cy - 500 * s - 8); ctx.lineTo(cx, cy - 440 * s); ctx.closePath(); ctx.fill();
  const rd = R.dish * s;
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, rd, 0, Math.PI * 2); ctx.clip();
  let photo = null;
  if (d.img) try { photo = await loadImg(d.img); } catch {}
  if (photo) {
    const k = Math.max(rd * 2 / photo.width, rd * 2 / photo.height);
    ctx.drawImage(photo, cx - photo.width * k / 2, cy - photo.height * k / 2, photo.width * k, photo.height * k);
  } else {   // 사진 없는 메뉴: 그 기운 음식 색 + 기운 이름
    ctx.fillStyle = e.food; ctx.fillRect(cx - rd, cy - rd, rd * 2, rd * 2);
    ctx.fillStyle = e.on; ctx.textAlign = 'center'; ctx.font = `400 120px ${DISPLAY}`;
    ctx.fillText(d.seal, cx, cy + 42);
  }
  ctx.restore();

  // 아래: 이름(최대 2줄) → 원래 이름 → 이유(2줄) → 행운 한 줄, 맨 아래 점수 크게
  let y = cy + 300 + 130;
  ctx.textAlign = 'left'; ctx.fillStyle = FG;
  let size = 128;
  ctx.font = `400 ${size}px ${DISPLAY}`;
  while (size > 80 && wrap(ctx, d.dish, W - M * 2).length > 2) { size -= 8; ctx.font = `400 ${size}px ${DISPLAY}`; }
  for (const l of clip(ctx, wrap(ctx, d.dish, W - M * 2), 2, W - M * 2)) { ctx.fillText(l, M, y); y += size * 0.98; }
  ctx.font = `400 36px ${TEXT}`; ctx.fillStyle = SOFT;
  if (d.sub) { y += 4; ctx.fillText(d.sub, M, y); y += 56; } else y += 12;
  ctx.fillStyle = FG; ctx.font = `400 40px ${TEXT}`;
  const n = Math.max(1, Math.min(2, Math.floor((1500 - 8 - y) / 56)));   // 행운 줄이 1500을 넘지 않게
  for (const l of clip(ctx, wrap(ctx, d.why, W - M * 2), n, W - M * 2)) { ctx.fillText(l, M, y); y += 56; }
  // 행운: 이름은 옅게, 값은 굵게, 한 줄
  let x = M; y += 8;
  for (const [k, v] of d.lucky) {
    ctx.font = `400 34px ${TEXT}`; ctx.fillStyle = SOFT; ctx.fillText(k, x, y); x += ctx.measureText(k).width + 12;
    ctx.font = `600 34px ${TEXT}`; ctx.fillStyle = FG; ctx.fillText(v, x, y); x += ctx.measureText(v).width + 40;
  }
  const base = H - SAFE - 24;
  ctx.fillStyle = FG; ctx.font = `400 140px ${DISPLAY}`;
  ctx.fillText(String(d.score), M, base);
  const sw = ctx.measureText(String(d.score)).width;
  ctx.font = `400 34px ${TEXT}`; ctx.fillStyle = SOFT;
  ctx.fillText(`/100  ${d.scoreLabel}`, M + sw + 16, base);
  if (d.rank) { ctx.font = `600 34px ${TEXT}`; ctx.fillStyle = FG; ctx.fillText(d.rank, M + sw + 16, base - 48); }   // 90/100 위에 상위 %
  ctx.textAlign = 'left'; ctx.fillStyle = SOFT; ctx.font = `400 30px ${TEXT}`;
  ctx.fillText(d.url, M, SAFE + 112);
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
