import AppLink from "../components/AppLink";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ImageBox from "../components/ImageBox";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { khung } from "../lib/style";

const categories = [
  { ten: "Sofa", anh: "/img/anh2.webp" },
  { ten: "Thảm", anh: "/img/anh3.webp" },
  { ten: "Giường", anh: "/img/anh4.webp" },
  { ten: "Bàn", anh: "/img/anh5.webp" },
  { ten: "Ghế", anh: "/img/anh6.webp" },
  { ten: "Đèn", anh: "/img/anh7.webp" },
];

const rooms = [
  { ten: "Phòng khách", anh: "/img/phongkhach.jpg" },
  { ten: "Phòng ngủ", anh: "/img/phongngu.jpg" },
  { ten: "Phòng ăn", anh: "/img/phongan.jpg" },
];

export default function HomePage() {
  return (
    <>
      <Header />

      {/* banner chinh */}
      <section className="relative h-[480px] md:h-[620px]">
        {/* ===== ANH 1: BANNER CHINH (nen dung anh 1920x900) ===== */}
        <ImageBox src="/img/anh1.webp" alt="banner" className="absolute inset-0" />
        <div className="absolute inset-x-5 bottom-8 text-white drop-shadow-lg md:inset-x-auto md:bottom-16 md:right-20 md:w-[45%]">
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">Hoàn thiện không gian phòng khách</h1>
          <h3 className="my-4 text-xl font-light italic md:text-3xl">ấm cúng và có gu</h3>
          <AppLink
            href="/shop"
            className="mr-3 inline-block border border-white bg-white px-7 py-3.5 text-brand hover:bg-brand hover:text-white"
          >
            Mua sắm trọn bộ
          </AppLink>
          <AppLink href="/shop" className="inline-block border border-white px-7 py-3.5 hover:bg-brand">
            Mua sắm sofa
          </AppLink>
        </div>
      </section>

      {/* danh muc */}
      <section className={khung}>
        <h2 className="mb-6 text-3xl font-bold">Danh mục nổi bật</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
          {/* ===== ANH DANH MUC: anh2 -> anh7 (nen dung anh 600x800) ===== */}
          {categories.map((c) => (
            <AppLink key={c.ten} href="/shop">
              <ImageBox src={c.anh} className="h-64" />
              <p className="mt-2.5 text-center font-bold">{c.ten}</p>
            </AppLink>
          ))}
        </div>
      </section>

      {/* san pham moi */}
      <section className={khung}>
        <h2 className="mb-6 text-3xl font-bold">Sản phẩm mới</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* banner khuyen mai */}
      <section className={khung}>
        {/* ===== ANH BANNER KHUYEN MAI (nen dung anh 1600x400) ===== */}
        <ImageBox src="/img/khuyenmai.jpg" className="h-72" />
      </section>

      {/* mua sam theo phong */}
      <section className={khung}>
        <h2 className="mb-6 text-3xl font-bold">Mua sắm theo phòng</h2>
        <div className="grid gap-5 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* ===== ANH THEO PHONG (nen dung anh 900x760) ===== */}
          {rooms.map((r) => (
            <AppLink key={r.ten} href="/shop">
              <ImageBox src={r.anh} className="h-72 md:h-96">
                <span className="absolute bottom-4 left-5 z-10 text-xl font-bold text-white drop-shadow-lg">
                  {r.ten}
                </span>
              </ImageBox>
            </AppLink>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
