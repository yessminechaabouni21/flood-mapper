import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Waves, ShieldAlert, FileText, Settings, Bell, Search, User } from 'lucide-react';

import DashboardHome from './pages/DashboardHome';
import ActiveFloods  from './pages/ActiveFloods';
import RiskAnalysis  from './pages/RiskAnalysis';
import Reports       from './pages/Reports';
import SettingsPage  from './pages/Settings';
import Warnings      from './pages/Warnings';

const NAV = [
  { to: '/',          icon: LayoutDashboard, label: 'Dashboard'    },
  { to: '/floods',    icon: Waves,           label: 'Active Floods' },
  { to: '/analysis',  icon: ShieldAlert,     label: 'Analyze Risk'  },
  { to: '/warnings',  icon: Bell,            label: 'Warnings & Prev' },
  { to: '/reports',   icon: FileText,        label: 'Reports'       },
  { to: '/settings',  icon: Settings,        label: 'Settings'      },
];

const App = () => (
  <Router>
    <div className="min-h-screen bg-[#0f1115] text-gray-300 flex overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* ── SIDEBAR ── */}
      <aside className="w-60 bg-[#14161b]/80 backdrop-blur-xl border-r border-gray-800/70 flex flex-col h-screen shrink-0 relative z-10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
        {/* Logo */}
        <div className="px-5 py-6 border-b border-gray-800/70">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-xl text-blue-400 shrink-0">
              <Waves size={20} />
            </div>
            <div>
              <h1 className="text-xs font-black tracking-[0.18em] text-white uppercase">Flood Mapper</h1>
              <p className="text-[9px] text-gray-600 tracking-wider mt-0.5">RS · NDWI · DEM</p>
            </div>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {NAV.map(item => (
            <SidebarLink key={item.to} {...item} />
          ))}
        </nav>

        {/* Footer */}
        <div className="px-4 py-4 border-t border-gray-800/70">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-800/50 transition cursor-pointer">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0">
              <User size={13} className="text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-300 truncate">Flood Analyst</p>
              <p className="text-[9px] text-gray-600 truncate">Valencia Basin</p>
            </div>
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full shrink-0 ml-auto" title="Online" />
          </div>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top header */}
        <header className="px-6 py-3.5 border-b border-gray-800/70 flex justify-between items-center bg-[#14161b]/70 backdrop-blur shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={13} />
            <input
              className="bg-[#1e2128] border border-gray-800 rounded-xl py-1.5 pl-8 pr-4 text-xs w-56 outline-none text-gray-400 placeholder:text-gray-600 focus:border-blue-500/50 transition"
              placeholder="Search zones, events…" />
          </div>
          <div className="flex items-center gap-3.5">
            <button className="relative p-1.5 text-gray-600 hover:text-white transition">
              <Bell size={16} />
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            </button>
            <DataBadge label="USGS"       color="text-emerald-400" dot="bg-emerald-500" />
            <DataBadge label="Copernicus" color="text-blue-400"    dot="bg-blue-500" />
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/"         element={<DashboardHome />} />
            <Route path="/floods"   element={<ActiveFloods />}  />
            <Route path="/analysis" element={<RiskAnalysis />}  />
            <Route path="/warnings" element={<Warnings />}      />
            <Route path="/reports"  element={<Reports />}       />
            <Route path="/settings" element={<SettingsPage />}  />
          </Routes>
        </div>
      </main>
    </div>
  </Router>
);

// ── Sidebar link ───────────────────────────────────────────────────────────

const SidebarLink = ({ to, icon: Icon, label }) => {
  const loc = useLocation();
  const active = loc.pathname === to;
  return (
    <Link to={to}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
        active
          ? 'bg-blue-500/12 text-blue-400 border border-blue-500/20'
          : 'text-gray-600 hover:bg-gray-800/60 hover:text-gray-300 border border-transparent'}`}>
      <Icon size={16} className={active ? 'text-blue-400' : 'text-gray-600 group-hover:text-gray-300 transition'} />
      <span className="text-xs font-semibold">{label}</span>
      {active && <span className="ml-auto w-1 h-4 bg-blue-500 rounded-full" />}
    </Link>
  );
};

const DataBadge = ({ label, color, dot }) => (
  <span className={`flex items-center gap-1.5 text-[10px] font-bold ${color}`}>
    <span className={`w-1.5 h-1.5 ${dot} rounded-full`} />
    {label}
  </span>
);

export default App;