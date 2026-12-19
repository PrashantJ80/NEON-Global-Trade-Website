
import './Services.css';


function Services(){

    const services = [
        {
            title: "Sea Freight",
            description: "Reliable international shipping through major sea routes."
        },
        {
            title: "Air Freight",
            description: "Fast and secure air cargo transportation."
        },
        {
            title: "Land Transportation",
            description: "Efficient road transportation for your goods."
        },
        {
            title: "Warehouse & Distribution",
            description: "Safe storage and efficient distribution."
        },
        {
            title:"Customs Clearance",
            description: "Smooth import and export customs coordination."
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
            </div>
          ))}
        </div>
      </div>
    </section>

    )
}


export default Services;    
