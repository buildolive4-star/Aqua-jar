import React, { useState } from 'react';
import {
  Bell,
  CalendarClock,
  ChevronRight,
  CreditCard,
  Edit3,
  Globe,
  HelpCircle,
  LayoutGrid,
  LogOut,
  MapPin,
  RefreshCw,
  RotateCcw,
  Tag,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScreenId, UserProfile } from '../types';

const LANGUAGES: UserProfile['language'][] = ['English', 'Hindi', 'Kannada', 'Tamil', 'Marathi'];

export const ProfileScreen: React.FC = () => {
  const {
    user,
    updateUser,
    logoutUser,
    navigate,
    addresses,
    subscriptions,
    jarsWithCustomer,
    walletBalance,
    unreadNotifCount,
    setIsScreenDrawerOpen,
    resetDemoData,
    pushToast,
  } = useApp();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      name: name.trim() || user.name,
      email: email.trim() || user.email,
      phone: phone.trim() || user.phone,
    });
    setEditing(false);
    pushToast('Personal details updated');
  };

  const toggleNotifPref = (key: keyof UserProfile['notificationSettings']) => {
    updateUser({
      notificationSettings: {
        ...user.notificationSettings,
        [key]: !user.notificationSettings[key],
      },
    });
  };

  const menuItems: {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    subtitle: string;
    target: ScreenId;
  }[] = [
    {
      icon: MapPin,
      label: 'Saved Addresses',
      subtitle: `${addresses.length} delivery locations saved`,
      target: 'location',
    },
    {
      icon: CalendarClock,
      label: 'My Subscriptions',
      subtitle: `${subscriptions.filter((s) => s.status === 'Active').length} active auto-delivery plan`,
      target: 'subscriptions',
    },
    {
      icon: RefreshCw,
      label: 'Empty Jar Management',
      subtitle: `${jarsWithCustomer} jars held · Manage returns & deposit`,
      target: 'empty-jars',
    },
    {
      icon: Wallet,
      label: 'Wallet & Rewards',
      subtitle: `₹${walletBalance} available balance`,
      target: 'wallet',
    },
    {
      icon: Tag,
      label: 'Offers & Coupons',
      subtitle: 'Apply discounts & referral rewards',
      target: 'offers',
    },
    {
      icon: CreditCard,
      label: 'Payment Methods',
      subtitle: 'UPI, Cards, Aqua Wallet & COD',
      target: 'payment',
    },
    {
      icon: Bell,
      label: 'Notifications',
      subtitle: `${unreadNotifCount} unread alerts`,
      target: 'notifications',
    },
    {
      icon: HelpCircle,
      label: 'Help & Support',
      subtitle: 'FAQs, Live Chat, WhatsApp & Complaints',
      target: 'support',
    },
  ];

  const initials = user.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Profile & Settings
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage personal details, delivery addresses, language, notifications, and account preferences.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsScreenDrawerOpen(true)}
          className="h-10 px-4 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-2 hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4 text-[#36C5E8]" />
          Open All 20 Screens
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: User Card, Edit Form, Language & Notification Settings */}
        <div className="lg:col-span-5 space-y-5">
          {/* Profile Identity Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-[#0878D1] text-white font-display text-xl font-bold flex items-center justify-center shrink-0">
                  {initials}
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-bold text-slate-900 truncate">
                    {user.name}
                  </h2>
                  <p className="text-xs text-slate-500 tabular-nums">{user.phone}</p>
                  <p className="text-xs text-slate-500 truncate">{user.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditing(!editing)}
                className="h-9 px-3 rounded-lg bg-[#E8F8FF] text-[#0878D1] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                {editing ? 'Cancel' : 'Edit'}
              </button>
            </div>

            {editing && (
              <form
                onSubmit={handleSaveProfile}
                className="mt-5 pt-4 border-t border-slate-100 space-y-3"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0878D1]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0878D1]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm tabular-nums focus:outline-none focus:border-[#0878D1]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-[#0878D1] text-white text-xs font-semibold hover:bg-[#0663AE] cursor-pointer"
                >
                  Save Changes
                </button>
              </form>
            )}
          </div>

          {/* Language Selection */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-4 h-4 text-[#0878D1]" />
              <h3 className="font-display text-sm font-bold text-slate-900">App Language</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    updateUser({ language: lang });
                    pushToast(`Language switched to ${lang}`);
                  }}
                  className={`h-9 px-3.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    user.language === lang
                      ? 'bg-[#0878D1] text-white'
                      : 'bg-[#F6FAFD] text-slate-700 border border-slate-200 hover:border-[#0878D1]'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3.5">
            <h3 className="font-display text-sm font-bold text-slate-900">Notification Settings</h3>
            {(
              [
                ['orderUpdates', 'Order & Rider Updates'],
                ['deliveryReminders', 'Empty Jar & Delivery Reminders'],
                ['subscriptionReminders', 'Subscription Schedule Alerts'],
                ['offersPromos', 'Offers, Coupons & Cashback'],
              ] as const
            ).map(([key, label]) => {
              const checked = user.notificationSettings[key];
              return (
                <div key={key} className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-700">{label}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={checked}
                    onClick={() => toggleNotifPref(key)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                      checked ? 'bg-[#0878D1]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                        checked ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Connected Account Menu & Logout */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigate(item.target)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 hover:bg-[#F6FAFD] transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[#E8F8FF] text-[#0878D1] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{item.subtitle}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('splash')}
              className="h-11 px-4 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Replay Splash & Onboarding
            </button>
            <button
              type="button"
              onClick={resetDemoData}
              className="h-11 px-4 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Prototype Data
            </button>
            <button
              type="button"
              onClick={logoutUser}
              className="h-11 px-5 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold inline-flex items-center gap-2 hover:bg-rose-100 ml-auto cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
