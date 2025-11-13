Ứng dụng React đơn giản hiển thị câu trích dẫn hàng ngày và quản lý danh sách yêu thích.

Tác giả: Nguyễn Thanh Kha  
Mã sinh viên: 22IT130
Lớp: Phát triển ứng dụng di dộng đa nền tảng(3)
Đề chọn: 3
## Yêu cầu
- Node.js >= 16
- npm

## Cài đặt
1. Mở terminal tại thư mục dự án (Windows):
   - PowerShell hoặc CMD:
     cd e:\Baitap\HKI2025-2026\DNT\daily-quotes

2. Cài dependencies:
   npm install

## Chạy ứng dụng (phát triển)
npm start
- Mở trình duyệt tới http://localhost:3000
- Ứng dụng sẽ tự reload khi bạn sửa mã nguồn.

## Scripts hữu dụng
- npm start — chạy dev server
- npm test — chạy unit tests
- npm run build — build production

## Cấu trúc thư mục chính
- src/
  - components/ — các component React (QuoteCard...)
  - pages/ — Home, Favorites
  - services/ — StorageService
  - data/ — quotes.ts
  - theme/ — biến CSS
  - index.tsx, App.tsx — entry

## Ghi chú
- Dữ liệu yêu thích được lưu localStorage qua StorageService.
- Thêm, sửa, hoặc xóa file trong src theo nhu cầu khi phát triển.
