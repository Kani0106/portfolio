import React from "react";
import { motion } from "framer-motion";

const experienceData = [
  {
    year: "Dec 2024 – Mar 2025",
    role: "Web Development Intern (Trainee)",
    company: "Nitroware Technology, Coimbatore",
    description:
      "Developed responsive and user-friendly web pages using HTML, CSS, JavaScript, and Django. Gained hands-on experience in version control (Git), debugging, performance tuning, and deployment practices.",
  },
 
 
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 md:px-12">
      
      {/* Heading */}
      <motion.h2
        className="text-3xl md:text-4xl font-bold"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        🕒 Experience Timeline
      </motion.h2>

      <p  className="text-2xl font-semibold mb-4 bg-gradient-to-r from-indigo-600 to-pink-600 text-transparent bg-clip-text">
        My journey of learning, building, and growing as a developer.
      </p>

      {/* Timeline */}
      <div className="relative mt-12 border-l-4 border-indigo-100 ml-4">
        {experienceData.map((item, index) => (
          <motion.div
            key={index}
            className="mb-10 ml-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Dot */}
            <div className="absolute -left-4 top-1 w-4 h-4 bg-indigo-500 rounded-full"></div>

            <h3 className="text-xl font-semibold text-indigo-300">
              {item.role}
            </h3>
            <p className="text-sm font-medium text-slate-300">
              {item.company} • {item.year}
            </p>

            <p className="mt-2 text-slate-500 text-sm">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
