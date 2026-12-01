import React from 'react';
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  MapPin,
  PackageCheck,
  Phone,
  RefreshCw,
  Star,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { OrderStatus } from '../types';
import { InteractiveMap } from '../components/InteractiveMap';

const TRACKING_STEPS: { status: OrderStatus; title: string; subtitle: string }[] = [
  { status: 'Order Confirmed', title: 'Order Confirmed', subtitle: 'Received at Indiranagar Express Hub' },
  { status: 'Preparing Order', title: 'Preparing Order', subtitle: 'Jars sanitized, sealed & loaded in crate' },
  { status: 'Out for Delivery', title: 'Out for Delivery', subtitle: 'Delivery partner is on the way to your address' },
  { status: 'Delivered', title: 'Delivered', subtitle: 'Fresh water jars handed over safely' },
];

export const OrderTrackingScreen: React.FC = () => {
  const { orders, selectedOrderId, advanceOrderStatus, navigate, pushToast } = useApp();

  const order = orders.find((o) => o.id === selectedOrderId) || orders[0];

  if (!order) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center">
        <p className="font-display text-lg font-bold text-slate-900">No active orders to track</p>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="mt-4 h-11 px-5 rounded-xl bg-[#0878D1] text-white text-xs font-semibold cursor-pointer"
        >
          Order Water Now
        </button>
      </div>
    );
  }

  const currentIndex = Math.max(
    0,
    TRACKING_STEPS.findIndex((s) => s.status === order.status)
  );
  const riderProgress =
    order.status === 'Order Confirmed'
      ? 12
      : order.status === 'Preparing Order'
        ? 30
        : order.status === 'Out for Delivery'
          ? 72
          : 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-mono font-semibold text-[#0878D1]">ORDER #{order.id}</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-0.5">
            {order.status === 'Delivered'
              ? 'Delivered to your doorstep'
              : `Arriving in ~${order.etaMinutes} minutes`}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {order.status} · {order.deliveryDate}, {order.timeSlot}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
            <button
              type="button"
              onClick={() => {
                advanceOrderStatus(order.id);
                pushToast('Order status updated to next delivery stage');
              }}
              className="h-11 px-4 rounded-xl bg-[#E8F8FF] text-[#0878D1] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#d6f2ff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Simulate Next Stage
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('orders')}
            className="h-11 px-4 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            All Orders
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Live Map & Delivery Partner Card */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-4 space-y-4">
            <InteractiveMap
              mode="tracking"
              riderProgress={riderProgress}
              etaMinutes={order.etaMinutes}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Clock className="w-4 h-4 text-[#0878D1]" />
                <span>
                  Estimated Arrival:{' '}
                  <strong className="text-slate-900">
                    {order.etaMinutes > 0 ? `${order.etaMinutes} mins` : 'Delivered'}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <MapPin className="w-4 h-4 text-[#0878D1]" />
                <span>
                  {order.address.label} ({order.address.pincode})
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Partner Details */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#0878D1] text-white font-display font-bold text-lg flex items-center justify-center shrink-0">
                {order.partner.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div>
                <p className="text-xs text-slate-500">Your Delivery Partner</p>
                <h2 className="font-display text-base font-bold text-slate-900">
                  {order.partner.name}
                </h2>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="font-semibold text-slate-800">{order.partner.rating}</span>
                  <span>·</span>
                  <span className="font-mono">{order.partner.vehicleNumber}</span>
                  <span>·</span>
                  <span className="tabular-nums">{order.partner.deliveriesCompleted} drops</span>
                </p>
              </div>
            </div>

            <a
              href={`tel:${order.partner.phone.replace(/\s+/g, '')}`}
              onClick={(e) => {
                e.preventDefault();
                pushToast(`Calling ${order.partner.name} (${order.partner.phone})…`, 'info');
              }}
              className="h-11 px-5 rounded-xl bg-[#0878D1] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#0663AE] transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4" />
              Call Partner
            </a>
          </div>
        </div>

        {/* Right: Live Status Timeline & Order Summary */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-slate-900 mb-5">
              Live Order Status
            </h2>

            <ol className="space-y-5">
              {TRACKING_STEPS.map((step, idx) => {
                const completed = idx <= currentIndex;
                const isCurrent = idx === currentIndex;
                return (
                  <li key={step.status} className="relative flex gap-3.5">
                    {idx < TRACKING_STEPS.length - 1 && (
                      <span
                        className={`absolute left-[15px] top-8 bottom-[-22px] w-0.5 ${
                          idx < currentIndex ? 'bg-[#0878D1]' : 'bg-slate-200'
                        }`}
                      />
                    )}
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 ${
                        completed
                          ? 'bg-[#0878D1] text-white'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {idx === 2 ? (
                        <Truck className="w-4 h-4" />
                      ) : idx === 3 ? (
                        <PackageCheck className="w-4 h-4" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4" />
                      )}
                    </span>
                    <div className="pt-0.5">
                      <p
                        className={`text-sm font-semibold ${
                          isCurrent
                            ? 'text-[#0878D1]'
                            : completed
                              ? 'text-slate-900'
                              : 'text-slate-400'
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{step.subtitle}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3">
            <h3 className="font-display text-sm font-bold text-slate-900">Order Items</h3>
            <ul className="space-y-2 text-xs text-slate-600">
              {order.items.map((item) => (
                <li key={item.productId} className="flex justify-between gap-2">
                  <span>
                    {item.quantity} × {item.name}
                  </span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    ₹{item.price * item.quantity}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-slate-100 flex justify-between text-sm font-bold text-slate-900">
              <span>Total Paid ({order.paymentMethod})</span>
              <span className="tabular-nums">₹{order.total}</span>
            </div>
            <button
              type="button"
              onClick={() => navigate('support')}
              className="w-full h-10 rounded-xl bg-[#F6FAFD] text-slate-700 text-xs font-semibold hover:bg-slate-100 inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-[#0878D1]" />
              Need Help with this Order?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
