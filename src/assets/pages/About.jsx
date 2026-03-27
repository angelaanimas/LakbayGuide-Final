import "./About.css";

export default function About() {
  const team = [
    {
      name: "Angela",
      role: "Developer",
      desc: "Core developer of Lakbay Guide. Focused on building intuitive and efficient commute experiences.",
      contact: "angela@email.com",
      img: "https://images.pexels.com/photos/36560419/pexels-photo-36560419.jpeg"
    },
    {
      name: "Heaven Custodio",
      role: "Hipster",
      desc: "Lorem ipsum dolor sit amet.",
      contact: "0912-111-1111 | heaven@email.com",
      img: "https://images.pexels.com/photos/3206572/pexels-photo-3206572.jpeg"
    },
    {
      name: "Erick Nito",
      role: "Hustler",
      desc: "Lorem ipsum dolor sit amet.",
      contact: "0912-222-2222 | erick@email.com",
      img: "https://images.pexels.com/photos/96938/pexels-photo-96938.jpeg"
    },
    {
      name: "Ivan Batongbakal",
      role: "Hound",
      desc: "Lorem ipsum dolor sit amet.",
      contact: "0912-333-3333 | ivan@email.com",
      img: "https://images.pexels.com/photos/2286016/pexels-photo-2286016.jpeg"
    }
  ];

  return (
    <div className="about-page">

      {/* ===== HEADER ===== */}
      <div className="about-header">
        <h1>About Lakbay Guide</h1>
        <p>
          Lakbay Guide helps commuters discover efficient routes, share insights,
          and navigate cities smarter through a collaborative community.
        </p>
      </div>

      {/* ===== SECTION ===== */}
      <div className="about-section">

        <div className="container center">
          <h2>Meet the Team</h2>
          <p>People behind Lakbay Guide 🚀</p>
        </div>

        <div className="container about-grid">

          {team.map((member, i) => (
            <div
              className="about-card pop"
              key={i}
              style={{ animationDelay: `${i * 0.15}s` }}
            >

              {/* ✅ IMAGE FROM URL */}
              <div className="about-img">
                <img src={member.img} alt={member.name} />
              </div>

              <div className="about-content">
                <h3>{member.name}</h3>
                <span>{member.role}</span>
                <p>{member.desc}</p>
                <small>{member.contact}</small>
              </div>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
}