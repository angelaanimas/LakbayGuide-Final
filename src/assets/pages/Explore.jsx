import "./Explore.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Footer from "./home/Footer.jsx";

// ✅ FIXED IMPORT
import { destinationsData } from "../data/destinations.js";

export default function Explore() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");

  const destinations = Object.entries(destinationsData).map(([id, d]) => ({
    id,
    ...d
  }));

  const filtered = destinations.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    if (!from) return 0;

    const aMatch = a.routes?.some(r => r.from === from);
    const bMatch = b.routes?.some(r => r.from === from);

    if (aMatch && !bMatch) return -1;
    if (!aMatch && bMatch) return 1;

    return 0;
  });

  const getBestRoute = (routes) => {
    if (!routes) return null;

    let available = routes;

    if (from) {
      available = routes.filter(r => r.from === from);
    }

    if (available.length === 0) return null;

    return [...available].sort((a, b) => parseInt(a.time) - parseInt(b.time))[0];
  };

  return (
    <div className="page explore-page">

      <section className="explore-hero">
        <div className="container">

          <h1 className="center">Plan Your Route</h1>

          <div className="explore-controls">

            <select value={from} onChange={(e)=>setFrom(e.target.value)}>
              <option value="">Select origin</option>
              <option value="cubao">Cubao</option>
              <option value="fairview">Fairview</option>
              <option value="taft">Taft</option>
              <option value="monumento">Monumento</option>
              <option value="pasay">Pasay</option>
              <option value="sm-north">SM North</option>
            </select>

            <input
              className="search-input"
              placeholder="Where do you want to go?"
              value={search}
              onChange={(e)=>setSearch(e.target.value)}
            />

          </div>

        </div>
      </section>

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

                <img src={place.image} className="dest-img" />

                <h3>{place.name}</h3>
                <p className="desc">{place.description}</p>

                {best ? (
                  <div className="route-preview">
                    <span>From: {best.from}</span>
                    <span>₱{best.fare}</span>
                    <span>{best.time}</span>
                  </div>
                ) : (
                  <div className="route-preview empty">
                    No route available
                  </div>
                )}

              </div>
            );
          })}

        </div>

      </section>

      <Footer />
    </div>
  );
}