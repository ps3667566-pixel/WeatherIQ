function WeatherAnalytics({ weather, air }) {
    if (!weather) return null;
  
    const humidity = weather.main.humidity;
    const feelsLike = weather.main.feels_like;
    const clouds = weather.clouds.all;
    const wind = weather.wind.speed;
  
    const weatherScore = Math.max(
      0,
      100 -
        Math.abs(feelsLike - 25) * 2 -
        humidity / 4 -
        wind
    );
  
    const comfort =
      feelsLike >= 20 && feelsLike <= 30
        ? "😊 Comfortable"
        : feelsLike > 30
        ? "🥵 Hot"
        : "🥶 Cold";
  
    return (
      <div className="analytics">
  
        <h2>📊 Weather Analytics</h2>
  
        <div className="analytics-grid">
  
          <div className="analytics-card">
            <h3>Weather Score</h3>
            <h1>{Math.round(weatherScore)}%</h1>
          </div>
  
          <div className="analytics-card">
            <h3>Comfort Index</h3>
            <h1>{comfort}</h1>
          </div>
  
          <div className="analytics-card">
            <h3>Cloud Cover</h3>
            <h1>{clouds}%</h1>
          </div>
  
          <div className="analytics-card">
            <h3>Wind Category</h3>
  
            <h1>
              {wind < 3
                ? "🍃 Calm"
                : wind < 8
                ? "🌬 Moderate"
                : "💨 Strong"}
            </h1>
  
          </div>
  
          <div className="analytics-card">
            <h3>Humidity Level</h3>
  
            <h1>
              {humidity < 40
                ? "Low"
                : humidity < 70
                ? "Normal"
                : "High"}
            </h1>
  
          </div>
  
          {air && (
  
            <div className="analytics-card">
  
              <h3>AQI Status</h3>
  
              <h1>
                {
                  [
                    "",
                    "😊 Good",
                    "🙂 Fair",
                    "😐 Moderate",
                    "😷 Poor",
                    "☠ Very Poor",
                  ][air.list[0].main.aqi]
                }
              </h1>
  
            </div>
  
          )}
  
        </div>
  
      </div>
    );
  }
  
  export default WeatherAnalytics;