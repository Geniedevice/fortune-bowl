// 운세 계산: 날짜(+생일) → 간지 → 오행 개수 → 오늘 가장 모자란 기운. 메뉴는 dishes.js
export const STEMS = '甲乙丙丁戊己庚辛壬癸';
export const BRANCHES = '子丑寅卯辰巳午未申酉戌亥';
export const STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];                // 木火土金水 = 0..4
export const BRANCH_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];

// 오행 짝(전통 배속): 색, 하도 수, 방위(0동 1남 2중앙 3서 4북)
// 팔레트(design/palette.json, index.html :root --<key>·--<key>-food… 와 같은 값, check.mjs가 확인):
// color = 면(큰 바탕) · food = 음식 색(점·칩·그릇 칸) · bright = 밝은 빛 · deep = 짙은 빛(사진 그림자·카드 글자) · on = food 위 글자색
export const ELEMENTS = [
  { han: '木', key: 'wood',  color: '#93b79f', food: '#41744a', bright: '#d5e8d6', deep: '#213528', on: '#f6f6f4', num: [3, 8] },
  { han: '火', key: 'fire',  color: '#e5928c', food: '#b8281c', bright: '#f3c4b9', deep: '#5c1a12', on: '#f6f6f4', num: [2, 7] },
  { han: '土', key: 'earth', color: '#e7c873', food: '#d9a12b', bright: '#f5dc8e', deep: '#6a4e16', on: '#1c1c1c', num: [5, 10] },
  { han: '金', key: 'metal', color: '#e8e6e1', food: '#d6d2c4', bright: '#f1f0ec', deep: '#625e54', on: '#1c1c1c', num: [4, 9] },
  { han: '水', key: 'water', color: '#1f2529', food: '#2f3d36', bright: '#c2ccc6', deep: '#121618', on: '#f6f6f4', num: [1, 6] },
];

// ponytail: 절기 드는 날을 해마다 같은 날로 근사(±1일). 절기 당일·전날 태생은 월주가 틀릴 수 있음 → 정확히 하려면 연도별 절입 시각표
const JEOL = [6, 4, 6, 5, 6, 6, 7, 8, 8, 8, 7, 7]; // 1~12월: 소한 입춘 경칩 청명 입하 망종 소서 입추 백로 한로 입동 대설

// [년, 월, 일, 시] 기둥, 각각 [천간, 지지] 번호. h = 시지 번호(0=자시) 또는 null
// ponytail: 자시(23:30~)도 같은 날로 계산(조자시·야자시 구분 안 함)
export function pillars(y, m, d, h = null) {
  const sy = m < 2 || (m === 2 && d < JEOL[1]) ? y - 1 : y;       // 해는 입춘에 바뀜
  const yi = (((sy - 4) % 60) + 60) % 60;
  const ys = yi % 10;
  const mb = ((d >= JEOL[m - 1] ? m : m - 1) + 12) % 12;            // 2월 입춘 뒤 = 寅
  const ms = ((ys % 5) * 2 + 2 + (mb - 2 + 12) % 12) % 10;          // 오호둔: 甲己년 寅월 = 丙
  const days = Date.UTC(y, m - 1, d) / 86400000;
  const di = (((days + 17) % 60) + 60) % 60;                        // 1970-01-01 = 辛巳(17)
  const ds = di % 10;
  const year = [ys, yi % 12], month = [ms, mb], day = [ds, di % 12];
  const hour = h === null ? null : [((ds % 5) * 2 + h) % 10, h];    // 오서둔: 甲己일 子시 = 甲
  return [year, month, day, hour];
}

export function counts(p) {
  const c = [0, 0, 0, 0, 0];
  for (const x of p) if (x) { c[STEM_EL[x[0]]]++; c[BRANCH_EL[x[1]]]++; }
  return c;
}

export const hash = s => [...s].reduce((a, ch) => (a * 33 + ch.charCodeAt(0)) >>> 0, 5381);
const dayPillar = d => pillars(d.getFullYear(), d.getMonth() + 1, d.getDate())[2];

// 상위 몇 %: 생일 차트(년·월 720가지 × 일·시 720가지, 모두 같은 확률)가 그날 받는 점수 중 내 점수 이상인 비율.
// 점수가 코드(기운별 개수)마다 정해지고 코드마다 사람 수가 달라서 (99 - 점수) / 39 근사는 날에 따라 6%p 넘게 틀림 → 코드 분포로 정확히(check.mjs가 생일 표본과 비교)
let SHARE;
export function topShare(score, now = new Date()) {
  if (!SHARE) {
    const tally = list => { const m = new Map(); for (const c of list) m.set(c.join(''), (m.get(c.join('')) || 0) + 1); return m; };
    const ym = [], dh = [];
    for (let y = 1984; y < 2044; y++) for (let m = 1; m <= 12; m++) ym.push(counts(pillars(y, m, 15).slice(0, 2)));   // 년·월 기둥 60 × 12
    for (let k = 0; k < 60; k++) for (let h = 0; h < 12; h++) dh.push(counts(pillars(2000, 1, 1 + k, h).slice(2)));    // 일·시 기둥 60 × 12
    SHARE = new Map();
    for (const [a, na] of tally(ym)) for (const [b, nb] of tally(dh)) {
      const k = [...a].map((v, i) => +v + +b[i]).join('');
      SHARE.set(k, (SHARE.get(k) || 0) + na * nb / (ym.length * dh.length));
    }
  }
  let s = 0;
  for (const [k, w] of SHARE) if (fortune([...k].map(Number), now).score >= score) s += w;
  return s;
}

// 그날의 일진 두 글자를 c(내 사주, 없으면 0)에 더해 가장 모자란 기운. 같으면 날짜로 고정해서 고름.
// score: 재미용 밥 운 점수(60~98), 사람·날짜마다 고정
export function fortune(c = [0, 0, 0, 0, 0], now = new Date()) {
  const today = dayPillar(now);
  const eff = c.slice();
  eff[STEM_EL[today[0]]]++;
  eff[BRANCH_EL[today[1]]]++;
  const min = Math.min(...eff);
  const weak = eff.flatMap((v, i) => (v === min ? [i] : []));
  const seed = hash(c.join('') + now.toDateString());
  return { el: weak[seed % weak.length], today, eff, score: 60 + (seed % 39) };
}

// 공유 링크의 ?e=13301 (오행 개수 다섯 자리, 합 6 또는 8)
export function parseCode(s) {
  if (!/^[0-8]{5}$/.test(s || '')) return null;
  const c = [...s].map(Number);
  const sum = c.reduce((a, b) => a + b);
  return sum === 6 || sum === 8 ? c : null;
}

export const gz = p => STEMS[p[0]] + BRANCHES[p[1]];
