// Bài thử riêng của Má Hồng, chạy trên bản đã build: npm run build && npm run kiem
import { BO, DANG, HOA, MAU, NGON } from "../src/tiem.mjs";
import { giaiMa, gio, loiNgay, maHoa, tien, tinh, tinNhan } from "../src/tinh.mjs";
import { veMong } from "../src/ve-bo.mjs";
import { mo } from "./may-chu.mjs";

let dat = 0;
const hong = [];
const kiem = (ten, ok, them = "") => (ok ? dat++ : hong.push(`${ten}  ${typeof them === "string" ? them : JSON.stringify(them)}`.slice(0, 500)));
const bang = (ten, a, b) => kiem(ten, JSON.stringify(a) === JSON.stringify(b), { co: a, can: b });
const deu = (m) => Object.fromEntries(NGON.map((n) => [n.id, { ...m }]));

/* ---------- Tính tiền, thời gian, mã, tin nhắn: không cần trình duyệt ---------- */

const g = (bo) => { const t = tinh(bo); return [t.gia, t.phut]; };
bang("trơn cả bàn, móng thật", g(deu({ dang: "tron", mau: "dau_sua", hoa: "tron" })), [120000, 60]);
bang("úp cả bàn: 120 + 10 ngón x 10 = 220 nghìn, 90 phút", g(deu({ dang: "nhon", mau: "dau_sua", hoa: "tron" })), [220000, 90]);
bang("một ngón hoa vẽ, hai tay: thêm 30 nghìn, 10 phút", g({ ...deu({ dang: "bau", mau: "ot_chin", hoa: "tron" }), ap_ut: { dang: "bau", mau: "banh_bo", hoa: "hoa" } }), [150000, 70]);
bang("một ngón nhũ: 2 phút làm tròn lên 5", g({ ...deu({ dang: "bau", mau: "ot_chin", hoa: "tron" }), cai: { dang: "bau", mau: "ot_chin", hoa: "nhu" } }), [130000, 65]);
bang("đủ thứ cả bàn: thang + vân đá = 120 + 100 + 100 nghìn", g(deu({ dang: "thang", mau: "suong_sa", hoa: "van_da" })), [320000, 130]);
kiem("các dòng cộng lại đúng tổng ở mọi bộ sẵn", BO.every((b) => tinh(b.bo).dong.reduce((a, d) => a + d.gia, 0) === tinh(b.bo).gia));
bang("viết tiền", [tien(5000), tien(120000), tien(1500000)], ["5.000đ", "120.000đ", "1.500.000đ"]);
bang("viết giờ", [gio(45), gio(60), gio(105)], ["45 phút", "1 tiếng", "1 tiếng 45 phút"]);

const boc = (ds) => ds[Math.floor(Math.random() * ds.length)].id;
const ngau = () => Object.fromEntries(NGON.map((n) => [n.id, { dang: boc(DANG), mau: boc(MAU), hoa: boc(HOA) }]));
kiem("mã bộ móng đi rồi về y nguyên, 500 bộ", Array.from({ length: 500 }, ngau).every((b) => JSON.stringify(giaiMa(maHoa(b))) === JSON.stringify(b)));
bang("mã hỏng thì bỏ qua", ["", null, "abc", "zzzzzzzzzzzzzzz", "38032834038436", "<script>alert(1"].map(giaiMa), Array(6).fill(null));
kiem("mọi dáng x màu x họa tiết vẽ ra số sạch", DANG.every((d) => MAU.every((m) => HOA.every((h) => !/NaN|undefined|Infinity/.test(veMong({ dang: d.id, mau: m.id, hoa: h.id }, "x"))))));

