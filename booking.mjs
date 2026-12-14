export function validate(b, slugs, now = new Date(), mins = {}) {
  const s = (v, max) => String(v ?? "").trim().slice(0, max);
  const n = (v) => Number(v || 0);
  const d = {
    requestId: s(b?.requestId, 60), name: s(b?.name, 80),
    phone: s(b?.phone, 20).replace(/[\s.-]/g, "").replace(/^\+84/, "0"),
    tour: s(b?.tour, 60), date: s(b?.date, 10), pickup: s(b?.pickup, 120), note: s(b?.note, 500),
    adults: n(b?.adults), children: n(b?.children), infants: n(b?.infants),
  };
  const today = new Date(now.getTime() + 7 * 3600e3).toISOString().slice(0, 10); // giờ VN
  const realDate = /^\d{4}-\d{2}-\d{2}$/.test(d.date) && !isNaN(Date.parse(d.date)) && new Date(d.date).toISOString().startsWith(d.date);
  const count = (v, min) => Number.isInteger(v) && v >= min && v <= 100;
  let error = "";
  if (!d.requestId) error = "Vui lòng tải lại trang rồi gửi lại.";
  else if (d.name.length < 2) error = "Vui lòng nhập họ tên.";
  else if (!/^0\d{9}$/.test(d.phone)) error = "Số điện thoại cần đủ 10 số.";
  else if (!slugs.includes(d.tour)) error = "Vui lòng chọn tour.";
  else if (!realDate || d.date <= today) error = "Ngày khởi hành phải sau hôm nay.";
  else if (!count(d.adults, 1) || !count(d.children, 0) || !count(d.infants, 0)) error = "Số khách không hợp lệ.";
  else if (d.adults < (mins[d.tour] ?? 0)) error = `Tour này nhận đoàn từ ${mins[d.tour]} người lớn.`;
  return { error, data: { ...d, total: d.adults + d.children + d.infants } };
}
