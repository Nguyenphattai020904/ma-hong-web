// Vẽ một cái móng bằng SVG. Dùng chung lúc build (Astro) và lúc khách bấm (trình duyệt).
// Khung của móng chuẩn: gốc ở chân móng, nửa bề ngang 22, trục y âm đi ra đầu ngón, đầu thịt ngón ở khoảng y = -57.

/** Dáng móng: [nửa ngang ở vai, y vai, hai điểm kéo, nửa ngang ở đầu, y đầu, độ vồng đầu]. Cùng số điểm nên biến dần qua nhau được. */
export const DANG = {
  tron:      [21.6, -46, 21.6, -60, 13, -69, 2, -69, 0],
  vuong_bo:  [21.8, -61, 21.8, -69.5, 19.6, -72, 12, -72.6, 1.2],
  bau:       [21, -46, 20.6, -66, 12, -82, 1.6, -82, 0],
  hanh_nhan: [20.6, -46, 19, -72, 9.4, -100, 1.6, -100, 0],
  thang:     [21, -50, 19.4, -66, 13.4, -90, 10, -101, 0.8],
  nhon:      [20.4, -44, 18, -70, 4.6, -104, 0.7, -117, 0],
};
const r = (n) => Math.round(n * 10) / 10;

/** Nét viền của dáng (nhận mảng số để vẽ được cả lúc đang biến dáng). */
export function vien([sw, sy, ax, ay, bx, by, tw, ty, v]) {
  const m = sy * 0.5;
  return `M-22 -5C-22 4 -13 9 0 9C13 9 22 4 22 -5C22.4 -14 ${r(sw + 0.5)} ${r(m)} ${r(sw)} ${r(sy)}C${r(ax)} ${r(ay)} ${r(bx)} ${r(by)} ${r(tw)} ${r(ty)}Q0 ${r(ty - v * 2)} ${r(-tw)} ${r(ty)}C${r(-bx)} ${r(by)} ${r(-ax)} ${r(ay)} ${r(-sw)} ${r(sy)}C${r(-sw - 0.5)} ${r(m)} -22.4 -14 -22 -5Z`;
}
/** Vệt bóng dài bên trái, ngắn dài theo dáng. */
export function bong([sw, sy, ax, ay, bx, by, tw, ty]) {
  const t = ty + 13;
  const x = -Math.min(sw * 0.62, Math.max(tw, bx * 0.55) * 0.82 + 3);
  return `M-14.6 -14C-13.4 -9.4 -9 -9.6 -8.6 -14C-8.2 ${r(sy * 0.7)} -8.8 ${r(sy)} ${r(x + 5.4)} ${r(t + 2)}C${r(x + 4.8)} ${r(t - 3.4)} ${r(x + 1)} ${r(t - 1.6)} ${r(x)} ${r(t + 3)}C-14.4 ${r(sy)} -15.4 ${r(sy * 0.7)} -14.6 -14Z`;
}

const doc = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const pha = (a, b, k) => "#" + doc(a).map((x, i) => Math.round(x + (doc(b)[i] - x) * k).toString(16).padStart(2, "0")).join("");
export const sang = (hex) => { const [R, G, B] = doc(hex); return (0.299 * R + 0.587 * G + 0.114 * B) / 255; };

// Dãy số cố định để hạt nhũ lần nào vẽ cũng nằm y chỗ cũ.
const hat = (() => {
  let s = 7;
  const ran = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 150 }, () => {
    const y = 6 - 122 * ran() ** 0.8;
    return [r(ran() * 44 - 22), r(y), r(0.45 + ran() * 1.15), Math.floor(ran() * 3)];
  });
})();
const canhHoa = (x, y, k, mau) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><g fill="${mau}">${[0, 60, 120, 180, 240, 300].map((g) => `<path transform="rotate(${g})" d="M0 -1.5C-4 -4 -4.4 -10 0 -11.6C4.4 -10 4 -4 0 -1.5Z"/>`).join("")}</g><circle r="2.9" fill="#f3b93f"/><circle cx="-.8" cy="-.8" r="1" fill="#ffe08a"/></g>`;
const da = (x, y, k) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><circle r="4.6" fill="#8d7fa6" opacity=".55" cy=".9"/><circle r="4.3" fill="#e9f1fb"/><path d="M0 -4.3L3 -3L4.3 0L0 0Z" fill="#fff"/><path d="M4.3 0L3 3L0 4.3L0 0Z" fill="#a9bfe0"/><path d="M0 4.3L-3 3L-4.3 0L0 0Z" fill="#cfc3ea"/><path d="M-4.3 0L-3 -3L0 -4.3L0 0Z" fill="#dcecff"/><circle r="1.9" fill="#fff"/></g>`;

