import "./Testimonials.css";

export default function Testimonials() {
  return (
    <section className="section testimonials-section">

      <div className="container">

        <h2 className="center">WHAT USERS SAY</h2>

        <div className="testimonials-grid">

          <div className="testimonials-card bounce">
            <p>“LakbayGuide made commuting in Manila so much easier.”</p>
            <h4>- Student Commuter</h4>
          </div>

          <div className="testimonials-card bounce">
            <p>“Community tips feel like real locals guiding you.”</p>
            <h4>- Daily Worker</h4>
          </div>

          <div className="testimonials-card bounce">
            <p>“Simple, fast, and accurate.”</p>
            <h4>- First-time Traveler</h4>
          </div>

        </div>

      </div>

    </section>
  );
}