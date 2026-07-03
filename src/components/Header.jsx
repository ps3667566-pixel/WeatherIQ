import { FaCloudSun } from "react-icons/fa";

function Header() {
  return (
    <section className="hero">

      <div className="hero-icon">

        <FaCloudSun />

      </div>

      <h1>

        Weather<span>IQ</span>

      </h1>

      <h3>

        Real-Time Weather Intelligence Platform

      </h3>

      <p>

        Search weather, air quality, forecasts,
        maps and analytics for any city
        around the world.

      </p>

    </section>
  );
}

export default Header;