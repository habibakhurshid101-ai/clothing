import React from "react";
import { Link } from "react-router-dom";
import { Newproduct } from "../constant";

const NewestProduct = () => {
  return (
    <div className="relative z-10">
      <div className="bg-white pt-10 pb-10 md:pt-20 md:pb-20">
        {/* Heading */}
        <div className="font-style text-center text-3xl md:text-4xl lg:text-5xl mb-10">
          Newest Products
        </div>

        {/* Grid */}
        <div className="px-4 sm:px-6 md:px-10">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0">
            {Newproduct.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product }) => {
  return (
    <div className="flex flex-col items-center text-center p-3">
      {/* Product Image */}
      <Link to={`/products/${product.slug}`} className="w-full">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover"
        />
      </Link>

      {/* Category */}
      <p className="text-neutral-500 text-sm mt-2">{product.category}</p>

      {/* Title */}
      <Link to={`/products/${product.slug}`}>
        <h3 className="text-lg font-style">{product.title}</h3>
      </Link>

      {/* ✅ Price (corrected) */}
      <p className="text-neutral-500 font-bold">{product.price}</p>
    </div>
  );
};

export default NewestProduct;
