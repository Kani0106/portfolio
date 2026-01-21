import React from "react";
import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 md:px-12">
      
      {/* Heading */}
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        🎓 Education & Certifications
      </motion.h2>

      <motion.p
         className="text-2xl font-semibold mb-4 bg-gradient-to-r from-indigo-600 to-pink-600 text-transparent bg-clip-text text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        My academic background and professional skill-building achievements.
      </motion.p>

      {/* Education Section */}
      <div className="mt-16 grid md:grid-cols-2 gap-10">

        {/* EDUCATION */}
        <motion.div
          className="p-6 bg-white shadow-lg rounded-2xl border border-slate-200"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-semibold text-indigo-600">Education</h3>

          <div className="mt-6 space-y-6">

            <div>
              <h4 className="text-lg font-semibold">Kumaraguru College of Technology</h4>
              <p className="text-slate-600 text-sm">Master of Computer Applications (MCA)</p>
              <p className="text-sm text-slate-700 mt-1">
                2023 – 2025 | CGPA: <strong>7.81</strong>
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold">Gobi Arts and Science College</h4>
              <p className="text-slate-600 text-sm">Bachelor of Science – Computer Science</p>
              <p className="text-sm text-slate-700 mt-1">
                2020 – 2023 | CGPA: <strong>8.1</strong>
              </p>
            </div>

          </div>
        </motion.div>

        {/* CERTIFICATIONS */}
        <motion.div
          className="p-6 bg-white shadow-lg rounded-2xl border border-slate-200"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-semibold text-indigo-600">Certifications</h3>

          <ul className="mt-6 space-y-4 text-slate-700 text-sm">
            <li className="p-3 bg-slate-50 rounded-xl border">
              21-Day Masterclass – Programming
            </li>

            <li className="p-3 bg-slate-50 rounded-xl border">
              Certificate Course in Python
            </li>

            <li className="p-3 bg-slate-50 rounded-xl border">
              Full Stack Development Certification – KG Micro College (Online)
            </li>

            <li className="p-3 bg-slate-50 rounded-xl border">
              Infosys Springboard Certification in React.js
            </li>

            <li className="p-3 bg-slate-50 rounded-xl border">
              Smart IT Invoicing (Multi-Currency Support) – Coursera
            </li>
          </ul>
        </motion.div>

      </div>
    </section>
  );
}
