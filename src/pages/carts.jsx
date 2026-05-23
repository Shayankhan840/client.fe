import React from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Carts = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div className="cartMain p-4 flex flex-col pt-46 lg:pt-24 gap-5">

      {cart.map((item, index) => (
        
        <div
          key={item.id}
          className="cartSecondDiv bg-amber-400 p-5 rounded-2xl py-5"
        >

          <ul
            className="
            flex
            flex-col
            lg:flex-row
            lg:items-center
            justify-between
            gap-4
          "
          >

            <li className="font-bold text-lg sm:text-2xl flex gap-2 break-words">
              <span>{index + 1}-</span>
              Title: {item.title}
            </li>

            <li className="font-bold text-lg sm:text-2xl">
              Price: {item.price}
            </li>

            <li className="font-bold text-lg sm:text-2xl break-words">
              Date: {item.time}
            </li>

            <li>
              <button
                onClick={() => removeFromCart(item.id)}
                className="
                bg-white
                text-blue-600
                font-semibold
                px-5
                py-2
                rounded-lg
                hover:bg-blue-100
                transition-all
                duration-300
                shadow-md
                w-full
                sm:w-auto
              "
              >
                Remove
              </button>
            </li>

          </ul>

        </div>
      ))}

    </div>
  );
};

export default Carts;