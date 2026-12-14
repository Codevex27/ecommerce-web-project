import { Link } from "react-router-dom";
 
export default function ProductCard({ product }) {
    return (
        <div className="product-card">
            <img
                src={product.image}
                alt={product.name}
                className="product-card-image"
            />
            <div className="product-card-content">
                <h3 className="product-card-name">{product.name}</h3>
                <span className="product-card-category">{product.category}</span>
                <p className="product-card-price">₦{product.price.toLocaleString()}</p>
                <div className="product-card-actions">
                    <Link to={`/product/${product.id}`} className="btn btn-secondary">
                        View Details
                    </Link>
                    <button className="btn btn-primary">Add to Cart</button>
                </div>
            </div>
        </div>
    )
}