"use client";

import React from "react";

const ClinicalFacts = () => {
  return (
    <div
      className="bg-cover bg-no-repeat bg-center w-full relative py-16 min-h-[320px] flex items-center"
      style={{
        backgroundImage: `url(/images/bg_3.jpg)`,
      }}
    >
      <div className="absolute inset-0 bg-black opacity-80 z-0"></div>
      <div className="container relative z-10 text-center text-white py-4">
        <h1 className="text-4xl py-2 font-Poppins font-semibold">
          Our <span className="text-primary">Clinical</span> Facts
        </h1>
        <p className="text-gray-300 italic font-Roboto">
          If your smile is not becoming to you, then you should be coming to me!
        </p>
        <div className="flex flex-col md:flex-row justify-between items-center py-12 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl font-Poppins font-extrabold text-white">08</h1>
            <p className="text-secondary italic text-2xl font-Roboto font-semibold mt-2">
              Years Experience
            </p>
          </div>

          <div className="text-center">
            <h1 className="text-5xl font-Poppins font-extrabold text-white">25K</h1>
            <p className="text-secondary italic text-2xl font-Roboto font-semibold mt-2">
              Happy Customers
            </p>
          </div>

          <div className="text-center">
            <h1 className="text-5xl font-Poppins font-extrabold text-white">100%</h1>
            <p className="text-secondary italic text-2xl font-Roboto font-semibold mt-2">
              Satisfaction
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClinicalFacts;
