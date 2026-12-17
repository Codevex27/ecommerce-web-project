import { createContext, useState, useContext, useEffect } from "react";
import { getProductById } from "../data/products";

const CartContext = createContext(null);

export default function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const saved = JSON.parse(localStorage.getItem("cart"));
            return Array.isArray(saved) ? saved : [];
        } catch {
            return [];
        }
    });

    const [toast, setToast] = useState(null);

    // 1. Save the cart whenever it changes
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems));
    }, [cartItems]);

    // 2. Hide the toast after 2 seconds
    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => setToast(null), 2000);
        return () => clearTimeout(timer);
    }, [toast]);

    function addToCart(productId) {
        const product = getProductById(productId);
        setToast({ message: `${product ? product.name : "Item"} added to cart`, key: Date.now() });
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === productId);

            if (existing) {
                return prev.map((item) =>
                    item.id === productId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prev, { id: productId, quantity: 1 }];
        });
    }

    function removeFromCart(productId) {
        setCartItems((prev) => prev.filter((item) => item.id !== productId));
    }

    function updateQuantity(productId, quantity) {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        setCartItems((prev) =>
            prev.map((item) =>
                item.id === productId ? { ...item, quantity } : item
            )
        );
    }

    function getCartItemsWithProduct() {
        return cartItems
            .map((item) => ({
                ...item,
                product: getProductById(item.id),
            }))
            .filter((item) => item.product);
    }

    function getCartTotal() {
        return cartItems.reduce((total, item) => {
            const product = getProductById(item.id);
            return total + (product ? product.price * item.quantity : 0);
        }, 0);
    }

    function clearCart() {
        setCartItems([]);
    }

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                getCartItemsWithProduct,
                removeFromCart,
                updateQuantity,
                getCartTotal,
                clearCart,
            }}
        >
            {children}
            {toast && <div className="toast" key={toast.key}>{toast.message}</div>}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}