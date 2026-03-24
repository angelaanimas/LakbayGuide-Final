import "./Pricing.css";
export default function Pricing() {
  return (
    <section className="section">
      <div className="container center">

        <h2>Pricing</h2>

        <div className="pricing-grid">
          {/* FREE */}
          <div className="pricing-card free">
            <h3>Free Plan</h3>
            <p>₱50 / month</p>
            <ul>
              <li className="check">Route guides</li>
              <li className="check">Community reviews</li>
              <li className="cross">With ads</li>
            </ul>
          </div>

          {/* PREMIUM */}
          <div className="pricing-card premium">
            <h3>Premium</h3>
            <p>₱99 / month</p>
            <ul>
              <li className="check">No ads</li>
              <li className="check">Faster suggestions</li>
              <li className="check">Priority routes</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}