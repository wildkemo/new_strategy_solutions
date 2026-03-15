"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { validateLoginForm } from "../../lib/formSanitizer";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFormError("");

    // Validate and sanitize form data
    const validation = validateLoginForm(form);

    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      setFormError(firstError);
      setIsLoading(false);
      return;
    }

    const sanitizedData = validation.sanitized;

    try {
      const loginRequest = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: sanitizedData.email,
          password: sanitizedData.password,
        }),
      });

      if (!loginRequest.ok) {
        throw new Error("Login failed. Please try again.");
      } 
      
      const loginResponse = await loginRequest.json();

      if (loginResponse.status === "success") {
        if (loginResponse.isAdmin) {
          window.location.href = "/blank_admin";
        } else {
          window.location.href = "/services";
        }
      } else {
        setFormError(loginResponse.message || "Invalid credentials");
        setIsLoading(false);
      }
    } catch (error) {
      setFormError(error.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 relative overflow-hidden px-4 py-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-mesh opacity-20"></div>
      <div className="absolute top-[-10%] left-[-10%] h-[40vh] w-[40vh] rounded-full bg-cyan-500/10 blur-[100px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] h-[40vh] w-[40vh] rounded-full bg-violet-500/10 blur-[100px]"></div>

      <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 shadow-2xl backdrop-blur-xl lg:grid-cols-2">
        
        {/* Left Side: Form */}
        <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
          <div className="mb-8 text-center lg:text-left">
            <h1 className="mb-2 text-3xl font-bold tracking-tight text-white">Welcome Back</h1>
            <p className="text-zinc-400">Sign in to access your dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Email Address</label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                placeholder="you@company.com"
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-zinc-300">Password</label>
                <Link href="/forgot-password" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                  Forgot password?
                </Link>
              </div>
              <input
                name="password"
                type="password"
                required
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                placeholder="••••••••"
              />
            </div>

            {formError && (
              <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400 text-center">
                {formError}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-3 font-bold text-white shadow-lg transition-all hover:shadow-cyan-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? "Signing in..." : "Sign In"}
                {!isLoading && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4 transition-transform group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                )}
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-zinc-400">
            Don't have an account?{" "}
            <Link href="/register" className="font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
              Create an account
            </Link>
          </div>
        </div>

        {/* Right Side: Visual */}
        <div className="relative hidden lg:block bg-zinc-950">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-zinc-900 to-violet-500/20"></div>
          <div className="absolute inset-0 flex items-center justify-center p-12">
            <div className="relative aspect-square w-full max-w-sm animate-float">
               {/* 3D-like Abstract Shape CSS */}
               <div className="absolute inset-0 rounded-full border border-cyan-500/30 bg-gradient-to-tr from-cyan-500/10 to-transparent blur-xl"></div>
               <div className="absolute inset-10 rounded-full border border-violet-500/30 bg-gradient-to-bl from-violet-500/10 to-transparent blur-md"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                 <h2 className="text-3xl font-bold text-white mb-2">Strategy<br/>Solutions</h2>
                 <p className="text-sm text-cyan-400 font-mono">SECURE ACCESS</p>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
