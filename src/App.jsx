import { useState, useEffect } from "react";
import Loader from "./components/Loader";
import Header from "./components/Header";
import WeatherMap from "./components/WeatherMap";
import TemperatureChart from "./components/TemperatureChart";
import DownloadReport from "./components/DownloadReport";
import WeatherAnalytics from "./components/WeatherAnalytics";
import Navbar from "./components/Navbar";
import WeatherEffects from "./components/WeatherEffects";
import {
  FaTint,
  FaWind,
  FaTemperatureHigh,
  FaEye,
  FaSun,
  FaMoon,
  FaLeaf,
} from "react-icons/fa";


import {
  getWeather,
  getForecast,
  searchCities,
  getAirQuality,
  getWeatherByLocation,
} from "./services/weatherService";

function App() {
  // ==========================
  // STATES
  // ==========================

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [forecast, setForecast] = useState([]);
  const [air, setAir] = useState(null);

  const [error, setError] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const [darkMode, setDarkMode] = useState(true);

  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  // ==========================
  // CURRENT LOCATION
  // ==========================

  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const { latitude, longitude } = position.coords;

        const weatherData = await getWeatherByLocation(
          latitude,
          longitude
        );

        setWeather(weatherData);
        setCity(weatherData.name);

        const forecastData = await getForecast(weatherData.name);
        setForecast(forecastData.list);

        const airData = await getAirQuality(latitude, longitude);
        setAir(airData);

      } catch (err) {
        console.log(err);
      }
    });
  }, []);

  // ==========================
  // SEARCH WEATHER
  // ==========================

  const searchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);

    try {
      setError("");

      const weatherData = await getWeather(city);
      setWeather(weatherData);

      const forecastData = await getForecast(city);
      setForecast(forecastData.list);

      const airData = await getAirQuality(
        weatherData.coord.lat,
        weatherData.coord.lon
      );

      setAir(airData);

      setSuggestions([]);
      setLoading(false);

    } catch {
      setWeather(null);
      setForecast([]);
      setAir(null);
      setLoading(false); 

      setError("City not found");
    }
  };

  // ==========================
  // SEARCH INPUT
  // ==========================

  const handleInputChange = async (e) => {
    const value = e.target.value;

    setCity(value);

    if (value.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const result = await searchCities(value);
      setSuggestions(result);
    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // SELECT CITY
  // ==========================

  const selectCity = async (selectedCity) => {
    setCity(selectedCity);
    setSuggestions([]);
    setLoading(true);

    try {
      setError("");

      const weatherData = await getWeather(selectedCity);
      setWeather(weatherData);

      const forecastData = await getForecast(selectedCity);
      setForecast(forecastData.list);

      const airData = await getAirQuality(
        weatherData.coord.lat,
        weatherData.coord.lon
      );

      setAir(airData);
      setLoading(false);

    } catch {
      setWeather(null);
      setForecast([]);
      setAir(null);
      setLoading(false);

      setError("City not found");
    }
  };

  // ==========================
  // FAVORITES
  // ==========================

  const addFavorite = () => {
    if (!weather) return;

    if (favorites.includes(weather.name)) return;

    const updated = [...favorites, weather.name];

    setFavorites(updated);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );
  };

  const removeFavorite = (cityName) => {
    const updated = favorites.filter(
      (item) => item !== cityName
    );

    setFavorites(updated);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );
  };

  const weatherType = weather
  ? weather.weather[0].main.toLowerCase()
  : "default";

  return (
    <div
        className={`container ${
        darkMode ? "dark" : "light"
     }  ${weatherType}`}
    >

     <WeatherEffects weatherType={weatherType} />

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Header />

      

      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* Search */}

      <div className="search-box">

        <div className="autocomplete">

          <input
            type="text"
            placeholder="Search any city..."
            value={city}
            onChange={handleInputChange}
          />

          {suggestions.length > 0 && (

            <div className="suggestions">

              {suggestions.map((item, index) => (

                <div
                  key={index}
                  className="suggestion-item"
                  onClick={() => selectCity(item.name)}
                >

                  {item.name}, {item.country}

                </div>

              ))}

            </div>

          )}

        </div>

        <button onClick={searchWeather}>
          🔍 Search
        </button>

      </div>

      {error && (
        <h2 className="error">{error}</h2>
      )}

      {loading && <Loader />}

      {/* Favorites */}

      {favorites.length > 0 && (

        <div className="favorites">

          <h2>❤️ Favorite Cities</h2>

          <div className="favorite-list">

            {favorites.map((item, index) => (

              <div
                key={index}
                className="favorite-city"
              >

                <span onClick={() => selectCity(item)}>
                  📍 {item}
                </span>

                <button
                  onClick={() => removeFavorite(item)}
                >
                  ❌
                </button>

              </div>

            ))}

          </div>

        </div>

      )}

      {/* Weather Dashboard */}

      {weather && (

        <div className="dashboard">

          <div className="card current-weather">

            <div className="city-title">

              <h2>{weather.name}</h2>

              <button
                className="fav-btn"
                onClick={addFavorite}
              >
                ⭐
              </button>

            </div>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt=""
              style={{ width: "90px" }}
            />

            <h1>
              {Math.round(weather.main.temp)}°C
            </h1>

            <p style={{ textTransform: "capitalize" }}>
              {weather.weather[0].description}
            </p>

          </div>

          <div className="card">
          <h2 className="card-title">
            <FaTint className="card-icon" />
            Humidity
          </h2>
            <h1>{weather.main.humidity}%</h1>
          </div>

          <div className="card">
          <h2 className="card-title">
            <FaWind className="card-icon" />
            Wind Speed
          </h2>
            <h1>{weather.wind.speed} m/s</h1>
          </div>

          <div className="card">
          <h2 className="card-title">
            <FaTemperatureHigh className="card-icon" />
            Pressure
          </h2>
            <h1>{weather.main.pressure}</h1>
          </div>

          <div className="card">
          <h2 className="card-title">
            <FaTemperatureHigh className="card-icon" />
            Feels Like
          </h2>
            <h1>{Math.round(weather.main.feels_like)}°C</h1>
          </div>

          <div className="card">
          <h2 className="card-title">
            <FaEye className="card-icon" />
            Visibility
          </h2>
            <h1>{weather.visibility / 1000} km</h1>
          </div>

          <div className="card">
          <h2 className="card-title">
            <FaSun className="card-icon" />
            Sunrise
          </h2>
            <h1>
              {new Date(
                weather.sys.sunrise * 1000
              ).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </h1>
          </div>

          <div className="card">
          <h2 className="card-title">
            <FaMoon className="card-icon" />
            Sunset
          </h2>
            <h1>
              {new Date(
                weather.sys.sunset * 1000
              ).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </h1>
          </div>

          {air && (

            <div className="card">

            <h2 className="card-title">
              <FaLeaf className="card-icon" />
              Air Quality
            </h2>

              <h1>{air.list[0].main.aqi}</h1>

              <p>

                {
                  [
                    "",
                    "Good 😊",
                    "Fair 🙂",
                    "Moderate 😐",
                    "Poor 😷",
                    "Very Poor ☠️",
                  ][air.list[0].main.aqi]
                }

              </p>

            </div>

          )}

        </div>

      )}

      {/* Forecast */}

      {forecast.length > 0 && (

        <div className="forecast-section">

          <h2>📅 5-Day Forecast</h2>

          <div className="forecast-grid">

            {forecast
              .filter((item) =>
                item.dt_txt.includes("12:00:00")
              )
              .map((day, index) => (

                <div
                  className="forecast-card"
                  key={index}
                >

                  <h3>

                    {new Date(day.dt_txt).toLocaleDateString(
                      "en-US",
                      {
                        weekday: "long",
                      }
                    )}

                  </h3>

                  <img
                    src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                    alt=""
                  />

                  <h2>
                    {Math.round(day.main.temp)}°C
                  </h2>

                  <p>{day.weather[0].description}</p>

                </div>

              ))}

          </div>

          <TemperatureChart forecast={forecast} />
          <WeatherMap weather={weather} />
          <DownloadReport weather={weather} air={air} />
          <WeatherAnalytics
             weather={weather}
             air={air}
          />

        </div>

      )}

    </div>
  );
}

export default App;