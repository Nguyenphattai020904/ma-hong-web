// Bộ chọn móng: bấm ngón trên tay hoặc trong hàng nút, đổi màu, dáng, họa tiết, thấy giá liền.
import { BO, DANG, HOA, MAU, NGON } from "../tiem.mjs";
import { dang, gio, hoa, mau, tien, tinh } from "../tinh.mjs";
import { caBo, oMong } from "../ve-bo.mjs";
import { doi, layBo, muc, nghe, tuLink } from "./bo.js";
import { son } from "./son.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const khay = $("[data-khay]");
const tay = $("[data-tay]");
const IDS = NGON.map((n) => n.id);
let ngon = "ca_ban";
const dangSua = () => (ngon === "ca_ban" ? IDS : [ngon]);

/** Giá trị chung của các ngón đang sửa, null nếu mỗi ngón mỗi khác. */
const chung = (bo, k) => {
  const v = new Set(dangSua().map((n) => bo[n][k]));
  return v.size === 1 ? [...v][0] : null;
};
let sanCo = !tuLink(); // lần đầu, máy chủ đã vẽ sẵn mọi ô theo bộ đầu
const ve = (o, ma, html) => {
  if (o.dataset.ve === ma) return;
  o.dataset.ve = ma;
  if (!sanCo) o.innerHTML = html();
};

function dongBo(bo) {
  const c = Object.fromEntries(["mau", "dang", "hoa"].map((k) => [k, chung(bo, k)]));
  const nen = ngon === "ca_ban" ? bo.cai : bo[ngon]; // các ô chọn vẽ theo ngón này
  for (const k of ["mau", "dang", "hoa"]) for (const r of khay.elements[k]) r.checked = r.value === c[k];
  khay.elements.ngon.value = ngon;

  const loi = (k, s) => ($(`[data-loi="${k}"]`).textContent = s);
  const n = NGON.find((x) => x.id === ngon);
  loi("ngon", n ? `ngón ${n.ten.toLowerCase()}` : "cả bàn");
  loi("mau", c.mau ? `${mau(c.mau).ten}, ${mau(c.mau).ta}` : "mỗi ngón mỗi khác");
  loi("dang", c.dang ? `${dang(c.dang).ten}. ${dang(c.dang).loi}` : "mỗi ngón mỗi khác");
  loi("hoa", !c.hoa ? "mỗi ngón mỗi khác" : hoa(c.hoa).gia ? `${hoa(c.hoa).ten}, thêm ${tien(hoa(c.hoa).gia)} một ngón` : "Trơn, không tính thêm");

  for (const m of MAU) ve($(`[data-o-mau="${m.id}"]`), nen.dang, () => oMong({ dang: nen.dang, mau: m.id, hoa: "tron" }, "m-" + m.id));
  for (const d of DANG) ve($(`[data-o-dang="${d.id}"]`), nen.mau, () => oMong({ dang: d.id, mau: nen.mau, hoa: "tron" }, "d-" + d.id));
  for (const h of HOA) ve($(`[data-o-hoa="${h.id}"]`), nen.dang + nen.mau, () => oMong({ ...nen, hoa: h.id }, "h-" + h.id));
  for (const i of IDS) ve($(`[data-o-ngon="${i}"]`), Object.values(bo[i]).join(), () => oMong(bo[i], "ng-" + i));
  $$("[data-ca-bo]").forEach((o, i) => ve(o, JSON.stringify(bo), () => caBo(bo, `cb${i}-`)));

  const t = tinh(bo);
  for (const o of $$("[data-gia]")) o.textContent = tien(t.gia);
  for (const o of $$("[data-phut]")) o.textContent = gio(t.phut);
  $("[data-dong]").replaceChildren(
    ...t.dong.map((d) => {
      const li = document.createElement("li");
      for (const s of [d.ten, tien(d.gia)]) li.append(Object.assign(document.createElement("span"), { textContent: s }), " ");
      return li;
    }),
  );
  tay.querySelector("[data-chai-mau]").setAttribute("fill", mau(nen.mau).hex);
}

