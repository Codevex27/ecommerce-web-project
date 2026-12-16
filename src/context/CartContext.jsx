import { createContext, useState, useContext, useEffect } from "react";
import { getProductById } from "../data/products"

 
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

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems));
    }, [cartItems]);

    function addToCart(productId) {
        const existing = cartItems.find((item) => item.id === productId);
        if(existing){
            const currentQuantity = existing.quantity;
            const updatedCartItems = cartItems.map((item) => item.id === productId ? {id: productId, quantity: currentQuantity + 1 } : item
        );
        setCartItems(updatedCartItems);
        } else {
            setCartItems([...cartItems, { id: productId, quantity: 1}]);
        }
    }

    function getCartItemsWithProduct(){
        return cartItems.map(item => ({...item, product: getProductById(item.id)
        })).filter((item) => item.product);
    }

    function removeFromCart(productId){
        setCartItems((cartItems) => cartItems.filter((item) => item.id !== productId));
    }

    function updateQuantity(productId, quantity){
        if(quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setCartItems(
            cartItems.map((item) => item.id === productId ? { ...item, quantity } : item)
        );
    }

    function getCartTotal(){
        const total = cartItems.reduce((total, item) => {
            const product = getProductById(item.id)
            return total + (product ? product.price * item.quantity : 0);
        }, 0);
        return total;
    }

    function clearCart(){
        setCartItems([]);
    }

    return (
        <CartContext.Provider value={{ 
            cartItems, 
            addToCart, 
            getCartItemsWithProduct, 
            removeFromCart,  
            updateQuantity, 
            getCartTotal,
            clearCart}}>
            {children}
        </CartContext.Provider>
    );
}



export function useCart(){
    const context = useContext(CartContext);
    return context;
}