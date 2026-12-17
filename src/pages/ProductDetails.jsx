import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById, getProducts } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import Stars from "../components/Stars";

const RELATED_PAGE_SIZE = 4;

export default function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState();
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
        setQuantity(1);
        setRelatedCount(RELATED_PAGE_SIZE);
    }, [id]);

    useEffect(() => {
        const foundProduct = getProductById(id);

        if (!foundProduct) {
            navigate("/");
            return;
        }

        setProduct(foundProduct);
    }, [id, navigate]);

    const [relatedCount, setRelatedCount] = useState(RELATED_PAGE_SIZE);

    if (!product) {
        return <h1>...loading</h1>;
    }

    function handleQuantityChange(e) {
        const value = e.target.value;

        if (value === "") {
            setQuantity("");
            return;
        }

        const number = Math.floor(Number(value));
        if (number < 1) return;

        setQuantity(Math.min(number, product.stock));
    }

    function getQuantity() {
        return Number(quantity) || 1;
    }

    function handleAddToCart() {
        addToCart(product.id, getQuantity());
    }

    function handleBuyNow() {
        addToCart(product.id, getQuantity());
        navigate("/checkout");
    }

    const allRelated = getProducts().filter(
    (p) => p.category === product.category && p.id !== product.id
    );
    const relatedProducts = allRelated.slice(0, relatedCount);
    const hasMoreRelated = relatedCount < allRelated.length;


    return (
        <div className="page">
            <div className="container">
                <div className="product-detail">
                    <div className="product-detail-image">
                        <img src={product.image} alt={product.name} />
                    </div>

                    <div className="product-detail-content">
                        <h1 className="product-detail-name">{product.name}</h1>
                        <Stars rating={product.rating} />
                        <p className="product-detail-category">{product.category}</p>
                        <p className="product-detail-price">₦{product.price.toLocaleString()}</p>
                        <p className="product-detail-description">{product.description}</p>

                        {/* NEW: quantity selector, above the buttons */}
                        <div className="detail-quantity">
                            <label className="form-label" htmlFor="quantity">Quantity</label>
                            <div className="quantity-controls">
                                <button
                                    className="quantity-btn"
                                    onClick={() => setQuantity(Math.max(1, getQuantity() - 1))}
                                >
                                    −
                                </button>
                                <input
                                    id="quantity"
                                    className="quantity-input"
                                    type="number"
                                    min="1"
                                    max={product.stock}
                                    value={quantity}
                                    onChange={handleQuantityChange}
                                    onBlur={() => setQuantity(getQuantity())}
                                />
                                <button
                                    className="quantity-btn"
                                    onClick={() => setQuantity(Math.min(product.stock, getQuantity() + 1))}
                                >
                                    +
                                </button>
                            </div>
                            <p className="stock-note">{product.stock} in stock</p>
                        </div>

                        {/* the two action buttons */}
                        <div className="product-detail-actions">
                            <button className="btn btn-secondary" onClick={handleAddToCart}>
                                Add to Cart
                            </button>
                            <button className="btn btn-primary" onClick={handleBuyNow}>
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>

                {allRelated.length > 0 && (
                    <section className="related-section">
                        <h2 className="related-title">You may also like</h2>
                        <div className="products-grid">
                            {relatedProducts.map((item) => (
                                <ProductCard key={item.id} product={item} />
                            ))}
                        </div>

                        {hasMoreRelated && (
                            <div className="load-more-wrap">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setRelatedCount((count) => count + RELATED_PAGE_SIZE)}
                                >
                                    Load More
                                </button>
                            </div>
                        )}
                    </section>
                )}
                
            </div>
        </div>
    );
}