import "./Footer.css";
import { Globe, MapPin, ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Information */}
        <div className="footer-about">
          <h2 className="footer-logo">
            <Globe size={28} /> NEON
          </h2>

          <p>
            Connecting businesses through global export, import,
            procurement and logistics solutions.
          </p>

          <div className="footer-socials">
            <p>Global Trade | Business Connections</p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#services">Services</a>
          <a href="#global-network">Global Network</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Our Services */}
        <div className="footer-links">
          <h3>Our Services</h3>
          <a href="#services">Sea Freight</a>
          <a href="#services">Air Freight</a>
          <a href="#procurement">Procurement</a>
          <a href="#customs">Customs Clearance</a>
          <a href="#warehousing">Warehousing</a>
        </div>

        {/* Contact Information */}
        <div className="footer-contact">
          <h3>Contact Information</h3>
          <p><MapPin size={18} /> Global Trade Operations</p>
          <p><a href="#contact">Send an Enquiry</a></p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} NEON. All Rights Reserved.</p>

        <a href="#home" className="back-to-top">
          Back to Top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;