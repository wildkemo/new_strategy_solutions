"use client";

import React from "react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-zinc-950 pt-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-mesh opacity-20 pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative z-10 py-20 text-center px-6">
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-6xl">
          Get in Touch
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-zinc-400">
          Ready to transform your business? Let's discuss how our innovative IT solutions can drive your success. Contact us today.
        </p>
      </section>

      {/* Contact Cards */}
      <section className="relative z-10 container mx-auto px-6 pb-24">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Email */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 p-8 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/10">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20 group-hover:bg-cyan-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <h3 className="mb-2 text-xl font-bold text-white">Email Us</h3>
            <p className="mb-4 text-cyan-400 break-words font-medium">amr.elshimy@strategy-solution.com</p>
            <p className="text-sm text-zinc-400">Send us an email and we'll get back to you within 24 hours.</p>
          </div>

          {/* Visit */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 p-8 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/10">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 ring-1 ring-violet-500/20 group-hover:bg-violet-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h3 className="mb-2 text-xl font-bold text-white">Visit Us</h3>
            <p className="mb-4 text-violet-400 font-medium">Capital Mall, Unit 27</p>
            <p className="text-sm text-zinc-400">5th Settlement, Cairo, Egypt</p>
          </div>

          {/* Call */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 p-8 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/10">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20 group-hover:bg-emerald-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            </div>
            <h3 className="mb-2 text-xl font-bold text-white">Call Us</h3>
            <p className="mb-4 text-emerald-400 font-medium">+20 123 456 7890</p>
            <p className="text-sm text-zinc-400">Sun-Thu, 9 AM - 6 PM (GMT+3)</p>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative w-full h-[500px] border-y border-white/10 bg-zinc-900">
        <iframe
          src="https://www.google.com/maps/embed/v1/place?q=Egypt%20%2C%20new%20cairo%20%2C%205th%20settlement%20court%20%2C%20al%20nasr%20mall&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(90%)" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Strategy Solutions Location"
          className="opacity-80 hover:opacity-100 transition-opacity duration-500"
        ></iframe>
        <div className="absolute inset-0 pointer-events-none bg-zinc-950/20 mix-blend-overlay"></div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-zinc-950">
        <div className="container relative z-10 mx-auto px-6 text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-white md:text-5xl">
            Ready to Transform Your Business?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-xl text-zinc-300">
             Explore our comprehensive services and find the perfect solution for your needs.
          </p>
          <Link 
            href="/services" 
            className="inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-lg font-bold text-zinc-950 shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-transform hover:scale-105 hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
          >
            Explore Services
          </Link>
        </div>
      </section>
    </div>
  );
}
