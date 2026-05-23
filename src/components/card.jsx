import React from 'react'
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
// import products from '../mock/products';


const Card = (props) => {
    const { addToCart } = useContext(CartContext);

    return (
        <div className="main-Card w-75 bg-sky-500 p-2 rounded-2xl flex flex-col justify-between">
            <div className="img p-1">
                <img src={props.img} alt="" className='rounded-2xl' />
            </div>
            <div className="detail p-2 flex flex-col gap-2 ">
                <span className='font-bold text-2xl'>
                    {props.title}
                </span>
                <p className='font-medium'>{props.detail}</p>
            </div>
            <div className='btn flex justify-between p-3'>
                <span className=' text-gray-50 font-bold text-xl'>
                    price:{props.price}
                </span>
                <button onClick={() => addToCart(props)} className="bg-white text-blue-600 font-semibold 
px-5 py-2 rounded-lg 
hover:bg-blue-100 
transition-all duration-300 shadow-md">
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default Card