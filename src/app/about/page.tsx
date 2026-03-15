"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-zinc-950 pt-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-mesh opacity-20 pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-6xl">
            About Us
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-zinc-400 leading-relaxed">
            Strategy Solution is a leading IT talent outsourcing and consultancy firm in Egypt, with over two decades of experience. We are dedicated to excellence, client satisfaction, and the growth of Egyptian IT professionals.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="relative z-10 py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="glass rounded-3xl p-8 md:p-12">
              <h2 className="mb-6 text-3xl font-bold text-white">Who We Are</h2>
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  With a rich history spanning over 20 years, Strategy Solution has established itself as a trusted partner for businesses seeking top-tier IT talent and strategic consultancy.
                </p>
                <p>
                  Our deep understanding of the Egyptian market, combined with our global expertise, allows us to deliver tailored solutions that drive success. We are a team of seasoned professionals committed to bridging the gap between exceptional IT talent and organizations striving for digital transformation.
                </p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-2xl">
              <Image
                src="/images/Gemini_Generated_Image_lyolodlyolodlyol.png"
                alt="Team Illustration"
                width={800}
                height={600}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105 opacity-80 hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="relative z-10 py-16 px-6 bg-zinc-900/30">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">Our Mission & Values</h2>
            <p className="mx-auto max-w-2xl text-zinc-400">
              Empowering businesses with the right IT talent and strategic insights to achieve their goals.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Client-Centric",
                desc: "We prioritize our clients' needs and strive to exceed their expectations at every turn.",
                color: "cyan"
              },
              {
                title: "Quality First",
                desc: "We uphold the highest standards of quality, integrity, and professionalism in all our services.",
                color: "violet"
              },
              {
                title: "Innovation",
                desc: "We embrace innovation and constantly seek new ways to enhance our offerings and add value.",
                color: "emerald"
              }
            ].map((value, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-8 relative overflow-hidden group">
                <div className={`absolute top-0 right-0 -mr-8 -mt-8 h-24 w-24 rounded-full bg-${value.color}-500/20 blur-xl group-hover:bg-${value.color}-500/30 transition-colors`}></div>
                <h3 className={`mb-3 text-xl font-bold text-${value.color}-400 group-hover:text-${value.color}-300 transition-colors`}>{value.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-2xl">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h2 className="mb-6 text-3xl font-bold text-white">Our Legacy</h2>
                <p className="text-zinc-400 leading-relaxed mb-6">
                  Over the past two decades, Strategy Solution has played a pivotal role in shaping the IT landscape in Egypt. We have successfully partnered with numerous organizations, helping them realize complex projects and achieve sustainable growth.
                </p>
                <div className="flex items-center gap-4">
                  <div className="text-4xl font-bold text-white">20+</div>
                  <div className="text-sm text-zinc-500 uppercase tracking-wider font-semibold">Years of<br/>Excellence</div>
                </div>
              </div>
              <div className="relative min-h-[300px] bg-zinc-800">
                 <Image
                  src="/images/WhatsApp_Image_2025-06-08_at_20.37.40_9716fb98-removebg-preview.png"
                  alt="Legacy Banner"
                  fill
                  className="object-cover object-center opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-zinc-900 via-zinc-900/50 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32">
        <div className="container relative z-10 mx-auto px-6 text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-white md:text-5xl">
            Join Our Success Story
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-xl text-zinc-300">
             Partner with us to achieve your digital transformation goals.
          </p>
          <Link 
            href="/contact" 
            className="inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-lg font-bold text-zinc-950 shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-transform hover:scale-105 hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
