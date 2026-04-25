import React, { useState } from 'react';
import { Sliders, RefreshCw, Database, Info } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';

const computeHistory = [
  { t: '0s', load: 40 }, { t: '5s', load: 72 }, { t: '10s', load: 48 },
  { t: '15s', load: 91 }, { t: '20s', load: 63 }, { t: '25s', load: 83 },
  { t: '30s', load: 52 }, { t: '35s', load: 96 }, { t: '40s', load: 34 }, { t: '45s', load: 87 },
];

const NDWI_RAMP = ['#1e3a5f', '#1e5799', '#1e7fd4', '#22d3ee', '#67e8f9', '#ffffff'];

const RiskAnalysis = () => {
  const [ndwi,    setNdwi]    = useState(0.45);
  const [elev,    setElev]    = useState(12);
  const [buffer,  setBuffer]  = useState(500);
  const [computing, setComputing] = useState(false);
  const [lastRun, setLastRun] = useState('2 mins ago');

  // Live classification estimate
  const highPct = Math.min(95, Math.round((1 - ndwi) * 55 + (1 - elev / 100) * 40));
  const medPct  = Math.min(80, Math.round(highPct * 0.58));
  const lowPct  = Math.max(0, 100 - highPct - medPct);

  const handleCompute = () => {
    setComputing(true);
    setTimeout(() => { setComputing(false); setLastRun('just now'); }, 2300);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* ── Parameter controls ── */}
        <div className="bg-[#14161b] rounded-2xl border border-gray-800 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-purple-500/15 rounded-xl text-purple-400"><Sliders size={18} /></div>
            <div>
              <h2 className="text-sm font-bold text-white">Raster Processing</h2>
              <p className="text-[10px] text-gray-600 mt-0.5">NDWI + DEM analysis parameters</p>
            </div>
          </div>

          <div className="space-y-6">
            <Slider label="NDWI Threshold" value={ndwi} min={0} max={1} step={0.01} unit=""
              hint="Values above this are classified as water bodies" onChange={setNdwi} />
            <Slider label="Elevation Threshold" value={elev} min={0} max={100} step={1} unit="m"
              hint="Areas below this level are flagged as flood risk zones" onChange={setElev} />
            <Slider label="Buffer Radius" value={buffer} min={100} max={2000} step={100} unit="m"
              hint="Spatial expansion buffer around detected water bodies" onChange={setBuffer} />

            {/* NDWI color ramp */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">NDWI Color Ramp</span>
                <span className="text-[10px] text-blue-400 font-bold">Threshold: {ndwi}</span>
              </div>
              <div className="flex rounded-lg overflow-hidden h-5">
                {NDWI_RAMP.map((c, i) => (
                  <div key={i} className="flex-1 relative"
                    style={{ background: c, opacity: ndwi > (i / NDWI_RAMP.length) ? 1 : 0.25 }}>
                    {Math.abs(i / NDWI_RAMP.length - ndwi) < 0.12 && (
                      <div className="absolute inset-y-0 right-0 w-0.5 bg-white/80" />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[9px] text-gray-600 mt-1">
                <span>−1 (Land/Dry)</span><span>0.0</span><span>+1 (Water)</span>
              </div>
            </div>

            {/* Formula callout */}
            <div className="bg-[#1e2128] rounded-xl border border-gray-800 p-3 text-[10px] text-gray-500 space-y-1">
              <p className="flex items-center gap-1.5"><Info size={11} className="text-blue-400 shrink-0" />
                <span><strong className="text-gray-300">NDWI Formula:</strong> (Green − NIR) / (Green + NIR)</span>
              </p>
              <p>Active threshold: <strong className="text-cyan-400">{ndwi}</strong> · Elevation limit: <strong className="text-emerald-400">{elev}m</strong> · Buffer: <strong className="text-purple-400">{buffer}m</strong></p>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-1">
              <button onClick={handleCompute} disabled={computing}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${
                  computing
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/20 hover:opacity-90'}`}>
                {computing
                  ? <><span className="animate-spin inline-block">⟳</span> Processing Raster…</>
                  : <><RefreshCw size={15} /> Recalculate Risk Map</>}
              </button>
              <button className="w-full py-2.5 bg-[#1e2128] text-gray-400 rounded-xl font-medium text-sm hover:bg-gray-800 transition border border-gray-800 flex items-center justify-center gap-2">
                <Database size={14} /> Overlay DEM Layer
              </button>
            </div>
          </div>
        </div>

        {/* ── Right column ── */}
        <div className="space-y-4">

          {/* Processing status */}
          <div className="bg-[#14161b] rounded-2xl border border-gray-800 p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 bg-cyan-500/15 rounded-xl text-cyan-400">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Processing Status</h2>
                <p className="text-[10px] text-gray-600 mt-0.5">Last run: {lastRun}</p>
              </div>
            </div>
            <div className="space-y-2">
              <StatusRow label="NDWI Algorithm"       status="Stable"  color="green" />
              <StatusRow label="Copernicus Data Link" status="Active"  color="green" />
              <StatusRow label="USGS DEM Feed"        status="Online"  color="green" />
              <StatusRow label="Compute Latency"      status="142ms"   color="blue" />
              <StatusRow label="Last Raster Pass"     status={lastRun} color="purple" />
            </div>
            <div className="mt-5">
              <p className="text-[10px] text-gray-600 uppercase font-bold tracking-widest mb-2">Compute Resource Load</p>
              <ResponsiveContainer width="100%" height={80}>
                <AreaChart data={computeHistory}>
                  <defs>
                    <linearGradient id="loadG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#22d3ee" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e2128" />
                  <XAxis dataKey="t" tick={{ fill: '#6b7280', fontSize: 8 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#1a1d23', border: '1px solid #374151', borderRadius: '8px', fontSize: '10px', color: '#fff' }} />
                  <Area type="monotone" dataKey="load" stroke="#22d3ee" fill="url(#loadG)" strokeWidth={1.5} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Classification preview */}
          <div className="bg-[#14161b] rounded-2xl border border-gray-800 p-5">
            <h3 className="text-xs font-bold text-white mb-1">Classification Preview</h3>
            <p className="text-[10px] text-gray-600 mb-4">Live estimate based on current parameters</p>
            <div className="space-y-3">
              <ClassBar label="High Flood Risk"   pct={highPct} color="from-red-600 to-red-400" />
              <ClassBar label="Medium Flood Risk" pct={medPct}  color="from-orange-600 to-orange-400" />
              <ClassBar label="Low / No Risk"     pct={lowPct}  color="from-green-600 to-green-400" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <ClassCount label="High"   pct={highPct} color="text-red-400" />
              <ClassCount label="Medium" pct={medPct}  color="text-orange-400" />
              <ClassCount label="Low"    pct={lowPct}  color="text-green-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────────

const Slider = ({ label, value, min, max, step, unit, hint, onChange }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between items-center">
      <span className="text-xs font-semibold text-gray-400">{label}</span>
      <span className="text-xs font-bold text-white bg-[#1e2128] px-2.5 py-0.5 rounded-lg border border-gray-800">
        {value}{unit}
      </span>
    </div>
    <input type="range" min={min} max={max} step={step} value={value}
      onChange={e => onChange(parseFloat(e.target.value))}
      className="w-full h-1.5 bg-gray-800 rounded-full appearance-none cursor-pointer accent-blue-500" />
    {hint && <p className="text-[9px] text-gray-600 italic">{hint}</p>}
  </div>
);

const colorMap = { green: 'bg-green-500/10 text-green-400', blue: 'bg-blue-500/10 text-blue-400', purple: 'bg-purple-500/10 text-purple-400' };
const StatusRow = ({ label, status, color }) => (
  <div className="flex justify-between items-center p-2.5 bg-[#0f1115]/60 rounded-xl border border-gray-800/50">
    <span className="text-[11px] text-gray-500">{label}</span>
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${colorMap[color]}`}>{status}</span>
  </div>
);

const ClassBar = ({ label, pct, color }) => (
  <div>
    <div className="flex justify-between text-[10px] mb-1.5">
      <span className="text-gray-500">{label}</span>
      <span className="text-gray-400 font-bold">{pct}%</span>
    </div>
    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
      <div className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
    </div>
  </div>
);

const ClassCount = ({ label, pct, color }) => (
  <div className="bg-[#0f1115]/60 rounded-xl p-2 border border-gray-800/50">
    <p className={`text-lg font-bold ${color}`}>{pct}%</p>
    <p className="text-[9px] text-gray-600 mt-0.5">{label}</p>
  </div>
);

export default RiskAnalysis;