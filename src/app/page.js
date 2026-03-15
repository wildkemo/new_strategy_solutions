"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-zinc-950 text-zinc-50 selection:bg-cyan-500/30">
      
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-mesh opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/50 to-zinc-950"></div>
        
        <div className="container relative z-10 mx-auto px-6 text-center">
          <div className="animate-float mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/5 shadow-2xl backdrop-blur-xl border border-white/10">
             <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-cyan-400 to-violet-500 blur-lg opacity-80 absolute"></div>
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-white relative z-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          
          <h1 className="mx-auto mb-6 max-w-4xl text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
            Empowering Business with <br/>
            <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent neon-text">
              Innovative Strategy
            </span>
          </h1>
          
          <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-400 md:text-xl">
            We provide cutting-edge IT consulting, cloud computing, and cybersecurity services to help your business thrive in the digital age.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link 
              href="/services" 
              className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-cyan-500/10 px-8 py-4 text-lg font-bold text-cyan-400 ring-1 ring-cyan-500/50 transition-all hover:bg-cyan-500/20 hover:ring-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]"
            >
              <span>Explore Our Services</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5 transition-transform group-hover:translate-x-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            
            <Link 
              href="/contact" 
              className="rounded-full px-8 py-4 text-lg font-medium text-zinc-300 transition-colors hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative py-24">
        <div className="container mx-auto px-6">
          <div className="glass rounded-3xl p-8 md:p-12 lg:p-16">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="mb-6 text-3xl font-bold tracking-tight text-white md:text-4xl">
                  Who We Are
                </h2>
                <div className="space-y-6 text-zinc-400 leading-relaxed">
                  <p>
                    Strategy Solution is a distinguished provider of specialized Information Technology talent outsourcing and consultancy services, headquartered in Cairo, Egypt. With over two decades of experience in the regional IT sector, our team possesses the expertise and capabilities required to deliver a comprehensive suite of services.
                  </p>
                  <p>
                    We empower our clients by offering high-caliber resources in a cost-efficient and operationally effective manner, supporting the growth and success of their businesses and their customers. Our service portfolio is underpinned by a long-standing commitment to the development and enablement of Egyptian IT professionals.
                  </p>
                </div>
              </div>
              <div className="relative h-[400px] overflow-hidden rounded-2xl bg-zinc-900 border border-white/5 group">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-violet-500/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
                {/* Abstract visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="grid grid-cols-3 gap-4 p-8 opacity-50">
                      {[...Array(9)].map((_, i) => (
                        <div key={i} className="h-20 w-20 rounded-lg bg-white/5 backdrop-blur-sm animate-pulse" style={{animationDelay: `${i * 0.2}s`}}></div>
                      ))}
                   </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-zinc-950 p-8">
                  <p className="font-mono text-sm text-cyan-400">20+ Years of Excellence</p>
                  <p className="text-xl font-bold text-white">Regional IT Leaders</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-zinc-950 relative">
         <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
         <div className="container mx-auto px-6 relative z-10">
           <div className="mb-16 text-center">
             <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-5xl">Our Core Services</h2>
             <p className="mx-auto max-w-2xl text-zinc-400">Comprehensive solutions designed to meet the evolving needs of modern businesses.</p>
           </div>
           
           <div className="grid gap-8 md:grid-cols-3">
             {/* Service 1 */}
             <div className="glass-card group relative overflow-hidden rounded-2xl p-8">
               <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20 transition-all group-hover:bg-cyan-500/20 group-hover:ring-cyan-500/50">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
               </div>
               <h3 className="mb-3 text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">Cloud Computing</h3>
               <p className="text-zinc-400">Scalable and secure cloud solutions to optimize your infrastructure and reduce costs.</p>
               <div className="absolute -bottom-2 -right-2 h-24 w-24 rounded-full bg-cyan-500/20 blur-2xl transition-all group-hover:bg-cyan-500/40"></div>
             </div>
             
             {/* Service 2 */}
             <div className="glass-card group relative overflow-hidden rounded-2xl p-8">
               <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 ring-1 ring-violet-500/20 transition-all group-hover:bg-violet-500/20 group-hover:ring-violet-500/50">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
               </div>
               <h3 className="mb-3 text-xl font-bold text-white group-hover:text-violet-400 transition-colors">Cybersecurity</h3>
               <p className="text-zinc-400">Robust cybersecurity measures to protect your data and ensure business continuity.</p>
               <div className="absolute -bottom-2 -right-2 h-24 w-24 rounded-full bg-violet-500/20 blur-2xl transition-all group-hover:bg-violet-500/40"></div>
             </div>
             
             {/* Service 3 */}
             <div className="glass-card group relative overflow-hidden rounded-2xl p-8">
               <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20 transition-all group-hover:bg-emerald-500/20 group-hover:ring-emerald-500/50">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
               </div>
               <h3 className="mb-3 text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">IT Consulting</h3>
               <p className="text-zinc-400">Expert IT consulting to align your technology with your business goals.</p>
               <div className="absolute -bottom-2 -right-2 h-24 w-24 rounded-full bg-emerald-500/20 blur-2xl transition-all group-hover:bg-emerald-500/40"></div>
             </div>
           </div>
         </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="mb-2 text-3xl font-bold tracking-tight text-white md:text-5xl">Industries We Serve</h2>
              <p className="text-zinc-400">Proven track record across diverse sectors.</p>
            </div>
            <Link href="/services" className="text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-2">
              View All Industries <span className="text-lg">→</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
             {[
               { title: "Financial Services", img: "/images/42fbcfb7-13be-4d1e-a997-029b1ea424dd.png", desc: "Security & Compliance" },
               { title: "Manufacturing", img: "/images/enterprise software img.png", desc: "ERP & Supply Chain" },
               { title: "Retail & E-Commerce", img: "/images/Gemini_Generated_Image_20ta1r20ta1r20ta.png", desc: "Digital Platforms" },
               { title: "Telecommunications", img: "/images/Gemini_Generated_Image_bl95hfbl95hfbl95.png", desc: "High Availability" },
               { title: "Healthcare", img: "/images/ALOR-24-308-Social-Graphic---Industry-4.0-for-Healthcare_Banner.jpg", desc: "Data Privacy" },
               { title: "Public Sector", img: "/images/pexels-eberhardgross-2098428.jpg", desc: "Digital Transformation" }
             ].map((industry, index) => (
               <div key={index} className="group relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                 <img 
                   src={industry.img} 
                   alt={industry.title} 
                   className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"></div>
                 <div className="absolute bottom-0 left-0 p-6">
                   <h3 className="text-xl font-bold text-white">{industry.title}</h3>
                   <p className="text-sm text-zinc-400">{industry.desc}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 via-zinc-900 to-violet-900/20"></div>
        <div className="container relative z-10 mx-auto px-6 text-center">
          <h2 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-6xl">
            Ready to Transform?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-xl text-zinc-300">
            Get in touch with our experts to discuss your specific needs and how we can help you achieve your goals.
          </p>
          <Link 
            href="/contact" 
            className="inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-lg font-bold text-zinc-950 shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-transform hover:scale-105 hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
          >
            Start Your Journey
          </Link>
        </div>
      </section>

    </div>
  );
}