const nay = new Date(2026, 11, 25);
bang("ngày: trống, qua rồi, thứ Hai, hôm nay", [loiNgay("", "mong", nay), loiNgay("2026-12-24", "mong", nay), loiNgay("2026-12-28", "mong", nay), loiNgay("2026-12-25", "mong", nay)].map(Boolean), [true, true, true, false]);
bang("cưới trúng thứ Hai thì vẫn nhận", loiNgay("2026-12-28", "trang_diem", nay), "");
const tin = tinNhan({ ...deu({ dang: "bau", mau: "ot_chin", hoa: "tron" }), ap_ut: { dang: "bau", mau: "bap_non", hoa: "chi_vang" } }, { viec: "mong", ngay: "2027-01-02", buoi: "buổi chiều", ten: "Thảo", dt: "+84 912.345.678" });
bang("tin nhắn gom ngón giống nhau", tin, [
  "Chào tiệm Má Hồng, mình muốn đặt lịch.",
  "Làm móng, hai tay giống nhau, dáng bầu dục.",
  "Ngón cái, trỏ, giữa, út: màu Ớt chín (đỏ tươi), sơn trơn.",
  "Ngón áp út: màu Bắp non (vàng nhạt), chỉ vàng.",
  "Tạm tính 130.000đ, chừng 1 tiếng 5 phút.",
  `Xem bộ móng: https://nail.nguyenphattai.id.vn/?bo=2b02b02b02452b0`,
  "Ngày: thứ Bảy 2/1/2027, buổi chiều.",
  "Mình tên Thảo, số 0912 345 678.",
]);
kiem("mỗi ngón một dáng thì tin ghi dáng từng ngón", tinNhan({ ...deu({ dang: "tron", mau: "ot_chin", hoa: "tron" }), ut: { dang: "nhon", mau: "ot_chin", hoa: "tron" } }, { viec: "mong", buoi: "x" }).join().includes("Ngón út: dáng nhọn, màu Ớt chín"));

/* ---------- Trên trang thật ---------- */

const m = await mo();
{ // Chrome vừa bật vẽ khung đầu rất chậm, mở nháp một lần cho bài thử chuyển động khỏi sai
  const p = await m.trang(1440, 900);
  await p.goto(m.url);
  await p.waitForTimeout(300);
  await p.context().close();
}
const chu = (p, s) => p.locator(s).first().innerText();
const giaTrang = async (p) => [await chu(p, "[data-gia]"), await chu(p, ".tong [data-phut]")];
/** Màu, dáng, họa tiết đang thấy trên từng ngón của bàn tay. */
const tren = (p) => p.evaluate(() => Object.fromEntries([...document.querySelectorAll("[data-ngon]")].map((n) => [n.dataset.ngon, n.querySelector("[data-mong]").innerHTML])));
const khac = (a, b) => Object.keys(a).filter((n) => a[n] !== b[n]);
const chon = (p, ten, v) => p.locator(`input[name="${ten}"][value="${v}"]`).check({ force: true });
const khop = async (p, bo) => { // hình trên tay đúng y bộ móng, không sót lớp sơn cũ
  const can = await p.evaluate((h) => Object.fromEntries(Object.entries(h).map(([n, s]) => { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.innerHTML = s; return [n, g.innerHTML]; })), Object.fromEntries(NGON.map((n) => [n.id, veMong(bo[n.id], "tay-" + n.id)])));
  let sai;
  for (let i = 0; i < 40; i++) { // đợi sơn xong, tối đa 4 giây
    if (!(sai = khac(await tren(p), can)).length) return sai;
    await p.waitForTimeout(100);
  }
  return sai;
};
const boTrang = (p) => giaiMa(new URL(p.url()).searchParams.get("bo"));

