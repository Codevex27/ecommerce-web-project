import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

const DELIVERY_FEE = 2500;
const FREE_DELIVERY_THRESHOLD = 100000;

export default function Checkout() {
    const {
        getCartItemsWithProduct,
        updateQuantity,
        removeFromCart,
        getCartTotal,
        clearCart,
    } = useCart();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const cartItems = getCartItemsWithProduct();
    const total = getCartTotal();

    const deliveryFee = total >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const grandTotal = total + deliveryFee;

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    function onSubmit(data) {
        if (!user) {
            navigate("/auth");
            return;
        }

        const order = {
            id: `ORD-${Date.now()}`,
            email: user.email,
            date: new Date().toISOString(),
            delivery: data,
            items: cartItems.map((item) => ({
                id: item.id,
                name: item.product.name,
                price: item.product.price,
                quantity: item.quantity,
            })),
            subtotal: total,
            deliveryFee,
            total: grandTotal,
        };

        const orders = JSON.parse(localStorage.getItem("orders") || "[]");
        orders.push(order);
        localStorage.setItem("orders", JSON.stringify(orders));

        clearCart();
        navigate(`/order-confirmation/${order.id}`);
    }

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">Checkout</h1>

                {cartItems.length === 0 ? (
                    <div className="empty-state">
                        <h2>Your cart is empty</h2>
                        <p>Looks like you haven't added anything yet.</p>
                        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
                    </div>
                ) : (
                    <div className="checkout-container">
                        <div className="checkout-items">
                            <h2 className="checkout-section-title">Order Summary</h2>

                            {cartItems.map((item) => (
                                <div className="checkout-item" key={item.id}>
                                    <img
                                        src={item.product.image}
                                        alt={item.product.name}
                                        className="checkout-item-image"
                                    />
                                    <div className="checkout-item-details">
                                        <h3 className="checkout-item-name">{item.product.name}</h3>
                                        <p className="checkout-item-price">
                                            ₦{item.product.price.toLocaleString()} each
                                        </p>
                                    </div>
                                    <div className="checkout-item-controls">
                                        <div className="quantity-controls">
                                            <button
                                                className="quantity-btn"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            >
                                                −
                                            </button>
                                            <input
                                                className="quantity-input"
                                                type="number"
                                                min="1"
                                                max={item.product.stock}
                                                value={item.quantity}
                                                onChange={(e) => {
                                                    const value = Number(e.target.value);
                                                    if (value >= 1) updateQuantity(item.id, Math.floor(value));
                                                }}
                                            />
                                            <button
                                                className="quantity-btn"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            >
                                                +
                                            </button>
                                        </div>
                                        <p className="checkout-item-total">
                                            ₦{(item.product.price * item.quantity).toLocaleString()}
                                        </p>
                                        <button
                                            className="btn btn-secondary btn-small"
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <h2 className="checkout-section-title checkout-delivery-title">
                                Delivery Details
                            </h2>

                            <form
                                id="checkout-form"
                                className="checkout-form"
                                onSubmit={handleSubmit(onSubmit)}
                            >
                                <div className="form-group">
                                    <label className="form-label" htmlFor="fullName">Full Name</label>
                                    <input
                                        className="form-input"
                                        id="fullName"
                                        type="text"
                                        {...register("fullName", { required: "Full name is required" })}
                                    />
                                    {errors.fullName && (
                                        <p className="form-error">{errors.fullName.message}</p>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="phone">Phone Number</label>
                                    <input
                                        className="form-input"
                                        id="phone"
                                        type="tel"
                                        {...register("phone", {
                                            required: "Phone number is required",
                                            pattern: {
                                                value: /^[0-9+\s-]{10,15}$/,
                                                message: "Enter a valid phone number",
                                            },
                                        })}
                                    />
                                    {errors.phone && (
                                        <p className="form-error">{errors.phone.message}</p>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="address">Delivery Address</label>
                                    <textarea
                                        className="form-input"
                                        id="address"
                                        rows="3"
                                        {...register("address", { required: "Address is required" })}
                                    />
                                    {errors.address && (
                                        <p className="form-error">{errors.address.message}</p>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="city">City</label>
                                    <input
                                        className="form-input"
                                        id="city"
                                        type="text"
                                        {...register("city", { required: "City is required" })}
                                    />
                                    {errors.city && (
                                        <p className="form-error">{errors.city.message}</p>
                                    )}
                                </div>
                            </form>
                        </div>

                        <div className="checkout-summary">
                            <h2 className="checkout-section-title">Total</h2>
                            <div className="checkout-total">
                                <p className="checkout-total-label">Subtotal:</p>
                                <p className="checkout-total-value">₦{total.toLocaleString()}</p>
                            </div>
                            <div className="checkout-total">
                                <p className="checkout-total-label">Delivery:</p>
                                <p className="checkout-total-value">
                                    {deliveryFee === 0 ? "Free" : `₦${deliveryFee.toLocaleString()}`}
                                </p>
                            </div>
                            {deliveryFee > 0 && (
                                <p className="delivery-hint">
                                    Add ₦{(FREE_DELIVERY_THRESHOLD - total).toLocaleString()} more for free delivery
                                </p>
                            )}
                            <div className="checkout-total">
                                <p className="checkout-total-label">Total:</p>
                                <p className="checkout-total-value checkout-total-final">
                                    ₦{grandTotal.toLocaleString()}
                                </p>
                            </div>

                            {!user && (
                                <p className="checkout-note">
                                    Please <Link to="/auth" className="auth-link">log in</Link> to place your order.
                                </p>
                            )}

                            <button
                                type="submit"
                                form="checkout-form"
                                className="btn btn-primary btn-large btn-block"
                            >
                                Place Order
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}