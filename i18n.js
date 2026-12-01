// 화면 글자 6개 언어(전부 채움). 새 키를 더하면 여섯 언어 모두에 넣을 것(check.mjs가 확인)
export const LANGS = { en: 'English', ko: '한국어', ja: '日本語', es: 'Español', pt: 'Português', id: 'Bahasa Indonesia' };
export const MAIL = 'startblack7@naver.com';

const S = {
 "en": {
  "skip_hint": "Press Esc or the button to see the result now.",
  "copy_link": "Copy this link:",
  "skip_main": "Skip to content",
  "title": "Dinner wheel by fortune: what to eat tonight near you | Fortune Bowl",
  "meta": "Today’s five-element fortune finds the element you’re missing, then draws a dinner dish people eat where you are. Free, in six languages.",
  "lang": "Language",
  "nav_how": "How it works",
  "nav_menu": "Menu board",
  "nav_faq": "Questions",
  "draw": "Draw tonight’s dinner",
  "locating": "Finding where you are…",
  "friend": "A friend sent you their dinner fortune. Draw yours and you’ll get a dish to share.",
  "loc_ask": "Your browser asks for your location once, to pick dishes from the country you’re in.",
  "loc_retry": "Draw again with my location",
  "birth": "Birthday",
  "hour": "Birth time",
  "hour_unknown": "Don’t know",
  "personal_btn": "Draw with my birthday",
  "birth_help": "Your birthday isn’t saved. This device keeps only five numbers: how many of each element you have.",
  "birth_err": "Enter a date between 1900 and today.",
  "find": "Find it nearby",
  "again": "Draw again",
  "copied": "Link copied. Paste it to a friend.",
  "v_pause": "Pause video",
  "v_play": "Play video",
  "el": [
   "Wood",
   "Fire",
   "Earth",
   "Metal",
   "Water"
  ],
  "desc": [
   "green and sour",
   "red and bitter",
   "yellow and sweet",
   "white and pungent",
   "dark and salty"
  ],
  "color": [
   "Green",
   "Red",
   "Yellow",
   "White",
   "Black"
  ],
  "dir": [
   "East",
   "South",
   "Center",
   "West",
   "North"
  ],
  "animal": [
   "Rat",
   "Ox",
   "Tiger",
   "Rabbit",
   "Dragon",
   "Snake",
   "Horse",
   "Goat",
   "Monkey",
   "Rooster",
   "Dog",
   "Pig"
  ],
  "card_title": "Tonight’s dinner fortune",
  "menu_note": "Here “pungent” means the sharp bite of garlic, onion and radish more than chili heat, so Metal collects white, sharp-tasting dishes.",
  "faq_h": "Questions",
  "f1q": "Is this real Korean fortune-telling (saju)?",
  "f1a": "Yes. It uses the same calendar as the Korean almanac: every day has a two-part name, and each part carries one of the five elements. The start of each month is set to a fixed date every year, so if you were born on that day or the day before, one sign may be off. Treat it as a fun way to pick dinner.",
  "f2q": "Why eat the element I’m lowest on?",
  "f2a": "Saju says balance comes from topping up whatever is low. Fortune Bowl borrows that idea for dinner. Food won’t change your luck or your health.",
  "f3q": "What happens to my location?",
  "f3a": "Only if you allow it. The coordinates go once to BigDataCloud to find your country and city, and into the map link when you tap Find it nearby. They aren’t stored or put in share links. If you say no, the country is guessed from your browser language.",
  "f4q": "Will I get the same dish tomorrow?",
  "f4a": "No. The lowest element follows the day’s two signs, so it changes daily, and the dish is drawn at random from that element. Draw again as often as you like.",
  "f5q": "Can friends eat together?",
  "f5a": "Add your birthday, then tap Send the link. The link carries how many of each element you have, not the birthday itself. When your friend draws from it, both of you are counted together, so you get a dish for you both.",
  "f6q": "Do I need my birthday?",
  "f6a": "No. Without it the board counts only today’s two signs. With it, your eight birth signs join in, and this device keeps only the five element counts.",
  "mt": [
   "Green and sour",
   "Red and bitter",
   "Yellow and sweet",
   "White and pungent",
   "Dark and salty"
  ],
  "m": [
   [
    "Mountain-greens bibimbap",
    "Pesto pasta",
    "Enchiladas verdes",
    "Hiyashi chuka",
    "Sayur asem"
   ],
   [
    "Kimchi stew",
    "Tacos al pastor",
    "Mapo tofu",
    "Pepperoni pizza",
    "Ayam balado"
   ],
   [
    "Pumpkin porridge",
    "Curry rice",
    "Paella",
    "Tamales",
    "Nasi kuning"
   ],
   [
    "Ox bone soup",
    "Udon",
    "Gambas al ajillo",
    "Clam chowder",
    "Bakso"
   ],
   [
    "Jajangmyeon",
    "Sushi",
    "Mole negro",
    "Feijoada",
    "Rawon"
   ]
  ],
  "brand": "Fortune Bowl",
  "name": [
   "Fortune",
   "Bowl"
  ],
  "sub": "Today’s fortune picks your dinner. The board finds the element you’re short on today and serves a dish people eat near you.",
  "teaser": "On {date} the day’s signs are {gz}, and {el} comes out lowest.",
  "skip": "Show the result now",
  "drawing": "The board is turning.",
  "done": "You got {dish}.",
  "loc_off": "No location, so the country was guessed from your browser language.",
  "personal_sum": "Use my birthday",
  "board_label": "Fortune board",
  "alts": "Other dishes of the same element",
  "why": "Today is lowest in {el}, so {desc} food tops it up.",
  "why_me": "Your birth signs plus today’s are lowest in {el}, so {desc} food tops it up.",
  "why_both": "Your two sets of birth signs plus today’s are lowest in {el}, so {desc} food tops it up.",
  "fl_weak": "Your lowest element today",
  "fl_score": "Dinner luck for fun, out of 100",
  "fl_where": "Where the map will look",
  "find_g": "Google Maps",
  "find_k": "Kakao Map",
  "save": "Save as image",
  "send": "Send as image",
  "share": "Send the link",
  "share_text": "Tonight’s dinner fortune gave me {dish}. What did you get?",
  "saved": "Image saved.",
  "aff_text": "Ingredients and meal kits for {dish} on Coupang",
  "reading_h": "Today’s reading",
  "chart_h": "Your eight birth signs",
  "chart_day": "Today’s two signs",
  "ch_h": [
   "Hour",
   "Day",
   "Month",
   "Year"
  ],
  "ch_r": [
   "Top",
   "Bottom"
  ],
  "ch_today": "Today",
  "chart_add": "Add your birthday to see your eight birth signs here, from hour to year.",
  "dist_h": "The five elements, counted",
  "dist_weak": "lowest",
  "dist_tie": "{n} elements tie for lowest, so the date picks one.",
  "dist_sum": "Out of {n} signs.",
  "lucky_h": "Lucky for tonight",
  "l_color": "Color",
  "l_num": "Numbers",
  "l_dir": "Direction",
  "week_h": "The week ahead",
  "how_h": "How the board picks",
  "how": [
   [
    "To begin,",
    "it reads today’s two signs. In the East Asian calendar every day has a two-part name, an element and an animal, and the names come round every 60 days. {date} is {gz}."
   ],
   [
    "Next,",
    "it counts the elements. Each sign carries one of wood, fire, earth, metal or water. With your birthday, the eight signs of your birth hour, day, month and year join the count. The element with the lowest count is the one to top up."
   ],
   [
    "Then",
    "it gathers the dinners eaten in your country. Your location gives only the country and city, and the board keeps the dishes of that element: {n} of them here."
   ],
   [
    "Last,",
    "the board turns, stops on today and fills the bowl with one dish. Find it nearby on the map, or send the card to a friend."
   ]
  ],
  "menu_h": "What each element eats",
  "foot_draw": "Draw dinner",
  "foot_privacy": "Privacy",
  "foot_contact": "Contact",
  "about": "Fortune Bowl is a site for fun. It doesn’t give health or fortune advice.",
  "credits_h": "Photos",
  "credits_tail": "Resized and color-graded.",
  "ad": "Ad",
  "card_score": "Dinner luck, for fun",
  "noscript": "Turn on JavaScript to draw. The menu board below works without it.",
  "reading_hint": "Each sign carries one element. The board counts them and picks food for the element with the lowest count.",
  "chart_read": "The column in a black frame is today. The others are the hour, day, month and year you were born (your saju). Each column has an element on top and an animal below, and the color shows each sign’s element.",
  "chart_read_day": "Every day has a two-part name: an element on top and an animal below. The color shows which element each part carries.",
  "dist_hint": "How many signs carry each element. The one marked lowest decides tonight’s dish.",
  "lucky_hint": "The color, numbers and direction that go with your lowest element. Use them for fun.",
  "week_hint": "The day’s two signs change daily, so the lowest element does too. Each day shows a dish it could bring.",
  "first_q": "First time here?",
  "first": [
   "Fortune Bowl picks tonight’s dinner from today’s fortune, just for fun.",
   "Every day has two signs in the East Asian calendar. Your birthday adds eight more, two each for the year, month, day and hour you were born. Those eight are your saju.",
   "Each sign carries one of five elements: wood, fire, earth, metal or water.",
   "The board finds the element you have least of and picks a dish of that element. A day low on Fire might bring something red, like kimchi stew."
  ]
 },
 "ko": {
  "skip_hint": "Esc나 버튼을 누르면 바로 결과로 넘어가요.",
  "copy_link": "이 링크를 복사해 보내세요:",
  "skip_main": "본문으로 건너뛰기",
  "title": "오늘 저녁 뭐 먹지? 운세 룰렛으로 뽑는 저녁 메뉴 | 밥사주",
  "meta": "오늘 운세의 다섯 기운(오행) 가운데 가장 적은 기운을 찾아, 지금 있는 곳에서 먹는 저녁 메뉴를 룰렛으로 뽑아 드려요. 무료이고 6개 언어로 볼 수 있어요.",
  "lang": "언어",
  "nav_how": "어떻게 뽑나",
  "nav_menu": "메뉴판",
  "nav_faq": "묻고 답하기",
  "draw": "오늘 저녁 뽑기",
  "locating": "어디 계신지 찾는 중…",
  "friend": "친구가 저녁 운세를 보냈어요. 나도 뽑으면 둘이 같이 먹을 메뉴가 나와요.",
  "loc_ask": "지금 있는 나라의 메뉴로 고르려고 위치를 한 번 물어봐요.",
  "loc_retry": "내 위치로 다시 뽑기",
  "birth": "생년월일",
  "hour": "태어난 시간",
  "hour_unknown": "모름",
  "personal_btn": "내 생일로 뽑기",
  "birth_help": "생일은 저장하지 않아요. 이 기기에는 기운별 개수 다섯 개만 남아요.",
  "birth_err": "1900년부터 오늘 사이의 날짜를 넣어 주세요.",
  "find": "근처에서 찾기",
  "again": "다시 뽑기",
  "copied": "링크를 복사했어요. 친구에게 붙여 넣어 보내세요.",
  "v_pause": "영상 멈춤",
  "v_play": "영상 재생",
  "el": [
   "나무",
   "불",
   "흙",
   "쇠",
   "물"
  ],
  "desc": [
   "푸르고 신",
   "붉고 쓴",
   "노랗고 단",
   "하얗고 알싸한",
   "검고 짠"
  ],
  "color": [
   "초록",
   "빨강",
   "노랑",
   "하양",
   "검정"
  ],
  "dir": [
   "동쪽",
   "남쪽",
   "가운데",
   "서쪽",
   "북쪽"
  ],
  "animal": [
   "쥐",
   "소",
   "범",
   "토끼",
   "용",
   "뱀",
   "말",
   "양",
   "원숭이",
   "닭",
   "개",
   "돼지"
  ],
  "card_title": "오늘의 저녁 운세",
  "menu_note": "여기서 말하는 매운맛은 고추보다 마늘·파·무처럼 톡 쏘는 맛이에요. 그래서 쇠 기운에는 하얗고 알싸한 음식을 모았어요.",
  "faq_h": "묻고 답하기",
  "f1q": "진짜 사주로 계산하나요?",
  "f1a": "네. 옛 달력(만세력)과 같은 방식으로 날마다 두 글자를 붙이고, 글자마다 든 기운을 세요. 다만 달이 바뀌는 날(절기)을 해마다 같은 날짜로 잡아서, 그날이나 그 전날 태어났다면 한 글자가 다를 수 있어요. 메뉴 고르는 재미로 봐 주세요.",
  "f2q": "왜 가장 적은 기운을 먹나요?",
  "f2a": "사주에서는 모자란 기운을 채우면 균형이 맞는다고 봐요. 밥사주는 그 생각을 저녁 메뉴에 빌려 왔어요. 음식이 운이나 건강을 바꾼다는 뜻은 아니에요.",
  "f3q": "내 위치는 어떻게 쓰이나요?",
  "f3a": "허용할 때만 써요. 나라와 도시를 알려고 좌표를 BigDataCloud에 한 번 보내고, 근처에서 찾기를 누르면 지도 링크에 넣어요. 저장하지 않고 공유 링크에도 넣지 않아요. 허용하지 않으면 쓰는 언어로 나라를 짐작해요.",
  "f4q": "내일 와도 같은 메뉴인가요?",
  "f4a": "아니요. 가장 적은 기운은 그날의 두 글자로 정해서 날마다 달라지고, 메뉴는 그 기운의 음식 가운데 무작위로 나와요. 몇 번이고 다시 뽑아도 돼요.",
  "f5q": "친구랑 같이 먹을 메뉴도 되나요?",
  "f5a": "생일을 넣고 링크 보내기를 누르면, 링크에는 생일 대신 기운별 개수만 들어가요. 친구가 그 링크로 뽑으면 두 사람 글자를 합쳐 세서 둘에게 맞는 메뉴가 나와요.",
  "f6q": "생일을 꼭 넣어야 하나요?",
  "f6a": "아니요. 없으면 오늘의 두 글자로만 뽑아요. 넣으면 내 생일 여덟 글자도 같이 세고, 이 기기에는 기운별 개수만 남아요.",
  "mt": [
   "푸르고 신 음식",
   "붉고 쓴 음식",
   "노랗고 단 음식",
   "하얗고 알싸한 음식",
   "검고 짠 음식"
  ],
  "m": [
   [
    "산채비빔밥",
    "페스토 파스타",
    "엔칠라다 베르데",
    "히야시추카",
    "사유르 아삼"
   ],
   [
    "김치찌개",
    "타코 알 파스토르",
    "마파두부",
    "페퍼로니 피자",
    "아얌 발라도"
   ],
   [
    "호박죽",
    "카레라이스",
    "파에야",
    "타말레",
    "나시 쿠닝"
   ],
   [
    "설렁탕",
    "우동",
    "감바스 알 아히요",
    "클램 차우더",
    "바소"
   ],
   [
    "짜장면",
    "초밥",
    "몰레 네그로",
    "페이조아다",
    "라원"
   ]
  ],
  "brand": "밥사주",
  "name": [
   "밥",
   "사주"
  ],
  "sub": "오늘 운세로 저녁 메뉴를 골라 드려요. 오늘 가장 적은 기운을 찾아, 그 기운을 채울 음식을 지금 있는 곳의 메뉴에서 하나 뽑아요.",
  "teaser": "{date}은 {gz} 두 글자가 붙은 날이에요. 오늘은 {el} 기운이 가장 적어요.",
  "skip": "결과 바로 보기",
  "drawing": "판이 돌고 있어요.",
  "done": "{dish}, 오늘 저녁 메뉴로 나왔어요.",
  "loc_off": "위치를 받지 못해서, 브라우저 언어로 나라를 짐작해 그 나라 메뉴로 뽑았어요.",
  "personal_sum": "생일로 뽑기",
  "board_label": "사주판",
  "alts": "같은 기운의 다른 메뉴",
  "why": "오늘은 {el} 기운이 가장 적어서, {desc} 음식으로 채워요.",
  "why_me": "내 생일 글자에 오늘 글자를 더하면 {el} 기운이 가장 적어서, {desc} 음식으로 채워요.",
  "why_both": "두 사람 생일 글자에 오늘 글자를 더하면 {el} 기운이 가장 적어서, {desc} 음식으로 채워요.",
  "fl_weak": "오늘 가장 적은 기운",
  "fl_score": "재미로 매긴 저녁 운 점수 (100점 만점)",
  "fl_where": "지도에서 찾을 곳",
  "find_g": "구글 지도",
  "find_k": "카카오맵",
  "save": "이미지로 저장",
  "send": "이미지로 보내기",
  "share": "링크 보내기",
  "share_text": "오늘 저녁 운세는 {dish} 나왔어. 너는 뭐 나와?",
  "saved": "이미지를 저장했어요.",
  "aff_text": "{dish} 재료와 밀키트 쿠팡에서 보기",
  "reading_h": "오늘의 풀이",
  "chart_h": "내 생일 여덟 글자",
  "chart_day": "오늘의 두 글자",
  "ch_h": [
   "시간",
   "날",
   "달",
   "해"
  ],
  "ch_r": [
   "위 글자",
   "아래 글자"
  ],
  "ch_today": "오늘",
  "chart_add": "생일을 넣으면 태어난 시간·날·달·해의 여덟 글자가 옆에 더해져요.",
  "dist_h": "다섯 기운 개수",
  "dist_weak": "가장 적음",
  "dist_tie": "{n}개 기운이 똑같이 적어서 날짜로 하나를 골랐어요.",
  "dist_sum": "글자 {n}개를 셌어요.",
  "lucky_h": "오늘 저녁 행운",
  "l_color": "색",
  "l_num": "숫자",
  "l_dir": "방향",
  "week_h": "이번 주 저녁",
  "how_h": "판이 메뉴를 고르는 법",
  "how": [
   [
    "먼저",
    "오늘 날짜의 두 글자를 봐요. 옛 달력에서는 날마다 두 글자 이름(일진)을 붙이고, 이 이름은 60일마다 한 바퀴 돌아요. {date}은 {gz} 두 글자가 붙은 날이에요."
   ],
   [
    "그다음",
    "글자마다 든 기운을 세요. 글자 하나에 나무, 불, 흙, 쇠, 물 가운데 한 기운이 들어 있어요. 생일을 넣으면 태어난 시간·날·달·해의 여덟 글자도 같이 세요. 가장 적게 나온 기운이 오늘 채울 기운이에요."
   ],
   [
    "그리고",
    "지금 있는 나라의 저녁 메뉴를 모아요. 위치로는 나라와 도시만 알아내고, 그 가운데 채울 기운의 메뉴만 남겨요. 여기서는 {n}가지예요."
   ],
   [
    "마지막으로",
    "판을 돌려요. 판이 오늘에 멎으면 가운데 그릇에 메뉴 하나가 담겨요. 근처 식당은 지도에서 바로 찾을 수 있어요."
   ]
  ],
  "menu_h": "기운마다 먹는 저녁",
  "foot_draw": "저녁 뽑기",
  "foot_privacy": "개인정보처리방침",
  "foot_contact": "문의",
  "about": "밥사주는 재미로 보는 사이트예요. 건강이나 운세를 조언하지 않아요.",
  "credits_h": "사진",
  "credits_tail": "크기를 줄이고 색을 보정했어요.",
  "ad": "광고",
  "card_score": "재미로 본 저녁 운",
  "noscript": "자바스크립트를 켜면 뽑을 수 있어요. 아래 메뉴판은 그냥 볼 수 있어요.",
  "reading_hint": "메뉴를 고른 근거예요. 글자에 든 기운을 세서, 가장 적은 기운의 음식을 골랐어요.",
  "chart_read": "검은 테두리 칸이 오늘이고, 나머지는 태어난 시간·날·달·해예요(사주). 칸마다 위 글자(천간)와 아래 글자(지지)가 있고, 칸 색과 작은 글씨가 그 글자의 기운이에요.",
  "chart_read_day": "날마다 붙는 두 글자 이름이에요(일진). 위 글자(천간)와 아래 글자(지지)에 기운이 하나씩 들어 있고, 칸 색과 작은 글씨가 그 기운이에요.",
  "dist_hint": "글자마다 든 기운을 센 결과예요. 가장 적음 표시가 붙은 기운의 음식이 오늘 메뉴로 나와요.",
  "lucky_hint": "오늘 가장 적은 기운과 짝인 색·숫자·방향이에요. 재미로 참고해 보세요.",
  "week_hint": "날마다 두 글자가 바뀌어서 가장 적은 기운도 달라져요. 그날 나올 만한 메뉴를 하나씩 적었어요.",
  "first_q": "처음이세요?",
  "first": [
   "밥사주는 오늘 운세로 저녁 메뉴를 골라 주는 재미용 사이트예요.",
   "날마다 그날의 두 글자가 있어요. 생일을 넣으면 태어난 해·달·날·시간의 여덟 글자(사주)도 더해요.",
   "글자마다 나무·불·흙·쇠·물, 다섯 기운(오행) 가운데 하나가 들어 있어요.",
   "가장 적게 나온 기운을 그 기운의 음식으로 채워요. 불 기운이 적은 날엔 김치찌개처럼 붉은 음식이 나와요."
  ]
 },
 "ja": {
  "skip_hint": "Escかボタンを押すと、すぐ結果に移ります。",
  "copy_link": "このリンクをコピーして送ってください：",
  "skip_main": "本文へ移動",
  "title": "今日の晩御飯ルーレット｜運勢で引くラッキーフード | Fortune Bowl",
  "meta": "今日の五行の運勢で足りない気を見つけ、いまいる場所で食べられる夕食を一つ引きます。無料・6言語対応。",
  "lang": "言語",
  "nav_how": "仕組み",
  "nav_menu": "メニュー表",
  "nav_faq": "よくある質問",
  "draw": "今夜の夕食を引く",
  "locating": "現在地を確認中…",
  "friend": "友だちから夕食占いが届きました。自分も引くと、二人で食べられるメニューが一つ出ます。",
  "loc_ask": "いまいる国の料理から選ぶため、位置情報を一度だけ確認します。",
  "loc_retry": "位置情報を使って引き直す",
  "birth": "生年月日",
  "hour": "生まれた時間",
  "hour_unknown": "不明",
  "personal_btn": "誕生日で引く",
  "birth_help": "誕生日は保存しません。この端末には、気ごとの数（5つの数字）だけが残ります。",
  "birth_err": "1900年から今日までの日付を入れてください。",
  "find": "近くで探す",
  "again": "もう一度引く",
  "copied": "リンクをコピーしました。",
  "v_pause": "動画を止める",
  "v_play": "動画を再生",
  "el": [
   "木",
   "火",
   "土",
   "金",
   "水"
  ],
  "desc": [
   "緑で酸っぱい",
   "赤くて苦い",
   "黄色くて甘い",
   "白くてピリッとした",
   "黒くてしょっぱい"
  ],
  "color": [
   "緑",
   "赤",
   "黄",
   "白",
   "黒"
  ],
  "dir": [
   "東",
   "南",
   "中央",
   "西",
   "北"
  ],
  "animal": [
   "ねずみ",
   "うし",
   "とら",
   "うさぎ",
   "たつ",
   "へび",
   "うま",
   "ひつじ",
   "さる",
   "とり",
   "いぬ",
   "いのしし"
  ],
  "card_title": "今夜の夕食占い",
  "menu_note": "ここでいう「辛」は唐辛子の辛さより、にんにく・ねぎ・大根のようなツンとする味です。そのため金には、白くてピリッとした料理を集めました。",
  "faq_h": "よくある質問",
  "f1q": "本物の四柱推命ですか？",
  "f1a": "はい。暦（万歳暦）と同じ数え方で毎日に二文字の名前をつけ、文字ごとに入っている気を数えます。ただし月が変わる日（節気）を毎年同じ日付にしているので、その日や前日に生まれた方は一文字ずれることがあります。メニュー選びの遊びとしてどうぞ。",
  "f2q": "なぜいちばん少ない気を食べるの？",
  "f2a": "四柱推命では、少ない気を補うとバランスが取れると考えます。Fortune Bowlはその考えを夕食に借りました。料理で運や健康が変わるという意味ではありません。",
  "f3q": "位置情報はどう使われますか？",
  "f3a": "許可したときだけ使います。国と都市を調べるために座標をBigDataCloudへ一度送り、「近くで探す」を押すと地図のリンクに入ります。保存せず、シェアリンクにも入れません。許可しない場合は、ブラウザの言語から国を推測します。",
  "f4q": "明日も同じメニュー？",
  "f4a": "いいえ。いちばん少ない気はその日の二文字で決まるので毎日変わり、料理はその気の中からランダムに選びます。何度でも引き直せます。",
  "f5q": "友だちと一緒に食べるメニューも出せますか？",
  "f5a": "誕生日を入れて「リンクを送る」を押すと、リンクには誕生日の代わりに気ごとの数だけが入ります。友だちがそのリンクから引くと二人の文字を合わせて数え、二人に合うメニューが出ます。",
  "f6q": "誕生日は必要？",
  "f6a": "いいえ。なければ今日の二文字だけで引きます。入れると生まれた日時の八文字も一緒に数え、この端末には気ごとの数だけが残ります。",
  "mt": [
   "緑で酸っぱい",
   "赤くて苦い",
   "黄色くて甘い",
   "白くてピリッとした",
   "黒くてしょっぱい"
  ],
  "m": [
   [
    "山菜ビビンバ",
    "ジェノベーゼパスタ",
    "エンチラーダ・ベルデ",
    "冷やし中華",
    "サユール・アッサム"
   ],
   [
    "キムチチゲ",
    "タコス・アル・パストール",
    "麻婆豆腐",
    "ペパロニピザ",
    "アヤム・バラド"
   ],
   [
    "かぼちゃ粥",
    "カレーライス",
    "パエリア",
    "タマレス",
    "ナシクニン"
   ],
   [
    "ソルロンタン",
    "うどん",
    "ガンバス・アル・アヒージョ",
    "クラムチャウダー",
    "バクソ"
   ],
   [
    "ジャージャー麺",
    "寿司",
    "モレ・ネグロ",
    "フェイジョアーダ",
    "ラウォン"
   ]
  ],
  "brand": "Fortune Bowl",
  "name": [
   "Fortune",
   "Bowl"
  ],
  "sub": "今日の運勢で夕食を選びます。今日いちばん少ない気を見つけて、それを補う料理を、いまいる場所のメニューから一つ選びます。",
  "teaser": "{date}は{gz}の日。今日は{el}の気がいちばん少ない日です。",
  "skip": "結果をすぐ見る",
  "drawing": "盤が回っています。",
  "done": "{dish}が出ました。",
  "loc_off": "位置情報が取れなかったので、ブラウザの言語から国を推測して選びました。",
  "personal_sum": "誕生日で引く",
  "board_label": "運勢の盤",
  "alts": "同じ気のほかの料理",
  "why": "今日は{el}の気がいちばん少ないので、{desc}料理で補います。",
  "why_me": "生まれた日時の八文字に今日の二文字を足すと{el}がいちばん少ないので、{desc}料理で補います。",
  "why_both": "二人の八文字に今日の二文字を足すと{el}がいちばん少ないので、{desc}料理で補います。",
  "fl_weak": "今日いちばん少ない気",
  "fl_score": "お遊びの夕食運（100点満点）",
  "fl_where": "地図で探す場所",
  "find_g": "Google マップ",
  "find_k": "カカオマップ",
  "save": "画像で保存",
  "send": "画像で送る",
  "share": "リンクを送る",
  "share_text": "今夜の夕食占いは{dish}だった。そっちは？",
  "saved": "画像を保存しました。",
  "aff_text": "{dish}の材料とミールキットをクーパンで見る",
  "reading_h": "今日の読み解き",
  "chart_h": "生まれた日時の八文字",
  "chart_day": "今日の二文字",
  "ch_h": [
   "時",
   "日",
   "月",
   "年"
  ],
  "ch_r": [
   "上の字",
   "下の字"
  ],
  "ch_today": "今日",
  "chart_add": "誕生日を入れると、生まれた時間・日・月・年の八文字がここに並びます。",
  "dist_h": "五つの気の数",
  "dist_weak": "いちばん少ない",
  "dist_tie": "{n}つの気が同じだけ少ないので、日付で一つ選びました。",
  "dist_sum": "{n}文字を数えました。",
  "lucky_h": "今夜のラッキー",
  "l_color": "色",
  "l_num": "数字",
  "l_dir": "方位",
  "week_h": "今週の夕食",
  "how_h": "盤が料理を選ぶまで",
  "how": [
   [
    "まず、",
    "今日の二文字を読みます。暦では毎日に二文字の名前（日干支）がつき、60日でひと巡りします。{date}は{gz}の日です。"
   ],
   [
    "次に、",
    "文字ごとの気を数えます。一文字に木・火・土・金・水のどれか一つが入っています。誕生日を入れると、生まれた時間・日・月・年の八文字も一緒に数えます。いちばん少ない気が、今日補う気です。"
   ],
   [
    "それから、",
    "いまいる国の夕食を集めます。位置情報からは国と都市だけを調べ、その国の夕食のうち補う気の料理だけを残します。ここでは{n}品です。"
   ],
   [
    "最後に、",
    "盤を回します。盤が今日で止まると、真ん中の器に料理が一つ盛られます。近くのお店は地図ですぐ探せます。"
   ]
  ],
  "menu_h": "気ごとに食べる夕食",
  "foot_draw": "夕食を引く",
  "foot_privacy": "プライバシー",
  "foot_contact": "お問い合わせ",
  "about": "Fortune Bowlは遊びのサイトです。健康や占いの助言はしません。",
  "credits_h": "写真",
  "credits_tail": "サイズを縮め、色を調整しました。",
  "ad": "広告",
  "card_score": "お遊びの夕食運",
  "noscript": "JavaScriptをオンにすると引けます。下のメニュー表はそのまま見られます。",
  "reading_hint": "メニューを選んだ根拠です。文字に入っている気を数え、いちばん少ない気の料理を選びました。",
  "chart_read": "黒い枠の列が今日、ほかは生まれた時間・日・月・年です（命式）。列ごとに上の字（天干）と下の字（地支）があり、マスの色と小さい字がその字の気です。",
  "chart_read_day": "毎日につく二文字の名前です（日干支）。上の字（天干）と下の字（地支）に気が一つずつ入っていて、マスの色と小さい字がその気です。",
  "dist_hint": "文字に入っている気を数えた結果です。「いちばん少ない」がついた気の料理が、今日のメニューになります。",
  "lucky_hint": "いちばん少ない気と組になる色・数字・方角です。遊び感覚でどうぞ。",
  "week_hint": "毎日二文字が変わるので、いちばん少ない気も変わります。その日に出そうな料理を一つずつ載せました。",
  "first_q": "はじめての方へ",
  "first": [
   "Fortune Bowlは、今日の運勢で夕食を選ぶお遊びのサイトです。",
   "毎日には二文字の名前があります。誕生日を入れると、生まれた年・月・日・時間の八文字（四柱推命の命式）も加わります。",
   "文字には木・火・土・金・水の五つの気（五行）のどれか一つが入っています。",
   "いちばん少ない気を、その気の料理で補います。火が少ない日なら、麻婆豆腐のような赤い料理が出ます。"
  ]
 },
 "es": {
  "skip_hint": "Pulsa Esc o el botón para ver el resultado ya.",
  "copy_link": "Copia este enlace:",
  "skip_main": "Ir al contenido",
  "title": "Ruleta de comida: qué cenar hoy cerca de mí | Fortune Bowl",
  "meta": "La fortuna de los cinco elementos de hoy encuentra lo que te falta y sortea una cena que se come donde estás. Gratis, en seis idiomas.",
  "lang": "Idioma",
  "nav_how": "Cómo funciona",
  "nav_menu": "Menú",
  "nav_faq": "Preguntas",
  "draw": "Sortear la cena de hoy",
  "locating": "Buscando dónde estás…",
  "friend": "Un amigo te envió su fortuna de la cena. Sortea la tuya y saldrá un plato para compartir.",
  "loc_ask": "Tu navegador te pedirá la ubicación una vez, para elegir platos del país donde estás.",
  "loc_retry": "Sortear otra vez con mi ubicación",
  "birth": "Fecha de nacimiento",
  "hour": "Hora de nacimiento",
  "hour_unknown": "No sé",
  "personal_btn": "Sortear con mi cumpleaños",
  "birth_help": "Tu cumpleaños no se guarda. En este dispositivo solo quedan cinco números: cuántos tienes de cada elemento.",
  "birth_err": "Pon una fecha entre 1900 y hoy.",
  "find": "Buscar cerca",
  "again": "Sortear otra vez",
  "copied": "Enlace copiado.",
  "v_pause": "Pausar video",
  "v_play": "Reproducir video",
  "el": [
   "Madera",
   "Fuego",
   "Tierra",
   "Metal",
   "Agua"
  ],
  "desc": [
   "verde y ácido",
   "rojo y amargo",
   "amarillo y dulce",
   "blanco y punzante",
   "oscuro y salado"
  ],
  "color": [
   "Verde",
   "Rojo",
   "Amarillo",
   "Blanco",
   "Negro"
  ],
  "dir": [
   "Este",
   "Sur",
   "Centro",
   "Oeste",
   "Norte"
  ],
  "animal": [
   "Rata",
   "Buey",
   "Tigre",
   "Conejo",
   "Dragón",
   "Serpiente",
   "Caballo",
   "Cabra",
   "Mono",
   "Gallo",
   "Perro",
   "Cerdo"
  ],
  "card_title": "Tu fortuna para cenar",
  "menu_note": "Aquí «punzante» es el sabor fuerte del ajo, la cebolla y el rábano más que el picor del chile. Por eso Metal reúne platos blancos de sabor intenso.",
  "faq_h": "Preguntas",
  "f1q": "¿Es astrología coreana (saju) de verdad?",
  "f1a": "Sí. Usa el mismo calendario que el almanaque coreano: cada día tiene un nombre de dos partes, y cada parte lleva uno de los cinco elementos. El cambio de mes se fija en la misma fecha cada año, así que si naciste ese día o el anterior puede variar un signo. Tómalo como un juego para elegir la cena.",
  "f2q": "¿Por qué comer el elemento que menos tengo?",
  "f2a": "El saju dice que hay equilibrio cuando se completa lo que falta. Fortune Bowl toma esa idea para la cena. La comida no cambia tu suerte ni tu salud.",
  "f3q": "¿Qué pasa con mi ubicación?",
  "f3a": "Solo si lo permites. Las coordenadas van una vez a BigDataCloud para saber tu país y ciudad, y entran en el enlace del mapa cuando tocas Buscar cerca. No se guardan ni van en los enlaces para compartir. Si dices que no, el país se adivina por el idioma de tu navegador.",
  "f4q": "¿Mañana me saldrá el mismo plato?",
  "f4a": "No. El elemento más bajo depende de los dos signos del día, así que cambia a diario, y el plato sale al azar dentro de ese elemento. Puedes sortear otra vez cuando quieras.",
  "f5q": "¿Sirve para cenar con amigos?",
  "f5a": "Añade tu cumpleaños y toca Enviar el enlace. El enlace lleva cuántos tienes de cada elemento, no tu cumpleaños. Cuando un amigo sortea desde ahí, se cuentan los dos juntos y sale un plato para ambos.",
  "f6q": "¿Necesito mi cumpleaños?",
  "f6a": "No. Sin él, el tablero cuenta solo los dos signos de hoy. Con él se suman tus ocho signos de nacimiento, y en este dispositivo solo quedan los cinco números.",
  "mt": [
   "Verde y ácido",
   "Rojo y amargo",
   "Amarillo y dulce",
   "Blanco y punzante",
   "Oscuro y salado"
  ],
  "m": [
   [
    "Bibimbap de hierbas de montaña",
    "Pasta al pesto",
    "Enchiladas verdes",
    "Hiyashi chuka",
    "Sayur asem"
   ],
   [
    "Guiso de kimchi",
    "Tacos al pastor",
    "Mapo tofu",
    "Pizza de pepperoni",
    "Ayam balado"
   ],
   [
    "Gachas de calabaza",
    "Arroz al curry",
    "Paella",
    "Tamales",
    "Nasi kuning"
   ],
   [
    "Sopa de hueso de buey",
    "Udon",
    "Gambas al ajillo",
    "Clam chowder",
    "Bakso"
   ],
   [
    "Jajangmyeon",
    "Sushi",
    "Mole negro",
    "Feijoada",
    "Rawon"
   ]
  ],
  "brand": "Fortune Bowl",
  "name": [
   "Fortune",
   "Bowl"
  ],
  "sub": "La fortuna de hoy elige tu cena. El tablero busca el elemento que menos tienes hoy y te sirve un plato de ese elemento que se come donde estás.",
  "teaser": "El {date} es día de {gz}, y el elemento que menos hay hoy es {el}.",
  "skip": "Ver el resultado ya",
  "drawing": "El tablero está girando.",
  "done": "Te salió {dish}.",
  "loc_off": "No hay ubicación, así que el país se adivinó por el idioma de tu navegador.",
  "personal_sum": "Usar mi cumpleaños",
  "board_label": "Tablero de la fortuna",
  "alts": "Otros platos del mismo elemento",
  "why": "Hoy lo que menos hay es {el}, así que un plato {desc} lo compensa.",
  "why_me": "Sumando tus signos de nacimiento a los de hoy, lo que menos hay es {el}, así que un plato {desc} lo compensa.",
  "why_both": "Sumando los signos de los dos a los de hoy, lo que menos hay es {el}, así que un plato {desc} lo compensa.",
  "fl_weak": "Tu elemento más bajo hoy",
  "fl_score": "Suerte en la cena (por diversión), sobre 100",
  "fl_where": "Dónde buscará el mapa",
  "find_g": "Google Maps",
  "find_k": "Kakao Map",
  "save": "Guardar como imagen",
  "send": "Enviar como imagen",
  "share": "Enviar el enlace",
  "share_text": "Mi fortuna de hoy me dio {dish} para cenar. ¿Y a ti?",
  "saved": "Imagen guardada.",
  "aff_text": "Ingredientes y kits de {dish} en Coupang",
  "reading_h": "La lectura de hoy",
  "chart_h": "Tus ocho signos de nacimiento",
  "chart_day": "Los dos signos de hoy",
  "ch_h": [
   "Hora",
   "Día",
   "Mes",
   "Año"
  ],
  "ch_r": [
   "Arriba",
   "Abajo"
  ],
  "ch_today": "Hoy",
  "chart_add": "Añade tu cumpleaños y aquí aparecerán tus ocho signos, de la hora al año.",
  "dist_h": "Los cinco elementos, contados",
  "dist_weak": "el menor",
  "dist_tie": "{n} elementos empatan como los más bajos, así que la fecha elige uno.",
  "dist_sum": "De {n} signos.",
  "lucky_h": "Tu suerte esta noche",
  "l_color": "Color",
  "l_num": "Números",
  "l_dir": "Dirección",
  "week_h": "La semana que viene",
  "how_h": "Cómo elige el tablero",
  "how": [
   [
    "Primero,",
    "lee los dos signos de hoy. En el calendario de Asia oriental cada día tiene un nombre de dos partes, un elemento y un animal, y los nombres vuelven cada 60 días. El {date} es día de {gz}."
   ],
   [
    "Después,",
    "cuenta los elementos. Cada signo lleva madera, fuego, tierra, metal o agua. Con tu cumpleaños se suman los ocho signos de tu hora, día, mes y año de nacimiento. El que sale menos veces es el que hay que completar."
   ],
   [
    "Luego,",
    "reúne las cenas del país donde estás. De tu ubicación solo toma el país y la ciudad, y se queda con los platos de ese elemento: aquí son {n}."
   ],
   [
    "Al final,",
    "el tablero gira, se para en hoy y llena el cuenco con un plato. Búscalo cerca en el mapa o envía la tarjeta a alguien."
   ]
  ],
  "menu_h": "Lo que cena cada elemento",
  "foot_draw": "Sortear cena",
  "foot_privacy": "Privacidad",
  "foot_contact": "Contacto",
  "about": "Fortune Bowl es un sitio para pasar el rato. No da consejos de salud ni de fortuna.",
  "credits_h": "Fotos",
  "credits_tail": "Redimensionadas y con el color corregido.",
  "ad": "Anuncio",
  "card_score": "Suerte en la cena (por diversión)",
  "noscript": "Activa JavaScript para sortear. El menú de abajo funciona sin él.",
  "reading_hint": "Cada signo lleva un elemento. El tablero los cuenta y elige comida del elemento que menos sale.",
  "chart_read": "La columna con marco negro es hoy. Las otras son la hora, el día, el mes y el año en que naciste (tu saju). Cada columna tiene un elemento arriba y un animal abajo, y el color muestra el elemento de cada signo.",
  "chart_read_day": "Cada día tiene un nombre de dos partes: un elemento arriba y un animal abajo. El color muestra el elemento de cada parte.",
  "dist_hint": "Cuántos signos llevan cada elemento. El marcado como el menor decide el plato de esta noche.",
  "lucky_hint": "El color, los números y la dirección que van con tu elemento más bajo. Úsalos por diversión.",
  "week_hint": "Los signos del día cambian a diario, y con ellos el elemento más bajo. Cada día muestra un plato que podría salir.",
  "first_q": "¿Primera vez aquí?",
  "first": [
   "Fortune Bowl elige tu cena de hoy según tu fortuna, solo por diversión.",
   "En el calendario de Asia oriental cada día tiene dos signos. Tu cumpleaños suma ocho más, dos por el año, el mes, el día y la hora en que naciste. Esos ocho son tu saju.",
   "Cada signo lleva uno de cinco elementos: madera, fuego, tierra, metal o agua.",
   "El tablero busca el elemento que menos tienes y elige un plato de ese elemento. Un día con poco Fuego puede traer algo rojo, como tacos al pastor."
  ]
 },
 "pt": {
  "skip_hint": "Aperte Esc ou o botão para ver o resultado agora.",
  "copy_link": "Copie este link:",
  "skip_main": "Ir para o conteúdo",
  "title": "Roleta de comida: o que comer hoje no jantar | Fortune Bowl",
  "meta": "A sorte dos cinco elementos de hoje encontra o que te falta e sorteia um jantar que se come onde você está. Grátis, em seis idiomas.",
  "lang": "Idioma",
  "nav_how": "Como funciona",
  "nav_menu": "Cardápio",
  "nav_faq": "Perguntas",
  "draw": "Sortear o jantar de hoje",
  "locating": "Procurando onde você está…",
  "friend": "Um amigo te mandou a sorte do jantar dele. Sorteie a sua e sai um prato para dividir.",
  "loc_ask": "O navegador vai pedir sua localização uma vez, para escolher pratos do país onde você está.",
  "loc_retry": "Sortear de novo com minha localização",
  "birth": "Data de nascimento",
  "hour": "Hora de nascimento",
  "hour_unknown": "Não sei",
  "personal_btn": "Sortear com meu aniversário",
  "birth_help": "Seu aniversário não é guardado. Neste aparelho ficam só cinco números: quantos você tem de cada elemento.",
  "birth_err": "Coloque uma data entre 1900 e hoje.",
  "find": "Achar por perto",
  "again": "Sortear de novo",
  "copied": "Link copiado.",
  "v_pause": "Pausar vídeo",
  "v_play": "Reproduzir vídeo",
  "el": [
   "Madeira",
   "Fogo",
   "Terra",
   "Metal",
   "Água"
  ],
  "desc": [
   "verde e azedo",
   "vermelho e amargo",
   "amarelo e doce",
   "branco e pungente",
   "escuro e salgado"
  ],
  "color": [
   "Verde",
   "Vermelho",
   "Amarelo",
   "Branco",
   "Preto"
  ],
  "dir": [
   "Leste",
   "Sul",
   "Centro",
   "Oeste",
   "Norte"
  ],
  "animal": [
   "Rato",
   "Boi",
   "Tigre",
   "Coelho",
   "Dragão",
   "Serpente",
   "Cavalo",
   "Cabra",
   "Macaco",
   "Galo",
   "Cão",
   "Porco"
  ],
  "card_title": "A sorte do seu jantar",
  "menu_note": "Aqui “pungente” é o sabor forte de alho, cebola e rabanete mais do que a ardência da pimenta. Por isso Metal reúne pratos brancos de sabor marcante.",
  "faq_h": "Perguntas",
  "f1q": "É astrologia coreana (saju) de verdade?",
  "f1a": "Sim. Usa o mesmo calendário do almanaque coreano: cada dia tem um nome de duas partes, e cada parte carrega um dos cinco elementos. A mudança de mês fica na mesma data todo ano, então quem nasceu nesse dia ou na véspera pode ter um signo diferente. Use como uma brincadeira para escolher o jantar.",
  "f2q": "Por que comer o elemento que tenho menos?",
  "f2a": "O saju diz que o equilíbrio vem de completar o que falta. O Fortune Bowl pega essa ideia para o jantar. A comida não muda sua sorte nem sua saúde.",
  "f3q": "O que acontece com minha localização?",
  "f3a": "Só se você permitir. As coordenadas vão uma vez para o BigDataCloud para saber seu país e cidade, e entram no link do mapa quando você toca em Achar por perto. Não são guardadas nem vão nos links de compartilhamento. Se você recusar, o país é adivinhado pelo idioma do navegador.",
  "f4q": "Amanhã sai o mesmo prato?",
  "f4a": "Não. O elemento mais baixo depende dos dois signos do dia, então muda todo dia, e o prato é sorteado ao acaso dentro desse elemento. Sorteie de novo quantas vezes quiser.",
  "f5q": "Dá para jantar com amigos?",
  "f5a": "Coloque seu aniversário e toque em Enviar o link. O link leva quantos você tem de cada elemento, não o aniversário. Quando um amigo sorteia por ele, vocês dois são contados juntos e sai um prato para os dois.",
  "f6q": "Preciso do meu aniversário?",
  "f6a": "Não. Sem ele, o tabuleiro conta só os dois signos de hoje. Com ele, seus oito signos de nascimento entram na conta, e neste aparelho ficam só os cinco números.",
  "mt": [
   "Verde e azedo",
   "Vermelho e amargo",
   "Amarelo e doce",
   "Branco e pungente",
   "Escuro e salgado"
  ],
  "m": [
   [
    "Bibimbap de ervas da montanha",
    "Macarrão ao pesto",
    "Enchiladas verdes",
    "Hiyashi chuka",
    "Sayur asem"
   ],
   [
    "Ensopado de kimchi",
    "Tacos al pastor",
    "Mapo tofu",
    "Pizza de pepperoni",
    "Ayam balado"
   ],
   [
    "Mingau de abóbora",
    "Arroz com curry",
    "Paella",
    "Tamales",
    "Nasi kuning"
   ],
   [
    "Sopa de osso de boi",
    "Udon",
    "Gambas al ajillo",
    "Clam chowder",
    "Bakso"
   ],
   [
    "Jajangmyeon",
    "Sushi",
    "Mole negro",
    "Feijoada",
    "Rawon"
   ]
  ],
  "brand": "Fortune Bowl",
  "name": [
   "Fortune",
   "Bowl"
  ],
  "sub": "A sorte de hoje escolhe o seu jantar. O tabuleiro acha o elemento que você tem menos hoje e serve um prato desse elemento que se come onde você está.",
  "teaser": "{date} é dia de {gz}, e o elemento que menos aparece hoje é {el}.",
  "skip": "Ver o resultado agora",
  "drawing": "O tabuleiro está girando.",
  "done": "Saiu {dish}.",
  "loc_off": "Sem localização, o país foi adivinhado pelo idioma do seu navegador.",
  "personal_sum": "Usar meu aniversário",
  "board_label": "Tabuleiro da sorte",
  "alts": "Outros pratos do mesmo elemento",
  "why": "Hoje o que menos aparece é {el}, então um prato {desc} completa.",
  "why_me": "Somando seus signos de nascimento aos de hoje, o que menos aparece é {el}, então um prato {desc} completa.",
  "why_both": "Somando os signos de vocês dois aos de hoje, o que menos aparece é {el}, então um prato {desc} completa.",
  "fl_weak": "Seu elemento mais baixo hoje",
  "fl_score": "Sorte no jantar (por diversão), de 0 a 100",
  "fl_where": "Onde o mapa vai procurar",
  "find_g": "Google Maps",
  "find_k": "Kakao Map",
  "save": "Salvar como imagem",
  "send": "Enviar como imagem",
  "share": "Enviar o link",
  "share_text": "Minha sorte de hoje deu {dish} no jantar. E a sua?",
  "saved": "Imagem salva.",
  "aff_text": "Ingredientes e kits de {dish} no Coupang",
  "reading_h": "A leitura de hoje",
  "chart_h": "Seus oito signos de nascimento",
  "chart_day": "Os dois signos de hoje",
  "ch_h": [
   "Hora",
   "Dia",
   "Mês",
   "Ano"
  ],
  "ch_r": [
   "Em cima",
   "Embaixo"
  ],
  "ch_today": "Hoje",
  "chart_add": "Coloque seu aniversário e seus oito signos aparecem aqui, da hora ao ano.",
  "dist_h": "Os cinco elementos, contados",
  "dist_weak": "o menor",
  "dist_tie": "{n} elementos empatam no menor valor, então a data escolhe um.",
  "dist_sum": "De {n} signos.",
  "lucky_h": "Sorte para hoje à noite",
  "l_color": "Cor",
  "l_num": "Números",
  "l_dir": "Direção",
  "week_h": "A semana que vem",
  "how_h": "Como o tabuleiro escolhe",
  "how": [
   [
    "Primeiro,",
    "lê os dois signos de hoje. No calendário do Leste Asiático cada dia tem um nome de duas partes, um elemento e um animal, e os nomes voltam a cada 60 dias. {date} é dia de {gz}."
   ],
   [
    "Depois,",
    "conta os elementos. Cada signo traz madeira, fogo, terra, metal ou água. Com o seu aniversário entram também os oito signos da hora, do dia, do mês e do ano em que você nasceu. O que aparece menos é o que precisa ser completado."
   ],
   [
    "Em seguida,",
    "junta os jantares do país onde você está. Da sua localização ele usa só o país e a cidade, e fica com os pratos desse elemento: aqui são {n}."
   ],
   [
    "Por fim,",
    "o tabuleiro gira, para em hoje e enche a tigela com um prato. Procure perto de você no mapa ou mande o cartão para alguém."
   ]
  ],
  "menu_h": "O que cada elemento janta",
  "foot_draw": "Sortear jantar",
  "foot_privacy": "Privacidade",
  "foot_contact": "Contato",
  "about": "O Fortune Bowl é um site para se divertir. Não dá conselhos de saúde nem de sorte.",
  "credits_h": "Fotos",
  "credits_tail": "Redimensionadas e com a cor corrigida.",
  "ad": "Anúncio",
  "card_score": "Sorte no jantar (por diversão)",
  "noscript": "Ative o JavaScript para sortear. O cardápio abaixo funciona sem ele.",
  "reading_hint": "Cada signo carrega um elemento. O tabuleiro conta todos e escolhe comida do elemento que aparece menos.",
  "chart_read": "A coluna com moldura preta é hoje. As outras são a hora, o dia, o mês e o ano em que você nasceu (o seu saju). Cada coluna tem um elemento em cima e um animal embaixo, e a cor mostra o elemento de cada signo.",
  "chart_read_day": "Cada dia tem um nome de duas partes: um elemento em cima e um animal embaixo. A cor mostra o elemento de cada parte.",
  "dist_hint": "Quantos signos carregam cada elemento. O marcado como o menor decide o prato de hoje.",
  "lucky_hint": "A cor, os números e a direção que combinam com seu elemento mais baixo. Use por diversão.",
  "week_hint": "Os signos do dia mudam todo dia, e o elemento mais baixo também. Cada dia mostra um prato que poderia sair.",
  "first_q": "Primeira vez aqui?",
  "first": [
   "O Fortune Bowl escolhe o jantar de hoje pela sua sorte, só por diversão.",
   "No calendário do Leste Asiático cada dia tem dois signos. Seu aniversário soma mais oito, dois para o ano, o mês, o dia e a hora em que você nasceu. Esses oito são o seu saju.",
   "Cada signo carrega um de cinco elementos: madeira, fogo, terra, metal ou água.",
   "O tabuleiro acha o elemento que você tem menos e escolhe um prato desse elemento. Num dia com pouco Fogo pode sair algo vermelho, como pizza de pepperoni."
  ]
 },
 "id": {
  "skip_hint": "Tekan Esc atau tombolnya untuk langsung melihat hasil.",
  "copy_link": "Salin tautan ini:",
  "skip_main": "Langsung ke isi",
  "title": "Makan apa hari ini? Undian makan malam terdekat | Fortune Bowl",
  "meta": "Hoki lima unsur hari ini mencari unsur yang kurang, lalu mengundi makan malam yang biasa dimakan di tempatmu. Gratis, enam bahasa.",
  "lang": "Bahasa",
  "nav_how": "Cara kerja",
  "nav_menu": "Menu",
  "nav_faq": "Tanya jawab",
  "draw": "Undi makan malam",
  "locating": "Mencari lokasimu…",
  "friend": "Temanmu mengirim ramalan makan malamnya. Undi punyamu, nanti keluar menu untuk berdua.",
  "loc_ask": "Browser akan meminta lokasimu sekali, untuk memilih hidangan dari negara tempatmu berada.",
  "loc_retry": "Undi lagi dengan lokasiku",
  "birth": "Tanggal lahir",
  "hour": "Jam lahir",
  "hour_unknown": "Tidak tahu",
  "personal_btn": "Undi dengan tanggal lahirku",
  "birth_help": "Tanggal lahirmu tidak disimpan. Di perangkat ini hanya tersimpan lima angka: berapa banyak tiap unsur yang kamu punya.",
  "birth_err": "Masukkan tanggal antara 1900 dan hari ini.",
  "find": "Cari di dekat sini",
  "again": "Undi lagi",
  "copied": "Tautan disalin.",
  "v_pause": "Jeda video",
  "v_play": "Putar video",
  "el": [
   "Kayu",
   "Api",
   "Tanah",
   "Logam",
   "Air"
  ],
  "desc": [
   "hijau dan asam",
   "merah dan pahit",
   "kuning dan manis",
   "putih dan tajam",
   "gelap dan asin"
  ],
  "color": [
   "Hijau",
   "Merah",
   "Kuning",
   "Putih",
   "Hitam"
  ],
  "dir": [
   "Timur",
   "Selatan",
   "Tengah",
   "Barat",
   "Utara"
  ],
  "animal": [
   "Tikus",
   "Kerbau",
   "Macan",
   "Kelinci",
   "Naga",
   "Ular",
   "Kuda",
   "Kambing",
   "Monyet",
   "Ayam",
   "Anjing",
   "Babi"
  ],
  "card_title": "Ramalan makan malammu",
  "menu_note": "Di sini rasa “tajam” berarti rasa menyengat bawang putih, bawang, dan lobak, lebih dari pedasnya cabai. Karena itu Logam berisi hidangan putih yang rasanya menyengat.",
  "faq_h": "Tanya jawab",
  "f1q": "Apakah ini saju (ramalan Korea) sungguhan?",
  "f1a": "Ya. Situs ini memakai kalender yang sama dengan almanak Korea: setiap hari punya nama dua bagian, dan tiap bagian membawa satu dari lima unsur. Pergantian bulan ditetapkan di tanggal yang sama setiap tahun, jadi jika kamu lahir di hari itu atau sehari sebelumnya, satu tanda bisa berbeda. Anggap saja cara seru memilih makan malam.",
  "f2q": "Kenapa makan unsur yang paling sedikit?",
  "f2a": "Menurut saju, keseimbangan datang dari melengkapi yang kurang. Fortune Bowl meminjam gagasan itu untuk makan malam. Makanan tidak mengubah hoki atau kesehatanmu.",
  "f3q": "Lokasiku dipakai untuk apa?",
  "f3a": "Hanya jika kamu mengizinkan. Koordinat dikirim sekali ke BigDataCloud untuk mengetahui negara dan kotamu, dan dimasukkan ke tautan peta saat kamu mengetuk Cari di dekat sini. Tidak disimpan dan tidak dimasukkan ke tautan bagikan. Jika kamu menolak, negaranya ditebak dari bahasa browsermu.",
  "f4q": "Besok hidangannya sama?",
  "f4a": "Tidak. Unsur yang paling sedikit bergantung pada dua tanda hari itu sehingga berganti setiap hari, dan hidangannya diundi acak di dalam unsur itu. Undi lagi sesukamu.",
  "f5q": "Bisa untuk makan bersama teman?",
  "f5a": "Masukkan tanggal lahirmu, lalu ketuk Kirim tautan. Tautannya berisi jumlah tiap unsurmu, tanpa tanggal lahir. Saat teman mengundi dari tautan itu, kalian berdua dihitung bersama dan keluar hidangan untuk berdua.",
  "f6q": "Perlu tanggal lahir?",
  "f6a": "Tidak. Tanpa itu, papan hanya menghitung dua tanda hari ini. Dengan itu, delapan tanda lahirmu ikut dihitung, dan di perangkat ini hanya tersimpan lima angka.",
  "mt": [
   "Hijau dan asam",
   "Merah dan pahit",
   "Kuning dan manis",
   "Putih dan tajam",
   "Gelap dan asin"
  ],
  "m": [
   [
    "Bibimbap sayur gunung",
    "Pasta pesto",
    "Enchiladas verdes",
    "Hiyashi chuka",
    "Sayur asem"
   ],
   [
    "Sup kimchi",
    "Tacos al pastor",
    "Mapo tahu",
    "Piza pepperoni",
    "Ayam balado"
   ],
   [
    "Bubur labu",
    "Nasi kari",
    "Paella",
    "Tamales",
    "Nasi kuning"
   ],
   [
    "Sup tulang sapi",
    "Udon",
    "Gambas al ajillo",
    "Clam chowder",
    "Bakso"
   ],
   [
    "Jajangmyeon",
    "Sushi",
    "Mole negro",
    "Feijoada",
    "Rawon"
   ]
  ],
  "brand": "Fortune Bowl",
  "name": [
   "Fortune",
   "Bowl"
  ],
  "sub": "Peruntungan hari ini memilih makan malammu. Papan mencari unsur yang paling sedikit hari ini, lalu menyajikan satu hidangan dari unsur itu yang biasa dimakan di dekatmu.",
  "teaser": "{date} adalah hari {gz}, dan unsur yang paling sedikit hari ini adalah {el}.",
  "skip": "Lihat hasilnya sekarang",
  "drawing": "Papan sedang berputar.",
  "done": "Kamu dapat {dish}.",
  "loc_off": "Tanpa lokasi, negaranya ditebak dari bahasa browsermu.",
  "personal_sum": "Pakai tanggal lahirku",
  "board_label": "Papan peruntungan",
  "alts": "Hidangan lain dari unsur yang sama",
  "why": "Hari ini {el} paling sedikit, jadi makanan yang {desc} melengkapinya.",
  "why_me": "Kalau tanda lahirmu ditambah tanda hari ini, {el} paling sedikit, jadi makanan yang {desc} melengkapinya.",
  "why_both": "Kalau tanda lahir kalian berdua ditambah tanda hari ini, {el} paling sedikit, jadi makanan yang {desc} melengkapinya.",
  "fl_weak": "Unsurmu yang paling sedikit hari ini",
  "fl_score": "Hoki makan malam (untuk seru-seruan), dari 100",
  "fl_where": "Tempat yang dicari peta",
  "find_g": "Google Maps",
  "find_k": "Kakao Map",
  "save": "Simpan sebagai gambar",
  "send": "Kirim sebagai gambar",
  "share": "Kirim tautan",
  "share_text": "Ramalan makan malamku hari ini: {dish}. Kamu dapat apa?",
  "saved": "Gambar tersimpan.",
  "aff_text": "Bahan dan paket {dish} di Coupang",
  "reading_h": "Bacaan hari ini",
  "chart_h": "Delapan tanda lahirmu",
  "chart_day": "Dua tanda hari ini",
  "ch_h": [
   "Jam",
   "Hari",
   "Bulan",
   "Tahun"
  ],
  "ch_r": [
   "Atas",
   "Bawah"
  ],
  "ch_today": "Hari ini",
  "chart_add": "Masukkan tanggal lahirmu, lalu delapan tandamu dari jam sampai tahun muncul di sini.",
  "dist_h": "Lima unsur, dihitung",
  "dist_weak": "paling sedikit",
  "dist_tie": "{n} unsur sama-sama paling sedikit, jadi tanggal yang memilih satu.",
  "dist_sum": "Dari {n} tanda.",
  "lucky_h": "Keberuntungan malam ini",
  "l_color": "Warna",
  "l_num": "Angka",
  "l_dir": "Arah",
  "week_h": "Minggu ini",
  "how_h": "Cara papan memilih",
  "how": [
   [
    "Pertama,",
    "papan membaca dua tanda hari ini. Dalam kalender Asia Timur setiap hari punya nama dua bagian, unsur dan hewan, dan nama itu berulang setiap 60 hari. {date} adalah hari {gz}."
   ],
   [
    "Lalu,",
    "papan menghitung unsurnya. Setiap tanda membawa kayu, api, tanah, logam, atau air. Kalau kamu memasukkan tanggal lahir, delapan tanda dari jam, hari, bulan, dan tahun lahirmu ikut dihitung. Unsur yang paling sedikit adalah yang perlu dilengkapi."
   ],
   [
    "Setelah itu,",
    "papan mengumpulkan makan malam dari negaramu. Dari lokasimu hanya negara dan kota yang dipakai, lalu yang tersisa hanya hidangan dari unsur itu: di sini ada {n}."
   ],
   [
    "Terakhir,",
    "papan berputar, berhenti di hari ini, dan mengisi mangkuk dengan satu hidangan. Cari di dekatmu lewat peta atau kirim kartunya ke teman."
   ]
  ],
  "menu_h": "Makan malam tiap unsur",
  "foot_draw": "Undi makan malam",
  "foot_privacy": "Privasi",
  "foot_contact": "Kontak",
  "about": "Fortune Bowl hanya untuk hiburan. Isinya bukan saran kesehatan atau ramalan.",
  "credits_h": "Foto",
  "credits_tail": "Diperkecil dan warnanya disesuaikan.",
  "ad": "Iklan",
  "card_score": "Hoki makan malam (seru-seruan)",
  "noscript": "Nyalakan JavaScript untuk mengundi. Menu di bawah tetap bisa dibaca.",
  "reading_hint": "Setiap tanda membawa satu unsur. Papan menghitungnya dan memilih makanan dari unsur yang paling sedikit.",
  "chart_read": "Kolom berbingkai hitam adalah hari ini. Kolom lain adalah jam, hari, bulan, dan tahun kamu lahir (saju-mu). Tiap kolom punya unsur di atas dan hewan di bawah, dan warnanya menunjukkan unsur tiap tanda.",
  "chart_read_day": "Setiap hari punya nama dua bagian: unsur di atas dan hewan di bawah. Warnanya menunjukkan unsur tiap bagian.",
  "dist_hint": "Berapa tanda yang membawa tiap unsur. Yang ditandai paling sedikit menentukan hidangan malam ini.",
  "lucky_hint": "Warna, angka, dan arah yang cocok dengan unsurmu yang paling sedikit. Pakai untuk seru-seruan.",
  "week_hint": "Tanda hari berganti setiap hari, begitu juga unsur yang paling sedikit. Tiap hari menampilkan satu hidangan yang bisa keluar.",
  "first_q": "Baru pertama kali?",
  "first": [
   "Fortune Bowl memilih makan malam hari ini dari peruntunganmu, untuk seru-seruan.",
   "Dalam kalender Asia Timur setiap hari punya dua tanda. Tanggal lahirmu menambah delapan lagi, dua untuk tahun, bulan, hari, dan jam lahirmu. Delapan tanda itu adalah saju-mu.",
   "Setiap tanda membawa satu dari lima unsur: kayu, api, tanah, logam, atau air.",
   "Papan mencari unsur yang paling sedikit dan memilih hidangan dari unsur itu. Hari yang kurang Api bisa memberi hidangan merah, seperti ayam balado."
  ]
 }
};
export const KEYS = Object.keys(S.en);

