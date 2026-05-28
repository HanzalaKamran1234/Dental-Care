"use client";

import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-gray-500 min-h-[60vh] flex items-center justify-center text-center py-20 text-white">
      <div className="container max-w-xl px-4">
        <h1 className="text-9xl text-red-300 font-Poppins font-bold tracking-tight">
          404
        </h1>
        <h2 className="text-5xl text-white font-Poppins py-4 font-semibold leading-tight">
          oops! Page not found
        </h2>
        <p className="text-lg text-gray-200 font-Poppins leading-relaxed mb-8">
          Oops! The page you are looking for does not exist. It might have been
          moved or deleted.
        </p>
        <Link 
          href="/" 
          className="px-6 py-3 bg-primary text-white font-semibold rounded-md hover:bg-opacity-90 transition inline-block uppercase text-sm tracking-wide shadow-lg border border-primary"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
