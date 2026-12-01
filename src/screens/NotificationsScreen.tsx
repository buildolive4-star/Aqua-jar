import React, { useState } from 'react';
import {
  Bell,
  CalendarClock,
  CheckCheck,
  CreditCard,
  Tag,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppNotification } from '../types';

type NotifFilter = 'All' | AppNotification['category'];

export const NotificationsScreen: React.FC = () => {
  const {
    notifications,
    unreadNotifCount,
    markNotificationRead,
    markAllNotificationsRead,
    user,
    updateUser,
    navigate,
    pushToast,
  } = useApp();

  const [filter, setFilter] = useState<NotifFilter>('All');

  const visible =
    filter === 'All' ? notifications : notifications.filter((n) => n.category === filter);

  const togglePush = () => {
    const next = !user.notificationSettings.pushEnabled;
    updateUser({
      notificationSettings: { ...user.notificationSettings, pushEnabled: next },
    });
    pushToast(next ? 'Push notifications enabled' : 'Push notifications muted', 'info');
  };

  const getIcon = (cat: AppNotification['category']) => {
    switch (cat) {
      case 'Order':
      case 'Delivery':
        return Truck;
      case 'Subscription':
        return CalendarClock;
      case 'Payment':
        return CreditCard;
      default:
        return Tag;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Notifications
          </h1>
          <p className="text-sm text-slate-500 mt-1 tabular-nums">
            {unreadNotifCount} unread alert{unreadNotifCount === 1 ? '' : 's'} across orders, subscriptions, and payments.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={togglePush}
            className={`h-10 px-4 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              user.notificationSettings.pushEnabled
                ? 'bg-[#E8F8FF] border-[#36C5E8]/40 text-[#0878D1]'
                : 'bg-white border-slate-200 text-slate-600'
            }`}
          >
            Push: {user.notificationSettings.pushEnabled ? 'On' : 'Off'}
          </button>

          {unreadNotifCount > 0 && (
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="h-10 px-4 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-800 cursor-pointer"
            >
              <CheckCheck className="w-4 h-4" />
              Mark All Read
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {(['All', 'Order', 'Delivery', 'Subscription', 'Payment', 'Offer'] as NotifFilter[]).map(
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

      {/* Notifications List */}
      <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
        {visible.length === 0 ? (
          <div className="p-10 text-center">
            <Bell className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-900">No alerts in this category</p>
          </div>
        ) : (
          visible.map((notif) => {
            const Icon = getIcon(notif.category);
            return (
              <button
                key={notif.id}
                type="button"
                onClick={() => {
                  markNotificationRead(notif.id);
                  if (notif.targetScreen) {
                    navigate(notif.targetScreen, { orderId: notif.targetOrderId });
                  }
                }}
                className={`w-full p-4 sm:p-5 text-left flex items-start gap-4 transition-colors hover:bg-[#F6FAFD] cursor-pointer ${
                  notif.read ? 'bg-white' : 'bg-[#E8F8FF]/35'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    notif.read
                      ? 'bg-slate-100 text-slate-600'
                      : 'bg-[#0878D1] text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#0878D1]">{notif.category}</span>
                    <span>{notif.timestamp}</span>
                  </div>
                  <p
                    className={`text-sm mt-0.5 ${
                      notif.read ? 'font-medium text-slate-800' : 'font-bold text-slate-900'
                    }`}
                  >
                    {notif.title}
                  </p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notif.message}</p>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
