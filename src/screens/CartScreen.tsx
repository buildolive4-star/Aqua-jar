import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  RefreshCw,
  ShoppingCart,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { APP_IMAGES } from '../data/images';
import { SafeImage } from '../components/SafeImage';

export const CartScreen: React.FC = () => {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    cartTotals,
    checkoutDraft,
    updateCheckoutDraft,
    navigate,
  } = useApp();

  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const ok = applyCouponCode(couponInput);
    if (ok) setCouponInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 p-10 sm:p-14 text-center max-w-xl mx-auto my-6">
        <div className="w-16 h-16 rounded-2xl bg-[#E8F8FF] text-[#0878D1] flex items-center justify-center mx-auto mb-4">
          <ShoppingCart className="w-8 h-8" />
        </div>
        <h1 className="font-display text-2xl font-bold text-slate-900">Your cart is empty</h1>
        <p className="text-sm text-slate-500 mt-2">
          Add fresh 20L water jars, handled cans, or mineral bottle packs for 12-minute doorstep delivery.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('products', { categoryId: 'jar-20l', search: '' })}
            className="h-12 px-6 rounded-xl bg-[#0878D1] text-white text-sm font-semibold hover:bg-[#0663AE] cursor-pointer"
          >
            Browse 20L Water Jars
          </button>
          <button
            type="button"
            onClick={() => navigate('orders')}
            className="h-12 px-5 rounded-xl bg-[#E8F8FF] text-[#0878D1] text-sm font-semibold cursor-pointer"
          >
            Quick Reorder
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Shopping Cart
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          {cartTotals.deliveryCharge === 0
            ? 'Free express delivery unlocked on your order'
            : `Add ₹${149 - cartTotals.subtotal} more for free express delivery`}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Cart Items & Empty Jar Exchange Option */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100">
            {cart.map((item) => {
              const product = PRODUCTS.find((p) => p.id === item.productId);
              if (!product) return null;

              return (
                <div key={item.productId} className="p-4 sm:p-5 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('product-details', { productId: product.id })}
                    className="w-20 h-20 rounded-xl bg-[#F6FAFD] overflow-hidden shrink-0 cursor-pointer"
                  >
                    <SafeImage
                      src={APP_IMAGES[product.imageKey]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-500">
                      <span className="font-medium text-[#0878D1]">{product.brand}</span> · {product.volume}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('product-details', { productId: product.id })}
                      className="font-display text-sm sm:text-base font-semibold text-slate-900 text-left line-clamp-1 hover:text-[#0878D1] cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="font-bold text-sm text-slate-900 tabular-nums">
                        ₹{product.price * item.quantity}
                      </span>
                      <span className="text-xs text-slate-400 tabular-nums">
                        (₹{product.price} each)
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="inline-flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white">
                      <button
                        type="button"
                        aria-label={`Decrease ${product.name}`}
                        onClick={() => updateCartQty(product.id, item.quantity - 1)}
                        className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${product.name}`}
                        onClick={() => updateCartQty(product.id, item.quantity + 1)}
                        className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Smart Empty Jar Deposit Toggle */}
          {cartTotals.returnableJarCount > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#E8F8FF] text-[#0878D1] flex items-center justify-center shrink-0">
                  <RefreshCw className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="font-display text-sm font-bold text-slate-900">
                    Return {cartTotals.returnableJarCount} empty jar{cartTotals.returnableJarCount > 1 ? 's' : ''} on delivery?
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    {checkoutDraft.exchangeEmptyJars
                      ? 'Great! Refundable jar security deposit is waived (₹0).'
                      : 'Refundable deposit applies for new jars. You can claim 100% refund anytime in Empty Jar Management.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={checkoutDraft.exchangeEmptyJars}
                onClick={() =>
                  updateCheckoutDraft({ exchangeEmptyJars: !checkoutDraft.exchangeEmptyJars })
                }
                className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                  checkoutDraft.exchangeEmptyJars ? 'bg-[#0878D1]' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                    checkoutDraft.exchangeEmptyJars ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          )}
        </div>

        {/* Right: Coupon & Bill Summary */}
        <div className="lg:col-span-5 space-y-4">
          {/* Coupon Box */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-sm font-bold text-slate-900 inline-flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#0878D1]" />
                Apply Coupon
              </h2>
              <button
                type="button"
                onClick={() => navigate('offers')}
                className="text-xs font-semibold text-[#0878D1] hover:underline cursor-pointer"
              >
                View All Offers
              </button>
            </div>

            {appliedCoupon ? (
              <div className="p-3.5 rounded-xl bg-[#E8F8FF] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Check className="w-4 h-4 text-[#0878D1] shrink-0" />
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-bold text-[#0878D1]">
                      {appliedCoupon.code} Applied
                    </p>
                    <p className="text-xs text-slate-700 truncate">{appliedCoupon.title}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  aria-label="Remove coupon"
                  className="p-1.5 text-slate-500 hover:text-rose-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter FIRST50 or AQUA20"
                  className="flex-1 h-11 px-3.5 rounded-xl border border-slate-200 text-xs font-mono uppercase focus:outline-none focus:border-[#0878D1]"
                />
                <button
                  type="submit"
                  className="h-11 px-4 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
                >
                  Apply
                </button>
              </form>
            )}
          </div>

          {/* Bill Breakdown */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-slate-900">Bill Details</h2>

            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>Item Subtotal</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">₹{cartTotals.subtotal}</dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>Delivery Charges</dt>
                <dd className="font-semibold tabular-nums">
                  {cartTotals.deliveryCharge === 0 ? (
                    <span className="text-emerald-700">FREE</span>
                  ) : (
                    `₹${cartTotals.deliveryCharge}`
                  )}
                </dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>
                  Refundable Jar Deposit{' '}
                  {checkoutDraft.exchangeEmptyJars && cartTotals.returnableJarCount > 0 && (
                    <span className="text-xs text-emerald-700">(Exchanged)</span>
                  )}
                </dt>
                <dd className="font-semibold text-slate-900 tabular-nums">
                  ₹{cartTotals.jarDeposit}
                </dd>
              </div>
              {cartTotals.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <dt>Coupon Discount ({appliedCoupon?.code})</dt>
                  <dd className="font-semibold tabular-nums">−₹{cartTotals.discount}</dd>
                </div>
              )}
              {cartTotals.cashbackEarned > 0 && (
                <div className="flex justify-between text-[#0878D1]">
                  <dt>Wallet Cashback Upon Delivery</dt>
                  <dd className="font-semibold tabular-nums">+₹{cartTotals.cashbackEarned}</dd>
                </div>
              )}
            </dl>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">To Pay</p>
                <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                  ₹{cartTotals.total}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('checkout')}
                className="h-12 px-6 rounded-xl bg-[#0878D1] text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#0663AE] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
