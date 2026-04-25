import React, { useState } from 'react';
import { AlertTriangle, Info, BellRing, MapPin, CheckCircle2, Siren, Umbrella, ShieldCheck } from 'lucide-react';

const PREVENTION_STEPS = [
  { id: 1, title: 'Evacuate Low-Lying Areas', desc: 'Mandatory evacuation for zones below 4m ASL.', status: 'Active', icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
  { id: 2, title: 'Deploy Sandbags at Turia Banks', desc: 'Engineering teams dispatched to reinforce sectors Alpha and Beta.', status: 'In Progress', icon: ShieldCheck, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' },
  { id: 3, title: 'Halt Metro Line 3', desc: 'Underground stations flooded. Transport authority notified.', status: 'Completed', icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
  { id: 4, title: 'Open Relief Spillways', desc: 'Preparing to open upstream gates to lower dam pressure.', status: 'Pending', icon: Umbrella, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
];

const Warnings = () => {
  const [activeTab, setActiveTab] = useState('active');

  return (
    <div className="max-w-5xl mx-auto space-y-6 page-enter">
      
      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-wide flex items-center gap-3">
            <span className="relative flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
            </span>
            Prevention & Early Warnings
          </h2>
          <p className="text-sm text-gray-500 mt-1">Live mitigation protocols and citizen broadcast alerts based on NDWI forecasting.</p>
        </div>
        <div className="bg-[#1e2128]/80 backdrop-blur-md rounded-xl p-1 border border-gray-800 flex">
          <button onClick={() => setActiveTab('active')} className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'active' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'text-gray-500 hover:text-gray-300'}`}>Active Warnings</button>
          <button onClick={() => setActiveTab('guidelines')} className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'guidelines' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'text-gray-500 hover:text-gray-300'}`}>Prevention Protocols</button>
        </div>
      </div>

      {activeTab === 'active' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Alert Feed */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-gradient-to-r from-red-500/20 to-red-500/5 border border-red-500/30 rounded-3xl p-6 relative overflow-hidden group hover:border-red-500/50 transition-all duration-500">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500">
                <Siren size={120} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-red-500 text-white text-[10px] uppercase font-black tracking-widest px-3 py-1 rounded-full animate-pulse">Critical Alert</span>
                  <span className="text-xs text-red-200/60 font-mono">BROADCAST ID: VAL-992</span>
                </div>
                <h3 className="text-2xl font-bold text-red-100 mb-2">Immediate Evacuation: Coastal District East</h3>
                <p className="text-sm text-red-200/80 leading-relaxed max-w-lg mb-6">
                  NDWI forecasting indicates severe surface water accumulation expected within 45 minutes. Water levels are predicted to exceed 1.5 meters. Abandon lower floors immediately.
                </p>
                <div className="flex gap-4">
                  <button className="bg-red-500 hover:bg-red-400 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-[0_0_20px_rgba(239,68,68,0.3)] transition shrink-0">
                    Broadcast to Public
                  </button>
                  <button className="bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 px-5 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2">
                    <MapPin size={16} /> View Affected Zone
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <WarningCard 
                title="Moderate Flooding on A-7 Highway"
                time="12 mins ago"
                desc="Southern access route blocked by 0.4m of water. Divert emergency traffic to AP-7."
                level="Moderate"
              />
              <WarningCard 
                title="Power Grid Substation 4 at Risk"
                time="28 mins ago"
                desc="Water encroaching within 50m of main transformers. Standby generators activated."
                level="Moderate"
              />
            </div>
          </div>

          {/* Real-time Prevention Steps */}
          <div className="bg-[#14161b] rounded-3xl border border-gray-800 p-6">
            <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck size={16} className="text-blue-400" /> Mitigation Action Plan
            </h3>
            
            <div className="relative border-l-2 border-gray-800/80 ml-3 space-y-8 pb-4">
              {PREVENTION_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={step.id} className="relative pl-6 group">
                    <div className={`absolute -left-[17px] top-1 w-8 h-8 rounded-full ${step.bg} border flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={14} className={step.color} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-bold text-gray-200 group-hover:text-white transition">{step.title}</h4>
                        <span className={`text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full ${step.bg} ${step.color}`}>{step.status}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      ) : (
        /* Standard Guidelines View */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4 duration-500">
          <GuidelineCard 
            icon={Info} color="text-blue-400" bg="bg-blue-500/10 border-blue-500/20"
            title="Before the Flood (Preparation)"
            items={[
              "Move vital infrastructure to higher elevation areas.",
              "Stockpile sandbags near vulnerable basin entrances.",
              "Ensure backup communication channels are active.",
              "Verify Copernicus satellite data feeds are refreshing at 10m intervals."
            ]}
          />
          <GuidelineCard 
            icon={BellRing} color="text-orange-400" bg="bg-orange-500/10 border-orange-500/20"
            title="During the Flood (Response)"
            items={[
              "Monitor live NDWI mapping for sudden water body expansion.",
              "Trigger automated SMS alerts to citizens in High Risk (Red) zones.",
              "Dispatch drone teams to areas where cloud cover obscures satellite data.",
              "Halt all non-emergency ground transport in affected grids."
            ]}
          />
          <GuidelineCard 
            icon={CheckCircle2} color="text-green-400" bg="bg-green-500/10 border-green-500/20"
            title="After the Flood (Recovery)"
            items={[
              "Generate automated CSV/PDF damage assessment reports.",
              "Cross-reference post-flood NDWI with baseline DEM to measure standing water.",
              "Prioritize pumping operations in zones with critical infrastructure.",
              "Log all data retroactively to improve risk analysis AI model."
            ]}
          />
        </div>
      )}
    </div>
  );
};

const WarningCard = ({ title, time, desc, level }) => (
  <div className="bg-[#1a1d23] border border-gray-800 rounded-2xl p-5 hover:border-gray-600 transition group cursor-pointer hover:bg-[#1e2128]">
    <div className="flex justify-between items-start mb-3">
      <div className={`p-2 rounded-xl text-orange-400 bg-orange-500/10 group-hover:scale-110 transition`}><AlertTriangle size={16} /></div>
      <span className="text-[10px] text-gray-500 font-medium">{time}</span>
    </div>
    <h4 className="text-sm font-bold text-white mb-2">{title}</h4>
    <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

const GuidelineCard = ({ icon: Icon, color, bg, title, items }) => (
  <div className="bg-[#14161b] rounded-3xl border border-gray-800 p-8 hover:border-gray-700 transition relative overflow-hidden group">
    <div className={`absolute -right-4 -top-4 w-32 h-32 ${bg} rounded-full blur-3xl group-hover:blur-2xl group-hover:scale-110 transition-all duration-700`}></div>
    <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center mb-6 relative z-10`}>
      <Icon size={24} className={color} />
    </div>
    <h3 className="text-base font-bold text-white mb-4 relative z-10">{title}</h3>
    <ul className="space-y-3 relative z-10">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-xs text-gray-400">
          <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${color.replace('text', 'bg')}`}></div>
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default Warnings;
