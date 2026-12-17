import { Link, useParams } from "react-router-dom";

export default function OrderConfirmation() {
    const { orderId } = useParams();

    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const order = orders.find((o) => o.id === orderId);

    if (!order) {
        return (
            <div className="page">
                <div className="container">
                    <div className="empty-state">
                        <h2>Order not found</h2>
                        <p>We couldn't find that order.</p>
                        <Link to="/" className="btn btn-primary">Back to Home</Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="container">
                <div className="confirmation-card">
                    <div className="confirmation-icon">✓</div>
                    <h1 className="confirmation-title">Thank you for your order!</h1>
                    <p className="confirmation-id">Order number: <strong>{order.id}</strong></p>

                    <div className="confirmation-item">
                        <span>Subtotal</span>
                        <span>₦{(order.subtotal ?? order.total).toLocaleString()}</span>
                    </div>
                    <div className="confirmation-item">
                        <span>Delivery</span>
                        <span>
                            {(order.deliveryFee ?? 0) === 0
                                ? "Free"
                                : `₦${order.deliveryFee.toLocaleString()}`}
                        </span>
                    </div>
                    <div className="confirmation-item confirmation-total">
                        <span>Total</span>
                        <span>₦{order.total.toLocaleString()}</span>
                    </div>

                    <div className="confirmation-section">
                        <h3>Delivery to</h3>
                        <p>{order.delivery.fullName}</p>
                        <p>{order.delivery.address}, {order.delivery.city}</p>
                        <p>{order.delivery.phone}</p>
                    </div>

                    <Link to="/" className="btn btn-primary">Continue Shopping</Link>
                </div>
            </div>
        </div>
    );
}