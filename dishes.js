// 나라별 저녁 메뉴. [현지 이름, 오행(0木 1火 2土 3金 4水), 영어 이름, 사진(assets/)]
// 오행 짝: 木 푸른·신맛, 火 붉은·쓴맛, 土 노란·단맛, 金 하얀·알싸한 맛, 水 검은·짠맛(바다)
const P = new URL('assets/', import.meta.url).href;   // 어느 폴더의 페이지에서 불러도 같은 사진
export const POOLS = {
  KR: { lang: 'ko', dishes: [
    ['쌈밥 정식', 0, 'Ssambap set', P + 'korean-food-bibim-ssambap-ingredient-01.jpg'],
    ['산채비빔밥', 0, 'Mountain-greens bibimbap', P + 'sanchae-bibimbap-in-homemade-style.jpg'],
    ['열무국수', 0, 'Young-radish noodles'],
    ['부추전', 0, 'Chive pancake', P + 'buchujeon-garlic-chive-pancake.jpg'],
    ['쑥칼국수', 0, 'Mugwort noodle soup'],
    ['냉이된장국 백반', 0, 'Shepherd\'s-purse soup set'],
    ['김치찌개', 1, 'Kimchi stew', P + 'korean-stew-kimchi-jjigae-01.jpg'],
    ['떡볶이', 1, 'Tteokbokki', P + 'korean-snacks-tteokbokki-06.jpg'],
    ['제육볶음', 1, 'Spicy pork stir-fry', P + 'jeyuk-bokkeum-2.jpg'],
    ['짬뽕', 1, 'Jjamppong', P + 'korean-seafood-soup-jjamppong.jpg'],
    ['낙지볶음', 1, 'Spicy octopus stir-fry'],
    ['육개장', 1, 'Spicy beef soup'],
    ['카레라이스', 2, 'Curry rice', P + 'korean-curry-rice.jpg'],
    ['오므라이스', 2, 'Omurice', P + 'omurice-by-taimeiken.jpg'],
    ['호박죽', 2, 'Pumpkin porridge', P + 'korean-pumpkin-porridge-hobakjuk.jpg'],
    ['계란말이 백반', 2, 'Rolled omelette set', P + 'gyeran-mari-korean-rolled-omelette.jpg'],
    ['된장찌개', 2, 'Soybean paste stew'],
    ['고구마 돈가스', 2, 'Sweet-potato pork cutlet'],
    ['설렁탕', 3, 'Ox bone soup', P + 'ox-bone-soup-seolleongtang.jpg'],
    ['닭백숙', 3, 'Whole chicken soup', P + 'dalgi-yaksutang-baeksuk.jpg'],
    ['칼국수', 3, 'Knife-cut noodle soup', P + 'korean-noodle-kalguksu-01.jpg'],
    ['보쌈', 3, 'Bossam', P + 'korean-food-bossam-02.jpg'],
    ['콩국수', 3, 'Cold soy-milk noodles'],
    ['쌀국수', 3, 'Rice noodle soup'],
    ['짜장면', 4, 'Jajangmyeon', P + 'korean-black-bean-noodle-dish-jaengban-jajangmyeon.jpg'],
    ['미역국 백반', 4, 'Seaweed soup set', P + 'korean-soup-miyeokguk-01.jpg'],
    ['장어덮밥', 4, 'Eel rice bowl', P + 'unadon-in-hong-kong.jpg'],
    ['김밥', 4, 'Gimbap', P + 'vegetable-gimbap.jpg'],
    ['전복죽', 4, 'Abalone porridge'],
    ['흑임자죽', 4, 'Black sesame porridge'],
  ] },
  JP: { lang: 'ja', dishes: [
    ['冷やし中華', 0, 'Hiyashi chuka'], ['茶そば', 0, 'Green tea soba'], ['青椒肉絲', 0, 'Green pepper beef'], ['野菜炒め定食', 0, 'Vegetable stir-fry set'],
    ['麻婆豆腐', 1, 'Mapo tofu'], ['キムチ鍋', 1, 'Kimchi hot pot'], ['担々麺', 1, 'Tantanmen'], ['エビチリ', 1, 'Chili shrimp'],
    ['カレーライス', 2, 'Curry rice'], ['オムライス', 2, 'Omurice', P + 'omurice-by-taimeiken.jpg'], ['親子丼', 2, 'Oyakodon'], ['肉じゃが', 2, 'Nikujaga'],
    ['うどん', 3, 'Udon'], ['豚骨ラーメン', 3, 'Tonkotsu ramen'], ['湯豆腐', 3, 'Yudofu'], ['鶏の水炊き', 3, 'Chicken mizutaki'],
    ['寿司', 4, 'Sushi'], ['海鮮丼', 4, 'Seafood rice bowl'], ['焼き魚定食', 4, 'Grilled fish set'], ['うな丼', 4, 'Unadon', P + 'unadon-in-hong-kong.jpg'],
  ] },
  MX: { lang: 'es', dishes: [
    ['Enchiladas verdes', 0, 'Green enchiladas'], ['Pozole verde', 0, 'Green pozole'], ['Chiles rellenos', 0, 'Stuffed poblano peppers'], ['Ensalada de nopales', 0, 'Cactus salad'],
    ['Tacos al pastor', 1, 'Al pastor tacos'], ['Pozole rojo', 1, 'Red pozole'], ['Birria', 1, 'Birria'], ['Chilaquiles rojos', 1, 'Red chilaquiles'],
    ['Tamales', 2, 'Tamales'], ['Quesadillas', 2, 'Quesadillas'], ['Sopa de elote', 2, 'Corn soup'], ['Arroz con pollo', 2, 'Chicken and rice'],
    ['Caldo de pollo', 3, 'Chicken broth'], ['Pozole blanco', 3, 'White pozole'], ['Tacos de pescado', 3, 'Fish tacos'], ['Pescado al mojo de ajo', 3, 'Garlic fish'],
    ['Mole negro', 4, 'Black mole'], ['Frijoles charros', 4, 'Charro beans'], ['Aguachile', 4, 'Aguachile'], ['Coctel de camarón', 4, 'Shrimp cocktail'],
  ] },
  ES: { lang: 'es', dishes: [
    ['Merluza en salsa verde', 0, 'Hake in green sauce'], ['Menestra de verduras', 0, 'Vegetable stew'], ['Pimientos de Padrón', 0, 'Padrón peppers'], ['Ensalada mixta', 0, 'Mixed salad'],
    ['Salmorejo', 1, 'Salmorejo'], ['Patatas bravas', 1, 'Patatas bravas'], ['Chorizo a la sidra', 1, 'Chorizo in cider'], ['Pisto manchego', 1, 'Pisto'],
    ['Paella valenciana', 2, 'Valencian paella'], ['Tortilla de patatas', 2, 'Spanish omelette'], ['Croquetas', 2, 'Croquettes'], ['Fabada asturiana', 2, 'Asturian bean stew'],
    ['Gambas al ajillo', 3, 'Garlic prawns'], ['Sopa de ajo', 3, 'Garlic soup'], ['Bacalao al pil pil', 3, 'Cod pil pil'], ['Ajoblanco', 3, 'Ajoblanco'],
    ['Arroz negro', 4, 'Black rice'], ['Chipirones en su tinta', 4, 'Squid in ink'], ['Pulpo a la gallega', 4, 'Galician octopus'], ['Sardinas a la plancha', 4, 'Grilled sardines'],
  ] },
  BR: { lang: 'pt', dishes: [
    ['Frango com quiabo', 0, 'Chicken with okra'], ['Caldo verde', 0, 'Kale soup'], ['Salada de palmito', 0, 'Heart of palm salad'], ['Arroz com brócolis', 0, 'Broccoli rice'],
    ['Picanha na brasa', 1, 'Grilled picanha'], ['Moqueca', 1, 'Moqueca'], ['Linguiça acebolada', 1, 'Sausage with onions'], ['Frango à parmegiana', 1, 'Chicken parmigiana'],
    ['Galinhada', 2, 'Chicken and saffron rice'], ['Bobó de camarão', 2, 'Shrimp bobó'], ['Escondidinho', 2, 'Escondidinho'], ['Strogonoff de frango', 2, 'Chicken stroganoff'],
    ['Peixe ao alho e óleo', 3, 'Garlic fish'], ['Tapioca', 3, 'Tapioca crepe'], ['Caldo de mandioca', 3, 'Cassava soup'], ['Canja de galinha', 3, 'Chicken rice soup'],
    ['Feijoada', 4, 'Feijoada'], ['Bacalhoada', 4, 'Salt cod bake'], ['Caldinho de feijão', 4, 'Black bean soup'], ['Peixe assado', 4, 'Roast fish'],
  ] },
  ID: { lang: 'id', dishes: [
    ['Sayur asem', 0, 'Sour vegetable soup'], ['Gado-gado', 0, 'Gado-gado'], ['Karedok', 0, 'Karedok'], ['Capcay', 0, 'Stir-fried vegetables'],
    ['Ayam balado', 1, 'Chili chicken'], ['Ayam geprek', 1, 'Smashed fried chicken'], ['Rendang', 1, 'Rendang'], ['Seblak', 1, 'Seblak'],
    ['Nasi kuning', 2, 'Turmeric rice'], ['Soto ayam', 2, 'Chicken soto'], ['Opor ayam', 2, 'Chicken in coconut milk'], ['Kari ayam', 2, 'Chicken curry'],
    ['Bakso', 3, 'Meatball soup'], ['Bubur ayam', 3, 'Chicken porridge'], ['Nasi uduk', 3, 'Coconut rice'], ['Soto Betawi', 3, 'Betawi soto'],
    ['Rawon', 4, 'Black beef soup'], ['Cumi hitam', 4, 'Squid in ink'], ['Ikan bakar', 4, 'Grilled fish'], ['Nasi goreng', 4, 'Fried rice'],
  ] },
  GLOBAL: { lang: 'en', dishes: [
    ['Pesto pasta', 0], ['Green curry', 0], ['Greek salad', 0], ['Veggie stir-fry', 0],
    ['Pepperoni pizza', 1], ['Chili con carne', 1], ['Spicy wings', 1], ['Tomato pasta', 1],
    ['Mac and cheese', 2], ['Chicken pot pie', 2], ['Butternut squash soup', 2], ['Honey garlic chicken', 2],
    ['Clam chowder', 3], ['Fettuccine Alfredo', 3], ['Chicken noodle soup', 3], ['Garlic shrimp', 3],
    ['Sushi', 4], ['Grilled salmon', 4], ['Squid ink pasta', 4], ['Fish and chips', 4],
  ] },
};

const TZ = { 'Asia/Seoul': 'KR', 'Asia/Tokyo': 'JP', 'America/Mexico_City': 'MX', 'Europe/Madrid': 'ES', 'America/Sao_Paulo': 'BR', 'Asia/Jakarta': 'ID' };
const LANG_CC = { ko: 'KR', ja: 'JP', id: 'ID' };

// 위치를 못 받을 때: 브라우저 언어의 지역 → 시간대 → 언어 기본값
export function guessCountry() {
  const [lang, region] = (navigator.language || 'en').split('-');
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch {}
  return (region || '').toUpperCase() || TZ[tz] || LANG_CC[lang] || '';
}

export const poolFor = cc => POOLS[cc] || POOLS.GLOBAL;
