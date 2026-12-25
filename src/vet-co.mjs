// Vệt phấn quét trên giấy: nhiều sợi cọ song song, đầu cuối so le. Chỉ chạy lúc build.
const TONG = {
  kem: ["#f7e3cf", "#fff3e4", "#ecd2b8"],
  nen: ["#e6b894", "#f0c9a8", "#d8a47d"],
  mat: ["#a9785f", "#c79a7e", "#8d5d48", "#e3bfa0"],
  ma: ["#ee8a9d", "#f6a9b4", "#e06f88"],
  toc: ["#5b3a34", "#75504a", "#46292a"],
  son: ["#a3245f", "#bf3d74", "#861a4b"],
  phan: ["#f7cfd2", "#fde6e3", "#efb9c0"],
};
const r = (n) => Math.round(n * 10) / 10;

/** Các sợi của một vệt từ x0 tới x1, cao 48. */
function soi(x0, x1, tong, giong) {
  let s = giong;
  const ran = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const mau = TONG[tong];
  let d = `<path d="M${r(x0 + 16)} 24L${r(x1 - 22)} 24" stroke="${mau[0]}" stroke-width="33" stroke-linecap="butt" opacity=".62"/>`;
  for (let i = 0; i < 34; i++) {
    const k = i / 33;
    const y = 5 + k * 38;
    const giua = 1 - Math.abs(k - 0.5) * 2;
    const a = x0 + ran() * 9 + (1 - giua) * 8;
    const b = x1 - ran() ** 2 * 34 - (1 - giua) * 10;
    const c = 1.5 - ran() * 3;
    d += `<path d="M${r(a)} ${r(y)}C${r(a + (b - a) * 0.3)} ${r(y - 1.6 + c)} ${r(a + (b - a) * 0.7)} ${r(y + 1.6 + c)} ${r(b)} ${r(y + c)}" stroke="${mau[Math.floor(ran() * mau.length)]}" stroke-width="${r(1.9 + ran() * 2.4)}" opacity="${r(0.6 + ran() * 0.4)}"/>`;
  }
  return `<g fill="none" stroke-linecap="round">${d}</g>`;
}
/** Vệt trên thước 180 phút (mỗi phút 5 đơn vị). bat: phút bắt đầu, dai: số phút. */
export const vetCo = (bat, dai, tong) =>
  `<svg viewBox="0 0 900 48" preserveAspectRatio="none" aria-hidden="true" focusable="false">${soi(bat * 5 + 4, (bat + dai) * 5 - 4, tong, bat * 97 + dai * 31 + 11)}</svg>`;
/** Vệt thử màu ngắn cho từng gói trang điểm. */
export const vetThu = (tong, giong) => `<svg viewBox="0 0 210 48" aria-hidden="true" focusable="false">${soi(4, 206, tong, giong)}</svg>`;
/** Chùm lông cọ, gốc ở (0,0), xòe lên trên. */
export function longCo(n = 64) {
  let s = 91;
  const ran = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const mau = ["#7b4a3f", "#91594b", "#a96e5d", "#c48c78", "#e2b3a0"];
  return Array.from({ length: n }, (_, i) => {
    const k = (i / (n - 1)) * 2 - 1;
    const cao = 118 - 34 * k * k - ran() * 6;
    const than = `M${r(k * 19)} 0C${r(k * 32)} ${r(-cao * 0.4)} ${r(k * 46)} ${r(-cao * 0.62)} ${r(k * 40)} ${r(-cao)}`;
    const day = r(1.8 + ran() * 1.6);
    return `<path d="${than}" stroke="${mau[Math.floor(ran() * 5)]}" stroke-width="${day}"/><path d="${than}" stroke="#e27a92" stroke-width="${day}" opacity=".85" pathLength="100" stroke-dasharray="0 ${r(68 + ran() * 14)} 100"/>`;
  }).join("");
}
