// Explore.jsx
import "./Explore.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import Footer from "./home/Footer.jsx";
import SearchBar from "../pages/community/SearchBar.jsx";

export default function Explore() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filter, setFilter] = useState("all");

  const destinations = [
    { name: "Mall of Asia", fare: 50, time: 45, votes: 120 },
    { name: "Intramuros", fare: 40, time: 50, votes: 90 },
    { name: "Rizal Park", fare: 35, time: 40, votes: 80 },
    { name: "National Museum", fare: 30, time: 35, votes: 75 },
    { name: "Cubao", fare: 20, time: 25, votes: 60 },
    { name: "BGC", fare: 60, time: 50, votes: 110 },
  ];

  // 🔍 SEARCH (REAL-TIME)
  const filteredSearch = destinations.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  // ⚙️ FILTER
  const sorted = [...filteredSearch].sort((a, b) => {
    if (filter === "cheapest") return a.fare - b.fare;
    if (filter === "fastest") return a.time - b.time;
    if (filter === "popular") return b.votes - a.votes;
    return 0;
  });

  return (
    <div className="page explore-page">

      {/* HERO */}
      <section className="explore-hero">
        <div className="container hero-inner">

          <h1 className="center">Explore Routes</h1>

          <div className="explore-search">

            <span className="search-icon">🔍</span>

            <SearchBar
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* FILTER BUTTON */}
            <div className="filter-wrapper">
              <button
                className="filter-btn"
                onClick={() => setFilterOpen(!filterOpen)}
              >
                ⚙️
              </button>

              {/* DROPDOWN */}
              {filterOpen && (
                <div className="filter-dropdown">
                  <div onClick={() => setFilter("popular")}>🔥 Popular</div>
                  <div onClick={() => setFilter("cheapest")}>💸 Cheapest</div>
                  <div onClick={() => setFilter("fastest")}>⚡ Fastest</div>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* RESULTS */}
      <section className="explore-destinations container">

        {sorted.length > 0 ? (
          <>
            <h2 className="center">Popular Destinations</h2>

            <div className="dest-grid">

              {sorted.map((place, i) => (
                <div
                  key={i}
                  className="dest-card"
                  onClick={() =>
                    navigate(`/route/${place.name.toLowerCase().replace(/\s/g, "-")}`)
                  }
                >
                  <div className="dest-img"></div>

                  <h3>{place.name}</h3>
                  <p>₱{place.fare} • {place.time} mins</p>
                </div>
              ))}

            </div>
          </>
        ) : (
          <div className="no-results center">
            😵 No routes found. Try another destination!
          </div>
        )}

      </section>

      <Footer />
    </div>
  );
}