import "./RouteCard.css";
import { useState } from "react";
import CommentSection from "./CommentSection";

export default function RouteCard({ route }) {
  const [votes, setVotes] = useState(route.votes);

  return (
    <div className="route-card">

      <h3>{route.name}</h3>
      <p>{route.steps}</p>
      <small>Fare: ₱{route.fare} | Time: {route.time} mins</small>

      {/* Reddit-style voting */}
      <div style={{ marginTop: "10px" }}>
        <button className="btn" onClick={() => setVotes(votes + 1)}>⬆️</button>
        <span style={{ margin: "0 10px" }}>{votes}</span>
        <button className="btn" onClick={() => setVotes(votes - 1)}>⬇️</button>
      </div>

      {/* COMMENT SECTION */}
      <CommentSection />

    </div>
  );
}