// 화면 글자 6개 언어(전부 채움). 새 키를 더하면 여섯 언어 모두에 넣을 것(check.mjs가 확인)
export const LANGS = { en: 'English', ko: '한국어', ja: '日本語', es: 'Español', pt: 'Português', id: 'Bahasa Indonesia' };
export const MAIL = 'startblack7@naver.com';

const S = { "en": { "skip_hint": "Press Esc or the button to see the result now.", "copy_link": "Copy this link:", "skip_main": "Skip to content", "title": "Dinner wheel by fortune: what to eat tonight near you | Fortune Bowl", "meta": "Today’s five-element fortune finds the element you’re missing, then draws a dinner dish people eat where you are. Free, in six languages.", "lang": "Language", "nav_how": "How it works", "nav_menu": "Menu board", "nav_faq": "Questions", "draw": "Draw tonight’s dinner", "locating": "Finding where you are…", "friend": "A friend sent you their dinner fortune. Draw yours and you’ll get a dish to share.", "loc_ask": "Your browser asks for your location once, to pick dishes eaten near you.", "loc_retry": "Try location again", "birth": "Birthday", "hour": "Birth time", "hour_unknown": "Don’t know", "personal_btn": "Draw with my birthday", "birth_help": "Only the five element counts stay on this device.", "birth_err": "Enter a date between 1900 and today.", "find": "Find it nearby", "again": "Draw again", "copied": "Link copied. Paste it to a friend.", "v_pause": "Pause video", "v_play": "Play video", "el": ["Wood", "Fire", "Earth", "Metal", "Water"], "desc": ["green and sour", "red and bitter", "yellow and sweet", "white and pungent", "dark and salty"], "color": ["Green", "Red", "Yellow", "White", "Black"], "dir": ["East", "South", "Center", "West", "North"], "animal": ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"], "card_title": "Tonight’s dinner fortune", "menu_note": "The five-element “pungent” taste is closer to garlic, onion and radish than to chili heat, so Metal collects white, sharp-tasting dishes.", "faq_h": "Questions", "f1q": "Is this real saju?", "f1a": "It uses the same day count as the Korean almanac: every day has a two-character name in a 60-day cycle, and each character carries one of the five elements. Month changes are set to a fixed date each year, so if you were born on one of those days a character may be off. It’s for fun, not a reading.", "f2q": "Why eat the missing element?", "f2a": "Five-element thinking makes up for whatever is lacking, and Fortune Bowl borrows that idea for dinner. It doesn’t mean food will change your luck or your health.", "f3q": "What happens to my location?", "f3a": "Your browser shares it only if you allow it. The coordinates go once to BigDataCloud to find your country and city, and into the map link when you tap it. They aren’t stored or put in share links. If you say no, the dishes come from the region that matches your language.", "f4q": "Will I get the same dish tomorrow?", "f4a": "No. The element follows the day’s two characters, so it changes daily, and the dish is drawn at random from that element. Draw again as often as you like.", "f5q": "Can friends eat together?", "f5a": "If you added your birthday, Share makes a link that carries your five element counts but not the birthday itself. When a friend draws from it, your charts are added together, so you get a dish that suits you both.", "f6q": "Do I need my birthday?", "f6a": "No. Without it the fortune comes from today alone. With it, your eight characters join in, and only the five counts are kept on this device.", "mt": ["Green and sour", "Red and bitter", "Yellow and sweet", "White and pungent", "Dark and salty"], "m": [
   [
    "Mountain-greens bibimbap",
    "Pesto pasta",
    "Enchiladas verdes",
    "Hiyashi chuka",
    "Sayur asem"],
   [
    "Kimchi stew",
    "Tacos al pastor",
    "Mapo tofu",
    "Pepperoni pizza",
    "Ayam balado"],
   [
    "Pumpkin porridge",
    "Curry rice",
    "Paella",
    "Tamales",
    "Nasi kuning"],
   [
    "Ox bone soup",
    "Udon",
    "Gambas al ajillo",
    "Clam chowder",
    "Bakso"],
   [
    "Jajangmyeon",
    "Sushi",
    "Mole negro",
    "Feijoada",
    "Rawon"]], "brand": "Fortune Bowl", "name": ["Fortune", "Bowl"], "sub": "Today’s fortune picks your dinner. The board finds the element you’re short on today and serves a dish people eat near you.", "teaser": "{date} falls on the {gz} day, short on {el}.", "skip": "Show the result now", "drawing": "The board is turning.", "done": "You got {dish}.", "loc_off": "Without your location, the dishes come from the region of your language.", "personal_sum": "Use my birthday", "board_label": "Fortune board", "alts": "Other dishes of the same element", "why": "The {gz} day is short on {el}, so {desc} food tops it up.", "why_me": "Your chart plus the {gz} day is lowest in {el}, so {desc} food tops it up.", "why_both": "Your two charts plus the {gz} day are lowest in {el}, so {desc} food tops it up.", "fl_weak": "The element you’re short on today", "fl_score": "Dinner luck, out of 100", "fl_where": "Where the map will look", "find_g": "Google Maps", "find_k": "Kakao Map", "save": "Save the card", "send": "Send the card", "share": "Send the link", "share_text": "Tonight’s dinner fortune gave me {dish}. What did you get?", "saved": "Card saved.", "aff_text": "Ingredients and meal kits for {dish} on Coupang", "reading_h": "Today’s reading", "chart_h": "Your eight characters", "chart_day": "Today’s two characters", "ch_h": ["Hour", "Day", "Month", "Year"], "ch_r": ["Stem", "Branch"], "ch_today": "Today", "chart_add": "Add your birthday and your four pillars, hour to year, fill in here.", "dist_h": "The five elements, counted", "dist_weak": "lowest", "dist_tie": "{n} elements tie for lowest, so the date picks one.", "dist_sum": "Out of {n} characters.", "lucky_h": "Lucky for tonight", "l_color": "Color", "l_num": "Numbers", "l_dir": "Direction", "week_h": "The week ahead", "how_h": "How the board picks", "how": [
   [
    "To begin,",
    "it reads today’s two characters. In the East Asian almanac every day has a two-character name, and the names come round every 60 days. {date} is the {gz} day."],
   [
    "Next,",
    "it counts the elements. Each character carries one of wood, fire, earth, metal or water, and with your birthday your eight characters join the count. The element with the lowest count is the one you’re short on."],
   [
    "Then",
    "it gathers the dinners eaten where you are. Your location gives only the country and city, and the board keeps the dishes of the missing element: {n} of them here."],
   [
    "Last,",
    "the board turns, stops on today and fills the bowl with one dish. Find it nearby on the map, or send the card to a friend."]], "menu_h": "What each element eats", "foot_draw": "Draw dinner", "foot_privacy": "Privacy", "foot_contact": "Contact", "about": "Fortune Bowl is a site for fun. It doesn’t give health or fortune advice.", "credits_h": "Photos", "credits_tail": "Resized and color-graded.", "ad": "Ad", "card_score": "Dinner luck", "noscript": "Turn on JavaScript to draw. The menu board below works without it."
 }, "ko": { "skip_hint": "Esc나 버튼을 누르면 바로 결과로 넘어가요.", "copy_link": "이 링크를 복사해 보내세요:", "skip_main": "본문으로 건너뛰기", "title": "오늘 저녁 뭐 먹지? 운세 룰렛으로 뽑는 저녁 메뉴 | 밥사주", "meta": "오늘의 오행 운세에서 모자란 기운을 찾아, 지금 있는 곳에서 먹는 저녁 메뉴를 룰렛으로 뽑아 드려요. 무료이고 6개 언어로 볼 수 있어요.", "lang": "언어", "nav_how": "어떻게 뽑나", "nav_menu": "메뉴판", "nav_faq": "묻고 답하기", "draw": "오늘 저녁 뽑기", "locating": "어디 계신지 찾는 중…", "friend": "친구가 저녁 운세를 보냈어요. 나도 뽑으면 둘이 같이 먹을 메뉴가 나와요.", "loc_ask": "근처에서 먹는 메뉴를 고르려고 위치를 한 번 물어봐요.", "loc_retry": "위치 다시 받기", "birth": "생년월일", "hour": "태어난 시간", "hour_unknown": "모름", "personal_btn": "내 생일로 뽑기", "birth_help": "넣어도 이 기기에는 오행 개수 다섯 자리만 남아요.", "birth_err": "1900년부터 오늘 사이의 날짜를 넣어 주세요.", "find": "근처에서 찾기", "again": "다시 뽑기", "copied": "링크를 복사했어요. 친구에게 붙여 넣어 보내세요.", "v_pause": "영상 멈춤", "v_play": "영상 재생", "el": ["나무", "불", "흙", "쇠", "물"], "desc": ["푸르고 신", "붉고 쓴", "노랗고 단", "하얗고 알싸한", "검고 짠"], "color": ["초록", "빨강", "노랑", "하양", "검정"], "dir": ["동쪽", "남쪽", "가운데", "서쪽", "북쪽"], "animal": ["쥐", "소", "범", "토끼", "용", "뱀", "말", "양", "원숭이", "닭", "개", "돼지"], "card_title": "오늘의 저녁 운세", "menu_note": "오행의 매운맛은 고추의 매움보다 마늘·파·무처럼 톡 쏘는 맛에 가까워서, 쇠 기운에는 하얗고 알싸한 음식을 모았어요.", "faq_h": "묻고 답하기", "f1q": "진짜 사주로 계산하나요?", "f1a": "만세력과 같은 방식으로 날마다 60갑자 두 글자를 붙이고, 글자마다 오행을 하나씩 세요. 다만 달이 바뀌는 절기 날짜를 해마다 같은 날로 잡아서, 절기 당일이나 그 전날에 태어났다면 한 글자가 다를 수 있어요. 운세 풀이가 아니라 메뉴를 고르는 재미로 봐 주세요.", "f2q": "왜 모자란 기운을 먹나요?", "f2a": "오행에서는 모자란 걸 채워 균형을 맞춘다고 봐요. 밥사주는 그 생각을 저녁 메뉴에 빌려 왔어요. 음식이 운이나 건강을 바꾼다는 뜻은 아니에요.", "f3q": "내 위치는 어떻게 쓰이나요?", "f3a": "허용했을 때만 브라우저가 알려 줘요. 나라와 도시를 알려고 좌표를 BigDataCloud에 한 번 보내고, 근처에서 찾기를 누르면 지도 링크에 들어가요. 저장하지 않고 공유 링크에도 넣지 않아요. 허용하지 않으면 쓰는 언어에 맞는 지역의 메뉴로 뽑아요.", "f4q": "내일 와도 같은 메뉴인가요?", "f4a": "아니요. 기운은 그날의 두 글자를 따라 날마다 바뀌고, 메뉴는 그 기운 안에서 무작위로 뽑아요. 몇 번이고 다시 뽑아도 돼요.", "f5q": "친구랑 같이 먹을 메뉴도 되나요?", "f5a": "생일을 넣었다면 공유하기 링크에 생일 대신 오행 개수 다섯 자리만 들어가요. 친구가 그 링크에서 뽑으면 두 사람의 사주를 합쳐 둘에게 맞는 메뉴가 나와요.", "f6q": "생일을 꼭 넣어야 하나요?", "f6a": "아니요. 생일이 없으면 오늘의 두 글자로만 뽑아요. 넣으면 내 여덟 글자도 더해지고, 이 기기에는 오행 개수 다섯 자리만 남아요.", "mt": ["푸르고 신 음식", "붉고 쓴 음식", "노랗고 단 음식", "하얗고 알싸한 음식", "검고 짠 음식"], "m": [
   [
    "산채비빔밥",
    "페스토 파스타",
    "엔칠라다 베르데",
    "히야시추카",
    "사유르 아삼"],
   [
    "김치찌개",
    "타코 알 파스토르",
    "마파두부",
    "페퍼로니 피자",
    "아얌 발라도"],
   [
    "호박죽",
    "카레라이스",
    "파에야",
    "타말레",
    "나시 쿠닝"],
   [
    "설렁탕",
    "우동",
    "감바스 알 아히요",
    "클램 차우더",
    "바소"],
   [
    "짜장면",
    "초밥",
    "몰레 네그로",
    "페이조아다",
    "라원"]], "brand": "밥사주", "name": ["밥", "사주"], "sub": "오늘 운세로 저녁 메뉴를 골라 드려요. 판이 오늘 모자란 기운을 찾고, 지금 있는 곳에서 먹는 음식 중 하나를 담아요.", "teaser": "{date}은 {gz}일, {el} 기운이 모자란 날이에요.", "skip": "결과 바로 보기", "drawing": "판이 돌고 있어요.", "done": "{dish}, 오늘 저녁 메뉴로 나왔어요.", "loc_off": "위치를 몰라서 쓰는 언어의 지역 메뉴로 뽑았어요.", "personal_sum": "생일로 뽑기", "board_label": "사주판", "alts": "같은 기운의 다른 메뉴", "why": "{gz}일에는 {el} 기운이 모자라서 {desc} 음식으로 채워요.", "why_me": "내 사주에 오늘 {gz}일을 더하면 {el} 기운이 가장 적어서 {desc} 음식으로 채워요.", "why_both": "둘의 사주에 오늘 {gz}일을 더하면 {el} 기운이 가장 적어서 {desc} 음식으로 채워요.", "fl_weak": "오늘 모자란 기운", "fl_score": "저녁 운 (100점 만점)", "fl_where": "지도에서 찾을 곳", "find_g": "구글 지도", "find_k": "카카오맵", "save": "카드 저장", "send": "카드 보내기", "share": "링크 보내기", "share_text": "오늘 저녁 운세는 {dish} 나왔어. 너는 뭐 나와?", "saved": "카드를 저장했어요.", "aff_text": "{dish} 재료와 밀키트 쿠팡에서 보기", "reading_h": "오늘의 풀이", "chart_h": "내 사주 여덟 글자", "chart_day": "오늘의 두 글자", "ch_h": ["시", "일", "월", "년"], "ch_r": ["천간", "지지"], "ch_today": "오늘", "chart_add": "생일을 넣으면 시, 일, 월, 년 네 기둥이 여기 채워져요.", "dist_h": "오행 개수", "dist_weak": "가장 적음", "dist_tie": "{n}개 기운이 똑같이 적어서 날짜로 하나를 골랐어요.", "dist_sum": "글자 {n}개를 셌어요.", "lucky_h": "오늘 저녁 행운", "l_color": "색", "l_num": "숫자", "l_dir": "방향", "week_h": "이번 주 저녁", "how_h": "판이 메뉴를 고르는 법", "how": [
   [
    "먼저",
    "오늘의 두 글자를 읽어요. 만세력에서는 날마다 일진이라는 두 글자 이름이 붙고, 이 이름은 60일마다 한 바퀴 돌아요. {date}은 {gz}일이에요."],
   [
    "그다음",
    "글자마다 든 기운을 세요. 글자 하나에 나무, 불, 흙, 쇠, 물 가운데 한 기운이 들어 있고, 생일을 넣으면 내 여덟 글자도 같이 세요. 가장 적게 나온 기운이 오늘 모자란 기운이에요."],
   [
    "그리고",
    "지금 있는 곳의 저녁 메뉴를 모아요. 위치로는 나라와 도시만 알아내고, 그 나라 저녁 메뉴 가운데 모자란 기운의 메뉴만 남겨요. 여기서는 {n}가지예요."],
   [
    "마지막으로",
    "판을 돌려요. 판이 오늘에 멎으면 가운데 그릇에 메뉴 하나가 담겨요. 근처 식당은 지도에서 바로 찾을 수 있어요."]], "menu_h": "기운마다 먹는 저녁", "foot_draw": "저녁 뽑기", "foot_privacy": "개인정보처리방침", "foot_contact": "문의", "about": "밥사주는 재미로 보는 사이트예요. 건강이나 운세를 조언하지 않아요.", "credits_h": "사진", "credits_tail": "크기를 줄이고 색을 보정했어요.", "ad": "광고", "card_score": "저녁 운", "noscript": "자바스크립트를 켜면 뽑을 수 있어요. 아래 메뉴판은 그냥 볼 수 있어요."
 }, "ja": { "skip_hint": "Escかボタンを押すと、すぐ結果に移ります。", "copy_link": "このリンクをコピーして送ってください：", "skip_main": "本文へ移動", "title": "今日の晩御飯ルーレット｜運勢で引くラッキーフード | Fortune Bowl", "meta": "今日の五行の運勢で足りない気を見つけ、いまいる場所で食べられる夕食を一つ引きます。無料・6言語対応。", "lang": "言語", "nav_how": "仕組み", "nav_menu": "メニュー表", "nav_faq": "よくある質問", "draw": "今夜の夕食を引く", "locating": "現在地を確認中…", "friend": "友だちから夕食占いが届きました。自分も引くと、二人で食べられるメニューが一つ出ます。", "loc_ask": "近くで食べられている料理を選ぶため、位置情報を一度だけ確認します。", "loc_retry": "位置情報をもう一度", "birth": "生年月日", "hour": "生まれた時間", "hour_unknown": "不明", "personal_btn": "誕生日で引く", "birth_help": "この端末には五行の数5桁だけが残ります。", "birth_err": "1900年から今日までの日付を入れてください。", "find": "近くで探す", "again": "もう一度引く", "copied": "リンクをコピーしました。", "v_pause": "動画を止める", "v_play": "動画を再生", "el": ["木", "火", "土", "金", "水"], "desc": ["緑で酸っぱい", "赤くて苦い", "黄色くて甘い", "白くてピリッとした", "黒くてしょっぱい"], "color": ["緑", "赤", "黄", "白", "黒"], "dir": ["東", "南", "中央", "西", "北"], "animal": ["ねずみ", "うし", "とら", "うさぎ", "たつ", "へび", "うま", "ひつじ", "さる", "とり", "いぬ", "いのしし"], "card_title": "今夜の夕食占い", "menu_note": "五行の「辛」は唐辛子の辛さより、にんにく・ねぎ・大根のようなツンとする味に近いので、金には白くてピリッとした料理を集めました。", "faq_h": "よくある質問", "f1q": "本物の四柱推命ですか？", "f1a": "韓国の万歳暦と同じ数え方で、毎日に六十干支の二文字をつけ、文字ごとに五行を一つ数えます。ただし月が変わる節気の日付を毎年同じ日にしているので、節気の当日や前日生まれの方は一文字ずれることがあります。鑑定ではなく、メニュー選びの遊びとしてどうぞ。", "f2q": "なぜ足りない気を食べるの？", "f2a": "五行では足りないものを補ってバランスを取ると考えます。Fortune Bowlはその考えを夕食に借りただけで、料理で運や健康が変わるという意味ではありません。", "f3q": "位置情報はどう使われますか？", "f3a": "許可したときだけブラウザが教えてくれます。国と都市を知るために座標をBigDataCloudへ一度送り、「近くで探す」を押すと地図のリンクに入ります。保存せず、シェアリンクにも入れません。許可しない場合は、表示言語に合わせた地域の料理から引きます。", "f4q": "明日も同じメニュー？", "f4a": "いいえ。気はその日の二文字に合わせて毎日変わり、料理はその気の中からランダムに引きます。何度でも引き直せます。", "f5q": "友だちと一緒に食べるメニューも出せますか？", "f5a": "誕生日を入れていれば、シェアのリンクには誕生日の代わりに五行の数5桁だけが入ります。友だちがそのリンクから引くと二人の命式を合わせ、二人に合うメニューが出ます。", "f6q": "誕生日は必要？", "f6a": "いいえ。なければ今日の二文字だけで引きます。入れると自分の八字も加わり、この端末には五行の数5桁だけが残ります。", "mt": ["緑で酸っぱい", "赤くて苦い", "黄色くて甘い", "白くてピリッとした", "黒くてしょっぱい"], "m": [
   [
    "山菜ビビンバ",
    "ジェノベーゼパスタ",
    "エンチラーダ・ベルデ",
    "冷やし中華",
    "サユール・アッサム"],
   [
    "キムチチゲ",
    "タコス・アル・パストール",
    "麻婆豆腐",
    "ペパロニピザ",
    "アヤム・バラド"],
   [
    "かぼちゃ粥",
    "カレーライス",
    "パエリア",
    "タマレス",
    "ナシクニン"],
   [
    "ソルロンタン",
    "うどん",
    "ガンバス・アル・アヒージョ",
    "クラムチャウダー",
    "バクソ"],
   [
    "ジャージャー麺",
    "寿司",
    "モレ・ネグロ",
    "フェイジョアーダ",
    "ラウォン"]], "brand": "Fortune Bowl", "name": ["Fortune", "Bowl"], "sub": "今日の運勢で夕食を選びます。盤が今日足りない気を見つけ、いまいる場所で食べられている料理を一つよそいます。", "teaser": "{date}は{gz}日。{el}の気が足りない日です。", "skip": "結果をすぐ見る", "drawing": "盤が回っています。", "done": "{dish}が出ました。", "loc_off": "位置情報がないので、表示言語の地域の料理から引きました。", "personal_sum": "誕生日で引く", "board_label": "運勢の盤", "alts": "同じ気のほかの料理", "why": "{gz}日は{el}の気が足りないので、{desc}料理で補います。", "why_me": "自分の命式に今日の{gz}日を足すと{el}が一番少ないので、{desc}料理で補います。", "why_both": "二人の命式に今日の{gz}日を足すと{el}が一番少ないので、{desc}料理で補います。", "fl_weak": "今日足りない気", "fl_score": "夕食運（100点満点）", "fl_where": "地図で探す場所", "find_g": "Google マップ", "find_k": "カカオマップ", "save": "カードを保存", "send": "カードを送る", "share": "リンクを送る", "share_text": "今夜の夕食占いは{dish}だった。そっちは？", "saved": "カードを保存しました。", "aff_text": "{dish}の材料とミールキットをクーパンで見る", "reading_h": "今日の読み解き", "chart_h": "自分の八字", "chart_day": "今日の二文字", "ch_h": ["時", "日", "月", "年"], "ch_r": ["天干", "地支"], "ch_today": "今日", "chart_add": "誕生日を入れると、時・日・月・年の四本の柱がここに並びます。", "dist_h": "五行の数", "dist_weak": "一番少ない", "dist_tie": "{n}つの気が同じだけ少ないので、日付で一つ選びました。", "dist_sum": "{n}文字を数えました。", "lucky_h": "今夜のラッキー", "l_color": "色", "l_num": "数字", "l_dir": "方位", "week_h": "今週の夕食", "how_h": "盤が料理を選ぶまで", "how": [
   [
    "まず、",
    "今日の二文字を読みます。暦では毎日に日干支という二文字の名前がつき、60日でひと巡りします。{date}は{gz}日です。"],
   [
    "次に、",
    "文字ごとの気を数えます。一文字に木・火・土・金・水のどれか一つが入っていて、誕生日を入れると自分の八字も一緒に数えます。一番少ない気が、今日足りない気です。"],
   [
    "それから、",
    "いまいる場所の夕食を集めます。位置情報からは国と都市だけを調べ、その国の夕食のうち足りない気の料理だけを残します。ここでは{n}品です。"],
   [
    "最後に、",
    "盤を回します。盤が今日で止まると、真ん中の器に料理が一つ盛られます。近くのお店は地図ですぐ探せます。"]], "menu_h": "気ごとに食べる夕食", "foot_draw": "夕食を引く", "foot_privacy": "プライバシー", "foot_contact": "お問い合わせ", "about": "Fortune Bowlは遊びのサイトです。健康や占いの助言はしません。", "credits_h": "写真", "credits_tail": "サイズを縮め、色を調整しました。", "ad": "広告", "card_score": "夕食運", "noscript": "JavaScriptをオンにすると引けます。下のメニュー表はそのまま見られます。"
 }, "es": { "skip_hint": "Pulsa Esc o el botón para ver el resultado ya.", "copy_link": "Copia este enlace:", "skip_main": "Ir al contenido", "title": "Ruleta de comida: qué cenar hoy cerca de mí | Fortune Bowl", "meta": "La fortuna de los cinco elementos de hoy encuentra lo que te falta y sortea una cena que se come donde estás. Gratis, en seis idiomas.", "lang": "Idioma", "nav_how": "Cómo funciona", "nav_menu": "Menú", "nav_faq": "Preguntas", "draw": "Sortear la cena de hoy", "locating": "Buscando dónde estás…", "friend": "Un amigo te envió su fortuna de la cena. Sortea la tuya y saldrá un plato para compartir.", "loc_ask": "Tu navegador te pedirá la ubicación una vez, para elegir platos de donde estás.", "loc_retry": "Probar la ubicación otra vez", "birth": "Fecha de nacimiento", "hour": "Hora de nacimiento", "hour_unknown": "No sé", "personal_btn": "Sortear con mi cumpleaños", "birth_help": "En este dispositivo solo se guardan los cinco números.", "birth_err": "Pon una fecha entre 1900 y hoy.", "find": "Buscar cerca", "again": "Sortear otra vez", "copied": "Enlace copiado.", "v_pause": "Pausar video", "v_play": "Reproducir video", "el": ["Madera", "Fuego", "Tierra", "Metal", "Agua"], "desc": ["verde y ácido", "rojo y amargo", "amarillo y dulce", "blanco y punzante", "oscuro y salado"], "color": ["Verde", "Rojo", "Amarillo", "Blanco", "Negro"], "dir": ["Este", "Sur", "Centro", "Oeste", "Norte"], "animal": ["Rata", "Buey", "Tigre", "Conejo", "Dragón", "Serpiente", "Caballo", "Cabra", "Mono", "Gallo", "Perro", "Cerdo"], "card_title": "Tu fortuna para cenar", "menu_note": "El sabor «punzante» de los cinco elementos se parece más al ajo, la cebolla y el rábano que al picor del chile, así que Metal reúne platos blancos de sabor intenso.", "faq_h": "Preguntas", "f1q": "¿Es saju de verdad?", "f1a": "Usa la misma cuenta de días que el almanaque coreano: cada día tiene un nombre de dos caracteres en un ciclo de 60, y cada carácter lleva uno de los cinco elementos. Los cambios de mes se fijan en la misma fecha cada año, así que si naciste en uno de esos días puede variar un carácter. Es un juego, no una lectura.", "f2q": "¿Por qué comer el elemento que falta?", "f2a": "La idea de los cinco elementos es compensar lo que falta. Fortune Bowl toma esa idea para la cena. No significa que la comida cambie tu suerte ni tu salud.", "f3q": "¿Qué pasa con mi ubicación?", "f3a": "Tu navegador solo la comparte si lo permites. Las coordenadas se envían una vez a BigDataCloud para saber tu país y ciudad, y van en el enlace del mapa cuando lo tocas. No se guardan ni van en los enlaces para compartir. Si dices que no, los platos salen de la región de tu idioma.", "f4q": "¿Mañana me saldrá el mismo plato?", "f4a": "No. El elemento sigue los dos caracteres del día, así que cambia a diario, y el plato se sortea al azar dentro de ese elemento. Puedes sortear otra vez cuando quieras.", "f5q": "¿Sirve para cenar con amigos?", "f5a": "Si añadiste tu cumpleaños, el enlace para compartir lleva tus cinco números de elementos, pero no tu cumpleaños. Cuando un amigo sortea desde ese enlace, se suman las dos cartas y sale un plato para los dos.", "f6q": "¿Necesito mi cumpleaños?", "f6a": "No. Sin él, la fortuna sale solo del día de hoy. Con él se suman tus ocho caracteres, y en este dispositivo solo se guardan los cinco números.", "mt": ["Verde y ácido", "Rojo y amargo", "Amarillo y dulce", "Blanco y punzante", "Oscuro y salado"], "m": [
   [
    "Bibimbap de hierbas de montaña",
    "Pasta al pesto",
    "Enchiladas verdes",
    "Hiyashi chuka",
    "Sayur asem"],
   [
    "Guiso de kimchi",
    "Tacos al pastor",
    "Mapo tofu",
    "Pizza de pepperoni",
    "Ayam balado"],
   [
    "Gachas de calabaza",
    "Arroz al curry",
    "Paella",
    "Tamales",
    "Nasi kuning"],
   [
    "Sopa de hueso de buey",
    "Udon",
    "Gambas al ajillo",
    "Clam chowder",
    "Bakso"],
   [
    "Jajangmyeon",
    "Sushi",
    "Mole negro",
    "Feijoada",
    "Rawon"]], "brand": "Fortune Bowl", "name": ["Fortune", "Bowl"], "sub": "La fortuna de hoy elige tu cena. El tablero busca el elemento que te falta hoy y te sirve un plato que se come cerca de ti.", "teaser": "El {date} es día de {gz} y falta {el}.", "skip": "Ver el resultado ya", "drawing": "El tablero está girando.", "done": "Te salió {dish}.", "loc_off": "Sin tu ubicación, los platos salen de la región de tu idioma.", "personal_sum": "Usar mi cumpleaños", "board_label": "Tablero de la fortuna", "alts": "Otros platos del mismo elemento", "why": "El día de {gz} anda corto de {el}, así que un plato {desc} lo compensa.", "why_me": "Sumando tu carta al día de {gz}, lo que menos hay es {el}, así que un plato {desc} lo compensa.", "why_both": "Sumando las dos cartas al día de {gz}, lo que menos hay es {el}, así que un plato {desc} lo compensa.", "fl_weak": "El elemento que te falta hoy", "fl_score": "Suerte en la cena, sobre 100", "fl_where": "Dónde buscará el mapa", "find_g": "Google Maps", "find_k": "Kakao Map", "save": "Guardar la tarjeta", "send": "Enviar la tarjeta", "share": "Enviar el enlace", "share_text": "Mi fortuna de hoy me dio {dish} para cenar. ¿Y a ti?", "saved": "Tarjeta guardada.", "aff_text": "Ingredientes y kits de {dish} en Coupang", "reading_h": "La lectura de hoy", "chart_h": "Tus ocho caracteres", "chart_day": "Los dos caracteres de hoy", "ch_h": ["Hora", "Día", "Mes", "Año"], "ch_r": ["Tallo", "Rama"], "ch_today": "Hoy", "chart_add": "Añade tu cumpleaños y aquí aparecerán tus cuatro pilares, de la hora al año.", "dist_h": "Los cinco elementos, contados", "dist_weak": "el menor", "dist_tie": "{n} elementos empatan como los más bajos, así que la fecha elige uno.", "dist_sum": "De {n} caracteres.", "lucky_h": "Tu suerte esta noche", "l_color": "Color", "l_num": "Números", "l_dir": "Dirección", "week_h": "La semana que viene", "how_h": "Cómo elige el tablero", "how": [
   [
    "Primero,",
    "lee los dos caracteres de hoy. En el almanaque de Asia oriental cada día tiene un nombre de dos caracteres, y los nombres vuelven cada 60 días. El {date} es día de {gz}."],
   [
    "Después,",
    "cuenta los elementos. Cada carácter lleva madera, fuego, tierra, metal o agua, y con tu cumpleaños se suman tus ocho caracteres. El que sale menos veces es el que te falta."],
   [
    "Luego,",
    "reúne las cenas de donde estás. De tu ubicación solo toma el país y la ciudad, y se queda con los platos del elemento que falta: aquí son {n}."],
   [
    "Al final,",
    "el tablero gira, se para en hoy y llena el cuenco con un plato. Búscalo cerca en el mapa o envía la tarjeta a alguien."]], "menu_h": "Lo que cena cada elemento", "foot_draw": "Sortear cena", "foot_privacy": "Privacidad", "foot_contact": "Contacto", "about": "Fortune Bowl es un sitio para pasar el rato. No da consejos de salud ni de fortuna.", "credits_h": "Fotos", "credits_tail": "Redimensionadas y con el color corregido.", "ad": "Anuncio", "card_score": "Suerte en la cena", "noscript": "Activa JavaScript para sortear. El menú de abajo funciona sin él."
 }, "pt": { "skip_hint": "Aperte Esc ou o botão para ver o resultado agora.", "copy_link": "Copie este link:", "skip_main": "Ir para o conteúdo", "title": "Roleta de comida: o que comer hoje no jantar | Fortune Bowl", "meta": "A sorte dos cinco elementos de hoje encontra o que te falta e sorteia um jantar que se come onde você está. Grátis, em seis idiomas.", "lang": "Idioma", "nav_how": "Como funciona", "nav_menu": "Cardápio", "nav_faq": "Perguntas", "draw": "Sortear o jantar de hoje", "locating": "Procurando onde você está…", "friend": "Um amigo te mandou a sorte do jantar dele. Sorteie a sua e sai um prato para dividir.", "loc_ask": "O navegador vai pedir sua localização uma vez, para escolher pratos de onde você está.", "loc_retry": "Tentar a localização de novo", "birth": "Data de nascimento", "hour": "Hora de nascimento", "hour_unknown": "Não sei", "personal_btn": "Sortear com meu aniversário", "birth_help": "Neste aparelho ficam guardados só os cinco números.", "birth_err": "Coloque uma data entre 1900 e hoje.", "find": "Achar por perto", "again": "Sortear de novo", "copied": "Link copiado.", "v_pause": "Pausar vídeo", "v_play": "Reproduzir vídeo", "el": ["Madeira", "Fogo", "Terra", "Metal", "Água"], "desc": ["verde e azedo", "vermelho e amargo", "amarelo e doce", "branco e pungente", "escuro e salgado"], "color": ["Verde", "Vermelho", "Amarelo", "Branco", "Preto"], "dir": ["Leste", "Sul", "Centro", "Oeste", "Norte"], "animal": ["Rato", "Boi", "Tigre", "Coelho", "Dragão", "Serpente", "Cavalo", "Cabra", "Macaco", "Galo", "Cão", "Porco"], "card_title": "A sorte do seu jantar", "menu_note": "O sabor “pungente” dos cinco elementos está mais para alho, cebola e rabanete do que para a ardência da pimenta, por isso Metal reúne pratos brancos de sabor marcante.", "faq_h": "Perguntas", "f1q": "É saju de verdade?", "f1a": "Usa a mesma contagem de dias do almanaque coreano: cada dia tem um nome de dois caracteres num ciclo de 60, e cada caractere carrega um dos cinco elementos. As mudanças de mês ficam na mesma data todo ano, então quem nasceu num desses dias pode ter um caractere diferente. É diversão, não uma leitura.", "f2q": "Por que comer o elemento que falta?", "f2a": "A ideia dos cinco elementos é compensar o que falta. O Fortune Bowl pega essa ideia para o jantar. Isso não quer dizer que a comida mude sua sorte ou sua saúde.", "f3q": "O que acontece com minha localização?", "f3a": "Seu navegador só a compartilha se você permitir. As coordenadas vão uma vez para o BigDataCloud para saber seu país e cidade, e entram no link do mapa quando você toca nele. Não são guardadas nem vão nos links de compartilhamento. Se você recusar, os pratos vêm da região do seu idioma.", "f4q": "Amanhã sai o mesmo prato?", "f4a": "Não. O elemento segue os dois caracteres do dia, então muda todo dia, e o prato é sorteado ao acaso dentro desse elemento. Sorteie de novo quantas vezes quiser.", "f5q": "Dá para jantar com amigos?", "f5a": "Se você colocou seu aniversário, o link de compartilhar leva só os cinco números dos elementos; o aniversário fica de fora. Quando um amigo sorteia por esse link, os dois mapas se somam e sai um prato para os dois.", "f6q": "Preciso do meu aniversário?", "f6a": "Não. Sem ele, a sorte vem só do dia de hoje. Com ele, seus oito caracteres entram na conta, e neste aparelho ficam guardados só os cinco números.", "mt": ["Verde e azedo", "Vermelho e amargo", "Amarelo e doce", "Branco e pungente", "Escuro e salgado"], "m": [
   [
    "Bibimbap de ervas da montanha",
    "Macarrão ao pesto",
    "Enchiladas verdes",
    "Hiyashi chuka",
    "Sayur asem"],
   [
    "Ensopado de kimchi",
    "Tacos al pastor",
    "Mapo tofu",
    "Pizza de pepperoni",
    "Ayam balado"],
   [
    "Mingau de abóbora",
    "Arroz com curry",
    "Paella",
    "Tamales",
    "Nasi kuning"],
   [
    "Sopa de osso de boi",
    "Udon",
    "Gambas al ajillo",
    "Clam chowder",
    "Bakso"],
   [
    "Jajangmyeon",
    "Sushi",
    "Mole negro",
    "Feijoada",
    "Rawon"]], "brand": "Fortune Bowl", "name": ["Fortune", "Bowl"], "sub": "A sorte de hoje escolhe o seu jantar. O tabuleiro acha o elemento que está faltando hoje e serve um prato que se come perto de você.", "teaser": "{date} é dia de {gz} e falta {el}.", "skip": "Ver o resultado agora", "drawing": "O tabuleiro está girando.", "done": "Saiu {dish}.", "loc_off": "Sem a sua localização, os pratos vêm da região do seu idioma.", "personal_sum": "Usar meu aniversário", "board_label": "Tabuleiro da sorte", "alts": "Outros pratos do mesmo elemento", "why": "O dia de {gz} está com pouco {el}, então um prato {desc} completa.", "why_me": "Somando o seu mapa ao dia de {gz}, o que menos aparece é {el}, então um prato {desc} completa.", "why_both": "Somando os dois mapas ao dia de {gz}, o que menos aparece é {el}, então um prato {desc} completa.", "fl_weak": "O elemento que falta hoje", "fl_score": "Sorte no jantar, de 0 a 100", "fl_where": "Onde o mapa vai procurar", "find_g": "Google Maps", "find_k": "Kakao Map", "save": "Salvar o cartão", "send": "Enviar o cartão", "share": "Enviar o link", "share_text": "Minha sorte de hoje deu {dish} no jantar. E a sua?", "saved": "Cartão salvo.", "aff_text": "Ingredientes e kits de {dish} no Coupang", "reading_h": "A leitura de hoje", "chart_h": "Seus oito caracteres", "chart_day": "Os dois caracteres de hoje", "ch_h": ["Hora", "Dia", "Mês", "Ano"], "ch_r": ["Tronco", "Ramo"], "ch_today": "Hoje", "chart_add": "Coloque seu aniversário e os seus quatro pilares, da hora ao ano, aparecem aqui.", "dist_h": "Os cinco elementos, contados", "dist_weak": "o menor", "dist_tie": "{n} elementos empatam no menor valor, então a data escolhe um.", "dist_sum": "De {n} caracteres.", "lucky_h": "Sorte para hoje à noite", "l_color": "Cor", "l_num": "Números", "l_dir": "Direção", "week_h": "A semana que vem", "how_h": "Como o tabuleiro escolhe", "how": [
   [
    "Primeiro,",
    "lê os dois caracteres de hoje. No almanaque do Leste Asiático cada dia tem um nome de dois caracteres, e os nomes voltam a cada 60 dias. {date} é dia de {gz}."],
   [
    "Depois,",
    "conta os elementos. Cada caractere traz madeira, fogo, terra, metal ou água, e com o seu aniversário entram também os seus oito caracteres. O que aparece menos é o que está faltando."],
   [
    "Em seguida,",
    "junta os jantares de onde você está. Da sua localização ele usa só o país e a cidade, e fica com os pratos do elemento que falta: aqui são {n}."],
   [
    "Por fim,",
    "o tabuleiro gira, para em hoje e enche a tigela com um prato. Procure perto de você no mapa ou mande o cartão para alguém."]], "menu_h": "O que cada elemento janta", "foot_draw": "Sortear jantar", "foot_privacy": "Privacidade", "foot_contact": "Contato", "about": "O Fortune Bowl é um site para se divertir. Não dá conselhos de saúde nem de sorte.", "credits_h": "Fotos", "credits_tail": "Redimensionadas e com a cor corrigida.", "ad": "Anúncio", "card_score": "Sorte no jantar", "noscript": "Ative o JavaScript para sortear. O cardápio abaixo funciona sem ele."
 }, "id": { "skip_hint": "Tekan Esc atau tombolnya untuk langsung melihat hasil.", "copy_link": "Salin tautan ini:", "skip_main": "Langsung ke isi", "title": "Makan apa hari ini? Undian makan malam terdekat | Fortune Bowl", "meta": "Hoki lima unsur hari ini mencari unsur yang kurang, lalu mengundi makan malam yang biasa dimakan di tempatmu. Gratis, enam bahasa.", "lang": "Bahasa", "nav_how": "Cara kerja", "nav_menu": "Menu", "nav_faq": "Tanya jawab", "draw": "Undi makan malam", "locating": "Mencari lokasimu…", "friend": "Temanmu mengirim ramalan makan malamnya. Undi punyamu, nanti keluar menu untuk berdua.", "loc_ask": "Browser akan meminta lokasimu sekali, untuk memilih hidangan dari tempatmu.", "loc_retry": "Coba lokasi lagi", "birth": "Tanggal lahir", "hour": "Jam lahir", "hour_unknown": "Tidak tahu", "personal_btn": "Undi dengan tanggal lahirku", "birth_help": "Di perangkat ini hanya tersimpan lima angka.", "birth_err": "Masukkan tanggal antara 1900 dan hari ini.", "find": "Cari di dekat sini", "again": "Undi lagi", "copied": "Tautan disalin.", "v_pause": "Jeda video", "v_play": "Putar video", "el": ["Kayu", "Api", "Tanah", "Logam", "Air"], "desc": ["hijau dan asam", "merah dan pahit", "kuning dan manis", "putih dan tajam", "gelap dan asin"], "color": ["Hijau", "Merah", "Kuning", "Putih", "Hitam"], "dir": ["Timur", "Selatan", "Tengah", "Barat", "Utara"], "animal": ["Tikus", "Kerbau", "Macan", "Kelinci", "Naga", "Ular", "Kuda", "Kambing", "Monyet", "Ayam", "Anjing", "Babi"], "card_title": "Ramalan makan malammu", "menu_note": "Rasa “tajam” dalam lima unsur lebih dekat ke bawang putih, bawang, dan lobak daripada pedasnya cabai, jadi Logam berisi hidangan putih yang rasanya menyengat.", "faq_h": "Tanya jawab", "f1q": "Apakah ini saju sungguhan?", "f1a": "Situs ini memakai hitungan hari yang sama dengan almanak Korea: setiap hari punya nama dua karakter dalam siklus 60, dan tiap karakter membawa satu unsur. Pergantian bulan ditetapkan di tanggal yang sama setiap tahun, jadi jika kamu lahir di salah satu hari itu, satu karakter bisa berbeda. Ini untuk seru-seruan, bukan ramalan.", "f2q": "Kenapa makan unsur yang kurang?", "f2a": "Dalam lima unsur, yang kurang dilengkapi agar seimbang. Fortune Bowl meminjam gagasan itu untuk makan malam. Bukan berarti makanan mengubah hoki atau kesehatanmu.", "f3q": "Lokasiku dipakai untuk apa?", "f3a": "Browser hanya membagikannya jika kamu mengizinkan. Koordinat dikirim sekali ke BigDataCloud untuk mengetahui negara dan kotamu, dan dimasukkan ke tautan peta saat kamu mengetuknya. Tidak disimpan dan tidak dimasukkan ke tautan bagikan. Jika kamu menolak, hidangan diambil dari wilayah bahasamu.", "f4q": "Besok hidangannya sama?", "f4a": "Tidak. Unsurnya mengikuti dua karakter hari itu sehingga berganti setiap hari, dan hidangannya diundi acak di dalam unsur itu. Undi lagi sesukamu.", "f5q": "Bisa untuk makan bersama teman?", "f5a": "Jika kamu memasukkan tanggal lahir, tautan bagikan hanya berisi lima angka unsurmu, tanpa tanggal lahir. Saat teman mengundi dari tautan itu, bagan kalian dijumlahkan dan keluar hidangan untuk berdua.", "f6q": "Perlu tanggal lahir?", "f6a": "Tidak. Tanpa itu, ramalan hanya dari hari ini. Dengan itu, delapan karaktermu ikut dihitung, dan di perangkat ini hanya tersimpan lima angka.", "mt": ["Hijau dan asam", "Merah dan pahit", "Kuning dan manis", "Putih dan tajam", "Gelap dan asin"], "m": [
   [
    "Bibimbap sayur gunung",
    "Pasta pesto",
    "Enchiladas verdes",
    "Hiyashi chuka",
    "Sayur asem"],
   [
    "Sup kimchi",
    "Tacos al pastor",
    "Mapo tahu",
    "Piza pepperoni",
    "Ayam balado"],
   [
    "Bubur labu",
    "Nasi kari",
    "Paella",
    "Tamales",
    "Nasi kuning"],
   [
    "Sup tulang sapi",
    "Udon",
    "Gambas al ajillo",
    "Clam chowder",
    "Bakso"],
   [
    "Jajangmyeon",
    "Sushi",
    "Mole negro",
    "Feijoada",
    "Rawon"]], "brand": "Fortune Bowl", "name": ["Fortune", "Bowl"], "sub": "Peruntungan hari ini memilih makan malammu. Papan mencari unsur yang kurang hari ini dan menyajikan satu hidangan yang dimakan di dekatmu.", "teaser": "{date} adalah hari {gz}, dan {el} sedang kurang.", "skip": "Lihat hasilnya sekarang", "drawing": "Papan sedang berputar.", "done": "Kamu dapat {dish}.", "loc_off": "Tanpa lokasimu, hidangan diambil dari wilayah bahasamu.", "personal_sum": "Pakai tanggal lahirku", "board_label": "Papan peruntungan", "alts": "Hidangan lain dari unsur yang sama", "why": "Hari {gz} kekurangan {el}, jadi makanan yang {desc} melengkapinya.", "why_me": "Kalau peta lahirmu ditambah hari {gz}, {el} paling sedikit, jadi makanan yang {desc} melengkapinya.", "why_both": "Kalau dua peta lahir kalian ditambah hari {gz}, {el} paling sedikit, jadi makanan yang {desc} melengkapinya.", "fl_weak": "Unsur yang kurang hari ini", "fl_score": "Keberuntungan makan malam, dari 100", "fl_where": "Tempat yang dicari peta", "find_g": "Google Maps", "find_k": "Kakao Map", "save": "Simpan kartu", "send": "Kirim kartu", "share": "Kirim tautan", "share_text": "Ramalan makan malamku hari ini: {dish}. Kamu dapat apa?", "saved": "Kartu tersimpan.", "aff_text": "Bahan dan paket {dish} di Coupang", "reading_h": "Bacaan hari ini", "chart_h": "Delapan karaktermu", "chart_day": "Dua karakter hari ini", "ch_h": ["Jam", "Hari", "Bulan", "Tahun"], "ch_r": ["Batang", "Cabang"], "ch_today": "Hari ini", "chart_add": "Masukkan tanggal lahirmu, lalu empat pilarmu dari jam sampai tahun muncul di sini.", "dist_h": "Lima unsur, dihitung", "dist_weak": "paling sedikit", "dist_tie": "{n} unsur sama-sama paling sedikit, jadi tanggal yang memilih satu.", "dist_sum": "Dari {n} karakter.", "lucky_h": "Keberuntungan malam ini", "l_color": "Warna", "l_num": "Angka", "l_dir": "Arah", "week_h": "Minggu ini", "how_h": "Cara papan memilih", "how": [
   [
    "Pertama,",
    "papan membaca dua karakter hari ini. Dalam almanak Asia Timur setiap hari punya nama dua karakter, dan nama itu berulang setiap 60 hari. {date} adalah hari {gz}."],
   [
    "Lalu,",
    "papan menghitung unsurnya. Setiap karakter membawa kayu, api, tanah, logam, atau air, dan kalau kamu memasukkan tanggal lahir, delapan karaktermu ikut dihitung. Unsur yang paling sedikit adalah yang sedang kurang."],
   [
    "Setelah itu,",
    "papan mengumpulkan makan malam dari tempatmu. Dari lokasimu hanya negara dan kota yang dipakai, lalu yang tersisa hanya hidangan dari unsur yang kurang: di sini ada {n}."],
   [
    "Terakhir,",
    "papan berputar, berhenti di hari ini, dan mengisi mangkuk dengan satu hidangan. Cari di dekatmu lewat peta atau kirim kartunya ke teman."]], "menu_h": "Makan malam tiap unsur", "foot_draw": "Undi makan malam", "foot_privacy": "Privasi", "foot_contact": "Kontak", "about": "Fortune Bowl hanya untuk hiburan. Isinya bukan saran kesehatan atau ramalan.", "credits_h": "Foto", "credits_tail": "Diperkecil dan warnanya disesuaikan.", "ad": "Iklan", "card_score": "Keberuntungan makan malam", "noscript": "Nyalakan JavaScript untuk mengundi. Menu di bawah tetap bisa dibaca."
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
