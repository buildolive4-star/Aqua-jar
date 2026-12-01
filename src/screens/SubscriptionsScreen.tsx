import React, { useState } from 'react';
import {
  CalendarClock,
  Clock,
  Minus,
  Pause,
  Play,
  Plus,
  Settings2,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { SubscriptionFrequency } from '../types';

const FREQUENCIES: { id: SubscriptionFrequency; desc: string }[] = [
  { id: 'Daily', desc: 'Delivered every morning' },
  { id: 'Alternate Day', desc: 'Every 2nd day' },
  { id: 'Weekly', desc: 'Pick preferred weekdays' },
  { id: 'Monthly', desc: 'Bulk monthly refill pack' },
];

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SUB_SLOTS = ['06:00 AM – 07:00 AM', '07:00 AM – 08:00 AM', '08:00 AM – 09:00 AM', '06:00 PM – 07:00 PM'];

export const SubscriptionsScreen: React.FC = () => {
  const {
    subscriptions,
    createSubscription,
    toggleSubscriptionStatus,
    cancelSubscription,
    updateSubscriptionSchedule,
  } = useApp();

  const jarProducts = PRODUCTS.filter((p) => p.isReturnableJar);

  const [selectedProductId, setSelectedProductId] = useState(jarProducts[0].id);
  const [frequency, setFrequency] = useState<SubscriptionFrequency>('Daily');
  const [jarQty, setJarQty] = useState(1);
  const [timeSlot, setTimeSlot] = useState(SUB_SLOTS[1]);
  const [days, setDays] = useState<string[]>(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
  const [editingSubId, setEditingSubId] = useState<string | null>(null);

  const chosenProduct = jarProducts.find((p) => p.id === selectedProductId) || jarProducts[0];
  const discountedUnit = Math.round(chosenProduct.price * 0.92);

  const toggleDay = (day: string) => {
    setDays((prev) =>
      prev.includes(day)
        ? prev.length > 1
          ? prev.filter((d) => d !== day)
          : prev
        : [...prev, day]
    );
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createSubscription({
      productId: selectedProductId,
      frequency,
      jarQuantity: jarQty,
      timeSlot,
      daysOfWeek: days,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Water Subscriptions
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Automate daily, alternate-day, weekly, or monthly water jar deliveries with 8% subscriber savings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Active & Paused Subscriptions */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-base font-bold text-slate-900">
            My Subscription Plans ({subscriptions.length})
          </h2>

          {subscriptions.map((sub) => {
            const isEditing = editingSubId === sub.id;
            const statusColor =
              sub.status === 'Active'
                ? 'text-emerald-700'
                : sub.status === 'Paused'
                  ? 'text-amber-700'
                  : 'text-rose-600';

            return (
              <div
                key={sub.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-slate-900">{sub.id}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#0878D1]">{sub.frequency}</span>
                      <span aria-hidden="true">·</span>
                      <span className={`font-semibold ${statusColor}`}>{sub.status}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 mt-1">
                      {sub.productName}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      {sub.jarQuantity} jar{sub.jarQuantity > 1 ? 's' : ''} per delivery · {sub.timeSlot}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-display text-lg font-bold text-slate-900 tabular-nums">
                      ₹{sub.pricePerDelivery}
                    </p>
                    <p className="text-[11px] text-emerald-700 font-medium tabular-nums">
                      Saves ₹{sub.monthlySavings}/mo
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#F6FAFD] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-[#0878D1]" />
                    Next delivery: <strong className="text-slate-900">{sub.nextDeliveryDate}</strong>
                  </span>
                  <span className="text-slate-500">Started {sub.startDate}</span>
                </div>

                {/* Inline Schedule Manager */}
                {isEditing && sub.status !== 'Cancelled' && (
                  <div className="p-4 rounded-xl bg-[#E8F8FF]/50 border border-[#36C5E8]/30 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Delivery Slot
                        </label>
                        <select
                          value={sub.timeSlot}
                          onChange={(e) =>
                            updateSubscriptionSchedule(sub.id, { timeSlot: e.target.value })
                          }
                          className="w-full h-10 px-3 rounded-lg bg-white border border-slate-200 text-xs font-medium"
                        >
                          {SUB_SLOTS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Frequency
                        </label>
                        <select
                          value={sub.frequency}
                          onChange={(e) =>
                            updateSubscriptionSchedule(sub.id, {
                              frequency: e.target.value as SubscriptionFrequency,
                            })
                          }
                          className="w-full h-10 px-3 rounded-lg bg-white border border-slate-200 text-xs font-medium"
                        >
                          {FREQUENCIES.map((f) => (
                            <option key={f.id} value={f.id}>
                              {f.id}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700">Jars per delivery</span>
                      <div className="inline-flex items-center bg-white border border-slate-200 rounded-lg">
                        <button
                          type="button"
                          onClick={() =>
                            updateSubscriptionSchedule(sub.id, {
                              jarQuantity: Math.max(1, sub.jarQuantity - 1),
                            })
                          }
                          className="w-8 h-8 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold tabular-nums">
                          {sub.jarQuantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateSubscriptionSchedule(sub.id, {
                              jarQuantity: sub.jarQuantity + 1,
                            })
                          }
                          className="w-8 h-8 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {sub.status !== 'Cancelled' && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleSubscriptionStatus(sub.id)}
                      className={`h-10 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        sub.status === 'Active'
                          ? 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                          : 'bg-[#0878D1] text-white hover:bg-[#0663AE]'
                      }`}
                    >
                      {sub.status === 'Active' ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          Pause Plan
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          Resume Plan
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingSubId(isEditing ? null : sub.id)}
                      className="h-10 px-4 rounded-xl bg-[#F6FAFD] border border-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-100 cursor-pointer"
                    >
                      <Settings2 className="w-3.5 h-3.5" />
                      {isEditing ? 'Done Editing' : 'Manage Schedule'}
                    </button>

                    <button
                      type="button"
                      onClick={() => cancelSubscription(sub.id)}
                      className="h-10 px-3.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 inline-flex items-center gap-1.5 ml-auto cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Create New Subscription Builder */}
        <form
          onSubmit={handleCreate}
          className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-5"
        >
          <div className="flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-[#0878D1]" />
            <h2 className="font-display text-base font-bold text-slate-900">
              Start a New Subscription
            </h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Choose Water Jar
            </label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:outline-none focus:border-[#0878D1]"
            >
              {jarProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — ₹{Math.round(p.price * 0.92)}/jar
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Delivery Frequency
            </label>
            <div className="grid grid-cols-2 gap-2">
              {FREQUENCIES.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFrequency(f.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    frequency === f.id
                      ? 'border-[#0878D1] bg-[#E8F8FF]/60'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <p className="text-xs font-bold text-slate-900">{f.id}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{f.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {frequency === 'Weekly' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Select Delivery Days
              </label>
              <div className="flex flex-wrap gap-1.5">
                {WEEKDAYS.map((day) => {
                  const active = days.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`w-10 h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0878D1] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Jar Quantity
              </label>
              <div className="h-11 inline-flex items-center justify-between w-full border border-slate-200 rounded-xl px-1">
                <button
                  type="button"
                  onClick={() => setJarQty((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-bold tabular-nums">{jarQty}</span>
                <button
                  type="button"
                  onClick={() => setJarQty((q) => q + 1)}
                  className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Preferred Slot
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-slate-200 bg-white text-xs font-medium focus:outline-none focus:border-[#0878D1]"
              >
                {SUB_SLOTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F6FAFD] flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Subscriber Rate (8% Off)</p>
              <p className="font-display text-xl font-bold text-slate-900 tabular-nums">
                ₹{discountedUnit * jarQty}
                <span className="text-xs font-normal text-slate-500"> / delivery</span>
              </p>
            </div>
            <button
              type="submit"
              className="h-11 px-5 rounded-xl bg-[#0878D1] text-white text-xs font-semibold hover:bg-[#0663AE] cursor-pointer"
            >
              Activate Plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
