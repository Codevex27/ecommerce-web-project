import { useState } from "react";
import { getProducts } from "../data/products";
import ProductCard from "../components/ProductCard";

const PAGE_SIZE = 8;

export default function Home() {
    const products = getProducts();
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("default");
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

    const categories = ["All", ...new Set(products.map((p) => p.category))];

    const filtered = products.filter((p) => {
        const matchesCategory = category === "All" || p.category === category;
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered].sort((a, b) => {
        if (sort === "price-low") return a.price - b.price;
        if (sort === "price-high") return b.price - a.price;
        if (sort === "name") return a.name.localeCompare(b.name);
        if (sort === "rating") return b.rating - a.rating;
        return 0;
    });

    const visibleProducts = sorted.slice(0, visibleCount);
    const hasMore = visibleCount < sorted.length;

    return (
        <div className="page">
            <div className="home-hero">
                <h1 className="home-title">Welcome to ShopMore</h1>
                <p className="home-subtitle">Discover amazing products at great prices</p>
                <a href="#products" className="btn btn-hero">Shop Now</a>
            </div>

            <div className="container" id="products">
                <h2 className="page-title">Our products</h2>

                <div className="filter-bar">
                    <div className="filter-row">
                        <input
                            className="form-input search-input"
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setVisibleCount(PAGE_SIZE);
                            }}
                        />
                        <select
                            className="form-input sort-select"
                            value={sort}
                            onChange={(e) => {
                                setSort(e.target.value);
                                setVisibleCount(PAGE_SIZE);
                            }}
                        >
                            <option value="default">Sort by</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Top Rated</option>
                            <option value="name">Name: A to Z</option>
                        </select>
                    </div>

                    <div className="category-filters">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`category-chip ${category === cat ? "active" : ""}`}
                                onClick={() => {
                                    setCategory(cat);
                                    setVisibleCount(PAGE_SIZE);
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {sorted.length === 0 ? (
                    <p>No products found.</p>
                ) : (
                    <>
                        <div className="products-grid">
                            {visibleProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        <div className="load-more-wrap">
                            <p className="load-more-count">
                                Showing {visibleProducts.length} of {sorted.length} products
                            </p>
                            {hasMore && (
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                                >
                                    Load More
                                </button>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}