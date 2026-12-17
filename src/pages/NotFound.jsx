import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="page">
            <div className="container">
                <div className="empty-state">
                    <h1 className="not-found-code">404</h1>
                    <h2>Page not found</h2>
                    <p>The page you're looking for doesn't exist.</p>
                    <Link to="/" className="btn btn-primary">Back to Home</Link>
                </div>
            </div>
        </div>
    );
}