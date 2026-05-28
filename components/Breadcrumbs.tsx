"use client";

import React from "react";
import Link from "next/link";

interface BreadcrumbsProps {
  title?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ title = "" }) => {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary to-secondary">
        <div className="text-center text-white py-16">
          <h1 className="text-xl md:text-4xl py-2 font-Poppins font-semibold capitalize">
            {title}
          </h1>
          <span className="border-r-2 border-white px-2">
            <Link href="/" className="hover:underline">Home</Link>
          </span>
          <span className="px-2">{title}</span>
        </div>
      </div>
    </div>
  );
};

export default Breadcrumbs;
