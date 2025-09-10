import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function MapView() {
  const query = new URLSearchParams(useLocation().search);
  const personName = query.get("person");
  const [reports, setReports] = useState([]);

  // Fake store coordinates (Hyderabad city area)
  const stores = {
    "Charminar Superstore": [17.3616, 78.4747],
    "Gachibowli Mall": [17.4401, 78.3489],
    "Secunderabad Plaza": [17.4399, 78.4983],
    "Hitech City Market": [17.4483, 78.3908],
    "Kukatpally Center": [17.4933, 78.3995],
  };

  useEffect(() => {
    if (personName) {
      fetch(`http://localhost:5000/api/reports?person=${encodeURIComponent(personName)}`)
        .then((res) => res.json())
        .then((data) => setReports(data))
        .catch((err) => console.error("Error fetching reports for map:", err));
    }
  }, [personName]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">
        {personName ? `${personName}'s Events` : "Events Map"}
      </h2>

      <MapContainer
        center={[17.385044, 78.486671]} // Hyderabad default center
        zoom={12}
        style={{ height: "500px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {reports.map((r, i) => {
          const loc = stores[r.location] || [17.385044, 78.486671]; // fallback Hyderabad
          return (
            <Marker key={i} position={loc}>
              <Popup>
                <strong>{r.type}</strong> <br />
                {r.person?.clothing || "N/A"} <br />
                <em>{r.location || "Unknown location"}</em> <br />
                {new Date(r.createdAt).toLocaleString()}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
