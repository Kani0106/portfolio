import React, { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [shrink, setShrink] = useState(false);



 

  // SCROLL HANDLING
  useEffect(() => {
    const handleScroll = () => {
      setShrink(window.scrollY > 20);

      const sections = ["home", "about", "projects", "experience", "skills", "education", "contact"];
      sections.forEach((id) => {
        const sec = document.getElementById(id);
        if (!sec) return;

        const top = sec.offsetTop - 150;
        const bottom = top + sec.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          setActive(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // SMOOTH SCROLL
  const scrollToSection = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const menuItems = ["home", "about", "projects", "experience", "skills", "education", "contact"];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-lg 
      bg-white/70 dark:bg-slate-900/70 border-b dark:border-slate-700
      transition-all duration-300 ${shrink ? "py-2 shadow-md" : "py-4"}`}
    >
      <div className="w-full px-5 md:px-10 flex items-center justify-between">

        {/* LOGO */}
        <div
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-pink-500 
          rounded-full flex items-center justify-center text-white font-bold text-xl">
            K
          </div>
          <div className="font-bold text-lg text-slate-900 dark:text-white">Kanishka</div>
        </div>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex gap-8">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className={`capitalize transition ${
                active === item
                  ? "text-indigo-600 dark:text-pink-400 font-semibold"
                  : "text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-pink-400"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

       

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-3xl dark:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white dark:bg-slate-900 shadow-lg px-6 py-4 space-y-4">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="block w-full text-left capitalize text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-pink-400"
            >
              {item}
            </button>
          ))}

          
        </div>
      )}
    </header>
  );
}
