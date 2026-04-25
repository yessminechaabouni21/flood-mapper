import React, { useState } from 'react';
import { Database, MapPin, Bell, Save, CheckCircle } from 'lucide-react';

const Settings = () => {
  const [saved, setSaved]                 = useState(false);
  const [alertThreshold, setAlertThreshold] = useState(0.5);
  const [demSource, setDemSource]         = useState('USGS SRTM');
  const [satSource, setSatSource]         = useState('Copernicus Sentinel-2');
  const [autoRefresh, setAutoRefresh]     = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [mapDefault, setMapDefault]       = useState('dark');
  const [refreshInterval, setRefreshInterval] = useState(30);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white">Settings</h2>
        <p className="text-xs text-gray-600 mt-1">Configure data sources, display preferences, and alert thresholds</p>
      </div>

      {/* Data Sources */}
      <Section icon={<Database size={16} />} title="Data Sources" subtitle="Remote sensing data feeds (USGS · Copernicus · OSM)">
        <SettingRow label="DEM / Elevation Source">
          <Select value={demSource} onChange={setDemSource} options={['USGS SRTM', 'ASTER GDEM', 'Copernicus DEM GLO-30']} />
        </SettingRow>
        <SettingRow label="Satellite Imagery">
          <Select value={satSource} onChange={setSatSource} options={['Copernicus Sentinel-2', 'Landsat 8/9', 'MODIS Terra']} />
        </SettingRow>
        <Divider />
        <SettingRow label="Auto-refresh Data">
          <Toggle active={autoRefresh} onClick={() => setAutoRefresh(v => !v)} />
        </SettingRow>
        {autoRefresh && (
          <SettingRow label="Refresh Interval">
            <div className="flex items-center gap-3">
              <input type="range" min={10} max={120} step={10} value={refreshInterval}
                onChange={e => setRefreshInterval(+e.target.value)}
                className="w-28 h-1.5 bg-gray-800 rounded-full appearance-none cursor-pointer accent-blue-500" />
              <span className="text-xs font-bold text-blue-400 w-12">{refreshInterval}s</span>
            </div>
          </SettingRow>
        )}
      </Section>

      {/* Map Preferences */}
      <Section icon={<MapPin size={16} />} title="Map Preferences" subtitle="Default map display and layer options">
        <SettingRow label="Default Base Map">
          <div className="flex gap-1.5">
            {['dark', 'satellite', 'terrain'].map(s => (
              <button key={s} onClick={() => setMapDefault(s)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wide transition-all ${
                  mapDefault === s ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40' : 'bg-[#1e2128] text-gray-600 border border-gray-800 hover:border-gray-700'}`}>
                {s}
              </button>
            ))}
          </div>
        </SettingRow>
        <SettingRow label="Default Center (Valencia, ES)">
          <span className="text-xs text-gray-500 font-mono bg-[#1e2128] px-3 py-1.5 rounded-lg border border-gray-800">
            39.4900°N, 0.3760°W
          </span>
        </SettingRow>
        <Divider />
        <SettingRow label="Show Risk Zones on Load">
          <Toggle active={true} onClick={() => {}} />
        </SettingRow>
        <SettingRow label="Show NDWI Overlay on Load">
          <Toggle active={true} onClick={() => {}} />
        </SettingRow>
      </Section>

      {/* Alert Thresholds */}
      <Section icon={<Bell size={16} />} title="Alert Thresholds" subtitle="Trigger notifications based on index values">
        <SettingRow label="NDWI Critical Alert Threshold">
          <div className="flex items-center gap-3">
            <input type="range" min={0} max={1} step={0.01} value={alertThreshold}
              onChange={e => setAlertThreshold(parseFloat(e.target.value))}
              className="w-28 h-1.5 bg-gray-800 rounded-full appearance-none cursor-pointer accent-red-500" />
            <span className="text-xs font-bold text-red-400 w-10 text-right">{alertThreshold}</span>
          </div>
        </SettingRow>
        <div className="px-1">
          <div className="h-5 rounded-md overflow-hidden flex">
            {['#22c55e','#4ade80','#86efac','#fde68a','#fb923c','#ef4444','#b91c1c'].map((c, i) => (
              <div key={i} className="flex-1" style={{ background: c, opacity: alertThreshold > i / 6 ? 1 : 0.2 }} />
            ))}
          </div>
          <div className="flex justify-between text-[9px] text-gray-600 mt-1">
            <span>0.0 (Land)</span><span>0.5</span><span>1.0 (Water)</span>
          </div>
        </div>
        <Divider />
        <SettingRow label="Push Notifications">
          <Toggle active={notifications} onClick={() => setNotifications(v => !v)} />
        </SettingRow>
        <SettingRow label="Critical Zone Email Alerts">
          <Toggle active={false} onClick={() => {}} />
        </SettingRow>
      </Section>

      {/* Save */}
      <div className="flex justify-end pb-4">
        <button onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${
            saved ? 'bg-green-500/15 text-green-400 border border-green-500/30' : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20 hover:opacity-90'}`}>
          {saved ? <><CheckCircle size={16} /> Saved!</> : <><Save size={16} /> Save Settings</>}
        </button>
      </div>
    </div>
  );
};

// ── Sub-components ──────────────────────────────────────────

const Section = ({ icon, title, subtitle, children }) => (
  <div className="bg-[#14161b] rounded-2xl border border-gray-800 overflow-hidden">
    <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-800 bg-[#0f1115]/40">
      <div className="p-2 bg-blue-500/10 rounded-xl text-blue-400">{icon}</div>
      <div>
        <h3 className="text-sm font-bold text-white">{title}</h3>
        <p className="text-[10px] text-gray-600 mt-0.5">{subtitle}</p>
      </div>
    </div>
    <div className="p-6 space-y-4">{children}</div>
  </div>
);

const SettingRow = ({ label, children }) => (
  <div className="flex items-center justify-between gap-4">
    <span className="text-xs text-gray-400 font-medium shrink-0">{label}</span>
    {children}
  </div>
);

const Divider = () => <div className="border-t border-gray-800/60" />;

const Select = ({ value, onChange, options }) => (
  <select value={value} onChange={e => onChange(e.target.value)}
    className="bg-[#1e2128] border border-gray-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 transition cursor-pointer">
    {options.map(o => <option key={o}>{o}</option>)}
  </select>
);

const Toggle = ({ active, onClick }) => (
  <button onClick={onClick}
    className={`w-10 h-5 rounded-full transition-all relative shrink-0 ${active ? 'bg-blue-500' : 'bg-gray-700'}`}>
    <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all shadow ${active ? 'left-[22px]' : 'left-0.5'}`} />
  </button>
);

export default Settings;
