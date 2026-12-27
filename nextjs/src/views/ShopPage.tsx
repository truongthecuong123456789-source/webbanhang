import { ChevronRight } from "lucide-react";
import AppLink from "../components/AppLink";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ImageBox from "../components/ImageBox";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const danhMuc = ["Sofa", "Thảm", "Giường", "Bàn", "Ghế", "Tủ & Kệ", "Đèn", "Decor"];
const khoangGia = ["Dưới 2 triệu", "2 - 5 triệu", "5 - 10 triệu", "Trên 10 triệu"];
const chatLieu = ["Gỗ sồi", "Vải bọc", "Da", "Kim loại"];

export default function ShopPage() {
  return (
    <>
      <Header />

      {/* banner dau trang */}
      <section className="relative h-40 md:h-56">
        {/* ===== ANH BANNER TRANG SAN PHAM (nen dung anh 1920x300) ===== */}
        <ImageBox src="/img/banner-shop.jpg" className="absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white drop-shadow-lg">
          <h2 className="mb-2 text-3xl font-bold md:text-4xl">Sofa</h2>
          <p className="text-sm">
            <AppLink href="/" className="hover:underline">
              Trang chủ
            </AppLink>{" "}
            / Sản phẩm
          </p>
        </div>
      </section>

      {/* tim kiem + sap xep */}
      <section className="flex flex-col gap-3.5 px-5 pt-8 md:flex-row md:items-center md:justify-between md:px-20 md:pt-12">
        <div className="flex">
          <input
            type="text"
            placeholder="Tìm sản phẩm nội thất..."
            className="w-full border border-r-0 border-neutral-300 px-4 py-3 text-sm outline-none md:w-80"
          />
          <button className="bg-brand px-5 py-3 text-white">Tìm kiếm</button>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-muted">Hiển thị 12 sản phẩm</span>
          <select className="border border-neutral-300 bg-white px-3 py-2.5 outline-none">
            <option>Mới nhất</option>
            <option>Giá tăng dần</option>
            <option>Giá giảm dần</option>
          </select>
        </div>
      </section>

      {/* danh sach san pham */}
      <section className="grid gap-10 px-5 py-8 md:grid-cols-[240px_1fr] md:px-20">
        <aside className="text-sm">
          <h4 className="mb-3 text-base font-bold">Danh mục</h4>
          <ul className="mb-7">
            {danhMuc.map((d) => (
              <li key={d} className="border-b border-neutral-200 py-2">
                <a href="#" className="hover:text-muted">
                  {d}
                </a>
              </li>
            ))}
          </ul>

          <h4 className="mb-3 text-base font-bold">Khoảng giá</h4>
          <div className="mb-7">
            {khoangGia.map((g) => (
              <label key={g} className="flex items-center gap-2 py-1.5">
                <input type="checkbox" /> {g}
              </label>
            ))}
          </div>

          <h4 className="mb-3 text-base font-bold">Chất liệu</h4>
          <div className="mb-7">
            {chatLieu.map((c) => (
              <label key={c} className="flex items-center gap-2 py-1.5">
                <input type="checkbox" /> {c}
              </label>
            ))}
          </div>
          <button className="w-full bg-brand py-2.5 text-white">Lọc sản phẩm</button>
        </aside>

        <div>
          {/* ===== ANH SAN PHAM: sp1 -> sp12 (nen dung anh 800x800) ===== */}
          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="mt-10 flex justify-center gap-2">
            {[1, 2, 3].map((so) => (
              <a
                key={so}
                href="#"
                className={`flex h-10 w-10 items-center justify-center border hover:bg-brand hover:text-white ${so === 1 ? "border-brand bg-brand text-white" : "border-neutral-300"}`}
              >
                {so}
              </a>
            ))}
            <a href="#" className="flex h-10 w-10 items-center justify-center border border-neutral-300 hover:bg-brand hover:text-white">
              <ChevronRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
