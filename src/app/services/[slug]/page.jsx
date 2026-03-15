"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import LoadingScreen from "../../components/LoadingScreen";

const getSlug = (title) =>
  title
    ?.toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");

export default function ServicePage() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [otpSent, setOtpSent] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [otp, setOtp] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const orderIdRef = useRef(null);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await fetch("/api/get_services/");
        const services = await res.json();
        let found = services.find((s) => getSlug(s.title) === slug);
        if (found) {
          found.features = JSON.parse(found.features || "[]");
          if (found.image) {
            found.image = `/api/image/${found.image.replace('/uploads/', '')}`;
          }
          setService(found);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [slug]);

  const requestService = async () => {
    setLoading(true);
    try {
      const userRes = await fetch("/api/get_current_user/", {
        credentials: "include",
      });
      const userData = await userRes.json();
      
      if (!userData.user) {
        setShowSignInModal(true);
        setLoading(false);
        return;
      }

      const response = await fetch("/api/request_service/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          service_type: service.title,
          service_description: service.description,
          otp_only: true,
        }),
      });

      const result = await response.json();
      if (result.status === "otp_sent") {
        orderIdRef.current = result.request_id;
        setShowOtpModal(true);
        setOtpSent(true);
      } else {
        alert(result.message || "Failed to send OTP");
      }
    } catch (err) {
      alert("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setOtpError("");
    setLoading(true);

    try {
      const response = await fetch("/api/verify_otp/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          otp,
          order_id: orderIdRef.current,
        }),
      });
      
      const result = await response.json();
      if (result.status === "success") {
        setShowOtpModal(false);
        setShowPopup(true);
      } else {
        setOtpError(result.error || "Invalid OTP");
      }
    } catch (err) {
      setOtpError("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingScreen />;

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Service Not Found</h2>
          <Link href="/services" className="text-cyan-400 hover:underline">Back to Services</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-20 pointer-events-none"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-zinc-500">
          <Link href="/" className="hover:text-cyan-400">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-cyan-400">Services</Link>
          <span>/</span>
          <span className="text-zinc-300">{service.title}</span>
        </nav>

        {/* Hero Section */}
        <div className="glass rounded-3xl p-8 md:p-12 mb-12 shadow-2xl border border-white/10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
             <div className="order-2 lg:order-1">
                <span className="inline-block rounded-full bg-cyan-500/10 px-4 py-1 text-sm font-semibold text-cyan-400 ring-1 ring-cyan-500/20 mb-6 uppercase tracking-wider">
                  {service.category || "Service Detail"}
                </span>
                <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl leading-tight">
                  {service.title}
                </h1>
                <p className="mb-8 text-lg text-zinc-400 leading-relaxed max-w-xl">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={requestService}
                    className="rounded-full bg-cyan-500 px-8 py-3 font-bold text-zinc-950 shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 hover:bg-cyan-400"
                  >
                    Request this Service
                  </button>
                  <Link
                    href="/services"
                    className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-medium text-white transition-all hover:bg-white/10"
                  >
                    View All Services
                  </Link>
                </div>
             </div>
             
             <div className="order-1 lg:order-2">
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 group shadow-2xl shadow-cyan-500/5">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-zinc-700">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent"></div>
                </div>
             </div>
          </div>
        </div>

        {/* Features Section */}
        {service.features && service.features.length > 0 && (
          <div className="mb-20">
            <div className="mb-12 text-center lg:text-left">
              <h2 className="mb-2 text-3xl font-bold text-white">Key Features</h2>
              <div className="h-1.5 w-20 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 mx-auto lg:mx-0"></div>
            </div>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {service.features.map((feature, idx) => (
                <div key={idx} className="glass-card rounded-2xl p-8 relative overflow-hidden group">
                   <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-cyan-400 border border-white/10 transition-colors group-hover:bg-cyan-500/10 group-hover:border-cyan-500/20">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                   </div>
                   <h3 className="mb-2 text-xl font-bold text-white">{feature.name}</h3>
                   <p className="text-sm text-zinc-400 leading-relaxed">{feature.description}</p>
                   <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-cyan-500/5 blur-2xl transition-all group-hover:bg-cyan-500/10"></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 p-8 text-center border border-white/10 shadow-2xl md:p-12">
           <h2 className="mb-4 text-3xl font-bold text-white">Need This Solution?</h2>
           <p className="mb-8 text-zinc-400 max-w-2xl mx-auto">
             Contact us today for a detailed consultation on how we can implement {service.title} for your business.
           </p>
           <button
              onClick={requestService}
              className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-10 py-4 text-lg font-bold text-zinc-950 transition-all hover:scale-105 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30"
            >
              Request Service Now
            </button>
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
              <h3 className="text-2xl font-bold text-white">Verify Your Request</h3>
              <p className="mt-2 text-zinc-400">Enter the 6-digit code sent to your email</p>
            </div>

            <form onSubmit={handleOtpSubmit} className="space-y-6">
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
                type="submit"
                disabled={otp.length !== 6 || loading}
                className="w-full rounded-lg bg-cyan-500 py-3 font-bold text-zinc-950 transition-all hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Verifying..." : "Verify & Submit"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl border border-emerald-500/20 bg-zinc-900 p-8 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Request Sent!</h2>
            <p className="text-zinc-400 mb-6">Our team will contact you shortly regarding your interest in {service.title}.</p>
            <button 
              onClick={() => {
                setShowPopup(false);
                window.location.href = "/services";
              }}
              className="w-full rounded-lg bg-emerald-500 py-3 font-bold text-zinc-950 hover:bg-emerald-400"
            >
              Return to Services
            </button>
          </div>
        </div>
      )}

      {/* Sign In Required Modal */}
      {showSignInModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-900 p-8 shadow-2xl">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-white">Sign In Required</h3>
              <p className="mt-2 text-zinc-400">You must be signed in to request a service.</p>
            </div>
            <div className="grid gap-3">
              <Link
                href="/login"
                className="flex w-full items-center justify-center rounded-lg bg-cyan-500 py-3 font-bold text-zinc-950 hover:bg-cyan-400"
              >
                Sign In
              </Link>
              <button
                onClick={() => setShowSignInModal(false)}
                className="w-full rounded-lg border border-white/10 bg-white/5 py-3 font-medium text-white hover:bg-white/10"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
