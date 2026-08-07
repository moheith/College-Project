import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import 'leaflet/dist/leaflet.css';
import { divIcon } from 'leaflet';
import useStore from '../store';
import { useNavigate } from 'react-router-dom';
import { Camera, Navigation, User } from 'lucide-react';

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

  const { posts, activeZones, initStore } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    initStore();
  }, [initStore]);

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

  useEffect(() => {
    if (!hasLocatedOnce) {
      handleLocateMe();
    }
  }, [hasLocatedOnce]);

  const createCustomIcon = (aura) => {
    return divIcon({
      className: 'bg-transparent border-none',
      html: `
        <div class="relative w-10 h-10 rounded-full border-2 border-border shadow-sm overflow-hidden flex items-center justify-center bg-card cursor-pointer hover:scale-105 hover:z-50 transition-all duration-200">
          <img src="${aura.userAvatar}" alt="avatar" class="w-full h-full object-cover opacity-90" />
          <div class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border border-card" style="background-color: ${aura.vibeColor};"></div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20]
    });
  };

  // Custom cluster icon matching enterprise dark theme
  const createClusterCustomIcon = function (cluster) {
    return divIcon({
      html: `<span class="flex items-center justify-center w-full h-full text-white font-bold text-sm bg-accent border-2 border-background rounded-full shadow-sm">${cluster.getChildCount()}</span>`,
      className: 'bg-transparent',
      iconSize: [36, 36],
      iconAnchor: [18, 18]
    });
  }

  return (
    <div className="relative w-full h-screen z-0 bg-background">
      <MapContainer
        center={position}
        zoom={13}
        style={{ width: '100%', height: '100%' }}
        className="z-0"
        zoomControl={false}
      >
        <MapController targetCenter={targetCenter} shouldPan={shouldPan} />

        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          className="map-tiles-dark"
        />

        {hasLocatedOnce && (
          <Marker
            position={position}
            icon={divIcon({
              className: 'bg-transparent border-none',
              html: `<div class="w-4 h-4 bg-accent rounded-full border-2 border-background shadow-[0_0_0_6px_rgba(79,70,229,0.15)]"></div>`,
              iconSize: [16, 16],
              iconAnchor: [8, 8]
            })}
          />
        )}

        {/* Active Radar Zones (replaces arbitrary quests) */}
        {activeZones.map(zone => (
          <Circle
            key={zone.id}
            center={[zone.lat, zone.lng]}
            pathOptions={{
              fillColor: zone.type === 'anomaly' ? '#4f46e5' : '#10b981',
              color: zone.type === 'anomaly' ? '#4f46e5' : '#10b981',
              fillOpacity: 0.05,
              weight: 1
            }}
            radius={zone.radius}
          />
        ))}

        {/* Cluster Group for dense marker areas */}
        <MarkerClusterGroup
          chunkedLoading
          iconCreateFunction={createClusterCustomIcon}
          maxClusterRadius={40}
        >
          {posts.map(post => (
            <Marker
              key={post.id}
              position={[post.latitude, post.longitude]}
              icon={createCustomIcon(post)}
            >
              <Popup className="premium-popup">
                <div className="p-1">
                  <div className="flex items-center gap-2 mb-2 border-b border-border pb-2">
                    <User size={14} className="text-muted-foreground" />
                    <span className="font-semibold text-primary">{post.userName}</span>
                  </div>
                  <p className="text-sm text-primary mb-3 line-clamp-2">"{post.description}"</p>
                  <button
                    onClick={() => navigate(`/aura/${post.id}`)}
                    className="w-full bg-secondary text-primary border border-border text-xs font-medium py-2 rounded-md hover:bg-muted transition-colors"
                  >
                    Analyze Intel
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>

      {/* Top Bar Overlay */}
      <div className="absolute top-0 left-0 w-full p-6 pt-safe z-[1000] pointer-events-none flex justify-between items-start">
        <div className="glass-panel px-4 py-2 rounded-lg pointer-events-auto">
          <h1 className="font-bold text-primary tracking-tight text-sm">VibeCheck <span className="text-muted-foreground font-mono font-normal">v2.0.0</span></h1>
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute right-6 top-24 z-[1000] flex flex-col gap-2 pointer-events-auto">
        <button
          onClick={handleLocateMe}
          className="w-10 h-10 glass-panel rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors focus:ring-2 focus:ring-accent outline-none"
          aria-label="Locate me"
        >
          <Navigation size={18} className={isLocating ? 'animate-spin text-accent' : ''} />
        </button>
      </div>

      {/* Main Action Area */}
      <div className="absolute bottom-28 left-0 w-full z-[1000] flex justify-center pointer-events-auto px-6">
        <button
          onClick={() => navigate('/upload')}
          className="bg-primary text-background font-semibold text-sm px-6 py-3 rounded-full shadow-lg hover:bg-zinc-200 transition-all flex justify-center items-center gap-2 active:scale-95 border border-border"
        >
          <Camera size={16} />
          <span>Upload Intel</span>
        </button>
      </div>
    </div>
  );
}
