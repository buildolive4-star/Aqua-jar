import React from 'react';
import { ArrowRight, Calendar, Clock, CreditCard, MapPin, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, TIME_SLOTS } from '../data/mockData';

const DELIVERY_DATES = [
  { id: 'Today', label: 'Today', sub: '30 Nov' },
  { id: 'Tomorrow', label: 'Tomorrow', sub: '01 Dec' },
  { id: '02 Dec', label: 'Wed', sub: '02 Dec' },
];

export const CheckoutScreen: React.FC = () => {
  const {
    cart,
    activeAddress,
    checkoutDraft,
    updateCheckoutDraft,
    cartTotals,
    appliedCoupon,
    navigate,
  } = useApp();

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center max-w-lg mx-auto">
        <h1 className="font-display text-xl font-bold text-slate-900">No items ready for checkout</h1>
        <p className="text-sm text-slate-500 mt-1">Add water jars or bottles to your cart first.</p>
        <button
          type="button"
          onClick={() => navigate('products', { categoryId: 'all', search: '' })}
          className="mt-5 h-11 px-6 rounded-xl bg-[#0878D1] text-white text-sm font-semibold cursor-pointer"
        >
          Shop Water Jars
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">Checkout</h1>
        <p className="text-sm text-slate-500 mt-1">
          Verify your delivery address, choose express or scheduled slot, and proceed to payment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Delivery Details */}
        <div className="lg:col-span-7 space-y-5">
          {/* Delivery Address Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#E8F8FF] text-[#0878D1] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#0878D1]">
                    Delivering to {activeAddress.customName || activeAddress.label}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {activeAddress.line1}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {activeAddress.area}, {activeAddress.city} — {activeAddress.pincode}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('location')}
                className="text-xs font-semibold text-[#0878D1] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Change
              </button>
            </div>

            <div className="mt-4 pt-3.5 border-t border-slate-100">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Delivery Instructions
              </label>
              <input
                type="text"
                value={checkoutDraft.instructions}
                onChange={(e) => updateCheckoutDraft({ instructions: e.target.value })}
                placeholder="e.g. Ring bell once, exchange 2 empty jars at door"
                className="w-full h-10 px-3.5 rounded-xl bg-[#F6FAFD] border border-slate-200 text-xs focus:outline-none focus:border-[#0878D1] focus:bg-white"
              />
            </div>
          </div>

          {/* Delivery Date & Time Slot */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-5">
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 inline-flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-[#0878D1]" />
                Select Delivery Date
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {DELIVERY_DATES.map((d) => {
                  const active = checkoutDraft.deliveryDate === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => updateCheckoutDraft({ deliveryDate: d.id })}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#0878D1] bg-[#E8F8FF]/60 text-slate-900'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      <p className="text-xs font-bold">{d.label}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{d.sub}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 inline-flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-[#0878D1]" />
                Select Delivery Time Slot
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TIME_SLOTS.map((slot) => {
                  const active = checkoutDraft.timeSlot === slot.label;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => updateCheckoutDraft({ timeSlot: slot.label })}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#0878D1] bg-[#E8F8FF]/60'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <p className="text-xs font-bold text-slate-900">{slot.label}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{slot.sub}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Payment Preview */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#E8F8FF] text-[#0878D1] flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs text-slate-500">Preferred Payment Method</p>
                <p className="text-sm font-semibold text-slate-900">{checkoutDraft.paymentMethod}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('payment')}
              className="text-xs font-semibold text-[#0878D1] hover:underline cursor-pointer"
            >
              Choose Method
            </button>
          </div>
        </div>

        {/* Right: Order Summary & Final CTA */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-5">
          <h2 className="font-display text-base font-bold text-slate-900">Order Summary</h2>

          <ul className="divide-y divide-slate-100 text-sm">
            {cart.map((item) => {
              const p = PRODUCTS.find((x) => x.id === item.productId);
              if (!p) return null;
              return (
                <li key={item.productId} className="py-2.5 flex justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900 truncate">
                      {item.quantity} × {p.name}
                    </p>
                    <p className="text-xs text-slate-500">{p.volume}</p>
                  </div>
                  <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                    ₹{p.price * item.quantity}
                  </span>
                </li>
              );
            })}
          </ul>

          <dl className="space-y-2 pt-3 border-t border-slate-100 text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>Subtotal</dt>
              <dd className="tabular-nums font-medium text-slate-900">₹{cartTotals.subtotal}</dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Delivery Fee</dt>
              <dd className="tabular-nums font-medium">
                {cartTotals.deliveryCharge === 0 ? (
                  <span className="text-emerald-700">FREE</span>
                ) : (
                  `₹${cartTotals.deliveryCharge}`
                )}
              </dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Jar Security Deposit</dt>
              <dd className="tabular-nums font-medium text-slate-900">₹{cartTotals.jarDeposit}</dd>
            </div>
            {cartTotals.discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Coupon ({appliedCoupon?.code})</dt>
                <dd className="tabular-nums font-semibold">−₹{cartTotals.discount}</dd>
              </div>
            )}
          </dl>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">Final Payable Amount</span>
            <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
              ₹{cartTotals.total}
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate('payment')}
            className="w-full h-12 rounded-xl bg-[#0878D1] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#0663AE] active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Place Order · Pay ₹{cartTotals.total}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0878D1]" />
            100% sealed jar hygiene & instant refund guarantee
          </p>
        </div>
      </div>
    </div>
  );
};
