import React from "react";

const OurStory = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
        {/* ✅ Left Side Big Text */}
        <div className="text-3xl sm:text-4xl  font-bold font-style text-gray-900 leading-snug">
          From Vision to Vogue: <br /> The Birth of FemmeWardrobe
        </div>

        {/* ✅ Right Side Content */}
        <div>
          <h4 className="text-sm font-semibold uppercase mb-4 tracking-widest">
            Our Story
          </h4>
          <h3 className="text-base sm:text-lg md:text-xl font-style font-semibold text-gray-800 mb-2">
            Our journey began with a simple yet powerful vision – to redefine
            the way women experience fashion.
          </h3>

          <p className="text-sm md:text-base  text-gray-600 font-semibold">
            Fueled by a passion for style and a commitment to individuality, we
            embarked on a mission to curate a collection that speaks to the
            diverse tastes and personalities of our cherished customers. From
            our humble beginnings to the vibrant online space we inhabit today,
            each milestone represents a chapter in our story. Join us on this
            fashion-forward adventure, where every piece tells a tale of
            inspiration, dedication, and sartorial elegance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurStory;
