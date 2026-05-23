import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [totalCart, setTotalCart] = useState(0);
    const [cart, setCart] = useState(() => {
        const storedCart = localStorage.getItem("cart");
        return storedCart ? JSON.parse(storedCart) : [];
    });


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
    };
        
    const totalOfCart = cart.reduce((total, item) => {
        return total + item.price;
    }, 0);

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <CartContext.Provider
            value={{ cart, setCart, addToCart, removeFromCart,  totalOfCart}}
        >
            {children}
        </CartContext.Provider>
    );
};