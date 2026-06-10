import React from "react";
import { extraCurricular } from "../constants";
import { motion } from "framer-motion";

const BulletDot = () => (
  <svg className="mt-[6px] flex-shrink-0" width="6" height="6" viewBox="0 0 6 6" fill="#7B5547">
    <circle cx="3" cy="3" r="3" />
  </svg>
);

const ExtraCurricularCard = ({ organisation, title, duration, content, logo }, index) => (
  <motion.div
    whileInView={{ y: [20, 0], opacity: [0, 1] }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    className="bg-[#FDFAF7] border border-[#E2D5C8] rounded-2xl overflow-hidden shadow-sm hover:shadow-[0_8px_28px_rgba(61,43,31,0.15)] hover:border-[#3D2B1F] transition-all duration-200 flex flex-col"
  >
    {/* Header */}
    <div className="flex items-start gap-4 px-5 py-4 bg-[#FAF7F2] border-b border-[#EDE5DA]">
      <img
        src={logo}
        alt={organisation}
        className="w-11 h-11 rounded-full object-contain bg-white border border-[#E2D5C8] flex-shrink-0 p-0.5 mt-0.5"
      />
      <div className="flex-1">
        <h4 className="font-poppins font-semibold text-[15px] text-gradient leading-snug">
          {organisation}
        </h4>
        {title && (
          <p className="font-poppins text-[12px] font-semibold text-[#3D2B1F] mt-1">
            {title}
          </p>
        )}
        <span className="inline-block mt-2 font-poppins text-[11px] font-semibold text-[#7A5C3E] bg-[#FEF3E7] border border-[#D4B896] px-3 py-0.5 rounded-full">
          {duration}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="px-5 py-4 flex flex-col gap-2 flex-1">
      {content.map((info, i) =>
        info.text ? (
          <div key={i} className="flex items-start gap-2">
            <BulletDot />
            <p className="font-poppins text-[13px] text-slate-600 leading-relaxed">
              {info.text}
            </p>
          </div>
        ) : null
      )}
    </div>
  </motion.div>
);

const ExtraCurricular = () => (
  <section id="extraCurricular" className="mb-16">
    <h1 className="flex-1 font-poppins font-semibold ss:text-[55px] text-[45px] text-slate-900 leading-tight mb-8">
      Extra Curricular
    </h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {extraCurricular.map((card, index) => (
        <ExtraCurricularCard key={card.id} index={index} {...card} />
      ))}
    </div>
  </section>
);

export default ExtraCurricular;
