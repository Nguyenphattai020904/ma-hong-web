// Vẽ lại public/chia-se.jpg (1200 x 630) từ bàn tay trên trang. Chạy sau npm run build, rồi build lại.
import { mo } from "./may-chu.mjs";

const m = await mo();
const p = await m.trang(1440, 900);
await p.goto(m.url);
await p.waitForTimeout(400);
await p.setViewportSize({ width: 1200, height: 630 });
await p.evaluate(() => {
  const css = new CSSStyleSheet();
  css.replaceSync(`body > *:not(main):not(svg), main > *:not(.san), .khay, .tong, .da-chon, .hang-nut, .nhanh, .chao > p { display: none !important }
    .san { display: block !important; position: relative; height: 630px; overflow: hidden }
    .chao { position: absolute; left: 70px; top: 96px; width: 500px; padding: 0 !important }
    .chao h1 { font-size: 66px !important; line-height: 1.12; margin-top: 26px }
    .ban { position: absolute !important; left: 560px; top: 14px; width: 620px; height: 616px; margin: 0 !important; overflow: visible !important }
    .tay { max-height: none !important }`);
  document.adoptedStyleSheets = [css];
  const ten = Object.assign(document.createElement("div"), { className: "ten-tiem", textContent: "Má Hồng" });
  ten.style.fontSize = "46px";
  const duoi = document.createElement("div");
  duoi.textContent = "Tiệm nail, trang điểm cô dâu. Sơn gel từ 120.000đ.";
  duoi.style.cssText = "font-size:29px;line-height:1.3;margin-top:26px;font-weight:600";
  document.querySelector(".chao").prepend(ten);
  document.querySelector(".chao").append(duoi);
});
await p.waitForTimeout(300);
await p.screenshot({ path: import.meta.dirname + "/../public/chia-se.jpg", type: "jpeg", quality: 88 });
await m.dong();
