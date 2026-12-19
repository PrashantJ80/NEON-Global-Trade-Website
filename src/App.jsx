
function App() {
  return (
    <>
      {/* Navbar */}
      <header className="navbar">
        <h2 className="logo">NEON<span>.</span></h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="quote-btn">Get a Quote</button>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">
          <p className="tagline">CONNECTING BUSINESSES WORLDWIDE</p>

          <h1>
            Global Trade.
            <br />
            <span>Infinite Possibilities.</span>
          </h1>

          <p className="hero-description">
            Your trusted partner for international export,
            import and logistics solutions. We connect
            businesses to opportunities worldwide.
          </p>

          <div className="hero-buttons">
            <button>Explore Services</button>
            <button className="outline-btn">Contact Us</button>
          </div>

          <div className="hero-highlights">
            <div>
              <h3>EXPORT</h3>
              <p>Global Markets</p>
            </div>

            <div>
              <h3>IMPORT</h3>
              <p>Global Sourcing</p>
            </div>

            <div>
              <h3>LOGISTICS</h3>
              <p>Supply Chain</p>
            </div>
          </div>
        </div>

        {/* Enquiry Panel */}
        <div className="enquiry-card">
          <h2>Global Trade Enquiry</h2>
          <p>Tell us what your business needs.</p>

          <form>
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Email Address" />

            <select defaultValue="">
              <option value="" disabled>Select Service</option>
              <option>Export</option>
              <option>Import</option>
              <option>Logistics</option>
            </select>

            <button type="submit">Submit Enquiry</button>
          </form>
        </div>

      </section>
    </>
  );
}

export default App;
