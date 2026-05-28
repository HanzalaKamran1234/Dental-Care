"use client";

import React from "react";

const Feature = () => {
  return (
    <div className="bg-gradient-to-r from-primary to-secondary">
      <div className="container grid lg:grid-cols-3 grid-cols-1 gap-6 text-white py-12">
        <div className="flex gap-4 lg:px-6 lg:py-6 pt-12 items-start">
          <div className="shrink-0">
            <i className="fas fa-teeth-open text-5xl py-4 px-2"></i>
          </div>
          <div>
            <h1 className="text-lg pb-2 uppercase font-bold leading-snug text-white hover:opacity-75 font-Poppins">
              Dental Implants
            </h1>
            <p className="text-sm font-Roboto leading-relaxed">
              Dental implants are the closest you can get to healthy,
              beautiful and natural teeth.
            </p>
          </div>
        </div>
        <div className="flex gap-4 lg:px-6 lg:py-6 py-2 items-start">
          <div className="shrink-0">
            <i className="fas fa-tooth text-5xl py-4 px-2"></i>
          </div>
          <div>
            <h1 className="text-lg pb-2 uppercase font-bold leading-snug text-white hover:opacity-75 font-Poppins">
              Parodontosis Care
            </h1>
            <p className="text-sm font-Roboto leading-relaxed">
              Timely diagnosed and treated parodontosis disease can save you
              from tooth loss.
            </p>
          </div>
        </div>
        <div className="flex gap-4 lg:px-6 lg:py-6 py-2 items-start">
          <div className="shrink-0">
            <i className="fas fa-teeth text-5xl py-4 px-2"></i>
          </div>
          <div>
            <h1 className="text-lg pb-2 uppercase font-bold leading-snug text-white hover:opacity-75 font-Poppins">
              Teeth Whitening
            </h1>
            <p className="text-sm font-Roboto leading-relaxed">
              Teeth Whitening improve how your teeth look by removing stains
              and discoloration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feature;
