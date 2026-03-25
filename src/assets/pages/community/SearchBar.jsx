// SearchBar.jsx
import "./SearchBar.css";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-container">
      <input
        className="search-input"
        placeholder="Saan ka pupunta?"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}