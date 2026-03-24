import "./Hero.css";

export default function Hero() {
  return (
    <section className="section-lg hero-wrapper dots">

      {/* DECOR */}
      <div className="decor circle-yellow"></div>
      <div className="decor circle-blue"></div>

      <div className="container hero">

        {/* TEXT */}
        <div className="hero-text pop">

          <div className="badge">COMMUTE MADE SIMPLE</div>

          <h1>NAVIGATE MANILA WITHOUT CONFUSION</h1>

          <p>
            Step-by-step commuting guides using jeepneys, MRT, buses,
            and real-world routes.
          </p>

          <button className="btn bounce">
            Explore Routes
          </button>

        </div>

        {/* IMAGE */}
        <div className="hero-img shadow-pop pop">

          <div className="img-box">
            <img 
              src="https://images.unsplash.com/photo-1706477003295-0d30152d0ccd?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Manila commute"
              className="hero-real-img"
            />
          </div>

        </div>

        <div className="hero-accent"></div>
          
      </div>
    </section>
  );
}