"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const getSlug = (title) =>
  title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");

const Services = () => {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSignInModal, setShowSignInModal] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch("/api/get_services/", { method: "GET" });
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        let data = await response.json();
        data = data.map((service) => ({
          ...service,
          features: service.features ? JSON.parse(service.features) : [],
          image: service.image ? service.image.replace('/uploads/', '') : null,
        }));
        setServices(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchServices();
  }, []);

  const handleRequestService = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/get_current_user/", {
        credentials: "include",
      });
      const data = await res.json();
      if (data && data.user) {
        window.location.href = "/request-service";
      } else {
        setShowSignInModal(true);
      }
    } catch (err) {
      setShowSignInModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-mesh opacity-20 pointer-events-none"></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="mb-12 text-center md:text-left">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-6xl">
            Our Services
          </h1>
          <p className="max-w-2xl text-lg text-zinc-400">
            We offer a comprehensive range of technology solutions designed to help your business thrive in the digital age.
          </p>
        </div>

        {isLoading && (
          <div className="flex h-64 items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-500/30 border-t-cyan-500"></div>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-center text-red-400">
            Error loading services: {error}
          </div>
        )}

        {!isLoading && !error && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service) => (
              <Link
                href={`/services/${getSlug(service.title)}`}
                key={service.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                {/* Image */}
                <div className="relative aspect-square w-full overflow-hidden bg-zinc-800">
                  {service.image ? (
                    <div 
                      className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url(/api/image/${service.image})` }}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-zinc-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-60"></div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-2 text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="line-clamp-3 text-sm text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="mt-auto pt-4 flex items-center text-sm font-medium text-cyan-500 opacity-0 transform translate-y-2 transition-all group-hover:opacity-100 group-hover:translate-y-0">
                    Learn more <span className="ml-1">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 flex justify-center">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-950 p-8 text-center shadow-2xl md:p-12 max-w-4xl w-full">
            <div className="relative z-10">
              <h2 className="mb-4 text-3xl font-bold text-white">Ready to Get Started?</h2>
              <p className="mb-8 text-lg text-zinc-400">
                Let's discuss how our IT solutions can transform your business.
              </p>
              <button
                onClick={handleRequestService}
                className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-8 py-3 text-lg font-bold text-zinc-950 transition-transform hover:scale-105 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25"
              >
                Request a Service
              </button>
            </div>
            
            {/* Decorative bg elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl"></div>
          </div>
        </div>
      </div>

      {/* Sign In Modal */}
      {showSignInModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-900 p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
            <button
              onClick={() => setShowSignInModal(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-white">Sign In Required</h3>
              <p className="mt-2 text-zinc-400">Please sign in to request a service.</p>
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
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
