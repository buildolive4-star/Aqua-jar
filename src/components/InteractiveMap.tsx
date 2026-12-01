import React from 'react';
import { Crosshair, MapPin, Navigation, Store } from 'lucide-react';

interface InteractiveMapProps {
  mode: 'picker' | 'tracking';
  pinX?: number; // 0..100
  pinY?: number; // 0..100
  onPinMove?: (x: number, y: number) => void;
  locationLabel?: string;
  riderProgress?: number; // 0..100 for tracking mode
  etaMinutes?: number;
  onDetectGps?: () => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  mode,
  pinX = 54,
  pinY = 48,
  onPinMove,
  locationLabel = 'Indiranagar, Bengaluru 560038',
  riderProgress = 64,
  etaMinutes = 6,
  onDetectGps,
}) => {
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mode !== 'picker' || !onPinMove) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(16, Math.min(84, ((e.clientY - rect.top) / rect.height) * 100));
    onPinMove(Math.round(x), Math.round(y));
  };

  // Interpolate rider along clean polyline from Hub (18, 74) -> Turn1 (45, 74) -> Turn2 (45, 36) -> Home (80, 36)
  const getRiderCoords = (progress: number) => {
    const p = Math.max(0, Math.min(100, progress));
    if (p <= 30) {
      const t = p / 30;
      return { x: 18 + t * (45 - 18), y: 74 };
    }
    if (p <= 68) {
      const t = (p - 30) / 38;
      return { x: 45, y: 74 - t * (74 - 36) };
    }
    const t = (p - 68) / 32;
    return { x: 45 + t * (80 - 45), y: 36 };
  };

  const rider = getRiderCoords(riderProgress);

  return (
    <div
      onClick={handleMapClick}
      className={`relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-slate-200 bg-[#EDF5FA] select-none ${
        mode === 'picker' ? 'cursor-crosshair' : ''
      }`}
    >
      {/* Crisp vector neighborhood street map */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full"
        aria-label={mode === 'picker' ? 'Interactive delivery map' : 'Live order route map'}
      >
        {/* City blocks */}
        <rect x="0" y="0" width="100" height="100" fill="#EFF6FB" />
        <rect x="6" y="8" width="18" height="16" rx="2" fill="#DCECF7" />
        <rect x="28" y="8" width="14" height="22" rx="2" fill="#D5ECE0" />
        <rect x="52" y="10" width="22" height="18" rx="2" fill="#DCECF7" />
        <rect x="78" y="8" width="16" height="20" rx="2" fill="#E2EEF6" />
        <rect x="8" y="42" width="30" height="24" rx="2" fill="#E2EEF6" />
        <rect x="52" y="44" width="20" height="22" rx="2" fill="#D5ECE0" />
        <rect x="76" y="44" width="18" height="26" rx="2" fill="#DCECF7" />
        <rect x="8" y="80" width="32" height="14" rx="2" fill="#DCECF7" />
        <rect x="52" y="79" width="38" height="15" rx="2" fill="#E2EEF6" />

        {/* Roads */}
        <path
          d="M0 36 H100 M0 74 H100 M45 0 V100 M24 0 V100 M75 0 V100"
          stroke="#FFFFFF"
          strokeWidth="3.2"
        />
        <path
          d="M0 36 H100 M0 74 H100 M45 0 V100"
          stroke="#D7E6F2"
          strokeWidth="0.4"
        />

        {/* Route path for live tracking */}
        {mode === 'tracking' && (
          <>
            <polyline
              points="18,74 45,74 45,36 80,36"
              fill="none"
              stroke="#0878D1"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="3 2.5"
              opacity="0.35"
            />
            <polyline
              points={`18,74 ${riderProgress > 30 ? '45,74' : `${rider.x},${rider.y}`} ${
                riderProgress > 68 ? `45,36 ${rider.x},${rider.y}` : `${rider.x},${rider.y}`
              }`}
              fill="none"
              stroke="#0878D1"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
      </svg>

      {/* Street names */}
      <span className="absolute top-2.5 left-3 text-[10px] font-medium text-slate-500 pointer-events-none">
        100 Feet Road
      </span>
      <span className="absolute bottom-3 left-3 text-[10px] font-medium text-slate-500 pointer-events-none">
        12th Main Indiranagar
      </span>

      {mode === 'picker' ? (
        <>
          {/* Interactive Draggable/Clickable Pin */}
          <div
            style={{ left: `${pinX}%`, top: `${pinY}%` }}
            className="absolute -translate-x-1/2 -translate-y-full transition-all duration-200 pointer-events-none flex flex-col items-center"
          >
            <div className="bg-slate-900 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg shadow-md whitespace-nowrap mb-1">
              {locationLabel}
            </div>
            <div className="w-9 h-9 rounded-full bg-[#0878D1] text-white flex items-center justify-center shadow-lg ring-4 ring-[#36C5E8]/30">
              <MapPin className="w-5 h-5" />
            </div>
          </div>

          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            {onDetectGps && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDetectGps();
                }}
                className="inline-flex items-center gap-1.5 bg-white text-[#0878D1] border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold shadow-sm hover:bg-[#E8F8FF] transition-colors cursor-pointer"
              >
                <Crosshair className="w-3.5 h-3.5" />
                Use Current GPS
              </button>
            )}
          </div>
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-slate-600 text-[11px] font-medium px-2.5 py-1 rounded-lg border border-slate-200/70 pointer-events-none">
            Tap map to adjust delivery pin
          </div>
        </>
      ) : (
        <>
          {/* Aqua Drop Hub Marker */}
          <div
            style={{ left: '18%', top: '74%' }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
          >
            <div className="w-8 h-8 rounded-xl bg-white border-2 border-[#0878D1] text-[#0878D1] flex items-center justify-center shadow-md">
              <Store className="w-4 h-4" />
            </div>
            <span className="mt-1 bg-white/95 text-slate-700 text-[10px] font-semibold px-1.5 py-0.5 rounded shadow-xs whitespace-nowrap">
              Aqua Hub
            </span>
          </div>

          {/* Customer Home Marker */}
          <div
            style={{ left: '80%', top: '36%' }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
          >
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-md">
              <MapPin className="w-4 h-4" />
            </div>
            <span className="mt-1 bg-slate-900 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap">
              Your Doorstep
            </span>
          </div>

          {/* Animated Delivery Partner Marker */}
          <div
            style={{ left: `${rider.x}%`, top: `${rider.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-out flex flex-col items-center z-10"
          >
            <div className="relative">
              <span className="absolute inset-0 rounded-full bg-[#36C5E8]/40 animate-ping" />
              <div className="relative w-10 h-10 rounded-full bg-[#0878D1] text-white flex items-center justify-center shadow-lg border-2 border-white">
                <Navigation className="w-4 h-4 rotate-45" />
              </div>
            </div>
            <span className="mt-1 bg-[#0878D1] text-white text-[10px] font-semibold px-2 py-0.5 rounded-md shadow-sm whitespace-nowrap tabular-nums">
              {etaMinutes > 0 ? `${etaMinutes} mins away` : 'Arrived'}
            </span>
          </div>
        </>
      )}
    </div>
  );
};
