import React from "react";

const Collection = () => {
  return (
    <div className="relative h-[100vh] sm:h-[140vh] md:h-[140vh] lg:h-[160vh] w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed w-full h-full"
        style={{ backgroundImage: "url('/bg-02.jpg')" }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content Container */}
      <div className="relative z-10 flex h-full w-full items-center justify-end px-6 md:px-16 py-10">
        <div className="flex flex-col items-center text-center max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
          {/* Image */}
          <div className="mb-6">
            <img
              src="/bg-03.jpg"
              alt="Bag Collection"
              className="h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px] xl:h-[600px] w-auto object-contain"
            />
          </div>

          {/* Text */}
          <h2 className="text-white text-lg sm:text-xl md:text-3xl lg:text-4xl font-semibold mb-4 md:mb-8 lg:mb-10 leading-snug">
            Explore Our Exquisite Bag Collection Now!
          </h2>

          {/* Button */}
          <button className="px-6 py-3 text-xs sm:text-sm tracking-widest border border-white text-white uppercase font-semibold hover:bg-white hover:text-black transition duration-300">
            View Collection
          </button>
        </div>
      </div>
    </div>
  );
};

export default Collection;
