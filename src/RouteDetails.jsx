import { useParams } from "react-router-dom";

export default function RouteDetails() {
  const { id } = useParams();

  const routes = {
    moa: {
      title: "SM Mall of Asia",
      desc: "Fastest route from Quezon City to MOA",
      steps: [
        "Ride MRT North Avenue Station",
        "Take MRT southbound to Taft Avenue",
        "Exit station and ride jeepney to MOA",
        "Drop off at MOA Globe"
      ]
    },

    intramuros: {
      title: "Intramuros",
      desc: "Affordable route via jeep",
      steps: [
        "Ride jeep (España → Pier)",
        "Drop off at Manila City Hall",
        "Walk across underpass to Intramuros Gate"
      ]
    },

    "national-museum": {
      title: "National Museum",
      desc: "Convenient via LRT",
      steps: [
        "Ride LRT-2 Cubao Station",
        "Transfer to LRT-1 Doroteo Jose",
        "Ride to UN Avenue",
        "Walk 5 mins to National Museum"
      ]
    }
  };

  const route = routes[id];

  return (
    <div className="page">
      <div className="container">

        <h1>{route.title}</h1>
        <p>{route.desc}</p>

        <h3>Directions</h3>
        <ol>
          {route.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>

      </div>
    </div>
  );
}