import type { Product } from "../types/product";

// du lieu san pham mau, anh nam trong public/img
export const products: Product[] = [
  { id: 1, name: "Sofa bo tròn Lumi", price: 18900000, badge: "Mới", image: "/img/sp1.jpg" },
  { id: 2, name: "Bàn trà gỗ sồi Nori", price: 4290000, oldPrice: 4990000, image: "/img/sp2.jpg" },
  { id: 3, name: "Thảm lông Cocoa", price: 2650000, image: "/img/sp3.jpg" },
  { id: 4, name: "Đèn sàn Arc", price: 1890000, oldPrice: 2390000, badge: "-20%", image: "/img/sp4.jpg" },
  { id: 5, name: "Giường gỗ Mộc", price: 12500000, image: "/img/sp5.jpg" },
  { id: 6, name: "Ghế thư giãn Olly", price: 5790000, image: "/img/sp6.jpg" },
  { id: 7, name: "Tủ kệ TV Hana", price: 6450000, oldPrice: 7200000, badge: "-10%", image: "/img/sp7.jpg" },
  { id: 8, name: "Đèn bàn Luna", price: 890000, image: "/img/sp8.jpg" },
  { id: 9, name: "Bàn ăn gỗ óc chó Sora", price: 9900000, image: "/img/sp9.jpg" },
  { id: 10, name: "Sofa góc Mây", price: 24500000, badge: "Mới", image: "/img/sp10.jpg" },
  { id: 11, name: "Thảm trải sàn Linen", price: 1950000, image: "/img/sp11.jpg" },
  { id: 12, name: "Ghế ăn Kibo", price: 1290000, image: "/img/sp12.jpg" },
];
