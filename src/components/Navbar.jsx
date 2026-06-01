import React from "react";
import { useContext } from "react";
import { useLocation, NavLink } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";
import { SearchContext } from "../context/searchContext";
import { CartContext } from "../context/CartContext";


const Navbar = () => {
  const { search, setSearch } = useContext(SearchContext);
  const { totalOfCart } = useContext(CartContext);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const isCart = location.pathname === "/carts";


  return (
    <div className="w-full bg-slate-700 p-4 text-white fixed top-0 z-50">

      <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-center">

        {/* Logo */}
        <h1 className=" flex font-bold text-2xl sm:text-3xl text-black ">
          SN | <p className="font-normal text-amber-50">  Store</p>
        </h1>

        {/* Total */}
        {isCart && (
          <span className="font-bold text-xl sm:text-2xl text-black text-center">
            Total: {totalOfCart}/-
          </span>
        )}

        {/* Search */}
        {isHome && (
          <div className="search flex justify-center">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search product"
              className="outline-none bg-amber-50 
              w-full sm:w-[400px] lg:w-[500px]
              rounded-2xl px-4 py-2 text-black"
            />
          </div>
        )}

        {/* Nav */}
        <nav>
          <ul className="flex justify-center gap-3 sm:gap-5 items-center flex-wrap">

            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `font-medium text-lg sm:text-2xl px-3 py-2 rounded-lg transition-all duration-300
                  ${isActive ? "bg-blue-300 text-black" : ""}`
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `font-medium text-lg sm:text-2xl px-3 py-2 rounded-lg transition-all duration-300
                  ${isActive ? "bg-blue-300 text-black" : ""}`
                }
              >
                Contact Us
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/carts"
                className={({ isActive }) =>
                  `font-medium text-lg sm:text-2xl px-3 py-2 rounded-lg transition-all duration-300 flex items-center gap-2
                  ${isActive ? "bg-blue-300 text-black" : ""}`
                }
              >
                Carts
                <FaCartShopping className=" flex text-black w-6 h-7 justify-center items-center mt-1" />
              </NavLink>
            </li>

            <NavLink
              to="/login"
              className={({ isActive }) =>
                `font-medium text-lg sm:text-2xl px-3 py-2 rounded-lg transition-all duration-300
                  ${isActive ? "bg-blue-300 text-black" : ""}`
              }
            >
              login
            </NavLink>

          </ul>
        </nav>

      </div>
    </div>
  );
};

export default Navbar;