import { useRef } from "react";
import "./Featured.css";

export default function Featured() {
  const data = [
    "MOA",
    "Intramuros",
    "Rizal Park",
    "National Museum",
    "Cubao",
  ];

  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    const scrollAmount = 220; // width of card + gap (~200 + 20)

    if (direction === "left") {
      scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="section">
      <div className="container">
        <h2 className="center">Featured Destinations</h2>

        <div className="featured-wrapper">
          <button
            className="scroll-btn left"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
          >
            ‹
          </button>

          <div className="featured-scroll" ref={scrollRef}>
            {data.map((item, i) => (
              <div className="dest-card-wrapper" key={i}>
                <div className="dest-card">
                  <div className="dest-img"></div>
                  <h3>{item}</h3>
                  <p>Most liked route</p>
                </div>
              </div>
            ))}
          </div>

          <button
            className="scroll-btn right"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}