import "./Footer.css";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-left" onClick={() => navigate("/")}>
          <img src="/LG-icon.png" alt="logo" />
          <div className="footer-brand-text">
            <h3>LakbayGuide</h3>
            <p>Navigate Manila with clarity and confidence.</p>
          </div>
        </div>

        {/* CENTER */}
        <div className="footer-links">
          <h4>Navigate</h4>
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/explore")}>Explore</span>
          <span onClick={() => navigate("/community")}>Community</span>
          <span onClick={() => navigate("/about")}>About</span>
        </div>

        {/* RIGHT */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Angela Animas</p>
          <p>Ivan Batongbakal</p>
          <p>Heaven Custodio</p>
          <p>Erick Nito</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} LakbayGuide. All rights reserved.
      </div>

    </footer>
  );
}