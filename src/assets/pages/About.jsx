// About.jsx
import "./About.css";
import Footer from "./home/Footer.jsx";
import { useEffect } from "react";

export default function About() {

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    }, { threshold: 0.2 });

    elements.forEach(el => observer.observe(el));
  }, []);

  return (
    <div className="page about-page">

      <div className="about-content container">

        {/* HERO */}
        <section className="about-hero reveal">
          <h1>About LakbayGuide</h1>
          <p>
          LakbayGuide is a commuter-focused navigation platform designed to help
          Filipinos travel around Metro Manila without confusion. By providing
          step-by-step commuting guides, fare estimates, and real-world route
          options, we simplify everyday travel for students, workers, and tourists.
          </p>
        </section>

        {/* GRID */}
        <section className="about-grid reveal">

          <div className="about-card formal">
            <h2>What We Solve</h2>
            <ul>
              <li>Unclear commuting routes</li>
              <li>Confusing transfers</li>
              <li>Wasted time and fare</li>
            </ul>
          </div>

          <div className="about-card formal">
            <h2>Our Solution</h2>
            <ul>
              <li>Step-by-step commute guides</li>
              <li>Fare estimates</li>
              <li>Community-based updates</li>
            </ul>
          </div>

        </section>

        {/* TEAM */}
        <section className="team-section reveal">

          <h2 className="team-title">Meet the Team</h2>

          {/* HACKER */}
          <div className="team-top">
            <div className="team-card highlight hacker">

              <div className="sticker"></div>
              
              <div className="team-img">
                <img 
              src="https://images.unsplash.com/photo-1612537466268-95f581c810ca?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzR8fGNhdCUyMHNpYW1lc2V8ZW58MHx8MHx8fDA%3D"
              alt="Angela Animas"
              className="team-img"
            />
              </div>

                

              <h3>Angela Animas</h3>
              <p className="role">Hacker</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

              {/* ✅ CONTACT INFO */}
              <p className="contact">
                0912-345-6789 | 
                <a href="mailto:angela@email.com"> angela@email.com</a>
              </p>

            </div>
          </div>

          {/* GRID */}
          <div className="team-grid">

            <div className="team-card hipster">
              <div className="sticker"></div>
              <div className="team-img">
              <img 
              src="https://images.unsplash.com/photo-1511275539165-cc46b1ee89bf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTZ8fGNhdHxlbnwwfHwwfHx8MA%3D%3D"
              alt="Heaven Custodio"
              className="hero-real-img"
            />
              </div>

              <h3>Heaven Custodio</h3>
              <p className="role">Hipster</p>
              <p>Lorem ipsum dolor sit amet.</p>
              <p className="contact">
                0912-111-1111 | 
                <a href="mailto:heaven@email.com"> heaven@email.com</a>
              </p>
            </div>

            <div className="team-card hustler">
              <div className="sticker"></div>
              <div className="team-img">
                                <img 
              src="https://images.unsplash.com/photo-1626602411112-10742f9a3ab8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fGNhdHxlbnwwfHwwfHx8MA%3D%3D"
              alt="Erick Nito"
              className="hero-real-img"
            />
              </div>

              <h3>Erick Nito</h3>
              <p className="role">Hustler</p>
              <p>Lorem ipsum dolor sit amet.</p>
              <p className="contact">
                0912-222-2222 | 
                <a href="mailto:erick@email.com"> erick@email.com</a>
              </p>
            </div>

            <div className="team-card hound">
              <div className="sticker"></div>
              <div className="team-img">
                
                <img 
              src="https://images.unsplash.com/photo-1547955922-26be0c1600c4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQyfHxjYXR8ZW58MHx8MHx8fDA%3D"
              alt="Ivan Batongbakal"
              className="hero-real-img"
            />

              </div>
              <h3>Ivan Batongbakal</h3>
              <p className="role">Hound</p>
              <p>Lorem ipsum dolor sit amet.</p>
              <p className="contact">
                0912-333-3333 | 
                <a href="mailto:ivan@email.com"> ivan@email.com</a>
              </p>
            </div>

          </div>

        </section>

      </div>

      <Footer />

    </div>
  );
}