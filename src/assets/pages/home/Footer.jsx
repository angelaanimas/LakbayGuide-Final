import "./Footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear(); // ✅ gets current year

  return (
    <footer className="footer">

      <div className="container footer-content">

        {/* LEFT */}
        <div>
          <h3>🚍 LakbayGuide</h3>
          <p>Making commuting in Manila simple and stress-free.</p>
        </div>

        {/* CENTER */}
        <div className="footer-links">
        <Link to="/">Home</Link> 
        <Link to="/explore">Explore</Link> 
        <Link to="/community">Community</Link>
        <Link to="/about">About</Link>
         {/*<Link to="/contact">Contact</Link> */}
        </div>

        {/* RIGHT */}
        <div>
          <p>Contact</p>
          <p>Email: support@lakbayguide.ph</p>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        © {year} LakbayGuide. All rights reserved.
      </div>

    </footer>
  );
}