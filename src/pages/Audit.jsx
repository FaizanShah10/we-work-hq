import { useState } from "react";
import { FiMail, FiUser, FiBriefcase, FiTrendingUp } from "react-icons/fi";
import { MdOutlineAttachMoney } from "react-icons/md";
import { FaRegMessage } from "react-icons/fa6";
import { GoOrganization } from "react-icons/go";

export default function Audit() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    revenue: "",
    challenge: "",
  });

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center bg-[#F7FBFA]">
        <div className="text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#003A36] mb-8">
            See if You Qualify for a Free 30-Minute Sales & Revenue Audit
          </h1>
          <p className="text-md text-[#003A36]/80 poppins-regular mb-8 max-w-2xl mx-auto">
            We’ll pinpoint the revenue leaks in your business and show you how
            to fix them. Plus, get a free bonus guide:{" "}
            <span className="poppins-semibold">
              5 Revenue Leaks B2B Companies Often Miss
            </span>
            .
          </p>
          <button className="px-8 py-4 bg-[#237360] hover:bg-[#1d5e4f] text-white rounded-full cursor-pointer poppins-semibold text-lg transition">
            Get My Free Audit
          </button>
          <p className="mt-8 text-sm md:text-base text-[#003A36]/70 poppins-regular max-w-2xl mx-auto">
            Our systems have helped B2B clients scale revenue by 3x in just one
            year across pharma, renewables, and professional services.
          </p>
        </div>

        {/* Decorative background (optional) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#E6F2F0] to-transparent -z-10" />
      </section>

      <section className="max-w-6xl mt-12 mx-auto px-6 text-[#003A36]">
        {/* Why This Audit Works */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl poppins-semibold mb-6">
            Why This Audit Works?
          </h2>
          <ul className="space-y-3 text-[#003A36]/80 poppins-regular text-sm">
            <li>• Uncover hidden revenue leaks costing you €100K+ per year</li>
            <li>
              • Learn proven systems that helped clients grow revenue from €50K
              → €150K/month
            </li>
            <li>
              • Walk away with a clear, actionable growth plan—no guesswork
            </li>
          </ul>
        </div>

        {/* Form */}
        <div className="bg-[#237360]/10 p-8 rounded-2xl shadow-md mb-12">
          <h3 className="text-xl md:text-2xl poppins-semibold mb-4">
            Fill Out the Quick Form Below
          </h3>
          <form className="space-y-5">
            <div className="flex items-center gap-2">
              <FiUser className="text-[#237360]" />
              <input
                type="text"
                placeholder="Name"
                className="w-full border border-[#237360]/40 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#237360]"
              />
            </div>
            <div className="flex items-center gap-2">
              <FiMail className="text-[#237360]" />
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-[#237360]/40 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#237360]"
              />
            </div>
            <div className="flex items-center gap-2">
              <GoOrganization className="text-[#237360]" />
              <input
                type="text"
                placeholder="Company"
                className="w-full border border-[#237360]/40 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#237360]"
              />
            </div>
            <div className="flex items-center gap-2">
              <MdOutlineAttachMoney className="text-[#237360]" />
              <input
                type="text"
                placeholder="Current Monthly Revenue (optional)"
                className="w-full border border-[#237360]/40 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#237360]"
              />
            </div>

            <div className="flex items-start gap-2">
              <FaRegMessage className="text-[#237360] mt-1" />
              <textarea
                placeholder="Biggest Sales Challenge"
                className="w-full border border-[#237360]/40 rounded-lg p-3 h-28 focus:outline-none focus:ring-2 focus:ring-[#237360]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#237360] cursor-pointer hover:bg-[#1d5e4f] text-white poppins-semibold py-4 rounded-lg transition"
            >
              Get My Free Audit + Bonus Guide
            </button>
          </form>
        </div>

        {/* Bonus Lead Magnet */}
        <div className="mb-12 text-center">
          <p className="text-lg font-medium mb-2">📘 Instant Download:</p>
          <p className="text-[#003A36]/80">
            5 Revenue Leaks B2B Companies Often Miss
            <br />
            <span className="italic">
              Every audit request includes this free PDF guide to help you start
              plugging leaks right away.
            </span>
          </p>
        </div>

        {/* Quiz CTA */}
        <div className="mb-12 text-center">
          <p className="mb-4 text-lg font-medium">
            Not ready for a full audit?
          </p>
          <button className="px-6 py-3 bg-white border border-[#237360] text-[#237360] rounded-xl hover:bg-[#237360]/10 poppins-medium hover:scale-102 transition-all duration-400 cursor-pointer">
            Take the Quiz → How Broken Is Your Sales System?
          </button>
        </div>

        {/* Trusted */}
        <div className="mb-12 text-center text-[#003A36]/70">
          Trusted by teams across the{" "}
          <span className="font-medium">DACH region, UAE, UK, and US</span>
        </div>

        {/* Closing CTA */}
        <div className="text-center">
          <h3 className="text-2xl md:text-3xl poppins-semibold mb-4">
            Ready to Find and Fix Your Revenue Leaks?
          </h3>
          <button className="px-6 py-4 bg-[#237360] hover:bg-[#1d5e4f] cursor-pointer text-white poppins-semibold rounded-xl transition">
            Get My Free Audit
          </button>
        </div>
      </section>
    </>
  );
}
