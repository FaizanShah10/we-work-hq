import React from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { FaPills } from "react-icons/fa";
import { FaBuilding } from "react-icons/fa";
import { FaChartLine } from "react-icons/fa";
import { FaLeaf } from "react-icons/fa";
import { FaHandshake } from "react-icons/fa";

const cases = [
  {
    title: "Pharma Client – DACH Expansion & Revenue Growth",
    icon: FaPills,
    image:
      "https://plus.unsplash.com/premium_photo-1683120996006-c6ea2a3da4b1?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dGVjaCUyMCUyQiUyMG9mZmljZXxlbnwwfHwwfHx8MA%3D%3D",
    points: [
      "Scaled monthly revenue from €50K → €150K, adding €1.2M+ annually by expanding into new markets, optimizing offers, pricing, and supply chains.",
      "Implemented workflow systems to make teams more efficient and acquire more clients.",
      "Established repeatable processes that created a predictable, high-performing revenue engine.",
    ],
    link: "/case/pharma",
  },
  {
    title: "Architecture Büro – Morocco",
    icon: FaBuilding,
    image:
      "https://images.unsplash.com/photo-1628017975048-74768e00219e?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dGVjaCUyMCUyQiUyMG9mZmljZXxlbnwwfHwwfHx8MA%3D%3D",
    points: [
      "Increased revenue per client by training teams to upsell offers.",
      "Built streamlined sales systems and processes, improving team efficiency and conversion rates.",
    ],
    link: "/case/architecture",
  },
  {
    title: "Corporate & Individual Sales Coaching – Global",
    icon: FaChartLine,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c2FsZXN8ZW58MHx8MHx8fDA%3D",
    points: [
      "Coached 1,000+ sales reps across US, UK, Scotland, and Germany in 1:1 sessions.",
      "Delivered corporate group training in Prague, boosting team performance, pipeline execution, and conversion rates.",
      "Standardized processes to create scalable, repeatable sales performance.",
    ],
    link: "/case/sales",
  },
  {
    title: "Renewables – International Deal Leadership",
    icon: FaLeaf,
    image:
      "https://images.unsplash.com/photo-1592022359155-a570c8cc2dbc?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cmVuZXdhYmxlc3xlbnwwfHwwfHx8MA%3D%3D",
    points: [
      "Led cross-functional teams to secure multi-million euro deals with international stakeholders.",
      "Implemented systems and workflows to ensure repeatable revenue streams and predictable project outcomes.",
      "Trained teams on execution, accountability, and data-driven decision-making.",
    ],
    link: "/case/renewables",
  },
  {
    title: "Current Partnerships",
    icon: FaHandshake,
    image:
      "https://plus.unsplash.com/premium_photo-1661284885836-d7a711a714bb?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBhcnRuZXJzaGlwc3xlbnwwfHwwfHx8MA%3D%3D",
    points: [
      "Partnering with a language school and a niche recycling company to scale revenue, implement optimized sales systems, and acquire more clients efficiently.",
    ],
    link: "/case/partnerships",
  },
];

const ResultAndCaseStudies = () => {
  return (
    <>
      {/* <section className="max-w-[100vw] md:h-[30vh] h-[20vh] bg-[#237360]/20 flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-5xl  poppins-semibold text-[#003A36] mb-2 sm:mb-4">
          Results And Case Studies
        </h2>
        <div className="flex items-center gap-1 text-sm sm:text-base">
          <a className="underline" href="/">
            Home
          </a>
          <p className="text-[#003A36]">/ Result and Case Studies</p>
        </div>
      </section> */}
      <section className="lg:px-32 md:px-24 px-6 py-24">
        <h2 className="text-6xl poppins-semibold">
          Results & <br />
          Case Studies
        </h2>
      </section>

      <div className="max-w-7xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-2 p-6">
        {cases.map((c, i) => {
          const Icon = c.icon;

          return (
            <div
              key={i}
              className="bg-[#237360]/20 text-[#003A36] rounded-2xl shadow-md overflow-hidden flex flex-col"
            >
              <img
                src={c.image}
                alt={c.title}
                className="h-64 w-full object-cover hover:scale-102 transition-all duration-400"
              />
              <div className="flex flex-col flex-grow p-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 bg-[#237360]/20 rounded-full border border-[#003A36] flex items-center justify-center">
                    <Icon className="text-[#237360] w-5 h-5 shrink-0 aspect-square" />
                  </div>

                  <h3 className="text-lg poppins-semibold">{c.title}</h3>
                </div>
                <ul className="text-sm text-[#003A36] space-y-2 ml-3 flex-grow">
                  {c.points.map((p, idx) => (
                    <li key={idx}>• {p}</li>
                  ))}
                </ul>
                <a
                  href={c.link}
                  className="mt-4 inline-flex items-center gap-2 bg-transparent border border-[#003A36] hover:bg-[#237360]/20 cursor-pointer text-black px-4 py-3 rounded-full text-sm font-medium transition self-start"
                >
                  View Details <LuArrowUpRight size={16} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ResultAndCaseStudies;
