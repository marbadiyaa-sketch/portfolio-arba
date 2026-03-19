/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { BarChart2, CheckCircle2, ScanLine } from "lucide-react";
import profileImg from "./profile.png";
import Section2Services from "./components/Section2Services";
import Section3Showcase from "./components/Section3Showcase";
import Section4Contact from "./components/Section4Contact";

export default function App() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const entranceTransition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-yellow-200 selection:text-slate-900 pb-24 overflow-x-hidden">
      {/* Section 1: Intro Hero */}
      <section 
        onMouseMove={handleMouseMove}
        className="relative w-full pt-32 pb-24 flex flex-col items-center text-center overflow-hidden"
      >
        {/* Interactive Background Glow */}
        <motion.div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background: useTransform(
              [springX, springY],
              ([x, y]) => `radial-gradient(circle 600px at ${x}px ${y}px, rgba(114, 76, 163, 0.05), transparent)`
            ),
          }}
        />

        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">
          {/* Profile Image with Purple Glow (Avatar - First) */}
          <motion.div 
            className="relative flex justify-center items-center mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={entranceTransition}
          >
            <div className="absolute w-40 h-40 bg-purple-600/5 blur-[40px] rounded-full"></div>
            <div className="relative z-10 w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-2xl">
              <img 
                src={profileImg}
                alt="Arba Diya" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...entranceTransition, delay: 0.1 }}
          >
            <p className="font-script text-2xl text-[#724ca3] mb-4 -rotate-2">Hi, I'm Arba Diya 👋🏻</p>
          </motion.div>

          <motion.h1 
            className="text-[56px] md:text-[63px] font-bold tracking-tight leading-[1.1] text-slate-900 mb-8 max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...entranceTransition, delay: 0.2 }}
          >
            <span className="font-script text-[#724ca3] font-normal">Bridging the gap</span> between business logic and human-centered design
          </motion.h1>

          <motion.p 
            className="text-[18px] text-slate-600 leading-relaxed max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...entranceTransition, delay: 0.3 }}
          >
            As a Digital Business student, I leverage AI to cut through process fluff focusing on craft and conversion. I build products that solve real problems by prioritizing trust and business metrics over guesswork
          </motion.p>

          {/* Call-to-Action Buttons (Last) */}
          <motion.div 
            className="flex flex-wrap justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...entranceTransition, delay: 0.4 }}
          >
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#724CA3] text-white px-8 py-3 rounded-full font-medium hover:bg-[#5e3e86] transition-all hover:scale-105 shadow-lg shadow-purple-200"
            >
              Get in touch
            </button>
            <button 
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-slate-900 border border-slate-200 px-8 py-3 rounded-full font-medium hover:bg-slate-50 transition-all hover:scale-105 shadow-sm"
            >
              View Work
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ 
              opacity: 1, 
              y: [0, -5, 0] 
            }}
            transition={{ 
              opacity: { duration: 0.6, delay: 0.6 },
              y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
            className="relative z-10"
          >
            <p className="text-sm text-slate-500 font-medium px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full border border-slate-100 shadow-sm">
              Open for remote collaboration across <span className="text-[#724CA3] font-bold">SE Asia</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Services & Process */}
      <Section2Services />

      {/* Section 3: Selected Work Showcase */}
      <Section3Showcase />

      {/* Section 4: Contact & Footer */}
      <Section4Contact />
    </div>
  );
}
