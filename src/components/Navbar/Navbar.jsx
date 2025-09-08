import React, { useState } from "react";
import { HiOutlineSearch, HiMenu, HiX } from "react-icons/hi";
import { GiShoppingBag } from "react-icons/gi";
import { useLocation, Link } from "react-router-dom";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [cart, setCart] = useState([]); // ✅ cart items
  const [isCartOpen, setIsCartOpen] = useState(false);
  const location = useLocation();

  const theme = location.pathname === "/" ? "transparent" : "black";

  return (
    <nav
      className={`absolute w-full z-50 overflow-x-hidden ${
        theme === "black" ? "bg-black" : "bg-transparent"
      }`}
    >
      {/* ✅ Top Nav */}
      <div className="relative max-w-7xl mx-auto flex items-center px-4 md:px-10 py-4">
        {/* Menu links */}
        <ul
          className={`hidden md:flex gap-8 font-medium absolute left-4 ${
            theme === "black" ? "text-white" : "text-white"
          }`}
        >
          <li><Link to="/" className="hover:text-gray-300">Home</Link></li>
          <li><Link to="/shop" className="hover:text-gray-300">Shop</Link></li>
          <li><Link to="/aboutus" className="hover:text-gray-300">About Us</Link></li>
          <li><Link to="/contactus" className="hover:text-gray-300">Contact Us</Link></li>
        </ul>

        {/* Logo */}
        <div className="mx-auto">
          <img src="/logo-01.svg" alt="logo" className="h-10 md:h-12" />
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-4 md:gap-7 absolute right-4">
          {/* Search */}
          <HiOutlineSearch
            className={`text-xl cursor-pointer hidden md:block ${
              theme === "black" ? "text-white hover:text-gray-300" : "text-white"
            }`}
          />

          {/* Shopping Bag */}
          <div className="relative">
            <GiShoppingBag
              onClick={() => setIsCartOpen(!isCartOpen)}
              className={`text-2xl cursor-pointer hidden md:block ${
                theme === "black" ? "text-white hover:text-gray-300" : "text-white"
              }`}
            />
            {/* Badge */}
            <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {cart.length}
            </span>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* ✅ Full-screen Cart Panel */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-white z-40 flex flex-col w-1/2 justify-end">
          {/* Close button */}
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-lg font-semibold">Your Cart</h2>
            <button
              className="text-2xl"
              onClick={() => setIsCartOpen(false)}
            >
              <HiX />
            </button>
          </div>

          {/* Cart Content */}
          <div className="flex-1  overflow-y-auto p-6">
            {cart.length === 0 ? (
              <p className="text-center text-gray-600 mt-10">
                 Your cart is empty
              </p>
            ) : (
              <ul className="space-y-4">
                {cart.map((item, i) => (
                  <li
                    key={i}
                    className="flex justify-between items-center border-b pb-2 text-gray-800"
                  >
                    <span>{item.name}</span>
                    <span className="font-bold">${item.price}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Continue Shopping Button */}
          <div className="p-4 border-t">
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {isOpen && (
        <div
          className={`md:hidden px-4 py-4 space-y-3 ${
            theme === "black" ? "bg-black text-white" : "bg-amber-300 text-black"
          }`}
        >
          <ul className="flex flex-col space-y-3 text-center">
            <li>Home</li>
            <li>Shop</li>
            <li>About Us</li>
            <li>Contact Us</li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Nav;
