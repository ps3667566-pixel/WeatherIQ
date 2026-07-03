import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function WeatherMap({ weather }) {
  if (!weather) return null;

  return (
    <div className="map-container">

      <h2>🗺 Interactive Weather Map</h2>

      <MapContainer
        center={[weather.coord.lat, weather.coord.lon]}
        zoom={10}
        style={{
          height: "450px",
          width: "100%",
          borderRadius: "20px",
        }}
      >

        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[weather.coord.lat, weather.coord.lon]}>

          <Popup>

            <strong>{weather.name}</strong>

            <br />

            🌡 {Math.round(weather.main.temp)}°C

            <br />

            {weather.weather[0].description}

          </Popup>

        </Marker>

      </MapContainer>

    </div>
  );
}

export default WeatherMap;