import styles, { layout } from "../style";
import { educationList } from "../constants";
import Lottie from "react-lottie-player";
import animationData from "../lotties/quiz-mode-teal-dark.json";
import { motion } from "framer-motion";

const defaultOptions = {
  loop: true,
  play: true,
  animationData: animationData,
  rendererSettings: { preserveAspectRatio: "xMidYMid slice" },
};

const FeatureCard = ({ icon, title, subtitle, degree, duration, gpa, achievement, coursework, index }) => (
  <div className={`flex flex-row p-6 rounded-[20px] ${index === educationList.length - 1 ? "mb-0" : "mb-6"} feature-card`}>
    <div className={`w-[64px] h-[64px] rounded-full ${styles.flexCenter} bg-dimBlue flex-shrink-0`}>
      <img src={icon} alt={title} className="w-[80%] h-[80%] object-contain" />
    </div>
    <div className="flex-1 flex flex-col ml-4">
      <h4 className="font-poppins font-semibold text-[19px] leading-[28px] text-gradient">
        {title}
      </h4>
      <p className="font-poppins font-normal text-slate-400 text-[13px] leading-[20px] mb-1">
        {subtitle}
      </p>
      <p className="font-poppins font-semibold text-slate-800 text-[15px] leading-[26px]">
        {degree}
      </p>
      <p className="font-poppins italic text-slate-400 text-[13px] leading-[22px] mb-3">
        {duration}
      </p>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-[13px] font-semibold text-[#3D2B1F] bg-[#FAF7F2] border border-[#D4B896] px-3 py-0.5 rounded-full">
          {gpa}
        </span>
        {achievement && (
          <span className="text-[13px] font-bold text-[#7A3E1A] bg-[#FEF3C7] border border-[#D97706] px-3 py-0.5 rounded-full shadow-sm">
            {achievement}
          </span>
        )}
      </div>
      <p className="font-poppins text-slate-500 text-[12px] leading-[22px]">
        <span className="font-semibold text-slate-600">Coursework: </span>{coursework}
      </p>
    </div>
  </div>
);

const Education = () => {
  return (
    <section id="education" className="mb-12">
      <h1 className="flex-1 font-poppins font-semibold ss:text-[55px] text-[45px] text-slate-900 ss:leading-[80px] leading-[80px]">
        Education
      </h1>
      <motion.div
        className={layout.sectionReverse}
        whileInView={{ x: [-60, 0], opacity: [0, 1] }}
        transition={{ duration: 1 }}
      >
        <div className={layout.sectionImgReverse}>
          <div
            className="w-[80%] h-[80%] relative z-[5]"
            style={{ filter: 'sepia(1) saturate(1.2) brightness(0.88) contrast(0.92)' }}
          >
            <Lottie {...defaultOptions} />
          </div>
          <div className="absolute z-[3] -left-1/2 top-0 w-[50%] h-[50%] rounded-full white__gradient" />
          <div className="absolute z-[0] w-[50%] h-[50%] -left-1/2 bottom-0 rounded-full pink__gradient" />
        </div>

        <div className={`${layout.sectionInfo} flex-col`}>
          {educationList.map((feature, index) => (
            <FeatureCard key={feature.id} index={index} {...feature} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
