"use client";
import { useState } from "react";
import { Star, StarHalf, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import AppLink from "../components/AppLink";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ImageBox from "../components/ImageBox";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { khung } from "../lib/style";

// ===== ANH LON + 3 ANH NHO CON LAI (nen dung anh 900x900) =====
const anhNho = ["/img/sp1.jpg", "/img/sp1-2.jpg", "/img/sp1-3.jpg", "/img/sp1-4.jpg"];
const mauSac = ["#d8c7b5", "#8a6f5a", "#4a4a4a"];
const thongSo = [
  ["Kích thước", "220 x 95 x 78 cm"],
  ["Chất liệu", "Vải nỉ, khung gỗ tự nhiên"],
  ["Màu sắc", "Be, nâu, xám đen"],
  ["Bảo hành", "24 tháng"],
];

export default function ProductPage() {
  const [anhChon, setAnhChon] = useState(anhNho[0]); // anh lon dang hien
  const [mauChon, setMauChon] = useState(0);
  const [soLuong, setSoLuong] = useState(1);

  return (
    <>
      <Header />

      <p className="px-5 pt-6 text-sm text-muted md:px-20">
        <AppLink href="/" className="hover:underline">
          Trang chủ
        </AppLink>{" "}
        /{" "}
        <AppLink href="/shop" className="hover:underline">
          Sofa
        </AppLink>{" "}
        / Sofa bo tròn Lumi
      </p>

      {/* chi tiet san pham */}
      <section className={`${khung} grid gap-10 md:grid-cols-2 md:gap-12`}>
        <div>
          <ImageBox key={anhChon} src={anhChon} className="h-[340px] md:h-[480px]" />
          <div className="mt-3 grid grid-cols-4 gap-3">
            {anhNho.map((a) => (
              <button key={a} onClick={() => setAnhChon(a)} className={a === anhChon ? "ring-2 ring-brand" : ""}>
                <ImageBox src={a} className="h-24 w-full" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-2.5 text-3xl font-bold">Sofa bo tròn Lumi</h2>
          <div className="mb-3.5 flex items-center gap-0.5 text-amber-500">
            <Star size={18} fill="currentColor" />
            <Star size={18} fill="currentColor" />
            <Star size={18} fill="currentColor" />
            <Star size={18} fill="currentColor" />
            <StarHalf size={18} fill="currentColor" />
            <span className="ml-2 text-sm text-muted">4.8 (126 đánh giá)</span>
          </div>
          <div className="mb-3.5 text-3xl font-bold">
            18.900.000đ <s className="ml-2.5 text-base font-normal text-neutral-400">21.500.000đ</s>
          </div>
          <p className="mb-5 leading-relaxed text-neutral-600">
            Sofa dáng bo tròn mềm mại, bọc vải nỉ êm, khung gỗ chắc chắn. Phù hợp phòng khách phong cách tối giản, ấm cúng.
          </p>

          <h5 className="mb-2 mt-4 text-sm font-bold">Màu sắc</h5>
          <div className="flex gap-2.5">
            {mauSac.map((m, i) => (
              <button
                key={m}
                onClick={() => setMauChon(i)}
                style={{ backgroundColor: m }}
                className={`h-8 w-8 rounded-full border-2 ${i === mauChon ? "border-brand" : "border-neutral-300"}`}
                aria-label={`Màu ${i + 1}`}
              />
            ))}
          </div>

          <h5 className="mb-2 mt-4 text-sm font-bold">Kích thước</h5>
          <select className="border border-neutral-300 bg-white px-3 py-2.5 outline-none">
            <option>Sofa 2 chỗ (1m8)</option>
            <option>Sofa 3 chỗ (2m2)</option>
            <option>Sofa 3 chỗ + đôn</option>
          </select>

          <h5 className="mb-2 mt-4 text-sm font-bold">Số lượng</h5>
          <div className="flex">
            <button
              onClick={() => soLuong > 1 && setSoLuong(soLuong - 1)}
              className="h-10 w-10 border border-neutral-300 text-lg"
            >
              -
            </button>
            <input
              type="text"
              value={soLuong}
              readOnly
              className="h-10 w-16 border-y border-neutral-300 text-center outline-none"
            />
            <button onClick={() => setSoLuong(soLuong + 1)} className="h-10 w-10 border border-neutral-300 text-lg">
              +
            </button>
          </div>

          <div className="my-6 flex flex-wrap gap-3">
            <button className="border border-brand bg-brand px-7 py-3.5 text-white">Thêm vào giỏ hàng</button>
            <button className="border border-brand bg-white px-7 py-3.5 text-brand">Mua ngay</button>
          </div>

          <ul className="space-y-2 text-sm text-neutral-600">
            <li className="flex items-center gap-2.5">
              <Truck size={18} className="text-brand" /> Giao hàng và lắp đặt tận nơi
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck size={18} className="text-brand" /> Bảo hành 24 tháng
            </li>
            <li className="flex items-center gap-2.5">
              <RotateCcw size={18} className="text-brand" /> Đổi trả trong 7 ngày nếu lỗi sản xuất
            </li>
          </ul>
        </div>
      </section>

      {/* mo ta */}
      <section className={khung}>
        <h2 className="mb-6 text-3xl font-bold">Mô tả sản phẩm</h2>
        <p className="mb-5 max-w-3xl leading-relaxed text-neutral-600">
          Lumi có phần tựa lưng và tay vịn bo tròn liền mạch, tạo cảm giác thư giãn ngay khi ngồi. Mút đàn hồi cao giữ form lâu, vỏ bọc có thể tháo giặt.
        </p>
        <table className="w-full max-w-3xl border-collapse text-sm">
          <tbody>
            {thongSo.map(([ten, giaTri]) => (
              <tr key={ten}>
                <td className="w-44 border border-neutral-200 bg-sand px-4 py-3 font-bold">{ten}</td>
                <td className="border border-neutral-200 px-4 py-3">{giaTri}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* san pham lien quan */}
      <section className={khung}>
        <h2 className="mb-6 text-3xl font-bold">Sản phẩm liên quan</h2>
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-6">
          {[products[1], products[2], products[3], products[5]].map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
