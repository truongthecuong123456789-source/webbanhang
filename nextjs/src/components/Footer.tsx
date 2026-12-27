import AppLink from "./AppLink";

export default function Footer() {
  return (
    <footer className="grid grid-cols-2 gap-8 bg-brand px-5 py-10 text-sm text-white md:grid-cols-4 md:px-20 md:py-14">
      <div>
        <h3 className="mb-2.5 text-xl font-bold tracking-[0.3em]">TYPH</h3>
        <p>Nội thất cho căn nhà ấm cúng và có gu.</p>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="mb-1.5 font-bold">Sản phẩm</h4>
        <AppLink href="/shop">Sofa</AppLink>
        <AppLink href="/shop">Giường</AppLink>
        <AppLink href="/shop">Bàn ghế</AppLink>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="mb-1.5 font-bold">Hỗ trợ</h4>
        <a href="#">Chính sách bảo hành</a>
        <a href="#">Đổi trả</a>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="mb-1.5 font-bold">Liên hệ</h4>
        <p>Hotline: 0900 000 000</p>
        <p>Email: info@casa.vn</p>
      </div>
    </footer>
  );
}
