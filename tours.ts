// Nguồn: Google Drive "CHƯƠNG TRÌNH TOUR RIN BÌNH HƯNG". 2N1D lấy Chương trình 1.
export type Tour = {
  slug: string; name: string; duration: string; min?: number;
  prices: [group: string, vnd: number][]; children: string[];
  days: { title: string; items: string[] }[];
  includes: string[]; excludes: string[]; notes: string[];
};
export const HOTLINE = "0942508976";
export const money = (v: number) => v.toLocaleString("vi-VN") + "đ";
export const fromPrice = (t: Tour) => "Từ " + money(Math.min(...t.prices.map((p) => p[1]))) + "/khách";
const days = (...d: string[][]) => d.map((items, i) => ({ title: `Ngày ${i + 1}`, items }));
const pickup = "5:00 - 6:00: Xe trung chuyển đón tại cây xăng 74 theo đường ven biển đến Bãi Kinh, lên tàu qua đảo nhận phòng (nếu phòng trống sẽ nhận sớm)";
const breakfast = "6:00: Hướng dẫn đưa đi ăn sáng";
const eggs = "15:00: Chinh phục Bãi Đá Trứng";
const night = "Buổi tối (tự túc chi phí): câu mực 100k/người, dạo chợ";
const lunch1 = "Thực đơn trưa: canh chua cá, cá kho tộ, cá chiên xoài bằm, tôm rim, mực xào chua ngọt, rau xào, trái cây, trà đá";
const bbq = "Thực đơn BBQ: tôm hùm nướng 1 con/người (200g), cháo hàu/cháo hải sản, ghẹ hấp hoặc bào ngư nướng, nhum nướng mỡ hành, hàu hương nướng, ốc nón, ốc mặt trăng, cơm chiên, trái cây, trà đá, khăn lạnh";
const vineyard = "Ngắm vịnh Vĩnh Hy từ cung đường biển, tham quan Vườn Nho (thưởng thức rượu nho, hái nho chín) và Đồng Cừu Suối Tiên";
const boat = "Cano, chèo SUP check-in", shuttle = "Xe trung chuyển từ Ngã ba Mỹ Thanh", trip = "Xe tham quan Vườn Nho, Đồng Cừu";
const excludes = ["Vé tham quan Đồi Cừu (40.000đ/người)", "Nước uống cá nhân", "Chi phí giải trí buổi tối"];
const notes = ["Vui lòng mang đầy đủ CMND; báo trước nếu có khách nước ngoài.", "Chương trình có thể thay đổi linh hoạt theo thời tiết và số lượng khách.", "Đảo Bình Hưng chưa phát triển, nhà nghỉ chỉ mang tính lưu trú, không phải nghỉ dưỡng."];
const kids = ["Dưới 4 tuổi: miễn phí (2 người lớn chỉ kèm 1 trẻ)", "Từ 4 đến dưới 10 tuổi: 75% giá vé, khẩu phần ăn như người lớn (tôm hùm 1 con/người), ngủ kèm bố mẹ", "Từ 10 tuổi: giá người lớn"];
const base = { excludes, notes, children: kids };

