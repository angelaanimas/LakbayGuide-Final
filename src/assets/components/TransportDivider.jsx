import "./TransportDivider.css";

export default function TransportDivider() {
  const icons = ["🚌","🚆","🚍","🚖","🛺","🚊","🚐"];

  return (
    <div className="transport-divider">
      <div className="transport-track">
        {[...icons, ...icons, ...icons].map((icon, i) => (
          <span key={i}>{icon}</span>
        ))}
      </div>
    </div>
  );
}