import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Linkedin, Mail } from 'lucide-react';

const Section4Contact = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("marbadiyaa@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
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

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main CTA Card (Left/Large) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -8 }}
            className="lg:col-span-8 flex flex-col justify-between p-8 md:p-12 rounded-3xl bg-[#724ca3]/[0.06] backdrop-blur-2xl border border-[#724ca3]/20 shadow-sm hover:backdrop-blur-3xl transition-all duration-300 min-h-[400px]"
          >
            <div>
              <h2 className="text-[50px] font-sans font-bold text-zinc-900 tracking-tight leading-[1.1] max-w-2xl">
                Got a Project?<br />Lets Cook <span className="inline-block origin-bottom-right hover:rotate-12 transition-transform">😉</span>
              </h2>
            </div>
            
            <div className="mt-20">
              <p className="text-zinc-500 font-medium">
                Arba Diya — &copy; 2026 All Rights Reserved.
              </p>
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Contact Card (Right/Top) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -8 }}
              className="flex-1 p-8 rounded-3xl bg-[#724ca3]/[0.06] backdrop-blur-2xl border border-[#724ca3]/20 shadow-sm hover:backdrop-blur-3xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="relative z-10">
                <h3 className="text-xl font-sans font-bold text-zinc-900 mb-6">Get in touch!</h3>
                <div className="flex items-center gap-3 bg-white/60 p-2 pl-4 rounded-full border border-[#724ca3]/15">
                  <Mail className="w-5 h-5 text-zinc-400" />
                  <a href="mailto:marbadiyaa@gmail.com" className="text-zinc-700 font-medium hover:text-[#724ca3] transition-colors truncate flex-1">
                    marbadiyaa@gmail.com
                  </a>
                  <button 
                    onClick={handleCopy}
                    className="p-2 bg-white rounded-full shadow-sm hover:bg-[#724ca3]/10 text-zinc-600 transition-colors"
                    title="Copy email"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Social Links Card (Right/Bottom) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -8 }}
              className="flex-1 p-8 rounded-3xl bg-[#724ca3]/[0.06] backdrop-blur-2xl border border-[#724ca3]/20 shadow-sm hover:backdrop-blur-3xl transition-all duration-300 flex flex-col justify-between"
            >
              <h3 className="text-xl font-sans font-normal text-zinc-900 mb-6">Good vibes and so on ✌️</h3>
              
              <a 
                href="https://www.linkedin.com/in/arbadiya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 bg-zinc-900 text-white rounded-full font-medium hover:bg-zinc-800 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                Connect on LinkedIn
              </a>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Section4Contact;
