import { Link } from "react-router-dom";
import { getProducts } from "../data/products";

function ProductCard({products}) {
  return (
    <div className="product-card" key={products.id}>
      <img src={products.image} className="product-card-image" />
      <div className="product-card-content">
        <h3 className="product-card-name">{products.name}</h3>
        <p className="product-card-price">${products.price}</p>
        <div className="product-card-actions">
          <Link className="btn btn-secondary">View Details</Link>
          <button className="btn btn-primary">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
