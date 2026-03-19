import { motion } from "motion/react";
import { BarChart3, Network, Target, ChevronDown } from "lucide-react";

const Section2Services = () => {
  const cards = [
    {
      title: "Data-Driven Analysis",
      icon: <BarChart3 className="w-8 h-8 text-[#724CA3]" />,
      text: "Turning complex data into solutions. I analyzed a 61% drop-off at Telkom to architect seamless user journeys that actually convert.",
      animation: {
        animate: {
          scaleY: [1, 1.2, 1],
          opacity: [0.7, 1, 0.7],
        },
        transition: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      },
    },
    {
      title: "Ecosystem & Marketplace Strategy",
      icon: <Network className="w-8 h-8 text-[#724CA3]" />,
      text: "Designing secure multi-user platforms. Building trust and efficient transaction flows for KOL marketplaces and brands.",
      animation: {
        animate: {
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1],
        },
        transition: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        },
      },
    },
    {
      title: "Strategic Product Design",
      icon: <Target className="w-8 h-8 text-[#724CA3]" />,
      text: "Designing for impact. Merging business logic with UI to drive measurable ROI and sustainable product growth",
      animation: {
        animate: {
          y: [0, -5, 0],
          filter: ["drop-shadow(0 0 0px #724CA3)", "drop-shadow(0 0 8px #724CA3)", "drop-shadow(0 0 0px #724CA3)"],
        },
        transition: {
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      },
    },
  ];

  return (
    <section className="relative w-full bg-[#FCFCFA] py-24 md:py-32 overflow-hidden">
      {/* Decorative Paper Plane Background Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          initial={{ x: "-10%", y: "100%", rotate: -15, opacity: 0 }}
          animate={{ 
            x: "110%", 
            y: "-10%", 
            rotate: -15,
            opacity: [0, 0.15, 0.15, 0] 
          }}
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute w-32 h-32 text-[#724CA3]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
          </svg>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <p className="font-script text-2xl text-[#724ca3] mb-4">
            Where cold business numbers meet warm human design
          </p>
          <h2 className="text-[40px] font-bold tracking-tight text-slate-900 mb-8">
            Designing with measurable strategy.
          </h2>
          <p className="text-[16px] text-slate-600 leading-relaxed max-w-3xl mx-auto">
            I speak both Business and Design. I help brands understand the 'why' behind the data like turning high-stakes drop-off rates into high-converting ecosystems through strategic, research-led UI/UX
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative bg-[#FCFCFA] p-10 rounded-[2rem] border border-slate-100 shadow-[0_10px_40px_-15px_rgba(114,76,163,0.1)] hover:shadow-[0_20px_60px_-15px_rgba(114,76,163,0.2)] transition-all duration-500 flex flex-col items-center text-center"
            >
              <div className="mb-8 p-6 rounded-2xl bg-white shadow-sm border border-slate-50 relative overflow-hidden">
                <motion.div
                  animate={card.animation.animate}
                  transition={card.animation.transition}
                >
                  {card.icon}
                </motion.div>
                <div className="absolute inset-0 bg-[#724CA3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <h3 className="text-2xl font-bold font-sans text-slate-900 mb-[10px] tracking-tight text-center w-full">
                {card.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-[13px] text-center">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section2Services;
