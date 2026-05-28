"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Menu = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Helper to determine if path is active
  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  return (
    <>
      <div className="flex flex-wrap border-b border-gray-100">
        <div className="w-full">
          <nav className="relative flex flex-wrap items-center justify-between px-2 py-3 bg-white">
            <div className="container px-4 mx-auto flex flex-wrap items-center justify-between">
              <div className="w-full relative flex justify-between lg:w-auto lg:static lg:block lg:justify-start">
                <Link
                  href="/"
                  className="text-sm font-bold leading-relaxed inline-flex items-center gap-2 mr-4 py-2 whitespace-nowrap uppercase text-black"
                >
                  <i className="fas fa-tooth text-4xl text-primary"></i>
                  <span className="text-2xl font-Poppins">
                    Aysha Dental <span className="text-primary">Care</span>
                  </span>
                </Link>
                <button
                  className="text-black cursor-pointer text-xl leading-none px-3 py-1 border border-solid border-transparent rounded bg-transparent block lg:hidden outline-none focus:outline-none"
                  type="button"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  <i className="fas fa-bars"></i>
                </button>
              </div>

              <div
                className={
                  "lg:flex flex-grow items-center" +
                  (menuOpen ? " flex" : " hidden")
                }
                id="navbar-info"
              >
                <ul className="flex flex-col lg:flex-row list-none lg:ml-auto w-full lg:w-auto">
                  <li className="nav-item">
                    <Link
                      href="/"
                      className={`px-3 py-2 flex items-center text-xs uppercase font-bold leading-snug hover:opacity-75 ${
                        isActive("/") ? "text-primary border-b-2 border-primary" : "text-black"
                      }`}
                    >
                      Home
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      href="/about"
                      className={`px-3 py-2 flex items-center text-xs uppercase font-bold leading-snug hover:opacity-75 ${
                        isActive("/about") ? "text-primary border-b-2 border-primary" : "text-black"
                      }`}
                    >
                      About Us
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      href="/services"
                      className={`px-3 py-2 flex items-center text-xs uppercase font-bold leading-snug hover:opacity-75 ${
                        isActive("/services") || pathname.startsWith("/service/") ? "text-primary border-b-2 border-primary" : "text-black"
                      }`}
                    >
                      Services
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      href="/contact"
                      className={`px-3 py-2 flex items-center text-xs uppercase font-bold leading-snug hover:opacity-75 ${
                        isActive("/contact") ? "text-primary border-b-2 border-primary" : "text-black"
                      }`}
                    >
                      Contact Us
                    </Link>
                  </li>
                  <li className="nav-item bg-primary text-white ml-0 lg:ml-4 rounded-md transition hover:bg-opacity-90">
                    <Link
                      href="/appointment"
                      className="px-4 py-2 flex items-center text-xs uppercase font-bold leading-snug text-white"
                    >
                      Get Appointment
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Menu;
