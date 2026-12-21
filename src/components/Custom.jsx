import {
  Ship,
  Scale,
  FileSearch,
  Calculator,
  ClipboardCheck,
} from "lucide-react";
import "./Custom.css";

const SERVICES = [
  {
    title: "Customs Clearance Coordination",
    description: "Coordination support for customs clearance processes.",
    Icon: Ship,
  },
  {
    title: "Import / Export Regulations",
    description: "Guidance on applicable import and export regulations.",
    Icon: Scale,
  },
  {
    title: "HS Code Classification Support",
    description: "Support in identifying appropriate product classification codes.",
    Icon: FileSearch,
  },
  {
    title: "Duties and Tax Information",
    description: "Information about applicable duties and taxes.",
    Icon: Calculator,
  },
  {
    title: "Trade Compliance Documentation",
    description: "Support with relevant trade compliance documents.",
    Icon: ClipboardCheck,
  },
];

function Customs() {
  return (
    <section className="customs" id="customs" aria-labelledby="customs-title">
      <h2 id="customs-title">Customs & Trade Compliance</h2>
      <p className="customs-subtitle">
        Supporting businesses with international trade requirements.
      </p>

      <div className="customs-container">
        {SERVICES.map(({ title, description, Icon }) => (
          <article className="customs-card" key={title}>
            <Icon size={40} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Customs;