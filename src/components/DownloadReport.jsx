import { jsPDF } from "jspdf";

function DownloadReport({ weather, air }) {
  const downloadPDF = () => {
    if (!weather) return;

    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text("Weather Intelligence Report", 20, 20);

    doc.setFontSize(14);

    doc.text(
        `City: ${weather.name.normalize("NFKD").replace(/[^\x00-\x7F]/g, "")}`,
        20,
        40
      );
    doc.text(`Temperature: ${Math.round(weather.main.temp)} °C`, 20, 50);
    doc.text(`Feels Like: ${Math.round(weather.main.feels_like)} °C`, 20, 60);
    doc.text(`Weather: ${weather.weather[0].description}`, 20, 70);

    doc.text(`Humidity: ${weather.main.humidity}%`, 20, 80);
    doc.text(`Wind Speed: ${weather.wind.speed} m/s`, 20, 90);
    doc.text(`Pressure: ${weather.main.pressure} hPa`, 20, 100);

    doc.text(`Visibility: ${weather.visibility / 1000} km`, 20, 110);

    if (air) {
      doc.text(`AQI: ${air.list[0].main.aqi}`, 20, 120);
    }

    doc.text(
      `Generated: ${new Date().toLocaleString()}`,
      20,
      140
    );

    doc.save(`${weather.name}-Weather-Report.pdf`);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <button className="pdf-btn" onClick={downloadPDF}>
        📄 Download Weather Report
      </button>
    </div>
  );
}

export default DownloadReport;