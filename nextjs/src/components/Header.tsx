"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import AppLink from "./AppLink";

const topLinks = ["Blog", "Hệ thống cửa hàng", "Chính sách bảo hành", "Shop by room"];
const menu = ["SOFA", "THẢM", "GIƯỜNG", "BÀN", "GHẾ", "TỦ & KỆ", "ĐÈN", "DECOR", "SALES"];

export default function Header({ cartCount = 0 }: { cartCount?: number }) {
  const [moMenu, setMoMenu] = useState(false); // menu tren dien thoai
  const [loiLogo, setLoiLogo] = useState(false); // chua co logo thi hien chu

  return (
    <>
      {/* thanh menu nho phia tren */}
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-1 bg-brand px-4 py-3.5 text-sm text-white">
        {topLinks.map((t) => (
          <a key={t} href="#">
            {t}
          </a>
        ))}
      </div>

      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="relative flex items-center justify-between px-5 py-4 lg:px-20 lg:py-5">
          <AppLink href="/">
            {loiLogo ? (
              <span className="text-3xl font-bold tracking-[0.3em] text-brand">TYPH</span>
            ) : (
              <img src="/img/logo.png" alt="Typh" onError={() => setLoiLogo(true)} className="h-10 w-auto" />
            )}
          </AppLink>

          <nav
            className={`${moMenu ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col bg-white py-2 shadow lg:static lg:flex lg:w-auto lg:flex-row lg:py-0 lg:shadow-none`}
          >
            {menu.map((m) => (
              <AppLink key={m} href="/shop" className="px-5 py-2.5 text-sm font-semibold hover:underline lg:px-4">
                {m}
              </AppLink>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <div className="hidden items-center rounded-full border border-neutral-300 px-4 py-2 lg:flex">
              <input type="text" placeholder="Tìm kiếm..." className="w-40 text-sm outline-none" />
              <Search size={18} />
            </div>
            <a href="#">
              <User size={22} />
            </a>
            <AppLink href="/cart" className="flex items-center gap-1">
              <ShoppingBag size={22} /> ({cartCount})
            </AppLink>
            <button className="lg:hidden" onClick={() => setMoMenu(!moMenu)} aria-label="Mở menu">
              {moMenu ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
