"use client";

import React, { useState, Suspense } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Breadcrumbs from "../../components/Breadcrumbs";
import SocailLogin from "../../components/SocailLogin";
import { useAuth } from "../../context/AuthContext";

function RegisterForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("from") || "/";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data: any) => {
    if (data.password !== data.reEnterPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setError("");
      setLoading(true);
      await signUp(data.email, data.password);
      router.push(redirectUrl);
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h2 className="text-2xl font-Poppins text-center font-bold text-gray-800">
        Log In Your Account
      </h2>
      
      {error && (
        <div className="p-3 bg-red-50 text-red-600 border border-red-200 rounded-md text-sm text-center">
          {error}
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

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
        <input
          type="password"
          placeholder="Password"
          className="border border-gray-400 w-full px-4 py-2 focus:border-primary focus:outline-none rounded-md bg-white text-black"
          {...register("password", { required: true })}
        />
        {errors.password && (
          <span className="text-red-600 text-xs block mt-1">This field is required</span>
        )}
      </div>

      <div>
        <label htmlFor="reEnterPassword" className="block text-sm font-medium text-gray-700 mb-1">Re-enter Password</label>
        <input
          type="password"
          placeholder="Re-enter Password"
          className="border border-gray-400 w-full px-4 py-2 focus:border-primary focus:outline-none rounded-md bg-white text-black"
          {...register("reEnterPassword", { required: true })}
        />
        {errors.reEnterPassword && (
          <span className="text-red-600 text-xs block mt-1">This field is required</span>
        )}
      </div>

      <button
        className="w-full bg-primary text-white font-semibold py-3 px-4 rounded-md hover:bg-opacity-90 transition cursor-pointer"
        type="submit"
        disabled={loading}
      >
        {loading ? "Registering..." : "Submit"}
      </button>
      
      <h1 className="py-4 text-center text-sm text-gray-600">
        Already have an account?
        <Link className="text-primary font-bold px-2 hover:underline" href="/login">
          Log in
        </Link>
      </h1>

      <SocailLogin title="Register" />
    </form>
  );
}

export default function RegisterPage() {
  return (
    <div className="text-black">
      <Breadcrumbs title="Register" />
      <div className="container">
        <div
          className="flex gap-8 items-center justify-center py-12"
          style={{ minHeight: "75vh" }}
        >
          <div
            className="inline-block border-2 border-gray-200 p-8 rounded-md shadow-lg bg-white w-full max-w-[450px]"
          >
            <Suspense fallback={
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-gray-500 text-xs font-semibold">Loading Form...</p>
              </div>
            }>
              <RegisterForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
