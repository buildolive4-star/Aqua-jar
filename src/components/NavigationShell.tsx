import React from 'react';
import {
  ArrowLeft,
  Bell,
  CalendarClock,
  ChevronDown,
  Grid2x2,
  Home,
  LayoutGrid,
  MapPin,
  Package,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScreenId } from '../types';
import { BrandLogo } from './BrandLogo';

const SCREEN_DIRECTORY: { id: ScreenId; num: string; label: string; group: string }[] = [
  { id: 'splash', num: '01', label: 'Splash Screen', group: 'Entry & Auth' },
  { id: 'onboarding', num: '02', label: 'Onboarding', group: 'Entry & Auth' },
  { id: 'auth', num: '03', label: 'Login / Signup', group: 'Entry & Auth' },
  { id: 'location', num: '04', label: 'Location Selection', group: 'Entry & Auth' },
  { id: 'home', num: '05', label: 'Home Dashboard', group: 'Shopping' },
  { id: 'categories', num: '06', label: 'Product Categories', group: 'Shopping' },
  { id: 'products', num: '07', label: 'Product Listing', group: 'Shopping' },
  { id: 'product-details', num: '08', label: 'Product Details', group: 'Shopping' },
  { id: 'cart', num: '09', label: 'Shopping Cart', group: 'Checkout & Orders' },
  { id: 'checkout', num: '10', label: 'Checkout Page', group: 'Checkout & Orders' },
  { id: 'payment', num: '11', label: 'Payment Page', group: 'Checkout & Orders' },
  { id: 'tracking', num: '12', label: 'Order Tracking', group: 'Checkout & Orders' },
  { id: 'orders', num: '13', label: 'Order History', group: 'Checkout & Orders' },
  { id: 'subscriptions', num: '14', label: 'Subscriptions', group: 'Services & Rewards' },
  { id: 'empty-jars', num: '15', label: 'Empty Jar Management', group: 'Services & Rewards' },
  { id: 'wallet', num: '16', label: 'Wallet & Rewards', group: 'Services & Rewards' },
  { id: 'offers', num: '17', label: 'Offers & Coupons', group: 'Services & Rewards' },
  { id: 'notifications', num: '18', label: 'Notifications', group: 'Account & Support' },
  { id: 'profile', num: '19', label: 'Profile & Settings', group: 'Account & Support' },
  { id: 'support', num: '20', label: 'Help & Support', group: 'Account & Support' },
];

const SCREEN_TITLES: Record<ScreenId, string> = {
  splash: 'AQUA DROP',
  onboarding: 'Welcome',
  auth: 'Sign In',
  location: 'Select Delivery Location',
  home: 'AQUA DROP',
  categories: 'Categories',
  products: 'Water Products',
  'product-details': 'Product Details',
  cart: 'Shopping Cart',
  checkout: 'Checkout',
  payment: 'Payment',
  tracking: 'Track Order',
  orders: 'My Orders',
  subscriptions: 'Subscriptions',
  'empty-jars': 'Empty Jars',
  wallet: 'Wallet & Rewards',
  offers: 'Offers & Coupons',
  notifications: 'Notifications',
  profile: 'Profile & Settings',
  support: 'Help & Support',
};

const BOTTOM_TABS: { id: ScreenId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'categories', label: 'Categories', icon: Grid2x2 },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'subscriptions', label: 'Subscriptions', icon: CalendarClock },
  { id: 'profile', label: 'Profile', icon: User },
];

const FULLSCREEN_SCREENS: ScreenId[] = ['splash', 'onboarding', 'auth'];
const PRIMARY_TAB_SCREENS: ScreenId[] = ['home', 'categories', 'orders', 'subscriptions', 'profile'];

interface NavigationShellProps {
  children: React.ReactNode;
}

