import "./Hero.css";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="section-lg home-hero-wrapper dots">

      {/* DECOR */}
      <div className="decor circle-yellow"></div>
      <div className="decor circle-blue"></div>

      <div className="container home-hero">

        {/* TEXT */}
        <div className="home-hero-text pop">

          <div className="badge">COMMUTE MADE SIMPLE</div>

          <h1>NAVIGATE MANILA WITHOUT CONFUSION</h1>

          <p>
            Step-by-step commuting guides using jeepneys, MRT, buses,
            and real-world routes.
          </p>



<Link to="/community" className="btn bounce">
  Explore Community Tips
</Link>

        </div>

        {/* IMAGE */}
        <div className="home-hero-img shadow-pop pop">

          <div className="home-img-box">
            <img 
              src="https://images.unsplash.com/photo-1706477003295-0d30152d0ccd?q=80&w=1632&auto=format&fit=crop"
              alt="Manila commute"
              className="home-hero-real-img"
            />
          </div>

        </div>

      </div>

    </section>
  );
}