import React from "react";
import { BsLink45Deg } from "react-icons/bs";
import { TiNews } from "react-icons/ti";
import { achievements } from "../constants";
import styles from "../style";
import { motion } from "framer-motion";

const AchievementCard = ({ icon, event, position, content1, content2, content3, article, project }, index) => (
  <motion.div
    whileInView={{ y: [20, 0], opacity: [0, 1] }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    className="bg-white border border-[#E2D5C8] rounded-2xl p-5 shadow-sm hover:shadow-[0_8px_28px_rgba(61,43,31,0.18)] hover:border-[#3D2B1F] transition-all duration-200 flex flex-col gap-3"
  >
    {/* Header row: icon + award badge */}
    <div className="flex items-center justify-between">
      <img
        src={icon}
        alt={event}
        className="w-10 h-10 rounded-full object-contain border border-[#E2D5C8] bg-[#FAF7F2] p-0.5 flex-shrink-0"
      />
      {position && (
        <span className="font-poppins text-[11px] font-bold text-[#7A3E1A] bg-[#FEF3C7] border border-[#D97706] px-3 py-0.5 rounded-full">
          {position}
        </span>
      )}
    </div>

    {/* Event name */}
    <p className="font-poppins font-semibold text-[14px] text-slate-800 leading-snug">
      {event}
    </p>

    {/* Descriptions */}
    <div className="flex flex-col gap-1 flex-1">
      {content1 && (
        <p className="font-poppins text-[12px] text-slate-500 leading-relaxed line-clamp-3">
          {content1}
        </p>
      )}
      {content2 && (
        <p className="font-poppins text-[12px] font-medium text-[#7B5547]">
          {content2}
        </p>
      )}
      {content3 && (
        <p className="font-poppins text-[12px] text-slate-500">
          {content3}
        </p>
      )}
    </div>

    {/* Links */}
    {(article || project) && (
      <div className="flex items-center gap-3 pt-2 border-t border-[#F0EAE2]">
        {article && (
          <a
            href={article}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-poppins text-[12px] font-semibold text-[#3D2B1F] hover:text-[#7B5547] transition-colors duration-150"
          >
            <TiNews size="1rem" />
            View Article
          </a>
        )}
        {project && (
          <a
            href={project}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-poppins text-[12px] font-semibold text-[#3D2B1F] hover:text-[#7B5547] transition-colors duration-150"
          >
            <BsLink45Deg size="1rem" />
            View Certificate
          </a>
        )}
      </div>
    )}
  </motion.div>
);

const Achievements = () => (
  <section
    id="achievements"
    className="bg-primary mb-16"
  >
    <div className={`bg-primary ${styles.flexCenter} ${styles.paddingX}`}>
      <div className={`${styles.boxWidth}`}>
        <h1 className="font-poppins font-semibold ss:text-[55px] text-[45px] text-slate-900 leading-tight mb-8">
          Certifications
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {achievements.map((achievement, index) => (
            <AchievementCard key={index} index={index} {...achievement} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Achievements;
