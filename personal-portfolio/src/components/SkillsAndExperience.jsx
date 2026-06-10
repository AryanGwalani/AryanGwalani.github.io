import React from "react";
import { experiences, skills } from "../constants";
import { motion } from "framer-motion";

export const SkillIcon = ({ icon, name }) => (
  <div className="flex items-center gap-1.5 bg-white border border-[#E2D5C8] rounded-full px-3 py-1.5 cursor-default hover:border-[#3D2B1F] hover:shadow-sm transition-all duration-200 group">
    {icon && (
      <span className="text-[17px] text-[#7B5547] group-hover:text-[#3D2B1F] transition-colors duration-200">
        {React.createElement(icon)}
      </span>
    )}
    <span className="font-poppins text-[12px] font-medium text-slate-600 group-hover:text-[#3D2B1F] transition-colors duration-200 whitespace-nowrap">
      {name}
    </span>
  </div>
);

const SkillsSection = () => (
  <div className="mb-14">
    <div className="space-y-6">
      {skills.map((category, index) => (
        <motion.div
          key={index}
          whileInView={{ x: [-24, 0], opacity: [0, 1] }}
          transition={{ duration: 0.45, delay: index * 0.07 }}
          className="flex flex-col ss:flex-row ss:items-start gap-3"
        >
          <div className="ss:w-56 flex-shrink-0">
            <span className="inline-block font-poppins text-[13px] font-bold uppercase tracking-wide text-white bg-[#3D2B1F] px-4 py-1.5 rounded-full">
              {category.title}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {category.items.map((item) => (
              <SkillIcon key={item.id} {...item} />
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const BulletDot = () => (
  <svg
    className="mt-[6px] flex-shrink-0"
    width="6"
    height="6"
    viewBox="0 0 6 6"
    fill="#7B5547"
  >
    <circle cx="3" cy="3" r="3" />
  </svg>
);

const ExperienceCard = ({ organisation, logo, positions }, index) => (
  <motion.div
    whileInView={{ y: [24, 0], opacity: [0, 1] }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="mb-5 bg-white rounded-2xl border border-[#E2D5C8] shadow-sm overflow-hidden"
  >
    {/* Company header */}
    <div className="flex items-center gap-4 px-6 py-4 bg-[#FAF7F2] border-b border-[#EDE5DA]">
      <img
        src={logo}
        alt={organisation}
        className="w-11 h-11 rounded-full object-contain bg-white border border-[#E2D5C8] flex-shrink-0 p-0.5"
      />
      <h3 className="font-poppins font-semibold text-[17px] text-gradient leading-snug">
        {organisation}
      </h3>
    </div>

    {/* Positions */}
    <div className="px-6 py-5 space-y-6">
      {positions.map((position, i) => (
        <div
          key={i}
          className={
            i !== positions.length - 1
              ? "pb-6 border-b border-[#F0EAE2]"
              : ""
          }
        >
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="font-poppins font-semibold text-[15px] text-[#3D2B1F]">
              {position.title}
            </span>
            <span className="font-poppins text-[11px] font-semibold text-[#7A5C3E] bg-[#FEF3E7] border border-[#D4B896] px-3 py-0.5 rounded-full">
              {position.duration}
            </span>
            {position.location && (
              <span className="font-poppins text-[11px] text-slate-400">
                {position.location}
              </span>
            )}
          </div>
          <ul className="space-y-2">
            {position.content.map((info, j) =>
              info.text ? (
                <li key={j} className="flex items-start gap-2">
                  <BulletDot />
                  <p className="font-poppins text-[13px] text-slate-600 leading-relaxed">
                    {info.text}
                  </p>
                </li>
              ) : info.link ? (
                <li key={j} className="mt-2">
                  <a
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-poppins text-[12px] font-semibold text-[#3D2B1F] hover:text-[#7B5547] underline underline-offset-2 transition-colors duration-150"
                  >
                    View Certificate →
                  </a>
                </li>
              ) : null
            )}
          </ul>
        </div>
      ))}
    </div>
  </motion.div>
);

const SkillsAndExperience = () => (
  <section id="skills" className="mb-16">
    <h1 className="font-poppins font-semibold ss:text-[55px] text-[45px] text-slate-900 leading-tight mb-8">
      Technical Skills
    </h1>
    <div className="mb-16">
      <SkillsSection />
    </div>

    <h1 id="experience" className="font-poppins font-semibold ss:text-[55px] text-[45px] text-slate-900 leading-tight mb-8">
      Experience
    </h1>
    <div>
      {experiences.map((exp, index) => (
        <ExperienceCard key={index} index={index} {...exp} />
      ))}
    </div>
  </section>
);

export default SkillsAndExperience;
