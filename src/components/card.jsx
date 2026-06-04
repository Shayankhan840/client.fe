import React from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { getProducts } from "../services/getProducts";

const Card = (props) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div
      className="
      w-full 
      sm:w-70
      bg-sky-500 
      p-3 
      rounded-2xl 
      flex 
      flex-col 
      justify-between
      gap-3
    "
    >
      {/* Image */}
      <div className="img">
        <img
          src={`http://localhost:5000${props.img}`}
          alt=""
          className="rounded-2xl w-full h-48 object-cover"
        />
      </div>

      {/* Details */}
      <div className="detail flex flex-col gap-2">
        <span className="font-bold text-lg sm:text-2xl">
          {props.title}
        </span>

        <p className="font-medium text-sm sm:text-base">
          {props.detail}
        </p>
      </div>

      {/* Bottom */}
      <div className="btn flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        
        <span className="text-gray-50 font-bold text-lg sm:text-xl">
          price: {props.price}
        </span>

        <button
          onClick={() => addToCart(props)}
          className="
          bg-white 
          text-blue-600 
          font-semibold 
          px-4 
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
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Card;