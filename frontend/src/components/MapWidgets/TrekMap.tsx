import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface TrekMapProps {
  lat: number;
  lng: number;
  name: string;
}

// Helper to center map if props change
const RecenterAutomatically = ({ lat, lng }: { lat: number; lng: number }) => {
  const map = useMap();
  useEffect(() => {
     map.setView([lat, lng]);
  }, [lat, lng]);
  return null;
}

const TrekMap: React.FC<TrekMapProps> = ({ lat, lng, name }) => {
  return (
    <div className="w-full h-full relative group">
      <MapContainer 
        center={[lat, lng]} 
        zoom={13} 
        style={{ height: '100%', width: '100%', zIndex: 0 }}
      >
        {/* Google Maps Tiles */}
        <TileLayer
          attribution='&copy; <a href="https://www.google.com/maps">Google Maps</a>'
          url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
        />
        <Marker position={[lat, lng]}>
          <Popup>
            <span className="font-bold">{name}</span><br />
            Trailhead/Base
          </Popup>
        </Marker>
        <RecenterAutomatically lat={lat} lng={lng} />
      </MapContainer>
      
      {/* Decorative Overlay Frame to blend seamlessly into UI */}
      <div className="absolute inset-0 border-8 border-white pointer-events-none z-10" />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest z-10 shadow-lg text-gray-800 border-2 border-white pointer-events-none">
        Google Maps Live
      </div>
    </div>
  );
};

export default TrekMap;
