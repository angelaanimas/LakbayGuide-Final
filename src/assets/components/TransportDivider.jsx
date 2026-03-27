import "./TransportDivider.css";

export default function TransportDivider() {
  const icons = [
    { icon: "🚌", color: "#6eff00" },
    { icon: "🚆", color: "#ff26b9" },
    { icon: "🚍", color: "#fff100" },
    { icon: "🚖", color: "#00eaff" },
    { icon: "🛺", color: "#ff7b00" },
    { icon: "🚊", color: "#a855f7" },
    { icon: "🚐", color: "#22c55e" },
  ];

  // 🔥 Repeat MANY TIMES (fills any screen size)
  const loop = [...icons, ...icons, ...icons, ...icons];

  return (
    <div className="transport-divider">
      <div className="transport-track">

        {loop.map((item, i) => (
          <span
            key={i}
            className="transport-icon"
            style={{ "--glow": item.color }}
          >
            {item.icon}
          </span>
        ))}

      </div>
    </div>
  );
}