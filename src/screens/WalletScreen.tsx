import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Copy,
  Gift,
  Plus,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const TOPUP_PRESETS = [200, 500, 1000, 2000];

export const WalletScreen: React.FC = () => {
  const {
    walletBalance,
    cashbackTotal,
    referralRewardsTotal,
    promoCredits,
    walletTxns,
    addWalletMoney,
    user,
    pushToast,
  } = useApp();

  const [amount, setAmount] = useState('500');
  const [source, setSource] = useState('Google Pay UPI');

  const handleAddMoney = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!Number.isFinite(num) || num < 50) {
      pushToast('Enter a minimum top-up amount of ₹50.', 'warning');
      return;
    }
    addWalletMoney(Math.round(num), source);
  };

  const handleCopyReferral = () => {
    navigator.clipboard?.writeText(user.referralCode).catch(() => {});
    pushToast(`Referral code ${user.referralCode} copied! Share for ₹100 rewards.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Wallet & Rewards
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Instant 1-tap water jar payments, jar deposit refunds, cashback, and referral earnings.
        </p>
      </div>

      {/* Balance & Reward Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-[#0878D1] to-[#0E92DF] text-white rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-[#E8F8FF]">Available Balance</p>
            <Wallet className="w-5 h-5 text-[#E8F8FF]" />
          </div>
          <p className="font-display text-3xl font-bold mt-2 tabular-nums">₹{walletBalance}</p>
          <p className="text-xs text-[#E8F8FF] mt-1">Usable on all orders & subscriptions</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
          <p className="text-xs font-medium text-slate-500">Cashback Earned</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-2 tabular-nums">
            ₹{cashbackTotal}
          </p>
          <p className="text-xs text-emerald-700 font-medium mt-1">Auto-credited on delivery</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
          <p className="text-xs font-medium text-slate-500">Referral Rewards</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-2 tabular-nums">
            ₹{referralRewardsTotal}
          </p>
          <p className="text-xs text-[#0878D1] font-medium mt-1">₹100 per friend invited</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
          <p className="text-xs font-medium text-slate-500">Promotional Credits</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-2 tabular-nums">
            ₹{promoCredits}
          </p>
          <p className="text-xs text-slate-500 mt-1">Valid through Dec 2026</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Add Money & Referral Invite */}
        <div className="lg:col-span-5 space-y-5">
          <form
            onSubmit={handleAddMoney}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4"
          >
            <h2 className="font-display text-base font-bold text-slate-900">
              Add Money to Aqua Wallet
            </h2>

            <div className="grid grid-cols-4 gap-2">
              {TOPUP_PRESETS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(String(val))}
                  className={`h-10 rounded-xl text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                    amount === String(val)
                      ? 'bg-[#0878D1] text-white'
                      : 'bg-[#F6FAFD] text-slate-700 border border-slate-200 hover:border-[#0878D1]'
                  }`}
                >
                  +₹{val}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Custom Amount (₹)
              </label>
              <input
                type="number"
                min={50}
                max={10000}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-slate-200 text-sm font-bold tabular-nums focus:outline-none focus:border-[#0878D1]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Top-up Method
              </label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-[#0878D1]"
              >
                <option value="Google Pay UPI">Google Pay UPI</option>
                <option value="PhonePe UPI">PhonePe UPI</option>
                <option value="Paytm UPI">Paytm UPI</option>
                <option value="HDFC Debit Card">HDFC Debit Card</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#0878D1] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#0663AE] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add ₹{amount || 0} Instantly
            </button>
          </form>

          {/* Referral Card */}
          <div className="bg-[#E8F8FF] rounded-2xl border border-[#36C5E8]/30 p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#0878D1]">
              <Gift className="w-5 h-5" />
              <h3 className="font-display text-sm font-bold text-slate-900">
                Refer Neighbours, Earn ₹100
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Share your code with friends or apartment neighbours. They get ₹40 off their first 20L water jar and you earn ₹100 cashback.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-11 px-4 rounded-xl bg-white border border-dashed border-[#0878D1] flex items-center font-mono text-sm font-bold text-[#0878D1]">
                {user.referralCode}
              </div>
              <button
                type="button"
                onClick={handleCopyReferral}
                className="h-11 px-4 rounded-xl bg-[#0878D1] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#0663AE] cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy
              </button>
            </div>
          </div>
        </div>

        {/* Right: Transaction History */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-base font-bold text-slate-900">
              Transaction History
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {walletTxns.length} transactions
            </span>
          </div>

          <ul className="divide-y divide-slate-100">
            {walletTxns.map((txn) => (
              <li key={txn.id} className="py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      txn.type === 'credit'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {txn.category === 'Cashback' ? (
                      <Sparkles className="w-4 h-4" />
                    ) : txn.type === 'credit' ? (
                      <ArrowDownLeft className="w-4 h-4" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{txn.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {txn.category} · {txn.date}
                    </p>
                  </div>
                </div>
                <span
                  className={`font-display text-sm font-bold tabular-nums shrink-0 ${
                    txn.type === 'credit' ? 'text-emerald-700' : 'text-slate-900'
                  }`}
                >
                  {txn.type === 'credit' ? '+' : '−'}₹{txn.amount}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
