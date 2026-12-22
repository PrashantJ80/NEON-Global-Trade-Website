import "./Trusted.css";
import { ShieldCheck, Globe, MessageCircle, Handshake } from "lucide-react";

function Trusted() {
  const values = [
    {
      title: "Transparent Communication",
      description:
        "Clear communication throughout business enquiries and coordination.",
      icon: MessageCircle,
    },
    {
      title: "Global Business Connections",
      description:
        "Supporting connections between international buyers and suppliers.",
      icon: Globe,
    },
    {
      title: "Professional Coordination",
      description:
        "Organized coordination across sourcing, documentation and logistics.",
      icon: Handshake,
    },
    {
      title: "Quality-Focused Approach",
      description:
        "Attention to product specifications and quality requirements.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="trusted" id="trusted">
      <h2>Building Trust Through Global Trade</h2>

      <p className="trusted-subtitle">
        We believe strong business relationships begin with transparency,
        communication and professional coordination.
      </p>

      <div className="trusted-container">
        {values.map((item, index) => (
          <div className="trusted-card" key={index}>
            <item.icon size={40} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <div className="trusted-bottom">
        <h3>Your Business Relationship Starts Here</h3>
        <p>
          Have an import, export or partnership enquiry? Connect with Neon to
          discuss your requirements.
        </p>
        <a href="#contact" className="trusted-btn">
          Connect With Us
        </a>
      </div>

      <div className="trusted-reviews">
        <h3>Client Testimonials & Partner Feedback</h3>
        <p>Verified reviews will be published here once available.</p>
        <a href="#contact" className="trusted-btn">
          Share Your Experience
        </a>
      </div>
    </section>
  );
}

export default Trusted;
