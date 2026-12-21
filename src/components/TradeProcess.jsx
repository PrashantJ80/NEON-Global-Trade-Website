
import "./TradeProcess.css";
import {
  MessageSquare,
  ClipboardList,
  Users,
  FileText,
  Ship,
  PackageCheck
} from "lucide-react";

function TradeProcess() {
  const steps = [
    {
      title: "Submit Business Enquiry",
      description: "Contact us with your import or export business enquiry.",
      icon: MessageSquare
    },
    {
      title: "Share Product Requirements",
      description: "Share product details, quantity and other requirements.",
      icon: ClipboardList
    },
    {
      title: "Supplier / Buyer Coordination",
      description: "Coordinate with suitable buyers or suppliers.",
      icon: Users
    },
    {
      title: "Quotation & Confirmation",
      description: "Review quotations and confirm the business requirements.",
      icon: FileText
    },
    {
      title: "Documentation & Shipment",
      description: "Coordinate trade documentation and shipment activities.",
      icon: Ship
    },
    {
      title: "Delivery & Business Follow-up",
      description: "Coordinate delivery and follow up on business requirements.",
      icon: PackageCheck
    }
  ];

  return (
    <section className="trade-process" id="trade-process">
      <h2>How Global Trade Works</h2>

      <p className="trade-subtitle">
        A simple step-by-step process for international trade operations.
      </p>

      <div className="trade-timeline">
        {steps.map((step, index) => (
          <div className="trade-step" key={index}>
            <div className="trade-icon">
              <step.icon size={30} />
            </div>

            <span className="trade-number">
              0{index + 1}
            </span>

            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TradeProcess;
