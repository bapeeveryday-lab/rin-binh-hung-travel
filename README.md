# Rin Bình Hưng Travel – Website đặt tour

Website Next.js 15 / React 19, tối ưu giao diện desktop và điện thoại. Nội dung 4 chương trình tour, mức giá, lịch trình và chính sách được lấy từ dữ liệu có trong gói ZIP ban đầu; vui lòng rà soát lại trước khi công bố chính thức.

## 1. Chạy website trên máy

Yêu cầu Node.js 20 trở lên.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Mở http://localhost:3000.

## 2. Ảnh tour

Thư mục `public/photos` trong gói hiện chưa có ảnh. Script `npm run anh` tải ảnh từ các ID Google Drive đã khai báo trong `scripts/anh.mjs`.

```bash
npm run anh
```

Nếu tải ảnh lỗi, hãy kiểm tra các ảnh tương ứng đã bật quyền chia sẻ xem được bằng liên kết. Sau đó chạy lại lệnh trên.

## 3. Kết nối form đặt tour với Google Sheets CRM

1. Mở Google Sheet CRM → Tiện ích mở rộng → Apps Script.
2. Dán nội dung `crm/Code.gs` vào Apps Script.
3. Trong Script Properties, tạo `CRM_SECRET` (chuỗi bí mật dài, ngẫu nhiên) và `NOTIFY_EMAIL`.
4. Triển khai Apps Script dạng Web app, chạy bằng tài khoản của bạn và cấp quyền truy cập theo hướng dẫn triển khai.
5. Sao chép `.env.example` thành `.env.local`, điền `CRM_WEBHOOK_URL` và `CRM_SECRET` tương ứng.
6. Khởi động lại website sau khi thay đổi biến môi trường.

Nếu chưa cấu hình CRM, website vẫn hiển thị bình thường nhưng form sẽ không thể gửi booking thành công; khách có thể gọi/Zalo hotline 0942 508 976.

## 4. Đưa website lên mạng

Có thể import thư mục dự án lên GitHub rồi kết nối Vercel. Thiết lập các biến môi trường trong Vercel:

- `CRM_WEBHOOK_URL`
- `CRM_SECRET`
- `SITE_URL` (địa chỉ HTTPS chính thức của website)
- `NEXT_PUBLIC_GA_ID` (không bắt buộc)
- `NEXT_PUBLIC_PIXEL_ID` (không bắt buộc)

Sau đó deploy và kiểm tra thử form đặt tour, hotline, Zalo, hiển thị ảnh trên điện thoại.

## 5. Các trang

- `/` – Trang chủ và danh sách tour.
- `/tours/binh-hung-2n1d`
- `/tours/binh-hung-3n2d`
- `/tours/binh-hung-binh-ba-3n2d`
- `/tours/binh-hung-vinh-hy-3n2d`
- `/dat-tour` – Form gửi yêu cầu đặt tour.

## Lưu ý trước khi chạy quảng cáo

- Kiểm tra lại giá, lịch trình, số bữa ăn, chính sách trẻ em và các điều kiện khởi hành với Rin.
- Bổ sung ảnh thật chất lượng cao cho hero và từng tour.
- Kết nối CRM và thử booking thực tế trước khi công khai website.
- Booking gửi từ website là yêu cầu chờ xác nhận, không phải vé/tour đã được xác nhận.
