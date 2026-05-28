"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "../context/AuthContext";

interface SocailLoginProps {
  title: string;
}

const SocailLogin: React.FC<SocailLoginProps> = ({ title }) => {
  const { googleSignUp, githubSignUp } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("from") || "/";

  const handleGoogleSignUp = async () => {
    try {
      setError("");
      setLoading(true);
      await googleSignUp();
      router.push(redirectUrl);
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Failed to sign in with Google");
    } finally {
      setLoading(false);
    }
  };

  const handleGithubSignUp = async () => {
    try {
      setError("");
      setLoading(true);
      await githubSignUp();
      router.push(redirectUrl);
      router.refresh();
    } catch (err: any) {
      setError("Failed to access Github!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-center text-2xl w-full">
      <h1 className="uppercase border-b-2 border-gray-300 py-2 text-lg text-gray-500 font-semibold">
        Or {title} with
      </h1>
      {error && <span className="text-red-600 text-center text-sm py-2 block">{error}</span>}
      <div className="text-2xl flex gap-6 py-4 justify-center items-center">
        <button
          onClick={handleGoogleSignUp}
          disabled={loading}
          className="text-white px-4 py-2 bg-primary rounded-md shadow-lg flex items-center gap-2 hover:bg-opacity-90 transition cursor-pointer text-base"
        >
          <i className="fab fa-google"></i>
          <span>Google</span>
        </button>
        <button
          onClick={handleGithubSignUp}
          disabled={loading}
          className="text-white px-4 py-2 bg-primary rounded-md shadow-lg flex items-center gap-2 hover:bg-opacity-90 transition cursor-pointer text-base"
        >
          <i className="fab fa-github-square"></i>
          <span>Github</span>
        </button>
      </div>
    </div>
  );
};

export default SocailLogin;
