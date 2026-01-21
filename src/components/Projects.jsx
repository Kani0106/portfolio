import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Smart IT Invoicing with Multi-Currency Support",
    description:
      "Developed a multi-currency invoicing system with automated tax calculations, real-time exchange rate updates, secure payments, customizable invoice templates, and automated client notifications.",
    tags: ["Django", "Python", "Multi-Currency", "Payments"],
  },
  {
    title: "Placement Management System",
    description:
      "A complete placement automation system with student, recruiter & placement data management. Built using Python, Django and frontend using HTML, CSS & JS.",
    tags: ["Django", "Python", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Personalized E-Commerce with Tamil Voice Assistant",
    description:
      "E-commerce platform with personalized recommendations, dynamic pricing, wishlist system, Tamil translation, voice assistant, secure payments & real-time order tracking.",
    tags: ["Django", "Python", "AI", "Voice Assistant"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 md:px-12">
      {/* Section Heading */}
      <motion.h2
        className="text-3xl md:text-4xl font-bold"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        🚀 Featured Projects
      </motion.h2>

      <motion.p
        className="text-2xl font-semibold mb-4 bg-gradient-to-r from-indigo-600 to-pink-600 text-transparent bg-clip-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        A collection of my best work — blending design, functionality, and
        real-world problem solving.
      </motion.p>

      {/* Projects Grid */}
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, index) => (
          <motion.div
            key={p.title}
            className="p-6 rounded-2xl shadow-lg bg-white/80 backdrop-blur-lg border border-white/30 
                     hover:shadow-xl hover:-translate-y-2 transition relative overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            {/* Gradient border glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/40 to-pink-200/40 pointer-events-none rounded-2xl"></div>

            <h3 className="font-semibold text-xl text-slate-900 relative">
              {p.title}
            </h3>

            <p className="mt-3 text-sm text-slate-600 relative">{p.description}</p>

            {/* Tags */}
            <div className="mt-4 flex flex-wrap gap-2 relative">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-700 border"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Hover Shine Effect */}
            <div className="absolute top-0 left-0 w-full h-full opacity-0 hover:opacity-100 
                            transition bg-white/5 backdrop-blur-sm"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
