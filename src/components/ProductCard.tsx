import React from 'react';
import { Minus, Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { APP_IMAGES } from '../data/images';
import { useApp } from '../context/AppContext';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, compact = false }) => {
  const { getCartQty, addToCart, updateCartQty, navigate } = useApp();
  const qty = getCartQty(product.id);
  const imgSrc = APP_IMAGES[product.imageKey];

  return (
    <article className="group flex flex-col bg-white border border-slate-200/80 rounded-2xl overflow-hidden transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md hover:shadow-slate-200/60">
      <button
        type="button"
        onClick={() => navigate('product-details', { productId: product.id })}
        className="relative aspect-[4/3] w-full bg-[#F6FAFD] overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] focus-visible:ring-inset"
      >
        <SafeImage
          src={imgSrc}
          alt={product.name}
          fallbackLabel={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {product.discountPercent > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-[#0878D1] text-white text-[11px] font-semibold px-2 py-0.5 rounded-md tabular-nums">
            {product.discountPercent}% OFF
          </span>
        )}
      </button>

      <div className={`flex flex-col flex-1 ${compact ? 'p-3' : 'p-4'}`}>
        {/* Clean unboxed metadata line — zero-pill discipline */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1 truncate">
          <span className="font-medium text-[#0878D1]">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span>{product.volume}</span>
          <span aria-hidden="true">·</span>
          <span>{product.deliveryEstimate}</span>
        </div>

        <button
          type="button"
          onClick={() => navigate('product-details', { productId: product.id })}
          className="text-left focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="font-display text-[15px] font-semibold text-slate-900 leading-snug line-clamp-2 min-h-[2.5rem]">
            {product.name}
          </h3>
        </button>

        <div className="flex items-center gap-1.5 mt-1.5 text-xs text-slate-500">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
          <span className="font-semibold text-slate-800 tabular-nums">{product.rating}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{product.reviewCount.toLocaleString()}</span>
          {product.isReturnableJar && (
            <>
              <span aria-hidden="true">·</span>
              <span className="truncate">Exchangeable</span>
            </>
          )}
        </div>

        <div className="mt-auto pt-3 flex items-center justify-between gap-2 border-t border-slate-100 mt-3">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-base font-bold text-slate-900 tabular-nums">
              ₹{product.price}
            </span>
            {product.mrp > product.price && (
              <span className="text-xs text-slate-400 line-through tabular-nums">
                ₹{product.mrp}
              </span>
            )}
          </div>

          {qty === 0 ? (
            <button
              type="button"
              onClick={() => addToCart(product.id, 1)}
              className="min-h-[38px] px-4 rounded-xl bg-[#E8F8FF] text-[#0878D1] font-semibold text-xs hover:bg-[#0878D1] hover:text-white active:scale-[0.97] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add
            </button>
          ) : (
            <div className="inline-flex items-center bg-[#0878D1] text-white rounded-xl overflow-hidden shrink-0">
              <button
                type="button"
                aria-label={`Decrease quantity of ${product.name}`}
                onClick={() => updateCartQty(product.id, qty - 1)}
                className="w-9 h-[38px] flex items-center justify-center hover:bg-[#0663AE] transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-xs font-bold tabular-nums">{qty}</span>
              <button
                type="button"
                aria-label={`Increase quantity of ${product.name}`}
                onClick={() => updateCartQty(product.id, qty + 1)}
                className="w-9 h-[38px] flex items-center justify-center hover:bg-[#0663AE] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
