import "./Explore.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Footer from "./home/Footer.jsx";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase.js";

export default function Explore() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filter, setFilter] = useState("all");

  const [posts, setPosts] = useState([]);

  // 🔥 REALTIME POSTS
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "posts"), snap => {
      setPosts(snap.docs.map(d => d.data()));
    });

    return () => unsub();
  }, []);

  // 🔥 BUILD DESTINATIONS FROM COMMUNITY
  const routeMap = {};

  posts.forEach(p => {
    if (!p.route) return;

    if (!routeMap[p.route]) {
      routeMap[p.route] = {
        name: p.route,
        fare: 30, // temp placeholder
        time: 40, // temp placeholder
        votes: 0,
        count: 0
      };
    }

    routeMap[p.route].votes += p.votes || 0;
    routeMap[p.route].count += 1;
  });

  const destinations = Object.values(routeMap);

  // 🔍 SEARCH
  const suggestions = destinations.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🔥 SORTING (SMART)
  const sorted = [...suggestions].sort((a, b) => {
    if (filter === "cheapest") return a.fare - b.fare;
    if (filter === "fastest") return a.time - b.time;
    if (filter === "popular") return (b.votes + b.count) - (a.votes + a.count);
    return (b.votes + b.count) - (a.votes + a.count);
  });

  return (
    <div className="page explore-page">

      <section className="explore-hero">
        <div className="container hero-inner">

          <h1 className="center">Explore Routes</h1>

          <div className="explore-search">

            <span className="search-icon">🔍</span>

            <input
              className="search-input"
              placeholder="Saan ka pupunta?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* FILTER */}
            <div className="filter-wrapper">
              <button
                className="filter-btn"
                onClick={() => setFilterOpen(!filterOpen)}
              >
                ⚙️
              </button>

              {filterOpen && (
                <div className="filter-dropdown">
                  <div onClick={() => setFilter("popular")}>🔥 Popular</div>
                  <div onClick={() => setFilter("cheapest")}>💸 Cheapest</div>
                  <div onClick={() => setFilter("fastest")}>⚡ Fastest</div>
                </div>
              )}
            </div>

            {/* AUTOCOMPLETE */}
            {search && suggestions.length > 0 && (
              <div className="autocomplete-box">
                {suggestions.map((s, i) => (
                  <div key={i} onClick={() => setSearch(s.name)}>
                    {s.name}
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>
      </section>

      <section className="explore-destinations container">

        {sorted.length > 0 ? (
          <>
            <h2 className="center">🔥 Trending Destinations</h2>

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
                  <p>
                    {place.count} discussions • {place.votes} votes
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="no-results center">
            🚫 No results. Try another destination!
          </div>
        )}

      </section>

      <Footer />
    </div>
  );
}