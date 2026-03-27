import "./RouteDetails.css";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { destinationsData } from "../../data/destinations.js";
import Footer from "../home/Footer.jsx";

export default function RouteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const place = destinationsData[id];

  const queryParams = new URLSearchParams(location.search);
  const initialFrom = queryParams.get("from") || "";
  const [from, setFrom] = useState(initialFrom);

  if (!place) return <h2 className="center">Location not found</h2>;

  const origins = [
    "cubao",
    "fairview",
    "taft",
    "pasay",
    "bgc",
    "monumento",
    "sm-north"
  ];

  const filteredRoutes = from
    ? place.routes.filter(r => r.from === from)
    : place.routes;

  return (
    <div className="route-premium-page">

      <div className="container">

        {/* HERO */}
        <div className="rp-hero-fixed">
          <img src={place.image} alt={place.name} />
          <div className="rp-hero-overlay">
            <h1>{place.name}</h1>
            <p>{place.description}</p>
          </div>
        </div>

        {/* FROM */}
        <div className="rp-from-box card premium-card">
          <label>Where are you coming from?</label>
          <select value={from} onChange={(e)=>setFrom(e.target.value)}>
            <option value="">Select origin</option>
            {origins.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>

        {/* LANDMARKS */}
        <div className="rp-section">
          <h3>Key Landmarks</h3>
          <div className="rp-pill-wrap">
            {place.landmarks.map(l => (
              <span key={l} className="rp-pill premium-pill">{l}</span>
            ))}
          </div>
        </div>

        {/* ROUTES */}
        <div className="rp-section">
          <h2>How to Get There</h2>

          {filteredRoutes.map((r, i) => (
            <div key={i} className="rp-route-card premium-card">

              <div className="rp-route-header">
                <h3>{r.type}</h3>
                <span className="rp-price">₱{r.fare} • {r.time}</span>
              </div>

              <div className="rp-steps">
                {r.steps?.map((step, idx) => {
                  const isString = typeof step === "string";

                  return (
                    <div key={idx} className="rp-step">
                      <div className="rp-step-number">{idx + 1}</div>

                      <div className="rp-step-content">
                        <h4>{isString ? step : step.title}</h4>

                        {!isString && (
                          <>
                            <p>{step.desc}</p>
                            <div className="rp-step-meta">
                              <span>💸 {step.fare}</span>
                              <span>⏱ {step.time}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          ))}
        </div>

        {/* MAP */}
        <div className="rp-map premium-card">
          <iframe src={place.map}></iframe>
        </div>

        {/* COMMUNITY */}
        <div className="rp-community">
          <button
            className="btn"
            onClick={() => {
              navigate(`/community?route=${id}`);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            View Community Tips
          </button>
        </div>

      </div>

      <Footer />
    </div>
  );
}