import React from 'react'
import { useContext } from "react";
import { CartContext } from "../context/CartContext";


const carts = () => {
  const { cart, removeFromCart } = useContext(CartContext);
  return (
    <div className="cartMain p-2 flex justify-between flex-col pt-23 gap-3">
      {cart.map((item, index) => (
        <div key={item.id} className="cartSecondDiv flex flex-col bg-amber-400 p-5 rounded-2xl ">
          <ul className='flex items-center justify-between '>
            <li className='font-bold text-2xl  flex gap-2'><span>{index + 1}-</span>Title:{item.title}</li>
            <li className='font-bold text-2xl'>Price:{item.price}</li>
            <li className='font-bold text-2xl'>Date:{item.time}</li>
            <li><button onClick={() => removeFromCart(item.id)} className='bg-white text-blue-600 font-semibold px-5 py-2 rounded-lg 
hover:bg-blue-100 
transition-all duration-300 shadow-md'>
              Remove
            </button>
            </li>
          </ul>
        </div>
      ))}
    </div>
  )

}

export default carts
