import React, { useState } from "react";
import { products } from "../constant";
import { Link } from "react-router-dom";

const Products = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0 p-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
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
    <div className="flex flex-col items-center text-center p-4 md:mb-16">
      {/* Product Image */}
      <Link to={`/products/${product.slug}`}>
        <img
          src={product.images[selectedColor]}
          alt={product.title}
          className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover"
        />
      </Link>

      {/* Category */}
      <p className="text-neutral-500 text-sm mt-3">{product.category}</p>

      <Link to={`/products/${product.slug}`}>
        <h3 className="font-semibold text-lg font-style">{product.title}</h3>
      </Link>

      <p className="text-neutral-500 font-bold">{currentPrice}</p>

      <div className="flex flex-wrap justify-center gap-2 mt-3">
        {product.sizes.map((size, i) => (
          <button
            key={i}
            onClick={() => setSelectedSize(size)} // Select size on click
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

      <div className="flex justify-center gap-3 mt-4">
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
