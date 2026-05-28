"use client";

import React, { useState } from "react";
import Link from "next/link";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <div className="bg-gray-100 py-16">
      <div className="container lg:flex lg:text-left lg:justify-between gap-8">
        <div className="lg:w-1/3">
          <div className="flex items-center gap-2">
            <i className="fas fa-tooth text-4xl text-primary"></i>
            <span className="text-2xl font-Poppins">
              Aysha Dental <span className="text-primary">Care</span>
            </span>
          </div>
          <p className="text-justify py-4 text-gray-600">
            To have your lawn look its best, trust Landscaping & Garening, Inc.
            to get the job done right. We take a great deal of pride in the
            quality of our work. we understand what complete customer
            satisfaction means customer satisfaction.
          </p>
          <div className="text-primary text-2xl flex gap-3">
            <a
              rel="noreferrer"
              target="_blank"
              href="https://www.facebook.com/"
              className="hover:opacity-75"
            >
              <i className="fab fa-facebook-square"></i>
            </a>
            <a
              rel="noreferrer"
              target="_blank"
              href="https://www.instagram.com/"
              className="hover:opacity-75"
            >
              <i className="fab fa-instagram-square"></i>
            </a>
            <a 
              rel="noreferrer" 
              target="_blank" 
              href="https://twitter.com/"
              className="hover:opacity-75"
            >
              <i className="fab fa-twitter-square"></i>
            </a>
            <a
              rel="noreferrer"
              target="_blank"
              href="https://www.linkedin.com/"
              className="hover:opacity-75"
            >
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>
        
        <div className="lg:w-1/3 py-8 lg:py-0">
          <h1 className="text-2xl font-Poppins text-black font-semibold mb-4">Quick Links</h1>
          <ul className="space-y-2">
            <li className="hover:text-primary transition">
              <Link href="/">Home</Link>
            </li>
            <li className="hover:text-primary transition">
              <Link href="/about">About Us</Link>
            </li>
            <li className="hover:text-primary transition">
              <Link href="/services">Services</Link>
            </li>
            <li className="hover:text-primary transition">
              <Link href="/contact">Contact us</Link>
            </li>
          </ul>
        </div>

        <div className="lg:w-1/3">
          <h1 className="text-2xl font-Poppins text-black font-semibold mb-4">Subscribe</h1>
          <form onSubmit={handleSubscribe} className="py-4 flex flex-col gap-2">
            <div className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border px-4 border-primary border-r-0 py-3 pr-3 rounded-l-md focus:outline-none w-full bg-white text-black"
                placeholder="Your Email Address"
                required
              />
              <button 
                type="submit" 
                className="bg-primary border border-primary text-white px-8 rounded-r-md hover:bg-transparent hover:text-primary transition cursor-pointer"
              >
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
            {subscribed && (
              <span className="text-green-600 font-medium text-sm">
                Successfully subscribed to newsletter!
              </span>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Footer;
