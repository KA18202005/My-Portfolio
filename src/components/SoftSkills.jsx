import React from "react";
import { softSkillsList } from "../data/portfolioData";

const SoftSkillCard = ({ skill, index }) => (
  <div
    data-aos="fade-up"
    data-aos-delay={index * 100}
    className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#ff2a2a]/40 hover:shadow-[0_20px_60px_rgba(255,42,42,0.12)] min-h-[260px]"
  >
    {/* Top Accent */}
    <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#ff2a2a] to-red-400 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500"></div>

    {/* Icon */}
    <div className="w-18 h-18 rounded-2xl bg-red-50 flex items-center justify-center text-4xl mb-6 transition-all duration-500 group-hover:bg-[#ff2a2a] group-hover:text-white group-hover:rotate-6">
      {skill.icon}
    </div>

    {/* Title */}
    <h3 className="text-2xl font-black text-gray-900 mb-3">
      {skill.name}
    </h3>

    {/* Accent Line */}
    <div className="w-14 h-1 rounded-full bg-[#ff2a2a] mb-5"></div>

    {/* Description */}
    <p className="text-gray-500 leading-7">
      {skill.desc}
    </p>
  </div>
);

const SoftSkills = () => {
  return (
    <section
      className="bg-white pt-24 pb-32 px-6 md:px-12 relative overflow-hidden font-sans
      bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)]
      bg-[size:70px_70px]"
    >
      {/* Torn Paper */}
      <div className="absolute top-0 left-0 w-full pointer-events-none rotate-180">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-14 md:h-20 fill-[#0a0a0a]"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8C242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-20">

        {/* Header */}
        <div
          className="text-center mb-20"
          data-aos="fade-up"
        >
          <div className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-5 py-2 text-sm font-bold text-[#ff2a2a] mb-6">
            Beyond Technical Skills
          </div>

          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Beyond The Code
          </h2>

          <p className="max-w-3xl mx-auto text-lg text-gray-500 leading-8">
            Writing great software isn't just about technology. These qualities
            help me collaborate effectively, solve complex problems, and deliver
            impactful products with confidence.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {softSkillsList.map((skill, index) => (
            <SoftSkillCard
              key={skill.name}
              skill={skill}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default SoftSkills;