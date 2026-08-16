import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Trek } from '../../types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet marker icons in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface ExploreMapProps {
  treks: Trek[];
  onTrekSelect: (trek: Trek) => void;
}

const ExploreMap: React.FC<ExploreMapProps> = ({ treks, onTrekSelect }) => {
  // Center roughly on central Nepal
  const centerLat = 28.3949;
  const centerLng = 83.9836;

  return (
    <div className="w-full h-[600px] relative rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl">
      <MapContainer 
        center={[centerLat, centerLng]} 
        zoom={7} 
        style={{ height: '100%', width: '100%', zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.google.com/maps">Google Maps</a>'
          url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
        />
        {treks.map(trek => (
          <Marker key={trek.id} position={[trek.coordinates.lat, trek.coordinates.lng]}>
            <Popup>
              <div className="p-1">
                <h3 className="font-bold text-sm mb-1">{trek.name}</h3>
                <p className="text-xs text-gray-600 mb-2">{trek.region} • {trek.days} Days</p>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onTrekSelect(trek);
                  }}
                  className="w-full bg-nepalRed text-white py-1 px-2 rounded font-bold text-xs hover:bg-red-700 transition-colors"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest z-10 shadow-lg text-gray-800 border-2 border-white pointer-events-none">
        Google Maps Live
      </div>
    </div>
  );
};

export default ExploreMap;
