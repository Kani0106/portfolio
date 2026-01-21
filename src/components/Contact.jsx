import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  const [isSent, setIsSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_q4ucqqs",     // 👉 Replace
      "your_template_id",    // 👉 Replace
      e.target,
      "your_public_key"      // 👉 Replace
    )
    .then(() => {
      setIsSent(true);
      e.target.reset();
    });
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-12">
      
      {/* Title */}
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        📩 Contact Me
      </motion.h2>

      <p className="text-2xl font-semibold mb-4 bg-gradient-to-r from-indigo-600 to-pink-600 text-transparent bg-clip-text text-center">
        Let's build something amazing together.
      </p>

      {/* GRID: LEFT DETAILS + RIGHT FORM */}
      <div className="mt-16 grid md:grid-cols-2 gap-12">
        
        {/* LEFT SIDE — CONTACT DETAILS */}
        <motion.div
          className="space-y-6 p-6 bg-white border rounded-2xl shadow"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-semibold text-indigo-600">My Details</h3>

          <p className="text-slate-700 leading-relaxed">
            Feel free to reach out to me for collaborations, freelance work,
            internship opportunities, or project discussions.
          </p>

          <div className="flex items-center gap-3 text-slate-700">
            <FaEnvelope className="text-indigo-600" />
            <span>kani15416k@gmail.com</span>
          </div>

          <div className="flex items-center gap-3 text-slate-700">
            <FaPhoneAlt className="text-indigo-600" />
            <span>+91 8754747687</span> {/* Add real number if needed */}
          </div>

          <div className="flex items-center gap-3 text-slate-700">
            <FaMapMarkerAlt className="text-indigo-600" />
            <span>Erode, Tamil Nadu</span>
          </div>

          <div className="flex gap-4 text-3xl mt-4">
            <a href="https://github.com/Kani0106" target="_blank" className="text-slate-700 hover:text-black transition">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/kanishka-k-b32041290/" target="_blank" className="text-slate-700 hover:text-blue-600 transition">
              <FaLinkedin />
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE — CONTACT FORM */}
<motion.form
  onSubmit={sendEmail}
  className="p-6 bg-white text-black shadow-xl rounded-2xl border grid gap-5"
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  <input
    className="p-3 border rounded-xl text-black placeholder-black focus:ring-2 focus:ring-indigo-500 outline-none"
    name="from_name"
    placeholder="Your Name"
    required
  />

  <input
    className="p-3 border rounded-xl text-black placeholder-black focus:ring-2 focus:ring-indigo-500 outline-none"
    name="email"
    placeholder="Your Email"
    type="email"
    required
  />

  <textarea
    className="p-3 border rounded-xl h-32 resize-none text-black placeholder-black focus:ring-2 focus:ring-indigo-500 outline-none"
    name="message"
    placeholder="Your Message"
    required
  ></textarea>

  <button
    type="submit"
    className="px-5 py-3 bg-indigo-600 text-black rounded-xl shadow hover:scale-105 transition"
  >
    Send Message
  </button>

  {isSent && (
    <p className="text-green-600 text-center font-medium">
      ✓ Your message has been sent!
    </p>
  )}
</motion.form>


      </div>
    </section>
  );
}
