
import './Services.css';
import { Ship, Plane, Truck, Warehouse, FileCheck } from "lucide-react";


function Services(){

    const services = [
        {
            title: "Sea Freight",
            description: "Reliable international shipping through major sea routes.",
            icon: Ship
            
        },
        {
            title: "Air Freight",
            description: "Fast and secure air cargo transportation.",
            icon: Plane
        },
        {
            title: "Land Transportation",
            description: "Efficient road transportation for your goods.",
            icon: Truck
        },
        {
            title: "Warehouse & Distribution",
            description: "Safe storage and efficient distribution.",
            icon: Warehouse
        },
        {
            title:"Customs Clearance",
            description: "Smooth import and export customs coordination.",
            icon: FileCheck
        }
    ];
    return(

         <section className="services" id="services">
      <div className="services-container">
        <h2>Our Comprehensive Services</h2>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <service.icon size={40} />
            </div>
          ))}
        </div>
      </div>
    </section>

    )
}


export default Services;    
