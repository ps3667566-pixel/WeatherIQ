import {
    FaCloudSun,
    FaChartLine,
    FaMapMarkedAlt,
    FaMoon,
    FaSun,
  } from "react-icons/fa";
  
  function Navbar({ darkMode, setDarkMode }) {
    return (
      <nav className="navbar">
  
        <div className="logo">
  
          <FaCloudSun className="logo-icon" />
  
          <h2>WeatherIQ</h2>
  
        </div>
  
        <div className="nav-links">
  
          <span>Dashboard</span>
  
          <span>Forecast</span>
  
          <span>Analytics</span>
  
          <span>Map</span>
  
        </div>
  
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
  
      </nav>
    );
  }
  
  export default Navbar;