export const NavigationShell: React.FC<NavigationShellProps> = ({ children }) => {
  const {
    currentScreen,
    navigate,
    goBack,
    activeAddress,
    cartCount,
    cartTotals,
    unreadNotifCount,
    isScreenDrawerOpen,
    setIsScreenDrawerOpen,
  } = useApp();

  const isFullscreen = FULLSCREEN_SCREENS.includes(currentScreen);
  const isPrimaryTab = PRIMARY_TAB_SCREENS.includes(currentScreen);
  const showFloatingCart =
    !isFullscreen &&
    cartCount > 0 &&
    ['home', 'categories', 'products', 'offers'].includes(currentScreen);

  const isTabActive = (tabId: ScreenId) => {
    if (tabId === 'categories' && (currentScreen === 'categories' || currentScreen === 'products' || currentScreen === 'product-details')) {
      return true;
    }
    if (tabId === 'orders' && (currentScreen === 'orders' || currentScreen === 'tracking')) {
      return true;
    }
    if (
      tabId === 'profile' &&
      ['profile', 'wallet', 'empty-jars', 'offers', 'notifications', 'support', 'location'].includes(currentScreen)
    ) {
      return true;
    }
    return currentScreen === tabId;
  };

  return (
    <div className="min-h-screen bg-[#F6FAFD] text-slate-900 flex flex-col">
      {/* Desktop Top Navigation Bar — Strict 3-Zone Contract */}
      {!isFullscreen && (
        <header className="hidden lg:block sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Brand Wordmark */}
            <button
              type="button"
              onClick={() => navigate('home')}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] rounded-lg cursor-pointer"
            >
              <BrandLogo size="md" />
            </button>

            {/* Zone 2: 5 clean single-line text navigation links */}
            <nav aria-label="Primary navigation" className="flex items-center gap-7 text-sm font-medium text-slate-600">
              {BOTTOM_TABS.map((tab) => {
                const active = isTabActive(tab.id);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => navigate(tab.id)}
                    className={`py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                      active
                        ? 'text-[#0878D1] border-[#0878D1] font-semibold'
                        : 'border-transparent hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => navigate('cart')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0878D1] text-white text-sm font-semibold hover:bg-[#0663AE] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Cart</span>
                {cartCount > 0 && (
                  <span className="bg-white/20 px-1.5 py-0.5 rounded-md text-xs tabular-nums">
                    {cartCount} · ₹{cartTotals.total}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Mobile Compact Sticky Top App Bar (<= 56px height) */}
      {!isFullscreen && (
        <header className="lg:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 h-14 px-4 flex items-center justify-between gap-3">
          {currentScreen === 'home' ? (
            <button
              type="button"
              onClick={() => navigate('location')}
              className="flex items-center gap-2 min-w-0 min-h-[44px] text-left cursor-pointer"
            >
              <span className="w-8 h-8 rounded-xl bg-[#E8F8FF] text-[#0878D1] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1 text-xs font-bold text-slate-900">
                  <span className="truncate">{activeAddress.label} · 12 mins</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                </span>
                <span className="block text-[11px] text-slate-500 truncate max-w-[205px]">
                  {activeAddress.area}, {activeAddress.pincode}
                </span>
              </span>
            </button>
          ) : (
            <div className="flex items-center gap-2 min-w-0">
              {!isPrimaryTab && (
                <button
                  type="button"
                  onClick={goBack}
                  aria-label="Go back"
                  className="w-10 h-10 -ml-1.5 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <h1 className="font-display text-base font-semibold text-slate-900 truncate">
                {SCREEN_TITLES[currentScreen]}
              </h1>
            </div>
          )}

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => navigate('notifications')}
              aria-label="Notifications"
              className="relative w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#0878D1] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadNotifCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('cart')}
              aria-label="Open Cart"
              className="relative w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#0878D1] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </header>
      )}

      {/* Main Content Canvas */}
      <main
        className={`flex-1 w-full ${
          isFullscreen
            ? ''
            : `max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 ${
                showFloatingCart ? 'pb-36 lg:pb-12' : 'pb-24 lg:pb-12'
              }`
        }`}
      >
        {children}
      </main>

      {/* Mobile Floating Quick Cart Bar (when cart has items on browse screens) */}
      {showFloatingCart && (
        <div className="lg:hidden fixed bottom-[68px] left-3 right-3 z-30">
          <button
            type="button"
            onClick={() => navigate('cart')}
            className="w-full h-12 px-4 rounded-2xl bg-[#0878D1] text-white shadow-lg shadow-[#0878D1]/25 flex items-center justify-between active:scale-[0.99] transition-transform cursor-pointer"
          >
            <span className="text-xs font-semibold tabular-nums">
              {cartCount} item{cartCount > 1 ? 's' : ''} · ₹{cartTotals.total}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold">
              View Cart
              <ShoppingCart className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}

      {/* Fixed 5-Tab Bottom Navigation Bar (Mobile & Tablet) */}
      {!isFullscreen && (
        <nav
          aria-label="Bottom navigation"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90"
        >
          <div className="grid grid-cols-5 h-16 max-w-xl mx-auto">
            {BOTTOM_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = isTabActive(tab.id);
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(tab.id)}
                  className={`flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors cursor-pointer ${
                    active ? 'text-[#0878D1]' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                  <span className={`text-[10px] leading-none whitespace-nowrap ${active ? 'font-bold' : 'font-medium'}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Subtle Floating 20-Screen Prototype Directory Trigger (Desktop bottom-right) */}
      {currentScreen !== 'splash' && (
        <button
          type="button"
          onClick={() => setIsScreenDrawerOpen(true)}
          className="hidden lg:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-lg hover:bg-slate-800 transition-all cursor-pointer"
          title="Jump to any of the 20 AQUA DROP screens"
        >
          <LayoutGrid className="w-4 h-4 text-[#36C5E8]" />
          <span>20 Screens</span>
        </button>
      )}

      {/* Slide-Over 20-Screen Quick Prototype Switcher Drawer */}
      {isScreenDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setIsScreenDrawerOpen(false)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
          />
          <aside className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col z-10">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  AQUA DROP — 20 Screens
                </h2>
                <p className="text-xs text-slate-500">Jump directly to any screen in the prototype</p>
              </div>
              <button
                type="button"
                onClick={() => setIsScreenDrawerOpen(false)}
                aria-label="Close screen directory"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              {['Entry & Auth', 'Shopping', 'Checkout & Orders', 'Services & Rewards', 'Account & Support'].map(
                (group) => (
                  <div key={group}>
                    <p className="text-xs font-semibold text-slate-400 mb-2 px-1">{group}</p>
                    <div className="grid grid-cols-1 gap-1">
                      {SCREEN_DIRECTORY.filter((s) => s.group === group).map((s) => {
                        const active = currentScreen === s.id;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => navigate(s.id)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#E8F8FF] text-[#0878D1] font-semibold'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span className="font-mono text-xs text-slate-400 tabular-nums w-6">
                              {s.num}.
                            </span>
                            <span className="truncate">{s.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
