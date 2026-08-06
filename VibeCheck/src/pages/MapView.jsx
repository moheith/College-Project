import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { divIcon } from 'leaflet';
import useStore from '../store';
import { useNavigate } from 'react-router-dom';
import { Camera, Navigation } from 'lucide-react';

// Helper component to recenter map when location changes
function MapController({ center }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function MapView() {
  const [position, setPosition] = useState([40.7128, -74.0060]); // Default NY
  const [isLocating, setIsLocating] = useState(false);
  const auras = useStore(state => state.auras);
  const quests = useStore(state => state.quests);
  const navigate = useNavigate();

  const handleLocateMe = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition([pos.coords.latitude, pos.coords.longitude]);
          setIsLocating(false);
        },
        (err) => {
          console.log("Location access denied or failed", err);
          setIsLocating(false);
        }
      );
    }
  };

  useEffect(() => {
    handleLocateMe();
  }, []);

  const createCustomIcon = (aura) => {
    return divIcon({
      className: 'custom-icon',
      html: `
        <div class="relative w-14 h-14 rounded-full border-[3px] shadow-2xl overflow-hidden flex items-center justify-center bg-[#1a1a1a] cursor-pointer hover:scale-110 hover:z-50 transition-all duration-300 group" style="border-color: ${aura.vibeColor}; box-shadow: 0 0 20px ${aura.vibeColor}60;">
          <img src="${aura.userAvatar}" alt="avatar" class="w-full h-full object-cover opacity-90 group-hover:opacity-100" />
          <div class="absolute inset-0 rounded-full border border-white/20"></div>
          <div class="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-[#1a1a1a] shadow-sm" style="background-color: ${aura.vibeColor};"></div>
        </div>
      `,
      iconSize: [56, 56],
      iconAnchor: [28, 28]
    });
  };

  const createQuestIcon = () => {
    return divIcon({
      className: 'quest-icon',
      html: `
        <div class="bg-gradient-to-r from-brand-gold to-yellow-600 text-black font-black px-3 py-1.5 rounded-full border-2 border-[#1a1a1a] shadow-[0_5px_15px_rgba(255,215,0,0.5)] text-xs flex items-center justify-center animate-bounce">
          🎯 QUEST
        </div>
      `,
      iconSize: [80, 30],
      iconAnchor: [40, 15]
    });
  };

  return (
    <div className="relative w-full h-screen z-0 bg-[#0a0a0a]">
      {/* Header Overlay */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/80 to-transparent z-[1000] pointer-events-none" />
      <div className="absolute top-6 left-6 z-[1000] pointer-events-auto">
        <h1 className="text-2xl font-black tracking-tighter text-white drop-shadow-md">
          VIBE<span className="text-brand-teal">CHECK</span>
        </h1>
      </div>

      <MapContainer
        center={position}
        zoom={13}
        style={{ width: '100%', height: '100%' }}
        className="z-0"
        zoomControl={false}
      >
        <MapController center={position} />

        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        />

        {/* User Location Marker (Pulse Effect) */}
        <Marker
          position={position}
          icon={divIcon({
            className: 'user-location-marker',
            html: `<div class="relative flex items-center justify-center w-6 h-6"><div class="absolute w-full h-full bg-brand-teal rounded-full animate-ping opacity-75"></div><div class="relative w-3 h-3 bg-white rounded-full border-2 border-brand-teal shadow-[0_0_10px_#03DAC6]"></div></div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12]
          })}
        />

        {auras.map(aura => (
          <Marker
            key={aura.id}
            position={[aura.latitude, aura.longitude]}
            icon={createCustomIcon(aura)}
            eventHandlers={{
              click: () => navigate(`/aura/${aura.id}`)
            }}
          >
            <Popup className="custom-popup min-w-[150px]">
              <div className="text-center font-bold text-white mb-1">{aura.userName}</div>
              <div className="text-xs text-gray-400 italic bg-[#222] p-2 rounded-lg">"{aura.description.substring(0, 40)}..."</div>
              <div className="text-brand-teal text-xs font-bold mt-2 hover:underline cursor-pointer">View Full Aura →</div>
            </Popup>
          </Marker>
        ))}

        {quests.map(quest => (
          <div key={quest.id}>
            <Circle
              center={[quest.targetLatitude, quest.targetLongitude]}
              pathOptions={{ fillColor: '#FFD700', color: '#FFD700', fillOpacity: 0.15, weight: 1 }}
              radius={quest.radius}
            />
            <Marker
              position={[quest.targetLatitude, quest.targetLongitude]}
              icon={createQuestIcon()}
            />
          </div>
        ))}
      </MapContainer>

      {/* Map Controls Overlay */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 z-[1000] flex flex-col gap-3 pointer-events-auto">
        <button
          onClick={handleLocateMe}
          className={`w-12 h-12 bg-[#1a1a1a] border border-[#333] rounded-full flex items-center justify-center text-white shadow-xl hover:bg-[#333] transition-colors ${isLocating ? 'animate-pulse text-brand-teal' : ''}`}
        >
          <Navigation size={20} className={isLocating ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* Main Upload Button */}
      <div className="absolute bottom-24 left-0 w-full z-[1000] flex justify-center pointer-events-auto px-6">
        <button
          onClick={() => navigate('/upload')}
          className="w-full max-w-sm bg-brand-purple text-white font-black text-lg py-4 rounded-2xl shadow-[0_10px_30px_rgba(98,0,238,0.5)] hover:bg-purple-600 hover:-translate-y-1 transition-all flex justify-center items-center gap-3 border border-purple-400/30 relative overflow-hidden group"
        >
          <Camera size={24} className="group-hover:scale-110 transition-transform" />
          <span>CAPTURE VIBE</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shine"></div>
        </button>
      </div>
    </div>
  );
}
