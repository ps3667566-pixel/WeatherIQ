function WeatherEffects({ weatherType }) {
    if (!weatherType) return null;
  
    return (
      <>
        {weatherType === "clouds" && (
          <div className="cloud-animation">
            ☁ ☁ ☁
          </div>
        )}
  
        {(weatherType === "rain" ||
          weatherType === "drizzle") && (
          <div className="rain-animation">
            {"💧".repeat(120)}
          </div>
        )}
  
        {weatherType === "snow" && (
          <div className="snow-animation">
            {"❄".repeat(120)}
          </div>
        )}
      </>
    );
  }
  
  export default WeatherEffects;