
import "./WhyBusinesses.css";
import {
  BriefcaseBusiness,
  Globe,
  ShieldCheck,
  MessageCircle,
  Users,
  Handshake
} from "lucide-react";

function WhyBusinesses() {
  const reasons = [
    {
      title: "Professional Business Approach",
      description:
        "A structured and professional approach to international trade requirements.",
      icon: BriefcaseBusiness
    },
    {
      title: "Global Trade Connectivity",
      description:
        "Connecting buyers, suppliers and businesses across global markets.",
      icon: Globe
    },
    {
      title: "Quality-Focused Operations",
      description:
        "Giving attention to product specifications, inspection and quality processes.",
      icon: ShieldCheck
    },
    {
      title: "Transparent Communication",
      description:
        "Clear communication and coordination throughout business activities.",
      icon: MessageCircle
    },
    {
      title: "Customer-Oriented Solutions",
      description:
        "Understanding business requirements and supporting suitable solutions.",
      icon: Users
    },
    {
      title: "Reliable Business Coordination",
      description:
        "Coordinating sourcing, documentation and logistics activities.",
      icon: Handshake
    }
  ];

  return (
    <section className="why-businesses" id="why-businesses">
      <h2>Why Businesses Choose Neon</h2>

      <p className="why-businesses-subtitle">
        A professional approach to global trade and business coordination.
      </p>

      <div className="why-businesses-container">
        {reasons.map((reason, index) => (
          <div className="why-businesses-card" key={index}>
            <reason.icon size={40} />
            <h3>{reason.title}</h3>
            <p>{reason.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyBusinesses;
