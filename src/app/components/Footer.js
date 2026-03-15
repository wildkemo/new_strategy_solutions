"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  
  const isHiddenPage = pathname.startsWith("/blank_admin") || pathname === "/login" || pathname === "/register" || pathname === "/forgot-password";

  if (isHiddenPage) return null;

  return (
    <footer className="border-t border-white/10 bg-zinc-950 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-white">
              <span className="text-cyan-400">Strategy</span>Solutions
            </Link>
            <p className="text-sm leading-relaxed text-zinc-400">
              Empowering businesses with cutting-edge IT consulting, cloud infrastructure, and cybersecurity solutions.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-50">Services</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link href="/services/cloud" className="hover:text-cyan-400 transition-colors">Cloud Computing</Link></li>
              <li><Link href="/services/security" className="hover:text-cyan-400 transition-colors">Cybersecurity</Link></li>
              <li><Link href="/services/consulting" className="hover:text-cyan-400 transition-colors">IT Consulting</Link></li>
              <li><Link href="/services/software" className="hover:text-cyan-400 transition-colors">Software Development</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-50">Company</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link href="/about" className="hover:text-cyan-400 transition-colors">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-cyan-400 transition-colors">Careers</Link></li>
              <li><Link href="/blog" className="hover:text-cyan-400 transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-50">Legal</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link href="/privacy" className="hover:text-cyan-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-cyan-400 transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookies" className="hover:text-cyan-400 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Strategy Solutions. All rights reserved.
          </p>
          
          <a
            href="https://www.linkedin.com/company/vortex-itdev/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-4 rounded-2xl border border-white/5 bg-zinc-900/50 px-5 py-3 transition-all hover:border-violet-500/50 hover:bg-zinc-900 shadow-xl"
          >
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-500 opacity-0 blur transition-all group-hover:opacity-20"></div>
            
            <div className="relative flex flex-col text-right">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-400 transition-colors">Crafted by</span>
              <span className="text-sm font-black text-white group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:via-indigo-400 group-hover:to-violet-400 group-hover:bg-[length:200%_auto] group-hover:animate-gradient-x group-hover:bg-clip-text group-hover:text-transparent transition-all">
                Vortex
              </span>
            </div>
            
            <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white/5 p-1 transition-transform group-hover:scale-110 group-hover:rotate-3">
              <img
                src="/uploads/Vortex6_logo-removebg-preview.png"
                alt="Vortex Logo"
                className="h-full w-full object-contain opacity-80 grayscale transition-all group-hover:opacity-100 group-hover:grayscale-0"
              />
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
}
