// Hình bàn tay trái nhìn từ lưng, vẽ từ khung xương: mỗi ngón là một đường tâm cong nhẹ
// với bề ngang ở từng chỗ, ráp lại thành một nét viền duy nhất. Chỉ chạy lúc build.
const RAD = Math.PI / 180;
const r1 = (n) => Math.round(n * 10) / 10;
const add = (p, a, d) => [p[0] + Math.sin(a * RAD) * d, p[1] - Math.cos(a * RAD) * d];

/** Đường cong mềm đi qua mọi điểm (Catmull-Rom hướng tâm đổi sang Bezier). */
export function cong(pts, kin = false) {
  const n = pts.length;
  const at = (i) => (kin ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < (kin ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const L = (a, b) => Math.max(1e-3, Math.hypot(a[0] - b[0], a[1] - b[1]) ** 0.5);
    const [t1, t2, t3] = [L(p0, p1), L(p1, p2), L(p2, p3)];
    const c = [0, 1].map((k) => {
      const m1 = p2[k] - p1[k] + t2 * ((p1[k] - p0[k]) / t1 - (p2[k] - p0[k]) / (t1 + t2));
      const m2 = p2[k] - p1[k] + t2 * ((p3[k] - p2[k]) / t3 - (p3[k] - p1[k]) / (t2 + t3));
      return [p1[k] + (i || kin ? m1 : (p2[k] - p1[k])) / 3, p2[k] - (i < n - 2 || kin ? m2 : (p2[k] - p1[k])) / 3];
    });
    d += `C${r1(c[0][0])} ${r1(c[1][0])} ${r1(c[0][1])} ${r1(c[1][1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d + (kin ? "Z" : "");
}

/** goc: khớp bàn; huong: hướng ba đốt (độ, 0 là thẳng lên, dương là ngả về ngón cái); dot: dài ba đốt. */
export const NGON = {
  cai:   { goc: [472, 756], huong: [30, 25, 15],       dot: [74, 74, 114],   rong: 1.13 },
  tro:   { goc: [384, 566], huong: [6.5, 4, 0.5],      dot: [186, 118, 97],  rong: 0.97 },
  giua:  { goc: [314, 548], huong: [0.2, 0.2, -0.6],   dot: [201, 133, 103], rong: 1 },
  ap_ut: { goc: [244, 564], huong: [-6.2, -4.6, -1.5], dot: [190, 125, 99],  rong: 0.96 },
  ut:    { goc: [180, 610], huong: [-15, -11, -5],     dot: [156, 90, 84],   rong: 0.84 },
};

/** Một điểm trên đường tâm, k là vị trí theo đốt: 0 khớp bàn, 1 khớp giữa, 2 khớp cuối, 3 đầu ngón. */
function tam(f, k) {
  const i = Math.min(2, Math.floor(k));
  let p = f.goc;
  for (let j = 0; j < i; j++) p = add(p, f.huong[j], f.dot[j]);
  p = add(p, f.huong[i], f.dot[i] * (k - i));
  const g = f.huong;
  const h = k <= 0.5 ? g[0] : k <= 1.5 ? g[0] + (g[1] - g[0]) * (k - 0.5) : k <= 2.5 ? g[1] + (g[2] - g[1]) * (k - 1.5) : g[2];
  return { p, h };
}
const canh = (f, k, r, ben) => {
  const { p, h } = tam(f, k);
  return add(p, h + 90 * ben, r * f.rong);
};

// [vị trí theo đốt, nửa bề ngang]
const DAI = [[0.8, 32.6], [1, 33.4], [1.25, 31], [1.6, 29.2], [1.95, 29.6], [2.2, 28.4], [2.5, 26.6], [2.76, 23], [2.93, 14.6]];
const CAI = [[1.25, 32], [1.55, 31.8], [1.9, 33], [2.2, 31.8], [2.5, 29.6], [2.76, 25.4], [2.93, 16]];

/** Một bên của ngón, đi từ gốc lên đầu. Bắt đầu ở độ cao y để hai bên kẽ ngón bằng nhau. */
function ben(f, w, phia, y) {
  const p = w.map(([k, r]) => canh(f, k, r, phia));
  if (!y) return p;
  let k = 0.3;
  while (canh(f, k, 33.4, phia)[1] > y) k += 0.005;
  return [canh(f, k, 33.6, phia), ...p.filter((q) => q[1] < y - 26)];
}

export function banTay() {
  const { ut, ap_ut, giua, tro, cai } = NGON;
  const KE = { ut: 520, ap: 470, giua: 472 }; // đáy ba kẽ ngón
  const len = (f, w, y) => [...ben(f, w, -1, y), tam(f, 3).p];
  const xuong = (f, w, y) => ben(f, w, 1, y).reverse();
  const noi = [];
  const them = (f, w, trai, phai) => noi.push(...len(f, w, trai), ...xuong(f, w, phai));
  const day = (a, b, y) => [(canh(a, 0.55, 33.6, 1)[0] + canh(b, 0.55, 33.6, -1)[0]) / 2, y];
  them(ut, DAI, 560, KE.ut - 24);
  noi.push(day(ut, ap_ut, KE.ut));
  them(ap_ut, DAI, KE.ut - 24, KE.ap - 24);
  noi.push(day(ap_ut, giua, KE.ap));
  them(giua, DAI, KE.ap - 24, KE.giua - 24);
  noi.push(day(giua, tro, KE.giua));
  them(tro, DAI, KE.giua - 24, 520);
  noi.push([419, 590], [421, 634], [429, 670], [444, 691], [463, 688]);
  noi.push(...len(cai, CAI), ...xuong(cai, CAI));
  const diem = [[204, 1100], [202, 1010], [183, 910], [156, 810], [136, 710], [128, 630], ...noi, [525, 752], [512, 800], [486, 862], [446, 950], [426, 1030], [420, 1100]];
  return { vien: cong(diem), diem };
}

const DAI4 = ["tro", "giua", "ap_ut", "ut"];
const DAT = { cai: 2.43, tro: 2.44, giua: 2.44, ap_ut: 2.44, ut: 2.42 }; // chân móng nằm ở đâu trên đốt cuối

/** Chỗ đặt móng chuẩn (xem ve-mong.mjs) lên từng ngón. Móng ngón cái hơi quay ra mép ngoài. */
export const CHO_MONG = Object.fromEntries(
  Object.keys(NGON).map((id) => {
    const f = NGON[id];
    const { p, h } = tam(f, DAT[id]);
    const [x, y] = id === "cai" ? add(p, h + 90, 2.5) : p;
    return [id, `translate(${r1(x)} ${r1(y)}) rotate(${r1(h)}) scale(${id === "cai" ? "1.08 1.13" : f.rong})`];
  }),
);

const truc = (id, a, b, lech) => cong(Array.from({ length: 5 }, (_, i) => add(tam(NGON[id], a + ((b - a) * i) / 4).p, 90, lech)));
const dom = (id, k, rx, ry, mo) => {
  const { p, h } = tam(NGON[id], k);
  return `<ellipse transform="translate(${r1(p[0])} ${r1(p[1])}) rotate(${r1(h)})" rx="${rx}" ry="${ry}" opacity="${mo}"/>`;
};
/** Nếp gấp trên khớp: hai đầu nhọn, giữa hơi dày. */
const nep = (id, k, w, day, cg) => {
  const { p, h } = tam(NGON[id], k);
  const y = r1(-cg * 0.4);
  return `<path transform="translate(${r1(p[0])} ${r1(p[1])}) rotate(${r1(h)}) scale(${NGON[id].rong})" d="M${-w} ${y}Q0 ${cg} ${w} ${y}Q0 ${r1(cg + day)} ${-w} ${y}Z"/>`;
};
const moi = (f) => DAI4.map(f).join("");

/** Cả bàn tay chưa có móng. Màu lấy từ CSS: --da, --da-toi, --da-sang, --da-net, --da-hong. */
export function veTay() {
  const v = banTay().vien;
  const nhoe = (id, n) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="760" height="1160"><feGaussianBlur stdDeviation="${n}"/></filter>`;
  return `<defs><clipPath id="t-cat"><path d="${v}"/></clipPath>${nhoe("t-6", 6)}${nhoe("t-11", 11)}${nhoe("t-20", 20)}</defs>
<path class="bong-do" d="${v}" transform="translate(13 20)" filter="url(#t-11)"/>
<path class="da" d="${v}"/>
<g clip-path="url(#t-cat)">
<g class="da-hong" filter="url(#t-11)">${moi((i) => dom(i, 2.62, 26, 40, 0.6) + dom(i, 1, 24, 22, 0.36) + dom(i, 0.02, 34, 24, 0.18))}${dom("cai", 2.62, 30, 44, 0.6)}${dom("cai", 1.95, 26, 20, 0.3)}</g>
<path class="net-toi" d="${v}" stroke-width="30" transform="translate(-7 -3)" filter="url(#t-11)" opacity=".75"/>
<path class="net-toi" d="${v}" stroke-width="9" transform="translate(-2 -1)" filter="url(#t-6)" opacity=".7"/>
<g class="net-sang" filter="url(#t-6)">${moi((i) => `<path d="${truc(i, 1.15, 1.85, -9)}" stroke-width="11" opacity=".75"/><path d="${truc(i, 0.5, 0.9, -9)}" stroke-width="12" opacity=".6"/>`)}<path d="${truc("cai", 1.1, 1.8, -6)}" stroke-width="12" opacity=".7"/></g>
<path class="net-sang" d="M225 640Q250 760 285 940" stroke-width="60" filter="url(#t-20)" opacity=".55"/>
<g filter="url(#t-11)"><path class="net-toi" d="M212 640Q232 740 262 850M282 620Q288 730 300 850M352 622Q346 730 336 850" stroke-width="13" opacity=".28"/><path class="net-sang" d="M176 640Q202 750 244 860M246 600Q262 730 284 860M314 588Q316 730 318 860M382 600Q366 730 350 860" stroke-width="9" opacity=".5"/><path class="net-toi" d="M222 582Q240 592 262 580M292 564Q314 574 338 563M364 584Q386 592 404 580M160 628Q176 636 196 624" stroke-width="7" opacity=".55"/></g>
</g>
<path class="vien-da" d="${v}"/>
<g class="nep">${moi((i) => nep(i, 1.03, 15, 2.2, -7) + nep(i, 0.985, 19, 2.6, -2) + nep(i, 0.94, 14, 2.2, 5) + nep(i, 1.99, 13, 2, -3) + nep(i, 1.95, 9, 1.6, 3))}${nep("cai", 1.97, 17, 2.4, -5)}${nep("cai", 1.92, 20, 2.6, 0)}${nep("cai", 1.86, 14, 2.2, 6)}</g>`;
}
/** Nếp da ôm quanh chân móng, nằm dưới móng. */
export const NEP_MONG = `<path class="om-toi" d="M-24.2 -17C-24.4 -12 -24.3 -8 -24 -5C-23.4 6 -14 11.4 0 11.4S23.4 6 24 -5C24.3 -8 24.4 -12 24.2 -17"/><path class="om-sang" d="M-17 12.6C-12 15.4 -5 16.2 3 15.6"/>`;
