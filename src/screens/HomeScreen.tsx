import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  CalendarClock,
  ChevronRight,
  MapPin,
  RefreshCw,
  Search,
  Tag,
  Truck,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { APP_IMAGES } from '../data/images';
import { COUPONS, PRODUCT_CATEGORIES, PRODUCTS } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

export const HomeScreen: React.FC = () => {
  const {
    user,
    activeAddress,
    navigate,
    orders,
    reorderFromOrder,
    walletBalance,
    jarsWithCustomer,
    unreadNotifCount,
    applyCouponCode,
  } = useApp();

  const [localSearch, setLocalSearch] = useState('');

  const popularProducts = PRODUCTS.filter((p) => p.isPopular).slice(0, 6);
  const specialOfferProducts = PRODUCTS.filter((p) => p.isSpecialOffer).slice(0, 4);
  const activeOrder = orders.find(
    (o) =>
      o.status === 'Out for Delivery' ||
      o.status === 'Preparing Order' ||
      o.status === 'Order Confirmed'
  );
  const lastDeliveredOrder = orders.find((o) => o.status === 'Delivered');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('products', { categoryId: 'all', search: localSearch.trim() });
  };

  return (
    <div className="space-y-8">
      {/* Greeting, Delivery Address & Search Row */}
      <section className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Good day, <span className="font-semibold text-slate-800">{user.name.split(' ')[0]}</span> · Express Hub Indiranagar
            </p>
            <button
              type="button"
              onClick={() => navigate('location')}
              className="hidden lg:inline-flex items-center gap-2 mt-1 text-left group cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#0878D1] shrink-0" />
              <span className="font-display text-lg font-bold text-slate-900 group-hover:text-[#0878D1] transition-colors">
                {activeAddress.label}: {activeAddress.area}, {activeAddress.pincode}
              </span>
              <span className="text-xs font-semibold text-[#0878D1] ml-1">Change</span>
            </button>
          </div>

          <form onSubmit={handleSearchSubmit} className="w-full lg:max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search 20L jars, alkaline water, Bisleri, 5L cans…"
              className="w-full h-12 pl-10 pr-24 rounded-2xl bg-white border border-slate-200/90 text-sm focus:outline-none focus:border-[#0878D1] focus:ring-2 focus:ring-[#E8F8FF]"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 h-9 px-3.5 rounded-xl bg-[#0878D1] text-white text-xs font-semibold hover:bg-[#0663AE] transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>

        {/* Live Order Tracking Strip (if active delivery exists) */}
        {activeOrder && (
          <button
            type="button"
            onClick={() => navigate('tracking', { orderId: activeOrder.id })}
            className="w-full bg-[#0878D1] text-white rounded-2xl p-4 flex items-center justify-between gap-4 hover:bg-[#0663AE] transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-[#E8F8FF] font-medium">
                  Live Order #{activeOrder.id} · {activeOrder.status}
                </p>
                <p className="font-display text-sm sm:text-base font-semibold truncate">
                  {activeOrder.partner.name} arriving in ~{activeOrder.etaMinutes} mins
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold bg-white/15 px-3 py-2 rounded-xl whitespace-nowrap shrink-0">
              Track Live
              <ChevronRight className="w-4 h-4" />
            </span>
          </button>
        )}
      </section>

      {/* Primary Hero Banner — Clean Split Layout */}
      <section className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <p className="text-xs font-semibold text-[#0878D1]">
            12-Minute Express Delivery · BIS IS:14543 Certified
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-2 leading-tight [text-wrap:balance]">
            Pure, chilled 20L water jars delivered to your kitchen door
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
            Sanitized food-grade jars, lab-tested mineral balance, and zero deposit when exchanging an empty jar. Use <strong className="font-mono text-[#0878D1]">FIRST50</strong> for ₹50 off.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('products', { categoryId: 'jar-20l', search: '' })}
              className="min-h-[46px] px-6 rounded-xl bg-[#0878D1] text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#0663AE] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Order 20L Jars</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('subscriptions')}
              className="min-h-[46px] px-5 rounded-xl bg-[#E8F8FF] text-[#0878D1] text-sm font-semibold hover:bg-[#d7f2ff] transition-colors cursor-pointer"
            >
              Daily Subscription
            </button>
          </div>
        </div>
        <div className="lg:col-span-6 relative min-h-[220px] lg:min-h-[320px] bg-[#E8F8FF]">
          <SafeImage
            src={APP_IMAGES.hero}
            alt="Crystal-clear 20L mineral water jar beside a chilled glass on a sunlit kitchen counter"
            fallbackLabel="Pure 20L Water Delivery"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Quick Utility Access Row (4 crisp cards connecting Wallet, Empty Jars, Offers, Notifications) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => navigate('empty-jars')}
          className="bg-white rounded-2xl border border-slate-200/80 p-4 text-left hover:border-[#36C5E8] transition-colors cursor-pointer"
        >
          <RefreshCw className="w-5 h-5 text-[#0878D1] mb-2.5" />
          <p className="text-xs text-slate-500 font-medium">Empty Jars Held</p>
          <p className="font-display text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
            {jarsWithCustomer} Jars
          </p>
          <p className="text-xs text-[#0878D1] font-medium mt-1">Return or request pickup</p>
        </button>

        <button
          type="button"
          onClick={() => navigate('wallet')}
          className="bg-white rounded-2xl border border-slate-200/80 p-4 text-left hover:border-[#36C5E8] transition-colors cursor-pointer"
        >
          <Wallet className="w-5 h-5 text-[#0878D1] mb-2.5" />
          <p className="text-xs text-slate-500 font-medium">Aqua Wallet</p>
          <p className="font-display text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
            ₹{walletBalance}
          </p>
          <p className="text-xs text-[#0878D1] font-medium mt-1">Cashback & top-up</p>
        </button>

        <button
          type="button"
          onClick={() => navigate('offers')}
          className="bg-white rounded-2xl border border-slate-200/80 p-4 text-left hover:border-[#36C5E8] transition-colors cursor-pointer"
        >
          <Tag className="w-5 h-5 text-[#0878D1] mb-2.5" />
          <p className="text-xs text-slate-500 font-medium">Active Coupons</p>
          <p className="font-display text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
            {COUPONS.length} Offers
          </p>
          <p className="text-xs text-[#0878D1] font-medium mt-1">Save up to ₹100</p>
        </button>

        <button
          type="button"
          onClick={() => navigate('notifications')}
          className="bg-white rounded-2xl border border-slate-200/80 p-4 text-left hover:border-[#36C5E8] transition-colors cursor-pointer"
        >
          <Bell className="w-5 h-5 text-[#0878D1] mb-2.5" />
          <p className="text-xs text-slate-500 font-medium">Updates & Alerts</p>
          <p className="font-display text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
            {unreadNotifCount} Unread
          </p>
          <p className="text-xs text-[#0878D1] font-medium mt-1">Delivery & schedule</p>
        </button>
      </section>

      {/* Shop by Category Horizontal Rail */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-bold text-slate-900">Shop by Size</h2>
          <button
            type="button"
            onClick={() => navigate('categories')}
            className="text-xs font-semibold text-[#0878D1] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            All 7 Categories
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => navigate('products', { categoryId: cat.id, search: '' })}
              className="group bg-white rounded-2xl border border-slate-200/80 p-3 text-center hover:border-[#0878D1] transition-all cursor-pointer"
            >
              <div className="aspect-square rounded-xl bg-[#F6FAFD] overflow-hidden mb-2.5">
                <SafeImage
                  src={APP_IMAGES[cat.imageKey]}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <p className="text-xs font-semibold text-slate-900 truncate">{cat.shortName}</p>
              <p className="text-[11px] text-slate-500 tabular-nums mt-0.5">
                From ₹{cat.startingPrice}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Water Products */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">Popular Water Jars & Packs</h2>
            <p className="text-xs text-slate-500 mt-0.5">Freshly sealed stock ready for instant dispatch</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('products', { categoryId: 'all', search: '' })}
            className="text-xs font-semibold text-[#0878D1] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Quick Reorder + Subscription Highlight Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Quick Reorder */}
        {lastDeliveredOrder && (
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#0878D1]">
                Quick Reorder · Last delivered {lastDeliveredOrder.deliveryDate}
              </p>
              <h3 className="font-display text-lg font-bold text-slate-900 mt-1">
                Order #{lastDeliveredOrder.id}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {lastDeliveredOrder.items.map((item) => (
                  <li key={item.productId} className="flex justify-between gap-2">
                    <span className="truncate">
                      {item.quantity} × {item.name}
                    </span>
                    <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                      ₹{item.price * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-500">Previous Total</p>
                <p className="font-display text-lg font-bold text-slate-900 tabular-nums">
                  ₹{lastDeliveredOrder.total}
                </p>
              </div>
              <button
                type="button"
                onClick={() => reorderFromOrder(lastDeliveredOrder.id)}
                className="min-h-[44px] px-5 rounded-xl bg-[#0878D1] text-white text-xs font-semibold hover:bg-[#0663AE] transition-colors cursor-pointer"
              >
                Reorder in 1 Tap
              </button>
            </div>
          </div>
        )}

        {/* Subscription Plan Banner */}
        <div className="lg:col-span-6 bg-[#E8F8FF] rounded-2xl border border-[#36C5E8]/30 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0878D1]">
              <CalendarClock className="w-4 h-4" />
              <span>Auto-Delivery Subscriptions</span>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 mt-1.5">
              Never run out of drinking water again
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Choose Daily, Alternate Day, Weekly, or Monthly jar deliveries starting at ₹73/jar. Pause anytime in one tap when you travel.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('subscriptions')}
              className="min-h-[44px] px-5 rounded-xl bg-[#0878D1] text-white text-xs font-semibold hover:bg-[#0663AE] transition-colors cursor-pointer"
            >
              Manage Subscriptions
            </button>
            <span className="text-xs font-medium text-slate-600">
              Save up to ₹180 every month
            </span>
          </div>
        </div>
      </section>

      {/* Today's Special Offers & Recent Orders */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">Today’s Special Offers</h2>
            <p className="text-xs text-slate-500 mt-0.5">Instant discounts & cashback on select hydration picks</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('offers')}
            className="text-xs font-semibold text-[#0878D1] hover:underline cursor-pointer"
          >
            All Coupons
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COUPONS.slice(0, 2).map((coupon) => (
            <div
              key={coupon.code}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-xs text-[#0878D1] font-semibold">
                  {coupon.category} · Min order ₹{coupon.minOrder}
                </p>
                <h3 className="font-display text-base font-bold text-slate-900 mt-0.5">
                  {coupon.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-1">{coupon.description}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  applyCouponCode(coupon.code);
                  navigate('cart');
                }}
                className="min-h-[42px] px-4 rounded-xl bg-[#E8F8FF] text-[#0878D1] font-mono text-xs font-bold hover:bg-[#0878D1] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {coupon.code}
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {specialOfferProducts.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </section>
    </div>
  );
};
