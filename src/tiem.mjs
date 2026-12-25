// Mọi thứ của tiệm: thông tin, màu, dáng, họa tiết, giá. Sửa chữ và giá ở đây.
// Giá tính bằng đồng, thời gian bằng phút. Giá làm thêm là cho MỘT ngón.

export const TIEM = {
  ten: "Má Hồng",
  sdt: "0900000527",
  dia_chi: "27 Đường Mẫu, phường An Hội, Bến Tre",
  mo: 8,
  dong: 20,
  nghi: 1, // thứ Hai (theo số thứ của JavaScript: 0 là Chủ nhật)
  web: "https://nail.nguyenphattai.id.vn/",
};

export const GEL = { gia: 120000, phut: 60 }; // cắt da, dưỡng, sơn gel hai tay
export const UP = { gia: 10000, phut: 3 }; // úp móng giả, một ngón

export const NGON = [
  { id: "cai", ten: "Cái" },
  { id: "tro", ten: "Trỏ" },
  { id: "giua", ten: "Giữa" },
  { id: "ap_ut", ten: "Áp út" },
  { id: "ut", ten: "Út" },
];

export const DANG = [
  { id: "tron", ten: "Tròn", loi: "Móng ngắn vẫn làm được, ít gãy." },
  { id: "vuong_bo", ten: "Vuông bo", loi: "Hợp người hay gõ máy, bấm điện thoại." },
  { id: "bau", ten: "Bầu dục", loi: "Móng thật để dài hơn đầu ngón chừng 3 ly." },
  { id: "hanh_nhan", ten: "Hạnh nhân", loi: "Úp thêm móng giả cho đủ dài, nhìn ngón thon ra.", up: true },
  { id: "thang", ten: "Thang", loi: "Úp thêm móng giả, đầu cắt ngang.", up: true },
  { id: "nhon", ten: "Nhọn", loi: "Úp thêm móng giả. Dễ vướng, đeo đi chơi thì đẹp.", up: true },
];

export const MAU = [
  { id: "banh_bo", ten: "Bánh bò", ta: "trắng sữa", hex: "#fbf6ee" },
  { id: "dau_nanh", ten: "Sữa đậu nành", ta: "màu da nhạt", hex: "#f0d8c0" },
  { id: "dau_sua", ten: "Dâu sữa", ta: "hồng nhạt", hex: "#f6b0c2" },
  { id: "dao_ngam", ten: "Đào ngâm", ta: "cam đào", hex: "#f8b596" },
  { id: "bap_non", ten: "Bắp non", ta: "vàng nhạt", hex: "#f9dd8d" },
  { id: "la_dua", ten: "Lá dứa", ta: "xanh lá non", hex: "#b7d9a4" },
  { id: "suong_sa", ten: "Sương sa", ta: "xanh ngọc nhạt", hex: "#a6dbd0" },
  { id: "dau_biec", ten: "Đậu biếc", ta: "xanh dương ngả tím", hex: "#8ea5e6" },
  { id: "khoai_mon", ten: "Khoai môn", ta: "tím nhạt", hex: "#bca4e0" },
  { id: "bac_xiu", ten: "Bạc xỉu", ta: "nâu sữa", hex: "#c1957a" },
  { id: "chom_chom", ten: "Chôm chôm", ta: "hồng đậm", hex: "#e2567a" },
  { id: "ot_chin", ten: "Ớt chín", ta: "đỏ tươi", hex: "#c7202f" },
  { id: "dau_tam", ten: "Dâu tằm", ta: "đỏ mận", hex: "#841d3f" },
  { id: "suong_sao", ten: "Sương sáo", ta: "đen", hex: "#30262f" },
];

export const HOA = [
  { id: "tron", ten: "Trơn", gia: 0, phut: 0 },
  { id: "dau_trang", ten: "Đầu trắng", gia: 5000, phut: 2 },
  { id: "loang", ten: "Loang", gia: 5000, phut: 2 },
  { id: "nhu", ten: "Nhũ", gia: 5000, phut: 1 },
  { id: "mat_meo", ten: "Mắt mèo", gia: 5000, phut: 2 },
  { id: "chi_vang", ten: "Chỉ vàng", gia: 5000, phut: 2 },
  { id: "van_da", ten: "Vân đá", gia: 10000, phut: 4 },
  { id: "dinh_da", ten: "Đính đá", gia: 10000, phut: 3 },
  { id: "hoa", ten: "Hoa vẽ", gia: 15000, phut: 5 },
];

