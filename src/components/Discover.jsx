import React from "react";

const Discover = () => {
  return (
    <div className="relative h-[80vh] sm:h-[80vh] md:h-[100vh] lg:h-[140vh] w-full  ">
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-center bg-no-repeat sm:bg-cover bg-fixed bg-cover"
        style={{ backgroundImage: "url('/bg-05.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full w-full items-start justify-start px-4 sm:px-10 md:px-16 py-6 sm:py-10">
        <div className="absolute top-[-30px] sm:top-[-50px] md:top-[-70px] lg:top-[-80px] left-4 sm:left-10 md:left-16 flex flex-col items-start text-left w-full max-w-[90%] sm:max-w-sm md:max-w-md lg:max-w-lg">
          {/* Image */}
          <div className="mb-4 sm:mb-6 w-auto flex justify-start">
            <img
              src="/img-black-3.jpg"
              alt="Bag Collection"
              className="sm:h-[220px] md:h-[380px] lg:h-[500px] xl:h-[550px] w-auto  p-2 sm:p-0 object-cover"
            />
          </div>

          {/* Text */}
          <h2
            className="text-white text-base sm:text-xl md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3 md:mb-4 w-full sm:w-[280px] md:w-[420px] lg:w-[600px] leading-snug sm:leading-normal md:leading-relaxed"
          >
            Discover the allure of fashion reinvented!
          </h2>

          <p
            className="text-white text-xs sm:text-sm md:text-base lg:text-lg font-medium sm:font-semibold max-w-[90%] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] leading-snug sm:leading-normal md:leading-relaxed"
          >
            Dive into a world of style with our latest collection! Shop now and
            redefine your wardrobe narrative!
          </p>

          {/* Button */}
          <button className="mt-6 md:mt-10 px-6 py-2 text-white   border border-white hover:bg-white hover:text-black transition uppercase text-xs">
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Discover;
