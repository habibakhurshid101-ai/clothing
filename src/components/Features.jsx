import React from "react";
import { features } from "../constant";
const Features = () => {
  return (
    <div className="relative z-10 ">
      <div className="bg-white py-12 sm:py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-9xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {features.map((features, index) => (
            <div key={index}>
              <div className="mb-4">{features.icon}</div>
              <h3 className="text-xl font-semibold italic font-style">
                {features.title}
              </h3>
              <p className="mt-2 text-base text-neutral-500 font-semibold max-w-xs  mx-auto">
                {features.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
