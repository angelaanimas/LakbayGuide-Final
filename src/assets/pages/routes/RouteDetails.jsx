// RouteDetails.jsx
import "./RouteDetails.css";
import { useParams, useNavigate } from "react-router-dom";

import Footer from "../home/Footer.jsx";

export default function RouteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ MOCK DATA (can replace later with API)
  const data = {
    "mall-of-asia": {
      name: "Mall of Asia",
      description: "A large shopping mall located in Pasay, known for its seaside view and entertainment complex.",
      routes: [
        {
          type: "Fastest",
          fare: 50,
          time: "45 mins",
          steps: [
            "Ride MRT Cubao → Taft Avenue",
            "Walk to jeep terminal",
            "Ride jeep to MOA",
          ]
        },
        {
          type: "Cheapest",
          fare: 30,
          time: "60 mins",
          steps: [
            "Ride bus to Taft",
            "Ride jeep to MOA",
          ]
        }
      ]
    },

    "intramuros": {
      name: "Intramuros",
      description: "Historic walled city in Manila, home to Spanish-era architecture.",
      routes: [
        {
          type: "Best Route",
          fare: 40,
          time: "50 mins",
          steps: [
            "Ride LRT to Central Terminal",
            "Walk 10 mins to Intramuros",
          ]
        }
      ]
    }
  };

  const place = data[id];

  if (!place) return <h2 className="center">Location not found</h2>;

  return (
    <div className="page route-page">

      <div className="container">

        {/* 🏛 HEADER */}
        <section className="route-header">
          <h1>{place.name}</h1>
          <p>{place.description}</p>
        </section>

        {/* 🚍 ROUTES */}
        <section className="route-options">

          <h2>Available Routes</h2>

          {place.routes.map((r, i) => (
            <div className="route-card" key={i}>

              <h3>{r.type}</h3>
              <p>Fare: ₱{r.fare}</p>
              <p>Time: {r.time}</p>

              <ul>
                {r.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>

            </div>
          ))}

        </section>

        {/* 🔁 SIMILAR */}
        <section className="similar">

          <h2>People also look for</h2>

          <div className="similar-grid">

            {["Rizal Park", "National Museum", "Binondo"].map((s, i) => (
              <div
                key={i}
                className="similar-card"
                onClick={() => navigate(`/route/${s.toLowerCase().replace(/\s/g, "-")}`)}
              >
                <div className="dest-img"></div>
                <p>{s}</p>
              </div>
            ))}

          </div>

        </section>

      </div>

      <Footer />

    </div>
  );
}