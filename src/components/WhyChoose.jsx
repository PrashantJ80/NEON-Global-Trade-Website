
import './WhyChoose.css';
import {
    ShieldCheck,
    Globe,
    Package,
    Users,
    MessageCircle
} from 'lucide-react';

function WhyChoose() {

    const reasons = [
        {
            title: "Verified Supplier Information",
            description: "Access supplier information to support informed business decisions.",
            icon: ShieldCheck
        },
        {
            title: "Competitive Sourcing Opportunities",
            description: "Explore sourcing opportunities across different global markets.",
            icon: Globe
        },
        {
            title: "Multiple Product Categories",
            description: "Find products across a wide range of business categories.",
            icon: Package
        },
        {
            title: "Professional Supplier Coordination",
            description: "Coordinate business requirements and communication with suppliers.",
            icon: Users
        },
        {
            title: "Transparent Procurement Communication",
            description: "Maintain clear communication throughout the procurement process.",
            icon: MessageCircle
        }
    ];

    return (
        <section className="why-choose" id="why-choose">
            <h2>Why Choose Our Procurement Network?</h2>
            <p className="why-subtitle">
                Building better connections between global buyers and suppliers.
            </p>

            <div className="why-container">
                {reasons.map((reason, index) => (
                    <div className="why-card" key={index}>
                        <reason.icon size={40} />
                        <h3>{reason.title}</h3>
                        <p>{reason.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default WhyChoose;
