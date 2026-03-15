"use client";

import { useState } from "react";
import Link from "next/link";
import { validateRegistrationForm } from "../../lib/formSanitizer";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    companyName: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showUserExists, setShowUserExists] = useState(false);
  const [userExistsMessage, setUserExistsMessage] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOtpVerification = async () => {
    if (otp.length !== 6) return;
    setIsLoading(true);

    try {
      const verification = await fetch("/api/verify/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: form.email,
          otp: otp,
          purpose: "register",
        }),
      });

      if (verification.ok) {
        const verificationResponse = await verification.json();
        if (verificationResponse.status === "success") {
          setFormError("");

          const insertCustomer = await fetch("/api/insert_new_customer/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              name: form.name,
              email: form.email,
              phone: form.phone,
              company_name: form.companyName,
              password: form.password,
            }),
          });

          if (insertCustomer.ok) {
            const insertResponse = await insertCustomer.json();
            if (insertResponse.status === "success") {
              // Auto-login after successful registration
              const loginCustomer = await fetch("/api/login/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                  email: form.email,
                  password: form.password,
                }),
              });

              if (loginCustomer.ok) {
                const loginResponse = await loginCustomer.json();
                if (loginResponse.status === "success") {
                  window.location.href = "/services";
                } else {
                  setFormError(loginResponse.message || "Login failed after registration.");
                }
              }
            } else {
              setFormError(insertResponse.message || "Failed to register user.");
            }
          }
        } else {
          setOtpError("Invalid OTP. Please try again.");
        }
      } else {
        setOtpError("Verification failed. Please check your connection.");
      }
    } catch (err) {
      setOtpError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFormError("");

    const validation = validateRegistrationForm(form);

    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      setFormError(firstError);
      setIsLoading(false);
      return;
    }

    const sanitizedData = validation.sanitized;

    try {
      const registerRequest = await fetch("/api/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name: sanitizedData.name,
          email: sanitizedData.email,
          phone: sanitizedData.phone,
          password: sanitizedData.password,
          company_name: sanitizedData.companyName,
        }),
      });

      if (!registerRequest.ok) {
        let errorText = await registerRequest.text();
        let errorMsg = "";
        try {
          const errorObj = JSON.parse(errorText);
          errorMsg = errorObj.message || errorObj.error || errorText;
        } catch {
          errorMsg = errorText;
        }
        
        if (registerRequest.status === 409 || (errorMsg && errorMsg.toLowerCase().includes("already"))) {
          setUserExistsMessage("This email is already registered.");
          setShowUserExists(true);
          setIsLoading(false);
          return;
        }
        throw new Error(errorMsg);
      } 
      
      const registerResponse = await registerRequest.json();

      if (registerResponse.status === "success") {
        setShowOtpModal(true);
        // Keep loading state true until OTP is done? Or false to allow interaction?
        // Let's set false so they can interact with OTP modal
        setIsLoading(false);
      } else {
        if (registerResponse.message && registerResponse.message.toLowerCase().includes("already exists")) {
          setShowUserExists(true);
        } else {
          setFormError(registerResponse.message);
        }
        setIsLoading(false);
      }
    } catch (error) {
      setFormError(error.message || "Registration failed");
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 relative overflow-hidden px-4 py-24">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-mesh opacity-20"></div>
      
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 shadow-2xl backdrop-blur-xl p-8 md:p-12">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-white">Create Account</h1>
          <p className="text-zinc-400">Join Strategy Solutions today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Full Name</label>
              <input
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Phone Number</label>
              <input
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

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
            <label className="text-sm font-medium text-zinc-300">Company Name</label>
            <input
              name="companyName"
              required
              value={form.companyName}
              onChange={handleChange}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
              placeholder="Company Ltd."
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Password</label>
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
              {isLoading ? "Processing..." : "Create Account"}
            </span>
            <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-zinc-400">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
            Sign in here
          </Link>
        </div>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setShowOtpModal(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-white">Verify Your Email</h3>
              <p className="mt-2 text-zinc-400">Enter the 6-digit code sent to your email</p>
            </div>

            <div className="space-y-6">
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))}
                className="w-full text-center text-3xl font-bold tracking-[0.5em] rounded-lg border border-white/10 bg-white/5 py-4 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                placeholder="••••••"
                maxLength={6}
                autoFocus
              />
              
              {otpError && (
                <p className="text-center text-sm text-red-400">{otpError}</p>
              )}

              <button
                onClick={handleOtpVerification}
                disabled={otp.length !== 6 || isLoading}
                className="w-full rounded-lg bg-cyan-500 py-3 font-bold text-zinc-950 transition-all hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Verifying..." : "Verify & Continue"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Exists Popup */}
      {showUserExists && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-900 p-6 shadow-2xl">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Account Exists</h3>
              <p className="text-zinc-400 mb-6">{userExistsMessage || "This email is already registered."}</p>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setShowUserExists(false)}
                  className="rounded-lg border border-white/10 bg-white/5 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  Cancel
                </button>
                <Link 
                  href="/login"
                  className="flex items-center justify-center rounded-lg bg-cyan-500 py-2 text-sm font-medium text-zinc-950 hover:bg-cyan-400"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
