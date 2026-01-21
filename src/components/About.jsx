import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 md:px-12">

      {/* Title */}
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        👩‍💻 About Me
      </motion.h2>

      <motion.p
        className="mt-2 text-slate-400 text-center max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        A quick introduction to who I am, what I do, and what drives me.
      </motion.p>

      {/* About Content – FULL WIDTH + CENTERED */}
      <motion.div
        className="mt-12 max-w-5xl mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h3 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-indigo-600 to-pink-600 text-transparent bg-clip-text">
          I’m Kanishka — a passionate Full-Stack Developer
        </h3>

        <p className="text-slate-400 leading-relaxed text-lg">
          I'm a dedicated and detail-oriented developer who loves building
          responsive, user-friendly, and scalable digital experiences.
          I specialize in both <strong>frontend</strong> and <strong>backend</strong> development,
          creating clean UI and efficient functionality using modern tools.
        </p>

        <p className="mt-4 text-slate-400 leading-relaxed text-lg">
          I enjoy solving real-world problems, learning new technologies,
          and working in collaborative environments.  
          I adapt quickly, communicate well, and focus on writing clean,
          maintainable code.
        </p>

        {/* Highlight Boxes CENTERED full width */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="p-5 bg-white shadow-lg rounded-2xl border border-slate-200">
            <h4 className="font-semibold text-indigo-600">Frontend</h4>
            <p className="text-sm text-slate-600 mt-1">React • Tailwind • JS • HTML • CSS</p>
          </div>

          <div className="p-5 bg-white shadow-lg rounded-2xl border border-slate-200">
            <h4 className="font-semibold text-indigo-600">Backend</h4>
            <p className="text-sm text-slate-600 mt-1">Django • Python • REST APIs</p>
          </div>

          <div className="p-5 bg-white shadow-lg rounded-2xl border border-slate-200">
            <h4 className="font-semibold text-indigo-600">Tools</h4>
            <p className="text-sm text-slate-600 mt-1">GitHub • VS Code • Postman</p>
          </div>

          <div className="p-5 bg-white shadow-lg rounded-2xl border border-slate-200">
            <h4 className="font-semibold text-indigo-600">Soft Skills</h4>
            <p className="text-sm text-slate-600 mt-1">Teamwork • Problem-solving</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