function chonNgon(n) {
  ngon = n;
  for (const g of $$("[data-ngon]")) g.toggleAttribute("data-dang-sua", g.dataset.ngon === n);
  dongBo(layBo());
}
const sua = (doiGi) => doi(Object.fromEntries(dangSua().map((n) => [n, doiGi])));

nghe((bo, cu) => {
  dongBo(bo);
  sanCo = false;
  let tre = 0;
  for (const g of $$("[data-ngon]")) {
    const n = g.dataset.ngon;
    if (cu ? JSON.stringify(cu[n]) === JSON.stringify(bo[n]) : !tuLink()) continue;
    son(g, n, bo[n], cu?.[n], tre);
    tre += 55;
  }
});

khay.addEventListener("change", (e) => {
  const { name, value } = e.target;
  if (name === "ngon") chonNgon(value);
  else if (name) sua({ [name]: value });
});
khay.addEventListener("submit", (e) => e.preventDefault());

tay.addEventListener("click", (e) => {
  const n = e.target.closest("[data-ngon]")?.dataset.ngon;
  if (n) chonNgon(n === ngon ? "ca_ban" : n);
});

/* Bộ sẵn và bốc đại: đổi cả bàn, nên quay về sửa cả bàn */
const HOP = [["khoai_mon", "dau_sua", "banh_bo"], ["suong_sa", "banh_bo", "bap_non"], ["dao_ngam", "dau_nanh", "chom_chom"], ["dau_biec", "khoai_mon", "banh_bo"], ["dau_tam", "dau_sua", "dau_nanh"], ["la_dua", "bap_non", "banh_bo"], ["bac_xiu", "dau_nanh", "suong_sao"], ["ot_chin", "banh_bo", "dau_tam"]];
const boc = (ds) => ds[Math.floor(Math.random() * ds.length)];
function bocDai() {
  const d = boc(DANG).id;
  const m = boc(HOP);
  const h = boc(HOA.slice(1)).id;
  const ve2 = [h, h, boc(HOA).id, "tron", "tron", "tron"];
  return Object.fromEntries(IDS.map((n) => [n, { dang: d, mau: boc(m), hoa: boc(ve2) }]));
}
khay.addEventListener("click", (e) => {
  const nut = e.target.closest("button");
  if (!nut) return;
  if (nut.dataset.the) {
    khay.dataset.mo = nut.dataset.the;
    for (const b of $$("[data-the]")) b.setAttribute("aria-pressed", b === nut);
    return;
  }
  const bo = "boc" in nut.dataset ? bocDai() : BO.find((b) => b.id === nut.dataset.bo).bo;
  if (ngon !== "ca_ban") chonNgon("ca_ban");
  doi(bo);
});

for (const r of $$('[name="da"]')) r.addEventListener("change", () => (tay.dataset.da = r.value));

/* Thanh nhỏ dưới màn điện thoại: hiện khi bàn tay đã trôi qua, mất khi tới chỗ đặt lịch */
const theo = $("[data-theo]");
const thay = { tay: true, dat: false };
const xem = new IntersectionObserver((ds) => {
  for (const d of ds) thay[d.target.id === "dat-lich" ? "dat" : "tay"] = d.isIntersecting || (d.target.id === "dat-lich" && d.boundingClientRect.top < 0);
  theo.hidden = thay.tay || thay.dat;
});
xem.observe($("#thu-mong"));
xem.observe($("#dat-lich"));

/* Mức Nhiều: rê chuột thì bàn tay nghiêng theo một chút */
const san = $("#thu-mong");
san.addEventListener("pointermove", (e) => {
  if (muc() !== "full" || e.pointerType !== "mouse") return;
  const h = san.getBoundingClientRect();
  tay.style.setProperty("--nx", ((e.clientX - h.left) / h.width - 0.5).toFixed(3));
});
