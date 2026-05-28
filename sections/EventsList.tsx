"use client";

import React from "react";
import Link from "next/link";

const EventsList = () => {
  return (
    <div
      className="bg-no-repeat bg-center bg-contain text-black"
      style={{
        backgroundImage: `url(/images/event-bg.png)`,
      }}
    >
      <div className="container py-16">
        <div className="py-8 text-center">
          <h1 className="text-center text-4xl font-bold font-Roboto">
            Upcoming Events
          </h1>
          <p className="text-gray-400 py-2">
            Events can help build commitment and strengthen community support
            and understanding
          </p>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          <div className="shadow-2xl border-l-4 rounded-lg border-primary px-8 py-8 bg-white transform transition duration-200 hover:scale-105">
            <p className="font-Roboto text-gray-500 text-sm mb-2">
              <span className="font-semibold text-primary">Nov 14, 2021</span> &bull; <span> 12:00 am - 2:30 pm </span> &bull; New York
            </p>
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-xl font-Poppins font-bold py-2 hover:text-primary transition">
                <Link href="#">Dental Care For Life </Link>
              </h1>
              <Link href="#" className="flex items-center gap-2 hover:text-primary transition shrink-0">
                <span className="font-semibold text-sm">View More</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>

          <div className="shadow-2xl border-l-4 rounded-lg border-primary px-8 py-8 bg-white transform transition duration-200 hover:scale-105">
            <p className="font-Roboto text-gray-500 text-sm mb-2">
              <span className="font-semibold text-primary">Jan 10, 2022</span> &bull; <span> 12:00 am - 2:30 pm </span> &bull; New York
            </p>
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-xl font-Poppins font-bold py-2 hover:text-primary transition">
                <Link href="#">The Future of Care </Link>
              </h1>
              <Link href="#" className="flex items-center gap-2 hover:text-primary transition shrink-0">
                <span className="font-semibold text-sm">View More</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>

          <div className="shadow-2xl border-l-4 rounded-lg border-primary px-8 py-8 bg-white transform transition duration-200 hover:scale-105">
            <p className="font-Roboto text-gray-500 text-sm mb-2">
              <span className="font-semibold text-primary">Jan 25, 2022</span> &bull; <span> 12:00 am - 2:30 pm </span> &bull; New York
            </p>
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-xl font-Poppins font-bold py-2 hover:text-primary transition">
                <Link href="#">Your Health, Our Mission </Link>
              </h1>
              <Link href="#" className="flex items-center gap-2 hover:text-primary transition shrink-0">
                <span className="font-semibold text-sm">View More</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>

          <div className="shadow-2xl border-l-4 rounded-lg border-primary px-8 py-8 bg-white transform transition duration-200 hover:scale-105">
            <p className="font-Roboto text-gray-500 text-sm mb-2">
              <span className="font-semibold text-primary">Feb 05, 2022</span> &bull; <span> 12:00 am - 2:30 pm </span> &bull; New York
            </p>
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-xl font-Poppins font-bold py-2 hover:text-primary transition">
                <Link href="#">The Culture Of Care </Link>
              </h1>
              <Link href="#" className="flex items-center gap-2 hover:text-primary transition shrink-0">
                <span className="font-semibold text-sm">View More</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsList;
