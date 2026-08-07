import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { divIcon } from 'leaflet';
import useStore from '../store';
import { useNavigate } from 'react-router-dom';
import { Camera, Navigation, User, MapPin } from 'lucide-react';

// Controller handles explicit pan actions without fighting user interaction
function MapController({ targetCenter, shouldPan }) {
  const map = useMap();
  useEffect(() => {
    if (shouldPan && targetCenter) {
      map.setView(targetCenter, map.getZoom(), { animate: true, duration: 1 });
    }
  }, [shouldPan, targetCenter, map]);
  return null;
}

export default function MapView() {
  const [position, setPosition] = useState([40.7128, -74.0060]);
  const [targetCenter, setTargetCenter] = useState(null);
  const [shouldPan, setShouldPan] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [hasLocatedOnce, setHasLocatedOnce] = useState(false);

  const auras = useStore(state => state.auras);
  const quests = useStore(state => state.quests);
  const navigate = useNavigate();

  const handleLocateMe = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newPos = [pos.coords.latitude, pos.coords.longitude];
          setPosition(newPos);
          setTargetCenter(newPos);
          setShouldPan(true);
          setIsLocating(false);
          setHasLocatedOnce(true);
          // Reset pan trigger after animation
          setTimeout(() => setShouldPan(false), 1000);
        },
        (err) => {
          console.log("Location access denied or failed", err);
          setIsLocating(false);
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    }
  };

  // Only locate once on initial mount
  useEffect(() => {
    if (!hasLocatedOnce) {
      handleLocateMe();
    }
  }, [hasLocatedOnce]);

  const createCustomIcon = (aura) => {
    return divIcon({
      className: 'bg-transparent border-none',
      html: `
        <div class="relative w-12 h-12 rounded-full border-2 border-white shadow-lg overflow-hidden flex items-center justify-center bg-zinc-900 cursor-pointer hover:scale-105 hover:z-50 transition-all duration-200 group">
          <img src="${aura.userAvatar}" alt="avatar" class="w-full h-full object-cover" />
          <div class="absolute bottom-0 right-0 w-3 h-3 rounded-full border border-white" style="background-color: ${aura.vibeColor};"></div>
        </div>
      `,
      iconSize: [48, 48],
      iconAnchor: [24, 24]
    });
  };

  const createQuestIcon = () => {
    return divIcon({
      className: 'bg-transparent border-none',
      html: `
        <div class="bg-indigo-600 text-white font-semibold px-3 py-1.5 rounded-full border-2 border-white shadow-lg text-xs flex items-center justify-center shadow-[0_4px_14px_0_rgba(79,70,229,0.39)]">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-1"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
          Quest
        </div>
      `,
      iconSize: [80, 30],
      iconAnchor: [40, 15]
    });
  };

  return (
    <div className="relative w-full h-screen z-0 bg-zinc-950">
      <MapContainer
        center={position}
        zoom={13}
        style={{ width: '100%', height: '100%' }}
        className="z-0"
        zoomControl={false}
      >
        <MapController targetCenter={targetCenter} shouldPan={shouldPan} />

        {/* Professional, clean dark map tiles */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          className="map-tiles-grayscale"
        />

        {/* User Location Marker */}
        {hasLocatedOnce && (
          <Marker
            position={position}
            icon={divIcon({
              className: 'bg-transparent border-none',
              html: `<div class="w-4 h-4 bg-indigo-600 rounded-full border-2 border-white shadow-[0_0_0_4px_rgba(79,70,229,0.2)]"></div>`,
              iconSize: [16, 16],
              iconAnchor: [8, 8]
            })}
          />
        )}

        {auras.map(aura => (
          <Marker
            key={aura.id}
            position={[aura.latitude, aura.longitude]}
            icon={createCustomIcon(aura)}
          >
            <Popup className="premium-popup">
              <div className="p-1">
                <div className="flex items-center gap-2 mb-2 border-b border-zinc-100 pb-2">
                  <User size={14} className="text-zinc-500" />
                  <span className="font-semibold text-zinc-900">{aura.userName}</span>
                </div>
                <p className="text-sm text-zinc-600 mb-3 line-clamp-2">"{aura.description}"</p>
                <button
                  onClick={() => navigate(`/aura/${aura.id}`)}
                  className="w-full bg-zinc-900 text-white text-xs font-medium py-2 rounded-md hover:bg-zinc-800 transition-colors"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

        {quests.map(quest => (
          <div key={quest.id}>
            <Circle
              center={[quest.targetLatitude, quest.targetLongitude]}
              pathOptions={{ fillColor: '#4f46e5', color: '#4f46e5', fillOpacity: 0.1, weight: 1 }}
              radius={quest.radius}
            />
            <Marker
              position={[quest.targetLatitude, quest.targetLongitude]}
              icon={createQuestIcon()}
            />
          </div>
        ))}
      </MapContainer>

      {/* Top Bar Overlay */}
      <div className="absolute top-0 left-0 w-full p-6 z-[1000] pointer-events-none flex justify-between items-start">
        <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg shadow-sm border border-zinc-200 pointer-events-auto">
          <h1 className="font-bold text-zinc-900 tracking-tight">VibeCheck</h1>
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute right-6 top-24 z-[1000] flex flex-col gap-2 pointer-events-auto">
        <button
          onClick={handleLocateMe}
          className="w-10 h-10 bg-white border border-zinc-200 rounded-lg flex items-center justify-center text-zinc-700 shadow-sm hover:bg-zinc-50 transition-colors focus:ring-2 focus:ring-indigo-500 outline-none"
          aria-label="Locate me"
        >
          <Navigation size={18} className={isLocating ? 'animate-spin text-indigo-600' : ''} />
        </button>
      </div>

      {/* Main Action Area */}
      <div className="absolute bottom-24 left-0 w-full z-[1000] flex justify-center pointer-events-auto px-6">
        <button
          onClick={() => navigate('/upload')}
          className="bg-indigo-600 text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:bg-indigo-700 hover:-translate-y-0.5 transition-all flex justify-center items-center gap-2 active:scale-95"
        >
          <Camera size={18} />
          <span>Post Update</span>
        </button>
      </div>
    </div>
  );
}
