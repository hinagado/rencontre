// ストールの一覧。値段・商品が変わったら、このファイルだけ直せばよい。
// spec = 素材と寸法（ストアの商品ページと品のタグで確かめたものだけ）
// id = ストアの商品ページの番号（…/items/ の後ろ）  photo = photo フォルダの中の写真の名前  pos = 写真の見せる位置  name の | は折り返してよい所
const STORE = 'https://rencontre-shuen.stores.jp';
const PHOTO = 'photo/';
const FEATURED = [
  { id:'566150a03bcba93a4700b86e', name:'AMAMIストール・|ルリカケス', price:38500, photo:'f_ruri.jpg', pos:'40% 50%', spec:'絹　|長さ200cm × 幅47cm', text:'世界で奄美にだけすむ鳥、ルリカケスの瑠璃色をぼかし染めに。国民文化祭かごしま2015の記念商品として生まれました。' },
  { id:'6878586f73db3d13f8e13764', name:'PREMIUM絣ストール|　流華', price:154000, photo:'f_ryuka.jpg', pos:'45% 62%', spec:'絹　|地糸に駒糸', text:'秀円のストールで最高級の品。柄の部分だけを染め分けた絣糸で、黒のなかに草花を織り出しました。' },
  { id:'687844753d43e474447b78d1', name:'PREMIUM絣ストール|　オーロラ', price:132000, photo:'s_aurora.jpg', pos:'50% 50%', spec:'絹　|地糸に駒糸', text:'濃淡の面が重なる、現代的な絣。流華と並ぶ最高級の品です。' },
  { id:'663460fd53ebeb3c523ccf7e', name:'亀甲平ゴールド・|ストール', price:33000, photo:'s_gold.jpg', pos:'50% 50%', spec:'絹・金ラメ糸　|200 × 47cm', text:'浮かび上がる亀甲の地模様に、金のラメ糸を織り込みました。' },
  { id:'5e3c1a94c78a533ec5d67a8b', name:'SAKURAZIMA|セブンストール2nd', price:19800, photo:'s_sakurajima.jpg', pos:'50% 50%', spec:'絹100%', text:'一日に七回ほど色を変えるという桜島。その七色を一枚に。' },
  { id:'5450a1e43cd482bab60006e9', name:'黒サツマストール・|ブルー', price:15400, photo:'s_kurosatsuma.jpg', pos:'50% 100%', spec:'絹100%　|174 × 29cm', text:'鹿児島を象徴する黒の絹糸に、彩りの糸を合わせました。' }
];
const KIITO_PRICE = 13200;
const KIITO = [
  { id:'559be31cbfe24caa1a001798', name:'オレンジイエロー', photo:'k_orange.jpg' },
  { id:'559be7163cd4824acb00295d', name:'アプリコット', photo:'k_apricot.jpg' },
  { id:'5b3ce8dca6e6ee5f25000274', name:'ピンク', photo:'k_pink.jpg' },
  { id:'68761ede31cf6471350bd879', name:'パープル', photo:'k_purple.jpg' },
  { id:'559bd8192b34922a6d001838', name:'スカイブルー', photo:'k_sky.jpg' },
  { id:'559bdfae2b3492ec26001701', name:'ミントグリーン', photo:'k_mint.jpg' },
  { id:'68761fd09b4c196bed24eaac', name:'グレー', photo:'k_gray.jpg' },
  { id:'687620327656e20060b04e7b', name:'ベージュ', photo:'k_beige.jpg' }
];
const KINDS = [
  ['PREMIUMシリーズ','6878460aea1c923ec837c60f'],['大島紬ストール','5438efbbbfe24c5e830010f7'],['亀甲平ストール','5652dd2cbe6be3ae4f00ff03'],
  ['デザインストール','5887836e00d331ddf10040fe'],['スラブストール','55a508ceef3377ba47001e82'],['黒サツマストール','52e682ae3e7a4a915a000148'],
  ['キイトストール','556c57bd391bb33e75001e0e'],['秀円シルクマスク','5ea94f85bd2178557500307d']
];
