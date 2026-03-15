"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  validatePasswordResetForm,
  validateEmail,
} from "../../lib/formSanitizer";
import LoadingScreen from "../components/LoadingScreen";

export default function ForgotPassword() {
  const [form, setForm] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();

    const emailValidation = validateEmail(form.email);
    if (!emailValidation.isValid) {
      setFormError(emailValidation.error);
      return;
    }

    setIsLoading(true);
    setFormError("");

    try {
      const response = await fetch("/api/send_otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, purpose: "Reset Password" }),
      });

      const data = await response.json();

      if (response.ok && data.status === "success") {
        setFormSuccess("OTP sent successfully to your email!");
        setFormError("");
      } else {
        setFormError(data.message || "Failed to send OTP. Please try again.");
        setFormSuccess("");
      }
    } catch (error) {
      setFormError("An error occurred. Please try again.");
      setFormSuccess("");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    const validation = validatePasswordResetForm(form);

    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      setFormError(firstError);
      return;
    }

    const sanitizedData = validation.sanitized;

    setIsLoading(true);
    setFormError("");

    try {
      const response = await fetch("/api/reset_password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: sanitizedData.email,
          otp: sanitizedData.otp,
          password: sanitizedData.newPassword,
        }),
      });

      const data = await response.json();

      if (response.ok && data.status === "success") {
        setFormSuccess("Password reset successfully! Redirecting to login...");
        setFormError("");
        setTimeout(() => {
          window.location.href = "/login";
        }, 2000);
      } else {
        setFormError(data.message || "Failed to reset password.");
        setFormSuccess("");
      }
    } catch (error) {
      setFormError("An error occurred. Please try again.");
      setFormSuccess("");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 relative overflow-hidden px-4 py-24">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-mesh opacity-20"></div>
      
      {isLoading && <LoadingScreen />}

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 shadow-2xl backdrop-blur-xl">
        
        {/* Form Side */}
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
          <div className="mb-8 text-center lg:text-left">
            <h1 className="mb-2 text-3xl font-bold tracking-tight text-white">Reset Password</h1>
            <p className="text-zinc-400">Securely recover your account access</p>
          </div>

          {formSuccess && (
            <div className="mb-6 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4 text-center text-sm text-emerald-400">
              {formSuccess}
            </div>
          )}

          {formError && (
            <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-center text-sm text-red-400">
              {formError}
            </div>
          )}

          <form onSubmit={handleResetPassword} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Email Address</label>
              <div className="flex gap-2">
                <input
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="you@company.com"
                />
                <button
                  type="button"
                  onClick={handleSendOTP}
                  disabled={isLoading}
                  className="rounded-lg bg-cyan-500/10 px-4 py-2 text-xs font-bold text-cyan-400 border border-cyan-500/20 transition-all hover:bg-cyan-500/20 disabled:opacity-50"
                >
                  Send OTP
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">OTP Code</label>
              <input
                name="otp"
                type="text"
                required
                maxLength="6"
                value={form.otp}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                placeholder="Enter 6-digit code"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">New Password</label>
                <input
                  name="newPassword"
                  type="password"
                  required
                  value={form.newPassword}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Confirm Password</label>
                <input
                  name="confirmPassword"
                  type="password"
                  required
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-3 font-bold text-white shadow-lg transition-all hover:shadow-cyan-500/25 disabled:opacity-70"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? "Processing..." : "Reset Password"}
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-zinc-400">
            Remembered your password?{" "}
            <Link href="/login" className="font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
              Back to Login
            </Link>
          </div>
        </div>

        {/* Visual Side */}
        <div className="relative hidden lg:block bg-zinc-950">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-zinc-900 to-cyan-500/20"></div>
          <div className="absolute inset-0 flex items-center justify-center p-12">
            <div className="relative aspect-square w-full max-w-sm animate-float">
               <div className="absolute inset-0 rounded-full border border-violet-500/30 bg-gradient-to-tr from-violet-500/10 to-transparent blur-xl"></div>
               <div className="absolute inset-10 rounded-full border border-cyan-500/30 bg-gradient-to-bl from-cyan-500/10 to-transparent blur-md"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                 <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                    </svg>
                 </div>
                 <h2 className="text-2xl font-bold text-white mb-1">Account Recovery</h2>
                 <p className="text-xs text-zinc-500 font-mono tracking-widest uppercase">Encryption Enabled</p>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
