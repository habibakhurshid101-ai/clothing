import React from "react";
import { Link } from "react-router-dom";

const Shop = () => {
  return (
    <div>
      {/* ✅ Hero Section */}
      <div className="relative z-10 h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] mb-10 md:mb-20">
        {/* Background image */}
        <div className="bg-[url('/bg-10.jpg')] bg-cover bg-center w-full h-full"></div>

        {/* ✅ Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* ✅ Content (Text + Breadcrumb) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold drop-shadow-lg">
            Shop
          </h1>

          {/* ✅ Breadcrumb */}
          <nav className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-neutral-300">
            <Link
              to="/"
              className="hover:underline hover:text-white transition"
            >
              Home
            </Link>{" "}
            {">"} <span className="text-white font-medium">Shop</span>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Shop;
