// 화면 글자. en·ko는 전부, ja·es·pt·id는 뽑기·결과 화면까지(긴 설명은 en으로 대체)
export const LANGS = { en: 'English', ko: '한국어', ja: '日本語', es: 'Español', pt: 'Português', id: 'Bahasa Indonesia' };
const MAIL = '<a href="mailto:startblack7@naver.com">startblack7@naver.com</a>';

const S = {
  en: {
    how_s: ['Read today’s two characters', 'Find the element running low', 'Gather dishes eaten near you', 'Spin the bowl, then go eat'],
    animal: ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'], ch_h: ['Hour', 'Day', 'Month', 'Year'],
    go: 'Draw tonight’s dinner', r_day: 'Today’s two characters', r_weak: 'Element running low', r_where: 'Where you are', r_where_wait: 'after the draw', r_pool: 'Dishes of that element here', r_spin: 'One spin of the bowl', r_spin_v: '2 seconds', r_map: 'Places nearby on the map', r_tap: 'one tap', r_total: 'Tonight’s dinner, decided', r_time: 'about 5 seconds', title: 'Dinner wheel by fortune: what to eat tonight near you | Fortune Bowl', brand: 'Fortune Bowl', lang: 'Language',
    meta: 'Today’s five-element fortune finds the element you’re missing, then draws a dinner dish people eat where you are. Free, in six languages.',
    nav_how: 'How it works', nav_menu: 'Menu board', nav_faq: 'Questions',
    sub: 'Tonight’s dinner, drawn from today’s fortune: it finds the element you’re missing and picks a dish people eat right where you are.',
    draw: 'Draw tonight’s dinner', locating: 'Finding where you are…',
    teaser: 'Today is the {gz} day, and {el} runs low.',
    friend: 'A friend sent you their dinner fortune. Draw yours and you’ll get a dish to share.',
    personal_sum: 'Make it personal: add your birthday', birth: 'Birthday', hour: 'Birth time', hour_unknown: 'Don’t know', personal_btn: 'Draw with my birthday', birth_help: 'Optional. Only the five element counts stay on this device.', birth_err: 'Enter a date between 1900 and today.',
    where_city: 'Tonight in {city}', where: 'Tonight’s dinner',
    why: 'The {gz} day leaves {el} running low, so {desc} food balances it.',
    why_me: 'Add your chart to the {gz} day and {el} runs lowest, so {desc} food balances it.',
    why_both: 'Put your two charts together with the {gz} day and {el} runs lowest, so {desc} food balances it.',
    score: 'Dinner luck', l_color: 'Lucky color', l_num: 'Lucky numbers', l_dir: 'Lucky direction',
    find: 'Find it nearby', again: 'Draw again', share: 'Share', save: 'Save image',
    share_text: 'My dinner fortune tonight: {dish}. What’s yours?',
    copied: 'Link copied. Paste it to a friend.', saved: 'Image saved.', v_pause: 'Pause video', v_play: 'Play video',
    week: 'This week’s dinner fortune',
    chart_cap: 'Your eight characters (right to left: year, month, day, hour)',
    loc_off: 'Location is off, so dishes come from the region of your language.', loc_ask: 'Your browser asks for your location once, to pick dishes eaten near you.', loc_retry: 'Try location again',
    el: ['Wood', 'Fire', 'Earth', 'Metal', 'Water'],
    desc: ['green and sour', 'red and bitter', 'yellow and sweet', 'white and pungent', 'dark and salty'],
    color: ['Green', 'Red', 'Yellow', 'White', 'Black'],
    dir: ['East', 'South', 'Center', 'West', 'North'],
    card_title: 'Tonight’s dinner fortune',
    how_h: 'Two characters a day',
    how_lead: 'In the East Asian calendar every day has a two-character name that comes round every 60 days, and each character carries one of five elements: wood, fire, earth, metal and water. Fortune Bowl reads today’s two characters (and your eight, if you add a birthday), finds the element that runs lowest, and draws a dish of that element from the food eaten where you are.',
    menu_h: 'The five-element menu board',
    menu_lead: 'In five-element tradition each element has its own color and taste. Tonight’s draw comes from the row of the element you’re missing, using dishes from where you are.',
    m0: '<strong>Green and sour</strong><br>Mountain-greens bibimbap · Pesto pasta · Enchiladas verdes · Hiyashi chuka · Sayur asem',
    m1: '<strong>Red and bitter</strong><br>Kimchi stew · Tacos al pastor · Mapo tofu · Pepperoni pizza · Ayam balado',
    m2: '<strong>Yellow and sweet</strong><br>Pumpkin porridge · Curry rice · Paella · Tamales · Nasi kuning',
    m3: '<strong>White and pungent</strong><br>Ox bone soup · Udon · Gambas al ajillo · Clam chowder · Bakso',
    m4: '<strong>Dark and salty</strong><br>Jajangmyeon · Sushi · Mole negro · Feijoada · Rawon',
    menu_note: 'The five-element “pungent” taste is closer to garlic, onion and radish than to chili heat, so Metal collects white, sharp-tasting dishes.',
    faq_h: 'Questions',
    f1q: 'Is this real saju?', f1a: 'It uses the same day count as the Korean almanac: every day has a two-character name in a 60-day cycle, and each character carries one of the five elements. Month changes are set to a fixed date each year, so if you were born on one of those days a character may be off. It’s for fun, not a reading.',
    f2q: 'Why eat the missing element?', f2a: 'Five-element thinking balances what’s lacking. Fortune Bowl borrows that idea for dinner. It doesn’t mean food changes your luck or your health.',
    f3q: 'What happens to my location?', f3a: 'Your browser shares it only if you allow it. The coordinates go once to BigDataCloud to find your country and city, and into the map link when you tap it. They aren’t stored or put in share links. If you say no, dishes come from the region of your language.',
    f4q: 'Will I get the same dish tomorrow?', f4a: 'No. The element follows the day’s two characters, so it changes daily, and the dish is drawn at random from that element. Draw again as often as you like.',
    f5q: 'Can friends eat together?', f5a: 'If you added your birthday, Share makes a link with your five element counts, never your birthday. When a friend draws from it, your charts are added together, so you get a dish that suits you both.',
    f6q: 'Do I need my birthday?', f6a: 'No. Without it the fortune comes from today alone. With it, your eight characters join in, and only the five counts are kept on this device.',
    foot_draw: 'Draw dinner', foot_how: 'How it works', foot_menu: 'Menu board', foot_privacy: 'Privacy',
    about: 'Fortune Bowl draws tonight’s dinner from today’s five-element fortune and the food of where you are. It’s for fun, not health or fortune advice. Contact: ' + MAIL,
    noscript: 'Turn on JavaScript to draw. The menu board below works without it.',
  },
  ko: {
    how_s: ['오늘의 두 글자를 읽고', '모자란 기운을 찾아서', '근처에서 먹는 메뉴를 모아', '그릇을 돌리면 저녁 결정'],
    ch_h: ['시', '일', '월', '년'],
    go: '오늘 저녁 뽑기', r_day: '오늘의 두 글자', r_weak: '모자란 기운', r_where: '지금 있는 곳', r_where_wait: '뽑으면 표시', r_pool: '그 기운의 메뉴', r_spin: '그릇 한 바퀴', r_spin_v: '2초', r_map: '근처 지도 열기', r_tap: '한 번 누르기', r_total: '오늘 저녁 메뉴 결정', r_time: '약 5초', title: '오늘 저녁 뭐 먹지? 운세 룰렛으로 뽑는 저녁 메뉴 | 밥사주', brand: '밥사주', lang: '언어',
    meta: '오늘의 오행 운세에서 모자란 기운을 찾아, 지금 있는 곳에서 먹는 저녁 메뉴를 룰렛으로 뽑아 드려요. 무료, 6개 언어.',
    nav_how: '어떻게 뽑나', nav_menu: '메뉴판', nav_faq: '묻고 답하기',
    sub: '오늘 저녁 메뉴를 운세로 뽑아 드려요. 오늘 모자란 기운을 찾아, 지금 있는 곳에서 먹는 음식 중 하나를 골라요.',
    draw: '오늘 저녁 뽑기', locating: '어디 계신지 찾는 중…',
    teaser: '오늘은 {gz}일, {el} 기운이 모자란 날이에요.',
    friend: '친구가 저녁 운세를 보냈어요. 나도 뽑으면 둘이 같이 먹을 메뉴가 나와요.',
    personal_sum: '생일을 넣어 내 운세로 뽑기', birth: '생년월일', hour: '태어난 시간', hour_unknown: '모름', personal_btn: '내 생일로 뽑기', birth_help: '선택이에요. 이 기기에는 오행 개수 다섯 자리만 남아요.', birth_err: '1900년부터 오늘 사이의 날짜를 넣어 주세요.',
    where_city: '오늘 저녁, {city}', where: '오늘 저녁',
    why: '오늘 {gz}일에는 {el} 기운이 모자라서, {desc} 음식으로 채워요.',
    why_me: '내 사주에 오늘 {gz}일을 더하면 {el} 기운이 가장 모자라서, {desc} 음식으로 채워요.',
    why_both: '둘의 사주에 오늘 {gz}일을 더하면 {el} 기운이 가장 모자라서, {desc} 음식으로 채워요.',
    score: '저녁 운', l_color: '행운의 색', l_num: '행운의 숫자', l_dir: '행운의 방향',
    find: '근처에서 찾기', again: '다시 뽑기', share: '공유하기', save: '이미지 저장',
    share_text: '오늘 내 저녁 운세는 {dish}래. 너는 뭐 나와?',
    copied: '링크를 복사했어요. 친구에게 붙여 넣어 보내세요.', v_pause: '영상 멈춤', v_play: '영상 재생', saved: '이미지를 저장했어요.',
    week: '이번 주 저녁 운세',
    chart_cap: '내 사주 여덟 글자 (오른쪽부터 년·월·일·시)',
    loc_off: '위치를 못 받아서 언어 지역의 메뉴로 뽑았어요.', loc_ask: '근처에서 먹는 메뉴를 고르려고 위치를 한 번 물어봐요.', loc_retry: '위치 다시 받기',
    el: ['나무', '불', '흙', '쇠', '물'],
    desc: ['푸르고 신', '붉고 쓴', '노랗고 단', '하얗고 알싸한', '검고 짠'],
    color: ['초록', '빨강', '노랑', '하양', '검정'],
    dir: ['동쪽', '남쪽', '가운데', '서쪽', '북쪽'],
    card_title: '오늘의 저녁 운세',
    how_h: '하루 두 글자, 다섯 기운',
    how_lead: '동양 달력에서는 날마다 두 글자 이름(일진)이 붙고 60일마다 돌아와요. 글자마다 나무·불·흙·쇠·물 가운데 한 기운이 들어 있어요. 밥사주는 오늘의 두 글자(생일을 넣으면 내 여덟 글자까지)에서 가장 모자란 기운을 찾고, 지금 있는 곳에서 먹는 음식 중 그 기운의 메뉴를 뽑아요.',
    menu_h: '기운별 메뉴판',
    menu_lead: '오행에서는 기운마다 짝이 되는 색과 맛이 있어요. 오늘 모자란 기운의 줄에서, 지금 있는 곳의 음식으로 뽑아요.',
    m0: '<strong>푸르고 신 음식</strong><br>산채비빔밥 · 페스토 파스타 · 엔칠라다 베르데 · 히야시추카 · 사유르 아삼',
    m1: '<strong>붉고 쓴 음식</strong><br>김치찌개 · 타코 알 파스토르 · 마파두부 · 페퍼로니 피자 · 아얌 발라도',
    m2: '<strong>노랗고 단 음식</strong><br>호박죽 · 카레라이스 · 파에야 · 타말레 · 나시 쿠닝',
    m3: '<strong>하얗고 알싸한 음식</strong><br>설렁탕 · 우동 · 감바스 알 아히요 · 클램 차우더 · 바소',
    m4: '<strong>검고 짠 음식</strong><br>짜장면 · 초밥 · 몰레 네그로 · 페이조아다 · 라원',
    menu_note: '오행의 매운맛은 고추의 매움보다 마늘·파·무처럼 톡 쏘는 맛에 가까워서, 쇠 기운에는 하얗고 알싸한 음식을 모았어요.',
    faq_h: '묻고 답하기',
    f1q: '진짜 사주로 계산하나요?', f1a: '만세력과 같은 방식으로 날마다 60갑자 두 글자를 붙이고, 글자마다 오행 하나를 셉니다. 다만 달이 바뀌는 절기 날짜를 해마다 같은 날로 잡아서, 절기 당일이나 그 전날에 태어났다면 한 글자가 다를 수 있어요. 운세 풀이가 아니라 메뉴를 고르는 재미로 봐 주세요.',
    f2q: '왜 모자란 기운을 먹나요?', f2a: '오행에서는 모자란 걸 채워 균형을 맞춘다고 봐요. 밥사주는 그 생각을 저녁 메뉴에 빌려 왔어요. 음식이 운이나 건강을 바꾼다는 뜻은 아니에요.',
    f3q: '내 위치는 어떻게 쓰이나요?', f3a: '허용했을 때만 브라우저가 알려 줘요. 나라와 도시를 알려고 좌표를 BigDataCloud에 한 번 보내고, 근처에서 찾기를 누르면 지도 링크에 들어가요. 저장하지 않고 공유 링크에도 넣지 않아요. 허용하지 않으면 언어 지역의 메뉴로 뽑아요.',
    f4q: '내일 와도 같은 메뉴인가요?', f4a: '아니요. 기운은 그날의 두 글자를 따라 날마다 바뀌고, 메뉴는 그 기운 안에서 무작위로 뽑아요. 몇 번이고 다시 뽑아도 돼요.',
    f5q: '친구랑 같이 먹을 메뉴도 되나요?', f5a: '생일을 넣었다면 공유하기 링크에 생일 대신 오행 개수 다섯 자리만 들어가요. 친구가 그 링크에서 뽑으면 두 사람의 사주를 합쳐 둘에게 맞는 메뉴가 나와요.',
    f6q: '생일을 꼭 넣어야 하나요?', f6a: '아니요. 생일이 없으면 오늘의 두 글자로만 뽑아요. 넣으면 내 여덟 글자도 더해지고, 이 기기에는 오행 개수 다섯 자리만 남아요.',
    foot_draw: '저녁 뽑기', foot_how: '어떻게 뽑나', foot_menu: '기운별 메뉴판', foot_privacy: '개인정보처리방침',
    about: '밥사주는 오늘의 오행 운세와 지금 있는 곳의 음식으로 저녁 메뉴를 뽑아 주는 재미용 사이트예요. 건강이나 운세에 관한 조언이 아니에요. 문의: ' + MAIL,
    noscript: '자바스크립트를 켜면 뽑을 수 있어요. 아래 메뉴판은 그냥 볼 수 있어요.',
  },
  ja: {
    how_s: ['今日の二文字を読む', '足りない気を見つける', '近くで食べる料理を集める', '器を回して、夕食が決まる'],
    ch_h: ['時', '日', '月', '年'],
    go: '今夜の夕食を引く', r_day: '今日の二文字', r_weak: '足りない気', r_where: 'いま居る場所', r_where_wait: '引くと表示', r_pool: 'その気の料理', r_spin: 'お椀ひと回り', r_spin_v: '2秒', r_map: '近くの地図を開く', r_tap: 'ワンタップ', r_total: '今夜の夕食、決定', r_time: '約5秒', title: '今日の晩御飯ルーレット｜運勢で引くラッキーフード | Fortune Bowl',
    meta: '今日の五行の運勢で足りない気を見つけ、いま居る場所で食べられる夕食を一つ引きます。無料、6言語。',
    how_lead: '東アジアの暦では毎日に二文字の名前（日干支）がつき、60日ごとに巡ります。文字ごとに木・火・土・金・水のどれか一つの気が宿っています。Fortune Bowlは今日の二文字（誕生日を入れればあなたの八字も）から一番足りない気を見つけ、いま居る場所で食べられる料理の中からその気のメニューを引きます。',
    menu_lead: '五行では気ごとに対になる色と味があります。今日足りない気の列から、いま居る場所の料理で引きます。',
    m0: '<strong>緑で酸っぱい</strong><br>山菜ビビンバ · ジェノベーゼパスタ · エンチラーダ・ベルデ · 冷やし中華 · サユール・アッサム',
    m1: '<strong>赤くて苦い</strong><br>キムチチゲ · タコス・アル・パストール · 麻婆豆腐 · ペパロニピザ · アヤム・バラド',
    m2: '<strong>黄色くて甘い</strong><br>かぼちゃ粥 · カレーライス · パエリア · タマレス · ナシクニン',
    m3: '<strong>白くてピリッとした</strong><br>ソルロンタン · うどん · ガンバス・アル・アヒージョ · クラムチャウダー · バクソ',
    m4: '<strong>黒くてしょっぱい</strong><br>ジャージャー麺 · 寿司 · モレ・ネグロ · フェイジョアーダ · ラウォン',
    menu_note: '五行の「辛」は唐辛子の辛さより、にんにく・ねぎ・大根のようなツンとする味に近いので、金には白くてピリッとした料理を集めました。',
    f1q: '本物の四柱推命ですか？', f1a: '韓国の万歳暦と同じ数え方で、毎日に六十干支の二文字をつけ、文字ごとに五行を一つ数えます。ただし月が変わる節気の日付を毎年同じ日にしているので、節気の当日や前日生まれの方は一文字ずれることがあります。鑑定ではなく、メニュー選びの遊びとしてどうぞ。',
    f2q: 'なぜ足りない気を食べるの？', f2a: '五行では足りないものを補ってバランスを取ると考えます。Fortune Bowlはその考えを夕食に借りただけで、料理で運や健康が変わるという意味ではありません。',
    f3q: '位置情報はどう使われますか？', f3a: '許可したときだけブラウザが教えてくれます。国と都市を知るために座標をBigDataCloudへ一度送り、「近くで探す」を押すと地図のリンクに入ります。保存せず、シェアリンクにも入れません。許可しない場合は、言語の地域の料理から引きます。',
    f4q: '明日も同じメニュー？', f4a: 'いいえ。気はその日の二文字に合わせて毎日変わり、料理はその気の中からランダムに引きます。何度でも引き直せます。',
    f5q: '友だちと一緒に食べるメニューも出せますか？', f5a: '誕生日を入れていれば、シェアのリンクには誕生日の代わりに五行の数5桁だけが入ります。友だちがそのリンクから引くと二人の命式を合わせ、二人に合うメニューが出ます。',
    f6q: '誕生日は必要？', f6a: 'いいえ。なければ今日の二文字だけで引きます。入れるとあなたの八字も加わり、この端末には五行の数5桁だけが残ります。',
    about: 'Fortune Bowlは今日の五行の運勢といま居る場所の料理から今夜の夕食を引く、遊びのサイトです。健康や占いの助言ではありません。お問い合わせ: ' + MAIL,
    nav_how: '仕組み', nav_menu: 'メニュー表', nav_faq: 'よくある質問', lang: '言語',
    sub: '今夜の夕食を運勢で引きます。今日足りない気を見つけて、いま居る場所で食べられる料理から一つ選びます。',
    draw: '今夜の夕食を引く', locating: '現在地を確認中…',
    teaser: '今日は{gz}日、{el}の気が足りない日です。',
    friend: '友だちから夕食占いが届きました。あなたも引くと、二人で食べるメニューが出ます。',
    personal_sum: '誕生日を入れて自分の運勢で引く', birth: '生年月日', hour: '生まれた時間', hour_unknown: '不明', personal_btn: '誕生日で引く', birth_help: '任意です。この端末には五行の数5桁だけが残ります。', birth_err: '1900年から今日までの日付を入れてください。',
    where_city: '今夜、{city}で', where: '今夜の夕食',
    why: '今日の{gz}日は{el}の気が足りないので、{desc}料理で補います。',
    why_me: 'あなたの命式に今日の{gz}日を足すと{el}が一番足りないので、{desc}料理で補います。',
    why_both: '二人の命式に今日の{gz}日を足すと{el}が一番足りないので、{desc}料理で補います。',
    score: '夕食運', l_color: 'ラッキーカラー', l_num: 'ラッキーナンバー', l_dir: 'ラッキー方位',
    find: '近くで探す', again: 'もう一度引く', share: 'シェア', save: '画像を保存',
    share_text: '今夜の夕食占いは{dish}だって。あなたは？',
    copied: 'リンクをコピーしました。', saved: '画像を保存しました。', v_pause: '動画を止める', v_play: '動画を再生',
    week: '今週の夕食占い', chart_cap: 'あなたの八字（右から年・月・日・時）',
    loc_off: '位置情報が使えないため、言語の地域の料理から引きました。', loc_ask: '近くで食べられている料理を選ぶため、位置情報を一度だけ確認します。', loc_retry: '位置情報をもう一度',
    el: ['木', '火', '土', '金', '水'],
    desc: ['緑で酸っぱい', '赤くて苦い', '黄色くて甘い', '白くてピリッとした', '黒くてしょっぱい'],
    color: ['緑', '赤', '黄', '白', '黒'], dir: ['東', '南', '中央', '西', '北'],
    card_title: '今夜の夕食占い',
    how_h: '一日二文字、五つの気', menu_h: '五行メニュー表', faq_h: 'よくある質問',
    foot_draw: '夕食を引く', foot_how: '仕組み', foot_menu: 'メニュー表', foot_privacy: 'プライバシー',
    noscript: 'JavaScriptをオンにすると引けます。',
  },
  es: {
    how_s: ['Leemos los dos caracteres de hoy', 'Buscamos el elemento que falta', 'Juntamos platos de donde estás', 'Gira el cuenco y a cenar'],
    animal: ['Rata', 'Buey', 'Tigre', 'Conejo', 'Dragón', 'Serpiente', 'Caballo', 'Cabra', 'Mono', 'Gallo', 'Perro', 'Cerdo'], ch_h: ['Hora', 'Día', 'Mes', 'Año'],
    go: 'Sortear la cena de hoy', r_day: 'Los dos caracteres de hoy', r_weak: 'El elemento que falta', r_where: 'Dónde estás', r_where_wait: 'al sortear', r_pool: 'Platos de ese elemento', r_spin: 'Un giro del bol', r_spin_v: '2 segundos', r_map: 'Sitios cercanos en el mapa', r_tap: 'un toque', r_total: 'La cena de hoy, decidida', r_time: 'unos 5 segundos', title: 'Ruleta de comida: qué cenar hoy cerca de mí | Fortune Bowl',
    meta: 'La fortuna de los cinco elementos de hoy encuentra lo que te falta y sortea una cena que se come donde estás. Gratis, en seis idiomas.',
    how_lead: 'En el calendario de Asia oriental cada día tiene un nombre de dos caracteres que se repite cada 60 días, y cada carácter lleva uno de los cinco elementos: madera, fuego, tierra, metal y agua. Fortune Bowl lee los dos caracteres de hoy (y tus ocho, si añades tu cumpleaños), encuentra el elemento que más falta y sortea un plato de ese elemento entre la comida de donde estás.',
    menu_lead: 'En la tradición de los cinco elementos, cada elemento tiene su color y su sabor. El sorteo de hoy sale de la fila del elemento que te falta, con platos de donde estás.',
    m0: '<strong>Verde y ácido</strong><br>Bibimbap de hierbas de montaña · Pasta al pesto · Enchiladas verdes · Hiyashi chuka · Sayur asem',
    m1: '<strong>Rojo y amargo</strong><br>Guiso de kimchi · Tacos al pastor · Mapo tofu · Pizza de pepperoni · Ayam balado',
    m2: '<strong>Amarillo y dulce</strong><br>Gachas de calabaza · Arroz al curry · Paella · Tamales · Nasi kuning',
    m3: '<strong>Blanco y punzante</strong><br>Sopa de hueso de buey · Udon · Gambas al ajillo · Clam chowder · Bakso',
    m4: '<strong>Oscuro y salado</strong><br>Jajangmyeon · Sushi · Mole negro · Feijoada · Rawon',
    menu_note: 'El sabor «punzante» de los cinco elementos se parece más al ajo, la cebolla y el rábano que al picor del chile, así que Metal reúne platos blancos de sabor intenso.',
    f1q: '¿Es saju de verdad?', f1a: 'Usa la misma cuenta de días que el almanaque coreano: cada día tiene un nombre de dos caracteres en un ciclo de 60, y cada carácter lleva uno de los cinco elementos. Los cambios de mes se fijan en la misma fecha cada año, así que si naciste en uno de esos días puede variar un carácter. Es un juego, no una lectura.',
    f2q: '¿Por qué comer el elemento que falta?', f2a: 'En los cinco elementos se equilibra lo que falta. Fortune Bowl toma esa idea para la cena. No significa que la comida cambie tu suerte ni tu salud.',
    f3q: '¿Qué pasa con mi ubicación?', f3a: 'Tu navegador solo la comparte si lo permites. Las coordenadas se envían una vez a BigDataCloud para saber tu país y ciudad, y van en el enlace del mapa cuando lo tocas. No se guardan ni van en los enlaces para compartir. Si dices que no, los platos salen de la región de tu idioma.',
    f4q: '¿Mañana me saldrá el mismo plato?', f4a: 'No. El elemento sigue los dos caracteres del día, así que cambia a diario, y el plato se sortea al azar dentro de ese elemento. Puedes sortear otra vez cuando quieras.',
    f5q: '¿Sirve para cenar con amigos?', f5a: 'Si añadiste tu cumpleaños, el enlace para compartir lleva tus cinco números de elementos, nunca tu cumpleaños. Cuando un amigo sortea desde ese enlace, se suman las dos cartas y sale un plato para los dos.',
    f6q: '¿Necesito mi cumpleaños?', f6a: 'No. Sin él, la fortuna sale solo del día de hoy. Con él se suman tus ocho caracteres, y en este dispositivo solo se guardan los cinco números.',
    about: 'Fortune Bowl sortea la cena de hoy según la fortuna de los cinco elementos y la comida de donde estás. Es un juego, no un consejo de salud ni de fortuna. Contacto: ' + MAIL,
    nav_how: 'Cómo funciona', nav_menu: 'Menú', nav_faq: 'Preguntas', lang: 'Idioma',
    sub: 'La cena de hoy, sorteada con tu fortuna: encuentra el elemento que te falta y elige un plato que se come justo donde estás.',
    draw: 'Sortear la cena de hoy', locating: 'Buscando dónde estás…',
    teaser: 'Hoy es día de {gz}: falta {el}.',
    friend: 'Un amigo te envió su fortuna de la cena. Sortea la tuya y saldrá un plato para compartir.',
    personal_sum: 'Personalízalo con tu cumpleaños', birth: 'Fecha de nacimiento', hour: 'Hora de nacimiento', hour_unknown: 'No sé', personal_btn: 'Sortear con mi cumpleaños', birth_help: 'Opcional. En este dispositivo solo se guardan los cinco números.', birth_err: 'Pon una fecha entre 1900 y hoy.',
    where_city: 'Esta noche en {city}', where: 'La cena de hoy',
    why: 'Hoy, día de {gz}, falta {el}; un plato {desc} lo equilibra.',
    why_me: 'Con tu carta y el día de {gz}, lo que más falta es {el}; un plato {desc} lo equilibra.',
    why_both: 'Con las dos cartas juntas y el día de {gz}, lo que más falta es {el}; un plato {desc} lo equilibra.',
    score: 'Suerte en la cena', l_color: 'Color de la suerte', l_num: 'Números de la suerte', l_dir: 'Dirección de la suerte',
    find: 'Buscar cerca', again: 'Sortear otra vez', share: 'Compartir', save: 'Guardar imagen',
    share_text: 'Mi fortuna para cenar hoy: {dish}. ¿Y la tuya?',
    copied: 'Enlace copiado.', saved: 'Imagen guardada.', v_pause: 'Pausar video', v_play: 'Reproducir video',
    week: 'Tu fortuna de cenas esta semana', chart_cap: 'Tus ocho caracteres (de derecha a izquierda: año, mes, día, hora)',
    loc_off: 'Sin ubicación: los platos salen de la región de tu idioma.', loc_ask: 'Tu navegador te pedirá la ubicación una vez, para elegir platos de donde estás.', loc_retry: 'Probar la ubicación otra vez',
    el: ['Madera', 'Fuego', 'Tierra', 'Metal', 'Agua'],
    desc: ['verde y ácido', 'rojo y amargo', 'amarillo y dulce', 'blanco y punzante', 'oscuro y salado'],
    color: ['Verde', 'Rojo', 'Amarillo', 'Blanco', 'Negro'], dir: ['Este', 'Sur', 'Centro', 'Oeste', 'Norte'],
    card_title: 'Tu fortuna para cenar',
    how_h: 'Dos caracteres al día', menu_h: 'El menú de los cinco elementos', faq_h: 'Preguntas',
    foot_draw: 'Sortear cena', foot_how: 'Cómo funciona', foot_menu: 'Menú', foot_privacy: 'Privacidad',
    noscript: 'Activa JavaScript para sortear.',
  },
  pt: {
    how_s: ['Lemos os dois caracteres de hoje', 'Achamos o elemento que falta', 'Juntamos pratos de onde você está', 'Gire a tigela e vá jantar'],
    animal: ['Rato', 'Boi', 'Tigre', 'Coelho', 'Dragão', 'Serpente', 'Cavalo', 'Cabra', 'Macaco', 'Galo', 'Cão', 'Porco'], ch_h: ['Hora', 'Dia', 'Mês', 'Ano'],
    go: 'Sortear o jantar de hoje', r_day: 'Os dois caracteres de hoje', r_weak: 'O elemento que falta', r_where: 'Onde você está', r_where_wait: 'ao sortear', r_pool: 'Pratos desse elemento', r_spin: 'Um giro da tigela', r_spin_v: '2 segundos', r_map: 'Lugares perto no mapa', r_tap: 'um toque', r_total: 'Jantar de hoje decidido', r_time: 'uns 5 segundos', title: 'Roleta de comida: o que comer hoje no jantar | Fortune Bowl',
    meta: 'A sorte dos cinco elementos de hoje encontra o que te falta e sorteia um jantar que se come onde você está. Grátis, em seis idiomas.',
    how_lead: 'No calendário do Leste Asiático, cada dia tem um nome de dois caracteres que volta a cada 60 dias, e cada caractere carrega um dos cinco elementos: madeira, fogo, terra, metal e água. O Fortune Bowl lê os dois caracteres de hoje (e os seus oito, se você colocar o aniversário), encontra o elemento que mais falta e sorteia um prato desse elemento entre as comidas de onde você está.',
    menu_lead: 'Na tradição dos cinco elementos, cada elemento tem sua cor e seu sabor. O sorteio de hoje sai da linha do elemento que te falta, com pratos de onde você está.',
    m0: '<strong>Verde e azedo</strong><br>Bibimbap de ervas da montanha · Macarrão ao pesto · Enchiladas verdes · Hiyashi chuka · Sayur asem',
    m1: '<strong>Vermelho e amargo</strong><br>Ensopado de kimchi · Tacos al pastor · Mapo tofu · Pizza de pepperoni · Ayam balado',
    m2: '<strong>Amarelo e doce</strong><br>Mingau de abóbora · Arroz com curry · Paella · Tamales · Nasi kuning',
    m3: '<strong>Branco e pungente</strong><br>Sopa de osso de boi · Udon · Gambas al ajillo · Clam chowder · Bakso',
    m4: '<strong>Escuro e salgado</strong><br>Jajangmyeon · Sushi · Mole negro · Feijoada · Rawon',
    menu_note: 'O sabor “pungente” dos cinco elementos está mais para alho, cebola e rabanete do que para a ardência da pimenta, por isso Metal reúne pratos brancos de sabor marcante.',
    f1q: 'É saju de verdade?', f1a: 'Usa a mesma contagem de dias do almanaque coreano: cada dia tem um nome de dois caracteres num ciclo de 60, e cada caractere carrega um dos cinco elementos. As mudanças de mês ficam na mesma data todo ano, então quem nasceu num desses dias pode ter um caractere diferente. É diversão, não uma leitura.',
    f2q: 'Por que comer o elemento que falta?', f2a: 'Nos cinco elementos, equilibra-se o que falta. O Fortune Bowl pega essa ideia para o jantar. Isso não quer dizer que a comida mude sua sorte ou sua saúde.',
    f3q: 'O que acontece com minha localização?', f3a: 'Seu navegador só a compartilha se você permitir. As coordenadas vão uma vez para o BigDataCloud para saber seu país e cidade, e entram no link do mapa quando você toca nele. Não são guardadas nem vão nos links de compartilhamento. Se você recusar, os pratos vêm da região do seu idioma.',
    f4q: 'Amanhã sai o mesmo prato?', f4a: 'Não. O elemento segue os dois caracteres do dia, então muda todo dia, e o prato é sorteado ao acaso dentro desse elemento. Sorteie de novo quantas vezes quiser.',
    f5q: 'Dá para jantar com amigos?', f5a: 'Se você colocou seu aniversário, o link de compartilhar leva só os cinco números dos elementos, nunca o aniversário. Quando um amigo sorteia por esse link, os dois mapas se somam e sai um prato para os dois.',
    f6q: 'Preciso do meu aniversário?', f6a: 'Não. Sem ele, a sorte vem só do dia de hoje. Com ele, seus oito caracteres entram na conta, e neste aparelho ficam guardados só os cinco números.',
    about: 'O Fortune Bowl sorteia o jantar de hoje pela sorte dos cinco elementos e pela comida de onde você está. É diversão, não conselho de saúde nem de sorte. Contato: ' + MAIL,
    nav_how: 'Como funciona', nav_menu: 'Cardápio', nav_faq: 'Perguntas', lang: 'Idioma',
    sub: 'O jantar de hoje, sorteado pela sua sorte: encontra o elemento que te falta e escolhe um prato que se come bem onde você está.',
    draw: 'Sortear o jantar de hoje', locating: 'Procurando onde você está…',
    teaser: 'Hoje é dia de {gz}: falta {el}.',
    friend: 'Um amigo te mandou a sorte do jantar dele. Sorteie a sua e sai um prato para dividir.',
    personal_sum: 'Personalize com seu aniversário', birth: 'Data de nascimento', hour: 'Hora de nascimento', hour_unknown: 'Não sei', personal_btn: 'Sortear com meu aniversário', birth_help: 'Opcional. Neste aparelho ficam guardados só os cinco números.', birth_err: 'Coloque uma data entre 1900 e hoje.',
    where_city: 'Hoje à noite em {city}', where: 'O jantar de hoje',
    why: 'No dia de {gz} falta {el}; um prato {desc} equilibra.',
    why_me: 'Com o seu mapa e o dia de {gz}, o que mais falta é {el}; um prato {desc} equilibra.',
    why_both: 'Com os dois mapas juntos e o dia de {gz}, o que mais falta é {el}; um prato {desc} equilibra.',
    score: 'Sorte no jantar', l_color: 'Cor da sorte', l_num: 'Números da sorte', l_dir: 'Direção da sorte',
    find: 'Achar por perto', again: 'Sortear de novo', share: 'Compartilhar', save: 'Salvar imagem',
    share_text: 'Minha sorte do jantar hoje: {dish}. E a sua?',
    copied: 'Link copiado.', saved: 'Imagem salva.', v_pause: 'Pausar vídeo', v_play: 'Reproduzir vídeo',
    week: 'A sorte dos seus jantares nesta semana', chart_cap: 'Seus oito caracteres (da direita: ano, mês, dia, hora)',
    loc_off: 'Sem localização: os pratos vêm da região do seu idioma.', loc_ask: 'O navegador vai pedir sua localização uma vez, para escolher pratos de onde você está.', loc_retry: 'Tentar a localização de novo',
    el: ['Madeira', 'Fogo', 'Terra', 'Metal', 'Água'],
    desc: ['verde e azedo', 'vermelho e amargo', 'amarelo e doce', 'branco e pungente', 'escuro e salgado'],
    color: ['Verde', 'Vermelho', 'Amarelo', 'Branco', 'Preto'], dir: ['Leste', 'Sul', 'Centro', 'Oeste', 'Norte'],
    card_title: 'A sorte do seu jantar',
    how_h: 'Dois caracteres por dia', menu_h: 'O cardápio dos cinco elementos', faq_h: 'Perguntas',
    foot_draw: 'Sortear jantar', foot_how: 'Como funciona', foot_menu: 'Cardápio', foot_privacy: 'Privacidade',
    noscript: 'Ative o JavaScript para sortear.',
  },
  id: {
    how_s: ['Membaca dua karakter hari ini', 'Mencari unsur yang kurang', 'Mengumpulkan hidangan di sekitarmu', 'Putar mangkuk, lalu makan'],
    animal: ['Tikus', 'Kerbau', 'Macan', 'Kelinci', 'Naga', 'Ular', 'Kuda', 'Kambing', 'Monyet', 'Ayam', 'Anjing', 'Babi'], ch_h: ['Jam', 'Hari', 'Bulan', 'Tahun'],
    go: 'Undi makan malam', r_day: 'Dua karakter hari ini', r_weak: 'Unsur yang kurang', r_where: 'Lokasimu', r_where_wait: 'setelah diundi', r_pool: 'Hidangan unsur itu', r_spin: 'Satu putaran mangkuk', r_spin_v: '2 detik', r_map: 'Tempat terdekat di peta', r_tap: 'sekali ketuk', r_total: 'Makan malam hari ini, beres', r_time: 'sekitar 5 detik', title: 'Makan apa hari ini? Undian makan malam terdekat | Fortune Bowl',
    meta: 'Hoki lima unsur hari ini mencari unsur yang kurang, lalu mengundi makan malam yang biasa dimakan di tempatmu. Gratis, enam bahasa.',
    how_lead: 'Dalam kalender Asia Timur, setiap hari punya nama dua karakter yang berulang tiap 60 hari, dan tiap karakter membawa satu dari lima unsur: kayu, api, tanah, logam, dan air. Fortune Bowl membaca dua karakter hari ini (dan delapan karaktermu jika kamu memasukkan tanggal lahir), mencari unsur yang paling kurang, lalu mengundi hidangan dari unsur itu di antara makanan di tempatmu.',
    menu_lead: 'Dalam tradisi lima unsur, tiap unsur punya warna dan rasa pasangannya. Undian hari ini diambil dari baris unsur yang kurang, dengan hidangan dari tempatmu.',
    m0: '<strong>Hijau dan asam</strong><br>Bibimbap sayur gunung · Pasta pesto · Enchiladas verdes · Hiyashi chuka · Sayur asem',
    m1: '<strong>Merah dan pahit</strong><br>Sup kimchi · Tacos al pastor · Mapo tahu · Piza pepperoni · Ayam balado',
    m2: '<strong>Kuning dan manis</strong><br>Bubur labu · Nasi kari · Paella · Tamales · Nasi kuning',
    m3: '<strong>Putih dan tajam</strong><br>Sup tulang sapi · Udon · Gambas al ajillo · Clam chowder · Bakso',
    m4: '<strong>Gelap dan asin</strong><br>Jajangmyeon · Sushi · Mole negro · Feijoada · Rawon',
    menu_note: 'Rasa “tajam” dalam lima unsur lebih dekat ke bawang putih, bawang, dan lobak daripada pedasnya cabai, jadi Logam berisi hidangan putih yang rasanya menyengat.',
    f1q: 'Apakah ini saju sungguhan?', f1a: 'Situs ini memakai hitungan hari yang sama dengan almanak Korea: setiap hari punya nama dua karakter dalam siklus 60, dan tiap karakter membawa satu unsur. Pergantian bulan ditetapkan di tanggal yang sama setiap tahun, jadi jika kamu lahir di salah satu hari itu, satu karakter bisa berbeda. Ini untuk seru-seruan, bukan ramalan.',
    f2q: 'Kenapa makan unsur yang kurang?', f2a: 'Dalam lima unsur, yang kurang dilengkapi agar seimbang. Fortune Bowl meminjam gagasan itu untuk makan malam. Bukan berarti makanan mengubah hoki atau kesehatanmu.',
    f3q: 'Lokasiku dipakai untuk apa?', f3a: 'Browser hanya membagikannya jika kamu mengizinkan. Koordinat dikirim sekali ke BigDataCloud untuk mengetahui negara dan kotamu, dan dimasukkan ke tautan peta saat kamu mengetuknya. Tidak disimpan dan tidak dimasukkan ke tautan bagikan. Jika kamu menolak, hidangan diambil dari wilayah bahasamu.',
    f4q: 'Besok hidangannya sama?', f4a: 'Tidak. Unsurnya mengikuti dua karakter hari itu sehingga berganti setiap hari, dan hidangannya diundi acak di dalam unsur itu. Undi lagi sesukamu.',
    f5q: 'Bisa untuk makan bersama teman?', f5a: 'Jika kamu memasukkan tanggal lahir, tautan bagikan hanya berisi lima angka unsurmu, bukan tanggal lahir. Saat teman mengundi dari tautan itu, bagan kalian dijumlahkan dan keluar hidangan untuk berdua.',
    f6q: 'Perlu tanggal lahir?', f6a: 'Tidak. Tanpa itu, ramalan hanya dari hari ini. Dengan itu, delapan karaktermu ikut dihitung, dan di perangkat ini hanya tersimpan lima angka.',
    about: 'Fortune Bowl mengundi makan malam hari ini dari hoki lima unsur dan makanan di tempatmu. Ini untuk seru-seruan, bukan nasihat kesehatan atau ramalan. Kontak: ' + MAIL,
    nav_how: 'Cara kerja', nav_menu: 'Menu', nav_faq: 'Tanya jawab', lang: 'Bahasa',
    sub: 'Makan malam hari ini diundi dari hokimu: mencari unsur yang kurang, lalu memilih hidangan yang biasa dimakan di tempatmu sekarang.',
    draw: 'Undi makan malam', locating: 'Mencari lokasimu…',
    teaser: 'Hari ini hari {gz}: unsur {el} kurang.',
    friend: 'Temanmu mengirim ramalan makan malamnya. Undi punyamu, nanti keluar menu untuk berdua.',
    personal_sum: 'Pakai tanggal lahirmu', birth: 'Tanggal lahir', hour: 'Jam lahir', hour_unknown: 'Tidak tahu', personal_btn: 'Undi dengan tanggal lahirku', birth_help: 'Opsional. Di perangkat ini hanya tersimpan lima angka.', birth_err: 'Masukkan tanggal antara 1900 dan hari ini.',
    where_city: 'Malam ini di {city}', where: 'Makan malam hari ini',
    why: 'Hari {gz} kekurangan unsur {el}, jadi makanan {desc} menyeimbangkannya.',
    why_me: 'Dengan bagan lahirmu dan hari {gz}, unsur {el} paling kurang, jadi makanan {desc} menyeimbangkannya.',
    why_both: 'Dengan bagan kalian berdua dan hari {gz}, unsur {el} paling kurang, jadi makanan {desc} menyeimbangkannya.',
    score: 'Hoki makan malam', l_color: 'Warna hoki', l_num: 'Angka hoki', l_dir: 'Arah hoki',
    find: 'Cari di dekat sini', again: 'Undi lagi', share: 'Bagikan', save: 'Simpan gambar',
    share_text: 'Ramalan makan malamku hari ini: {dish}. Punyamu apa?',
    copied: 'Tautan disalin.', saved: 'Gambar disimpan.', v_pause: 'Jeda video', v_play: 'Putar video',
    week: 'Ramalan makan malam minggu ini', chart_cap: 'Delapan karaktermu (dari kanan: tahun, bulan, hari, jam)',
    loc_off: 'Lokasi mati, jadi hidangan diambil dari wilayah bahasamu.', loc_ask: 'Browser akan meminta lokasimu sekali, untuk memilih hidangan dari tempatmu.', loc_retry: 'Coba lokasi lagi',
    el: ['Kayu', 'Api', 'Tanah', 'Logam', 'Air'],
    desc: ['hijau dan asam', 'merah dan pahit', 'kuning dan manis', 'putih dan tajam', 'gelap dan asin'],
    color: ['Hijau', 'Merah', 'Kuning', 'Putih', 'Hitam'], dir: ['Timur', 'Selatan', 'Tengah', 'Barat', 'Utara'],
    card_title: 'Ramalan makan malammu',
    how_h: 'Dua karakter sehari', menu_h: 'Menu lima unsur', faq_h: 'Tanya jawab',
    foot_draw: 'Undi makan malam', foot_how: 'Cara kerja', foot_menu: 'Menu', foot_privacy: 'Privasi',
    noscript: 'Nyalakan JavaScript untuk mengundi.',
  },
};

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

