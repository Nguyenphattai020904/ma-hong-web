// Vẽ các cụm móng nhỏ: một móng trong ô chọn, năm móng của cả bộ. Trả chuỗi SVG, dùng lúc build và lúc bấm.
import { mau } from "./tinh.mjs";
import { mong } from "./ve-mong.mjs";

/** Vẽ một móng từ mã trong tiem.mjs: { dang, mau, hoa }. */
export const veMong = (m, id) => mong({ ...m, mau: mau(m.mau).hex }, id);

const DAI = { tron: -86, vuong_bo: -86, bau: -86, hanh_nhan: -104, thang: -104, nhon: -119 };
export const oMong = (m, id) => `<svg viewBox="-25 ${DAI[m.dang]} 50 ${12 - DAI[m.dang]}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${veMong(m, id)}</svg>`;

// Trái sang phải như nhìn lưng bàn tay trái
const CHO = [["ut", 0, 30, 0.86], ["ap_ut", 47, 8, 0.97], ["giua", 97, 0, 1], ["tro", 147, 10, 0.98], ["cai", 199, 40, 1.08]];
const cao = (bo) => Math.min(...CHO.map(([n, , y, k]) => y + (DAI[bo[n].dang] + 2) * k));
export const caBo = (bo, id) =>
  `<svg viewBox="-23 ${Math.round(cao(bo))} 248 ${Math.round(54 - cao(bo))}" aria-hidden="true" focusable="false">${CHO.map(([n, x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})">${veMong(bo[n], id + n)}</g>`).join("")}</svg>`;
