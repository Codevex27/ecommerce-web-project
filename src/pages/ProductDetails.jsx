import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById, getProducts } from "../data/products";
import { useCart }  from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import Stars from "../components/Stars";


export default function ProductDetails(){
    const { id } = useParams();
    const [product, setProduct] = useState();
    const { addToCart, cartItems } = useCart();
    const navigate = useNavigate();
        

    useEffect(() => {
        const  foundProduct = getProductById(id);

        if(!foundProduct){
            Navigate("/");
            return;
        }

        setProduct(foundProduct);
    }, [id]);
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
    return <h1>...loading</h1>;
    }

    const relatedProducts = getProducts()
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
    
    const productInCart = cartItems.find((item) => item.id === product.id);
    const productQuantityLabel = productInCart ? `(${productInCart.quantity})` : "";

    function handleBuyNow() {
        const alreadyInCart = cartItems.some((item) => item.id === product.id);

        if (!alreadyInCart) {
            addToCart(product.id);
        }

        navigate("/checkout");
    }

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
                        <div className="product-detail-actions">
                            <button className="btn btn-secondary" onClick={() => addToCart(product.id)}>
                                Add to Cart
                            </button>
                            <button className="btn btn-primary" onClick={handleBuyNow}>
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>
                {relatedProducts.length > 0 && (
                    <section className="related-section">
                        <h2 className="related-title">You may also like</h2>
                        <div className="products-grid">
                            {relatedProducts.map((item) => (
                                <ProductCard key={item.id} product={item} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
        
    );
}