import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="grid md:grid-cols-2 gap-12 items-center py-16 px-6">


      {/* LEFT — TEXT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold leading-tight"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Hi, I'm  
          <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
            {" "}Kanishka
          </span>
          <br />
          <span className="text-slate-100">Frontend & Full-Stack Developer</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-lg text-slate-400 max-w-xl leading-relaxed"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Passionate about crafting responsive, user-centric web apps with
          clean UI and reliable functionality. I love building modern digital
          experiences using React, Python, Django, and more.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          className="mt-8 flex gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium shadow-md 
            hover:shadow-lg hover:scale-105 active:scale-95 transition"
          >
            🚀 See Projects
          </a>

          <a
            href="#contact"
            className="px-6 py-3 border-2 border-slate-600 rounded-xl font-medium text-slate-400 
            hover:bg-slate-400 hover:text-white hover:scale-105 active:scale-95 transition"
          >
            Contact Me
          </a>
        </motion.div>

        {/* RESUME + SOCIAL SECTION */}
        <motion.div
          className="mt-8 flex items-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {/* Resume Button */}
          <a
            href="/assets/kanishka - resume (1).pdf"
            download
            className="px-5 py-2.5 bg-pink-500 text-white rounded-xl shadow hover:scale-105 
            hover:bg-pink-600 transition flex items-center gap-2"
          >
            📄 Download Resume
          </a>

          {/* Social Icons */}
          <div className="flex gap-4 text-3xl">
            <a
              href="https://github.com/Kani0106"
              target="_blank"
              className="text-slate-400 hover:text-blue-300 hover:scale-110 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/kanishka-k-b32041290/"
              target="_blank"
              className="text-slate-400 hover:text-blue-300 hover:scale-110 transition"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* RIGHT — ILLUSTRATION BOX */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex justify-center md:justify-end"
      >
        <motion.div
          className="w-72 h-72 bg-gradient-to-br from-indigo-200 to-pink-200 
          rounded-3xl shadow-2xl flex items-center justify-center relative"
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-center">
            <div className="text-7xl">👩‍💻</div>
            <div className="mt-3 text-sm font-semibold text-slate-700">
              Frontend & Full-Stack Developer
            </div>
          </div>

          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-3xl bg-white/20 blur-2xl pointer-events-none"></div>
        </motion.div>
      </motion.div>

    </section>
  );
}
