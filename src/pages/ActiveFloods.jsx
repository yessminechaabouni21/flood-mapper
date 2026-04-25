import React, { useState } from 'react';
import { MapPin, ExternalLink, RefreshCw, Download, Filter } from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell,
    PieChart, Pie, ScatterChart, Scatter, ZAxis
} from 'recharts';

const EVENTS = [
    { id: 'Z-104', area: 'Valencia North Basin', status: 'Critical', water: 450, ndwi: 0.72, elevation: 2, time: '2 mins ago' },
    { id: 'Z-089', area: 'Turia River Floodplain', status: 'Critical', water: 380, ndwi: 0.68, elevation: 3, time: '8 mins ago' },
    { id: 'Z-201', area: 'Eastern Agricultural Zone', status: 'Moderate', water: 120, ndwi: 0.38, elevation: 8, time: '15 mins ago' },
    { id: 'Z-156', area: 'Coastal Wetland Area', status: 'Moderate', water: 89, ndwi: 0.45, elevation: 1, time: '22 mins ago' },
    { id: 'Z-312', area: 'Western Highlands Buffer', status: 'Low', water: 12, ndwi: 0.18, elevation: 42, time: '1 hour ago' },
    { id: 'Z-445', area: 'Northern Hills', status: 'Low', water: 5, ndwi: 0.12, elevation: 65, time: '2 hours ago' },
];

