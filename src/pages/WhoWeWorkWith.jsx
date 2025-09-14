import React, { useState } from "react";
import {
  FaUsers,
  FaChartLine,
  FaIndustry,
  FaUserTie,
  FaLightbulb,
} from "react-icons/fa";
import { MdCheckCircle } from "react-icons/md";
import { FiChevronDown } from "react-icons/fi";

const IDEAL_CLIENTS = [
  {
    title: "Business Size",
    desc: "Small to mid-market companies, $500k–$20M in revenue.",
    Icon: FaUsers,
  },
  {
    title: "Stage",
    desc: "Sales systems are broken, conversion rates are low, and revenue growth is unpredictable.",
    Icon: FaChartLine,
  },
  {
    title: "Industry",
    desc: "B2B service businesses, SaaS, consulting, agencies, or professional services with complex offers.",
    Icon: FaIndustry,
  },
  {
    title: "Decision Makers",
    desc: "CEOs, Founders, Heads of Sales/Revenue who can implement change and value measurable results.",
    Icon: FaUserTie,
  },
  {
    title: "Mindset",
    desc: "Action-oriented leaders ready to follow a proven system, train their teams, and scale predictably.",
    Icon: FaLightbulb,
  },
];

const FAQS = [
  {
    q: "How quickly can I see results after implementing your systems?",
    a: "Results vary depending on your team and current sales setup—but most clients see measurable improvements in lead flow, conversion, and revenue within 30–60 days.",
  },
  {
    q: "Do you train my existing sales team or provide reps?",
    a: "Both. We train your current team to execute at a high level and can hire & onboard additional reps if needed to maximize your growth.",
  },
  {
    q: "Can your systems work for companies in multiple industries?",
    a: "Absolutely. Our systems have been successfully implemented across 7 industries and multiple countries, generating predictable revenue for each client.",
  },
  {
    q: "What if my sales process is very different from your standard approach?",
    a: "No problem. We audit your current processes, identify leaks, and customize our methodology to fit your business model—no cookie-cutter solutions.",
  },
  {
    q: "How does the free call work, and what should I prepare?",
    a: "The 30-minute Free Sales & Revenue Audit focuses on identifying your biggest revenue leaks. Come with your current offers, pipeline overview, and key challenges, and we’ll provide actionable insights.",
  },
  {
    q: "Do you handle lead generation and automation?",
    a: "Yes. We fill your pipeline automatically using email, LinkedIn, SEO, and multi-channel outreach, integrated with CRM and dashboards to track performance.",
  },
  {
    q: "What makes We Scale HQ different from other sales consultants?",
    a: "We don’t just advise—we fix, train, optimize, and implement full-stack revenue systems. Less theory. More revenue. Every action is data-driven and designed to scale predictably.",
  },
];

const WhoWeWorkWith = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="lg:px-32 md:px-24 px-6 py-16">
        <h2 className="text-6xl poppins-semibold">
          Who We <br /> Work With
        </h2>
        <p className="mt-4 poppins-regular max-w-lg text-[#003A36]/80">
          We partner with ambitious B2B companies that want to stop leaving
          revenue on the table.
        </p>
      </section>

      {/* Ideal Clients */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl md:text-4xl poppins-semibold text-[#003A36] text-center mb-10">
          Our Ideal Clients
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {IDEAL_CLIENTS.map(({ title, desc, Icon }) => (
            <div
              key={title}
              className="bg-[#237360]/10 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#237360]/20 mb-4">
                <Icon className="text-[#237360] w-6 h-6" />
              </div>
              <h3 className="text-xl poppins-semibold text-[#003A36] mb-2">
                {title}
              </h3>
              <p className="text-[#003A36]/80 text-sm poppins-regular leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why This Matters */}
      <section className="bg-[#237360]/10 py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl poppins-semibold text-[#003A36] mb-6">
            Why This Matters
          </h2>
          <ul className="space-y-4 text-[#003A36]/90 poppins-regular ">
            <li className="flex items-start justify-center gap-2">
              <MdCheckCircle className="text-[#237360] w-6 h-6 mt-1" />
              <span>We focus on companies that can and will grow.</span>
            </li>
            <li className="flex items-start justify-center gap-2">
              <MdCheckCircle className="text-[#237360] w-6 h-6 mt-1" />
              <span>
                If you’re serious about doubling revenue, optimizing your
                pipeline, and maximizing team performance, we’re the right
                partner.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 text-center">
        <button className="px-8 py-4 bg-[#237360] cursor-pointer text-white poppins-semibold rounded-full shadow hover:bg-[#003A36] transition">
          See if you qualify for a free audit
        </button>
      </section>

      {/* FAQs */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl poppins-semibold text-[#003A36] text-center mb-10">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="border border-[#237360]/30 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                className="w-full cursor-pointer flex items-center justify-between px-4 py-3 bg-[#237360]/10 text-left"
              >
                <span className="poppins-medium text-sm text-[#003A36]">
                  {faq.q}
                </span>
                <FiChevronDown
                  className={`text-[#237360] transform transition-transform duration-300 ${
                    openFAQ === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Animated answer */}
              <div
                className={`px-4 text-[#003A36]/80 poppins-regular text-sm bg-white transition-all duration-500 ease-in-out ${
                  openFAQ === i ? "max-h-40 py-3" : "max-h-0 py-0"
                } overflow-hidden`}
              >
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 text-center">
        <button className="px-8 py-4 border cursor-pointer border-[#237360] text-[#003A36] poppins-semibold rounded-full hover:bg-[#237360]/10 transition">
          Still have questions? Book a free audit
        </button>
      </section>
    </div>
  );
};

export default WhoWeWorkWith;