const bo = (dang, ...ngon) => Object.fromEntries(NGON.map((n, i) => [n.id, { dang, mau: ngon[i][0], hoa: ngon[i][1] ?? "tron" }]));
/** Bộ làm sẵn, thứ tự ngón: cái, trỏ, giữa, áp út, út. */
export const BO = [
  { id: "hang_che", ten: "Hàng chè", bo: bo("hanh_nhan", ["khoai_mon"], ["dau_sua", "hoa"], ["bap_non"], ["khoai_mon", "mat_meo"], ["suong_sa"]) },
  { id: "di_lam", ten: "Đi làm", bo: bo("vuong_bo", ["dau_nanh"], ["dau_nanh"], ["dau_nanh"], ["banh_bo", "chi_vang"], ["dau_nanh"]) },
  { id: "co_dau", ten: "Cô dâu", bo: bo("hanh_nhan", ["dau_sua", "loang"], ["dau_sua", "loang"], ["banh_bo", "hoa"], ["dau_sua", "dinh_da"], ["dau_sua", "loang"]) },
  { id: "an_tet", ten: "Ăn Tết", bo: bo("bau", ["ot_chin"], ["ot_chin"], ["bap_non", "hoa"], ["ot_chin", "chi_vang"], ["ot_chin", "nhu"]) },
  { id: "di_bien", ten: "Đi biển", bo: bo("thang", ["dau_biec"], ["banh_bo", "van_da"], ["dau_biec", "mat_meo"], ["suong_sa", "van_da"], ["suong_sa"]) },
];

export const DA = [
  { id: "1", ten: "Trắng hồng" },
  { id: "2", ten: "Trắng ngà" },
  { id: "3", ten: "Da mật" },
  { id: "4", ten: "Ngăm" },
  { id: "5", ten: "Nâu đậm" },
];

/** Bảng giá ngoài bộ móng đang chọn. */
export const BANG_GIA = {
  tay: [
    ["Cắt da, giũa, dưỡng móng", 40000, 25],
    ["Sơn gel trơn, đã cắt da", GEL.gia, GEL.phut],
    ["Úp móng giả cho dài, mỗi ngón", UP.gia, UP.phut],
    ["Tháo gel cũ", 30000, 15],
    ["Vá một ngón gãy", 20000, 10],
  ],
  chan: [
    ["Cắt da, chà gót", 70000, 40],
    ["Sơn gel trơn, đã cắt da", 130000, 60],
    ["Ngâm chân gừng sả", 50000, 20],
  ],
};

export const TRANG_DIEM = [
  { ten: "Đi tiệc", tong: "ma", gia: 350000, loi: "Làm tại tiệm chừng 50 phút, kèm dán mi." },
  { ten: "Mẹ cô dâu, chị em", tong: "nen", gia: 300000, loi: "Tính theo người, từ hai người thợ tới nhà." },
  { ten: "Cô dâu tại tiệm", tong: "phan", gia: 1500000, loi: "Mặt, tóc, cài khăn hoặc voan. Đã có một buổi thử trước." },
  { ten: "Cô dâu tại nhà", tong: "son", gia: 2500000, loi: "Trong 15 cây số. Thợ ở lại dặm tới lúc ra xe hoa." },
];
/** Sáng ngày cưới, rước dâu lúc 8 giờ. [phút tính từ 5 giờ, làm bao lâu, việc, lời, tông vệt phấn] */
export const SANG_CUOI = [
  [0, 25, "Dưỡng và lót", "Mặt mộc, tóc gội từ tối.", "kem"],
  [25, 40, "Nền", "Đợi khô từng lớp mới khỏi mốc.", "nen"],
  [65, 45, "Chân mày, mắt", "Lâu nhất. Nhắm mắt nghỉ được.", "mat"],
  [110, 15, "Má và môi", "Đậm hơn thường ngày.", "ma"],
  [125, 40, "Tóc, khăn hoặc voan", "Mặc áo xong mới cài.", "toc"],
  [165, 15, "Dặm lại", "Chụp hình với nhà gái.", "phan"],
];

export const HOI = [
  ["Tay còn gel cũ thì sao?", "Đừng cạy, bong luôn lớp móng thật. Ra tiệm tháo 15 phút, 30.000đ."],
  ["Gel giữ được bao lâu?", "Chừng hai tới ba tuần, lúc đó chân móng mọc ra thấy rõ. Rửa chén nhớ mang bao tay."],
  ["Mới làm mà bong?", "Trong 5 ngày thì ghé tiệm sơn lại ngón đó, không tính tiền."],
  ["Đi mấy người một lượt?", "Tiệm có ba ghế. Đi hai, ba người thì nhắn trước để chừa chỗ cạnh nhau."],
  ["Tới trễ được không?", "Tiệm giữ ghế 15 phút. Trễ hơn thì gọi, xếp qua giờ kế nếu còn trống."],
  ["Da quanh móng đang trầy?", "Đợi lành rồi hãy làm, cồn với gel vô chỗ trầy rát lắm."],
];
