"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import useServices, { Service } from "@/hooks/useServices";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServicesSidebar from "@/components/ServicesSidebar";

export default function ServiceDetailsPage() {
  const params = useParams();
  const serviceId = params?.serviceId as string;
  
  const [services] = useServices();
  const [data, setData] = useState<Service | null>(null);

  useEffect(() => {
    if (services.length > 0 && serviceId) {
      const found = services.find(
        (item) => parseInt(item.id.toString()) === parseInt(serviceId)
      );
      setData(found || null);
    }
  }, [serviceId, services]);

  if (!data) {
    return (
      <>
        <Breadcrumbs title="Loading Service..." />
        <div className="container py-32 text-center text-black">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-500 font-medium">Fetching details from procedures index...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Breadcrumbs title={data?.title} />
      <div className="container py-16 text-black">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <div className="rounded-lg overflow-hidden shadow-lg border border-gray-100 mb-6 bg-gray-50">
              <img 
                src={data?.image} 
                alt={data?.title} 
                className="w-full h-auto object-cover max-h-[500px]"
              />
            </div>
            <h1 className="text-3xl font-Poppins py-4 text-secondary font-bold">
              {data?.title}
            </h1>
            <p className="text-gray-600 font-Roboto leading-relaxed text-justify text-base">
              {data?.description}
            </p>
          </div>
          
          <div className="lg:mt-0 mt-12 bg-white border border-gray-100 shadow-xl rounded-lg overflow-hidden">
            <h1 className="text-2xl text-center px-4 py-4 font-Poppins bg-secondary text-white font-semibold tracking-wide">
              All Services
            </h1>
            <div className="divide-y divide-gray-100">
              {services.length > 0 &&
                services.map((service) => (
                  <ServicesSidebar key={service.id} service={service} />
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
