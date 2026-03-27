import "./Features.css";

export default function Features() {
  return (
    <section className="section features-section">

      <div className="container center">

        <h2>WHY USE LAKBAYGUIDE?</h2>

        <div className="features-grid">

          <div className="features-card bounce">
            <div className="features-icon">🗺️</div>
            <h3>Step-by-Step Routes</h3>
            <p>Clear commuting guides with real-world instructions.</p>
          </div>

          <div className="features-card bounce">
            <div className="features-icon">💬</div>
            <h3>Community Tips</h3>
            <p>Learn from real commuters and updated discussions.</p>
          </div>

          <div className="features-card bounce">
            <div className="features-icon">⚡</div>
            <h3>Fast & Simple</h3>
            <p>Quickly find routes without confusion or delays.</p>
          </div>

        </div>

      </div>

    </section>
  );
}