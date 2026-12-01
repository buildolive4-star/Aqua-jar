import React from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts } = useApp();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed top-16 lg:top-20 right-4 left-4 sm:left-auto sm:w-88 z-50 flex flex-col gap-2 pointer-events-none"
    >
      {toasts.map((t) => {
        const Icon =
          t.type === 'warning' ? AlertCircle : t.type === 'info' ? Info : CheckCircle2;
        const iconColor =
          t.type === 'warning'
            ? 'text-amber-400'
            : t.type === 'info'
              ? 'text-[#36C5E8]'
              : 'text-emerald-400';

        return (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg text-xs font-medium"
          >
            <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} />
            <span className="leading-snug">{t.title}</span>
          </div>
        );
      })}
    </div>
  );
};
