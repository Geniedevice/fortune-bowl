// 광고·제휴 설정. 승인받은 값만 채우면 그 자리만 켜지고, 비어 있으면 아무것도 그리지 않는다(빈 광고 칸 없음).
// 자리: result = 결과를 다 본 뒤(버튼과 떨어진 아래), board = 메뉴판과 묻고 답하기 사이
export const ADS = {
  adsense: { client: '', slots: { result: '', board: '' } },   // client: 'ca-pub-…', slots: 광고 단위 번호
  adfit: { units: { result: '', board: '' } },                 // 카카오 애드핏 'DAN-…' (애드센스 값이 있으면 애드센스 우선)
};

// 쿠팡 파트너스에서 만든 링크. 메뉴 이름 → 링크. 없는 메뉴는 링크를 안 보여 준다.
// 예: '짜장면': 'https://link.coupang.com/a/xxxxxx'
export const COUPANG = {};

const loaded = {};
const load = src => loaded[src] ??= document.head.appendChild(Object.assign(document.createElement('script'), { src, async: true, crossOrigin: 'anonymous' }));

// el: <aside class="ad" hidden> 자리. 설정이 있을 때만 광고를 넣고 보이게 한다. 한 자리에 한 번만.
export function fillAd(el, place) {
  if (!el || el.dataset.filled) return;
  const { adsense, adfit } = ADS;
  const ins = document.createElement('ins');
  if (adsense.client && adsense.slots[place]) {
    Object.assign(ins.dataset, { adClient: adsense.client, adSlot: adsense.slots[place], adFormat: 'auto', fullWidthResponsive: 'true' });
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    el.append(ins);
    el.hidden = false;                       // 보이는 상태에서 push해야 크기를 잡는다
    load(`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense.client}`);
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } else if (adfit.units[place]) {
    Object.assign(ins.dataset, { adUnit: adfit.units[place], adWidth: '320', adHeight: '100' });
    ins.className = 'kakao_ad_area';
    el.append(ins);
    el.hidden = false;
    // 애드핏 스크립트는 불릴 때 페이지의 광고 칸을 훑으므로, 나중에 생긴 칸마다 새로 붙인다
    el.append(Object.assign(document.createElement('script'), { src: 'https://t1.daumcdn.net/kas/static/ba.min.js', async: true }));
  } else return;
  el.dataset.filled = '1';
}
