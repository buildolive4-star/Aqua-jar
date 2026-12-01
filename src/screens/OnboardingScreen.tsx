import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Smartphone } from 'lucide-react';
import { APP_IMAGES } from '../data/images';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import { SafeImage } from '../components/SafeImage';

const SLIDES = [
  {
    id: 'easy',
    icon: Smartphone,
    kicker: '01 · Effortless Ordering',
    title: 'Order pure 20L water jars in two taps',
    description:
      'Pick your preferred mineral or alkaline jar, manage empty jar exchanges seamlessly, or set a hands-free daily morning subscription.',
    highlights: ['One-tap quick reorder', 'Zero deposit on jar exchange', 'Flexible daily & weekly plans'],
  },
  {
    id: 'fast',
    icon: Clock,
    kicker: '02 · Express Doorstep Delivery',
    title: 'Delivered fresh to your door in 12 minutes',
    description:
      'Neighborhood Aqua Drop hubs dispatch sealed water jars right when you need them, with live map tracking and scheduled morning slots.',
    highlights: ['10–15 min express drop', 'Live courier route map', 'Early 6 AM morning slots'],
  },
  {
    id: 'hygiene',
    icon: ShieldCheck,
    kicker: '03 · Lab-Tested & Sealed',
    title: 'Safe, sanitized and 114-point quality verified',
    description:
      'Every food-grade polycarbonate jar undergoes 75°C automated hot-wash sanitization, 10-stage RO + UV purification, and tamper-proof sealing.',
    highlights: ['BIS IS:14543 & FSSAI certified', 'Balanced 70–90 ppm TDS', 'Tamper-evident cap seal'],
  },
];

export const OnboardingScreen: React.FC = () => {
  const { navigate } = useApp();
  const [step, setStep] = useState(0);
  const activeSlide = SLIDES[step];
  const Icon = activeSlide.icon;

  const handleNext = () => {
    if (step < SLIDES.length - 1) {
      setStep(step + 1);
    } else {
      navigate('auth');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top Bar */}
      <header className="max-w-6xl w-full mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <BrandLogo size="md" />
        <button
          type="button"
          onClick={() => navigate('home')}
          className="text-sm font-semibold text-slate-600 hover:text-[#0878D1] min-h-[44px] px-3 cursor-pointer"
        >
          Skip to Home
        </button>
      </header>

      {/* Main Split Content */}
      <div className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-6 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Visual Column */}
        <div className="lg:col-span-6">
          <div className="relative rounded-3xl overflow-hidden bg-[#E8F8FF] aspect-[4/3] shadow-sm border border-slate-200/70">
            <SafeImage
              src={APP_IMAGES.onboarding}
              alt="Aqua Drop delivery partner handing a fresh sealed 20-litre water jar at an apartment doorstep"
              fallbackLabel="Fresh Doorstep Water Delivery"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/75 via-slate-900/25 to-transparent p-5 text-white">
              <p className="text-xs font-medium text-[#E8F8FF]">Trusted by 48,000+ households</p>
              <p className="font-display text-base font-semibold mt-0.5">
                Hygienically sealed jars, carried right to your kitchen door
              </p>
            </div>
          </div>
        </div>

        {/* Copy & Interactive Stepper Column */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0878D1] mb-3">
            <Icon className="w-4 h-4" />
            <span>{activeSlide.kicker}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight [text-wrap:balance]">
            {activeSlide.title}
          </h1>

          <p className="mt-4 text-slate-600 text-base leading-relaxed">
            {activeSlide.description}
          </p>

          <ul className="mt-6 space-y-2.5">
            {activeSlide.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-[#0878D1] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Slide Selector Buttons */}
          <div className="flex items-center gap-2 mt-8">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${idx + 1}: ${s.title}`}
                onClick={() => setStep(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === step ? 'w-10 bg-[#0878D1]' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                }`}
              />
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[48px] px-7 rounded-xl bg-[#0878D1] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#0663AE] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>{step === SLIDES.length - 1 ? 'Get Started' : 'Continue'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => navigate('auth')}
              className="min-h-[48px] px-6 rounded-xl bg-[#E8F8FF] text-[#0878D1] font-semibold text-sm hover:bg-[#d8f3ff] transition-colors cursor-pointer"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