// 한자는 쓰지 않음(일본어는 원래 표기라 그대로). 일진 이름: 한국어는 한글 읽기(무신), 나머지는 기운 + 띠(Earth Monkey)
const STEM_KO = '갑을병정무기경신임계', BRANCH_KO = '자축인묘진사오미신유술해';
const STEM_JA = '甲乙丙丁戊己庚辛壬癸', BRANCH_JA = '子丑寅卯辰巳午未申酉戌亥';
const STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
export function dayName(lang, t, [s, b]) {
  if (lang === 'ko') return STEM_KO[s] + BRANCH_KO[b];
  if (lang === 'ja') return STEM_JA[s] + BRANCH_JA[b];
  const el = t('el')[STEM_EL[s]], an = t('animal')[b];
  return lang === 'en' ? `${el} ${an}` : lang === 'id' ? `${an} ${el}` : `${an} de ${el}`;
}
// 사주 표 한 칸: 위 줄(j=0)은 천간, 아래 줄(j=1)은 지지
export function charText(lang, t, p, j) {
  if (lang === 'ko') return j ? BRANCH_KO[p[1]] : STEM_KO[p[0]];
  if (lang === 'ja') return j ? BRANCH_JA[p[1]] : STEM_JA[p[0]];
  return j ? t('animal')[p[1]] : t('el')[STEM_EL[p[0]]];
}

