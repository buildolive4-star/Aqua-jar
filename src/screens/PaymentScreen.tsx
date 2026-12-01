import React, { useState } from 'react';
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Lock,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const PAYMENT_OPTIONS = [
  { id: 'Google Pay (UPI)', group: 'UPI', label: 'Google Pay', sub: 'Instant UPI verification · Zero fees' },
  { id: 'PhonePe (UPI)', group: 'UPI', label: 'PhonePe', sub: 'Fast 1-tap UPI payment' },
  { id: 'Paytm UPI', group: 'UPI', label: 'Paytm', sub: 'UPI & Paytm Postpaid supported' },
  { id: 'Custom UPI ID', group: 'UPI', label: 'Other UPI ID', sub: 'Enter any BHIM / Bank UPI handle' },
  { id: 'Debit / Credit Card', group: 'Card', label: 'Debit / Credit Card', sub: 'Visa, Mastercard, RuPay' },
  { id: 'Aqua Wallet', group: 'Wallet', label: 'Aqua Drop Wallet', sub: 'Fastest 1-click balance checkout' },
  { id: 'Cash on Delivery', group: 'COD', label: 'Cash on Delivery', sub: 'Pay cash or scan QR at your door' },
];

export const PaymentScreen: React.FC = () => {
  const {
    cart,
    cartTotals,
    walletBalance,
    checkoutDraft,
    updateCheckoutDraft,
    placeOrder,
    navigate,
    pushToast,
  } = useApp();

  const [selectedMethod, setSelectedMethod] = useState(checkoutDraft.paymentMethod || 'Google Pay (UPI)');
  const [upiId, setUpiId] = useState('rohan@okhdfcbank');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8842');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('429');
  const [processing, setProcessing] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  const payableAmount = cart.length > 0 ? cartTotals.total : 158;
  const walletInsufficient = selectedMethod === 'Aqua Wallet' && walletBalance < payableAmount;

  const handleConfirmPayment = () => {
    if (cart.length === 0) {
      pushToast('Your cart is empty. Add items first to place an order.', 'warning');
      navigate('products', { categoryId: 'jar-20l', search: '' });
      return;
    }
    if (walletInsufficient) {
      pushToast('Wallet balance is lower than order total. Top up or pick UPI.', 'warning');
      return;
    }
    setProcessing(true);
    updateCheckoutDraft({ paymentMethod: selectedMethod });

    window.setTimeout(() => {
      const created = placeOrder(selectedMethod);
      setProcessing(false);
      if (created) {
        setConfirmedOrderId(created.id);
      }
    }, 850);
  };

  if (confirmedOrderId) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 text-center my-6">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <p className="text-xs font-semibold text-[#0878D1] font-mono">
          ORDER #{confirmedOrderId} CONFIRMED
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5">
          Payment Successful!
        </h1>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          Your sealed water order is confirmed via <strong>{selectedMethod}</strong>. Our neighbourhood Aqua Hub is preparing your delivery.
        </p>

        <div className="mt-6 p-4 rounded-2xl bg-[#F6FAFD] text-left text-xs space-y-1.5">
          <div className="flex justify-between">
            <span className="text-slate-500">Delivery Slot</span>
            <span className="font-semibold text-slate-900">
              {checkoutDraft.deliveryDate} · {checkoutDraft.timeSlot}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Payment Mode</span>
            <span className="font-semibold text-slate-900">{selectedMethod}</span>
          </div>
        </div>

        <div className="mt-7 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => navigate('tracking', { orderId: confirmedOrderId })}
            className="flex-1 h-12 rounded-xl bg-[#0878D1] text-white text-sm font-semibold hover:bg-[#0663AE] cursor-pointer"
          >
            Track Live Order
          </button>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex-1 h-12 rounded-xl bg-[#E8F8FF] text-[#0878D1] text-sm font-semibold cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">Payment</h1>
          <p className="text-sm text-slate-500 mt-1">
            Choose UPI, Card, Aqua Wallet, or Cash on Delivery for fast checkout.
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-xs text-slate-500">Amount Payable</p>
          <p className="font-display text-2xl font-bold text-[#0878D1] tabular-nums">
            ₹{payableAmount}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          {PAYMENT_OPTIONS.map((opt) => {
            const active = selectedMethod === opt.id;
            const Icon =
              opt.group === 'UPI'
                ? Smartphone
                : opt.group === 'Card'
                  ? CreditCard
                  : opt.group === 'Wallet'
                    ? Wallet
                    : Banknote;

            return (
              <div
                key={opt.id}
                onClick={() => setSelectedMethod(opt.id)}
                className={`bg-white rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer ${
                  active ? 'border-[#0878D1] ring-2 ring-[#E8F8FF]' : 'border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        active ? 'bg-[#0878D1] text-white' : 'bg-[#F6FAFD] text-[#0878D1]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{opt.label}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {opt.id === 'Aqua Wallet'
                          ? `Available balance: ₹${walletBalance}`
                          : opt.sub}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      active ? 'border-[#0878D1]' : 'border-slate-300'
                    }`}
                  >
                    {active && <span className="w-2.5 h-2.5 rounded-full bg-[#0878D1]" />}
                  </span>
                </div>

                {/* Contextual inputs */}
                {active && opt.id === 'Custom UPI ID' && (
                  <div className="mt-4 pt-4 border-t border-slate-100" onClick={(e) => e.stopPropagation()}>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Enter UPI ID
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="name@bankupi"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0878D1]"
                    />
                  </div>
                )}

                {active && opt.id === 'Debit / Credit Card' && (
                  <div
                    className="mt-4 pt-4 border-t border-slate-100 space-y-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="Card Number"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#0878D1]"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="h-11 px-3.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#0878D1]"
                      />
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="CVV"
                        className="h-11 px-3.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#0878D1]"
                      />
                    </div>
                  </div>
                )}

                {active && opt.id === 'Aqua Wallet' && walletInsufficient && (
                  <div
                    className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-amber-700 font-medium">
                      Need ₹{payableAmount - walletBalance} more in wallet
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('wallet')}
                      className="font-semibold text-[#0878D1] hover:underline cursor-pointer"
                    >
                      Add Money
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Confirmation Panel */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-5">
          <h2 className="font-display text-base font-bold text-slate-900">Payment Confirmation</h2>

          <div className="p-4 rounded-xl bg-[#F6FAFD] space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Selected Method</span>
              <span className="font-semibold text-slate-900">{selectedMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Aqua Wallet Balance</span>
              <span className="font-semibold text-slate-900 tabular-nums">₹{walletBalance}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-200/70 text-sm">
              <span className="font-semibold text-slate-900">Total Payable</span>
              <span className="font-display font-bold text-[#0878D1] tabular-nums">
                ₹{payableAmount}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={processing || walletInsufficient}
            onClick={handleConfirmPayment}
            className="w-full h-12 rounded-xl bg-[#0878D1] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#0663AE] disabled:opacity-50 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            <span>
              {processing
                ? 'Confirming Payment…'
                : selectedMethod === 'Cash on Delivery'
                  ? `Confirm COD Order · ₹${payableAmount}`
                  : `Pay ₹${payableAmount} Securely`}
            </span>
          </button>

          <p className="text-[11px] text-slate-500 text-center">
            Prototype simulation — no real card or UPI charge will occur.
          </p>
        </div>
      </div>
    </div>
  );
};
