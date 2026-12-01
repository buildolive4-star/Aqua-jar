import React, { useState } from 'react';
import { Download, MapPin, Package, RefreshCw, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';

type OrderTab = 'All' | 'Delivered' | 'Pending' | 'Cancelled';

export const OrderHistoryScreen: React.FC = () => {
  const { orders, reorderFromOrder, navigate, pushToast } = useApp();
  const [tab, setTab] = useState<OrderTab>('All');

  const filtered = orders.filter((o) => {
    if (tab === 'All') return true;
    if (tab === 'Delivered') return o.status === 'Delivered';
    if (tab === 'Cancelled') return o.status === 'Cancelled';
    return (
      o.status === 'Pending' ||
      o.status === 'Order Confirmed' ||
      o.status === 'Preparing Order' ||
      o.status === 'Out for Delivery'
    );
  });

  const handleDownloadInvoice = (order: Order) => {
    const html = `<!doctype html>
<html><head><meta charset="utf-8"><title>AQUA DROP Invoice ${order.id}</title>
<style>body{font-family:system-ui,sans-serif;max-width:640px;margin:32px auto;color:#0f172a;padding:24px;border:1px solid #e2e8f0;border-radius:12px}
h1{color:#0878D1;margin:0}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{text-align:left;padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:14px}
.right{text-align:right}.total{font-size:18px;font-weight:700}</style></head>
<body>
<h1>AQUA DROP</h1>
<p style="color:#64748b;margin-top:4px">Pure Water, Delivered Fast · Tax Invoice</p>
<hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0" />
<p><strong>Order ID:</strong> ${order.id}<br/><strong>Date:</strong> ${order.createdAt}<br/><strong>Status:</strong> ${order.status}<br/><strong>Payment:</strong> ${order.paymentMethod}<br/><strong>Address:</strong> ${order.address.line1}, ${order.address.area}, ${order.address.city} - ${order.address.pincode}</p>
<table><thead><tr><th>Item</th><th class="right">Qty</th><th class="right">Amount</th></tr></thead><tbody>
${order.items.map((i) => `<tr><td>${i.name} (${i.volume})</td><td class="right">${i.quantity}</td><td class="right">₹${i.price * i.quantity}</td></tr>`).join('')}
<tr><td colspan="2">Delivery Charges</td><td class="right">₹${order.deliveryCharge}</td></tr>
<tr><td colspan="2">Refundable Jar Deposit</td><td class="right">₹${order.jarDeposit}</td></tr>
<tr><td colspan="2">Coupon Discount</td><td class="right">-₹${order.discount}</td></tr>
<tr class="total"><td colspan="2">Total Paid</td><td class="right">₹${order.total}</td></tr>
</tbody></table>
<p style="font-size:12px;color:#64748b;margin-top:24px">BIS IS:14543 Certified Water Delivery · Thank you for hydrating with AQUA DROP.</p>
</body></html>`;

    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AQUA-DROP-Invoice-${order.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast(`Downloaded invoice for #${order.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">My Orders</h1>
          <p className="text-sm text-slate-500 mt-1">
            Track live water deliveries, reorder previous jars in one tap, or download invoices.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl self-start">
          {(['All', 'Pending', 'Delivered', 'Cancelled'] as OrderTab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`h-9 px-3.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === t ? 'bg-[#0878D1] text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center">
          <Package className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <p className="font-display text-base font-semibold text-slate-900">
            No {tab.toLowerCase()} orders found
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((order) => {
            const isActive =
              order.status === 'Order Confirmed' ||
              order.status === 'Preparing Order' ||
              order.status === 'Out for Delivery' ||
              order.status === 'Pending';

            const statusColor =
              order.status === 'Delivered'
                ? 'text-emerald-700'
                : order.status === 'Cancelled'
                  ? 'text-rose-600'
                  : 'text-[#0878D1]';

            return (
              <article
                key={order.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  {/* Clean Unboxed Header Metadata */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-slate-900">#{order.id}</span>
                    <span className={`font-semibold ${statusColor}`}>{order.status}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {order.createdAt} · {order.paymentMethod}
                  </p>

                  <ul className="mt-3.5 pt-3.5 border-t border-slate-100 space-y-1.5 text-sm text-slate-700">
                    {order.items.map((item) => (
                      <li key={`${order.id}-${item.productId}`} className="flex justify-between gap-2">
                        <span className="truncate">
                          {item.quantity} × {item.name}
                        </span>
                        <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                          ₹{item.price * item.quantity}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 truncate">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">
                      {order.address.label} — {order.address.area}, {order.address.pincode}
                    </span>
                  </p>
                </div>

                <div className="pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-slate-500">Order Total</p>
                    <p className="font-display text-lg font-bold text-slate-900 tabular-nums">
                      ₹{order.total}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadInvoice(order)}
                      className="h-10 px-3 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-50 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Invoice
                    </button>

                    {isActive ? (
                      <button
                        type="button"
                        onClick={() => navigate('tracking', { orderId: order.id })}
                        className="h-10 px-4 rounded-xl bg-[#0878D1] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#0663AE] cursor-pointer"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        Track Live
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => reorderFromOrder(order.id)}
                        className="h-10 px-4 rounded-xl bg-[#E8F8FF] text-[#0878D1] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#0878D1] hover:text-white transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Reorder
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
