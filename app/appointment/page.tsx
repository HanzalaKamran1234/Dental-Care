"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useServices from "../../hooks/useServices";
import Breadcrumbs from "../../components/Breadcrumbs";
import { useAuth } from "../../context/AuthContext";

export default function AppointmentPage() {
  const { currentUser, loading, addAppointment } = useAuth();
  const [services] = useServices();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Authenticated route guard simulation
  useEffect(() => {
    if (!loading && !currentUser?.email) {
      router.push("/login?from=/appointment");
    } else if (currentUser?.email) {
      setName(currentUser.displayName || "");
      setEmail(currentUser.email);
    }
  }, [currentUser, loading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !service || !date) return;

    try {
      setSubmitting(true);
      await addAppointment({
        name,
        email,
        service,
        date,
        message,
      });
      setSuccess(true);
      setService("");
      setDate("");
      setMessage("");
      
      // Redirect to dashboard to see the booked appointment after 2 seconds
      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !currentUser?.email) {
    return (
      <>
        <Breadcrumbs title="Appointment" />
        <div className="container py-32 text-center text-black">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-500 font-medium">Verifying patient credentials...</p>
        </div>
      </>
    );
  }

  return (
    <div className="text-black">
      <Breadcrumbs title="Appointment" />
      <div className="container py-16">
        <h1 className="text-4xl text-center font-bold font-Roboto">
          Drop your <span className="text-primary">Appointment</span>
        </h1>
        <p className="text-gray-400 py-2 text-center max-w-lg mx-auto">
          Have a question or just want to say hi? We'd love to hear from you.
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mt-8 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">First name:</label>
            <input
              className="border w-full px-4 py-2 border-gray-800 focus:border-primary focus:outline-none rounded-md bg-white text-black"
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email:</label>
            <input
              className="border w-full px-4 py-2 border-gray-800 focus:border-primary focus:outline-none rounded-md bg-white text-black"
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="services" className="block text-sm font-medium text-gray-700 mb-1">Services:</label>
            <select
              id="services"
              className="border w-full px-4 py-2 border-gray-800 focus:border-primary focus:outline-none rounded-md bg-white text-black"
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
            >
              <option value="">Select Services</option>
              {services.length > 0 &&
                services.map((srv) => (
                  <option key={srv.id} value={srv.title}>
                    {srv.title}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Date:</label>
            <input
              className="border w-full px-4 py-2 border-gray-800 focus:border-primary focus:outline-none rounded-md bg-white text-black"
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message:</label>
            <textarea
              className="border w-full px-4 py-2 border-gray-800 focus:border-primary focus:outline-none rounded-md bg-white text-black"
              rows={4}
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button 
            type="submit"
            disabled={submitting}
            className="bg-white mt-4 border border-primary text-black py-3 px-8 rounded-md hover:bg-primary hover:text-white transition font-medium cursor-pointer w-full md:w-auto"
          >
            {submitting ? "Booking..." : "Submit"}
          </button>

          {success && (
            <div className="p-4 bg-green-50 text-green-700 border border-green-200 rounded-md font-semibold text-center mt-4">
              ✓ Appointment successfully requested! Redirecting you to the patient dashboard...
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
