import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Featured.css";

import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase.js";

// ✅ IMPORT YOUR DATA
import { destinationsData } from "../data/destinations.js";

export default function Featured() {
  const [featuredData, setFeaturedData] = useState([]);
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "posts"), (snap) => {
      const posts = snap.docs
        .map(d => d.data())
        .filter(p => !p.deleted);

      const routeCount = {};

      posts.forEach(p => {
        if (!p.route) return;

        // ✅ ONLY COUNT VALID ROUTES
        if (!destinationsData[p.route]) return;

        routeCount[p.route] = (routeCount[p.route] || 0) + 1;
      });

      const sorted = Object.entries(routeCount)
        .map(([route, count]) => ({ route, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      setFeaturedData(sorted);
    });

    return () => unsub();
  }, []);

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -220 : 220,
      behavior: "smooth",
    });
  };

  return (
    <section className="section featured-section">
      <div className="container">
        <h2 className="center">Featured Destinations</h2>

        <div className="featured-wrapper">

          <button
            className="featured-scroll-btn featured-left"
            onClick={() => scroll("left")}
          >
            ‹
          </button>

          <div className="featured-scroll" ref={scrollRef}>
            {featuredData.map((item, i) => (
              <div
                className="featured-card-wrapper"
                key={i}
                onClick={() => {
                  // ✅ SAFE NAVIGATION
                  if (!destinationsData[item.route]) return;

                  navigate(`/route/${item.route}`);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <div className="featured-card">

                  <div className="featured-img"></div>

                  {/* ✅ USE ACTUAL NAME */}
                  <h3>{destinationsData[item.route].name}</h3>

                  <p>{item.count} discussions</p>

                </div>
              </div>
            ))}
          </div>

          <button
            className="featured-scroll-btn featured-right"
            onClick={() => scroll("right")}
          >
            ›
          </button>

        </div>
      </div>
    </section>
  );
}