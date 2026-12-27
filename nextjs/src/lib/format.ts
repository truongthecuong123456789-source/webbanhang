// doi so thanh chuoi gia tien, vi du 18900000 -> "18.900.000đ"
export function formatPrice(gia: number): string {
  return gia.toLocaleString("vi-VN") + "đ";
}
