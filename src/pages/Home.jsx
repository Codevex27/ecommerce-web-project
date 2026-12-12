import ProductCard from "../components/ProductCard";
import { getProducts } from "../data/products";

export default function Home(){
    const products = getProducts();
    return(
        <div className="page">
            <div className="home-hero"> 
                <h1 className="home-title">Welcome to ShopMore</h1>
                <p className="home-subtitle">Discover amazing products at great prices</p>
            </div>
            <div className="container">
                <h2 className="page-title">Our products</h2>
                <div className="products-grid">
                    {products.map((product) => (
                        < ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    )
}