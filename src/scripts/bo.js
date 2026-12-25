// Bộ móng đang chọn, dùng chung cho bàn tay và phần đặt lịch. Nhớ trong địa chỉ trang để gửi link được.
import { BO } from "../tiem.mjs";
import { giaiMa, maHoa } from "../tinh.mjs";

const url = () => new URL(location.href);
let bo = giaiMa(url().searchParams.get("bo")) ?? structuredClone(BO[0].bo);
export const layBo = () => bo;
export const tuLink = () => maHoa(bo) !== maHoa(BO[0].bo);

/** Đổi vài ngón: { cai: { mau: "khoai_mon" } }. Báo cho mọi nơi đang nghe. */
export function doi(ngon) {
  const cu = bo;
  bo = Object.fromEntries(Object.entries(bo).map(([n, m]) => [n, { ...m, ...ngon[n] }]));
  const u = url();
  u.searchParams.set("bo", maHoa(bo));
  try {
    history.replaceState(null, "", u);
  } catch {} // Safari chặn khi đổi quá nhiều lần liền, bỏ qua được
  dispatchEvent(new CustomEvent("bo", { detail: { cu } }));
}
export const nghe = (f) => {
  addEventListener("bo", (e) => f(bo, e.detail.cu));
  f(bo, null);
};
export const muc = () => document.documentElement.dataset.motion;
