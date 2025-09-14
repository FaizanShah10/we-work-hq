import React from "react";
import {
  MdOutlineSearch,
  MdOutlineDesignServices,
  MdOutlineBuild,
  MdOutlinePeople,
  MdOutlineAnalytics,
  MdOutlineTrendingUp,
} from "react-icons/md";

const steps = [
  {
    id: "01",
    title: "Diagnose – Audit & Insight",
    description:
      "We examine your sales systems, pipeline, leads, offers, and workflows. Outcome: A complete map of revenue leaks and opportunities, backed by data.",
    icon: <MdOutlineSearch className="text-2xl sm:text-3xl text-[#237360]" />,
  },
  {
    id: "02",
    title: "Design – Offers & Strategy",
    description:
      "Restructure offers, pricing, messaging, and the revenue model for maximum conversion. Outcome: A high-converting sales system aligned to your growth goals.",
    icon: <MdOutlineDesignServices className="text-2xl sm:text-3xl text-[#237360]" />,
  },
  {
    id: "03",
    title: "Build – Process & Automation",
    description:
      "Implement CRM, automation, dashboards, and multi-channel lead generation (SEO, email, LinkedIn, ads). Outcome: A fully automated revenue engine that generates leads and tracks results.",
    icon: <MdOutlineBuild className="text-2xl sm:text-3xl text-[#237360]" />,
  },
  {
    id: "04",
    title: "Activate – Team Execution & Training",
    description:
      "Train your reps and managers on scripts, objection handling, and closing techniques. Set up KPIs and accountability systems. Outcome: Your team executes efficiently and converts leads consistently.",
    icon: <MdOutlinePeople className="text-2xl sm:text-3xl text-[#237360]" />,
  },
  {
    id: "05",
    title: "Measure & Optimize – Continuous Improvement",
    description:
      "Track performance metrics, conversion rates, and pipeline health. Adjust offers, messaging, and processes based on real data. Outcome: Predictable revenue growth and constant system improvement.",
    icon: <MdOutlineAnalytics className="text-2xl sm:text-3xl text-[#237360]" />,
  },
  {
    id: "06",
    title: "Scale & Retain – Upsells & Expansion",
    description:
      "Identify upsell, cross-sell, and recurring revenue opportunities. Scale processes without breaking workflows. Outcome: Maximized revenue per customer without additional acquisition cost.",
    icon: <MdOutlineTrendingUp className="text-2xl sm:text-3xl text-[#237360]" />,
  },
];

const HowitWorks = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="max-w-[100vw] md:h-[30vh] h-[20vh] bg-[#237360]/20 flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-5xl  poppins-semibold text-[#003A36] mb-2 sm:mb-4">
          How It Works
        </h2>
        <div className="flex items-center gap-1 text-sm sm:text-base">
          <a className="underline" href="/">
            Home
          </a>
          <p className="text-[#003A36]">/ How it works</p>
        </div>
      </section>

      {/* Intro Text */}
      <div className="flex flex-col items-center justify-center py-12 sm:py-16 px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl md:text-4xl poppins-semibold text-[#003A36] text-center leading-snug">
          Our Proven Method to <br className="hidden sm:block" /> Scale Your
          Revenue Predictably
        </h2>
        <p className="max-w-2xl md:max-w-[40vw] text-center text-xs sm:text-sm md:text-base text-[#003A36] mt-3 sm:mt-4">
          We combine expertise in sales, marketing, operations, and strategy to
          fix leaks, optimize processes, and grow your business—end to end.
        </p>
      </div>

      {/* Steps Timeline */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
        {/* Vertical center line (only on md+) */}
        <div className="absolute md:block hidden top-0 left-1/2 transform -translate-x-1/2 w-1 bg-[#237360]/30 h-full"></div>

        <div className="flex flex-col gap-12 sm:gap-16">
          {steps.map((step, index) => (
            <div key={step.id} className="relative flex items-center">
              {/* Step Card */}
              <div
                className={`w-full md:w-1/2 px-0 md:px-6 ${
                  index % 2 === 0
                    ? "md:text-right md:pr-12"
                    : "md:text-left md:pl-12 md:ml-auto"
                }`}
              >
                <div className="bg-[#237360]/20 rounded-2xl p-4 sm:p-6 shadow-md flex flex-col gap-3 sm:gap-4">
                  {/* Card Header */}
                  <div className="flex md:flex-row flex-col md:items-center justify-between md:justify-start gap-2 mb-2 sm:mb-3">
                    {/* Step number (mobile only) */}
                    <span className="md:hidden w-8 h-8 flex items-center justify-center rounded-full bg-[#237360] text-white text-sm font-semibold">
                      {step.id}
                    </span>

                    <div className="flex items-center gap-3 sm:gap-6">
                      <h3 className="text-base sm:text-lg md:text-xl poppins-semibold text-[#003A36]">
                        {step.title}
                      </h3>
                      <span className="text-[#237360] bg-[#237360]/20 p-2 rounded-full">
                        {step.icon}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm md:text-base text-[#003A36]/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Step number on center line (desktop only) */}
              <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#237360] text-white flex items-center justify-center font-semibold shadow-md text-sm sm:text-base">
                  {step.id}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#237360]/10 py-10 px-6 flex flex-col items-center gap-4 mt-10">
        <p className="text-center max-w-3xl mx-auto text-lg sm:text-xl md:text-2xl poppins-semibold text-[#003A36] leading-relaxed">
          Book Your Free Call Now and Start Scaling Predictable Revenue
        </p>
        <button className="px-6 py-2 rounded-lg bg-[#003A36] text-white poppins-medium cursor-pointer hover:scale-102 transition-all duration-400">
            Book Call
        </button>
      </div>
    </>
  );
};

export default HowitWorks;