async function mayTinh() {
  const p = await m.trang(1440, 900);
  await p.goto(m.url);
  bang("mở trang: bộ đầu và giá", [await khop(p, BO[0].bo), await giaTrang(p)], [[], ["260.000đ", "1 tiếng 45 phút"]]);

  await chon(p, "dang", "tron");
  await chon(p, "mau", "dau_sua");
  await chon(p, "hoa", "tron");
  bang("cả bàn: đổi dáng, màu, họa tiết ăn cả năm ngón", await khop(p, deu({ dang: "tron", mau: "dau_sua", hoa: "tron" })), []);
  bang("cả bàn trơn: 120 nghìn, 1 tiếng", await giaTrang(p), ["120.000đ", "1 tiếng"]);

  const truoc = await tren(p);
  await p.locator('[data-ngon="ap_ut"]').click();
  kiem("bấm ngón áp út trên tay thì hàng nút chọn theo", await p.locator('input[name="ngon"][value="ap_ut"]').isChecked());
  kiem("ngón đang sửa có viền", (await p.locator('[data-ngon="ap_ut"] .vong').evaluate((e) => getComputedStyle(e).opacity)) !== "0" || (await p.waitForTimeout(250), (await p.locator('[data-ngon="ap_ut"] .vong').evaluate((e) => getComputedStyle(e).opacity)) === "1"));
  await chon(p, "mau", "banh_bo");
  await khop(p, boTrang(p));
  bang("chỉ ngón áp út đổi màu", khac(truoc, await tren(p)), ["ap_ut"]);
  await chon(p, "hoa", "dinh_da");
  bang("đính đá một ngón, hai tay: 140 nghìn, 70 phút", await giaTrang(p), ["140.000đ", "1 tiếng 10 phút"]);
  await chon(p, "dang", "nhon");
  bang("riêng ngón đó dáng nhọn", [await khop(p, { ...deu({ dang: "tron", mau: "dau_sua", hoa: "tron" }), ap_ut: { dang: "nhon", mau: "banh_bo", hoa: "dinh_da" } }), await giaTrang(p)], [[], ["160.000đ", "1 tiếng 15 phút"]]);
  bang("bảng cộng tiền", await p.locator("[data-dong] li").allInnerTexts().then((x) => x.map((s) => s.replace(/\s+/g, " "))), ["Cắt da, sơn gel hai tay 120.000đ", "Úp móng 2 ngón 20.000đ", "Đính đá 2 ngón 20.000đ"]);
  const tinTrang = await chu(p, "[data-tin]");
  kiem("tin nhắn đặt lịch đổi theo", tinTrang.includes("Ngón áp út: dáng nhọn, màu Bánh bò (trắng sữa), đính đá") && tinTrang.includes("160.000đ"), tinTrang);

  await p.locator('[data-ngon="ap_ut"]').click();
  kiem("bấm lại ngón đó thì về cả bàn", await p.locator('input[name="ngon"][value="ca_ban"]').isChecked());
  bang("mỗi ngón mỗi khác thì không ô nào sáng", await p.locator('input[name="mau"]:checked').count(), 0);

  const link = tinTrang.match(/\?bo=\w+/)[0];
  const q = await m.trang(1440, 900);
  await q.goto(m.url + link);
  bang("mở link trong tin nhắn ra đúng bộ đó", [await khop(q, boTrang(p)), await giaTrang(q)], [[], ["160.000đ", "1 tiếng 15 phút"]]);
  await q.goto(m.url + "?bo=zzzzzzzzzzzzzzz");
  bang("link hỏng thì về bộ đầu, không lỗi", [await khop(q, BO[0].bo), q.loi], [[], []]);
  await q.context().close();

  for (const b of BO) {
    await p.locator(`[data-bo="${b.id}"]`).click();
    bang(`bộ sẵn ${b.ten}`, [await khop(p, b.bo), (await giaTrang(p))[0]], [[], tien(tinh(b.bo).gia)]);
  }
  for (let i = 0; i < 12; i++) await p.locator("[data-boc]").click();
  bang("bốc đại 12 lần liền: hình, giá khớp nhau", [await khop(p, boTrang(p)), (await giaTrang(p))[0]], [[], tien(tinh(boTrang(p)).gia)]);
  for (const c of MAU) await chon(p, "mau", c.id);
  bang("bấm dồn 14 màu: dừng ở màu cuối", await khop(p, Object.fromEntries(Object.entries(boTrang(p)).map(([n, x]) => [n, { ...x, mau: MAU.at(-1).id }]))), []);

  const da = () => p.locator("path.da").evaluate((e) => getComputedStyle(e).fill);
  const mauDa = new Set();
  for (const d of ["1", "2", "3", "4", "5"]) { await chon(p, "da", d); await p.waitForTimeout(450); mauDa.add(await da()); }
  bang("năm tông da ra năm màu khác nhau", mauDa.size, 5);
  kiem("tông da không vào tin nhắn", !/da /i.test((await chu(p, "[data-tin]")).replace(/Cắt da/g, "")));
  bang("console sạch (máy tính)", p.loi, []);
  await p.context().close();
}

