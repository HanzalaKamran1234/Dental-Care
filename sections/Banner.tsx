"use client";

import React from "react";
import Link from "next/link";

const Banner = () => {
  return (
    <div
      className="bg-cover bg-no-repeat bg-center py-36 text-black"
      style={{
        backgroundImage: `url(/images/banner.png)`,
      }}
    >
      <div className="container">
        <h1 className="text-4xl md:text-6xl capitalize text-gray-800 font-medium mb-4 font-Poppins">
          Eat wisely, smile nicely
        </h1>
        <p className="max-w-md text-gray-600 font-Roboto text-lg leading-relaxed">
          Relax, this is going to be so easy. The smart way to find a dentist.{" "}
          <br />
          Get matched with a great dentist today. Seriously, it’s time.
        </p>
        <div className="mt-12">
          <Link
            href="/appointment"
            className="bg-primary border border-primary text-white px-6 py-3 font-semibold rounded hover:bg-transparent hover:text-primary transition inline-block uppercase text-sm tracking-wide"
          >
            Make an Appointment
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Banner;
