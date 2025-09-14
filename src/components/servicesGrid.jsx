import React from "react";
import { LuCog, LuDollarSign, LuMail, LuPresentation, LuRefreshCw, LuSearch } from "react-icons/lu";
import { MdMultilineChart } from "react-icons/md";
import { IoIosFunnel } from "react-icons/io";
import { IoBarChart } from "react-icons/io5";

const SERVICES = [
  {
    id: "revenue",
    title: "Revenue System Audit",
    // desc: "Subtle “scan” motion hints at live analysis & insights.",
    Icon: () => (
      <div className="relative h-10 w-10 text-cyan-400">
        <MdMultilineChart className="absolute inset-0 h-10 w-10 opacity-90 transition-transform duration-700 group-hover:-translate-y-0.5" />
        <LuSearch className="absolute -right-1 -bottom-1 h-5 w-5 animate-bounce" style={{ animationDuration: "1.6s" }} />
      </div>
    ),
  },
  {
    id: "pipeline",
    title: "Offer & Pipeline Optimization",
    // desc: "“Pouring” effect conveys smoother progression & higher conversion.",
    Icon: () => (
      <div className="relative h-10 w-10 text-cyan-400">
        <IoIosFunnel className="h-10 w-10" />
        <span className="absolute left-1/2 top-6 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0ms" }} />
        <span className="absolute left-1/2 top-7 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "150ms" }} />
        <span className="absolute left-1/2 top-8 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    ),
  },
  {
    id: "training",
    title: "Sales Team Training",
    // desc: "Subtle board/attendee movement for “active coaching” feel.",
    Icon: () => (
      <div className="relative h-10 w-10 text-cyan-400">
        <LuPresentation className="h-10 w-10" />
        <span className="absolute left-1 top-7 h-1.5 w-1.5 rounded-full bg-cyan-300 animate-bounce" style={{ animationDuration: "2s" }} />
        <span className="absolute left-4 top-7 h-1.5 w-1.5 rounded-full bg-cyan-300 animate-bounce" style={{ animationDelay: "150ms", animationDuration: "2s" }} />
        <span className="absolute left-7 top-7 h-1.5 w-1.5 rounded-full bg-cyan-300 animate-bounce" style={{ animationDelay: "300ms", animationDuration: "2s" }} />
      </div>
    ),
  },
  {
    id: "leadgen",
    title: "Lead Gen & Prospecting Automation",
    // desc: "Slow gear spin + envelope motion = always-on lead flow.",
    Icon: () => (
      <div className="relative h-10 w-10 text-cyan-400">
        <LuCog className="h-10 w-10 animate-spin" style={{ animationDuration: "8s" }} />
        {/* <LuMail className="absolute -right-1 -top-1 h-4 w-4 text-cyan-300 animate-bounce" style={{ animationDuration: "1.6s" }} /> */}
      </div>
    ),
  },
  {
    id: "reporting",
    title: "Automation, Tracking & Reporting",
    // desc: "Rotating gear + pulsing bars reinforce live, data-driven ops.",
    Icon: () => (
      <div className="relative h-10 w-10 text-cyan-400">
        <LuCog className="absolute -left-2 -top-2 h-6 w-6 animate-spin" style={{ animationDuration: "5s" }} />
        <IoBarChart className="h-10 w-10 animate-pulse" />
      </div>
    ),
  },
  {
    id: "retention",
    title: "Retention & Upsells",
    // desc: "Gentle rotation + pulsing dollar ≈ recurring revenue growth.",
    Icon: () => (
      <div className="relative h-10 w-10 text-cyan-400">
        <LuRefreshCw className="h-10 w-10 animate-spin" style={{ animationDuration: "6s" }} />
        <LuDollarSign className="absolute inset-0 m-auto h-5 w-5 text-cyan-300 animate-pulse" />
      </div>
    ),
  },
];

export default function ServicesGrid() {
  return (
    <section
      id="services"
      className="max-w-7xl mx-auto mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-6"
    >
      {SERVICES.map(({ id, title, desc, Icon }) => (
        <div
          key={id}
          className="group rounded-xl bg-[#237360] hover:bg-[#003A36] cursor-pointer p-5  transition-colors"
        >
          <div className="flex items-center gap-3">
            <Icon />
            <h3 className="text-base md:text-lg font-semibold text-slate-100">
              {title}
            </h3>
          </div>
          <p className="mt-2 text-sm text-slate-400">{desc}</p>
        </div>
      ))}
    </section>
  );
}
