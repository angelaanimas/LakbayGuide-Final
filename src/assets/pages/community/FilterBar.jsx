// FilterBar.jsx
import "./FilterBar.css";

export default function FilterBar({ setFilter }) {
  return (
    <div className="filter-container">
      <button className="btn" onClick={() => setFilter("best")}>⭐ Best</button>
      <button className="btn" onClick={() => setFilter("cheapest")}>💰 Cheapest</button>
      <button className="btn" onClick={() => setFilter("fastest")}>⏱ Fastest</button>
    </div>
  );
}