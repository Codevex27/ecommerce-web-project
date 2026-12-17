import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Orders() {
    const { user } = useContext(AuthContext);

    if (!user) {
        return (
            <div className="page">
                <div className="container">
                    <div className="empty-state">
                        <h2>Please log in</h2>
                        <p>Log in to see your orders.</p>
                        <Link to="/auth" className="btn btn-primary">Login</Link>
                    </div>
                </div>
            </div>
        );
    }

    const allOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    const myOrders = allOrders
        .filter((order) => order.email === user.email)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">My Orders</h1>

                {myOrders.length === 0 ? (
                    <div className="empty-state">
                        <h2>No orders yet</h2>
                        <p>When you place an order, it will show up here.</p>
                        <Link to="/" className="btn btn-primary">Start Shopping</Link>
                    </div>
                ) : (
                    <div className="orders-list">
                        {myOrders.map((order) => (
                            <div className="order-card" key={order.id}>
                                <div className="order-card-header">
                                    <div>
                                        <p className="order-id">{order.id}</p>
                                        <p className="order-date">
                                            {new Date(order.date).toLocaleDateString("en-NG", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>
                                    <p className="order-total">₦{order.total.toLocaleString()}</p>
                                </div>

                                <div className="order-card-items">
                                    {order.items.map((item) => (
                                        <div className="order-card-item" key={item.id}>
                                            <span>{item.name} × {item.quantity}</span>
                                            <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-card-footer">
                                    <span>Delivering to {order.delivery.city}</span>
                                    <Link
                                        to={`/order-confirmation/${order.id}`}
                                        className="auth-link"
                                    >
                                        View details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}