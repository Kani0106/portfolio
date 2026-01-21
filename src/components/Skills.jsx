import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaPython, FaHtml5, FaCss3Alt, FaGithub } from "react-icons/fa";
import { SiDjango, SiJavascript, SiTailwindcss, SiBootstrap } from "react-icons/si";

const skills = [
  {
    category: "Frontend Development",
    items: [
      { name: "HTML5", icon: <FaHtml5 />, level: 95 },
      { name: "CSS3", icon: <FaCss3Alt />, level: 90 },
      { name: "JavaScript", icon: <SiJavascript />, level: 85 },
      { name: "React.js", icon: <FaReact />, level: 80 },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 90 },
      { name: "Bootstrap", icon: <SiBootstrap />, level: 85 },
    ],
  },
  {
    category: "Backend Development",
    items: [
      { name: "Python", icon: <FaPython />, level: 90 },
      { name: "Django", icon: <SiDjango />, level: 85 },
    ],
  },
  {
    category: "Tools & Others",
    items: [
      { name: "GitHub", icon: <FaGithub />, level: 90 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 md:px-12 text-black">

      {/* Heading */}
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        💡 Skills & Technologies
      </motion.h2>

      <motion.p
         className="text-2xl font-semibold mb-4 bg-gradient-to-r from-indigo-600 to-pink-600 text-transparent bg-clip-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        A strong mix of frontend, backend, and full-stack development skills.
      </motion.p>

      {/* Skill Categories */}
      <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((section, i) => (
          <motion.div
            key={section.category}
            className="p-6 rounded-2xl shadow-lg bg-white backdrop-blur-lg border text-black"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.7 }}
          >
            <h3 className="text-xl font-semibold mb-4 text-black">
              {section.category}
            </h3>

            <div className="space-y-5">
              {section.items.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{skill.icon}</span>

                    {/* Skill Name in Black */}
                    <span className="font-medium text-black">{skill.name}</span>
                  </div>

                  {/* Skill Bar */}
                  <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-indigo-600 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1 }}
                      viewport={{ once: true }}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
