
import './Documentation.css';
import {
    FileText,
    ClipboardList,
    Award,
    Ship,
    FileCheck,
    BookOpen
} from 'lucide-react';

function Documentation() {

    const documents = [
        {
            title: "Commercial Invoice",
            description: "Details of products, quantities, prices and transaction information.",
            icon: FileText
        },
        {
            title: "Packing List",
            description: "Information about shipment packaging, weight and product details.",
            icon: ClipboardList
        },
        {
            title: "Certificate of Origin",
            description: "Documentation identifying the country where goods originate.",
            icon: Award
        },
        {
            title: "Bill of Lading / Airway Bill",
            description: "Transport documents used for international cargo shipments.",
            icon: Ship
        },
        {
            title: "Export and Import Documentation",
            description: "Supporting documents required for international trade activities.",
            icon: FileCheck
        },
        {
            title: "Trade Documentation Guidance",
            description: "Guidance on applicable documentation for import and export processes.",
            icon: BookOpen
        }
    ];

    return (
        <section className="documentation" id="documentation">
            <h2>Documentation & Compliance</h2>
            <p className="documentation-subtitle">
                Supporting smooth international trade through proper documentation.
            </p>

            <div className="documentation-container">
                {documents.map((document, index) => (
                    <div className="document-card" key={index}>
                        <document.icon size={40} />
                        <h3>{document.title}</h3>
                        <p>{document.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Documentation;
