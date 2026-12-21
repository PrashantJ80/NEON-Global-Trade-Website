import './About.css';

const ABOUT_IMAGE = {
  src: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=80',
  alt: 'International shipping containers',
};

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-heading">
      <div className="about-content">
        <div className="about-text">
          <span className="subtitle">ABOUT NEON</span>

          <h2 id="about-heading">
            Connecting Businesses{' '}
            <span>Across The Globe</span>
          </h2>

          <p>
            NEON is focused on connecting global businesses through reliable
            export, import and logistics solutions. We aim to simplify
            international trade with professional coordination and
            customer-focused services.
          </p>

          <a className="about-btn" href="#services">
            See What We Do
          </a>
        </div>

        <div className="about-image">
          <img
            src={ABOUT_IMAGE.src}
            alt={ABOUT_IMAGE.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

export default About;