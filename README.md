# Má Hồng, tiệm nail

**Xem demo: https://nail.nguyenphattai.id.vn**

[![Má Hồng, tiệm nail](public/chia-se.jpg)](https://nail.nguyenphattai.id.vn)

Sơn thử màu, dáng, họa tiết ngay trên bàn tay vẽ, ra giá và thời gian làm.

- **Công nghệ:** Astro, CSS thuần, JavaScript, SVG, Cloudflare Workers
- **Người làm:** Nguyễn Phát Tài, https://nguyenphattai.id.vn
- **Bản mẫu:** thương hiệu, giá và thông tin cửa hàng là giả định, không bán hàng thật
- **Bản quyền:** mã để xem và tham khảo. Muốn dùng lại thì hỏi tôi trước. Phông, ảnh, mẫu 3D của người khác theo giấy phép riêng của họ

**Dùng agent (Claude Code, Codex…) để sửa web này:** mở thư mục này rồi giao việc. Claude Code tự đọc `CLAUDE.md`; agent khác thì bảo nó "đọc README.md và AGENTS.md rồi làm".

---

Landing page mẫu cho tiệm nail có nhận trang điểm cô dâu. Thương hiệu giả định, không nhận khách thật. Astro, trang tĩnh, CSS thuần, không thư viện ngoài.

## Chạy

```
npm install
npm run dev -- --port 4327
npm run build
npm run kiem                                        # bài thử riêng, chạy sau khi build
node kiem/chung.mjs      # bộ kiểm chung
```

## Thiết kế theo ý nào

- **Khách của trang:** chị em muốn biết bộ móng lên tay mình ra sao, bao nhiêu tiền, ngồi mấy tiếng, trước khi ra tiệm.
- **Điểm nhấn:** thử màu, dáng, họa tiết cho từng ngón ngay trên bàn tay, đổi được tông da; giá và thời gian chạy theo.
- **Nhìn:** mặt bàn tiệm nail tím phấn, khăn lót tay vàng kem, chữ màu mận chín. Mềm mà không trẻ con. Chữ Sansita Swashed và Afacad.
- **Giữ nguyên khi sửa:** bàn tay dựng từ khung xương, sửa ở `src/ban-tay.mjs` chứ đừng vẽ đè. Pastel cho nền, chữ luôn đậm.

## Sửa ở đâu

- `src/tiem.mjs`: tên tiệm, số điện thoại, giờ mở cửa, giá, màu, dáng, họa tiết, bộ phối sẵn, gói trang điểm, câu hỏi.
- `src/tinh.mjs`: cách tính tiền, thời gian, lời tin nhắn đặt lịch.
- `src/ban-tay.mjs`: bàn tay, vẽ từ khung xương (góc và độ dài từng đốt ngón).
- `src/ve-mong.mjs`: nét vẽ của sáu dáng móng và chín họa tiết.
- `src/components/`: các phần của trang, mỗi phần một file.
- `src/styles.css`: màu nền, năm tông da, bố cục.

Thêm màu, dáng, họa tiết thì thêm ở **cuối** danh sách trong `src/tiem.mjs`. Link `?bo=...` khách đã gửi nhớ món theo số thứ tự, chèn vào giữa là link cũ ra sai bộ.

Đổi hình bàn tay hoặc câu đầu trang thì build, chạy `node kiem/ve-chia-se.mjs` để vẽ lại `public/chia-se.jpg`, rồi build lại.

## Giả định

Giá, thời gian, địa chỉ, số điện thoại đều là dữ liệu mẫu. Giá bộ móng tính cho hai tay làm giống nhau. Nút Zalo chỉ cho xem tin nhắn, không gửi đi đâu.

Phông chữ: Sansita Swashed và Afacad, giấy phép OFL trong `src/fonts/`.
