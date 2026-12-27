# Typh Store - Next.js + React + TypeScript + Tailwind CSS

Giao diện website cửa hàng nội thất (chỉ phần giao diện, chưa có LocalStorage / chức năng giỏ hàng).

## Chạy thử
```
npm install
npm run dev
```
Mở http://localhost:3000

## Các trang
| Địa chỉ | Nội dung |
|---|---|
| `/` | Trang chủ |
| `/shop` | Danh mục sản phẩm + tìm kiếm |
| `/product` | Chi tiết sản phẩm |
| `/cart` | Giỏ hàng |

## Thêm ảnh
Bỏ ảnh vào `public/img/` đúng tên trong code: `logo.png`, `anh1.webp` ... `anh7.webp`, `sp1.jpg` ... `sp12.jpg`,
`sp1-2.jpg` ... `sp1-4.jpg`, `khuyenmai.jpg`, `phongkhach.jpg`, `phongngu.jpg`, `phongan.jpg`, `banner-shop.jpg`.
Tìm các dòng chú thích `===== ANH ... =====` trong thư mục `src/views` để biết chỗ nào dùng ảnh nào.
Chưa có ảnh thì ô đó hiện nền xám.

## Cấu trúc
- `src/app`: định tuyến của Next.js (mỗi thư mục là một địa chỉ)
- `src/views`: nội dung từng trang
- `src/components`: Header, Footer, ProductCard, ImageBox, AppLink
- `src/data/products.ts`: danh sách sản phẩm mẫu
