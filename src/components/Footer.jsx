import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <h3>ShopMore</h3>
                    <p>Quality products at great prices, delivered to your door.</p>
                </div>

                <div className="footer-column">
                    <h4>Quick Links</h4>
                    <Link to="/">Home</Link>
                    <Link to="/checkout">Cart</Link>
                    <Link to="/auth">Login / Sign Up</Link>
                </div>

                <div className="footer-column">
                    <h4>Contact</h4>
                    <p>support@shopmore.com</p>
                    <p>+234 800 000 0000</p>
                    <p>Lagos, Nigeria</p>
                </div>
            </div>
            <div className="footer-bottom">
                © {new Date().getFullYear()} ShopMore. All rights reserved.
            </div>
        </footer>
    );
}