# Má Hồng

Landing page mẫu cho tiệm nail có nhận trang điểm cô dâu. Thương hiệu giả định, không nhận khách thật. Astro, trang tĩnh, CSS thuần, không thư viện ngoài.

## Chạy

```
npm install
npm run dev -- --port 4327
npm run build
npm run kiem                                        # bài thử riêng, chạy sau khi build
node D:/TAI/landing-chung/kiem.mjs ma-hong-web      # bộ kiểm chung
```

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
