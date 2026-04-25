import React, { useState, useCallback } from 'react';
import {
  MapContainer, TileLayer, GeoJSON, useMapEvents,
  CircleMarker, Popup, ZoomControl
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Target, X } from 'lucide-react';

// Fix Leaflet default icon with CDN URLs (avoids webpack bundler issues)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// ── Simulated flood risk zones (GeoJSON) – Valencia, Spain region ──
const floodRiskData = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { risk: 'high', name: 'Valencia North Basin', water: '450 ha', ndwi: 0.72, elevation: 2, zone: 'Z-104' },
      geometry: { type: 'Polygon', coordinates: [[[-0.41, 39.52], [-0.35, 39.52], [-0.35, 39.49], [-0.41, 39.49], [-0.41, 39.52]]] },
    },
    {
      type: 'Feature',
      properties: { risk: 'high', name: 'Turia River Floodplain', water: '380 ha', ndwi: 0.68, elevation: 3, zone: 'Z-089' },
      geometry: { type: 'Polygon', coordinates: [[[-0.43, 39.47], [-0.37, 39.47], [-0.37, 39.45], [-0.43, 39.45], [-0.43, 39.47]]] },
    },
    {
      type: 'Feature',
      properties: { risk: 'medium', name: 'Eastern Agricultural Zone', water: '120 ha', ndwi: 0.38, elevation: 8, zone: 'Z-201' },
      geometry: { type: 'Polygon', coordinates: [[[-0.34, 39.49], [-0.30, 39.49], [-0.30, 39.46], [-0.34, 39.46], [-0.34, 39.49]]] },
    },
    {
      type: 'Feature',
      properties: { risk: 'medium', name: 'Coastal Wetland Area', water: '89 ha', ndwi: 0.45, elevation: 1, zone: 'Z-156' },
      geometry: { type: 'Polygon', coordinates: [[[-0.38, 39.44], [-0.33, 39.44], [-0.33, 39.42], [-0.38, 39.42], [-0.38, 39.44]]] },
    },
    {
      type: 'Feature',
      properties: { risk: 'low', name: 'Western Highlands Buffer', water: '12 ha', ndwi: 0.18, elevation: 42, zone: 'Z-312' },
      geometry: { type: 'Polygon', coordinates: [[[-0.47, 39.51], [-0.43, 39.51], [-0.43, 39.48], [-0.47, 39.48], [-0.47, 39.51]]] },
    },
    {
      type: 'Feature',
      properties: { risk: 'low', name: 'Northern Hills Zone', water: '5 ha', ndwi: 0.12, elevation: 65, zone: 'Z-445' },
      geometry: { type: 'Polygon', coordinates: [[[-0.40, 39.55], [-0.35, 39.55], [-0.35, 39.53], [-0.40, 39.53], [-0.40, 39.55]]] },
    },
  ],
};

// ── Simulated NDWI water body detection points ──
const ndwiPoints = [
  { lat: 39.505, lng: -0.376, v: 0.85, type: 'river' },
  { lat: 39.495, lng: -0.368, v: 0.91, type: 'river' },
  { lat: 39.485, lng: -0.360, v: 0.78, type: 'river' },
  { lat: 39.475, lng: -0.352, v: 0.82, type: 'river' },
  { lat: 39.465, lng: -0.344, v: 0.75, type: 'river' },
  { lat: 39.515, lng: -0.390, v: 0.65, type: 'flood' },
  { lat: 39.510, lng: -0.400, v: 0.73, type: 'flood' },
  { lat: 39.508, lng: -0.382, v: 0.69, type: 'flood' },
  { lat: 39.503, lng: -0.395, v: 0.58, type: 'flood' },
  { lat: 39.500, lng: -0.375, v: 0.77, type: 'flood' },
  { lat: 39.460, lng: -0.350, v: 0.55, type: 'wetland' },
  { lat: 39.455, lng: -0.360, v: 0.62, type: 'wetland' },
  { lat: 39.450, lng: -0.345, v: 0.48, type: 'wetland' },
];

