import React from "react";

const Explore = () => {
  return (
    <div className="relative h-[600px] md:h-[700px] z-10">
      {/* Fixed Background Image with Overlay */}
      <div className="absolute inset-0 bg-[url('/bg-07.jpg')] bg-cover bg-center bg-fixed w-full h-full">
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content that moves on scroll */}
      <div className="relative h-full flex items-center justify-end px-6 md:px-16 z-20">
        <div className="text-white max-w-xl space-y-5 text-left">
          {/* Small Heading */}
          <span className="uppercase text-xs font-semibold tracking-widest text-white/80 ">
            Explore
          </span>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl font-semibold mt-3 leading-tight gont-style">
            Elevate Your Wardrobe,<br />
            Embrace Timeless Style!
          </h1>

          {/* Subheading */}
          <p className="text-sm sm:text-base font-medium text-white/90 ">
            Explore our collections today and experience the joy of fashion. Shop now for the
            epitome of chic sophistication!
          </p>

          {/* Button */}
          <div>
            <button className="mt-6 md:mt-10 px-6 py-2 text-white   border border-white hover:bg-white hover:text-black transition uppercase text-xs">
            Shop Now
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;
