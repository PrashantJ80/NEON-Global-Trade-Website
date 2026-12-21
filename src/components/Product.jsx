import './Product.css';
import {
  Wheat,
  Factory,
  Shirt,
  Cpu,
  Boxes,
  ShoppingBag
} from 'lucide-react';

function Products() {

    const products = [
        {
            title: "Agriculture Product",
            description: "Global sourcing and supply of quality agricultural products.",
            icon:Wheat
        },
        {
            title: "Indistrial Machinary",
            description: "Sourcing and supply of industrial machinery and equipment for businesses",
            icon:Factory
        },
        {
            title: "Electronics & Electrical Products",
            description: "Sourcing electronic components, electrical equipment and related products",
            icon:Cpu
        },
        {
            title:"Raw Materials",
            description:"Supplying essential raw materials for various industrial and manufacturing needs.",
            icon:ShoppingBag
        },
        {
            title: "Consumer Goods",
            description: "Facilitating global trade of everyday consumer products across different markets.",
            icon: Boxes
        }
    ]

    return(
        <section className="products" id="products">
            <h2>Our Global Portfolio</h2>

            <div className="products-container">
                
                  {products.map((product, index) => (
                <div key={index} className="product-card">
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>
                    <product.icon size={40} />
                </div>
            ))
        }
                
                
                 </div>
        </section>

      

    );
}

export default Products;