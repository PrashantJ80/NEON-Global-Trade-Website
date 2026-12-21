import Header from "./components/Header";
import Services from "./components/Services";
import About from './components/About';
import Products from "./components/Product";
import Procurement from "./components/Procurement";
import WhyChoose from "./components/WhyChoose.jsx";
import Documentation from "./components/Documentation";
import Customs from "./components/Custom";
import QualityAssurance from "./components/QualityAssurance";
import Logistics from "./components/Logistics";
import TradeProcess from "./components/TradeProcess";
import Warehousing from "./components/Warehousing";
import GlobalNetwork from "./components/GlobalNetwork";
import WhyBusinesses from "./components/WhyBusinesses";
import Trusted from "./components/Trusted";
import Footer from "./components/footer";
import { Contact } from "lucide-react";


function App() {
  return (
    <>
      {/* Navbar */}
      <Header />

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">
          <p className="tagline">
            CONNECTING BUSINESSES WORLDWIDE
          </p>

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
            <button className="outline-btn">
              Contact Us
            </button>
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
            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <select defaultValue="" required>
              <option value="" disabled>
                Select Service
              </option>
              <option>Export</option>
              <option>Import</option>
              <option>Logistics</option>
            </select>

            <button type="submit">
              Submit Enquiry
            </button>
          </form>
        </div>

      </section>
      
      <About />
      <Products/>
      <Procurement/>
      <WhyChoose />
      <Documentation/>
      <Customs/>
      <QualityAssurance />
      <Logistics />
      <TradeProcess />
      <Warehousing />
      <GlobalNetwork />
      <WhyBusinesses />
      <Trusted />
      <Contact />
      <Services />
      <Footer />
    </>
  );
}

export default App;
