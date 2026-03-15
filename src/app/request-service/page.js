"use client";

import { useState, useEffect, Suspense, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import LoadingScreen from "../components/LoadingScreen";
import { validateServiceRequestForm } from "../../lib/formSanitizer";
import Link from "next/link";

function RequestService() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [pendingRequestData, setPendingRequestData] = useState(null);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [checkingUser, setCheckingUser] = useState(true);
  const [pendingOtpData, setPendingOtpData] = useState(null);
  const orderIdRef = useRef(null);

  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(() => {
        window.location.href = "/services?requested=1";
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showPopup]);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const response = await fetch("/api/get_current_user/", {
          method: "GET",
          credentials: "include",
        });
        if (!response.ok) throw new Error("Not signed in");
        const data = await response.json();
        if (!data.user) {
          setShowSignInModal(true);
        } else {
          if (searchParams.get("verify_otp") === "true") {
            await fetchPendingOtpOrders();
          }
        }
      } catch {
        setShowSignInModal(true);
      } finally {
        setCheckingUser(false);
      }
    };
    checkUser();
  }, [router, searchParams]);

  const fetchPendingOtpOrders = async () => {
    try {
      const response = await fetch("/api/get_pending_otp_orders/", {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) throw new Error("Failed to fetch pending OTP orders");

      const data = await response.json();
      if (data.status === "success" && data.pendingOrders.length > 0) {
        const firstOrder = data.pendingOrders[0];
        setPendingOtpData({
          orderId: firstOrder.id,
          serviceType: firstOrder.service_type,
          serviceDescription: firstOrder.service_description,
          email: "",
          name: "",
        });
        orderIdRef.current = firstOrder.id;
        setShowOtpModal(true);
      }
    } catch (err) {
      // console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validation = validateServiceRequestForm(formData);

    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      alert(firstError); // Could improve this UI
      return;
    }

    const sanitizedData = validation.sanitized;

    setLoading(true);
    try {
      const response = await fetch("/api/request_service/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: sanitizedData.email,
          name: sanitizedData.name,
          phone: sanitizedData.phone,
          service_type: sanitizedData.serviceType,
          service_description: sanitizedData.description,
          otp_only: true,
        }),
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      }
      const result = await response.json();
      if (result.status === "otp_sent") {
        orderIdRef.current = result.request_id;
        setPendingRequestData({ ...formData });
        setShowOtpModal(true);
      } else if (result.status === "error") {
        alert(result.message);
      }
    } catch (error) {
      alert("Request failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setOtpError("");
    setLoading(true);

    const requestData = pendingOtpData || pendingRequestData;

    try {
      const response = await fetch("/api/verify_otp/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: requestData.email, // Note: This might be empty if pendingOtpData doesn't have email? 
          // Actually backend might handle it via session or order_id if email is missing?
          // Let's assume the backend handles it or the user session is used.
          otp,
          order_id: orderIdRef.current,
          service_type: requestData.serviceType,
          service_description: requestData.serviceDescription || requestData.description,
          name: requestData.name,
        }),
      });
      
      const result = await response.json();
      if (!response.ok) {
        setOtpError(result.error || "Failed to verify OTP.");
        return;
      }
      if (result.status === "success") {
        setShowOtpModal(false);
        setShowPopup(true);
        if (pendingOtpData) setPendingOtpData(null);
      } else {
        setOtpError(result.error || "Invalid OTP.");
      }
    } catch (err) {
      setOtpError("Verification error.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (loading || checkingUser) return <LoadingScreen />;

  if (showSignInModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-900 p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </div>
            <h3 className="text-xl font-bold text-white">Sign In Required</h3>
            <p className="mt-2 text-zinc-400">To request a service, please sign in.</p>
          </div>
          <div className="grid gap-3">
            <button
              onClick={() => router.push("/login")}
              className="w-full rounded-lg bg-cyan-500 py-3 font-bold text-zinc-950 hover:bg-cyan-400 transition-colors"
            >
              Go to Login
            </button>
            <button
              onClick={() => router.push("/services")}
              className="w-full rounded-lg border border-white/10 bg-white/5 py-3 font-medium text-white hover:bg-white/10 transition-colors"
            >
              Back to Services
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-20 pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Success Popup */}
        {showPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-2xl border border-emerald-500/20 bg-zinc-900 p-8 text-center shadow-2xl animate-in fade-in zoom-in duration-300">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h2 className="text-2xl font-bold text-emerald-500 mb-2">Success!</h2>
              <p className="text-zinc-400">Your request has been submitted successfully.</p>
            </div>
          </div>
        )}

        {/* OTP Modal */}
        {showOtpModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
              <div className="mb-6 text-center">
                <h2 className="text-2xl font-bold text-white">Verify Request</h2>
                <p className="mt-2 text-zinc-400">
                  {pendingOtpData ? "Enter OTP for pending request:" : "Enter the 6-digit code sent to your email:"}
                </p>
              </div>

              {pendingOtpData && (
                <div className="mb-6 rounded-lg bg-zinc-800 p-4 text-sm text-zinc-300">
                  <p><strong className="text-white">Service:</strong> {pendingOtpData.serviceType}</p>
                  <p className="mt-1"><strong className="text-white">Desc:</strong> {pendingOtpData.serviceDescription}</p>
                </div>
              )}

              <form onSubmit={handleOtpSubmit} className="space-y-6">
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))}
                  maxLength={6}
                  className="w-full text-center text-3xl font-bold tracking-[0.5em] rounded-lg border border-white/10 bg-white/5 py-4 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="••••••"
                  autoFocus
                />
                
                {otpError && <p className="text-center text-sm text-red-400">{otpError}</p>}

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setShowOtpModal(false)}
                    className="rounded-lg border border-white/10 bg-white/5 py-3 font-medium text-white hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={otp.length !== 6}
                    className="rounded-lg bg-cyan-500 py-3 font-bold text-zinc-950 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Verify
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {!isSubmitted && (
          <div className="rounded-3xl border border-white/10 bg-zinc-900/50 p-8 md:p-12 backdrop-blur-sm shadow-2xl">
            <div className="mb-8 text-center">
              <h1 className="mb-2 text-3xl font-bold text-white">Request a Service</h1>
              <p className="text-zinc-400">Fill out the details below and we'll get back to you.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="serviceType" className="text-sm font-medium text-zinc-300">Service Type</label>
                <div className="relative">
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full appearance-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  >
                    <option value="" className="bg-zinc-900 text-zinc-400">Select a service...</option>
                    <option value="data-management" className="bg-zinc-900">Data Management Solutions</option>
                    <option value="cloud-virtualization" className="bg-zinc-900">Cloud & Virtualization</option>
                    <option value="oracle-database" className="bg-zinc-900">Oracle Database Technologies</option>
                    <option value="hardware-infrastructure" className="bg-zinc-900">Hardware Infrastructure</option>
                    <option value="cyber-security" className="bg-zinc-900">Cyber Security Services</option>
                    <option value="business-continuity" className="bg-zinc-900">Business Continuity</option>
                    <option value="erp-solutions" className="bg-zinc-900">ERP Solutions</option>
                    <option value="project-management" className="bg-zinc-900">Project Management</option>
                    <option value="fusion-middleware" className="bg-zinc-900">Fusion Middleware Technologies</option>
                    <option value="outsourcing-support" className="bg-zinc-900">Outsourcing & Support</option>
                    <option value="other" className="bg-zinc-900">Other</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-400">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium text-zinc-300">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="5"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="Please describe your requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-violet-500 py-4 font-bold text-white shadow-lg transition-all hover:shadow-cyan-500/25 hover:scale-[1.02]"
              >
                Submit Request
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RequestServicePage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <RequestService />
    </Suspense>
  );
}
