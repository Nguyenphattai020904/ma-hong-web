// Đặt lịch: soạn tin nhắn theo những gì đã chọn và điền. Bấm gửi thì chỉ cho xem, không gửi đi đâu.
import { chuanSo, isoNgay, loiNgay, tinNhan } from "../tinh.mjs";
import { layBo, nghe } from "./bo.js";

const form = document.querySelector("[data-dat-lich]");
const tin = document.querySelector("[data-tin]");
const ket = document.querySelector("[data-ket]");
const { ngay, ten, dt } = form.elements;
const dien = () => {
  const d = Object.fromEntries(new FormData(form));
  return { ...d, dt: /^0\d{9}$/.test(chuanSo(d.dt)) ? d.dt : "" };
};

const LOI = {
  ngay: () => loiNgay(ngay.value, form.elements.viec.value),
  ten: () => (ten.value.trim() ? "" : "Cho tiệm xin tên để gọi cho đúng."),
  dt: () => (/^0\d{9}$/.test(chuanSo(dt.value)) ? "" : "Số điện thoại có 10 số, bắt đầu bằng số 0."),
};
const kiem = (n) => {
  const loi = LOI[n]();
  form.querySelector(`[data-loi-cua="${n}"]`).textContent = loi;
  form.elements[n].setAttribute("aria-invalid", !!loi);
  return !loi;
};

function soan() {
  const d = dien();
  tin.replaceChildren(...tinNhan(layBo(), d).map((s) => Object.assign(document.createElement("p"), { textContent: s })));
  document.querySelector("[data-chat-bo]").hidden = d.viec === "trang_diem";
  form.querySelector("[data-goi]").hidden = d.viec === "mong";
  ket.hidden = true;
}
ngay.min = isoNgay(new Date());
nghe(soan);
form.addEventListener("input", (e) => {
  soan();
  const n = e.target.name;
  if (n === "ngay" || (LOI[n] && e.target.getAttribute("aria-invalid") === "true")) kiem(n);
  if (n === "viec" && ngay.value) kiem("ngay");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const sai = Object.keys(LOI).filter((n) => !kiem(n));
  if (sai.length) return form.elements[sai[0]].focus();
  ket.hidden = false;
  chepLoi.textContent = "";
  ket.focus();
});

const chepLoi = document.querySelector("[data-chep-loi]");
document.querySelector("[data-chep]").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(tinNhan(layBo(), dien()).join("\n"));
    chepLoi.textContent = "Đã chép.";
  } catch {
    getSelection().selectAllChildren(tin);
    chepLoi.textContent = "Máy không cho chép tự động. Tin đã được bôi đen, bạn bấm giữ rồi chép.";
  }
});
