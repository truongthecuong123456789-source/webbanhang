import { ShoppingCart } from "lucide-react";
import AppLink from "./AppLink";
import ImageBox from "./ImageBox";
import { formatPrice } from "../lib/format";
import type { Product } from "../types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div>
      <AppLink href="/product">
        <ImageBox src={product.image} className="h-44 md:h-64">
          {product.badge && (
            <span className="absolute right-2.5 top-2.5 z-10 bg-brand px-2 py-0.5 text-xs text-white">
              {product.badge}
            </span>
          )}
        </ImageBox>
        <h4 className="mt-3 font-medium">{product.name}</h4>
      </AppLink>

      <div className="my-2 font-bold">
        {formatPrice(product.price)}
        {product.oldPrice && (
          <s className="ml-2 text-sm font-normal text-neutral-400">{formatPrice(product.oldPrice)}</s>
        )}
      </div>

      <button className="flex w-full items-center justify-center gap-2 border border-brand py-2.5 text-brand hover:bg-brand hover:text-white">
        <ShoppingCart size={16} /> Thêm vào giỏ
      </button>
    </div>
  );
}