// 언어별 정적 페이지(<html data-lang>)는 그 언어로 고정. 아니면 ?lang= → 저장한 선택 → 브라우저 언어 → en
export function pickLang() {
  const fixed = document.documentElement.dataset.lang;
  if (LANGS[fixed]) return fixed;
  const q = new URLSearchParams(location.search).get('lang');
  if (LANGS[q]) return q;
  try { const s = localStorage.getItem('lang'); if (LANGS[s]) return s; } catch {}
  for (const l of navigator.languages || [navigator.language || 'en']) { const b = l.split('-')[0]; if (LANGS[b]) return b; }
  return 'en';
}

export function makeT(lang) {
  const d = S[lang] || S.en;
  return (k, v = {}) => {
    const s = d[k] ?? S.en[k] ?? k;
    return typeof s === 'string' ? s.replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '') : s;
  };
}
export const hasAll = lang => KEYS.every(k => k in S[lang]);

// 한자는 쓰지 않음(일본어는 원래 표기라 그대로). 한국어는 한글 읽기(갑을병…·자축인…), 나머지는 기운 + 띠(Earth Monkey)
export const STEM_KO = '갑을병정무기경신임계', BRANCH_KO = '자축인묘진사오미신유술해';
const STEM_JA = '甲乙丙丁戊己庚辛壬癸', BRANCH_JA = '子丑寅卯辰巳午未申酉戌亥';
const STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
export function dayName(lang, t, [s, b]) {
  if (lang === 'ko') return STEM_KO[s] + BRANCH_KO[b];
  if (lang === 'ja') return STEM_JA[s] + BRANCH_JA[b];
  const el = t('el')[STEM_EL[s]], an = t('animal')[b];
  return lang === 'en' ? `${el} ${an}` : lang === 'id' ? `${an} ${el}` : `${an} de ${el}`;
}
// 천간(j=0)·지지(j=1) 한 글자. 한글·일본어는 그 글자, 나머지는 기운 이름 · 띠 이름
export function charText(lang, t, p, j) {
  if (lang === 'ko') return j ? BRANCH_KO[p[1]] : STEM_KO[p[0]];
  if (lang === 'ja') return j ? BRANCH_JA[p[1]] : STEM_JA[p[0]];
  return j ? t('animal')[p[1]] : t('el')[STEM_EL[p[0]]];
}

