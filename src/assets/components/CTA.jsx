import "./CTA.css";
import { useNavigate } from "react-router-dom";

export default function CTA() {
  const navigate = useNavigate();

  return (
    <section className="section cta-section">

      <div className="container">

        <div className="cta-box">

          <h2>READY TO NAVIGATE MANILA WITH EASE?</h2>

          <p>
            Discover routes, learn from real commuters, and travel smarter.
          </p>

          <button
            className="btn bounce"
            onClick={() => navigate("/explore")}
          >
            Start Exploring
          </button>

        </div>

      </div>

    </section>
  );
}