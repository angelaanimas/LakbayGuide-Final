// Community.jsx
import "./Community.css";
import { useState } from "react";
import FilterBar from "./community/FilterBar.jsx";
import RouteCard from "./community/RouteCard.jsx";
import SearchBar from "./community/SearchBar.jsx";

import Footer from "./home/Footer.jsx";

<SearchBar />

export default function Community() {
  const [filter, setFilter] = useState("best");

  const routes = [
    { name: "Route 1", fare: 50, time: 45, votes: 10, steps: "Jeep → MRT → Bus" },
    { name: "Route 2", fare: 30, time: 60, votes: 5, steps: "Bus → Jeep" },
    { name: "Route 3", fare: 70, time: 30, votes: 8, steps: "MRT → Bus" },
  ];

  const sorted = [...routes].sort((a, b) => {
    if (filter === "best") return b.votes - a.votes;
    if (filter === "cheapest") return a.fare - b.fare;
    if (filter === "fastest") return a.time - b.time;
  });

  return (
    <div className="community">
      <h2>Community Routes</h2>
      <FilterBar setFilter={setFilter} />
      {sorted.map((r, i) => <RouteCard key={i} route={r} />)}

      <Footer />
    </div>
    
  );
}