// 메뉴판 한 기운: 기운 이름(한국어는 오행 페이지 링크) + 맛, 아래 다섯 줄(메뉴 | 나라)
const MENU_CC = [['KR', 'IT', 'MX', 'JP', 'ID'], ['KR', 'MX', 'CN', 'US', 'ID'], ['KR', 'JP', 'ES', 'MX', 'ID'], ['KR', 'JP', 'ES', 'US', 'ID'], ['KR', 'JP', 'MX', 'BR', 'ID']];
const SLUG = ['wood', 'fire', 'earth', 'metal', 'water'];
export function menuGroup(t, lang, k, base = '') {
  const cc = new Intl.DisplayNames([lang], { type: 'region' });
  const name = lang === 'ko' ? `<a class="word" href="${base}${SLUG[k]}.html">${t('el')[k]}</a>` : `<span class="word">${t('el')[k]}</span>`;
  const rows = t('m')[k].map((d, i) => `<li><span class="dn">${d}</span><span class="cc">${cc.of(MENU_CC[k][i])}</span></li>`).join('');
  return `<h3>${name}<span class="taste">${t('mt')[k]}</span></h3><ul class="rows">${rows}</ul>`;
}

// data-i18n="name.0" = 배열의 한 칸
export const tk = (t, key) => { const [k, i] = key.split('.'); const v = t(k); return i == null ? v : v[i]; };
export function applyStatic(t, lang) {
  document.documentElement.lang = lang;
  document.title = t('title');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = tk(t, el.dataset.i18n); });
  // 빌드가 이미 그 언어로 채운 메뉴판은 그대로 둠
  document.querySelectorAll('[data-m]').forEach(el => { if (el.dataset.mLang !== lang) { el.innerHTML = menuGroup(t, lang, +el.dataset.m, el.dataset.base || ''); el.dataset.mLang = lang; } });
}