const STATUS_CFG = {
    Critical: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20' },
    Moderate: { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/20' },
    Low: { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/20' },
};

const CHART_COLORS = { Critical: '#ef4444', Moderate: '#f97316', Low: '#22c55e' };

// Derived datasets for charts
const getPieData = () => {
    const totals = { Critical: 0, Moderate: 0, Low: 0 };
    EVENTS.forEach(e => totals[e.status] += e.water);
    return [
        { name: 'Critical', value: totals.Critical, color: CHART_COLORS.Critical },
        { name: 'Moderate', value: totals.Moderate, color: CHART_COLORS.Moderate },
        { name: 'Low', value: totals.Low, color: CHART_COLORS.Low }
    ].filter(d => d.value > 0);
};

const ActiveFloods = () => {
    const [filter, setFilter] = useState('All');
    const [sortCol, setSortCol] = useState('water');
    const [sortDir, setSortDir] = useState('desc');

    const filtered = EVENTS.filter(e => filter === 'All' || e.status === filter);
    const sorted = [...filtered].sort((a, b) =>
        sortDir === 'desc' ? b[sortCol] - a[sortCol] : a[sortCol] - b[sortCol]
    );

    const pieData = getPieData();
    const totalWater = pieData.reduce((acc, curr) => acc + curr.value, 0);

    const toggleSort = (col) => {
        if (sortCol === col) setSortDir(d => d === 'desc' ? 'asc' : 'desc');
        else { setSortCol(col); setSortDir('desc'); }
    };

    return (
        <div className="space-y-6 page-enter pb-10">

            {/* ── Header Filters ── */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {['All', 'Critical', 'Moderate', 'Low'].map(s => {
                    const count = s === 'All' ? EVENTS.length : EVENTS.filter(e => e.status === s).length;
                    const isActive = filter === s;
                    const colorClass = s === 'Critical' ? 'text-red-400' : s === 'Moderate' ? 'text-orange-400' : s === 'Low' ? 'text-green-400' : 'text-blue-400';
                    return (
                        <button key={s} onClick={() => setFilter(s)}
                            className={`glass-panel p-4 rounded-2xl text-left transition-all hover:scale-[1.02] duration-300 ${isActive ? 'ring-1 ring-white/20 shadow-lg' : ''}`}>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{s} Zones</span>
                                {isActive && <Filter size={12} className="text-white" />}
                            </div>
                            <p className={`text-2xl font-bold data-value ${colorClass}`}>{count}</p>
                        </button>
                    );
                })}
            </div>

            {/* ── Charts Row ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Chart 1: Water Area Bar Chart */}
                <div className="glass-panel rounded-2xl p-5 lg:col-span-2 flex flex-col">
                    <div className="mb-4">
                        <h3 className="text-xs font-bold text-white">Detected Water Volume per Zone</h3>
                        <p className="text-[10px] text-gray-500 mt-1">Measuring flooded area in hectares (ha).</p>
                    </div>
                    <div className="flex-1 min-h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={filtered} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                <XAxis dataKey="id" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    cursor={{ fill: '#ffffff05' }}
                                    contentStyle={{ background: 'rgba(26,29,35,0.9)', backdropFilter: 'blur(10px)', border: '1px solid #374151', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                                    formatter={(v, _, props) => [`${v} ha`, props.payload.area]}
                                />
                                <Bar dataKey="water" radius={[6, 6, 0, 0]} maxBarSize={50}>
                                    {filtered.map(e => <Cell key={e.id} fill={CHART_COLORS[e.status]} className="hover:opacity-80 transition-opacity" />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Chart 2: Distribution Pie Chart */}
                <div className="glass-panel rounded-2xl p-5 flex flex-col items-center">
                    <div className="w-full mb-2">
                        <h3 className="text-xs font-bold text-white">Water Distribution</h3>
                        <p className="text-[10px] text-gray-500 mt-1">Total area grouped by severity.</p>
                    </div>
                    <div className="flex-1 w-full relative min-h-[180px] flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={pieData} innerRadius="65%" outerRadius="90%" paddingAngle={5} dataKey="value" stroke="none">
                                    {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: 'rgba(26,29,35,0.9)', border: '1px solid #374151', borderRadius: '12px', fontSize: '11px', color: '#fff' }}
                                    formatter={(v) => [`${v} ha`, 'Total Area']}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Inner Label */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-2xl font-bold text-white data-value">{totalWater}</span>
                            <span className="text-[9px] text-gray-500 uppercase font-bold tracking-widest">Total HA</span>
                        </div>
                    </div>
                    {/* Legend */}
                    <div className="w-full flex justify-between gap-2 mt-4 px-2">
                        {pieData.map(d => (
                            <div key={d.name} className="flex items-center gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }}></div>
                                <span className="text-[10px] text-gray-400">{d.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chart 3: NDWI vs Elevation Scatter */}
                <div className="glass-panel rounded-2xl p-5 lg:col-span-3">
                    <div className="mb-4">
                        <h3 className="text-xs font-bold text-white">Risk Correlation Matrix (Elevation vs. NDWI)</h3>
                        <p className="text-[10px] text-gray-500 mt-1">Lower elevation coupled with high NDWI indicates absolute critical flooding.</p>
                    </div>
                    <div className="h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 10, right: 20, bottom: 0, left: -20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                                <XAxis type="number" dataKey="elevation" name="Elevation" unit="m" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 'dataMax + 10']} />
                                <YAxis type="number" dataKey="ndwi" name="NDWI" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 1]} />
                                <ZAxis type="category" dataKey="area" name="Zone" />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }}
                                    contentStyle={{ background: 'rgba(26,29,35,0.9)', backdropFilter: 'blur(10px)', border: '1px solid #374151', borderRadius: '12px', fontSize: '11px', color: '#fff' }} />
                                <Scatter data={filtered} shape="circle">
                                    {filtered.map(e => <Cell key={e.id} fill={CHART_COLORS[e.status]} />)}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex items-center justify-between mt-4 px-2">
                        <span className="text-[10px] text-red-500 font-medium">← High Risk (Low Elev, High NDWI)</span>
                        <span className="text-[10px] text-green-500 font-medium">Low Risk (High Elev, Low NDWI) →</span>
                    </div>
                </div>
            </div>

            {/* ── Data Table ── */}
            <div className="glass-panel rounded-2xl overflow-hidden mt-2">
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
                    <div>
                        <h2 className="text-sm font-bold text-white">Active Event Logs</h2>
                        <p className="text-[10px] text-gray-500 mt-0.5">Click column headers to sort the telemetry data.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-2 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition flex items-center gap-2 text-xs font-semibold">
                            <Download size={14} /> Export CSV
                        </button>
                        <button className="p-2 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition">
                            <RefreshCw size={14} />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-[10px] text-gray-500 uppercase tracking-widest border-b border-white/5 bg-white/[0.02]">
                                <th className="px-6 py-4 font-bold">Zone ID</th>
                                <th className="px-6 py-4 font-bold">Location</th>
                                <th className="px-6 py-4 font-bold">Status</th>
                                <th className="px-6 py-4 font-bold cursor-pointer hover:text-white transition group" onClick={() => toggleSort('water')}>
                                    Water Area <span className="text-gray-600 group-hover:text-blue-400">{sortCol === 'water' ? (sortDir === 'desc' ? '↓' : '↑') : '↕'}</span>
                                </th>
                                <th className="px-6 py-4 font-bold cursor-pointer hover:text-white transition group" onClick={() => toggleSort('ndwi')}>
                                    NDWI <span className="text-gray-600 group-hover:text-blue-400">{sortCol === 'ndwi' ? (sortDir === 'desc' ? '↓' : '↑') : '↕'}</span>
                                </th>
                                <th className="px-6 py-4 font-bold cursor-pointer hover:text-white transition group" onClick={() => toggleSort('elevation')}>
                                    Elevation <span className="text-gray-600 group-hover:text-blue-400">{sortCol === 'elevation' ? (sortDir === 'desc' ? '↓' : '↑') : '↕'}</span>
                                </th>
                                <th className="px-6 py-4 font-bold">Updated</th>
                                <th className="px-6 py-4 font-bold">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {sorted.map(ev => {
                                const c = STATUS_CFG[ev.status];
                                return (
                                    <tr key={ev.id} className="hover:bg-white/[0.04] transition-colors group">
                                        <td className="px-6 py-5 text-xs font-bold text-blue-400 data-value">#{ev.id}</td>
                                        <td className="px-6 py-5 text-xs text-gray-200">
                                            <div className="flex items-center gap-2">
                                                <MapPin size={12} className="text-gray-500 shrink-0" /> {ev.area}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`text-[10px] font-bold px-3 py-1.5 rounded-xl border ${c.bg} ${c.text} ${c.border}`}>
                                                {ev.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-gray-200 font-medium data-value">{ev.water} <span className="text-[10px] text-gray-600">ha</span></td>
                                        <td className="px-6 py-5">
                                            <NDWIChip value={ev.ndwi} />
                                        </td>
                                        <td className="px-6 py-5 text-xs text-gray-400 data-value">{ev.elevation}m</td>
                                        <td className="px-6 py-5 text-xs text-gray-600">{ev.time}</td>
                                        <td className="px-6 py-5">
                                            <button className="p-2 border border-white/5 rounded-xl text-gray-500 group-hover:text-blue-400 group-hover:bg-blue-400/10 transition">
                                                <ExternalLink size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                {sorted.length === 0 && (
                    <div className="p-10 text-center text-sm text-gray-500">No active floods matching this filter.</div>
                )}
            </div>
        </div>
    );
};

const NDWIChip = ({ value }) => {
    const isHigh = value >= 0.5;
    const isMed = value >= 0.3 && value < 0.5;
    const cls = isHigh ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
        : isMed ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
            : 'bg-white/5 text-gray-400 border-white/10';
    return (
        <span className={`data-value text-[11px] font-bold px-2.5 py-1 rounded-lg border ${cls}`}>
            {value.toFixed(2)}
        </span>
    );
};

export default ActiveFloods;