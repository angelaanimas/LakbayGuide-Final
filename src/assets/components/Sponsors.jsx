import "./Sponsors.css";
export default function Sponsors() {
  return (
    <section className="section sponsors-section">

      <div className="container center">

        <h2>OUR SPONSORS</h2>

        <div className="sponsors-row">

          {/* SPONSOR */}
          <div className="sponsors-card sponsors-blob bounce">

            <div className="sponsors-img">
              BSU
            </div>

            <h3>Bulacan State University</h3>
            <p>Official Academic Partner</p>

          </div>

          {/* AD */}
          <div className="sponsors-card sponsors-tilt bounce">

            <div className="sponsors-img sponsors-plus">
              +
            </div>

            <h3>Your AD Here</h3>
            <p>Advertise with us</p>

          </div>

        </div>

      </div>

    </section>
  );
}