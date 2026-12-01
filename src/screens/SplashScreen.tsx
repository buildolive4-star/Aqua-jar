import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

export const SplashScreen: React.FC = () => {
  const { navigate } = useApp();
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const tick = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : p + 8));
    }, 130);

    const timer = window.setTimeout(() => {
      navigate('onboarding');
    }, 1950);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#0878D1] via-[#0B87E0] to-[#36C5E8] text-white flex flex-col items-center justify-between px-6 py-12 relative overflow-hidden">
      {/* Subtle geometric water rings in background */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
        <div className="w-72 h-72 rounded-full border border-white/40 animate-ripple" />
        <div className="w-72 h-72 rounded-full border border-white/30 animate-ripple-delayed absolute" />
      </div>

      <div className="w-full max-w-md flex justify-end relative z-10">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="text-xs font-semibold text-white/85 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
        >
          Skip to Home
        </button>
      </div>

      {/* Animated Center Emblem */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-3xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-2xl animate-drop-fall">
            <svg
              width="52"
              height="52"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M24 6C24 6 11 20.4 11 29.5C11 36.8 16.8 42 24 42C31.2 42 37 36.8 37 29.5C37 20.4 24 6 24 6Z"
                fill="#FFFFFF"
              />
              <path
                d="M18.8 30.6C18.8 33.7 21 36.1 24 36.5"
                stroke="#0878D1"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
          AQUA <span className="text-[#E8F8FF]">DROP</span>
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#E8F8FF] font-medium tracking-wide">
          Pure Water, Delivered Fast.
        </p>
      </div>

      {/* Loading Animation Bar */}
      <div className="w-full max-w-xs relative z-10 flex flex-col items-center gap-3">
        <div className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden">
          <div
            style={{ width: `${progress}%` }}
            className="h-full bg-white rounded-full transition-all duration-150"
          />
        </div>
        <span className="text-xs text-white/80 font-medium tabular-nums">
          Preparing your hydration storefront… {progress}%
        </span>
      </div>
    </div>
  );
};
