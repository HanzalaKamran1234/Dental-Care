"use client";

import React from "react";
import Link from "next/link";
import { Service } from "../hooks/useServices";

interface ServicesItemProps {
  service: Service;
}

const ServicesItem: React.FC<ServicesItemProps> = ({ service }) => {
  const { id, title, description, image } = service;
  const slug = title
    .toLowerCase()
    .replace(/[^\w ]+/g, "")
    .replace(/ +/g, "-");

  return (
    <div className="hover:shadow-xl bg-white px-4 py-6 border border-gray-100 rounded-lg shadow-sm transition flex flex-col justify-between h-full text-black">
      <div>
        <div className="rounded-md overflow-hidden aspect-[4/3] relative bg-gray-50 flex items-center justify-center">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
        </div>
        <div>
          <h1 className="text-2xl text-center font-Poppins py-4 text-secondary font-semibold hover:text-primary transition">
            <Link href={`/service/${id}/${slug}`}>{title}</Link>
          </h1>
          <p className="text-gray-600 text-sm leading-relaxed text-center">
            {description.slice(0, 110)}...
          </p>
        </div>
      </div>
      <div className="mt-6 text-center">
        <Link
          href={`/service/${id}/${slug}`}
          className="bg-primary border border-primary text-white px-6 py-2.5 font-medium uppercase rounded text-sm hover:bg-transparent hover:text-primary transition inline-block w-full tracking-wide"
        >
          Read more
        </Link>
      </div>
    </div>
  );
};

export default ServicesItem;
