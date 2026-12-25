// Tính giá, thời gian và soạn tin nhắn từ bộ móng. Không đụng tới trang, nên thử được bằng Node.
import { DANG, GEL, HOA, MAU, NGON, TIEM, UP } from "./tiem.mjs";

const tim = (ds, id) => ds.find((x) => x.id === id);
export const dang = (id) => tim(DANG, id);
export const mau = (id) => tim(MAU, id);
export const hoa = (id) => tim(HOA, id);

export const tien = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ".") + "đ";
export const so = (sdt) => sdt.replace(/^(\d{4})(\d{3})(\d{3})$/, "$1 $2 $3");
export const gio = (phut) => {
  const [h, m] = [Math.floor(phut / 60), phut % 60];
  return [h && `${h} tiếng`, m && `${m} phút`].filter(Boolean).join(" ");
};

/** Hai tay làm giống nhau, nên mỗi ngón trên hình tính hai lần. */
export function tinh(bo) {
  const dong = [{ ten: "Cắt da, sơn gel hai tay", gia: GEL.gia }];
  let phut = GEL.phut;
  const ngon = NGON.map((n) => bo[n.id]);
  const up = ngon.filter((m) => dang(m.dang).up).length * 2;
  if (up) dong.push({ ten: `Úp móng ${up} ngón`, gia: up * UP.gia }), (phut += up * UP.phut);
  for (const h of HOA) {
    const n = ngon.filter((m) => m.hoa === h.id).length * 2;
    if (n && h.gia) dong.push({ ten: `${h.ten} ${n} ngón`, gia: n * h.gia }), (phut += n * h.phut);
  }
  return { gia: dong.reduce((a, d) => a + d.gia, 0), phut: Math.ceil(phut / 5) * 5, dong };
}

const thuong = (s) => s[0].toLowerCase() + s.slice(1);
const kieu = (m) => `màu ${mau(m.mau).ten} (${mau(m.mau).ta})${m.hoa === "tron" ? ", sơn trơn" : `, ${thuong(hoa(m.hoa).ten)}`}`;
/** Tả bộ móng thành từng dòng, gom các ngón giống nhau. */
export function ta(bo) {
  const chung = NGON.every((n) => bo[n.id].dang === bo.cai.dang);
  const loi = (m) => (chung ? "" : `dáng ${thuong(dang(m.dang).ten)}, `) + kieu(m);
  const nhom = new Map();
  for (const n of NGON) nhom.set(loi(bo[n.id]), [...(nhom.get(loi(bo[n.id])) ?? []), thuong(n.ten)]);
  const dong = [...nhom].map(([l, ten]) => (ten.length === 5 ? `Cả bàn: ${l}` : `Ngón ${ten.join(", ")}: ${l}`));
  return [`Làm móng, hai tay giống nhau${chung ? `, dáng ${thuong(dang(bo.cai.dang).ten)}` : ""}`, ...dong];
}

/* Mã bộ móng để gửi link: mỗi ngón ba ký tự, dáng, màu, họa tiết. */
const DS = [["dang", DANG], ["mau", MAU], ["hoa", HOA]];
export const maHoa = (bo) => NGON.map((n) => DS.map(([k, ds]) => ds.findIndex((x) => x.id === bo[n.id][k]).toString(36)).join("")).join("");
export function giaiMa(ma) {
  if (!/^[0-9a-z]{15}$/.test(ma ?? "")) return null;
  const bo = {};
  for (const [i, n] of NGON.entries()) {
    bo[n.id] = {};
    for (const [j, [k, ds]] of DS.entries()) {
      const x = ds[parseInt(ma[i * 3 + j], 36)];
      if (!x) return null;
      bo[n.id][k] = x.id;
    }
  }
  return bo;
}

const THU = ["Chủ nhật", "thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy"];
const ngayDu = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const ngayChu = (iso) => {
  const d = ngayDu(iso);
  return `${THU[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
};
export const isoNgay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const chuanSo = (s) => s.replace(/[\s.-]/g, "").replace(/^\+?84/, "0");

/** Lỗi của ngày hẹn, "" là được. Trang điểm thì ngày nghỉ vẫn nhận. */
export function loiNgay(iso, viec, nay = new Date()) {
  if (!iso) return viec === "mong" ? "Bạn chọn giúp ngày muốn ra tiệm." : "Bạn chọn giúp ngày cưới hoặc ngày dự tiệc.";
  if (iso < isoNgay(nay)) return "Ngày này qua rồi, bạn chọn lại giúp.";
  if (viec === "mong" && ngayDu(iso).getDay() === TIEM.nghi) return "Thứ Hai tiệm nghỉ, bạn chọn ngày khác giúp.";
  return "";
}

/** Tin nhắn khách gửi cho tiệm, mỗi phần tử một dòng. Chỗ chưa điền thì để ba chấm. */
export function tinNhan(bo, { viec = "mong", ngay, buoi, goi, ten, dt, them } = {}) {
  const t = tinh(bo);
  const dong = [`Chào tiệm ${TIEM.ten}, mình muốn đặt lịch.`];
  if (viec !== "trang_diem") dong.push(...ta(bo).map((d) => d + "."), `Tạm tính ${tien(t.gia)}, chừng ${gio(t.phut)}.`, `Xem bộ móng: ${TIEM.web}?bo=${maHoa(bo)}`);
  if (viec !== "mong") dong.push(`Trang điểm: ${goi}.`);
  dong.push(`Ngày: ${ngay ? ngayChu(ngay) : "..."}, ${buoi}.`, `Mình tên ${ten?.trim() || "..."}, số ${dt?.trim() ? so(chuanSo(dt)) + "." : "..."}`);
  if (them?.trim()) dong.push(them.trim());
  return dong;
}
