import React from "react";
import Button from "./Button";
import { socialMedia, aboutMe } from "../constants";
import { profilePic } from "../assets";
import { resumeLink, repoLink } from "../constants";
import { AiFillGithub } from "react-icons/ai";

const Footer = () => (
  <footer id="contactMe" className="bg-[#3D2B1F] sm:px-16 px-6 py-10">
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between xl:max-w-[1280px] w-full mx-auto gap-8">
      {/* Left Section */}
      <div className="flex-1">
        <h2 className="text-xl font-bold text-white font-poppins hover:text-gray-300">
          {aboutMe.name}
        </h2>
        <p className="font-poppins font-normal text-dimWhite text-[16px] leading-[30.8px] max-w-[600px] mt-5">
          {aboutMe.tagLine}
        </p>
        <div className="flex flex-row mt-4">
          {socialMedia.map((social, index) => (
            <a
              href={social.link}
              target="_blank"
              key={social.id}
              index={index}
              className="text-white mr-5 text-[25px] hover:text-blue-400"
            >
              {React.createElement(social.icon)}
            </a>
          ))}
        </div>
        <div className="flex space-x-4 mt-5">
          {/* Resume Button */}
          <a href={resumeLink} target="_blank">
            <Button
              styles="flex items-center justify-center px-6 py-3 bg-[#FAF7F2] text-[#3D2B1F] font-bold rounded hover:bg-[#EDE8E0] transition duration-300"
              text="Resume"
            />
          </a>

          {/* Github Button */}
          <a href={repoLink} target="_blank">
            <Button
              styles="flex items-center justify-center px-6 py-3 bg-[#FAF7F2] text-[#3D2B1F] font-bold rounded hover:bg-[#EDE8E0] transition duration-300"
              text="Github"
              icon={AiFillGithub}
            />
          </a>
        </div>

      </div>

      {/* Right Section */}
      <div className="flex-1 flex flex-col md:flex-row items-center gap-8 md:gap-12">
        {/* Contact Section */}
        <div className="text-white text-center md:text-left">
          <h3 className="text-md font-bold mb-2">📞 Phone Numbers:</h3>
          <div className="flex flex-col gap-y-2 text-dimWhite">
            <p className="text-md">
              <a
                href="tel:+12132457457"
                className="hover:text-blue-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                🇺🇸 +1 (213) 245-7457
              </a>
            </p>
            <p className="text-md">
              <a
                href="tel:+919930788697"
                className="hover:text-blue-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                🇮🇳 +91 99307 88697
              </a>
            </p>
          </div>
          <h3 className="text-md font-bold mt-4 mb-2">✉️ Email Addresses:</h3>
          {/* Updated Email Addresses Section */}
          <div className="flex flex-col gap-y-2 text-dimWhite">
            <p className="text-md">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=aryangwalani@gmail.com&su=Hello%20Aryan&body=Hi%20Aryan,%0D%0A%0D%0AI%20hope%20this%20message%20finds%20you%20well.%0D%0A%0D%0A[Your%20message%20goes%20here...]"
                className="hover:text-blue-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                Personal: aryangwalani@gmail.com
              </a>
            </p>
            <p className="text-md">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=agwalani@usc.edu&su=College%20Inquiry&body=Hi%20Aryan,%0D%0A%0D%0AI%20am%20reaching%20out%20regarding%20[topic].%0D%0A%0D%0A[Your%20message%20goes%20here...]"
                className="hover:text-blue-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                College: agwalani@usc.edu
              </a>
            </p>
          </div>

        </div>
        {/* Profile Picture */}
        <div className="flex justify-center md:justify-end">
          <img
            src={profilePic}
            alt="Aryan Gwalani"
            className="w-[150px] h-[150px] md:w-[180px] md:h-[200px] border-2 border-[#D4B896] rounded-full ml-6 md:ml-20"
          />
        </div>
      </div>
    </div>

    <div className="text-center mt-8">
      <p className="font-playfair italic text-[18px] text-[#D4B896] tracking-wide">
        Designed &amp; Developed by Aryan Gwalani
      </p>
    </div>
  </footer>
);

export default Footer;
