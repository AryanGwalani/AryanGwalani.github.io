import React from "react";
import { projects } from "../constants";
import { AiFillGithub } from "react-icons/ai";
import { BsLink45Deg, BsPlayCircle } from "react-icons/bs";
import { motion } from "framer-motion";

const Project = (props) => (
  <motion.div
    className="bg-[#FDFAF7] border border-[#E2D5C8] rounded-2xl p-6 shadow-sm hover:shadow-[0_8px_28px_rgba(61,43,31,0.15)] hover:border-[#3D2B1F] transition-all duration-200 flex flex-col gap-4"
    initial={{ y: -20, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: false, amount: 0.3 }}
    transition={{ duration: 0.6, delay: 0.05 }}
  >
    {/* Header: thumbnail + title + tech stack */}
    <div className="flex items-start gap-4">
      <img
        className="w-16 h-16 flex-shrink-0 rounded-xl object-cover ring-2 ring-[#D4B896]"
        style={{ objectPosition: props.imagePosition || "center" }}
        src={props.image}
        alt={props.title}
      />
      <div className="flex-1">
        <h2 className="font-poppins font-semibold text-[18px] text-gradient leading-snug mb-3">
          {props.title}
        </h2>
        <div className="flex flex-wrap gap-3">
          {props.stack.map((tech) => (
            <div
              key={tech.id}
              className="text-[18px] text-[#7B5547] hover:text-[#3D2B1F] transition-colors duration-150 tooltip"
              title={tech.name}
            >
              {React.createElement(tech.icon)}
              <span className="tooltiptext">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Description */}
    <p className="font-poppins text-[13px] text-slate-600 leading-relaxed flex-1">
      {props.content}
    </p>

    {/* Links */}
    {(props.github || props.link || props.video) && (
      <div className="flex items-center gap-4 pt-3 border-t border-[#F0EAE2]">
        {props.github && (
          <a
            href={props.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-poppins text-[12px] font-semibold text-[#3D2B1F] hover:text-[#7B5547] transition-colors duration-150"
          >
            <AiFillGithub size="1rem" /> GitHub
          </a>
        )}
        {props.link && (
          <a
            href={props.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-poppins text-[12px] font-semibold text-[#3D2B1F] hover:text-[#7B5547] transition-colors duration-150"
          >
            <BsLink45Deg size="1rem" /> {props.linkLabel || "View Project"}
          </a>
        )}
        {props.video && (
          <a
            href={props.video}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-poppins text-[12px] font-semibold text-[#3D2B1F] hover:text-[#7B5547] transition-colors duration-150"
          >
            <BsPlayCircle size="1rem" /> Demo Video
          </a>
        )}
      </div>
    )}
  </motion.div>
);

const Projects = () => (
  <section id="projects" className="mb-16">
    <h1 className="flex-1 font-poppins font-semibold ss:text-[55px] text-[45px] text-slate-900 leading-tight mb-8">
      Projects
    </h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map((project, index) => (
        <Project key={project.id} index={index} {...project} />
      ))}
    </div>
  </section>
);

export default Projects;
