import React, { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  MessageCircle,
  Phone,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORT_FAQS } from '../data/mockData';
import { SupportComplaint } from '../types';

const ISSUE_TYPES: SupportComplaint['type'][] = [
  'Damaged Jar',
  'Water Quality',
  'Refund Request',
  'Late Delivery',
  'Other',
];

export const SupportScreen: React.FC = () => {
  const {
    complaints,
    createComplaint,
    chatMessages,
    sendChatMessage,
    orders,
    pushToast,
  } = useApp();

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [chatInput, setChatInput] = useState('');

  // Complaint Form State
  const [issueType, setIssueType] = useState<SupportComplaint['type']>('Damaged Jar');
  const [orderId, setOrderId] = useState(orders[0]?.id || 'AQD-8942');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendChatMessage(chatInput);
    setChatInput('');
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) {
      pushToast('Please describe your issue briefly before submitting.', 'warning');
      return;
    }
    createComplaint({
      type: issueType,
      orderId,
      subject: subject.trim(),
      description: description.trim(),
    });
    setSubject('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Help & Support
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          24×7 Aqua Care — instant chat, WhatsApp helpdesk, phone support, and rapid jar replacements.
        </p>
      </div>

      {/* Quick Contact Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => pushToast('Connecting to Aqua Drop WhatsApp Desk (+91 80 4568 1100)…', 'info')}
          className="bg-white rounded-2xl border border-slate-200/80 p-5 text-left hover:border-[#0878D1] transition-colors cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 text-emerald-600 mb-2.5" />
          <p className="font-display text-sm font-bold text-slate-900">WhatsApp Support</p>
          <p className="text-xs text-slate-500 mt-0.5">Avg. reply under 2 minutes</p>
        </button>

        <button
          type="button"
          onClick={() => pushToast('Calling Aqua Drop Toll-Free 1800-202-AQUA…', 'info')}
          className="bg-white rounded-2xl border border-slate-200/80 p-5 text-left hover:border-[#0878D1] transition-colors cursor-pointer"
        >
          <Phone className="w-5 h-5 text-[#0878D1] mb-2.5" />
          <p className="font-display text-sm font-bold text-slate-900">Call Customer Support</p>
          <p className="text-xs text-slate-500 mt-0.5 font-mono">1800-202-2782 · 6 AM–11 PM</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setIssueType('Damaged Jar');
            setSubject('Damaged or leaking jar replacement');
            pushToast('Pre-filled Damaged Jar replacement form below', 'info');
          }}
          className="bg-[#E8F8FF] rounded-2xl border border-[#36C5E8]/30 p-5 text-left hover:border-[#0878D1] transition-colors cursor-pointer"
        >
          <ShieldAlert className="w-5 h-5 text-[#0878D1] mb-2.5" />
          <p className="font-display text-sm font-bold text-slate-900">Report Damaged Jar</p>
          <p className="text-xs text-slate-600 mt-0.5">Free 20-minute sealed replacement</p>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Live Chat Support & FAQs */}
        <div className="lg:col-span-6 space-y-5">
          {/* Interactive Chat Support */}
          <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Live Chat Support
                </h2>
                <p className="text-xs text-slate-500">Ask about orders, jar deposits, or refunds</p>
              </div>
              <span className="text-xs font-semibold text-emerald-700">Online</span>
            </div>

            <div className="p-4 space-y-3 max-h-64 overflow-y-auto bg-[#F6FAFD]">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#0878D1] text-white rounded-br-sm'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.time}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleChatSubmit} className="p-3 border-t border-slate-100 flex gap-2 bg-white">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type a message (e.g., Where is my order or deposit refund?)"
                className="flex-1 h-10 px-3.5 rounded-xl bg-[#F6FAFD] border border-slate-200 text-xs focus:outline-none focus:border-[#0878D1] focus:bg-white"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="h-10 px-4 rounded-xl bg-[#0878D1] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#0663AE] cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Send
              </button>
            </form>
          </div>

          {/* Frequently Asked Questions */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-slate-900 mb-3">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-slate-100">
              {SUPPORT_FAQS.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.q} className="py-3">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-slate-900">{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                          open ? 'rotate-180 text-[#0878D1]' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{faq.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Raise Complaint / Quality / Refund Form + Status Tracker */}
        <div className="lg:col-span-6 space-y-5">
          <form
            onSubmit={handleComplaintSubmit}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#0878D1]" />
              <h2 className="font-display text-base font-bold text-slate-900">
                Raise Complaint or Request Refund
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {ISSUE_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setIssueType(t)}
                  className={`h-9 px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    issueType === t
                      ? 'bg-[#0878D1] text-white'
                      : 'bg-[#F6FAFD] border border-slate-200 text-slate-700 hover:border-[#0878D1]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Related Order
              </label>
              <select
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm font-mono focus:outline-none focus:border-[#0878D1]"
              >
                {orders.map((o) => (
                  <option key={o.id} value={o.id}>
                    #{o.id} — {o.createdAt} (₹{o.total})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Issue Summary
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Cap seal loose on 20L jar / Requesting deposit refund"
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0878D1]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Details
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell us what happened so we can replace the jar or process your refund right away…"
                className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0878D1]"
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#0878D1] text-white text-sm font-semibold hover:bg-[#0663AE] cursor-pointer"
            >
              Submit Support Ticket
            </button>
          </form>

          {/* Track Complaint Status */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-slate-900 mb-3">
              Track Complaint Status ({complaints.length})
            </h2>

            <ul className="divide-y divide-slate-100">
              {complaints.map((c) => (
                <li key={c.id} className="py-3.5 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-slate-900">
                      {c.id} · {c.type}
                    </span>
                    <span
                      className={`font-semibold ${
                        c.status === 'Resolved' ? 'text-emerald-700' : 'text-[#0878D1]'
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{c.subject}</p>
                  <p className="text-xs text-slate-500">
                    {c.description}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Order #{c.orderId || 'N/A'} · Logged {c.createdAt}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
