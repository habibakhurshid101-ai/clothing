import React from "react";

const Hero = () => {
  return (
    <div className="relative h-screen z-10">
      <div className="absolute inset-0 bg-[url('/bg-01.jpg')] bg-cover bg-fixed bg-center w-full h-full">
        <div className="bg-black/50 absolute inset-0">
          <div className="text-white flex flex-col justify-center items-center h-screen px-4 text-center pt-20 md:pt-28 lg:pt-36">
            <h4 className="uppercase font-bold text-[10px] sm:text-xs md:text-sm tracking-wider">
              Casual & Everyday
            </h4>
            <h1 className="uppercase font-style text-xl sm:text-2xl md:text-4xl lg:text-5xl w-full md:w-3/4 lg:w-1/2 leading-snug mt-3 md:mt-4">
              Effortlessly blend comfort & style!
            </h1>
            <p className="mt-3 md:mt-5 text-sm sm:text-base md:text-lg max-w-xl lg:max-w-3xl leading-snug tracking-tight text-center">
              Effortlessly blend comfort and style with our Casual & Everyday
              collection, featuring cozy sweaters, versatile denim, laid-back
              tees, and relaxed-fit joggers for your everyday adventures
            </p>
            <div className="mt-7 md:mt-8 lg:mt-9 w-full sm:w-auto">
              <button className="w-full  px-6 py-3 text-xs  tracking-widest border border-white text-white uppercase font-semibold hover:bg-white hover:text-black transition duration-300">
                View Collection
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
