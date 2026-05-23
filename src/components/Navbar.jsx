import React from "react";
import { useContext } from "react";
import { useLocation } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import { SearchContext } from "../context/searchContext";
import { SiPanasonic } from "react-icons/si";
import { CartContext } from "../context/CartContext";
import products from "../mock/products";
const Navbar = () => {
    const { search, setSearch } = useContext(SearchContext);
    const { totalOfCart } = useContext(CartContext);
    const location = useLocation();
    const isHome = location.pathname === '/';
    const isCart = location.pathname === '/carts'
    return (
        <div className="flex justify-between w-full bg-slate-700 p-4 text-white fixed top-0 items-center">

            <h1 className="font-bold text-3xl text-black">
                SN Store
            </h1>
            {isCart && (<span className="font-bold text-2xl text-black">Total: {totalOfCart}</span>)}
            {isHome && (<div className="search flex items-center">
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search product"
                    className="outline-none bg-amber-100 w-100 rounded-2xl px-4 py-2 text-black"
                />
            </div>
            )}
            <nav>
                <ul className="flex gap-5 items-center">


                    <li>
                        <NavLink
                            to="/"
                            className="font-medium text-2xl px-3 py-2 rounded-lg focus:bg-blue-300 transition-all duration-300 focus:text-black "
                        >
                            Home
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/contact"
                            className="font-medium text-2xl px-3 py-2 rounded-lg focus:bg-blue-300 transition-all duration-300 focus:text-black"
                        >
                            Contact Us
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/carts"
                            className="font-medium text-2xl px-3 py-2 rounded-lg focus:bg-blue-300 transition-all duration-300 flex items-center gap-2 focus:text-black"
                        >
                            Carts
                            <FaCartShopping className="text-black" />
                        </NavLink>
                    </li>

                </ul>
            </nav>

        </div>
    );
};

export default Navbar;