import { useState } from "react";
import { Ship, Plane, Truck } from "lucide-react";
import "./Hero.css";

const modes = [
  { id: "sea", label: "Sea", icon: Ship },
  { id: "air", label: "Air", icon: Plane },
  { id: "land", label: "Land", icon: Truck },
];

const highlights = ["Export", "Import", "Logistics"];

function Hero() {
  const [mode, setMode] = useState("sea");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true); // later: send data to your backend
  };

  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-content">
          <p className="hero-eyebrow">NEON Global Trade</p>
          <h1>Connecting Your Business to Global Markets</h1>
          <p className="hero-text">
            Export, import and logistics solutions with reliable
            sourcing, documentation and delivery coordination.
          </p>

          <ul className="hero-highlights">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="hero-actions">
            <a className="btn btn-white" href="#enquiry">Request a Quote</a>
            <a className="btn btn-outline" href="#services">Explore Services</a>
          </div>
        </div>

        <form className="enquiry-card" onSubmit={handleSubmit}>
          <h2>Shipment Enquiry</h2>

          <div className="mode-tabs">
            {modes.map(({ id, label, icon: Icon }) => (
              <button
                type="button"
                key={id}
                className={mode === id ? "tab active" : "tab"}
                onClick={() => setMode(id)}
              >
                <Icon size={18} /> {label}
              </button>
            ))}
          </div>

          <input required placeholder="Origin country" />
          <input required placeholder="Destination country" />
          <input required placeholder="Cargo type" />
          <input required type="email" placeholder="Business email" />

          <button className="btn btn-orange" type="submit">
            Get Quote
          </button>

          {sent && (
            <p className="form-success">
              Thank you. Our team will contact you shortly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Hero;