// 메뉴판 한 기운: m0~m4 글('<strong>맛</strong><br>가 · 나 · …')을 줄로. 줄마다 오른쪽에 나라 이름(그 언어로)
const MENU_CC = [['KR', 'IT', 'MX', 'JP', 'ID'], ['KR', 'MX', 'CN', 'US', 'ID'], ['KR', 'JP', 'ES', 'MX', 'ID'], ['KR', 'JP', 'ES', 'US', 'ID'], ['KR', 'JP', 'MX', 'BR', 'ID']];
export function menuGroup(t, lang, k) {
  const [, taste, list] = t('m' + k).match(/<strong>(.*?)<\/strong><br>(.*)/);
  const cc = new Intl.DisplayNames([lang], { type: 'region' });
  const rows = list.split(' · ').map((d, i) => `<li><span>${d}</span><small>${cc.of(MENU_CC[k][i])}</small></li>`).join('');
  return `<h3><span class="word">${t('el')[k]}</span><span class="taste">${taste}</span></h3><ul class="rows">${rows}</ul>`;
}

export function applyStatic(t, lang) {
  document.documentElement.lang = lang;
  document.title = t('title');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  // 빌드가 이미 그 언어로 채운 메뉴판(한국어는 기운 이름이 오행 페이지 링크)은 그대로 둠
  document.querySelectorAll('[data-m]').forEach(el => { if (el.dataset.mLang !== lang) { el.innerHTML = menuGroup(t, lang, +el.dataset.m); el.dataset.mLang = lang; } });
}
