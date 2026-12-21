import "./QualityAssurance.css";
import {
  SearchCheck,
  ShieldCheck,
  ClipboardCheck,
  PackageCheck,
  Eye,
  FileCheck
} from "lucide-react";

function QualityAssurance() {
  const services = [
    {
      title: "Product Inspection",
      description: "Checking products to ensure they meet required quality standards.",
      icon: SearchCheck
    },
    {
      title: "Supplier Quality Verification",
      description: "Verifying supplier quality processes and product standards.",
      icon: ShieldCheck
    },
    {
      title: "Product Specification Checks",
      description: "Checking product specifications against buyer requirements.",
      icon: ClipboardCheck
    },
    {
      title: "Packaging Standards",
      description: "Ensuring products are packed appropriately for transportation.",
      icon: PackageCheck
    },
    {
      title: "Pre-Shipment Inspection",
      description: "Coordinating inspections before goods are shipped.",
      icon: Eye
    },
    {
      title: "Quality Documentation",
      description: "Supporting the preparation of relevant quality documents.",
      icon: FileCheck
    }
  ];

  return (
    <section className="quality" id="quality">
      <h2>Quality Assurance</h2>
      <p className="quality-subtitle">
        Supporting product quality and inspection throughout the supply chain.
      </p>

      <div className="quality-container">
        {services.map((service, index) => (
          <div className="quality-card" key={index}>
            <service.icon size={40} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default QualityAssurance;