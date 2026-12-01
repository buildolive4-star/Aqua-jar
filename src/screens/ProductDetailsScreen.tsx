import React, { useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Clock,
  Droplets,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { APP_IMAGES } from '../data/images';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailsScreen: React.FC = () => {
  const { selectedProductId, getCartQty, addToCart, updateCartQty, navigate, goBack } = useApp();

  const product = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  const cartQty = getCartQty(product.id);
  const [localQty, setLocalQty] = useState(Math.max(1, cartQty));

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.categoryId === product.categoryId || p.isPopular)
  ).slice(0, 3);

  const handleAddToCart = () => {
    if (cartQty === 0) {
      addToCart(product.id, localQty);
    } else {
      updateCartQty(product.id, localQty);
    }
  };

  const handleBuyNow = () => {
    if (cartQty === 0) {
      addToCart(product.id, localQty);
    } else {
      updateCartQty(product.id, localQty);
    }
    navigate('checkout');
  };

  return (
    <div className="space-y-8">
      {/* Desktop Back Breadcrumb */}
      <button
        type="button"
        onClick={goBack}
        className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0878D1] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </button>

      {/* Main Contiguous Product Module */}
      <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Product Image Column */}
        <div className="lg:col-span-6 bg-[#F6FAFD] p-6 sm:p-10 flex items-center justify-center relative">
          <div className="w-full max-w-md aspect-square rounded-2xl overflow-hidden bg-white shadow-xs border border-slate-100">
            <SafeImage
              src={APP_IMAGES[product.imageKey]}
              alt={product.name}
              fallbackLabel={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.discountPercent > 0 && (
            <span className="absolute top-6 left-6 bg-[#0878D1] text-white text-xs font-bold px-3 py-1 rounded-lg tabular-nums">
              Save {product.discountPercent}%
            </span>
          )}
        </div>

        {/* Purchase Details Column */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col">
          {/* Unboxed Metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#0878D1]">{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{product.volume}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-slate-800 font-semibold">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              {product.rating} ({product.reviewCount.toLocaleString()})
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 leading-tight [text-wrap:balance]">
            {product.name}
          </h1>

          <p className="text-sm text-slate-600 mt-3 leading-relaxed">{product.description}</p>

          {/* Price & Delivery Estimate */}
          <div className="mt-5 p-4 rounded-2xl bg-[#F6FAFD] flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                  ₹{product.price}
                </span>
                {product.mrp > product.price && (
                  <span className="text-sm text-slate-400 line-through tabular-nums">
                    ₹{product.mrp}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Inclusive of all taxes · {product.stockNote}</p>
            </div>
            <div className="text-right">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0878D1]">
                <Clock className="w-4 h-4" />
                Delivery in {product.deliveryEstimate}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Free delivery above ₹149</p>
            </div>
          </div>

          {/* Jar Deposit Info (if applicable) */}
          {product.isReturnableJar && (
            <div className="mt-4 p-4 rounded-2xl bg-[#E8F8FF]/70 border border-[#36C5E8]/30 flex items-start gap-3">
              <RefreshCw className="w-4 h-4 text-[#0878D1] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-slate-700">
                <p className="font-semibold text-slate-900">
                  Refundable Jar Deposit: ₹{product.jarDeposit}/jar
                </p>
                <p className="mt-0.5">
                  Hand over an empty standard {product.volume} jar at delivery to pay{' '}
                  <strong className="text-[#0878D1]">₹0 deposit</strong>. Deposit is 100% refundable whenever you return the jar.
                </p>
              </div>
            </div>
          )}

          {/* Available Offers */}
          <div className="mt-5 space-y-2">
            <p className="text-xs font-semibold text-slate-900">Available Offers</p>
            {product.offersText.map((offer) => (
              <p key={offer} className="flex items-start gap-2 text-xs text-slate-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0878D1] shrink-0 mt-0.5" />
                <span>{offer}</span>
              </p>
            ))}
          </div>

          {/* Quantity & Primary Purchase CTAs */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="inline-flex items-center justify-between border border-slate-200 rounded-xl h-12 px-1 bg-white sm:w-32 shrink-0">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setLocalQty((q) => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold text-slate-900 tabular-nums">{localQty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setLocalQty((q) => q + 1)}
                className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 h-12 px-5 rounded-xl bg-[#E8F8FF] text-[#0878D1] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#d8f3ff] transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{cartQty > 0 ? `Update Cart (${localQty})` : `Add to Cart · ₹${product.price * localQty}`}</span>
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 h-12 px-5 rounded-xl bg-[#0878D1] text-white text-sm font-semibold hover:bg-[#0663AE] active:scale-[0.98] transition-all cursor-pointer"
            >
              Buy Now
            </button>
          </div>

          {product.isReturnableJar && (
            <button
              type="button"
              onClick={() => navigate('subscriptions')}
              className="mt-3 w-full h-11 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0878D1] hover:text-[#0878D1] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <CalendarClock className="w-4 h-4" />
              Subscribe Daily or Weekly & Save 8%
            </button>
          )}
        </div>
      </div>

      {/* Water Quality & Brand Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Droplets className="w-5 h-5 text-[#0878D1]" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Water Quality & Lab Report
            </h2>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-3.5 rounded-xl bg-[#F6FAFD]">
              <dt className="text-xs text-slate-500">TDS Level</dt>
              <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                {product.waterQuality.tds}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F6FAFD]">
              <dt className="text-xs text-slate-500">pH Balance</dt>
              <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                {product.waterQuality.ph}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F6FAFD]">
              <dt className="text-xs text-slate-500">Purification Process</dt>
              <dd className="font-semibold text-slate-900 mt-0.5">
                {product.waterQuality.purification}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F6FAFD]">
              <dt className="text-xs text-slate-500">Mineral Composition</dt>
              <dd className="font-semibold text-slate-900 mt-0.5">
                {product.waterQuality.minerals}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-[#0878D1]" />
              <h2 className="font-display text-lg font-bold text-slate-900">Brand & Certification</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{product.brandDetails}</p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100">
            <p className="text-xs text-slate-500">Quality Certification</p>
            <p className="text-xs font-semibold text-slate-900 mt-0.5">
              {product.waterQuality.certification}
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section>
        <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
          Frequently Ordered Together
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} compact />
          ))}
        </div>
      </section>
    </div>
  );
};
