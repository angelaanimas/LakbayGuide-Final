import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div className="nav-inner">

        {/* LOGO */}
        <h2
          className="nav-logo"
          onClick={() => navigate("/")}
        >
          🚍 LAKBAYGUIDE
        </h2>

        {/* LINKS */}
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link> {/* ✅ UPDATED */}
          <Link to="/community">Community</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link> {/* ✅ ADDED */}
        </div>

      </div>
    </div>
  );
}