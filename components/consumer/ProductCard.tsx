"use client";

import Image from "next/image";
import { RefreshCw, Star } from "lucide-react";
import type { Product } from "@/types";
import { formatIDR } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white text-left shadow-sm transition hover:shadow-md"
    >
      <div className="relative h-32 bg-slate-200">
        <Image
          src={product.img}
          alt={product.name}
          fill
          sizes="(max-width:768px) 50vw, 200px"
          className="object-cover"
        />
        <div className="absolute right-2 top-2 flex items-center gap-1 rounded-lg bg-white/90 px-2 py-1 text-xs font-bold text-brand-700 backdrop-blur">
          <RefreshCw className="h-3 w-3" />+{product.points}
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between p-3">
        <div>
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {product.umkm}
          </p>
          <h4 className="mb-2 line-clamp-2 text-xs font-bold leading-tight text-slate-800">
            {product.name}
          </h4>
        </div>
        <div>
          <div className="mb-2 flex items-center gap-1 text-[10px] text-slate-500">
            <Star className="h-3 w-3 fill-gold-500 text-gold-500" />
            {product.rating} | Terjual {product.sold}
          </div>
          <div className="text-sm font-bold text-brand-600">
            {formatIDR(product.price)}
          </div>
        </div>
      </div>
    </button>
  );
}
