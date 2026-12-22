import "./Product.css";
import { Wheat, Factory, Shirt, Cpu, Boxes, ShoppingBag, PackagePlus } from "lucide-react";

const products = [
  {
    title: "Agricultural Products",
    description: "Global sourcing and supply of quality agricultural products.",
    icon: Wheat,
  },
  {
    title: "Industrial Machinery",
    description: "Sourcing and supply of industrial machinery and equipment for businesses.",
    icon: Factory,
  },
  {
    title: "Textiles & Garments",
    description: "Sourcing fabrics, apparel and home textiles.",
    icon: Shirt,
  },
  {
    title: "Electronics & Electrical Products",
    description: "Sourcing electronic components, electrical equipment and related products.",
    icon: Cpu,
  },
  {
    title: "Raw Materials",
    description: "Supplying essential raw materials for industrial and manufacturing needs.",
    icon: Boxes,
  },
  {
    title: "Consumer Goods",
    description: "Facilitating global trade of everyday consumer products.",
    icon: ShoppingBag,
  },
  {
    title: "Additional Categories",
    description: "Tell us about other products your business needs.",
    icon: PackagePlus,
  },
];

function Products() {
  return (
    <section className="products" id="products">
      <h2>Explore Our Global Product Portfolio</h2>

      <div className="products-container">
        {products.map((product) => (
          <div key={product.title} className="product-card">
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <product.icon size={40} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;