// Sơn một cái móng trên tay: màu quét từ chân ra đầu móng, dáng biến dần. Mức Tắt thì đổi ngay.
import { mau } from "../tinh.mjs";
import { veMong } from "../ve-bo.mjs";
import { DANG, bong, lop, vien, vienMau } from "../ve-mong.mjs";
import { muc } from "./bo.js";

const dang = new Map(); // ngón nào đang sơn dở
const em = (k) => 1 - (1 - k) ** 3;
const NS = "http://www.w3.org/2000/svg";

export function son(g, id, moi, cu, tre = 0) {
  const o = g.querySelector("[data-mong]");
  const vong = g.querySelectorAll("[data-vong]");
  dang.get(id)?.();
  const xong = () => {
    dang.delete(id);
    o.innerHTML = veMong(moi, "tay-" + id);
    for (const v of vong) v.setAttribute("d", vien(DANG[moi.dang]));
  };
  if (muc() === "off" || !cu) return xong();

  const [a, b] = [DANG[cu.dang], DANG[moi.dang]];
  const doiSon = cu.mau !== moi.mau || cu.hoa !== moi.hoa;
  const cham = muc() === "full" ? 1.5 : 1;
  let net = null; // nét quét, có khi lớp sơn mới đã lên
  let khung = 0;
  let truoc = 0;
  let troi = -tre * cham; // máy khựng thì chờ, không nhảy cóc tới cuối
  dang.set(id, () => (cancelAnimationFrame(khung), (o.innerHTML = veMong(cu, "tay-" + id))));
  const moiSon = () => {
    const cat = document.createElementNS(NS, "clipPath");
    cat.id = "quet-" + id;
    cat.append(document.createElementNS(NS, "path"));
    const lam = document.createElementNS(NS, "g");
    lam.setAttribute("clip-path", `url(#quet-${id})`);
    lam.innerHTML = lop(mau(moi.mau).hex, moi.hoa);
    o.querySelector("[data-lop]").append(cat, lam);
    net = cat.firstChild;
  };
  const ve = (luc) => {
    if (truoc) troi += Math.min(40, luc - truoc);
    truoc = luc;
    const k = Math.min(1, Math.max(0, troi / (420 * cham)));
    if (k > 0) {
      if (a !== b) {
        const so = a.map((x, i) => x + (b[i] - x) * em(k));
        const d = vien(so);
        for (const p of [...o.querySelectorAll("[data-vien]"), ...vong]) p.setAttribute("d", d);
        o.querySelector("[data-bong]").setAttribute("d", bong(so));
      }
      if (doiSon) {
        if (!net) moiSon();
        const y = 14 - 152 * em(k);
        net.setAttribute("d", `M-30 16H30V${y + 12}Q0 ${y - 10} -30 ${y + 12}Z`);
        if (k > 0.45) o.querySelector("[data-net]").setAttribute("stroke", vienMau(mau(moi.mau).hex));
      }
    }
    if (k < 1) khung = requestAnimationFrame(ve);
    else xong();
  };
  khung = requestAnimationFrame(ve);
}
