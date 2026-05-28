"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { useAuth } from "../../context/AuthContext";

export default function ForgetPasswordPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const { forgetPassword } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data: any) => {
    try {
      setError("");
      setMessage("");
      setLoading(true);
      await forgetPassword(data.email);
      setMessage("Please check your email for further instructions!");
    } catch (err: any) {
      setError(err.message || "Failed to reset password!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-black">
      <Breadcrumbs title="Forget password" />
      <div className="container">
        <div
          className="flex gap-8 items-center justify-center py-12"
          style={{ minHeight: "60vh" }}
        >
          <div
            className="inline-block border-2 border-gray-200 p-8 rounded-md shadow-lg bg-white w-full max-w-[450px]"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <h2 className="text-2xl font-Poppins text-center font-bold text-gray-800">
                Reset your password
              </h2>

              {error && (
                <div className="p-3 bg-red-50 text-red-600 border border-red-200 rounded-md text-sm text-center">
                  {error}
                </div>
              )}

              {message && (
                <div className="p-3 bg-green-50 text-green-700 border border-green-200 rounded-md text-sm text-center font-semibold">
                  {message}
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  className="border border-gray-400 w-full px-4 py-2 focus:border-primary focus:outline-none rounded-md bg-white text-black"
                  placeholder="Enter Email"
                  type="email"
                  {...register("email", { required: true })}
                />
                {errors.email && (
                  <span className="text-red-600 text-xs block mt-1">This field is required</span>
                )}
              </div>

              <button
                className="w-full bg-primary text-white font-semibold py-3 px-4 rounded-md hover:bg-opacity-90 transition cursor-pointer"
                type="submit"
                disabled={loading}
              >
                {loading ? "Sending..." : "Submit"}
              </button>
              
              <h1 className="py-4 text-center text-sm text-gray-600">
                Already have an account?
                <Link className="text-primary font-bold px-2 hover:underline" href="/login">
                  Log in
                </Link>
              </h1>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
