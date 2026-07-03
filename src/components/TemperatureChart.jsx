import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
  } from "chart.js";
  
  import { Line } from "react-chartjs-2";
  
  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
  );
  
  function TemperatureChart({ forecast }) {
    if (!forecast || forecast.length === 0) return null;
  
    const dailyForecast = forecast.filter((item) =>
      item.dt_txt.includes("12:00:00")
    );
  
    const data = {
      labels: dailyForecast.map((item) =>
        new Date(item.dt_txt).toLocaleDateString("en-US", {
          weekday: "short",
        })
      ),
  
      datasets: [
        {
          label: "Temperature (°C)",
          data: dailyForecast.map((item) => item.main.temp),
  
          borderColor: "#38bdf8",
  
          backgroundColor: "rgba(56,189,248,.25)",
  
          tension: 0.4,
  
          fill: true,
  
          pointRadius: 6,
  
          pointHoverRadius: 8,
        },
      ],
    };
  
    const options = {
      responsive: true,
  
      plugins: {
        legend: {
          labels: {
            color: "white",
          },
        },
      },
  
      scales: {
        x: {
          ticks: {
            color: "white",
          },
        },
  
        y: {
          ticks: {
            color: "white",
          },
        },
      },
    };
  
    return (
      <div className="chart-container">
        <h2>📈 Temperature Trend</h2>
  
        <Line data={data} options={options} />
      </div>
    );
  }
  
  export default TemperatureChart;