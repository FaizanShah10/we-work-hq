import React from "react";
import ServicesGrid from "../components/servicesGrid";
import AboutSection from "../components/AboutSection";
import HowitWorks from "./HowitWorks";
import Services from "./Services";

const Home = () => {
  return (
    <div className="min-h-screen bg-ink text-mist font-poppins">
      {/* Sticky CTA Top Bar */}
      <div className="sticky top-0 z-50 w-full backdrop-blur bg-white/10 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-2">
          <div className="flex items-center justify-center">
            <a
              href="#book-call"
              className="inline-flex  items-center gap-2 rounded-full px-5 py-2 text-sm md:text-base poppins-semibold"
            >
              SCALE REVENUE NOW <button className="px-6 hover:scale-102 transition-all duration-300 py-2 rounded-full bg-white shadow-lg cursor-pointer">Book Your Free Call</button> 
            </a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 pt-10 md:pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left: Your Picture */}
          <div className="order-2 md:order-1">
            <div className="relative">
              {/* Replace src with your actual headshot */}
              <img
                src="https://images.unsplash.com/photo-1718209881006-f6e313e2e109?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YnVzaW5lc3MlMjBtYW58ZW58MHwyfDB8fHww"
                alt="Founder"
                className="w-full h-auto rounded-2xl shadow-2xl border border-white/10 object-cover"
              />
              {/* subtle glow */}
              <div className="absolute -inset-2 -z-10 rounded-3xl blur-2xl bg-brand/10" />
            </div>
          </div>

          {/* Right: Headline + Subheadline + CTA */}
          <div className="order-1 md:order-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl text-[#003A36] uppercase poppins-bold leading-tight">
              Are broken sales systems costing you revenue?
            </h1>

            <p className="mt-4 poppins-regular text-muted max-w-prose">
              We fix your sales, train reps, optimise offers and automate
              processes —
              <span className="poppins-semibold text-mist">
                {" "}
                scale faster, double revenue predictably.
              </span>
            </p>

            {/* Center CTA Banner (inside hero for immediate action) */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-left">
                <div className="flex items-center gap-4">
                  <div className="inline-flex cursor-pointer hover:bg-[#003A36] transition-all duration-300 items-center justify-center rounded-full px-6 py-3 bg-brand text-ink poppins-semibold bg-[#237360] text-white">
                    SCALE REVENUE NOW
                  </div>
                  <a
                    id="book-call"
                    href="#contact"
                    className=" inline-flex cursor-pointer transition-all duration-300 items-center justify-center rounded-full px-6 py-3 bg-brand text-ink poppins-semibold bg-[#237360] hover:bg-[#003A36] text-white"
                  >
                    Book Your Free Call
                  </a>
                </div>
                <p className="mt-3 text-sm poppins-medium text-muted">
                  Our systems have helped clients scale revenue by up to{" "}
                  <span className="text-mist font-semibold">3x</span> in just
                  one year.
                </p>
              </div>
            </div>

            {/* Quick bullets (optional, keeps hero concise) */}
            {/* Services Cards */}
            
          </div>
        </div>
      </section>

      <ServicesGrid />
      <AboutSection/>
      {/* <Services/> */}
      {/* <HowitWorks/> */}
      
    </div>
  );
};

export default Home;
