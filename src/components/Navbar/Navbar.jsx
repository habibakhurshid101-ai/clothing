import React, { useState } from "react";
import { HiOutlineSearch, HiMenu, HiX } from "react-icons/hi";
import { GiShoppingBag } from "react-icons/gi";
import { useLocation } from "react-router-dom";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // ✅ Transparent only on Home
  const theme = location.pathname === "/" ? "transparent" : "black";

  return (
    <nav
      className={`absolute w-full z-50 overflow-x-hidden ${
        theme === "black" ? "bg-black" : "bg-transparent"
      }`}
    >
      <div className="relative max-w-7xl mx-auto flex items-center px-4 md:px-10 py-4">
        {/* Menu links */}
        <ul
          className={`hidden md:flex gap-8 font-medium absolute left-4 ${
            theme === "black" ? "text-white" : "text-white"
          }`}
        >
          <li className="hover:text-gray-300 transition cursor-pointer">Home</li>
          <li className="hover:text-gray-300 transition cursor-pointer">Shop</li>
          <li className="hover:text-gray-300 transition cursor-pointer">About Us</li>
          <li className="hover:text-gray-300 transition cursor-pointer">Contact Us</li>
        </ul>

        {/* Logo */}
        <div className="mx-auto">
          <img src="/logo-01.svg" alt="logo" className="h-10 md:h-12" />
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-4 md:gap-7 absolute right-4">
          <HiOutlineSearch
            className={`text-xl cursor-pointer transition hidden md:block ${
              theme === "black" ? "text-white hover:text-gray-300" : "text-white"
            }`}
          />
          <GiShoppingBag
            className={`text-xl cursor-pointer transition hidden md:block ${
              theme === "black" ? "text-white hover:text-gray-300" : "text-white"
            }`}
          />
          <button
            className="md:hidden text-2xl focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div
          className={`md:hidden px-4 py-4 space-y-3 shadow-inner animate-slide-down ${
            theme === "black" ? "bg-black text-white" : "bg-amber-300 text-black"
          }`}
        >
          <ul className="flex flex-col space-y-3 font-medium text-center">
            <li className="hover:text-gray-300 transition cursor-pointer">Home</li>
            <li className="hover:text-gray-300 transition cursor-pointer">Shop</li>
            <li className="hover:text-gray-300 transition cursor-pointer">About Us</li>
            <li className="hover:text-gray-300 transition cursor-pointer">Contact Us</li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Nav;
