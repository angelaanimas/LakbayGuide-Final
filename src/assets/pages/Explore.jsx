import "./Explore.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Footer from "./home/Footer.jsx";
import { destinationsData } from "../data/destinations.js";

export default function Explore() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");

  const destinations = Object.entries(destinationsData).map(([id, d]) => ({
    id,
    ...d
  }));

  // ✅ ALIAS SUPPORT (MOA, etc.)
  const aliases = {
    moa: "mall of asia",
    bgc: "bonifacio global city"
  };

  const normalize = (text) => {
    const lower = text.toLowerCase();
    return aliases[lower] || lower;
  };

  const filtered = destinations.filter(d =>
    normalize(d.name).includes(normalize(search))
  );

  const sorted = [...filtered];

const getBestRoute = (routes) => {
  if (!routes) return null;

  // STRICT FILTER
  const available = routes.filter(r => r.from === from);

  // ✅ FORCE NULL if no match
  if (from && available.length === 0) return null;

  const list = from ? available : routes;

  return list.length
    ? [...list].sort((a, b) => parseInt(a.time) - parseInt(b.time))[0]
    : null;
};

  return (
    <div className="page explore-page">

      {/* HERO */}
      <section className="explore-hero">
        <h1>Explore Destinations</h1>

        <div className="explore-controls">

          {/* UPDATED DROPDOWN */}
          <div className="select-wrapper">
            <select value={from} onChange={(e)=>setFrom(e.target.value)}>
              <option className = "select-options" value="">Origin</option>
              <option className = "select-options" value="cubao">Cubao</option>
              <option className = "select-options" value="fairview">Fairview</option>
              <option className = "select-options" value="taft">Taft</option>
              <option className = "select-options" value="monumento">Monumento</option>
              <option className = "select-options" value="pasay">Pasay</option>
              <option className = "select-options" value="sm-north">SM North</option>
            </select>
            <span className="custom-arrow">⌄</span>
          </div>

          {/* SEARCH */}
          <input
            className="search-input"
            placeholder="Search destination (e.g. MOA)"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />

        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="explore-destinations container">
        <div className="dest-grid">

          {sorted.map((place) => {
            const best = getBestRoute(place.routes);

            return (
              <div
                key={place.id}
                className="dest-card"
                onClick={() => navigate(`/route/${place.id}?from=${from}`)}
              >
                <img
                  src={place.image}
                  className="dest-img"
                  onError={(e)=>{
                    e.target.src = "https://via.placeholder.com/300x200";
                  }}
                />

                <h3>{place.name}</h3>
                <p className="desc">{place.description}</p>

{best ? (
  <div className="route-preview">
    <span>{best.from}</span>
    <span>₱{best.fare}</span>
    <span>{best.time}</span>
  </div>
) : (
  <div className="route-preview empty">
    <span>No route available</span>
  </div>
)}

              </div>
            );
          })}

        </div>
      </section>

      {/* ✅ MAP SECTION */}
      <section className="map-section">
        <h2>Map View</h2>

        <iframe
          title="map"
          src="https://www.google.com/maps?q=Metro+Manila&output=embed"
          loading="lazy"
        ></iframe>
      </section>

      <Footer />
    </div>
  );
}

console.log("FROM:", from);
console.log("ROUTES:", routes);
console.log("AVAILABLE:", routes?.filter(r => r.from === from));