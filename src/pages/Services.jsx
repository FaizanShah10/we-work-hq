import React from "react";

import { FiArrowRight } from "react-icons/fi";
import { LuSearch, LuPresentation, LuMail, LuRefreshCw } from "react-icons/lu";
import { IoIosFunnel } from "react-icons/io";
import { IoBarChart } from "react-icons/io5";

import { MdOutlineKeyboardArrowRight } from "react-icons/md";

const SERVICES = [
  {
    id: "audit",
    title: "Revenue System Audit",
    points: [
      "Identify leaks in your pipeline, offers, and automation.",
      "Know exactly what’s broken and how to fix it—no guesswork.",
    ],
    Icon: LuSearch,
  },
  {
    id: "pipeline",
    title: "Offer & Pipeline Optimization",
    points: [
      "Restructure your offers, pricing, and sales process to convert leads predictably.",
      "Build end-to-end pipelines with follow-ups and multi-channel outreach.",
    ],
    Icon: IoIosFunnel,
  },
  {
    id: "training",
    title: "Sales Team Training & Performance Coaching",
    points: [
      "Train reps to close more deals, handle objections, and execute your pipeline.",
      "Implement KPIs and accountability systems.",
    ],
    Icon: LuPresentation,
  },
  {
    id: "leadgen",
    title: "Lead Generation & Prospecting Automation",
    points: [
      "Fill your pipeline via email, LinkedIn, SEO, and cold outreach automatically.",
      "Outcome: Leads never run dry.",
    ],
    Icon: LuMail,
  },
  {
    id: "automation",
    title: "Automation, Tracking & Reporting",
    points: [
      "Integrate CRM, automation tools, and dashboards for real-time tracking.",
      "Outcome: Decisions become data-driven and scaling is predictable.",
    ],
    Icon: IoBarChart,
  },
  {
    id: "retention",
    title: "Retention & Upsells",
    points: [
      "Increase LTV through cross-sells, upsells, and recurring revenue.",
      "Outcome: Grow revenue without extra acquisition costs.",
    ],
    Icon: LuRefreshCw,
  },
];

const Services = () => {
  return (
    <>
      <section className="max-w-[100vw] h-[40vh] bg-[#237360]/20 flex flex-col items-center justify-center">
        <h2 className="md:text-5xl text-4xl poppins-semibold text-[#003A36] mb-4">
          Our Services
        </h2>
        <div className="flex items-center gap-1">
          <a className="underline" href="/">Home</a> 
          <MdOutlineKeyboardArrowRight />
          <p>Services</p>
        </div>
      </section>

      <p className="poppins-semibold md:text-4xl text-3xl mt-16 text-center mx-auto text-[#003A36]">
        Stop Revenue Leaks <br /> in 6 Buckets
      </p>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-20">
          {SERVICES.map(({ id, title, points, Icon }) => (
            <div
              key={id}
              className="group relative rounded-2xl cursor-pointer bg-white p-6 pt-10 shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-1 duration-400 hover:shadow-lg"
            >
              {/* Floating badge */}
              <div className="absolute -top-7 left-1/2 -translate-x-1/2">
                <div className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-black/5">
                  <Icon className="h-7 w-7 text-[#237360]" />
                </div>
              </div>

              <h3 className="mt-2 text-center text-lg poppins-semibold text-[#003A36]">
                {title}
              </h3>

              <ul className="mt-3 space-y-2 text-center poppins-regular text-sm text-zinc-800">
                {points.map((p, i) => (
                  <li key={i} className="leading-5">{p}</li>
                ))}
              </ul>

              {/* Bottom round arrow */}
              <a
                href={`/services/${id}`} // change/keep as needed
                className="absolute -bottom-5 left-1/2 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full bg-white shadow-md ring-1 ring-black/5 transition group-hover:bg-[#237360]/10"
                aria-label={`Learn more about ${title}`}
              >
                <FiArrowRight className="h-5 w-5 text-[#003A36]" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-[#237360]/10 py-10 px-6">
        <p className="text-center max-w-3xl mx-auto text-lg sm:text-xl md:text-2xl poppins-semibold text-[#003A36] leading-relaxed">
          “Our systems have been implemented successfully across <span className="text-[#237360]">7 industries</span> and multiple countries, generating predictable revenue for each client.”
        </p>
      </div>
    </>
  );
};

export default Services;
