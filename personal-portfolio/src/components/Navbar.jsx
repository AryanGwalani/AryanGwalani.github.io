import { useState } from "react";
import { close, menu } from "../assets";
import { navLinks } from "../constants";
import { scrollToSection } from "../lib/helperFunctions";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <nav className="w-full  flex justify-between items-center navbar">
      {/* Name */}
      <a href="#home" className="flex items-center py-4">
        <span className="font-playfair italic text-[24px] text-white">
          Aryan Gwalani
        </span>
      </a>

      {/* List of links */}
      <ul className="list-none sm:flex hidden justify-end items-center flex-1">
        {navLinks.map((nav, index) => (
          <li
            key={nav.id}
            className={`font-poppins
            font-normal
            cursor-pointer
            text-[13px]
            ${index === navLinks.length - 1 ? "mr-0" : "mr-6"}
            text-slate-200 px-3 py-1 rounded-md
            hover:bg-[#FAF7F2] hover:text-[#3D2B1F] transition-colors duration-200`}
            onClick={() => scrollToSection(nav.id)}
          >
            {nav.title}
          </li>
        ))}
      </ul>

      {/* only for mobile devices, created separately */}
      <div className="sm:hidden flex flex-1 justify-end items-center">
        {/* shows toggle icon based on its state */}
        <img
          src={toggle ? close : menu}
          alt="menu"
          className="w-[28px] h-[28px] object-contain"
          // correct way to change state using the prev
          // version of the same state using a callback function
          onClick={() => setToggle((prev) => !prev)}
        />

        <div
          className={`${toggle ? "flex" : "hidden"} p-6 bg-[#3D2B1F]
        absolute top-20 right-0 mx-4 my-2
        min-w-[140px] rounded-xl sidebar shadow-lg`}
        >
          <ul className="list-none flex flex-col justify-end items-center flex-1">
            {navLinks.map((nav, index) => (
              <li
                key={nav.id}
                className={`font-poppins
                font-normal
                cursor-pointer
                text-[13px]
                ${index === navLinks.length - 1 ? "mb-0" : "mb-4"}
                text-slate-200`}
              >
                <a href={`#${nav.id}`}>{nav.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
