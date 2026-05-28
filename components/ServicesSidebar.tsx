"use client";

import React from "react";
import Link from "next/link";
import { Service } from "../hooks/useServices";

interface ServicesSidebarProps {
  service: Service;
}

const ServicesSidebar: React.FC<ServicesSidebarProps> = ({ service }) => {
  const slug = service?.title
    .toLowerCase()
    .replace(/[^\w ]+/g, "")
    .replace(/ +/g, "-");

  return (
    <ul className="w-full">
      <li className="border border-l-4 border-primary px-4 py-4 text-lg font-Roboto hover:bg-secondary hover:text-white transition w-full text-black">
        <Link href={`/service/${service?.id}/${slug}`} className="block w-full">
          {service?.title}
        </Link>
      </li>
    </ul>
  );
};

export default ServicesSidebar;
