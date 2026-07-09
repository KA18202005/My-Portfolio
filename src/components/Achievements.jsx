import React from "react";
import { achievements } from "../data/portfolioData";

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="bg-[#0f0f0f] py-24 px-6 md:px-12"
    >
      <div className="max-w-6xl mx-auto">

        <div
          className="text-center mb-16"
          data-aos="fade-up"
        >
          <div className="inline-block border border-red-500 rounded-full px-5 py-2 text-red-400 font-semibold mb-5">
            Achievements
          </div>

          <h2 className="text-5xl font-black text-white mb-5">
            Numbers That Define My Journey
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            A quick overview of my journey in competitive programming,
            academics, and AI development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {achievements.map((item, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="bg-[#171717] rounded-3xl p-8 border border-red-500/20 hover:border-red-500 transition duration-500 hover:-translate-y-2"
            >

              <div className="text-5xl mb-6">
                {item.icon}
              </div>

              <h3 className="text-5xl font-black text-red-500 mb-3">
                {item.value}
              </h3>

              <h4 className="text-xl font-bold text-white mb-3">
                {item.title}
              </h4>

              <p className="text-gray-400 leading-relaxed text-sm">
                {item.description}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Achievements;