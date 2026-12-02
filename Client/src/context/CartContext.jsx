import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem("bahria-cart");
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error("Cart data load error:", error);
            return [];
        }
    });

    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem("bahria-cart", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, quantity = 1, type) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(
                (item) =>
                    item.id === product.id &&
                    item.type === type
            );

            if (existingItem) {
                return prevItems.map((item) =>
                    item.id === product.id && item.type === type
                        ? {
                            ...item,
                            ...product,
                            image: product.image || item.image || "",
                            type,
                            quantity: item.quantity + quantity,
                        }
                        : item
                );
            }

            return [
                ...prevItems,
                {
                    ...product,
                    image: product.image || "",
                    type,
                    quantity,
                },
            ];
        });
    };

    const removeFromCart = (id, type) => {
        setCartItems((prevItems) =>
            prevItems.filter(
                (item) => !(item.id === id && item.type === type)
            )
        );
    };

    const updateQuantity = (id, type, quantity) => {
        if (quantity < 1) return;

        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id && item.type === type
                    ? { ...item, quantity }
                    : item
            )
        );
    };

    const clearCart = () => setCartItems([]);

    const cartCount = cartItems.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    const cartTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price || 0) * Number(item.quantity || 0),
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                cartCount,
                cartTotal,
                isCartOpen,
                openCart: () => setIsCartOpen(true),
                closeCart: () => setIsCartOpen(false),
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}