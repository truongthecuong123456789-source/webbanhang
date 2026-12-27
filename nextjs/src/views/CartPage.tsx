import { ArrowLeft, Trash2 } from "lucide-react";
import AppLink from "../components/AppLink";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ImageBox from "../components/ImageBox";
import { formatPrice } from "../lib/format";
import { khung } from "../lib/style";

// du lieu gio hang mau (chi de hien giao dien)
const cartItems = [
  { id: 1, name: "Sofa bo tròn Lumi", note: "Be · Sofa 3 chỗ (2m2)", price: 18900000, qty: 1, image: "/img/sp1.jpg" },
  { id: 2, name: "Bàn trà gỗ sồi Nori", note: "Gỗ sồi tự nhiên", price: 4290000, qty: 1, image: "/img/sp2.jpg" },
  { id: 3, name: "Thảm lông Cocoa", note: "Nâu cacao", price: 2650000, qty: 2, image: "/img/sp3.jpg" },
];

export default function CartPage() {
  const tamTinh = cartItems.reduce((tong, sp) => tong + sp.price * sp.qty, 0);

  return (
    <>
      <Header cartCount={cartItems.length} />

      <p className="px-5 pt-6 text-sm text-muted md:px-20">
        <AppLink href="/" className="hover:underline">
          Trang chủ
        </AppLink>{" "}
        / Giỏ hàng
      </p>

      <section className={`${khung} grid gap-10 md:grid-cols-[1fr_340px]`}>
        <div>
          <h2 className="mb-6 text-3xl font-bold">Giỏ hàng của bạn</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-brand text-left">
                  <th className="px-2 py-3">Sản phẩm</th>
                  <th className="px-2 py-3">Đơn giá</th>
                  <th className="px-2 py-3">Số lượng</th>
                  <th className="px-2 py-3">Thành tiền</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((sp) => (
                  <tr key={sp.id} className="border-b border-neutral-200">
                    <td className="px-2 py-4">
                      <div className="flex items-center gap-3.5">
                        <ImageBox src={sp.image} className="h-20 w-20 shrink-0" />
                        <div>
                          <h4 className="font-medium">{sp.name}</h4>
                          <p className="mt-1 text-xs text-muted">{sp.note}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-2">{formatPrice(sp.price)}</td>
                    <td className="px-2">
                      <input type="number" min={1} defaultValue={sp.qty} className="w-16 border border-neutral-300 p-2" />
                    </td>
                    <td className="px-2">{formatPrice(sp.price * sp.qty)}</td>
                    <td className="px-2">
                      <Trash2 size={18} className="cursor-pointer text-red-700" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <AppLink href="/shop" className="mt-6 inline-flex items-center gap-2 font-bold">
            <ArrowLeft size={18} /> Tiếp tục mua sắm
          </AppLink>
        </div>

        <div className="h-fit bg-sand p-7">
          <h3 className="mb-5 text-xl font-bold">Tóm tắt đơn hàng</h3>
          <div className="flex justify-between py-2.5 text-sm">
            <span>Tạm tính</span>
            <span>{formatPrice(tamTinh)}</span>
          </div>
          <div className="flex justify-between py-2.5 text-sm">
            <span>Phí vận chuyển</span>
            <span>Miễn phí</span>
          </div>
          <div className="my-4 flex">
            <input type="text" placeholder="Mã giảm giá" className="min-w-0 flex-1 border border-neutral-300 p-2.5 outline-none" />
            <button className="border border-brand bg-white px-3.5">Áp dụng</button>
          </div>
          <div className="mt-2.5 flex justify-between border-t border-neutral-300 pt-4 text-lg font-bold">
            <span>Tổng cộng</span>
            <span>{formatPrice(tamTinh)}</span>
          </div>
          <button className="mt-5 w-full bg-brand py-3.5 text-white">Thanh toán</button>
        </div>
      </section>

      <Footer />
    </>
  );
}
