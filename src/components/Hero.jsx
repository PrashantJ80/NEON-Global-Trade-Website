import { useState, useEffect } from "react";
import { Ship, Plane, Truck } from "lucide-react";
import "./Hero.css";

const CONTACT_EMAIL = "your-email@example.com"; // put your real email
const slides = ["/slide1.jpg", "/slide2.jpg", "/slide3.jpg"];
const overlay =
  "linear-gradient(135deg, rgba(194,65,12,0.92), rgba(234,88,12,0.7))";

const modes = [
  { id: "sea", label: "Sea", icon: Ship },
  { id: "air", label: "Air", icon: Plane },
  { id: "land", label: "Land", icon: Truck },
];

const highlights = ["Export", "Import", "Logistics"];

function Hero() {
  const [mode, setMode] = useState("sea");
  const [sent, setSent] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setSlide((s) => (s + 1) % slides.length),
      5000
    );
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const body = `Mode: ${mode}\nFrom: ${data.origin}\nTo: ${data.destination}\nCargo: ${data.cargo}\nEmail: ${data.email}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Shipment Enquiry"
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section
      className="hero"
      id="home"
      style={{ backgroundImage: `${overlay}, url(${slides[slide]})` }}
    >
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

        <form id="enquiry" className="enquiry-card" onSubmit={handleSubmit}>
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

          <input name="origin" required placeholder="Origin country" />
          <input name="destination" required placeholder="Destination country" />
          <input name="cargo" required placeholder="Cargo type" />
          <input name="email" required type="email" placeholder="Business email" />

          <button className="btn btn-orange" type="submit">
            Get Quote
          </button>

          {sent && (
            <p className="form-success">
              Your email app should open. Press send to submit your enquiry.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Hero;