import React from "react";

const Contactbg = () => {
  return (
    <div>
      <div>
        {/* ✅ Hero Section */}
        <div className="relative z-10 h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] mb-10 md:mb-20">
          {/* Background image */}
          <div className="bg-[url('/bg-10.jpg')] bg-cover bg-center w-full h-full"></div>

          <div className="absolute inset-0 bg-black/50"></div>

          <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold drop-shadow-lg">
              Contact Us
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contactbg;