export const tours: Tour[] = [
  { ...base, slug: "binh-hung-2n1d", name: "Bình Hưng", duration: "2 ngày 1 đêm",
    prices: [["2 - 4 khách", 1650000], ["5 - 10 khách", 1550000], ["11 - 20 khách", 1500000], ["Trên 20 khách", 1400000]],
    includes: [boat, "Nhà nghỉ 4 người/phòng, không ghép", "1 bữa sáng, 2 bữa trưa, 1 bữa tối (tôm hùm mỗi người 1 con)", shuttle, trip],
    days: days(
      [pickup, breakfast, "7:00 - 8:00: Vịnh Đá Dách - Hang Sâu, Bãi Cây Me", "10:00: Về bằng cano/tàu gỗ, dùng bữa trưa", lunch1, "12:00: Nhận phòng nghỉ ngơi", eggs, "18:00: Tiệc BBQ hải sản trên bè nổi", "Thực đơn BBQ: tôm hùm 1 con/người (200g), cháo hàu, mực nướng, nghêu hấp Thái, nhum nướng mỡ hành, ốc nón, ốc mặt trăng, hàu hương nướng mỡ hành, hàu sữa nướng phô mai, cơm chiên, trái cây, trà đá, khăn lạnh", night],
      ["Ăn sáng tự túc tại chợ Bình Hưng", "7:30 - 8:00: Cano/tàu gỗ đi tắm Bãi Kinh, lặn san hô Bãi Nước Đỗ", "10:00: Về nhà nghỉ, dọn hành lý", "11:00: Cơm trưa trên bè", "Thực đơn trưa: lẩu cá bóp hoặc cá hồng, cá tả pí lù cuốn bánh tráng, mực, cá hấp, cơm chiên, trái cây, trà đá, khăn lạnh", "13:00: Lên tàu về Bãi Kinh, xe đi Ninh Thuận", vineyard, "17:00: Kết thúc, xe đưa về cây xăng 74"]) },
  { ...base, slug: "binh-hung-3n2d", name: "Bình Hưng", duration: "3 ngày 2 đêm",
    prices: [["2 - 4 khách", 2750000], ["5 - 8 khách", 2600000], ["9 - 20 khách", 2500000], ["Trên 20 khách", 2400000]],
    includes: [boat, "Nhà nghỉ 4 người/phòng, không ghép", "2 bữa sáng, 3 bữa trưa, 2 bữa tối (tôm hùm mỗi người 1 con)", shuttle, trip],
    days: days(
      [pickup + " (đưa đón sân bay hỗ trợ đoàn từ 15 người)", breakfast, "7:00 - 8:00: Tắm biển Bãi Kinh, lặn san hô Bãi Nước Đổ", "11:00: Cơm trưa trên nhà bè", lunch1, eggs, "18:00: Bữa tối", "Thực đơn tối: tôm hùm 1 con/người (200g), cháo hàu, mực nướng, nhum nướng mỡ hành, ốc nón, ốc mặt trăng, hàu hương nướng mỡ hành, hàu sữa nướng phô mai, cơm chiên, trái cây, trà đá, khăn lạnh", night],
      [breakfast, "7:30 - 8:00: Vịnh Đá Dách - Hang Sâu, Bãi Cây Me, phao nổi giữa biển", "10:00: Về nhà bè dùng cơm trưa", "Thực đơn trưa: lẩu cá bóp hoặc cá hồng, cá tả pí lù cuốn bánh tráng, mực, cá hấp, cơm chiên, trái cây, trà đá, khăn lạnh", "14:00: Tắm Bãi Chuối, Bãi Cây Me; lặn ngắm san hô Bãi Lớn", "Tối: Cơm tại nhà bè, nghỉ đêm tại Bình Hưng", "Thực đơn tối: ghẹ hấp, sò dương nướng, ốc luộc, hàu nướng, tôm thẻ nướng, lẩu hải sản, mì, bún, rau, trái cây, trà đá"],
      ["7:30 - 8:00: Ăn sáng tự túc, tắm biển hoặc nghỉ ngơi", "10:00: Cơm trưa trên nhà bè", "Thực đơn trưa: canh cá nấu ngót, mực chiên giòn/hấp, cá chiên sốt cà, thịt kho, trứng chiên, rau xào, trái cây, trà đá, khăn lạnh", "13:00: Lên tàu về Bãi Kinh, xe đi Ninh Thuận", vineyard, "17:00: Kết thúc tại cây xăng 74 Cam Ranh"]) },
  { ...base, slug: "binh-hung-binh-ba-3n2d", name: "Bình Hưng – Bình Ba", duration: "3 ngày 2 đêm", min: 9,
    prices: [["9 - 15 khách", 2800000], ["Từ 16 khách", 2500000]],
    includes: [boat, "Nhà nghỉ Rin Bình Hưng", "1 bữa sáng, 3 bữa trưa, 2 bữa tối (tôm hùm mỗi người 1 con)", shuttle, trip],
    days: days(
      [pickup, breakfast, "7:00 - 8:00: Tắm biển Bãi Kinh, lặn san hô Bãi Nước Đỗ", "10:00: Dùng bữa trưa", "Thực đơn trưa: canh chua cá, trứng chiên, cá chiên xoài bằm, tôm rim, mực xào chua ngọt, rau xào, trái cây, trà đá", "12:00: Nhận phòng", eggs, "18:00: Tiệc BBQ trên bè nổi", bbq, night],
      ["Ăn sáng tự túc tại chợ Bình Hưng", "7:30 - 8:00: Vịnh Đá Dách - Hang Sâu, Bãi Cây Me", "10:00: Cơm trưa nhà bè", "Thực đơn trưa: lẩu hải sản, cá tả pí lù cuốn bánh tráng, mực hấp, cá hấp, cơm chiên, trái cây, trà đá, khăn lạnh", "13:00: Cano đến đảo Bình Ba, nhận khách sạn", "15:30: Xe tuk tuk đi Bãi Chướng, Đồi cỏ lau, Bãi Hòn Rùa; tắm Bãi Nhà Nồm", "18:00: Tiệc tối tại nhà hàng Bãi Nồm", "Thực đơn tối: ghẹ hấp, tôm thẻ nướng, sò dương nướng mỡ hành, ốc mặt trăng, lẩu hải sản, trái cây, trà đá"],
      ["5:00: Ngắm bình minh, thăm chợ hải sản", "7:00: Ăn sáng tự túc", "8:15: Bãi Nhà Cũ, ngắm san hô bằng thúng đáy kính", "10:30: Trả phòng", "12:00: Cơm trưa trên bè nổi", "Thực đơn trưa: canh chua cá, mực hấp hành cần, cá chiên sốt cà, thịt kho tàu, trứng chiên hành, rau xào, trà đá, trái cây", "13:00: Cano về cảng Bình Hưng, xe đi vườn nho, vịnh Vĩnh Hy, đồng cừu Suối Tiên, Hang Rái"]) },
  { ...base, slug: "binh-hung-vinh-hy-3n2d", name: "Bình Hưng – Vĩnh Hy", duration: "3 ngày 2 đêm",
    prices: [["Dưới 7 khách (ghép tour theo lịch)", 3000000], ["7 - 15 khách", 2700000], ["Từ 16 khách", 2500000]],
    // Tài liệu ghi số bữa không khớp lịch trình: chờ Rin xác nhận rồi mới công bố số bữa.
    includes: [boat, "Nhà nghỉ Rin Bình Hưng (4 người/phòng)", "Các bữa ăn: Rin xác nhận khi đặt tour", shuttle, "Xe tham quan Vườn Nho"],
    excludes: ["Nước uống cá nhân", "Chi phí giải trí buổi tối"],
    days: days(
      [pickup, breakfast, "7:00 - 8:00: Tắm Bãi Bà Bóng/Bãi Chà Là, lặn san hô Bãi Lớn/Bãi Bóng", "10:00: Dùng bữa trưa", "Thực đơn trưa: lẩu cá mú (cá hồng), trứng chiên, cá chiên xoài bằm, tôm rim, mực xào chua ngọt, rau xào, trái cây, trà đá", "12:00: Nhận phòng", eggs, "18:00: Tiệc BBQ trên bè nổi", bbq, night],
      ["Ăn sáng tự túc tại chợ Bình Hưng", "7:30 - 8:00: Vịnh Đá Dách - Hang Sâu, Bãi Cây Me hoặc Bãi Chuối", "10:00: Trả phòng, cơm trưa nhà bè", "Thực đơn trưa: canh chua cá bớp, cá hấp, mực xào hành cần, cá sốt cà, rau xào, trái cây, trà đá, khăn lạnh", "13:00: Đến Vịnh Vĩnh Hy nhận phòng, tham quan Vườn Nho", "18:00: Bữa tối tại resort", "Thực đơn tối: lẩu gà lá é, heo rừng xào sả ớt, nai xào lăn, ngũ quả kho quẹt, cơm chiên muối ớt, đậu hũ chiên, rau xào, cơm trắng, trái cây, trà đá, khăn lạnh"],
      ["7:00 - 8:00: Ăn sáng, ngắm san hô vịnh Vĩnh Hy bằng tàu đáy kính", "10:00: Trả phòng, dùng bữa trưa", "Thực đơn trưa: cá nhúng nước dừa, bánh tráng rau sống, thịt ba chỉ kho dưa cải chua, trứng chiên thịt bằm, mực xào chua ngọt, rau xào, canh chua cá biển, cơm trắng, trái cây, trà đá", "Kết thúc chương trình sau bữa trưa"]) },
];