/** Họa tiết: nhận mã màu nền, trả phần vẽ nằm trong lòng móng. */
export const HOA_TIET = {
  tron: () => "",
  dau_trang: (m) => `<path d="M-30 -42C-20 -60 20 -60 30 -42V-130H-30Z" fill="${sang(m) > 0.9 ? "#e79ab2" : "#fffdf9"}"/>`,
  loang: () => `<path d="M-30 14H30V-130H-30Z" fill="url(#m-loang)"/>`,
  nhu: () => hat.map(([x, y, k, i]) => `<circle cx="${x}" cy="${y}" r="${k}" fill="${["#fff", "#ffe6a3", "#f7c7d8"][i]}"/>`).join(""),
  mat_meo: () => `<path d="M-30 14H30V-130H-30Z" fill="url(#m-meo-toi)"/><path d="M-30 14H30V-130H-30Z" fill="url(#m-meo)"/>${hat.filter((_, i) => i % 3 === 0).map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="${r(k * 0.5)}" fill="#fff" opacity=".8"/>`).join("")}`,
  van_da: (m) => {
    const net = sang(m) > 0.62 ? pha(m, "#4b2338", 0.55) : "#fff";
    return `<path d="M-26 -18C-10 -30 -6 -20 6 -34S26 -40 30 -58V-30C18 -22 8 -12 -6 -8S-22 -6 -26 -2Z" fill="#fff" opacity=".5"/><path d="M-26 -66C-14 -62 -8 -76 6 -78S20 -92 28 -96V-84C16 -74 8 -64 -6 -60S-20 -54 -26 -52Z" fill="#fff" opacity=".45"/><g fill="none" stroke="${net}" stroke-linecap="round"><path d="M-25 -20C-12 -31 -7 -21 5 -35S22 -43 29 -60" stroke-width="1.3" opacity=".8"/><path d="M5 -35C2 -48 -8 -52 -7 -66S4 -84 2 -98" stroke-width=".8" opacity=".65"/><path d="M-7 -66C-14 -68 -20 -64 -26 -68" stroke-width=".7" opacity=".55"/></g><path d="M-24 -10C-8 -14 6 -12 26 -30" fill="none" stroke="#d9a441" stroke-width="1.1"/>`;
  },
  hoa: (m) => {
    const c = sang(m) > 0.9 ? "#f2a3bb" : "#fff";
    return `<path d="M3 -31C8 -36 10 -42 9 -48" fill="none" stroke="#6f9b74" stroke-width="1.2" stroke-linecap="round"/><path d="M8.4 -41C13 -44 16 -42 17 -39C13 -37 10 -38 8.4 -41Z" fill="#8ab98c"/>${canhHoa(-3, -26, 1.02, c)}${canhHoa(11, -56, 0.74, c)}${canhHoa(-15, -62, 0.5, c)}<g fill="${c}"><circle cx="13" cy="-13" r="1.5"/><circle cx="-13" cy="-45" r="1.3"/><circle cx="0" cy="-73" r="1.3"/></g>`;
  },
  chi_vang: () => `<g fill="none" stroke="#7a4a12" stroke-opacity=".3" stroke-width="1.8"><path d="M8.6 14V-130M-30 -20.6L30 -48.6"/></g><g fill="none" stroke="url(#m-vang)" stroke-width="1.7"><path d="M8 14V-130M-30 -22L30 -50"/></g>`,
  dinh_da: () => `${da(0, -2.6, 1.15)}${da(-9.6, -5.4, 0.72)}${da(9.6, -5.4, 0.72)}${da(-15.6, -11.6, 0.5)}${da(15.6, -11.6, 0.5)}${da(0, -12.4, 0.56)}`,
};

/** Các dải màu dùng chung, đặt một lần trong trang. */
export const DEFS = `<linearGradient id="m-khoi" gradientUnits="userSpaceOnUse" x1="-22" y1="0" x2="22" y2="0"><stop offset="0" stop-color="#3d1430" stop-opacity=".3"/><stop offset=".2" stop-color="#3d1430" stop-opacity=".04"/><stop offset=".42" stop-color="#fff" stop-opacity=".16"/><stop offset=".68" stop-color="#3d1430" stop-opacity=".03"/><stop offset="1" stop-color="#3d1430" stop-opacity=".38"/></linearGradient>
<linearGradient id="m-chan" gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="-14"><stop offset="0" stop-color="#3d1430" stop-opacity=".24"/><stop offset="1" stop-color="#3d1430" stop-opacity="0"/></linearGradient>
<linearGradient id="m-bong" gradientUnits="userSpaceOnUse" x1="0" y1="-8" x2="0" y2="-88"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".45" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/></linearGradient>
<linearGradient id="m-loang" gradientUnits="userSpaceOnUse" x1="0" y1="2" x2="0" y2="-70"><stop offset="0" stop-color="#fff3ec"/><stop offset=".25" stop-color="#fff3ec" stop-opacity=".9"/><stop offset="1" stop-color="#fff3ec" stop-opacity="0"/></linearGradient>
<linearGradient id="m-meo-toi" gradientUnits="userSpaceOnUse" x1="-20" y1="0" x2="20" y2="-74"><stop offset="0" stop-color="#2b1030" stop-opacity=".42"/><stop offset=".5" stop-color="#2b1030" stop-opacity="0"/><stop offset="1" stop-color="#2b1030" stop-opacity=".42"/></linearGradient>
<linearGradient id="m-meo" gradientUnits="userSpaceOnUse" x1="-15" y1="-14" x2="15" y2="-58"><stop offset=".22" stop-color="#fff" stop-opacity="0"/><stop offset=".46" stop-color="#fff" stop-opacity=".78"/><stop offset=".54" stop-color="#fff" stop-opacity=".78"/><stop offset=".78" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="m-vang" gradientUnits="userSpaceOnUse" x1="0" y1="8" x2="0" y2="-110"><stop offset="0" stop-color="#b87b1d"/><stop offset=".3" stop-color="#f4d37c"/><stop offset=".5" stop-color="#c98c2b"/><stop offset=".75" stop-color="#fbe5a6"/><stop offset="1" stop-color="#b87b1d"/></linearGradient>`;

/** Lớp sơn: màu nền, khối cong, họa tiết. */
export const lop = (mau, hoa) =>
  `<path d="M-30 14H30V-130H-30Z" fill="${mau}"/>${hoa === "dinh_da" ? "" : HOA_TIET[hoa](mau)}<path d="M-30 14H30V-130H-30Z" fill="url(#m-khoi)"/><path d="M-30 14H30V-14H-30Z" fill="url(#m-chan)"/>${hoa === "dinh_da" ? HOA_TIET.dinh_da() : ""}`;
export const vienMau = (mau) => pha(mau, "#4b1a36", sang(mau) > 0.8 ? 0.42 : 0.5);

/** Cả cái móng, id phải khác nhau trong trang. */
export function mong({ dang, mau, hoa }, id) {
  const so = DANG[dang];
  const d = vien(so);
  return `<clipPath id="${id}"><path d="${d}" data-vien/></clipPath><g clip-path="url(#${id})" data-lop>${lop(mau, hoa)}</g><path d="${bong(so)}" fill="url(#m-bong)" data-bong/><path d="${d}" fill="none" stroke="${vienMau(mau)}" stroke-width="1.3" stroke-linejoin="round" data-vien data-net/>`;
}
