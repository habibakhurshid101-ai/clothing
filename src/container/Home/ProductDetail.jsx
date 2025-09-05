import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../../constant";

const ProductDetail = () => {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  const [selectedColor, setSelectedColor] = useState(
    product ? product.colors[0] : null
  );
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // ✅ Mouse position state
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  if (!product) {
    return <h2 className="text-center mt-10">Product not found</h2>;
  }

  const currentPrice =
    product?.priceMatrix?.[selectedColor]?.[selectedSize] ||
    product?.prices?.[selectedColor] ||
    product?.price;

  // ✅ Handle mouse move
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div className="pt-32 px-4 sm:px-6 md:px-6 lg:px-0 max-w-6xl mx-auto ">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left Image with Hover Zoom */}
        <div
          className="w-full overflow-hidden relative cursor-zoom-in"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <img
            src={product.images[selectedColor]}
            alt={product.title}
            className={`w-full h-auto md:h-full object-cover transition-transform duration-300 ${
              isHovering ? "scale-150" : "scale-100"
            }`}
            style={{
              transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
            }}
          />
        </div>

        {/* Right Content */}
        <div className="flex flex-col items-start text-left w-full">
          {/* Breadcrumbs */}
          <nav className="text-sm mb-4 text-gray-700 w-full">
            <Link to="/" className="hover:underline text-black">
              Home
            </Link>{" "}
            {">"} <span className="text-black">{product.category}</span> {">"}{" "}
            <span className="text-black font-medium">{product.title}</span>
          </nav>

          <h2 className="text-2xl sm:text-3xl font-bold">{product.title}</h2>
          <p className="text-gray-600 mt-1 sm:mt-2">{product.category}</p>

          {/* Price */}
          <p className="text-lg sm:text-xl font-semibold mt-4 text-neutral-500">
            ${"234.45"} – ${"435.21"}{" "}
            <span className="text-xs text-neutral-500">& Free shipping</span>
          </p>

          {/* Description */}
          <p className="text-gray-500 mt-4 leading-relaxed text-sm sm:text-base">
            Crafted from soft, breathable fabrics, the relaxed fit provides a
            carefree silhouette, while thoughtful details add a touch of urban
            chic. Whether you’re lounging at home or navigating a bustling day,
            our {product.title} combines ease with fashion.
          </p>

          {/* Sizes */}
          <div className="mt-4 w-full">
            <div className="flex flex-wrap gap-2 mt-2">
              {product.sizes.map((size, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 border text-neutral-400 rounded border-neutral-300 text-sm sm:text-base transition ${
                    selectedSize === size
                      ? "bg-black text-white"
                      : "bg-white text-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="mt-4 w-full">
            <div className="flex gap-2 sm:gap-3 mt-2 flex-wrap">
              {product.colors.map((color, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(color)}
                  className={`w-6 h-6 rounded-full border-2 ${
                    selectedColor === color ? "border-black" : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>

          {/* Selected Price */}
          <p className="text-xl sm:text-2xl font-bold mt-6">${currentPrice}</p>

          {/* Quantity + Add to Cart */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-6 w-full">
            <div className="flex items-center border border-neutral-300">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2 border-r border-neutral-300"
              >
                -
              </button>
              <span className="px-4">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-2 border-l border-neutral-300"
              >
                +
              </button>
            </div>
            <button className="px-7 py-3 text-xs uppercase border hover:bg-black hover:text-white transition w-full sm:w-auto ">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
