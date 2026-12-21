
import "./Warehousing.css";
import {
  Warehouse,
  Boxes,
  Package,
  Truck,
  MapPin
} from "lucide-react";

function Warehousing() {
  const services = [
    {
      title: "Warehouse Coordination",
      description: "Coordinating warehouse operations for efficient goods handling.",
      icon: Warehouse
    },
    {
      title: "Inventory Handling",
      description: "Supporting inventory organization and stock management.",
      icon: Boxes
    },
    {
      title: "Cargo Storage",
      description: "Coordinating safe storage of goods before distribution.",
      icon: Package
    },
    {
      title: "Distribution Management",
      description: "Managing the coordination of goods distribution.",
      icon: Truck
    },
    {
      title: "Shipment Tracking Coordination",
      description: "Coordinating shipment updates throughout transportation.",
      icon: MapPin
    }
  ];

  return (
    <section className="warehousing" id="warehousing">
      <h2>Warehousing & Distribution</h2>

      <p className="warehousing-subtitle">
        Efficient coordination of storage, inventory and goods distribution.
      </p>

      <div className="warehousing-container">
        {services.map((service, index) => (
          <div className="warehousing-card" key={index}>
            <service.icon size={40} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Warehousing;
