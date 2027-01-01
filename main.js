{
const $ = s => document.querySelector(s), ext = 'target="_blank" rel="noopener"';
$('#feat').innerHTML = FEATURED.map(p => `<a href="${STORE}/items/${p.id}" ${ext}><span class="ph"><img loading="lazy" src="${PHOTO}${p.photo}" alt="" style="object-position:${p.pos}"></span><span class="nm">${p.name.replace(/\|/g, '<wbr>')}</span><span class="tx">${p.text}</span><span class="sp">${p.spec.split('|').map(t => `<span class="nb">${t}</span>`).join('<wbr>')}</span><span class="pr"><span><b>${p.price.toLocaleString('ja-JP')}</b>円<small>税込</small></span><em>ストアで見る</em></span></a>`).join('');
$('#wall').innerHTML = KIITO.map(p => `<a href="${STORE}/items/${p.id}" ${ext} aria-label="キイトストール2nd ${p.name}の商品ページ"><img loading="lazy" src="${PHOTO}${p.photo}" alt=""><span>${p.name}<i aria-hidden="true">→</i></span></a>`).join('');
$('#kiito-price').textContent = KIITO_PRICE.toLocaleString('ja-JP');
document.querySelectorAll('[data-p]').forEach(e => { const p = FEATURED.find(x => x.id === e.dataset.p); e.textContent = (p ? p.price : KIITO_PRICE).toLocaleString('ja-JP'); });
$('#kinds').innerHTML = KINDS.map(k => `<li><a href="${STORE}/categories/${k[1]}" ${ext}>${k[0]}</a></li>`).join('');

// ---- 絣の文様。点があるところは true ----
// 日本：亀甲に花菱
const kikko = (x, y) => {
  const S = 62, w = S * Math.sqrt(3), h = S * 3;
  const near = (ox, oy) => { const a = ((x - ox) % w + w * 1.5) % w - w / 2, b = ((y - oy) % h + h * 1.5) % h - h / 2; return [a, b]; };
  const hex = ([a, b]) => Math.max(Math.abs(a), Math.abs(a) * .5 + Math.abs(b) * .866) / (w / 2);
  const p = near(0, 0), q = near(w / 2, h / 2), c = hex(p) < hex(q) ? p : q, d = hex(c);
  if (d > .9 || (d > .7 && d < .78)) return true;
  const r = Math.hypot(...c) / S, t = Math.atan2(c[1], c[0]);
  return r < .1 || (r > .15 && r < .5 * Math.abs(Math.cos(2 * t)) ** .6);
};
// ヨーロッパ：ダマスク
const el = (x, y, cx, cy, a, b, deg) => { const t = deg * Math.PI / 180, dx = x - cx, dy = y - cy, u = dx * Math.cos(t) + dy * Math.sin(t), v = dy * Math.cos(t) - dx * Math.sin(t); return (u / a) ** 2 + (v / b) ** 2 < 1; };
const damask = (x, y) => {
  const W = 200, H = 300;
  const near = (ox, oy) => [((x - ox) % W + W * 1.5) % W - W / 2, ((y - oy) % H + H * 1.5) % H - H / 2];
  let p = near(0, 0), lim = v => W / 2 * (1 + Math.cos(2 * Math.PI * v / H)) / 2;
  if (Math.abs(p[0]) > lim(p[1])) p = near(W / 2, H / 2);
  const a = Math.abs(p[0]), b = p[1], e = lim(b) - a;
  if (e < 5 || (e > 10 && e < 13.5 && Math.abs(b) < 104)) return true;
  // ざくろの実（輪郭と、中の粒）
  if (el(a, b, 0, 0, 39, 36, 0)) return !el(a, b, 0, -3, 17, 29, 0) || (el(a, b, 0, -3, 12, 24, 0) && Math.round((a + b + 500) / 7.5) % 2 === 0 && Math.round((a - b + 500) / 7.5) % 2 === 0);
  // 冠、両わきの渦、下の茎
  if (b < -32 && b > -58 && a < 7 + (-b - 32) * .5 && !(b < -44 && Math.abs(a - 9) < 3.5)) return true;
  const ring = (cx, cy, r, t) => Math.abs(Math.hypot(a - cx, b - cy) - r) < t;
  if (ring(25, 52, 13, 2.8) && !(a < 20 && b > 50)) return true;
  if (el(a, b, 25, 52, 4.5, 4.5, 0)) return true;
  return (a < 3 && b > 34 && b < 88) || el(a, b, 0, 94, 8, 12, 0) || el(a, b, 10, 78, 4, 13, 140);
};
// 点を小さな十字で描く。色は「ルリカケス」と同じ瑠璃から紅へ
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
function paint(w, h, fn, g, color) {
  const c = document.createElement('canvas'), k = Math.min(devicePixelRatio || 1, 2); c.width = w * k; c.height = h * k;
  const x = c.getContext('2d'); x.scale(k, k);
  for (let j = 0; j * g < h; j++) for (let i = 0; i * g < w; i++) {
    const px = i * g + g / 2, py = j * g + g / 2; if (!fn(px - w / 2, py - h / 2)) continue;
    x.fillStyle = color(px / w, py / h, i, j);
    x.fillRect(px - g * .42, py - g * .15, g * .84, g * .3); x.fillRect(px - g * .15, py - g * .42, g * .3, g * .84);
  }
  return c;
}
const silk = (u, v, i, j) => { const t = Math.max(0, Math.min(1, (u * .8 + v * .5 - .45) * 1.5)), n = ((i * 7 + j * 13) % 5) / 16; return `rgb(${mix(mix([196, 220, 255], [255, 128, 116], t), [255, 255, 255], n)})`; };

// 工程の図：同じ柄が、図案→締め→染め→織りで変わっていく様子
function steps() {
  document.querySelectorAll('.steps canvas').forEach((c, n) => {
    const W = c.clientWidth, k = Math.min(devicePixelRatio || 1, 2), N = 34, g = W / N; c.width = c.height = W * k;
    const x = c.getContext('2d'); x.scale(k, k);
    const on = (i, j) => kikko((i - N / 2 + .5) * 5.2, (j - N / 2 + .5) * 5.2);
    const R = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
    R(['#fbfbf8', '#e4e3df', '#e4e3df', '#122f78'][n], 0, 0, W, W);
    if (n === 0) for (let i = 0; i <= N; i++) { const t = i % 5 ? .5 : 1.1; R('#b9c6e4', i * g, 0, t, W); R('#b9c6e4', 0, i * g, W, t); }
    for (let i = 0; i < N; i++) {
      const sh = n === 2 ? Math.sin(i * 2.4) * g * .5 : 0;
      if (n === 1) R(i % 2 ? '#fff' : '#f7f6f2', i * g + g * .1, 0, g * .8, W);
      if (n === 2) R(i % 2 ? '#1d4cb5' : '#173f9c', i * g + g * .12, 0, g * .76, W);
      for (let j = 0; j < N; j++) {
        const a = i * g, b = j * g;
        if (n === 3) { R((i + j) % 2 ? '#1b48ad' : '#163b93', a + g * .06, b + g * .06, g * .88, g * .88); if (on(i, j)) { R('#fff', a, b + g * .32, g, g * .36); R('#fff', a + g * .32, b, g * .36, g); } continue; }
        if (!on(i, j)) continue;
        if (n === 0) R('#14193a', a + g * .14, b + g * .14, g * .78, g * .78);
        if (n === 1) { R('#c23a44', a, b + g * .12, g, g * .3); R('#a22c38', a, b + g * .56, g, g * .3); }
        if (n === 2) R('#fff', a + g * .12, b + sh + g * .05, g * .76, g * .9);
      }
    }
  });
}

const cv = $('#weave'), cx = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion:reduce)');
let A, B, M, N, w, h, raf = 0, seen = false, lastW = 0;
function size() {
  w = cv.clientWidth; h = cv.clientHeight; if (!w || (w + 'x' + h === lastW && A)) return; lastW = w + 'x' + h;
  const k = Math.min(devicePixelRatio || 1, 2), g = w < 600 ? 4 : 5; cv.width = w * k; cv.height = h * k;
  A = paint(w, h, kikko, g, silk); B = paint(w, h, damask, g, silk);
  // 境目は、二つの文様の点を混ぜながら入れ替える。M＝新しい柄を見せる点、N＝前の柄を見せる点
  G = g; D = g * 30; const r = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
  [M, N] = [1, 0].map(s => { const c = document.createElement('canvas'); c.width = cv.width; c.height = D * k; const m = c.getContext('2d'); m.scale(k, k);
    for (let j = 0; j < 30; j++) for (let i = 0; i * g < w; i++) if ((r(i, j) > (j + .5) / 30) == s) m.fillRect(i * g, j * g, g, g); return c; });
  T1 = document.createElement('canvas'); T1.width = cv.width; T1.height = D * k;
  draw(performance.now());
}
let G, D, T1;
const HOLD = 2600, WEAVE = 6500;
function draw(now) {
  const k = cv.width / w, T = HOLD + WEAVE, n = Math.floor(now / T), s = now % T;
  let [from, to] = n % 2 ? [B, A] : [A, B], y = Math.max(0, (s - HOLD) / WEAVE) * (h + D) - D;
  if (still.matches) { from = A; to = B; y = (h - D) / 2; }
  const W = cv.width, Y = Math.round(y / G) * G * k, E = Y + D * k; cx.clearRect(0, 0, W, cv.height);
  const part = (img, a, b) => { a = Math.max(0, a); b = Math.min(cv.height, b); if (b > a) cx.drawImage(img, 0, a, W, b - a, 0, a, W, b - a); };
  part(to, 0, Y); part(from, E, cv.height);
  const t = T1.getContext('2d');
  for (const [img, m] of [[to, M], [from, N]]) {
    t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, W, D * k); t.drawImage(img, 0, -Y);
    t.globalCompositeOperation = 'destination-in'; t.drawImage(m, 0, 0); cx.drawImage(T1, 0, Y);
  }
}
const loop = t => { draw(t); raf = seen && !still.matches ? requestAnimationFrame(loop) : 0; };
new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && !raf && A) raf = requestAnimationFrame(loop); }).observe(cv);

