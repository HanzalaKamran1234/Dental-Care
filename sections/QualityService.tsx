"use client";

import React from "react";

const QualityService = () => {
  return (
    <>
      <div className="container lg:flex py-16 text-black gap-8 items-center">
        <div className="h-full lg:w-2/3 w-full rounded-lg overflow-hidden shadow-lg">
          <img 
            className="w-full h-auto object-cover" 
            src="/images/dental.jpg" 
            alt="Dental care service clinic" 
          />
        </div>
        <div className="lg:w-1/2 mt-8 lg:mt-0">
          <h1 className="text-3xl font-Poppins font-semibold leading-snug">
            15 Years of Quality Service in{" "}
            <span className="text-primary">Dental Practice</span>
          </h1>
          <p className="py-6 text-gray-600 font-Roboto leading-relaxed">
            To have your lawn look its best, trust Landscaping & Garening, Inc.
            to get the job done right. We take a great deal of pride in the
            quality of our work. we understand what complete customer
            satisfaction means customer satisfaction.
          </p>
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <i className="far fa-hand-point-right text-2xl text-green-500 shrink-0"></i>
                <h1 className="text-base uppercase font-bold leading-snug hover:opacity-75 font-Poppins">
                  Trained Staff
                </h1>
              </li>
              <li className="flex items-center gap-3">
                <i className="far fa-hand-point-right text-2xl text-green-500 shrink-0"></i>
                <h1 className="text-base uppercase font-bold leading-snug hover:opacity-75 font-Poppins">
                  We provide quality Treatment
                </h1>
              </li>
              <li className="flex items-center gap-3">
                <i className="far fa-hand-point-right text-2xl text-green-500 shrink-0"></i>
                <h1 className="text-base uppercase font-bold leading-snug hover:opacity-75 font-Poppins">
                  Best Price
                </h1>
              </li>
            </ul>
            <div className="rounded-lg overflow-hidden shadow-md max-w-[200px] border border-gray-100 self-center">
              <img 
                src="/images/teeth1.jpg" 
                alt="Teeth illustration" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QualityService;
