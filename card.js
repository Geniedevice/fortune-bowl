// 결과 썸네일: 1080×1920 세로 카드(스토리용). 위·아래 250px은 인스타 UI에 가려서 비워 둠
import { ELEMENTS } from './saju.js';

const W = 1080, H = 1920, BG = '#141a30', INK = '#ecebe6', ACCENT = '#f2b632', MUTED = '#c4c3bd';
const DISPLAY = '"Do Hyeon", "Noto Sans KR", sans-serif', TEXT = '"Noto Sans KR", sans-serif';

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

// d: { brand, title, where, dish, sub, why, score, scoreLabel, lucky: [[label, value]], el, eff, img, url }
export async function makeCard(d) {
  await Promise.all([document.fonts.load(`120px ${DISPLAY}`, d.dish), document.fonts.load(`40px ${TEXT}`, d.why)]).catch(() => {});
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const ctx = c.getContext('2d');
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = 'alphabetic';

  // 위: 브랜드·날짜·장소
  ctx.fillStyle = ACCENT; ctx.font = `400 44px ${DISPLAY}`; ctx.fillText(d.brand, 90, 300);
  ctx.fillStyle = INK; ctx.font = `400 36px ${TEXT}`; ctx.fillText(d.where, 90, 356);

  // 가운데: 그릇(사진이 있으면 원 안에 사진, 없으면 다섯 칸)
  const cx = W / 2, cy = 720, R = 300;
  ctx.fillStyle = '#0b0f20'; ctx.beginPath(); ctx.arc(cx, cy, R + 26, 0, Math.PI * 2); ctx.fill();
  let drewPhoto = false;
  if (d.img) {
    try {
      const im = await loadImg(d.img);
      const s = Math.max((2 * R) / im.width, (2 * R) / im.height);
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(im, cx - (im.width * s) / 2, cy - (im.height * s) / 2, im.width * s, im.height * s);
      ctx.restore(); drewPhoto = true;
    } catch {}
  }
  if (!drewPhoto) {
    ctx.fillStyle = '#232b4d'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    const max = Math.max(...d.eff, 1);
    ELEMENTS.forEach((e, k) => {
      const r = d.eff[k] ? R * 0.95 * (0.3 + 0.7 * Math.sqrt(d.eff[k] / max)) : 0;
      const a0 = (-90 + 72 * k + 1.5) * Math.PI / 180;
      ctx.fillStyle = e.color; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a0, a0 + 69 * Math.PI / 180); ctx.closePath(); ctx.fill();
    });
  }
  // 오늘 기운 배지
  const e = ELEMENTS[d.el];
  ctx.fillStyle = e.color; ctx.beginPath(); ctx.arc(cx + R * 0.72, cy + R * 0.72, 92, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = d.el === 4 ? INK : BG; ctx.font = `400 96px ${DISPLAY}`; ctx.textAlign = 'center';
  ctx.fillText(e.han, cx + R * 0.72, cy + R * 0.72 + 34);
  ctx.textAlign = 'left';

  // 아래: 제목·메뉴·이유·점수·행운
  let y = 1150;
  ctx.fillStyle = MUTED; ctx.font = `400 38px ${TEXT}`; ctx.fillText(d.title, 90, y);
  ctx.fillStyle = INK; ctx.font = `400 128px ${DISPLAY}`;
  for (const l of wrap(ctx, d.dish, W - 180).slice(0, 2)) { y += 140; ctx.fillText(l, 90, y); }
  if (d.sub) { y += 72; ctx.fillStyle = MUTED; ctx.font = `400 38px ${TEXT}`; ctx.fillText(d.sub, 90, y); }
  y += 70; ctx.fillStyle = INK; ctx.font = `400 36px ${TEXT}`;
  for (const l of wrap(ctx, d.why, W - 180).slice(0, 3)) { ctx.fillText(l, 90, y); y += 52; }
  y += 24;
  ctx.fillStyle = ACCENT; ctx.font = `400 44px ${DISPLAY}`; ctx.fillText(`${d.scoreLabel} ${d.score}`, 90, y);
  y += 56; ctx.fillStyle = INK; ctx.font = `400 32px ${TEXT}`;
  ctx.fillText(d.lucky.map(([k, v]) => `${k} ${v}`).join('  ·  '), 90, Math.min(y, H - 290));

  // 맨 아래(안전 영역 바로 위): 주소
  ctx.fillStyle = MUTED; ctx.font = `400 34px ${TEXT}`; ctx.fillText(d.url, 90, H - 260);
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
