// Navbar.jsx (FINAL FIXED)
import "./Navbar.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const user = localStorage.getItem("user");

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("uid");
    window.location.href = "/";
  };

  return (
    <div className="navbar">
      <div className="nav-inner">

        {/* LOGO */}
        <h2 className="nav-logo" onClick={() => navigate("/")}>
          🚍 LAKBAYGUIDE
        </h2>

        {/* MAIN NAV */}
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/community">Community</Link>
          <Link to="/about">About</Link>
          {/*<Link to="/contact">Contact</Link> */}
        </div>

        {/* ACCOUNT MENU */}
        <div className="burger-wrapper">
          <div className="burger" onClick={() => setOpen(!open)}>☰</div>

          {open && (
            <div className="dropdown-menu">

              {!user ? (
                <>
                  <button onClick={() => navigate("/login")}>Login</button>
                  <button onClick={() => navigate("/signup")}>Signup</button>
                </>
              ) : (
                <>
                  <div className="profile-box">
                    👤 {user}
                  </div>

                  {/* ✅ PROFILE PAGE */}
                  <button onClick={() => navigate("/profile")}>
                    My Activity
                  </button>

                  <button onClick={logout}>Logout</button>
                </>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}