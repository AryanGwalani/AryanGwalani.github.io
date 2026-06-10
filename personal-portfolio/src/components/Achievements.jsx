import React, { useRef } from "react";
import { BsLink45Deg } from "react-icons/bs";
import { achievements } from "../constants";
import { TiNews } from "react-icons/ti";
import styles from "../style";

const Achievements = () => {
  const containerRef = useRef(null);

  return (
    <section
      className="bg-primary overflow-hidden text-slate-900 mt-5 md:mt-10 relative"
      id="achievements"
    >
      <div className={`bg-primary ${styles.flexCenter} ${styles.paddingX}`}>
        <div className={`${styles.boxWidth}`}>
          <h1 className="flex-1 font-poppins font-semibold ss:text-[55px] text-[45px] text-slate-900 ss:leading-[80px] leading-[80px]">
            Certifications
          </h1>
        </div>
      </div>
      <div className="absolute z-[0] w-[60%] h-[60%] -left-[50%] rounded-full blue__gradient bottom-40" />
      <div className={`bg-primary ${styles.flexCenter} ${styles.paddingX}`}>
        <div className={`${styles.boxWidth} overflow-hidden`}>
          <div className="my-20">
            <div
              ref={containerRef}
              className="flex overflow-x-auto no-scrollbar space-x-6"
            >
              {achievements.map((achievement, index) => (
                <AchievementCard key={index} {...achievement} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AchievementCard = (props) => {
  return (
    <div className="achievement-card flex-shrink-0 flex flex-col md:w-[400px] w-[320px] justify-around px-6 py-4 rounded-[20px] md:mr-10 mr-6 my-5 transition-colors duration-300 transform border hover:border-transparent dark:border-gray-700 dark:hover:border-transparent">
      <img
        src={props.icon}
        alt={props.event}
        className="w-[45px] h-[45px] rounded-full mt-1 mb-1"
      />
      <div className="flex flex-col justify-end mt-4 mb-1">
        <p className="font-poppins font-normal text-xl text-slate-800 leading-[24px] mb-2">
          {props.event}
        </p>
        <p className="font-poppins italic font-normal text-lg text-gradient mb-3">
          {props.position}
        </p>
        {props.content1 && (
          <p className="font-poppins font-normal text-slate-500 text-sm mb-1">
            🚀 {props.content1}
          </p>
        )}
        {props.content2 && (
          <p className="font-poppins font-normal text-slate-500 text-sm mb-1">
            ⚡ {props.content2}
          </p>
        )}
        {props.content3 && (
          <p className="font-poppins font-normal text-slate-500 text-sm mb-4">
            🔥 {props.content3}
          </p>
        )}
      </div>
      <div className="flex flex-row mb-2 font-poppins font-normal text-slate-500">
        {props.article && (
          <a
            className="inline-flex items-center mr-2 hover:text-blue-600"
            href={props.article}
            target="_blank"
            rel="noopener noreferrer"
          >
            <TiNews size="1.5rem" className="inline" />
          </a>
        )}
        {props.project && (
          <a
            className="inline-flex items-center hover:text-blue-600"
            href={props.project}
            target="_blank"
            rel="noopener noreferrer"
          >
            <BsLink45Deg size="1.5rem" className="inline" />
          </a>
        )}
      </div>
    </div>
  );
};

export default Achievements;
