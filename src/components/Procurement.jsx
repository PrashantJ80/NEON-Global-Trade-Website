
import "./Procurement.css";
function Procurement() {

    const services = [
    {
        title: "Global Supplier Sourcing",
        description: "Finding suitable suppliers from global markets."
    },
    {
        title: "Product Procurement",
        description: "Sourcing products according to business requirements."
    },
    {
        title: "Supplier Identification",
        description: "Identifying potential suppliers for businesses."
    },
    {
        title: "Price Negotiation Support",
        description: "Supporting businesses in price negotiations."
    },
    {
        title: "Purchase Coordination",
        description: "Coordinating purchase activities with suppliers."
    },
    {
        title: "Bulk Order Procurement",
        description: "Managing procurement requirements for bulk orders."
    }
];

    return(
        <section className="procurement" id="procurement">
            <h2>Procurement Solutions</h2>

            <div className="procurement-container">
                {services.map((service, index) => (
                    <div key={index} className="service-card">
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        
                    </div>
                ))

                }

            </div>

        </section>

    )
}

export default Procurement;