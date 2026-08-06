import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { divIcon } from 'leaflet';
import useStore from '../store';
import { useNavigate } from 'react-router-dom';

export default function MapView() {
  const [position, setPosition] = useState([40.7128, -74.0060]); // Default to NY
  const auras = useStore(state => state.auras);
  const quests = useStore(state => state.quests);
  const navigate = useNavigate();

  useEffect(() => {
    // Attempt to get user's actual location
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setPosition([pos.coords.latitude, pos.coords.longitude]),
        (err) => console.log("Location access denied or failed", err)
      );
    }
  }, []);

  // Helper to create custom HTML markers for Leaflet based on Aura color/avatar
  const createCustomIcon = (aura) => {
    return divIcon({
      className: 'custom-icon',
      html: `
        <div class="relative w-12 h-12 rounded-full border-4 shadow-lg overflow-hidden flex items-center justify-center bg-white cursor-pointer hover:scale-110 transition-transform" style="border-color: ${aura.vibeColor}; box-shadow: 0 0 15px ${aura.vibeColor}80;">
          <img src="${aura.userAvatar}" alt="avatar" class="w-full h-full object-cover" />
          <div class="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white" style="background-color: ${aura.vibeColor};"></div>
        </div>
      `,
      iconSize: [48, 48],
      iconAnchor: [24, 24]
    });
  };

  const createQuestIcon = () => {
    return divIcon({
      className: 'quest-icon',
      html: `
        <div class="bg-brand-gold text-black font-bold px-2 py-1 rounded-full border-2 border-white shadow-xl text-xs flex items-center justify-center">
          🎯 Quest!
        </div>
      `,
      iconSize: [70, 30],
      iconAnchor: [35, 15]
    });
  };

  return (
    <div className="relative w-full h-[calc(100vh-64px)] z-0">
      <MapContainer
        center={position}
        zoom={13}
        style={{ width: '100%', height: '100%' }}
        className="bg-brand-dark"
      >
        {/* Dark theme map tiles (using CartoDB Dark Matter) */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {/* Render Auras */}
        {auras.map(aura => (
          <Marker
            key={aura.id}
            position={[aura.latitude, aura.longitude]}
            icon={createCustomIcon(aura)}
            eventHandlers={{
              click: () => navigate(`/aura/${aura.id}`)
            }}
          >
            <Popup className="custom-popup">
              <div className="text-center font-bold">{aura.userName}'s Vibe</div>
              <div className="text-xs text-gray-500">Click to view details</div>
            </Popup>
          </Marker>
        ))}

        {/* Render Quests */}
        {quests.map(quest => (
          <div key={quest.id}>
            <Circle
              center={[quest.targetLatitude, quest.targetLongitude]}
              pathOptions={{ fillColor: '#FFD700', color: '#FFD700', fillOpacity: 0.2 }}
              radius={quest.radius}
            />
            <Marker
              position={[quest.targetLatitude, quest.targetLongitude]}
              icon={createQuestIcon()}
            />
          </div>
        ))}
      </MapContainer>

      {/* Floating Action Button for Upload */}
      <button
        onClick={() => navigate('/upload')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[1000] bg-brand-purple hover:bg-purple-600 text-white font-bold py-3 px-6 rounded-full shadow-[0_0_20px_rgba(98,0,238,0.6)] transition-all flex items-center gap-2"
      >
        <span>📸</span> Share Vibe
      </button>
    </div>
  );
}