async function banPhim() {
  const p = await m.trang(1440, 900);
  await p.goto(m.url);
  const o = () => p.evaluate(() => [document.activeElement.name, document.activeElement.value]);
  const toi = async (ten) => { for (let i = 0; i < 40; i++) { await p.keyboard.press("Tab"); if ((await o())[0] === ten) return true; } return false; };
  kiem("Tab tới được hàng ngón", await toi("ngon"));
  for (let i = 0; i < 4; i++) await p.keyboard.press("ArrowRight");
  bang("mũi tên chọn ngón áp út", await o(), ["ngon", "ap_ut"]);
  const truoc = boTrang(p) ?? BO[0].bo;
  kiem("Tab tới hàng màu", await toi("mau"));
  await p.keyboard.press("ArrowRight");
  kiem("Tab tới hàng dáng", await toi("dang"));
  await p.keyboard.press("ArrowRight");
  kiem("Tab tới hàng họa tiết", await toi("hoa"));
  await p.keyboard.press("ArrowLeft");
  const sau = boTrang(p);
  bang("bàn phím chỉ đổi ngón áp út, đổi đủ ba thứ", [khac(...[truoc, sau].map((b) => Object.fromEntries(Object.entries(b).map(([n, x]) => [n, JSON.stringify(x)])))), ["dang", "mau", "hoa"].filter((k) => truoc.ap_ut[k] !== sau.ap_ut[k])], [["ap_ut"], ["dang", "mau", "hoa"]]);
  bang("hình trên tay theo kịp bàn phím", await khop(p, sau), []);

  kiem("Tab tới phần đặt lịch", await toi("viec"));
  kiem("Tab tới ô tên", await toi("ten"));
  await p.keyboard.press("Enter");
  bang("gửi khi còn trống: đứng ở ô ngày và báo lỗi", [(await o())[0], (await p.locator(".loi").allInnerTexts()).filter(Boolean).length], ["ngay", 3]);
  await p.locator('[name="ngay"]').fill("2099-01-05"); // thứ Hai
  kiem("báo thứ Hai nghỉ ngay khi chọn", (await chu(p, "#l-ngay")).includes("Thứ Hai"));
  await p.locator('[name="ngay"]').fill("2099-01-06");
  bang("chọn lại thì hết lỗi", await chu(p, "#l-ngay"), "");
  await toi("ten");
  await p.keyboard.type("Thảo");
  await toi("dt");
  await p.keyboard.type("0912 345");
  await p.keyboard.press("Enter");
  bang("số thiếu thì đứng ở ô số", [(await o())[0], await p.locator("[data-ket]").isVisible()], ["dt", false]);
  await p.keyboard.type(" 678");
  bang("đủ số thì lỗi tự mất", await chu(p, "#l-dt"), "");
  const goi = [];
  p.on("request", (r) => goi.push(r.url()));
  await p.keyboard.press("Enter");
  kiem("gửi: hiện lời nói rõ là bản mẫu", /chưa gửi đi đâu/.test(await chu(p, "[data-ket]")) && (await p.locator("[data-ket]").evaluate((e) => e === document.activeElement)));
  const t = await chu(p, "[data-tin]");
  kiem("tin có đủ ngày, buổi, tên, số", t.includes("Ngày: thứ Ba 6/1/2099, buổi chiều.") && t.includes("Mình tên Thảo, số 0912 345 678."), t);
  await p.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await p.keyboard.press("Tab");
  await p.keyboard.press("Enter");
  await p.waitForTimeout(150);
  const chep = await p.evaluate(() => navigator.clipboard.readText());
  bang("nút chép ra đúng tin", chep.replaceAll("\r", "").split("\n"), t.split(/\n+/));
  bang("không gọi ra mạng", goi, []);

  await chon(p, "viec", "trang_diem");
  const t2 = await chu(p, "[data-tin]");
  kiem("chỉ trang điểm: tin có gói, không có móng", t2.includes("Trang điểm: cô dâu tại nhà, 2.500.000đ.") && !/Làm móng|Ngón/.test(t2) && !(await p.locator("[data-ket]").isVisible()), t2);
  await chon(p, "viec", "ca_hai");
  const t3 = await chu(p, "[data-tin]");
  kiem("cả hai: tin có đủ móng và gói", /Làm móng/.test(t3) && /Trang điểm:/.test(t3));
  await p.locator('[name="them"]').fill('<img src=x onerror="alert(1)">');
  kiem("dặn thêm có mã HTML thì chỉ là chữ", (await p.locator("[data-tin] img").count()) === 0 && (await chu(p, "[data-tin]")).includes("<img"));
  bang("console sạch (bàn phím)", p.loi, []);
  await p.context().close();
}

