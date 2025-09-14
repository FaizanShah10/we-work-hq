import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#003A36] backdrop-blur border-b border-slate-800">
      <nav className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between font-poppins">
        {/* Left: Logo */}
        <a href="/" className="flex items-center gap-2 text-slate-100 font-semibold tracking-tight">
          {/* Replace with your SVG/logo img */}
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-cyan-400 text-slate-900 text-sm font-bold">WS</span>
          <span className="text-base sm:text-lg">We Scale HQ</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="/services" className="text-slate-300 hover:text-slate-100 transition-colors">Services</a>
          {/* <a href="/why-us" className="text-slate-300 hover:text-slate-100 transition-colors">Why Us</a> */}
          <a href="/how-it-works" className="text-slate-300 hover:text-slate-100 transition-colors">How it Works</a>
          <a href="/audit" className="text-slate-300 hover:text-slate-100 transition-colors">Audit</a>
          <a href="/who-we-work-with" className="text-slate-300 hover:text-slate-100 transition-colors">Who We Work With</a>
          <a href="/resuls-and-case-studies" className="text-slate-300 hover:text-slate-100 transition-colors">Results &amp; Case Studies</a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-slate-800 text-slate-100 hover:bg-slate-800/50"
          aria-label="Toggle menu"
        >
          <svg
            className={`h-5 w-5 transition-transform ${open ? "rotate-90" : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            {open ? (
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900/95 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 py-3 space-y-2">
            <a
              href="#services"
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2 text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 transition-colors"
            >
              Services
            </a>
            <a
              href="#why-us"
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2 text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 transition-colors"
            >
              Why Work With Us
            </a>
            <a
              href="#results"
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2 text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 transition-colors"
            >
              Results &amp; Case Studies
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
