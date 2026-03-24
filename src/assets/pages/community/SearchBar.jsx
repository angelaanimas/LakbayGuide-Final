// SearchBar.jsx
import "./SearchBar.css";

export default function SearchBar() {
  return (
    <div className="search-container">
      <input className="search-input" placeholder="Saan ka pupunta?" />
      <button className="search-button">Hanapin Route</button>
    </div>
  );
}