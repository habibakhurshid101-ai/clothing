import React, { useState } from "react";
import { products } from "../constant";
import { Link } from "react-router-dom";

const Products = () => {
  return (
    <div className="px-4 sm:px-6 md:px-10"> {/* left-right space */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

const ProductCard = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(null);
  const currentPrice = product.prices
    ? product.prices[selectedColor]
    : product.price;

  return (
    <div className="flex flex-col items-center text-center p-3 ">
      {/* Product Image */}
      <Link to={`/products/${product.slug}`} className="w-full">
        <img
          src={product.images[selectedColor]}
          alt={product.title}
          className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover"
        />
      </Link>

      {/* Category */}
      <p className="text-neutral-500 text-sm mt-2">{product.category}</p>

      <Link to={`/product/${product.slug}`}>
        <h3 className=" text-lg font-style ">{product.title}</h3>
      </Link>

      <p className="text-neutral-500 font-bold">{currentPrice}</p>

      {/* Sizes */}
      <div className="flex flex-wrap justify-center gap-2 mt-2">
        {product.sizes.map((size, i) => (
          <button
            key={i}
            onClick={() => setSelectedSize(size)}
            className={`px-2 py-1 border border-neutral-300 rounded text-sm transition ${
              selectedSize === size
                ? "bg-black text-white"
                : "bg-white text-neutral-500"
            }`}
          >
            {size}
          </button>
        ))}
      </div>

      {/* Colors */}
      <div className="flex justify-center gap-2 mt-3 mb-0 sm:mb-5 md:mb-10 lg:mb-18">
        {product.colors.map((color, i) => (
          <button
            key={i}
            onClick={() => setSelectedColor(color)}
            className={`w-6 h-6 rounded-full border-2 ${
              selectedColor === color ? "border-black" : "border-gray-300"
            }`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
};

export default Products;
