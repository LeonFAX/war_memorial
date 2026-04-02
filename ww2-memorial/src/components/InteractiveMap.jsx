import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { timelineEvents, monuments } from '../data/content';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export default function InteractiveMap({ selectedYear, showMonuments = false }) {
  const [activeMarkers, setActiveMarkers] = useState([]);

  useEffect(() => {
    if (selectedYear) {
      const events = timelineEvents.filter(e => e.year <= selectedYear);
      setActiveMarkers(events);
    } else if (showMonuments) {
      setActiveMarkers(monuments.map(m => ({
        location: m.location.coordinates,
        title: m.name,
        description: m.description,
        type: 'monument'
      })));
    } else {
      setActiveMarkers(timelineEvents);
    }
  }, [selectedYear, showMonuments]);

  const defaultCenter = [53.9045, 27.5615];
  const defaultZoom = 7;

  const customIcon = new L.Icon({
    iconUrl: 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  const monumentIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
  });

  return (
    <div className="map-container">
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
      >
        <ChangeView center={defaultCenter} zoom={defaultZoom} />
        
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {activeMarkers.map((marker, index) => {
          const isEvent = marker.year !== undefined;
          const position = isEvent ? [marker.location.lat, marker.location.lng] : [marker.location.lat, marker.location.lng];
          const title = isEvent 
            ? `${marker.year}: ${marker.title.ru || marker.title.en}`
            : `${marker.name.ru || marker.name.en}`;
          const description = isEvent
            ? marker.description.ru || marker.description.en
            : marker.description.ru || marker.description.en;

          return (
            <Marker
              key={index}
              position={position}
              icon={isEvent ? customIcon : monumentIcon}
            >
              <Popup>
                <strong>{title}</strong>
                <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                  {description}
                </p>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
