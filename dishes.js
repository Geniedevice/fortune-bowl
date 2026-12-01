// 나라별 저녁 메뉴. [현지 이름, 오행(0木 1火 2土 3金 4水), 영어 이름, 사진(assets/)]
// 오행 짝: 木 푸른·신맛, 火 붉은·쓴맛, 土 노란·단맛, 金 하얀·알싸한 맛, 水 검은·짠맛(바다)
const P = new URL('assets/', import.meta.url).href;   // 어느 폴더의 페이지에서 불러도 같은 사진
export const POOLS = {
  KR: { lang: 'ko', dishes: [
    ['쌈밥 정식', 0, 'Ssambap set', P + 'korean-food-bibim-ssambap-ingredient-01.jpg'],
    ['산채비빔밥', 0, 'Mountain-greens bibimbap', P + 'sanchae-bibimbap-in-homemade-style.jpg'],
    ['물냉면', 0, 'Cold buckwheat noodles', P + 'mul-naengmyeon.jpg'],
    ['부추전', 0, 'Chive pancake', P + 'buchujeon-garlic-chive-pancake.jpg'],
    ['해물파전', 0, 'Seafood scallion pancake', P + 'haemul-pajeon.jpg'],
    ['열무비빔밥', 0, 'Young-radish bibimbap', P + 'yeolmu-bibimbap.jpg'],
    ['김치찌개', 1, 'Kimchi stew', P + 'korean-stew-kimchi-jjigae-01.jpg'],
    ['떡볶이', 1, 'Tteokbokki', P + 'korean-snacks-tteokbokki-06.jpg'],
    ['제육볶음', 1, 'Spicy pork stir-fry', P + 'jeyuk-bokkeum-2.jpg'],
    ['짬뽕', 1, 'Jjamppong', P + 'korean-seafood-soup-jjamppong.jpg'],
    ['낙지볶음', 1, 'Spicy octopus stir-fry', P + 'nakji-bokkeum.jpg'],
    ['육개장', 1, 'Spicy beef soup', P + 'yukgaejang.jpg'],
    ['카레라이스', 2, 'Curry rice', P + 'korean-curry-rice.jpg'],
    ['오므라이스', 2, 'Omurice', P + 'omurice-by-taimeiken.jpg'],
    ['호박죽', 2, 'Pumpkin porridge', P + 'korean-pumpkin-porridge-hobakjuk.jpg'],
    ['계란말이 백반', 2, 'Rolled omelette set', P + 'gyeran-mari-korean-rolled-omelette.jpg'],
    ['된장찌개', 2, 'Soybean paste stew', P + 'doenjang-jjigae.jpg'],
    ['돈가스', 2, 'Pork cutlet', P + 'donkkaseu.jpg'],
    ['설렁탕', 3, 'Ox bone soup', P + 'ox-bone-soup-seolleongtang.jpg'],
    ['닭백숙', 3, 'Whole chicken soup', P + 'dalgi-yaksutang-baeksuk.jpg'],
    ['칼국수', 3, 'Knife-cut noodle soup', P + 'korean-noodle-kalguksu-01.jpg'],
    ['보쌈', 3, 'Bossam', P + 'korean-food-bossam-02.jpg'],
    ['콩국수', 3, 'Cold soy-milk noodles', P + 'kongguksu.jpg'],
    ['쌀국수', 3, 'Rice noodle soup', P + 'ssalguksu-pho.jpg'],
    ['짜장면', 4, 'Jajangmyeon', P + 'korean-black-bean-noodle-dish-jaengban-jajangmyeon.jpg'],
    ['미역국 백반', 4, 'Seaweed soup set', P + 'korean-soup-miyeokguk-01.jpg'],
    ['장어덮밥', 4, 'Eel rice bowl', P + 'unadon-in-hong-kong.jpg'],
    ['김밥', 4, 'Gimbap', P + 'vegetable-gimbap.jpg'],
    ['전복죽', 4, 'Abalone porridge', P + 'jeonbokjuk.jpg'],
    ['흑임자죽', 4, 'Black sesame porridge', P + 'heugimjajuk.jpg'],
  ] },
  JP: { lang: 'ja', dishes: [
    ['冷やし中華', 0, 'Hiyashi chuka', P + 'hiyashi-chuka.jpg'], ['茶そば', 0, 'Green tea soba', P + 'cha-soba.jpg'], ['青椒肉絲', 0, 'Green pepper beef', P + 'chinjao-rosu.jpg'], ['野菜炒め定食', 0, 'Vegetable stir-fry set', P + 'yasai-itame.jpg'],
    ['麻婆豆腐', 1, 'Mapo tofu', P + 'mapo-tofu.jpg'], ['キムチ鍋', 1, 'Kimchi hot pot', P + 'kimchi-nabe.jpg'], ['担々麺', 1, 'Tantanmen', P + 'tantanmen.jpg'], ['エビチリ', 1, 'Chili shrimp', P + 'ebi-chili.jpg'],
    ['カレーライス', 2, 'Curry rice', P + 'japanese-curry-rice.jpg'], ['オムライス', 2, 'Omurice', P + 'omurice-by-taimeiken.jpg'], ['親子丼', 2, 'Oyakodon', P + 'oyakodon.jpg'], ['肉じゃが', 2, 'Nikujaga', P + 'nikujaga.jpg'],
    ['うどん', 3, 'Udon', P + 'udon.jpg'], ['豚骨ラーメン', 3, 'Tonkotsu ramen', P + 'tonkotsu-ramen.jpg'], ['湯豆腐', 3, 'Yudofu', P + 'yudofu.jpg'], ['鶏の水炊き', 3, 'Chicken mizutaki', P + 'mizutaki.jpg'],
    ['寿司', 4, 'Sushi', P + 'sushi.jpg'], ['海鮮丼', 4, 'Seafood rice bowl', P + 'kaisendon.jpg'], ['焼き魚定食', 4, 'Grilled fish set', P + 'yakizakana-teishoku.jpg'], ['うな丼', 4, 'Unadon', P + 'unadon-in-hong-kong.jpg'],
  ] },
  MX: { lang: 'es', dishes: [
    ['Enchiladas verdes', 0, 'Green enchiladas', P + 'enchiladas-verdes.jpg'], ['Pozole verde', 0, 'Green pozole', P + 'pozole-verde.jpg'], ['Chiles rellenos', 0, 'Stuffed poblano peppers', P + 'chiles-rellenos.jpg'], ['Ensalada de nopales', 0, 'Cactus salad', P + 'ensalada-de-nopales.jpg'],
    ['Tacos al pastor', 1, 'Al pastor tacos', P + 'tacos-al-pastor.jpg'], ['Pozole rojo', 1, 'Red pozole', P + 'pozole-rojo.jpg'], ['Birria', 1, 'Birria', P + 'birria.jpg'], ['Chilaquiles rojos', 1, 'Red chilaquiles', P + 'chilaquiles-rojos.jpg'],
    ['Tamales', 2, 'Tamales', P + 'tamales.jpg'], ['Quesadillas', 2, 'Quesadillas', P + 'quesadillas.jpg'], ['Sopa de elote', 2, 'Corn soup', P + 'sopa-de-elote.jpg'], ['Arroz con pollo', 2, 'Chicken and rice', P + 'arroz-con-pollo.jpg'],
    ['Caldo de pollo', 3, 'Chicken broth', P + 'caldo-de-pollo.jpg'], ['Pozole blanco', 3, 'White pozole', P + 'pozole-blanco.jpg'], ['Tacos de pescado', 3, 'Fish tacos', P + 'tacos-de-pescado.jpg'], ['Pescado al mojo de ajo', 3, 'Garlic fish', P + 'pescado-al-mojo-de-ajo.jpg'],
    ['Mole negro', 4, 'Black mole', P + 'mole-negro.jpg'], ['Frijoles charros', 4, 'Charro beans', P + 'frijoles-charros.jpg'], ['Aguachile', 4, 'Aguachile', P + 'aguachile.jpg'], ['Coctel de camarón', 4, 'Shrimp cocktail', P + 'coctel-de-camaron.jpg'],
  ] },
  ES: { lang: 'es', dishes: [
    ['Merluza en salsa verde', 0, 'Hake in green sauce', P + 'merluza-en-salsa-verde.jpg'], ['Menestra de verduras', 0, 'Vegetable stew', P + 'menestra-de-verduras.jpg'], ['Pimientos de Padrón', 0, 'Padrón peppers', P + 'pimientos-de-padron.jpg'], ['Ensalada mixta', 0, 'Mixed salad', P + 'ensalada-mixta.jpg'],
    ['Salmorejo', 1, 'Salmorejo', P + 'salmorejo.jpg'], ['Patatas bravas', 1, 'Patatas bravas', P + 'patatas-bravas.jpg'], ['Chorizo a la sidra', 1, 'Chorizo in cider', P + 'chorizo-a-la-sidra.jpg'], ['Pisto manchego', 1, 'Pisto', P + 'pisto-manchego.jpg'],
    ['Paella valenciana', 2, 'Valencian paella', P + 'paella-valenciana.jpg'], ['Tortilla de patatas', 2, 'Spanish omelette', P + 'tortilla-de-patatas.jpg'], ['Croquetas', 2, 'Croquettes', P + 'croquetas.jpg'], ['Fabada asturiana', 2, 'Asturian bean stew', P + 'fabada-asturiana.jpg'],
    ['Gambas al ajillo', 3, 'Garlic prawns', P + 'gambas-al-ajillo.jpg'], ['Sopa de ajo', 3, 'Garlic soup', P + 'sopa-de-ajo.jpg'], ['Bacalao al pil pil', 3, 'Cod pil pil', P + 'bacalao-al-pil-pil.jpg'], ['Ajoblanco', 3, 'Ajoblanco', P + 'ajoblanco.jpg'],
    ['Arroz negro', 4, 'Black rice', P + 'arroz-negro.jpg'], ['Chipirones en su tinta', 4, 'Squid in ink', P + 'chipirones-en-su-tinta.jpg'], ['Pulpo a la gallega', 4, 'Galician octopus', P + 'pulpo-a-la-gallega.jpg'], ['Sardinas a la plancha', 4, 'Grilled sardines', P + 'sardinas-a-la-plancha.jpg'],
  ] },
  BR: { lang: 'pt', dishes: [
    ['Caruru', 0, 'Okra and shrimp stew', P + 'caruru.jpg'], ['Caldo verde', 0, 'Kale soup', P + 'caldo-verde.jpg'], ['Salada de palmito', 0, 'Heart of palm salad', P + 'salada-de-palmito.jpg'], ['Pato no tucupi', 0, 'Duck in tucupi broth', P + 'pato-no-tucupi.jpg'],
    ['Picanha na brasa', 1, 'Grilled picanha', P + 'picanha-na-brasa.jpg'], ['Moqueca', 1, 'Moqueca', P + 'moqueca.jpg'], ['Acarajé', 1, 'Black-eyed pea fritters', P + 'acaraje.jpg'], ['Frango à parmegiana', 1, 'Chicken parmigiana', P + 'frango-a-parmegiana.jpg'],
    ['Galinhada', 2, 'Chicken and saffron rice', P + 'galinhada.jpg'], ['Bobó de camarão', 2, 'Shrimp bobó', P + 'bobo-de-camarao.jpg'], ['Escondidinho', 2, 'Escondidinho', P + 'escondidinho.jpg'], ['Strogonoff de frango', 2, 'Chicken stroganoff', P + 'strogonoff-de-frango.jpg'],
    ['Baião de dois', 3, 'Rice and beans with cheese', P + 'baiao-de-dois.jpg'], ['Tapioca', 3, 'Tapioca crepe', P + 'tapioca-crepe.jpg'], ['Mandioca frita', 3, 'Fried cassava', P + 'mandioca-frita.jpg'], ['Canja de galinha', 3, 'Chicken rice soup', P + 'canja-de-galinha.jpg'],
    ['Feijoada', 4, 'Feijoada', P + 'feijoada.jpg'], ['Bacalhoada', 4, 'Salt cod bake', P + 'bacalhoada.jpg'], ['Caldinho de feijão', 4, 'Black bean soup', P + 'caldinho-de-feijao.jpg'], ['Peixe assado', 4, 'Roast fish', P + 'peixe-assado.jpg'],
  ] },
  ID: { lang: 'id', dishes: [
    ['Sayur asem', 0, 'Sour vegetable soup', P + 'sayur-asem.jpg'], ['Gado-gado', 0, 'Gado-gado', P + 'gado-gado.jpg'], ['Karedok', 0, 'Karedok', P + 'karedok.jpg'], ['Capcay', 0, 'Stir-fried vegetables', P + 'capcay.jpg'],
    ['Ayam balado', 1, 'Chili chicken', P + 'ayam-balado.jpg'], ['Ayam geprek', 1, 'Smashed fried chicken', P + 'ayam-geprek.jpg'], ['Rendang', 1, 'Rendang', P + 'rendang.jpg'], ['Seblak', 1, 'Seblak', P + 'seblak.jpg'],
    ['Nasi kuning', 2, 'Turmeric rice', P + 'nasi-kuning.jpg'], ['Soto ayam', 2, 'Chicken soto', P + 'soto-ayam.jpg'], ['Opor ayam', 2, 'Chicken in coconut milk', P + 'opor-ayam.jpg'], ['Kari ayam', 2, 'Chicken curry', P + 'kari-ayam.jpg'],
    ['Bakso', 3, 'Meatball soup', P + 'bakso.jpg'], ['Bubur ayam', 3, 'Chicken porridge', P + 'bubur-ayam.jpg'], ['Nasi uduk', 3, 'Coconut rice', P + 'nasi-uduk.jpg'], ['Soto Betawi', 3, 'Betawi soto', P + 'soto-betawi.jpg'],
    ['Rawon', 4, 'Black beef soup', P + 'rawon.jpg'], ['Cumi hitam', 4, 'Squid in ink', P + 'cumi-hitam.jpg'], ['Ikan bakar', 4, 'Grilled fish', P + 'ikan-bakar.jpg'], ['Nasi goreng', 4, 'Fried rice', P + 'nasi-goreng.jpg'],
  ] },
  GLOBAL: { lang: 'en', dishes: [
    ['Pesto pasta', 0, null, P + 'pesto-pasta.jpg'], ['Green curry', 0, null, P + 'green-curry.jpg'], ['Greek salad', 0, null, P + 'greek-salad.jpg'], ['Veggie stir-fry', 0, null, P + 'yasai-itame.jpg'],
    ['Pepperoni pizza', 1, null, P + 'pepperoni-pizza.jpg'], ['Chili con carne', 1, null, P + 'chili-con-carne.jpg'], ['Spicy wings', 1, null, P + 'spicy-wings.jpg'], ['Tomato pasta', 1, null, P + 'tomato-pasta.jpg'],
    ['Mac and cheese', 2, null, P + 'mac-and-cheese.jpg'], ['Chicken pot pie', 2, null, P + 'chicken-pot-pie.jpg'], ['Butternut squash soup', 2, null, P + 'butternut-squash-soup.jpg'], ['Honey garlic chicken', 2, null, P + 'honey-garlic-chicken.jpg'],
    ['Clam chowder', 3, null, P + 'clam-chowder.jpg'], ['Fettuccine Alfredo', 3, null, P + 'fettuccine-alfredo.jpg'], ['Chicken noodle soup', 3, null, P + 'chicken-noodle-soup.jpg'], ['Garlic shrimp', 3, null, P + 'gambas-al-ajillo.jpg'],
    ['Sushi', 4, null, P + 'sushi.jpg'], ['Grilled salmon', 4, null, P + 'grilled-salmon.jpg'], ['Squid ink pasta', 4, null, P + 'squid-ink-pasta.jpg'], ['Fish and chips', 4, null, P + 'fish-and-chips.jpg'],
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
