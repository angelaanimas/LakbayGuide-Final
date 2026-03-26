// Contact.jsx
import "./Contact.css";

export default function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = e.target.subject.value;
    const message = e.target.message.value;

    window.location.href =
      `mailto:jelaianimas01@gmail.com?subject=${subject}&body=${message}`;
  };

  return (
    <div className="page contact-page">

      <div className="container">

        <h1>Contact Us</h1>

        <form onSubmit={handleSubmit} className="contact-form">

          <input name="subject" placeholder="Subject" required />
          <textarea name="message" placeholder="Your message..." required />

          <button type="submit">Send Message</button>

        </form>

      </div>

    </div>
  );
}