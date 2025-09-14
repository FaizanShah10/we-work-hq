import React from "react";
import { IoBarChart, IoSparklesOutline } from "react-icons/io5";
import { LuCog, LuUsers } from "react-icons/lu";
import { MdTrendingUp } from "react-icons/md";

const COMBINE_CARDS = [
  {
    id: "tech",
    title: "Technical Expertise",
    desc: "Pipeline, automation, and sales systems done right.",
    Icon: LuCog,
  },
  {
    id: "team",
    title: "Team Leadership",
    desc: "Reps trained to execute and close consistently.",
    Icon: LuUsers,
  },
  {
    id: "data",
    title: "Data-Driven Strategy",
    desc: "Every decision backed by metrics.",
    Icon: IoBarChart,
  },
  {
    id: "fullstack",
    title: "Full-Stack Revenue Solutions",
    desc: "Lead generation, offers, upsells, and retention.",
    Icon: MdTrendingUp,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#237360]/20 mt-20 rounded-3xl shadow-lg"
      aria-labelledby="about-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 rounded-full bg-[#237360]/20 px-3 py-1 text-xs font-semibold text-[#003A36] ring-1 ring-[#003A36]">
          <IoSparklesOutline className="h-4 w-4" />
          Less theory. More revenue.
        </span>

        {/* Headline + Lead */}
        <h2
          id="about-title"
          className="mt-4 text-3xl md:text-5xl poppins-bold leading-14 tracking-tight text-zinc-900"
        >
          We don’t just advise <br />
          <span className="text-[#003A36]">— we fix, train, and optimize <br /></span>
          everything that touches revenue.
        </h2>

        <p className="mt-4 max-w-3xl text-zinc-900 leading-relaxed">
          With experience across real estate, modular construction, pharma,
          renewable energy, finance, and international B2B sales, we turn broken
          systems into predictable growth engines.
        </p>

        {/* We combine → Cards */}
        <div className="mt-10">
          <p className="text-md uppercase poppins-medium tracking-wider text-zinc-900">
            We Combine
          </p>

          <div role="list" className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMBINE_CARDS.map(({ id, title, desc, Icon }) => (
              <div
                role="listitem"
                key={id}
                className="group rounded-2xl border border-[#003A36]/15 bg-[#237360]/10 p-5 transition-all hover:bg-[#237360]/20 hover:border-[#003A36]/25 hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#237360]/20 text-[#003A36] ring-1 ring-[#003A36]/20">
                    <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#003A36]">{title}</h3>
                    <p className="mt-1 text-sm text-[#003A36]/80">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Result line */}
        <p className="mt-8 max-w-3xl text-[#003A36]">
          The result: companies stop losing deals, start scaling predictably,
          and grow revenue faster than imagined.
        </p>

        {/* CTA */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="/results" /* change to "#results" if it's an on-page section */
            className="inline-flex items-center justify-center rounded-xl bg-[#237360] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1f6553] transition-colors"
          >
            Results &amp; Case Studies
          </a>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-[#003A36] ring-1 ring-[#003A36]/30 hover:bg-[#237360]/10 transition"
          >
            Book a Discovery Call
          </a>
        </div>
      </div>
    </section>
  );
}
