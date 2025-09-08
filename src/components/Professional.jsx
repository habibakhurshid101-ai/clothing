import React from "react";

const Professional = () => {
  return (
    <div className="w-full h-screen flex flex-col md:flex-row leading-normal">
      <div className="w-full md:w-1/2 flex flex-col justify-center items-start bg-white text-black p-6 md:p-16">
        <h5 className="text-lg md:text-sm font-medium uppercase leading-normal">
          Work & Office Attire
        </h5>
        <h1 className="text-2xl md:text-4xl font-bold mt-2 font-style leading-normal">
          Professional Pinstripe Blazers Collection
        </h1>
        <p className="mt-4 text-sm md:text-base text-neutral-400 leading-normal">
          Elevate your workwear with our Professional Pinstripe Blazers
          Collection, where tailored sophistication meets modern confidence
          for a powerfully polished office look.
        </p>
        <button className="mt-6 md:mt-10 px-6 py-2 text-black hover:bg-black hover:text-white border transition uppercase text-xs">
          Shop Now
        </button>
      </div>

      <div className="w-full md:w-1/2">
        <img
          src="/bg-04.jpg"
          alt="Professional Blazers"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Professional;
