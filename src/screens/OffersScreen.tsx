import React, { useState } from 'react';
import { Check, Copy, Gift, Tag } from 'lucide-react';
import { COUPONS } from '../data/mockData';
import { useApp } from '../context/AppContext';

type OfferFilter = 'All' | 'First Order' | 'Subscription' | 'Cashback' | 'Referral' | 'Flat Offer';

export const OffersScreen: React.FC = () => {
  const { appliedCoupon, applyCouponCode, navigate, pushToast, user } = useApp();
  const [filter, setFilter] = useState<OfferFilter>('All');

  const visibleCoupons =
    filter === 'All' ? COUPONS : COUPONS.filter((c) => c.category === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Offers & Coupons
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Tap any coupon to apply instant discounts, subscription savings, or wallet cashback to your cart.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {(['All', 'First Order', 'Subscription', 'Cashback', 'Referral', 'Flat Offer'] as OfferFilter[]).map(
          (cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`h-10 px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                filter === cat
                  ? 'bg-[#0878D1] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-[#0878D1]'
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleCoupons.map((coupon) => {
          const isApplied = appliedCoupon?.code === coupon.code;
          return (
            <article
              key={coupon.code}
              className={`bg-white rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                isApplied ? 'border-[#0878D1] ring-2 ring-[#E8F8FF]' : 'border-slate-200/80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0878D1] inline-flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    {coupon.category}
                  </span>
                  <span className="text-slate-400">{coupon.expiry}</span>
                </div>

                <h2 className="font-display text-lg font-bold text-slate-900 mt-2">
                  {coupon.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{coupon.description}</p>
                <p className="text-xs text-slate-500 mt-2 tabular-nums">
                  Minimum cart value: ₹{coupon.minOrder}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(coupon.code).catch(() => {});
                    pushToast(`Copied code ${coupon.code}`);
                  }}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F6FAFD] border border-dashed border-slate-300 font-mono text-xs font-bold text-slate-800 hover:border-[#0878D1] cursor-pointer"
                >
                  {coupon.code}
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const ok = applyCouponCode(coupon.code);
                    if (ok) navigate('cart');
                  }}
                  className={`h-10 px-5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isApplied
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-[#0878D1] text-white hover:bg-[#0663AE]'
                  }`}
                >
                  {isApplied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Applied
                    </>
                  ) : (
                    'Apply Coupon'
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Referral Offer Highlight */}
      <div className="bg-[#E8F8FF] rounded-2xl border border-[#36C5E8]/30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="w-11 h-11 rounded-xl bg-[#0878D1] text-white flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5" />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Invite a Friend & Unlock ₹100 Wallet Credit
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Share your personal referral code <strong className="font-mono text-[#0878D1]">{user.referralCode}</strong> with neighbours.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(user.referralCode).catch(() => {});
            pushToast(`Copied referral code ${user.referralCode}`);
          }}
          className="h-11 px-5 rounded-xl bg-[#0878D1] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          Share Referral Code
        </button>
      </div>
    </div>
  );
};
