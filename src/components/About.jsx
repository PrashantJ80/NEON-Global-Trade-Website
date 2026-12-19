
import './About.css';

function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">

        <div className="about-text">
          <span className="subtitle">ABOUT NEON</span>

          <h2>
            Connecting Businesses
            <span> Across The Globe</span>
          </h2>

          <p>
            NEON is focused on connecting global businesses
            through reliable export, import and logistics
            solutions. We aim to simplify international trade
            with professional coordination and customer-focused
            services.
          </p>

          <a className="about-btn" href="#services">
            See What We Do
          </a>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738"
            alt="International shipping containers"
          />
        </div>

      </div>
    </section>
  );
}

export default About;
