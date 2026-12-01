import React, { useState } from 'react';
import { ArrowRight, Check, Gift, Mail, Phone, ShieldCheck, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import { APP_IMAGES } from '../data/images';
import { SafeImage } from '../components/SafeImage';

export const AuthScreen: React.FC = () => {
  const { navigate, loginUser, user, pushToast } = useApp();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [phone, setPhone] = useState(user.phone.replace('+91 ', '').replace(/\s+/g, '') || '9876543210');
  const [name, setName] = useState(user.name || '');
  const [email, setEmail] = useState(user.email || '');
  const [referralCode, setReferralCode] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [otp, setOtp] = useState(['4', '8', '2', '9']);
  const [error, setError] = useState('');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (mode === 'signup' && (!name.trim() || !email.trim())) {
      setError('Please enter your full name and email address.');
      return;
    }
    if (!acceptedTerms) {
      setError('Please accept the Terms of Service and Privacy Policy to continue.');
      return;
    }
    setError('');
    setStep('otp');
    pushToast('Demo OTP 4829 sent to +91 ' + digits.slice(-10), 'info');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.join('').length < 4) {
      setError('Enter the 4-digit verification code.');
      return;
    }
    loginUser({
      phone: `+91 ${phone.replace(/\D/g, '').slice(-10)}`,
      name: name || user.name,
      email: email || user.email,
      referral: referralCode,
    });
    navigate('location');
  };

  const handleGoogleLogin = () => {
    loginUser({
      phone: user.phone,
      name: name || 'Rohan Sharma',
      email: email || 'rohan.sharma@aquadrop.in',
      referral: referralCode,
    });
    navigate('location');
  };

  const handleOtpChange = (index: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[index] = clean;
    setOtp(next);
    if (clean && index < 3) {
      const nextEl = document.getElementById(`otp-box-${index + 1}`);
      nextEl?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-[#F6FAFD] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Brand Showcase on Desktop */}
      <div className="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-[#0878D1] to-[#0B94E0] text-white p-10 flex-col justify-between">
        <BrandLogo size="md" inverted />

        <div className="space-y-6 my-auto">
          <div className="rounded-2xl overflow-hidden border border-white/20 shadow-lg aspect-[16/10]">
            <SafeImage
              src={APP_IMAGES.hero}
              alt="Pure 20L Aqua Drop water jar on kitchen counter"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold leading-snug [text-wrap:balance]">
              Pure water jars at your doorstep in 12 minutes
            </h2>
            <p className="mt-3 text-sm text-[#E8F8FF] leading-relaxed">
              Manage instant refills, morning subscriptions, refundable jar deposits, and live rider tracking from one clean dashboard.
            </p>
          </div>
        </div>

        <p className="text-xs text-[#E8F8FF]/80">
          BIS IS:14543 Certified · 100% Hygienic Sealed Delivery
        </p>
      </div>

      {/* Right Auth Form */}
      <div className="lg:col-span-7 flex flex-col justify-center items-center px-5 py-8 sm:px-10">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="lg:hidden">
              <BrandLogo size="sm" />
            </div>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="ml-auto text-xs font-semibold text-slate-500 hover:text-[#0878D1] cursor-pointer"
            >
              Continue as Guest
            </button>
          </div>

          {/* Interactive Mode Switcher */}
          {step === 'form' && (
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  mode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError('');
                }}
                className={`py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  mode === 'signup' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Create Account
              </button>
            </div>
          )}

          {step === 'form' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <h1 className="font-display text-2xl font-bold text-slate-900">
                  {mode === 'login' ? 'Welcome back' : 'Join AQUA DROP'}
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  {mode === 'login'
                    ? 'Enter your mobile number for instant OTP sign-in.'
                    : 'Create your account to order water jars and unlock ₹50 off.'}
                </p>
              </div>

              {mode === 'signup' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Rohan Sharma"
                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0878D1] focus:ring-2 focus:ring-[#E8F8FF]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="rohan@example.com"
                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0878D1] focus:ring-2 focus:ring-[#E8F8FF]"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Mobile Number
                </label>
                <div className="flex items-center rounded-xl border border-slate-200 focus-within:border-[#0878D1] focus-within:ring-2 focus-within:ring-[#E8F8FF] overflow-hidden bg-white">
                  <span className="px-3.5 h-11 inline-flex items-center gap-1.5 bg-slate-50 border-r border-slate-200 text-sm font-semibold text-slate-700 shrink-0">
                    <Phone className="w-3.5 h-3.5 text-[#0878D1]" />
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="9876543210"
                    className="w-full h-11 px-3.5 text-sm font-medium tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Referral Code <span className="text-slate-400 font-normal">(Optional · Get ₹40 bonus)</span>
                </label>
                <div className="relative">
                  <Gift className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                    placeholder="e.g. AQUAFRIEND"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 text-sm uppercase font-mono focus:outline-none focus:border-[#0878D1] focus:ring-2 focus:ring-[#E8F8FF]"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={acceptedTerms}
                  onClick={() => setAcceptedTerms(!acceptedTerms)}
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border transition-colors shrink-0 ${
                    acceptedTerms
                      ? 'bg-[#0878D1] border-[#0878D1] text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {acceptedTerms && <Check className="w-3 h-3" />}
                </button>
                <span className="leading-relaxed">
                  I agree to AQUA DROP’s{' '}
                  <span className="text-[#0878D1] font-semibold">Terms of Service</span> and{' '}
                  <span className="text-[#0878D1] font-semibold">Privacy Policy</span>.
                </span>
              </label>

              {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#0878D1] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#0663AE] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Send Verification OTP</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="relative flex items-center py-2">
                <div className="flex-1 border-t border-slate-200" />
                <span className="px-3 text-xs text-slate-400 font-medium">or continue with</span>
                <div className="flex-1 border-t border-slate-200" />
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full h-12 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm font-semibold flex items-center justify-center gap-2.5 hover:bg-slate-50 active:scale-[0.99] transition-all cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.4H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z" />
                  <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z" />
                  <path fill="#FBBC05" d="M5.2 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V6.7H1.2C.4 8.3 0 10.1 0 12s.4 3.7 1.2 5.3l4-3.1z" />
                  <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.1 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.7l4 3.1c1-2.9 3.6-5 6.8-5z" />
                </svg>
                <span>Continue with Google</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div>
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="text-xs font-semibold text-[#0878D1] mb-2 cursor-pointer"
                >
                  ← Change number
                </button>
                <h1 className="font-display text-2xl font-bold text-slate-900">Verify OTP</h1>
                <p className="text-sm text-slate-500 mt-1">
                  Enter the 4-digit code sent to{' '}
                  <span className="font-semibold text-slate-800 tabular-nums">+91 {phone}</span>
                </p>
              </div>

              <div className="grid grid-cols-4 gap-3">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-box-${idx}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    className="h-14 text-center font-mono text-xl font-bold rounded-xl border border-slate-200 focus:outline-none focus:border-[#0878D1] focus:ring-2 focus:ring-[#E8F8FF]"
                  />
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 bg-[#F6FAFD] px-3.5 py-2.5 rounded-xl">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#0878D1]" />
                  Demo OTP prefilled: <strong className="font-mono text-slate-800">4829</strong>
                </span>
                <button
                  type="button"
                  onClick={() => pushToast('OTP resent: 4829', 'info')}
                  className="font-semibold text-[#0878D1] cursor-pointer"
                >
                  Resend
                </button>
              </div>

              {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#0878D1] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#0663AE] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Verify & Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
