// 사주판(운세 원판) 모양. index.html·build.mjs(정적 페이지에 미리 그림)·card.js·design/og.html이 같은 값을 씀
// 좌표는 가운데 0,0, 반지름 500. 바깥부터: 60갑자 눈금(먹 테두리) · 지지 열둘 · 천간 열 · 오행 다섯 · 가운데 밥그릇.
// 고리마다 따로 <svg>를 두고 감싼 <div>를 돌림(합성만 → 폰에서도 매끄러움). 바늘(인주)은 12시에 고정.
// 글자: 한국어 한글(갑·자…), 일본어 원래 표기, 나머지 기운·띠 이름 → 화면에 한자 없음(일본어 페이지 제외)
import { ELEMENTS, STEM_EL, BRANCH_EL } from './saju.js';

export const R = { cycle: [432, 484], branch: [318, 426], stem: [208, 312], el: [124, 202], bowl: 118, rice: 90, dish: 426 };
const f1 = n => Math.round(n * 10) / 10;
export const pt = (r, a) => [f1(r * Math.sin(a * Math.PI / 180)), f1(-r * Math.cos(a * Math.PI / 180))];   // 0° = 위, 시계 방향
export function sector(r0, r1, a0, a1) {
  const [x0, y0] = pt(r1, a0), [x1, y1] = pt(r1, a1), [x2, y2] = pt(r0, a1), [x3, y3] = pt(r0, a0), big = a1 - a0 > 180 ? 1 : 0;
  return `M${x0} ${y0}A${r1} ${r1} 0 ${big} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${big} 0 ${x3} ${y3}Z`;
}
const ring = (r0, r1) => `M0 ${-r1}A${r1} ${r1} 0 1 1 0 ${r1}A${r1} ${r1} 0 1 1 0 ${-r1}ZM0 ${-r0}A${r0} ${r0} 0 1 0 0 ${r0}A${r0} ${r0} 0 1 0 0 ${-r0}Z`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svg = (cls, body) => `<svg class="${cls}" viewBox="-500 -500 1000 1000" aria-hidden="true" focusable="false">${body}</svg>`;
// 칸 하나: 부채꼴 + 글자(가운데 줄에 세로로 서게 돌림). 12시에 오면 똑바로 읽힘
const cell = (i, n, r0, r1, el, lines) => {
  const a = i * 360 / n, w = 360 / n, mid = (r0 + r1) / 2;
  const text = lines.map(([s, size, dr]) => `<text y="${f1(-(mid + dr))}" font-size="${size}">${esc(s)}</text>`).join('');
  return `<g class="c c${i % 2} e${el}" data-i="${i}"><path d="${sector(r0, r1, a - w / 2, a + w / 2)}"/><g transform="rotate(${a})">${text}</g></g>`;
};

// lab: { stem: [10], branch: [12], animal: [12] | null, el: [5] }  (animal = 지지 아래 작은 글자, 없으면 지지 한 줄만 크게)
export function boardHTML(lab) {
  const [c0, c1] = R.cycle, ticks = Array.from({ length: 60 }, (_, i) => {
    const long = i % 10 === 0, [x, y] = [-5, -(long ? 478 : 472)];
    return `<rect class="t" data-i="${i}" x="${x}" y="${y}" width="10" height="${long ? 40 : 28}" transform="rotate(${i * 6})"/>`;
  }).join('');
  const cycle = svg('rc', `<path class="rim" d="${ring(c0, c1)}" fill-rule="evenodd"/>${ticks}`);
  const branch = svg('rb', Array.from({ length: 12 }, (_, i) => cell(i, 12, ...R.branch, BRANCH_EL[i],
    lab.animal ? [[lab.branch[i], 64, 18], [lab.animal[i], 34, -36]] : [[lab.branch[i], 46, -2]])).join(''));
  const stem = svg('rs', Array.from({ length: 10 }, (_, i) => cell(i, 10, ...R.stem, STEM_EL[i], [[lab.stem[i], lab.animal ? 64 : 40, -2]])).join(''));
  const el = svg('re', Array.from({ length: 5 }, (_, i) => cell(i, 5, ...R.el, i, [[lab.el[i], 54, -2]])).join(''));
  // 가운데: 검은 칠 밥그릇(테두리) + 흰 밥, 12시 바늘(인주). 돌지 않음
  const fixed = svg('fx', `<circle class="bowl" r="${R.bowl}"/><circle class="rice" r="${R.rice}"/><path class="pin" d="M-26 -500L26 -500L0 -440Z"/>`);
  return `<div class="ring" data-ring="cycle">${cycle}</div><div class="ring" data-ring="branch">${branch}</div>` +
    `<div class="ring" data-ring="stem">${stem}</div><div class="ring" data-ring="el">${el}</div>${fixed}` +
    `<div class="dish" id="bowl-dish" aria-hidden="true"><img alt="" decoding="async"><p class="dname"></p></div>`;
}

// 고리마다 칸 수와 오늘(또는 뽑은) 칸을 12시에 세우는 각도
export const RING_N = { cycle: 60, branch: 12, stem: 10, el: 5 };
export const at = (ring, i) => -i * 360 / RING_N[ring];
// 60갑자 번호: 천간 s, 지지 b → 0..59
export const sexa = ([s, b]) => { for (let i = 0; i < 60; i++) if (i % 10 === s && i % 12 === b) return i; return 0; };
export const elOf = { stem: i => STEM_EL[i], branch: i => BRANCH_EL[i] };
export { ELEMENTS };
