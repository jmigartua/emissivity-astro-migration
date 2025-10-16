import { useEffect } from "react";
import type { FunctionalComponent } from "preact";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Simple default marker (Leaflet's images are resolved from CDN/inline if needed)
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Minimal demo using a single marker (extend to read from labs content via an API endpoint or static JSON)
const MapIsland: FunctionalComponent = () => {
  useEffect(() => {}, []);

  return (
    <MapContainer center={[43.33, -2.98]} zoom={4} style={{ height: "100%", width: "100%" }}>
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[43.33, -2.98]} icon={markerIcon}>
        <Popup>Sample Lab — UPV/EHU</Popup>
      </Marker>
    </MapContainer>
  );
};

export default MapIsland;
