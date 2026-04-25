import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { Droplets, AlertTriangle, Mountain, Activity } from 'lucide-react';
import FloodMap from '../components/FloodMap';

const ndwiSeries = [
  { date: 'Oct', ndwi: 0.22 }, { date: 'Nov', ndwi: 0.35 }, { date: 'Dec', ndwi: 0.48 },
  { date: 'Jan', ndwi: 0.58 }, { date: 'Feb', ndwi: 0.65 }, { date: 'Mar', ndwi: 0.72 },
  { date: 'Apr', ndwi: 0.61 },
];

const DashboardHome = () => (
  <div className="space-y-5">

    {/* ── Stat cards ── */}
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      <StatCard icon={<Droplets size={17} />} iBg="bg-blue-500/15" iColor="text-blue-400"
        label="Detected Water Area" value="1,245.8 ha" badge="+8.3%" badgePos={false} />
      <StatCard icon={<Activity size={17} />} iBg="bg-cyan-500/15" iColor="text-cyan-400"
        label="NDWI Peak Index" value="0.72" badge="+0.07" badgePos={false} />
      <StatCard icon={<AlertTriangle size={17} />} iBg="bg-red-500/15" iColor="text-red-400"
        label="Active Flood Zones" value="14" badge="−2 zones" badgePos={true} />
      <StatCard icon={<Mountain size={17} />} iBg="bg-emerald-500/15" iColor="text-emerald-400"
        label="Avg. Elevation Risk" value="8.4 m" badge="ASL" neutral />
    </div>

    {/* ── Map + right panel ── */}
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

      {/* Map — 2/3 width */}
      <div className="xl:col-span-2 glass-panel tech-border rounded-xl overflow-hidden relative" style={{ height: 500 }}>
        <div className="scan-line" style={{ animationDuration: '4s' }}></div>
        <div className="flex justify-between items-center px-5 pt-4 pb-3 border-b border-gray-800">
          <div>
            <h3 className="text-sm font-bold text-white">Flood Risk Map</h3>
            <p className="text-[10px] text-gray-600 mt-0.5">NDWI Enhanced · DEM Overlay · Live Zones</p>
          </div>
          <LiveBadge />
        </div>
        <div style={{ height: 'calc(100% - 57px)' }}>
          <FloodMap />
        </div>
      </div>

      {/* Right column */}
      <div className="flex flex-col gap-4">

        {/* NDWI chart */}
        <div className="glass-panel tech-border rounded-xl p-5 relative overflow-hidden">
          <div className="scan-line" style={{ animationDelay: '0.5s' }}></div>
          <h3 className="text-xs font-bold text-white mb-0.5">NDWI Time Series</h3>
          <p className="text-[10px] text-gray-600 mb-4">Water index trend — Copernicus S2</p>
          <ResponsiveContainer width="100%" height={110}>
            <AreaChart data={ndwiSeries}>
              <defs>
                <linearGradient id="ndwiG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2128" />
              <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 1]} tick={{ fill: '#6b7280', fontSize: 9 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#1a1d23', border: '1px solid #374151', borderRadius: '8px', fontSize: '11px', color: '#fff' }}
                labelStyle={{ color: '#9ca3af' }} />
              <Area type="monotone" dataKey="ndwi" stroke="#3b82f6" fill="url(#ndwiG)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Risk breakdown */}
        <div className="glass-panel tech-border rounded-xl p-5">
          <h3 className="text-xs font-bold text-white mb-4">Flood Risk Breakdown</h3>
          <div className="space-y-3">
            <RiskBar label="High Risk"   pct={42} color="from-red-600 to-red-500" />
            <RiskBar label="Medium Risk" pct={31} color="from-orange-600 to-orange-400" />
            <RiskBar label="Low Risk"    pct={27} color="from-green-600 to-green-500" />
          </div>
          <div className="mt-4 pt-4 border-t border-gray-800 grid grid-cols-3 gap-2 text-center">
            <MiniCount label="High"   val={6}  color="text-red-400" />
            <MiniCount label="Medium" val={5}  color="text-orange-400" />
            <MiniCount label="Low"    val={3}  color="text-green-400" />
          </div>
        </div>

        {/* Data sources */}
        <div className="glass-panel tech-border rounded-xl p-5">
          <h3 className="text-xs font-bold text-white mb-3">Data Sources</h3>
          <div className="space-y-2">
            <SourceRow label="USGS SRTM DEM"         status="Active" />
            <SourceRow label="OpenStreetMap Rivers"  status="Active" />
            <SourceRow label="Copernicus Sentinel-2" status="Active" />
            <SourceRow label="NDWI Algorithm"        status="Stable" blue />
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ── Sub-components ──────────────────────────────────────────

const StatCard = ({ icon, iBg, iColor, label, value, badge, badgePos, neutral }) => (
  <div className="glass-panel tech-border p-4 rounded-xl hover:border-blue-500/50 transition group hover:-translate-y-1 duration-300">
    <div className="flex justify-between items-start mb-2">
      <div className={`p-2 ${iBg} rounded-xl ${iColor}`}>{icon}</div>
      {!neutral
        ? <span className={`data-value text-[10px] font-bold px-2 py-0.5 rounded-full ${badgePos ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>{badge}</span>
        : <span className="data-value text-[10px] text-gray-500 font-medium bg-gray-800/50 px-2 py-0.5 rounded-full">{badge}</span>
      }
    </div>
    <div className="scan-line" style={{ animationDelay: `${Math.random() * 2}s` }}></div>
    <p className="text-[9px] text-blue-400/70 uppercase font-black tracking-widest mt-3 mb-1">{label}</p>
    <h4 className="data-value text-2xl font-bold text-white group-hover:text-blue-300 transition drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">{value}</h4>
  </div>
);

const RiskBar = ({ label, pct, color }) => (
  <div>
    <div className="flex justify-between text-[10px] mb-1.5">
      <span className="text-gray-500">{label}</span>
      <span className="text-gray-400 font-bold">{pct}%</span>
    </div>
    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
      <div className={`h-full bg-gradient-to-r ${color} rounded-full`} style={{ width: `${pct}%` }} />
    </div>
  </div>
);

const MiniCount = ({ label, val, color }) => (
  <div className="bg-[#0f1115]/50 rounded-lg p-2 border border-gray-800/50">
    <p className={`data-value text-xl font-bold ${color} drop-shadow-[0_0_8px_currentColor]`}>{val}</p>
    <p className="text-[9px] text-gray-500 uppercase tracking-widest mt-0.5">{label}</p>
  </div>
);

const SourceRow = ({ label, status, blue }) => (
  <div className="flex justify-between items-center">
    <span className="text-[10px] text-gray-500">{label}</span>
    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${blue ? 'bg-blue-500/10 text-blue-400' : 'bg-green-500/10 text-green-500'}`}>
      {status}
    </span>
  </div>
);

const LiveBadge = () => (
  <span className="flex items-center gap-1.5 text-[10px] text-green-500 font-bold">
    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
    Live
  </span>
);

export default DashboardHome;