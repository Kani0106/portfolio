import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";      // ✅ Add this




export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-900 dark:text-white transition">
      
     

      {/* NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <main className="flex-grow container mx-auto px-6 py-12">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
        
        <BackToTop />
      </main>

      {/* FOOTER — NOW VISIBLE */}
      <Footer />
    </div>
  );
}
