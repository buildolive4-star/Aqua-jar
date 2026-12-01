import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Crosshair,
  Home,
  MapPin,
  Plus,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SERVICEABLE_PINCODES } from '../data/mockData';
import { InteractiveMap } from '../components/InteractiveMap';

export const LocationScreen: React.FC = () => {
  const { addresses, activeAddress, selectAddress, addAddress, deleteAddress, navigate, pushToast } = useApp();

  const [pinCoords, setPinCoords] = useState({ x: 54, y: 48 });
  const [searchText, setSearchText] = useState('');
  const [pincodeQuery, setPincodeQuery] = useState(activeAddress.pincode);
  const [pinCheckResult, setPinCheckResult] = useState<{
    checked: boolean;
    available: boolean;
    area?: string;
    eta?: string;
    hub?: string;
  }>({
    checked: true,
    available: true,
    ...SERVICEABLE_PINCODES['560038'],
  });

  const [showAddForm, setShowAddForm] = useState(false);
  const [label, setLabel] = useState<'Home' | 'Office' | 'Other'>('Home');
  const [line1, setLine1] = useState('');
  const [area, setArea] = useState('Indiranagar');
  const [city, setCity] = useState('Bengaluru');
  const [pincode, setPincode] = useState('560038');
  const [instructions, setInstructions] = useState('Leave neatly outside main door and ring once.');

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pincodeQuery.trim();
    const found = SERVICEABLE_PINCODES[clean];
    if (found) {
      setPinCheckResult({ checked: true, available: true, ...found });
      pushToast(`Serviceable! Express delivery in ${found.eta}`);
    } else {
      setPinCheckResult({ checked: true, available: false });
      pushToast(`PIN ${clean} is currently outside our 15-min zone. Try 560038, 560034, or 400050.`, 'warning');
    }
  };

  const handleDetectGps = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setPinCoords({ x: 58, y: 42 });
          setArea('HAL 2nd Stage, Indiranagar');
          setPincode('560038');
          pushToast('Current GPS location pinned: Indiranagar 560038');
        },
        () => {
          setPinCoords({ x: 58, y: 42 });
          pushToast('Location pinned to nearest Express Hub (Indiranagar 560038)', 'info');
        },
        { timeout: 3000 }
      );
    } else {
      setPinCoords({ x: 58, y: 42 });
      pushToast('Pinned to Indiranagar Express Zone (560038)', 'info');
    }
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!line1.trim() || !area.trim()) {
      pushToast('Enter flat/house details and locality area.', 'warning');
      return;
    }
    addAddress({
      label,
      line1: line1.trim(),
      area: area.trim(),
      city: city.trim() || 'Bengaluru',
      pincode: pincode.trim() || '560038',
      instructions: instructions.trim(),
      lat: 12.9718,
      lng: 77.6412,
    });
    setLine1('');
    setShowAddForm(false);
  };

  const filteredAddresses = addresses.filter((a) => {
    if (!searchText.trim()) return true;
    const q = searchText.toLowerCase();
    return (
      a.label.toLowerCase().includes(q) ||
      a.line1.toLowerCase().includes(q) ||
      a.area.toLowerCase().includes(q) ||
      a.pincode.includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Delivery Location
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Pin your building entrance, verify PIN code availability, and save delivery notes.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="h-11 px-5 rounded-xl bg-[#0878D1] text-white text-sm font-semibold hover:bg-[#0663AE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Confirm & Shop
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Map Picker + PIN Code Serviceability */}
        <div className="lg:col-span-7 space-y-5">
          {/* Search & Detect Bar */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-4 space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search area, street, apartment or saved address…"
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#F6FAFD] border border-slate-200 text-sm focus:outline-none focus:border-[#0878D1] focus:bg-white"
                />
              </div>
              <button
                type="button"
                onClick={handleDetectGps}
                className="h-11 px-4 rounded-xl bg-[#E8F8FF] text-[#0878D1] text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#d6f2ff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Crosshair className="w-4 h-4" />
                Detect Location
              </button>
            </div>

            <InteractiveMap
              mode="picker"
              pinX={pinCoords.x}
              pinY={pinCoords.y}
              onPinMove={(x, y) => {
                setPinCoords({ x, y });
                pushToast('Map pin updated for exact doorstep drop', 'info');
              }}
              locationLabel={`${activeAddress.area} (${activeAddress.pincode})`}
              onDetectGps={handleDetectGps}
            />
          </div>

          {/* PIN Code Serviceability Check */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Check Service Availability by PIN Code
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Instant 10–15 minute jar delivery is live across Bengaluru, Mumbai, Delhi & Hyderabad hubs (try 560038, 560034, 400050).
            </p>

            <form onSubmit={handleCheckPincode} className="mt-3.5 flex gap-2.5">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincodeQuery}
                onChange={(e) => setPincodeQuery(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 6-digit PIN code"
                className="flex-1 h-11 px-4 rounded-xl border border-slate-200 text-sm font-mono tabular-nums focus:outline-none focus:border-[#0878D1]"
              />
              <button
                type="submit"
                className="h-11 px-5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Check Availability
              </button>
            </form>

            {pinCheckResult.checked && (
              <div
                className={`mt-3.5 p-3.5 rounded-xl flex items-start gap-3 text-xs ${
                  pinCheckResult.available
                    ? 'bg-[#E8F8FF] text-slate-800'
                    : 'bg-rose-50 text-rose-800'
                }`}
              >
                {pinCheckResult.available ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#0878D1] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Express Delivery Available · {pinCheckResult.eta}
                      </p>
                      <p className="text-slate-600 mt-0.5">
                        {pinCheckResult.area} · Dispatched from {pinCheckResult.hub}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Not serviceable yet</p>
                      <p className="mt-0.5">
                        Try serviceable demo PIN codes: 560038, 560034, 560102, 400050, or 500081.
                      </p>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Saved Addresses & Add New Form */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Saved Addresses ({filteredAddresses.length})
              </h2>
              <button
                type="button"
                onClick={() => setShowAddForm(!showAddForm)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0878D1] hover:underline cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {showAddForm ? 'Close Form' : 'Add New'}
              </button>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleSaveAddress}
                className="mb-5 p-4 rounded-xl bg-[#F6FAFD] border border-slate-200/80 space-y-3"
              >
                <div className="grid grid-cols-3 gap-1.5">
                  {(['Home', 'Office', 'Other'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setLabel(t)}
                      className={`h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        label === t
                          ? 'bg-[#0878D1] text-white'
                          : 'bg-white text-slate-700 border border-slate-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  placeholder="Flat / House No., Building Name, Street"
                  className="w-full h-10 px-3 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#0878D1]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="Area / Locality"
                    className="h-10 px-3 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#0878D1]"
                  />
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="PIN Code"
                    className="h-10 px-3 rounded-lg bg-white border border-slate-200 text-xs font-mono focus:outline-none focus:border-[#0878D1]"
                  />
                </div>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="w-full h-10 px-3 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#0878D1]"
                />
                <textarea
                  rows={2}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Delivery instructions (e.g., Leave beside door, ring once)"
                  className="w-full p-3 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#0878D1]"
                />
                <button
                  type="submit"
                  className="w-full h-10 rounded-lg bg-[#0878D1] text-white text-xs font-semibold hover:bg-[#0663AE] cursor-pointer"
                >
                  Save Delivery Address
                </button>
              </form>
            )}

            <div className="space-y-3">
              {filteredAddresses.map((addr) => {
                const selected = addr.id === activeAddress.id;
                const Icon =
                  addr.label === 'Home' ? Home : addr.label === 'Office' ? Briefcase : MapPin;

                return (
                  <div
                    key={addr.id}
                    onClick={() => selectAddress(addr.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      selected
                        ? 'border-[#0878D1] bg-[#E8F8FF]/50'
                        : 'border-slate-200/80 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            selected ? 'bg-[#0878D1] text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {addr.customName || addr.label}
                            {selected && (
                              <span className="ml-2 text-xs font-semibold text-[#0878D1]">
                                · Selected
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-slate-500 font-mono tabular-nums">
                            PIN {addr.pincode}
                          </p>
                        </div>
                      </div>
                      {addresses.length > 1 && (
                        <button
                          type="button"
                          aria-label={`Delete ${addr.label} address`}
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteAddress(addr.id);
                          }}
                          className="p-2 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-slate-700 mt-2.5 leading-relaxed">
                      {addr.line1}, {addr.area}, {addr.city}
                    </p>
                    {addr.instructions && (
                      <p className="text-[11px] text-slate-500 mt-1.5">
                        Note: {addr.instructions}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
