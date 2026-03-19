import React, { useState, useRef } from "react";
import { motion } from "motion/react";

interface Project {
  title: string;
  description: string;
  link: string;
  bgImage: string;
  mockup: React.ReactNode;
}

const projects: Project[] = [
  {
    title: "Kollied - Influencer Management Marketplace",
    description: "Democratization of KOL Marketing for MSMes, Bridging the Trust Gap & Efficiency in Micro Business Promotion",
    link: "https://www.notion.so/KOLLIED-Streamlining-Talent-Acquisition-in-the-Creator-Economy-24d0434c1ca480a4a418f4a184c6da47",
    bgImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2000&auto=format&fit=crop",
    mockup: (
      <img
        src="/kollied-mockup.png"
        alt="Kollied App Mockup"
        className="w-full h-full object-cover object-top"
        onError={(e) => {
          // Fallback if the uploaded image is not found
          e.currentTarget.src = "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1000&auto=format&fit=crop";
          e.currentTarget.className = "absolute top-0 left-0 right-0 w-48 md:w-56 mx-auto aspect-[9/19] object-cover rounded-[2rem] border-[6px] border-zinc-800 shadow-xl mt-8";
        }}
      />
    )
  },
  {
    title: "Reducing 61% Drop-off Rate on Idea Box Innovation Platform",
    description: "Optimizing the Idea Box user journey by identifying three key pain points through qualitative research and funnel analysis.",
    link: "https://www.notion.so/Optimizing-Conversion-Reducing-61-Drop-off-Rate-on-Idea-Box-Innovation-Platform-2ae0434c1ca4803ea802cb0f2ae8a8e3",
    bgImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop",
    mockup: (
      <div className="w-full h-full bg-white flex flex-col items-center justify-center relative z-10">
        <h2 className="text-8xl sm:text-9xl md:text-[10rem] font-black text-zinc-900 tracking-tighter leading-none">61%</h2>
        <p className="text-lg sm:text-xl md:text-3xl font-bold text-zinc-500 mt-2 md:mt-6">Drop-off Rate Reduction 📉</p>
      </div>
    )
  }
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  return (
    <motion.a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ scale: 1.015, y: -5 }}
      className="group flex flex-col p-6 md:p-8 rounded-2xl border border-[#724ca3]/20 bg-white shadow-[0_0_15px_rgba(114,76,163,0.08)] hover:shadow-[0_0_25px_rgba(114,76,163,0.15)] hover:border-[#724ca3]/40 transition-all duration-300 w-full gap-8"
    >
      {/* 1. TOP: Media Container */}
      <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-xl overflow-hidden bg-zinc-100 flex items-end justify-center">
        {/* Background Image */}
        <img
          src={project.bgImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500 blur-[2px] scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-200/50 to-transparent" />

        {/* Mockup */}
        <div className="relative z-10 w-full flex justify-center h-full items-end">
          {project.mockup}
        </div>
      </div>

      {/* 2. MIDDLE: Text Content */}
      <div className="flex flex-col gap-4 text-left">
        <h3 className="font-bold text-2xl text-zinc-900">
          {project.title}
        </h3>
        <p className="text-zinc-600 text-base leading-relaxed max-w-3xl">
          {project.description}
        </p>
      </div>
    </motion.a>
  );
};

const Constellation = ({ className }: { className?: string }) => (
  <motion.svg
    width="300"
    height="300"
    viewBox="0 0 300 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    animate={{ rotate: 360 }}
    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
  >
    <motion.g
      animate={{ opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <circle cx="150" cy="50" r="4" fill="#724CA3" />
      <circle cx="250" cy="120" r="6" fill="#724CA3" />
      <circle cx="200" cy="250" r="5" fill="#724CA3" />
      <circle cx="80" cy="220" r="4" fill="#724CA3" />
      <circle cx="50" cy="100" r="7" fill="#724CA3" />
      
      <line x1="150" y1="50" x2="250" y2="120" stroke="#724CA3" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="250" y1="120" x2="200" y2="250" stroke="#724CA3" strokeWidth="1" />
      <line x1="200" y1="250" x2="80" y2="220" stroke="#724CA3" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="80" y1="220" x2="50" y2="100" stroke="#724CA3" strokeWidth="1" />
      <line x1="50" y1="100" x2="150" y2="50" stroke="#724CA3" strokeWidth="1" />
      <line x1="150" y1="50" x2="200" y2="250" stroke="#724CA3" strokeWidth="0.5" />
      <line x1="50" y1="100" x2="250" y2="120" stroke="#724CA3" strokeWidth="0.5" strokeDasharray="2 2" />
    </motion.g>
  </motion.svg>
);

const Section3Showcase = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section 
      id="work"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative w-full py-24 md:py-32 bg-transparent overflow-hidden group/section"
    >
      {/* Interactive Mouse-Tracking Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/section:opacity-100 transition-opacity duration-500 z-0"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(114, 76, 163, 0.08), transparent 40%)`
        }}
      />

      {/* Background Constellations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <Constellation className="absolute -top-20 -left-20 opacity-15 scale-150" />
        <Constellation className="absolute top-1/2 -right-32 opacity-15 scale-125" />
        <Constellation className="absolute -bottom-40 left-1/3 opacity-15 scale-150" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Intro */}
        <div className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-script text-2xl text-[#724ca3] mb-4"
          >
            Let's see what I've done
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[44px] font-bold text-zinc-900 tracking-tight"
          >
            Selected <span className="font-script text-[#724ca3] font-normal">Case Studies</span>
          </motion.h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {projects.map((project, index) => (
            <div key={index}>
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section3Showcase;
