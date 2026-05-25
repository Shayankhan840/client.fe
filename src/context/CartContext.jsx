import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState(() => {
        const storedCart = localStorage.getItem("cart");
        return storedCart ? JSON.parse(storedCart) : [];
    });
    const [notification, setNotification] = useState(null);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart))
    }, [cart])

    const addToCart = (product) => {

        setCart((prev) => [
            ...prev,
            {
                ...product,
                time: new Date().toLocaleString(),
            },
        ]);
        setNotification("Item Successfully Added to Cart");

        setTimeout(() => {
            setNotification(null);
        }, 2000);
    };


    const totalOfCart = cart.reduce((total, item) => {
        return total + item.price;
    }, 0);

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <CartContext.Provider
            value={{ cart, setCart, addToCart, removeFromCart, totalOfCart, notification,setNotification }}
        >
            {children}
        </CartContext.Provider>
    );
};