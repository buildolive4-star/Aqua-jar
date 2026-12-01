import React, { useState } from 'react';
import { CheckCircle2, History, Minus, Plus, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PICKUP_SLOTS = ['Today, 04:00 PM – 05:00 PM', 'Today, 07:00 PM – 08:00 PM', 'Tomorrow, 08:00 AM – 09:00 AM'];

export const EmptyJarsScreen: React.FC = () => {
  const {
    jarsWithCustomer,
    jarsReturnedTotal,
    refundableDeposit,
    jarRecords,
    requestJarPickup,
    completeJarReturn,
    navigate,
  } = useApp();

  const [pickupCount, setPickupCount] = useState(1);
  const [pickupSlot, setPickupSlot] = useState(PICKUP_SLOTS[0]);
  const [pickupNote, setPickupNote] = useState('Empty jars placed outside main door');

  const handleRequestPickup = (e: React.FormEvent) => {
    e.preventDefault();
    if (jarsWithCustomer <= 0) return;
    requestJarPickup(Math.min(pickupCount, jarsWithCustomer), pickupSlot, pickupNote);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Empty Jar Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track jars at home, schedule free empty jar pickup, and receive instant security deposit refunds.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('wallet')}
          className="h-11 px-4 rounded-xl bg-[#E8F8FF] text-[#0878D1] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          View Aqua Wallet
        </button>
      </div>

      {/* 3 Key Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
          <p className="text-xs font-medium text-slate-500">Jars Currently With You</p>
          <p className="font-display text-3xl font-bold text-slate-900 mt-1 tabular-nums">
            {jarsWithCustomer}
          </p>
          <p className="text-xs text-[#0878D1] font-medium mt-1">Returnable 20L polycarbonate jars</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
          <p className="text-xs font-medium text-slate-500">Lifetime Jars Returned</p>
          <p className="font-display text-3xl font-bold text-slate-900 mt-1 tabular-nums">
            {jarsReturnedTotal}
          </p>
          <p className="text-xs text-emerald-700 font-medium mt-1">100% sanitized & recycled</p>
        </div>

        <div className="bg-[#0878D1] text-white rounded-2xl p-5">
          <p className="text-xs font-medium text-[#E8F8FF]">Refundable Security Deposit</p>
          <p className="font-display text-3xl font-bold mt-1 tabular-nums">₹{refundableDeposit}</p>
          <p className="text-xs text-[#E8F8FF] mt-1">₹150 refunded per returned jar</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Request Jar Pickup & Instant Return Action */}
        <div className="lg:col-span-6 space-y-5">
          <form
            onSubmit={handleRequestPickup}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#0878D1]" />
              <h2 className="font-display text-base font-bold text-slate-900">
                Request Free Empty Jar Pickup
              </h2>
            </div>

            {jarsWithCustomer === 0 ? (
              <p className="text-sm text-slate-600 bg-[#F6FAFD] p-4 rounded-xl">
                All returnable jars have been returned and your security deposit has been refunded.
              </p>
            ) : (
              <>
                <div className="flex items-center justify-between p-4 rounded-xl bg-[#F6FAFD]">
                  <div>
                    <p className="text-xs font-semibold text-slate-900">Number of Jars to Return</p>
                    <p className="text-[11px] text-slate-500 tabular-nums">
                      Est. deposit refund: ₹{Math.min(pickupCount, jarsWithCustomer) * 150}
                    </p>
                  </div>
                  <div className="inline-flex items-center bg-white border border-slate-200 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setPickupCount((c) => Math.max(1, c - 1))}
                      className="w-10 h-10 flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold tabular-nums">
                      {Math.min(pickupCount, jarsWithCustomer)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPickupCount((c) => Math.min(jarsWithCustomer, c + 1))}
                      className="w-10 h-10 flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Select Pickup Slot
                  </label>
                  <select
                    value={pickupSlot}
                    onChange={(e) => setPickupSlot(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-[#0878D1]"
                  >
                    {PICKUP_SLOTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Pickup Note
                  </label>
                  <input
                    type="text"
                    value={pickupNote}
                    onChange={(e) => setPickupNote(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0878D1]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="submit"
                    className="flex-1 h-12 rounded-xl bg-[#0878D1] text-white text-xs font-semibold hover:bg-[#0663AE] cursor-pointer"
                  >
                    Schedule Free Pickup
                  </button>
                  <button
                    type="button"
                    onClick={() => completeJarReturn(Math.min(pickupCount, jarsWithCustomer))}
                    className="flex-1 h-12 rounded-xl bg-[#E8F8FF] text-[#0878D1] text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#d6f2ff] cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Return Now & Refund ₹{Math.min(pickupCount, jarsWithCustomer) * 150}
                  </button>
                </div>
              </>
            )}

            <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0878D1] shrink-0" />
              Instant deposit credit straight into Aqua Wallet once the rider scans the jar QR.
            </p>
          </form>
        </div>

        {/* Right: Deposit History Ledger */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <History className="w-5 h-5 text-[#0878D1]" />
            <h2 className="font-display text-base font-bold text-slate-900">Deposit & Return History</h2>
          </div>

          <ul className="divide-y divide-slate-100">
            {jarRecords.map((rec) => (
              <li key={rec.id} className="py-3.5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900">{rec.type}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-500">{rec.date}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{rec.note}</p>
                </div>
                <div className="text-right shrink-0">
                  <p
                    className={`text-sm font-bold tabular-nums ${
                      rec.type === 'Deposit Refunded'
                        ? 'text-emerald-700'
                        : rec.type === 'Pickup Requested'
                          ? 'text-[#0878D1]'
                          : 'text-slate-900'
                    }`}
                  >
                    {rec.amount > 0
                      ? `${rec.type === 'Deposit Refunded' ? '+' : ''}₹${rec.amount}`
                      : `${rec.jarCount} Jar${rec.jarCount > 1 ? 's' : ''}`}
                  </p>
                  <p className="text-[11px] text-slate-500 inline-flex items-center gap-1 justify-end">
                    <CheckCircle2 className="w-3 h-3 text-[#0878D1]" />
                    {rec.status}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
