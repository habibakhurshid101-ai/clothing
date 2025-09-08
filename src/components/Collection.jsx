import React from "react";

const Collection = () => {
  return (
    <div className="relative h-[80vh] sm:h-[100vh] md:h-[120vh] lg:h-[140vh] w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-center bg-no-repeat sm:bg-cover bg-fixed bg-cover"
        style={{ backgroundImage: "url('/bg-02.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 flex h-full w-full items-center justify-center sm:justify-end px-4 sm:px-10 md:px-16 py-6 sm:py-10">
        <div className="flex flex-col items-center text-center w-full max-w-[90%] sm:max-w-sm md:max-w-md lg:max-w-lg">
          {/* Image */}
          <div className="mb-4 sm:mb-6 w-full flex justify-center">
            <img
              src="/bg-03.jpg"
              alt="Bag Collection"
              className="sm:h-[220px] md:h-[380px] lg:h-[500px] xl:h-[600px] w-auto object-contain p-2 sm:p-0"
            />
          </div>

          <h2 className="text-white text-sm sm:text-lg md:text-3xl lg:text-4xl font-semibold mb-3 md:mb-8 lg:mb-10 leading-snug px-2 sm:px-0">
            Explore Our Exquisite Bag Collection Now!
          </h2>

          <button className="px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm tracking-widest border border-white text-white uppercase font-semibold hover:bg-white hover:text-black transition duration-300">
            View Collection
          </button>
        </div>
      </div>
    </div>
  );
};

export default Collection;