function back() {
  document.querySelectorAll('.damask').forEach(d => {
    const W = d.clientWidth, H = d.clientHeight; if (!W) return; const c = paint(W, H, damask, 5, () => d.dataset.ink);
    d.width = c.width; d.height = c.height; d.getContext('2d').drawImage(c, 0, 0);
  });
}
// 金糸の帯：左の亀甲が、右へ向かってダマスクに変わる
function obi() {
  document.querySelectorAll('.obi').forEach(d => {
    const W = d.clientWidth, H = d.clientHeight, r = (x, y) => { const v = Math.sin(x * 12.7 + y * 31.1) * 43758.5; return v - Math.floor(v); };
    const fn = (x, y) => (x / W * 2.6 + .5 > r(x, y) ? damask : kikko)(x * 2, y * 2);
    const c = paint(W, H, fn, 3, (u, v, i) => `rgb(${mix([122, 92, 44], [240, 216, 156], (Math.sin(i / 26) + 1) / 2)})`);
    d.width = c.width; d.height = c.height; d.getContext('2d').drawImage(c, 0, 0);
  });
}
// 房（ふさ）
function fringe() {
  const s = $('.fringe'), W = s.clientWidth, n = Math.round(W / 15); s.setAttribute('viewBox', `0 0 ${W} 74`);
  let o = ''; for (let i = 0; i < n; i++) { const x = (i + .5) * W / n, r = Math.sin(i * 12.9) * 6, l = 50 + Math.sin(i * 5.3) * 12, t = Math.max(0, Math.min(1, (i / n - .35) * 1.6));
    const d = `M${x} 0C${x + r} ${l * .35} ${x - r} ${l * .65} ${x + r * .7} ${l}`, c = mix([33, 84, 190], [205, 62, 70], t);
    o += `<path d="${d}" stroke="rgb(${c})" stroke-width="3.4"/><path d="${d}" stroke="rgb(${mix(c, [255, 255, 255], .45)})" stroke-width="1.2" stroke-dasharray="2.5 3"/><path d="M${x + r * .7} ${l}l-2 8m2-8l2.5 7" stroke="rgb(${c})" stroke-width="1.2"/>`; }
  s.innerHTML = o;
}
let timer; const all = () => { size(); back(); obi(); fringe(); steps(); };
// 絵の大きさが本当に変わったときだけ描き直す（スマホの住所欄の出入りでは描き直さない）
let vw = innerWidth; addEventListener('resize', () => { if (innerWidth === vw && cv.clientWidth + 'x' + cv.clientHeight === lastW) return; vw = innerWidth; clearTimeout(timer); timer = setTimeout(() => { A = null; all(); }, 200); });
all();
const m = $('.menu'); m.addEventListener('click', e => { if (e.target.closest('a')) m.open = false; });
}
