// ストールの一覧。値段・商品が変わったら、このファイルだけ直せばよい。
// id = ストアの商品ページの番号（…/items/ の後ろ）  photo = photo フォルダの中の写真の名前  pos = 写真の見せる位置  zoom = 布へ寄る倍率  white = 白い背景を地色になじませる  name の | は折り返してよい所
const STORE = 'https://rencontre-shuen.stores.jp';
const PHOTO = 'photo/';
const FEATURED = [
  { id:'566150a03bcba93a4700b86e', name:'AMAMIストール・|ルリカケス', price:38500, photo:'93959c82ccbbaa4c1039.jpeg', pos:'30% 50%', white:1, text:'世界で奄美にだけすむ鳥、ルリカケスの瑠璃色をぼかし染めに。国民文化祭かごしま2015の記念商品として生まれました。' },
  { id:'6878586f73db3d13f8e13764', name:'PREMIUM絣ストール|　流華', price:154000, photo:'d2fbc9825c3364591ea4.jpg', pos:'50% 40%', text:'秀円の夏大島に使う駒糸を地糸に。草花の絣が黒のなかで静かに光ります。' },
  { id:'687844753d43e474447b78d1', name:'PREMIUM絣ストール|　オーロラ', price:132000, photo:'f8a3cfa04efb99ba28fc.jpg', pos:'50% 75%', zoom:1.3, text:'濃淡の面が重なり合う、現代的な絣。ドレープのたびに表情が変わります。' },
  { id:'663460fd53ebeb3c523ccf7e', name:'亀甲平ゴールド・|ストール', price:33000, photo:'dc5a4108ad06b0267576.jpg', pos:'50% 75%', zoom:1.3, text:'平織では出せない亀甲の地模様を浮かび上がらせ、経糸と緯糸に金のラメ糸を織り込みました。' },
  { id:'5e3c1a94c78a533ec5d67a8b', name:'SAKURAZIMA|セブンストール2nd', price:19800, photo:'fe48506654a4e5515d7f.jpeg', pos:'50% 50%', white:1, text:'朝から夕べまで、一日に七回ほど色を変えるという桜島。その七色を一枚に。' },
  { id:'5450a1e43cd482bab60006e9', name:'黒サツマストール・|ブルー', price:15400, photo:'97c0fa70db7b3498b534.jpeg', pos:'50% 50%', white:1, text:'鹿児島を象徴する黒の絹糸に、彩りの糸を合わせて。ミニ畳紙に包んでお届けします。' }
];
const KIITO_PRICE = 13200;
const KIITO = [
  { id:'559be31cbfe24caa1a001798', name:'オレンジイエロー', photo:'ea92a14a47c072f746c1.jpg' },
  { id:'559be7163cd4824acb00295d', name:'アプリコット', photo:'45c3021d9541db94375e.jpg' },
  { id:'5b3ce8dca6e6ee5f25000274', name:'ピンク', photo:'ba085b4658104201c553.jpg' },
  { id:'68761ede31cf6471350bd879', name:'パープル', photo:'b60c7996e50b9e530093.jpg' },
  { id:'559bd8192b34922a6d001838', name:'スカイブルー', photo:'a938cc16d76c0641e853.jpg' },
  { id:'559bdfae2b3492ec26001701', name:'ミントグリーン', photo:'c70d00e2526bfca8b9c4.jpg' },
  { id:'68761fd09b4c196bed24eaac', name:'グレー', photo:'6fe04f7e6f2845a0ad56.jpg' },
  { id:'687620327656e20060b04e7b', name:'ベージュ', top:'-20%', photo:'9db70a782d9593276d6c.jpg' }
];
const KINDS = [
  ['PREMIUMシリーズ','6878460aea1c923ec837c60f'],['大島紬ストール','5438efbbbfe24c5e830010f7'],['亀甲平ストール','5652dd2cbe6be3ae4f00ff03'],
  ['デザインストール','5887836e00d331ddf10040fe'],['スラブストール','55a508ceef3377ba47001e82'],['黒サツマストール','52e682ae3e7a4a915a000148'],
  ['キイトストール','556c57bd391bb33e75001e0e'],['秀円シルクマスク','5ea94f85bd2178557500307d']
];
