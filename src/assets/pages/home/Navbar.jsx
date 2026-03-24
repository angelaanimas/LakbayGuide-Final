import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div className="nav-inner">

        {/* LOGO REDIRECT */}
        <h2 style={{ cursor: "pointer", color: "white" }} onClick={() => navigate("/")}>
          🚍 LAKBAYGUIDE
        </h2>

        {/* LINKS */}
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/community">Routes</Link>
          <Link to="/about">About</Link>
        </div>

      </div>
    </div>
  );
}