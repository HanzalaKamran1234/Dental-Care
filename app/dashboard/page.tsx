"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Breadcrumbs from "../../components/Breadcrumbs";
import { useAuth } from "../../context/AuthContext";

export default function DashboardPage() {
  const { currentUser, loading, appointments, cancelAppointment } = useAuth();
  const router = useRouter();
  
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState("");

  // Guard page for authenticated users only
  useEffect(() => {
    if (!loading && !currentUser?.email) {
      router.push("/login?from=/dashboard");
    }
  }, [currentUser, loading, router]);

  const handleCancel = async (id: string) => {
    if (confirm("Are you sure you want to cancel this appointment request?")) {
      try {
        setCancellingId(id);
        await cancelAppointment(id);
        setActionSuccess("Appointment cancelled successfully!");
        setTimeout(() => setActionSuccess(""), 4000);
      } catch (err) {
        console.error(err);
      } finally {
        setCancellingId(null);
      }
    }
  };

  if (loading || !currentUser?.email) {
    return (
      <>
        <Breadcrumbs title="Dashboard" />
        <div className="container py-32 text-center text-black">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-500 font-medium">Loading patient workspace...</p>
        </div>
      </>
    );
  }

  // Filter appointments for active user
  const userAppointments = appointments.filter(
    (app) => app.email.toLowerCase() === currentUser.email.toLowerCase()
  );

  return (
    <div className="text-black bg-gray-50 min-h-screen pb-16">
      <Breadcrumbs title="Patient Dashboard" />
      
      <div className="container py-12">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 bg-primary text-white rounded-full flex items-center justify-center font-bold text-3xl font-Poppins shadow-inner uppercase">
              {currentUser.displayName?.[0] || currentUser.email[0]}
            </div>
            <div>
              <h2 className="text-2xl font-bold font-Poppins text-gray-800">
                Welcome back, {currentUser.displayName || currentUser.email.split("@")[0]}!
              </h2>
              <p className="text-gray-500 font-Roboto text-sm">{currentUser.email}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-center min-w-[120px]">
              <span className="block text-3xl font-bold text-primary font-Poppins">{userAppointments.length}</span>
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Total Booked</span>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center min-w-[120px]">
              <span className="block text-3xl font-bold text-green-600 font-Poppins">
                {userAppointments.filter((a) => a.status === "Pending").length}
              </span>
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Pending</span>
            </div>
          </div>
        </div>

        {actionSuccess && (
          <div className="mb-6 p-4 bg-green-50 text-green-700 border border-green-200 rounded-md font-semibold text-center text-sm shadow-sm">
            {actionSuccess}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Booked Appointments List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
              <h3 className="text-xl font-Poppins font-bold text-gray-800 border-b pb-3 mb-4">
                Your Appointment Schedule
              </h3>
              
              {userAppointments.length === 0 ? (
                <div className="text-center py-12">
                  <i className="far fa-calendar-times text-6xl text-gray-300 mb-4 block"></i>
                  <p className="text-gray-500 font-medium font-Roboto text-lg">No appointments scheduled yet.</p>
                  <button 
                    onClick={() => router.push("/appointment")}
                    className="mt-4 px-6 py-2.5 bg-primary text-white font-semibold rounded-md hover:bg-opacity-95 transition text-sm uppercase cursor-pointer"
                  >
                    Schedule One Now
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {userAppointments.map((app) => (
                    <div key={app.id} className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="space-y-1">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-yellow-100 text-yellow-800">
                          {app.status}
                        </span>
                        <h4 className="text-lg font-bold text-secondary font-Poppins pt-1">{app.service}</h4>
                        <p className="text-sm font-semibold text-gray-700">
                          <i className="far fa-calendar-alt text-primary mr-1.5"></i>
                          Scheduled for: <span className="underline">{app.date}</span>
                        </p>
                        {app.message && (
                          <p className="text-xs text-gray-500 bg-gray-50 p-2 rounded border border-dashed border-gray-200 mt-2 italic font-Roboto">
                            "{app.message}"
                          </p>
                        )}
                      </div>
                      <div className="shrink-0">
                        <button
                          onClick={() => handleCancel(app.id)}
                          disabled={cancellingId === app.id}
                          className="px-4 py-2 border border-red-200 text-red-600 rounded-md text-sm font-semibold hover:bg-red-50 hover:border-red-300 transition cursor-pointer"
                        >
                          {cancellingId === app.id ? "Cancelling..." : "Cancel Appointment"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Side Info Cards */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
              <h3 className="text-xl font-Poppins font-bold text-gray-800 border-b pb-3 mb-4">
                Clinic Details
              </h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <i className="fas fa-map-marker-alt text-primary text-xl shrink-0 mt-0.5"></i>
                  <div>
                    <h5 className="font-bold text-sm text-gray-700">Address</h5>
                    <p className="text-xs text-gray-500">Wood Workshop, 562, Mallin Street New York, NY 100 254</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <i className="fas fa-phone-alt text-primary text-xl shrink-0 mt-0.5"></i>
                  <div>
                    <h5 className="font-bold text-sm text-gray-700">Contact Phones</h5>
                    <p className="text-xs text-gray-500">+1800 562 2487<br />+3215 546 8975</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <i className="far fa-clock text-primary text-xl shrink-0 mt-0.5"></i>
                  <div>
                    <h5 className="font-bold text-sm text-gray-700">Operational Hours</h5>
                    <p className="text-xs text-gray-500">Mon - Fri: 8:00 AM - 6:00 PM<br />Sat: 9:00 AM - 3:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
              <h3 className="text-xl font-Poppins font-bold text-gray-800 border-b pb-3 mb-4">
                Patient Actions
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => router.push("/appointment")}
                  className="w-full py-2.5 bg-primary text-white font-bold rounded-md hover:bg-opacity-95 transition text-sm text-center uppercase shadow cursor-pointer block"
                >
                  Book New Appointment
                </button>
                <button
                  onClick={() => router.push("/services")}
                  className="w-full py-2.5 bg-white border border-gray-300 text-gray-700 font-bold rounded-md hover:bg-gray-50 transition text-sm text-center uppercase cursor-pointer block"
                >
                  Browse Dental Services
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
