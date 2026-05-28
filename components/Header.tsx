"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { currentUser, logout } = useAuth();
  
  return (
    <div className="bg-gray-100">
      <div className="container flex items-center justify-between py-2">
        <div className="hidden md:flex">
          <span className="border-r-2 border-black px-2">
            <i className="far fa-envelope w-5 text-primary"></i>
            info@adc.com
          </span>
          <span className="px-2">
            <i className="fas fa-phone text-primary"></i> +8801600000000
          </span>
        </div>
        <div className="flex items-center justify-between text-primary">
          {currentUser?.email ? (
            <>
              <span className="font-bold border-r-2 border-black px-2">
                Welcome, {currentUser.displayName || currentUser.email}
              </span>
              <span className="flex items-center">
                <Link href="/dashboard" className="px-2 text-secondary font-bold hover:underline">
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="px-4 font-bold text-red-500 hover:text-red-700 cursor-pointer"
                >
                  Logout
                </button>
              </span>
            </>
          ) : (
            <>
              <span className="border-r-2 border-black px-2 hover:underline">
                <Link href="/login">Login</Link>
              </span>
              <span className="px-2 hover:underline">
                <Link href="/register">Register</Link>
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
