"use client";

import { useEffect, useState } from "react";

export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
}

const useServices = () => {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetch("/fakeData/services.json")
      .then((response) => response.json())
      .then((data) => setServices(data))
      .catch((err) => console.error("Failed to fetch services:", err));
  }, []);

  return [services] as const;
};

export default useServices;