const TILES = {
  dark:      { url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', attr: '© CartoDB' },
  satellite: { url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attr: '© Esri' },
  terrain:   { url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', attr: '© Esri / USGS' },
};

const ndwiColor = (type) => ({
  river:   '#22d3ee',
  flood:   '#3b82f6',
  wetland: '#6366f1',
}[type] || '#3b82f6');

const riskStyle = (feature) => ({
  high:   { color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.22, weight: 2, dashArray: '4 2' },
  medium: { color: '#f97316', fillColor: '#f97316', fillOpacity: 0.18, weight: 2, dashArray: '4 2' },
  low:    { color: '#22c55e', fillColor: '#22c55e', fillOpacity: 0.14, weight: 2, dashArray: '4 2' },
}[feature.properties.risk]);

// Click handler hook
const ClickHandler = ({ onMapClick, active }) => {
  useMapEvents({ click: (e) => { if (active) onMapClick(e.latlng); } });
  return null;
};

const FloodMap = () => {
  const [activeTile, setActiveTile] = useState('dark');
  const [showZones, setShowZones]   = useState(true);
  const [showNDWI, setShowNDWI]     = useState(true);
  const [showOSM, setShowOSM]       = useState(false);
  const [queryMode, setQueryMode]   = useState(false);
  const [queryResult, setQueryResult] = useState(null);
  const [selectedZone, setSelectedZone] = useState(null);

  const handleMapClick = useCallback((latlng) => {
    const ndwi = (Math.random() * 0.6 + 0.1).toFixed(3);
    const elevation = Math.floor(Math.random() * 60 + 1);
    const risks = ['High', 'High', 'Medium', 'Medium', 'Low'];
    const riskLevel = risks[Math.floor(Math.random() * risks.length)];
    setQueryResult({ latlng, ndwi, elevation, risk: riskLevel });
    setSelectedZone(null);
  }, []);

  const onEachFeature = (feature, layer) => {
    layer.on({ click: () => { setSelectedZone(feature.properties); setQueryResult(null); } });
  };

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden">

      {/* ── Top-left Controls ── */}
      <div className="absolute top-3 left-3 z-[1000] space-y-2">
        {/* Tile switcher */}
        <div className="bg-[#0f1115]/95 backdrop-blur border border-gray-800 rounded-xl p-1.5 flex gap-1">
          {Object.keys(TILES).map(k => (
            <button key={k} onClick={() => setActiveTile(k)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                activeTile === k ? 'bg-blue-500 text-white' : 'text-gray-500 hover:text-gray-300'}`}>
              {k}
            </button>
          ))}
        </div>
        {/* Layer toggles */}
        <div className="bg-[#0f1115]/95 backdrop-blur border border-gray-800 rounded-xl p-2.5 space-y-1.5">
          <LayerToggle emoji="🔴" label="Risk Zones" active={showZones} onClick={() => setShowZones(v => !v)} />
          <LayerToggle emoji="💧" label="NDWI Water" active={showNDWI} onClick={() => setShowNDWI(v => !v)} />
          <LayerToggle emoji="🗺️" label="OSM Rivers" active={showOSM}  onClick={() => setShowOSM(v => !v)} />
        </div>
        {/* Query tool */}
        <button
          onClick={() => { setQueryMode(v => !v); setQueryResult(null); }}
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-bold transition-all border ${
            queryMode ? 'bg-purple-500/25 border-purple-500/60 text-purple-300' : 'bg-[#0f1115]/95 border-gray-800 text-gray-500 hover:text-gray-300'}`}>
          <Target size={12} /> {queryMode ? '● QUERY MODE ON' : 'Risk Query Tool'}
        </button>
      </div>

      {/* ── Legend (bottom-left) ── */}
      <div className="absolute bottom-6 left-3 z-[1000] bg-[#0f1115]/95 backdrop-blur border border-gray-800 rounded-xl p-3 text-[10px] space-y-1.5">
        <p className="text-gray-600 font-bold uppercase tracking-widest mb-2">Legend</p>
        <LegendItem color="bg-red-500/60 border border-red-500" label="High Flood Risk" />
        <LegendItem color="bg-orange-500/60 border border-orange-500" label="Medium Flood Risk" />
        <LegendItem color="bg-green-500/60 border border-green-500" label="Low Flood Risk" />
        <LegendItem color="bg-cyan-400 rounded-full" label="NDWI River Channel" circle />
        <LegendItem color="bg-blue-500 rounded-full" label="NDWI Flood Water" circle />
        <LegendItem color="bg-indigo-500 rounded-full" label="NDWI Wetland" circle />
      </div>

      {/* ── Data source attribution ── */}
      <div className="absolute bottom-6 right-3 z-[1000] text-[9px] text-gray-700 text-right leading-4">
        <p>DEM: USGS SRTM · Rivers: OpenStreetMap</p>
        <p>Satellite: Copernicus Sentinel-2</p>
      </div>

      {/* ── Query result panel ── */}
      {queryResult && (
        <div className="absolute top-3 right-3 z-[1000] bg-[#0f1115]/95 backdrop-blur border border-purple-500/40 rounded-xl p-4 text-xs w-52">
          <div className="flex justify-between items-center mb-3">
            <p className="font-bold text-purple-400 text-[11px]">📍 Query Result</p>
            <button onClick={() => setQueryResult(null)} className="text-gray-600 hover:text-white"><X size={12} /></button>
          </div>
          <div className="space-y-1.5 text-[10px]">
            <QueryRow label="Latitude"  val={`${queryResult.latlng.lat.toFixed(5)}°N`} color="text-gray-300" />
            <QueryRow label="Longitude" val={`${queryResult.latlng.lng.toFixed(5)}°E`} color="text-gray-300" />
            <QueryRow label="NDWI"      val={queryResult.ndwi} color="text-cyan-400" />
            <QueryRow label="Elevation" val={`${queryResult.elevation}m ASL`} color="text-emerald-400" />
            <QueryRow label="Risk"      val={queryResult.risk}
              color={queryResult.risk === 'High' ? 'text-red-400' : queryResult.risk === 'Medium' ? 'text-orange-400' : 'text-green-400'} />
          </div>
        </div>
      )}

      {/* ── Selected zone panel ── */}
      {selectedZone && (
        <div className="absolute top-3 right-3 z-[1000] bg-[#0f1115]/95 backdrop-blur border border-gray-700 rounded-xl p-4 w-52">
          <div className="flex justify-between items-center mb-3">
            <p className="font-bold text-white text-[11px]">{selectedZone.name}</p>
            <button onClick={() => setSelectedZone(null)} className="text-gray-600 hover:text-white"><X size={12} /></button>
          </div>
          <div className="space-y-1.5 text-[10px]">
            <QueryRow label="Zone ID"   val={selectedZone.zone} color="text-blue-400" />
            <QueryRow label="Risk"      val={selectedZone.risk.toUpperCase()}
              color={selectedZone.risk === 'high' ? 'text-red-400' : selectedZone.risk === 'medium' ? 'text-orange-400' : 'text-green-400'} />
            <QueryRow label="Water Area" val={selectedZone.water} color="text-white" />
            <QueryRow label="NDWI"       val={selectedZone.ndwi} color="text-cyan-400" />
            <QueryRow label="Elevation"  val={`${selectedZone.elevation}m ASL`} color="text-emerald-400" />
          </div>
        </div>
      )}

      {/* ── THE MAP ── */}
      <MapContainer
        center={[39.49, -0.376]}
        zoom={12}
        style={{ height: '100%', width: '100%', background: '#0f1115' }}
        zoomControl={false}
      >
        <ZoomControl position="bottomright" />
        <TileLayer key={activeTile} url={TILES[activeTile].url} attribution={TILES[activeTile].attr} />

        {showOSM && (
          <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" opacity={0.12} attribution="© OpenStreetMap" />
        )}

        {showZones && (
          <GeoJSON key="risk" data={floodRiskData} style={riskStyle} onEachFeature={onEachFeature} />
        )}

        {showNDWI && ndwiPoints.map((pt, i) => (
          <CircleMarker key={i} center={[pt.lat, pt.lng]}
            radius={pt.type === 'flood' ? 9 : pt.type === 'river' ? 7 : 5}
            pathOptions={{ color: ndwiColor(pt.type), fillColor: ndwiColor(pt.type), fillOpacity: 0.65, weight: 1.5 }}>
            <Popup>
              <div style={{ background: '#14161b', color: '#e5e7eb', padding: '10px 12px', borderRadius: '10px', fontSize: '11px', minWidth: '160px' }}>
                <p style={{ fontWeight: 'bold', color: '#60a5fa', marginBottom: '6px' }}>NDWI Detection</p>
                <p>Type: <strong style={{ color: '#fff' }}>{pt.type.charAt(0).toUpperCase() + pt.type.slice(1)}</strong></p>
                <p>NDWI Value: <strong style={{ color: '#22d3ee' }}>{pt.v}</strong></p>
                <p style={{ color: '#6b7280', fontSize: '10px', marginTop: '4px' }}>{pt.lat.toFixed(4)}°N, {pt.lng.toFixed(4)}°E</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}

        <ClickHandler onMapClick={handleMapClick} active={queryMode} />
      </MapContainer>
    </div>
  );
};

const LayerToggle = ({ emoji, label, active, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[10px] transition-all ${active ? 'text-white' : 'text-gray-600'}`}>
    <span>{emoji}</span>
    <span className="flex-1 text-left font-medium">{label}</span>
    <div className={`w-7 h-3.5 rounded-full transition-all relative ${active ? 'bg-blue-500' : 'bg-gray-700'}`}>
      <div className={`w-2.5 h-2.5 bg-white rounded-full absolute top-[2px] transition-all ${active ? 'left-[15px]' : 'left-[2px]'}`} />
    </div>
  </button>
);

const LegendItem = ({ color, label, circle }) => (
  <div className="flex items-center gap-2">
    <div className={`w-3 h-3 ${circle ? 'rounded-full' : 'rounded-sm'} ${color} shrink-0`} />
    <span className="text-gray-500">{label}</span>
  </div>
);

const QueryRow = ({ label, val, color }) => (
  <div className="flex justify-between items-center">
    <span className="text-gray-600">{label}</span>
    <span className={`font-bold ${color}`}>{val}</span>
  </div>
);

export default FloodMap;