async function dienThoai() {
  const p = await m.trang(390, 800);
  await p.goto(m.url);
  const nho = await p.evaluate(() => [...document.querySelectorAll("a, button, .khay label, .da-chon label, .motion label")].filter((e) => e.checkVisibility() && !e.closest("p")).map((e) => [e.textContent.trim().slice(0, 20), e.getBoundingClientRect()]).filter(([, r]) => r.width < 24 || r.height < 24).map(([t, r]) => `${t} ${Math.round(r.width)}x${Math.round(r.height)}`));
  bang("chỗ bấm nào cũng từ 24px", nho, []);
  const cao = {};
  for (const t of ["bo", "dang", "hoa", "mau"]) {
    await p.locator(`[data-the="${t}"]`).tap();
    cao[t] = await p.evaluate(() => { const [a, b] = [".ban", ".khay"].map((s) => document.querySelector(s).getBoundingClientRect()); return Math.round(b.bottom - a.top); });
    bang(`thẻ ${t} mở đúng ngăn`, await p.evaluate(() => [...document.querySelectorAll("[data-ngan]")].filter((e) => e.checkVisibility()).map((e) => e.dataset.ngan)), [t]);
  }
  await p.locator(".ban").evaluate((e) => scrollTo(0, e.getBoundingClientRect().top + scrollY));
  kiem("bàn tay và ngăn nào cũng nằm gọn trong một màn 800", Object.values(cao).every((c) => c <= 800), cao);
  await p.locator('[data-ngon="cai"]').tap();
  await p.locator('label:has([name="mau"][value="ot_chin"])').tap();
  bang("chạm ngón cái rồi chạm màu", await khop(p, { ...BO[0].bo, cai: { ...BO[0].bo.cai, mau: "ot_chin" } }), []);
  const theo = p.locator("[data-theo]");
  kiem("đang ở bàn tay thì chưa có thanh dưới", !(await theo.isVisible()));
  await p.locator("#co-dau").evaluate((e) => e.scrollIntoView());
  await p.waitForTimeout(200);
  kiem("trôi qua bàn tay thì hiện thanh giá", (await theo.isVisible()) && (await theo.innerText()).includes("260.000đ"));
  await theo.tap();
  await p.waitForTimeout(400);
  kiem("bấm thanh thì tới chỗ đặt lịch, thanh tự ẩn", !(await theo.isVisible()) && (await p.locator("#dat-ten").evaluate((e) => { const y = e.getBoundingClientRect().top; return y >= 0 && y < 300; })));
  bang("console sạch (điện thoại)", p.loi, []);
  await p.context().close();
}

async function chuyenDong() {
  const p = await m.trang(1440, 900);
  await p.goto(m.url);
  const dangQuet = (lau = 4000) => p.evaluate((lau) => new Promise((r) => {
    let thay = false;
    const xem = new MutationObserver(() => (thay ||= !!document.querySelector('[id^="quet-"]')));
    xem.observe(document.querySelector("[data-tay]"), { subtree: true, childList: true });
    document.querySelector('[name="mau"][value="ot_chin"]').click();
    const dau = performance.now();
    const hen = setInterval(() => {
      if (!thay && performance.now() - dau < lau) return;
      clearInterval(hen);
      xem.disconnect();
      r(thay);
    }, 50);
  }), lau);
  bang("mặc định là Vừa", await p.evaluate(() => document.documentElement.dataset.motion), "some");
  kiem("Vừa: màu quét dần lên móng", await dangQuet());
  bang("quét xong thì sạch", await khop(p, Object.fromEntries(Object.entries(BO[0].bo).map(([n, x]) => [n, { ...x, mau: "ot_chin" }]))), []);
  for (const [muc, can] of [["full", true], ["off", false]]) {
    await p.locator(`[name="motion"][value="${muc}"]`).check({ force: true });
    await p.locator('[data-bo="hang_che"]').click();
    await khop(p, BO[0].bo);
    bang(`mức ${muc}: ${can ? "có quét" : "đổi ngay, không quét"}`, await dangQuet(can ? 4000 : 1000), can);
    await khop(p, Object.fromEntries(Object.entries(BO[0].bo).map(([n, x]) => [n, { ...x, mau: "ot_chin" }])));
  }
  await p.locator('[name="motion"][value="full"]').check({ force: true });
  await p.locator("#co-dau .sang").evaluate((e) => scrollTo(0, e.getBoundingClientRect().top + scrollY - innerHeight * 0.97));
  await p.waitForTimeout(200);
  const cat = () => p.locator(".vet svg").first().evaluate((e) => getComputedStyle(e).clipPath);
  const a = await cat();
  await p.mouse.wheel(0, 200);
  await p.waitForTimeout(300);
  const b = await cat();
  await p.mouse.wheel(0, 900);
  await p.waitForTimeout(300);
  kiem("Nhiều: vệt phấn quét theo tay cuộn, qua khỏi thì đủ", a !== b && /^inset\(0(px|%)?( 0(px|%)?)*\)$/.test(await cat()), [a, b, await cat()]);
  bang("console sạch (chuyển động)", p.loi, []);
  await p.context().close();
}

await Promise.all([mayTinh, banPhim, dienThoai, chuyenDong].map((f) => f().catch((e) => hong.push(`ĐỨT GIỮA CHỪNG ${f.name} ${e.message.slice(0, 400)}`))));
await m.dong();
for (const h of hong) console.log("HỎNG  " + h);
console.log(`${dat} đạt, ${hong.length} hỏng`);
process.exitCode = hong.length ? 1 : 0;
