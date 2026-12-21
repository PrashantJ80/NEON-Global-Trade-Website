import "./Logistics.css";
import {
  PackageSearch,
  Users,
  ShoppingCart,
  FileText,
  Scale,
  Ship,
  Warehouse,
  Truck,
} from "lucide-react";

const steps = [
  {
    title: "Product Sourcing",
    description: "Identifying products according to business requirements.",
    icon: PackageSearch,
  },
  {
    title: "Supplier Coordination",
    description: "Coordinating with suppliers to manage product requirements.",
    icon: Users,
  },
  {
    title: "Purchase Management",
    description: "Managing purchase activities and order coordination.",
    icon: ShoppingCart,
  },
  {
    title: "Export Documentation",
    description: "Preparing and coordinating necessary export documents.",
    icon: FileText,
  },
  {
    title: "Customs Coordination",
    description: "Supporting customs clearance and trade compliance processes.",
    icon: Scale,
  },
  {
    title: "International Shipping",
    description: "Coordinating international transportation of goods.",
    icon: Ship,
  },
  {
    title: "Warehousing",
    description: "Coordinating cargo storage and warehouse operations.",
    icon: Warehouse,
  },
  {
    title: "Final Delivery Coordination",
    description: "Coordinating the final delivery of goods to their destination.",
    icon: Truck,
  },
];

function Logistics() {
  return (
    <section className="logistics" id="logistics">
      <h2>End-to-End Logistics Supply Chain Operations</h2>

      <p className="logistics-subtitle">
        Connecting every stage of the supply chain through coordinated
        global trade operations.
      </p>

      <ol className="logistics-container">
        {steps.map((step, index) => (
          <li className="logistics-card" key={step.title}>
            <div className="logistics-icon">
              <step.icon size={32} aria-hidden="true" />
            </div>

            <span className="step-number">
              STEP {String(index + 1).padStart(2, "0")}
            </span>

            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Logistics;