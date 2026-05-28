"use client";

import React, { useState } from "react";
import Breadcrumbs from "../../components/Breadcrumbs";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <div className="text-black">
      <Breadcrumbs title="Contact us" />
      
      <div className="container py-16">
        <div className="pb-8">
          <h1 className="text-4xl font-bold font-Roboto">
            Drop a <span className="text-primary">Message</span>
          </h1>
          <p className="text-gray-400 py-2">
            Have a question or just want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-12 gap-8 justify-between">
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">First name:</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border w-full px-4 py-2 border-gray-400 focus:border-primary focus:outline-none rounded-md bg-white text-black"
                  type="text"
                  id="name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email:</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border w-full px-4 py-2 border-gray-400 focus:border-primary focus:outline-none rounded-md bg-white text-black"
                  type="email"
                  id="email"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message:</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="border w-full px-4 py-2 border-gray-400 focus:border-primary focus:outline-none rounded-md bg-white text-black"
                  rows={4}
                  id="message"
                  required
                />
              </div>

              <button 
                type="submit"
                className="bg-white border border-primary text-black py-3 px-8 rounded-md hover:bg-primary hover:text-white transition font-medium cursor-pointer"
              >
                Submit
              </button>

              {submitted && (
                <div className="p-3 bg-green-50 text-green-700 border border-green-200 rounded-md font-semibold text-sm">
                  Thank you! Your message has been sent successfully. We will get back to you shortly.
                </div>
              )}
            </form>
          </div>

          <div className="lg:px-12">
            <h1 className="text-4xl py-2 font-Poppins font-semibold mb-4">
              Get In <span className="text-primary">Touch</span>
            </h1>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="shrink-0 mt-1">
                  <i className="fas fa-map-marker-alt text-3xl text-secondary"></i>
                </div>
                <div className="px-6">
                  <p className="text-gray-600 font-Roboto leading-relaxed">
                    Wood Workshop, 562, Mallin Street New Youk, NY 100 254
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="shrink-0 mt-1">
                  <i className="far fa-envelope text-3xl text-secondary"></i>
                </div>
                <div className="px-6 text-gray-600 font-Roboto">
                  <p>info@adc.com</p>
                  <p>support@adc.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="shrink-0 mt-1">
                  <i className="fas fa-phone text-3xl text-secondary"></i>
                </div>
                <div className="px-6 font-bold text-gray-700 font-Roboto">
                  <p>+ 1800 562 2487</p>
                  <p>+ 3215 546 8975</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <iframe
        className="w-full h-96 border-0 shadow-inner"
        width="100%"
        height="100%"
        marginHeight={0}
        marginWidth={0}
        title="map"
        scrolling="no"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3746840.9284193553!2d88.10075845061293!3d23.495632628138665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30adaaed80e18ba7%3A0xf2d28e0c4e1fc6b!2sBangladesh!5e0!3m2!1sen!2sus!4v1633349781164!5m2!1sen!2sus"
      ></iframe>
    </div>
  );
}
