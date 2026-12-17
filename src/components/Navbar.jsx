import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useCart();
    const [menuOpen, setMenuOpen] = useState(false);

    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">ShopMore</Link>

                <button
                    className="navbar-toggle"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

                <div
                    className={`navbar-menu ${menuOpen ? "open" : ""}`}
                    onClick={() => setMenuOpen(false)}
                >
                    <div className="navbar-links">
                        <Link to="/" className="navbar-link">Home</Link>
                        <Link to="/checkout" className="navbar-link">
                            Cart
                            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                        </Link>
                        {user && <Link to="/orders" className="navbar-link">My Orders</Link>}
                    </div>

                    <div className="navbar-auth">
                        {!user ? (
                            <div className="navbar-auth-links">
                                <Link to="/auth" className="btn btn-secondary">Login</Link>
                                <Link to="/auth" className="btn btn-primary">Signup</Link>
                            </div>
                        ) : (
                            <div className="navbar-user">
                                <span className="navbar-greeting">Hello, {user.email}</span>
                                <button className="btn btn-secondary" onClick={logout}>Logout</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}