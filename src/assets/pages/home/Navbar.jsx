import "./Navbar.css";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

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

        {/* 🔥 ICON ONLY */}
        <div className="nav-logo" onClick={() => navigate("/")}>
          <img src="/LG-icon.png" alt="logo" />
        </div>

        {/* NAV LINKS */}
        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/explore">Explore</NavLink>
          <NavLink to="/community">Community</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>

        {/* BURGER */}
        <div className="burger-wrapper">
          <div className="burger" onClick={() => setOpen(!open)}>
            ☰
          </div>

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

                  <button onClick={() => navigate("/profile")}>
                    My Activity
                  </button>

                  <button className="logout-btn" onClick={logout}>
                    Logout
                  </button>
                </>
              )}

            </div>
          )}
        </div>

      </div>
    </div>
  );
}