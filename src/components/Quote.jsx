import React from "react";
import { FaStar } from "react-icons/fa";

const Quote = () => {
  return (
    <div className="relative z-10 h-[600px] sm:h-[700px] p-4 sm:p-10">
      <div className="absolute inset-0 bg-[url('/bg-06.jpg')] bg-cover bg-fixed">
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative flex flex-col items-center justify-center h-full text-center px-4">
        {/* Stars */}
        <ul className="flex flex-wrap justify-center space-x-2 text-yellow-400 text-2xl mb-4">
          {[...Array(5)].map((_, i) => (
            <li key={i}>
              <FaStar />
            </li>
          ))}
        </ul>

        {/* Quote */}
        <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl max-w-md sm:max-w-2xl lg:max-w-3xl mt-3 font-style leading-relaxed">
          ”FemmeWardrobe is my fashion sanctuary! The curated collection
          effortlessly blends chic trends with timeless elegance, making every
          purchase a delightful discovery. The quality of their pieces is
          unmatched, and I appreciate the brand's commitment to sustainable
          fashion. What truly sets FemmeWardrobe apart is their customer-centric
          approach.”
        </p>
        <h3 className="uppercase text-sm tracking-widest text-white font-semibold mt-3">Sarah M., Devoted FemmeWardrobe Fan</h3>
      </div>
    </div>
  );
};

export default Quote;
