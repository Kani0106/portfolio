import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

export default function Footer({ darkMode }) {
  return (
    <footer
      className={`mt-20 py-10 border-t ${
        darkMode ? "bg-slate-900 border-slate-700" : "bg-white border-slate-300"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 items-center">

        {/* LEFT — BRAND */}
        <div>
          <h3
            className={`text-2xl font-extrabold bg-clip-text text-transparent 
            ${
              darkMode
                ? "bg-gradient-to-r from-pink-400 to-purple-400"
                : "bg-gradient-to-r from-pink-600 to-purple-600"
            }`}
          >
            Kanishka Portfolio
          </h3>

          <p
            className={`mt-2 text-sm ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Crafting beautiful web experiences with React & Tailwind.
          </p>

          <p
            className={`mt-1 text-xs ${
              darkMode ? "text-slate-500" : "text-slate-500"
            }`}
          >
            © 2025 All rights reserved.
          </p>
        </div>

        {/* CENTER — SOCIAL LINKS */}
        <div className="flex gap-6 justify-center text-2xl">
          {[ 
            {
              icon: <FaGithub />,
              link: "https://github.com/Kani0106",
              hover: "hover:text-pink-500",
            },
            {
              icon: <FaLinkedin />,
              link: "https://www.linkedin.com/in/kanishka-k-b32041290/",
              hover: "hover:text-indigo-500",
            },
            {
              icon: <FaEnvelope />,
              link: "mailto:kani15416k@example.com",
              hover: "hover:text-red-500",
            },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              className={`${
                darkMode ? "text-white" : "text-slate-700"
              } ${item.hover} transition transform hover:scale-125 duration-300`}
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* RIGHT — BACK TO TOP */}
        <div className="flex justify-center md:justify-end">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full shadow-md 
              text-sm font-medium transition 
              ${
                darkMode
                  ? "bg-slate-800 text-white hover:bg-slate-700"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }
            `}
          >
            <FaArrowUp /> Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
