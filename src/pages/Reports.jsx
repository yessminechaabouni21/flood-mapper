import React, { useState } from 'react';
import { FileText, Download, CheckCircle2, BarChart2, Map, Layers, Clock } from 'lucide-react';

const PAST_REPORTS = [
  { title: 'Q3 Flood Risk — River Turia Corridor',       date: 'Mar 2025', format: 'PDF',     size: '4.2 MB' },
  { title: 'NDWI Analysis — Eastern Agricultural Basin', date: 'Feb 2025', format: 'GeoJSON', size: '8.7 MB' },
  { title: 'Annual DEM Cross-Reference Report',           date: 'Jan 2025', format: 'Excel',   size: '2.1 MB' },
  { title: 'Coastal Wetland Flood Assessment',            date: 'Jan 2025', format: 'PDF',     size: '3.5 MB' },
];

const Reports = () => {
  const [title, setTitle] = useState('Q4 Flood Risk Overview — Valencia Region');
  const [sources, setSources] = useState({ ndwi: true, dem: true, history: false, osm: true });
  const [format, setFormat]   = useState('PDF');
  const [generating, setGenerating] = useState(false);
  const [generated,  setGenerated]  = useState(false);

  const toggle = (key) => setSources(s => ({ ...s, [key]: !s[key] }));

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => { setGenerating(false); setGenerated(true); }, 2600);
  };

  const activeSourcesStr = Object.entries(sources)
    .filter(([, v]) => v)
    .map(([k]) => ({ ndwi: 'NDWI', dem: 'DEM', osm: 'OSM', history: 'History' }[k]))
    .join(' · ');

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white">Generate Risk Report</h2>
        <p className="text-xs text-gray-600 mt-1">Compile flood mapping data into a professional deliverable document</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Step 1 */}
        <div className="bg-[#14161b] rounded-2xl border border-gray-800 p-6">
          <StepHeader n={1} label="Report Scope" />
          <div className="space-y-5 mt-5">
            <div>
              <label className="text-[10px] text-gray-500 block mb-2 font-bold uppercase tracking-widest">Report Title</label>
              <input value={title} onChange={e => setTitle(e.target.value)}
                className="w-full bg-[#1e2128] border border-gray-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-blue-500/70 transition-all" />
            </div>
            <div>
              <label className="text-[10px] text-gray-500 block mb-3 font-bold uppercase tracking-widest">Data Sources</label>
              <div className="space-y-2">
                <SourceToggle label="NDWI Indices (Copernicus S2)" icon={<Layers size={13} />}      active={sources.ndwi}    onClick={() => toggle('ndwi')} />
                <SourceToggle label="Elevation Contours (USGS DEM)" icon={<BarChart2 size={13} />}  active={sources.dem}     onClick={() => toggle('dem')} />
                <SourceToggle label="River Network (OpenStreetMap)" icon={<Map size={13} />}        active={sources.osm}     onClick={() => toggle('osm')} />
                <SourceToggle label="Historical Comparison"          icon={<Clock size={13} />}     active={sources.history} onClick={() => toggle('history')} />
              </div>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-[#14161b] rounded-2xl border border-gray-800 p-6">
          <StepHeader n={2} label="Output Format" />
          <div className="grid grid-cols-3 gap-2.5 mt-5 mb-6">
            {['PDF', 'CSV', 'Excel', 'GeoJSON', 'PNG', 'KMZ'].map(f => (
              <FormatBtn key={f} label={f} active={format === f} onClick={() => setFormat(f)} />
            ))}
          </div>

          {/* Preview */}
          <div className="bg-[#0f1115] rounded-xl border border-gray-800 p-4 mb-5">
            <p className="text-[9px] text-gray-600 uppercase font-bold tracking-widest mb-2">Report Preview</p>
            <p className="text-xs text-white font-semibold leading-snug">{title || '—'}</p>
            <p className="text-[10px] text-gray-600 mt-1.5">Sources: <span className="text-gray-500">{activeSourcesStr || 'None selected'}</span></p>
            <p className="text-[10px] text-gray-600">Format: <span className="text-blue-400 font-bold">{format}</span></p>
            <p className="text-[10px] text-gray-600">Date: <span className="text-gray-500">{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span></p>
          </div>

          {generated ? (
            <button className="w-full py-3.5 bg-green-500/15 border border-green-500/30 rounded-xl flex items-center justify-center gap-2 text-green-400 font-bold text-sm hover:bg-green-500/20 transition">
              <CheckCircle2 size={16} /> Report Ready — Click to Download
            </button>
          ) : (
            <button onClick={handleGenerate} disabled={generating}
              className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                generating
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/15 hover:scale-[1.01]'}`}>
              {generating
                ? <><span className="animate-spin inline-block">⟳</span> Compiling Report…</>
                : <><FileText size={15} /> Compile &amp; Download Report</>}
            </button>
          )}
          <p className="text-[9px] text-gray-700 mt-3 text-center italic">
            Compilation typically takes 15–30s depending on raster resolution
          </p>
        </div>
      </div>

      {/* Past reports */}
      <div className="bg-[#14161b] rounded-2xl border border-gray-800 p-6">
        <h3 className="text-sm font-bold text-white mb-4">Recent Reports</h3>
        <div className="space-y-2">
          {PAST_REPORTS.map((r, i) => (
            <div key={i} className="flex items-center justify-between p-3.5 bg-[#1e2128] rounded-xl border border-gray-800 hover:border-gray-700 transition group">
              <div>
                <p className="text-xs font-medium text-gray-300">{r.title}</p>
                <p className="text-[10px] text-gray-600 mt-0.5">{r.date} · {r.size}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-full">{r.format}</span>
                <button className="p-1.5 bg-gray-800 rounded-lg text-gray-500 group-hover:text-white transition">
                  <Download size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const StepHeader = ({ n, label }) => (
  <div className="flex items-center gap-2">
    <span className="w-5 h-5 rounded-full bg-blue-500 text-[10px] font-bold flex items-center justify-center text-white shrink-0">{n}</span>
    <h3 className="text-xs font-bold text-blue-400 uppercase tracking-widest">{label}</h3>
  </div>
);

const SourceToggle = ({ label, icon, active, onClick }) => (
  <button onClick={onClick}
    className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
      active ? 'bg-blue-500/10 border-blue-500/30 text-blue-300' : 'bg-[#1e2128] border-gray-800 text-gray-500 hover:border-gray-700'}`}>
    {icon}
    <span className="text-xs font-medium flex-1 text-left">{label}</span>
    <div className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${active ? 'bg-blue-500 border-blue-500' : 'border-gray-700'}`}>
      {active && <CheckCircle2 size={10} className="text-white" />}
    </div>
  </button>
);

const FormatBtn = ({ label, active, onClick }) => (
  <button onClick={onClick}
    className={`py-3 rounded-xl border font-bold text-xs transition-all ${
      active
        ? 'bg-blue-500/20 border-blue-500 text-white shadow-[0_0_14px_rgba(59,130,246,0.2)]'
        : 'bg-[#1e2128] border-gray-800 text-gray-500 hover:border-gray-700 hover:text-gray-400'}`}>
    {label}
  </button>
);

export default Reports;