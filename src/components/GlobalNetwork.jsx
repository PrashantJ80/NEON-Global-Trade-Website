
import "./GlobalNetwork.css";
import {
  Globe,
  Factory,
  Handshake,
  MessageSquare,
  UserPlus
} from "lucide-react";

function GlobalNetwork() {
  const networks = [
    {
      title: "International Buyer Network",
      description:
        "Connecting businesses with international buyers across different markets.",
      icon: Globe
    },
    {
      title: "Global Supplier Network",
      description:
        "Building connections with suppliers across various product categories.",
      icon: Factory
    },
    {
      title: "Business Partnership Opportunities",
      description:
        "Exploring opportunities for long-term international business partnerships.",
      icon: Handshake
    },
    {
      title: "Buyer & Supplier Enquiry",
      description:
        "Helping buyers and suppliers communicate their business requirements.",
      icon: MessageSquare
    },
    {
      title: "Business Registration & Partnership",
      description:
        "Providing an opportunity to register interest in business partnerships.",
      icon: UserPlus
    }
  ];

  return (
    <section className="global-network" id="global-network">
      <h2>Global Buyers & Suppliers</h2>

      <p className="global-subtitle">
        Connecting buyers and suppliers to explore international trade
        opportunities.
      </p>

      <div className="global-container">
        {networks.map((item, index) => (
          <div className="global-card" key={index}>
            <div className="global-icon">
              <item.icon size={40} />
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <div className="global-cta">
        <h3>Let's Build Business Connections</h3>
        <p>
          Interested in working with us? Connect with our team to discuss
          business partnership opportunities.
        </p>
        <a href="#contact" className="global-btn">
          Become a Partner
        </a>
      </div>
    </section>
  );
}

export default GlobalNetwork;
