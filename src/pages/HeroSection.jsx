import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import TechEcosystem from './TechEcosystem';

const HeroSection = () => {
  const [wordsIndex, setWordsIndex] = useState(0);
  const words = ['ECOSYSTEMS', 'INTERFACES', 'INFRASTRUCTURE', 'EXPERIENCES'];

  useEffect(() => {
    const interval = setInterval(() => {
      setWordsIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Apni company ke asli numbers yahan daalo
  const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '30+', label: 'Happy Clients' },
    { value: '24/7', label: 'Support' },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-5 md:px-8 overflow-hidden bg-white font-['Manrope',sans-serif]"
    >
      {/* ---------- BACKGROUND ---------- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle,#021b3a30_1.5px,transparent_1.5px)] bg-[size:24px_24px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,#36bff61f_0%,transparent_55%)]" />

        {/* dark split panel (desktop only) */}
        <div
          className="hidden lg:block absolute top-0 right-0 h-full w-[52%] bg-[#021b3a]"
          style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff640_1.5px,transparent_1.5px)] bg-[size:24px_24px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_50%,#36bff62e_0%,transparent_60%)]" />
        </div>

        {/* cyan slanted accent line */}
        <div
          className="hidden lg:block absolute top-0 right-0 h-full w-[52%] bg-[#36bff6]"
          style={{ clipPath: 'polygon(14% 0, 14.4% 0, 0.4% 100%, 0% 100%)' }}
        />
      </div>

      <div className="max-w-7xl w-full pt-36 pb-24 lg:pt-32 z-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">

        {/* ---------- LEFT CONTENT ---------- */}
        <div className="lg:col-span-6 flex flex-col text-center lg:text-left items-center lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#36bff6]/10 border border-[#36bff6]/30"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#36bff6] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#36bff6]" />
            </span>
            <span className="text-xs font-bold text-[#021b3a] tracking-wide">
              Software Solutions Company
            </span>
          </motion.div>

          <div className="py-6 font-['Sora',sans-serif]">
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[42px] sm:text-[58px] md:text-[72px] font-extrabold leading-[1.02] uppercase tracking-tight text-[#021b3a]"
            >
              Elevate <span className="text-[#36bff6]">Your</span>
            </motion.h1>

            <div className="h-[48px] sm:h-[66px] md:h-[82px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordsIndex}
                  initial={{ y: 45, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -45, opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="block text-[30px] sm:text-[46px] md:text-[60px] font-extrabold leading-[1.15] uppercase tracking-tight text-[#021b3a]/90"
                >
                  {words[wordsIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-lg text-[#021b3a]/70 text-base md:text-lg leading-relaxed border-l-4 border-[#36bff6] pl-5 text-left"
          >
            We turn coffee into clean code and visions into{' '}
            <span className="text-[#021b3a] font-bold">powerful digital solutions.</span>{' '}
            Helping startups scale smarter, faster, and better. 🚀
          </motion.p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-9">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="group bg-[#021b3a] text-white px-8 py-4 rounded-full text-sm font-bold tracking-wide flex items-center gap-2 shadow-[0_15px_35px_rgba(2,27,58,0.3)] hover:bg-[#36bff6] hover:text-[#021b3a] transition-colors duration-300"
            >
              Start Project
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>

            <button className="flex items-center gap-2.5 bg-white border-2 border-[#021b3a]/15 text-[#021b3a] px-8 py-4 rounded-full text-sm font-bold tracking-wide hover:border-[#36bff6] hover:text-[#36bff6] transition-all">
              <span className="h-6 w-6 rounded-full bg-[#36bff6] text-white flex items-center justify-center">
                <Play size={10} fill="currentColor" />
              </span>
              Our Work
            </button>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6 md:gap-10 pt-12 w-full max-w-md">
            {stats.map((s) => (
              <div key={s.label} className="text-center lg:text-left">
                <div className="font-['Sora',sans-serif] text-2xl md:text-3xl font-extrabold text-[#021b3a]">{s.value}</div>
                <div className="text-[11px] md:text-xs font-semibold text-[#021b3a]/55 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- RIGHT CONTENT: 3D TECH ECOSYSTEM ANIMATION ---------- */}
        {/* ---------- RIGHT CONTENT: 3D TECH ECOSYSTEM ANIMATION ---------- */}
        <div className="lg:col-span-6 relative">
          {/* mobile par dark background, desktop par seedha blue panel par */}
          <div className="relative rounded-[2.5rem] lg:rounded-none bg-[#021b3a] lg:bg-transparent overflow-hidden lg:overflow-visible px-4 py-8 lg:p-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <TechEcosystem />
            </motion.div>
          </div>
        </div>
        </div>


      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-5 md:bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 z-20">
        <span className="text-[10px] font-bold text-[#021b3a]/50 uppercase tracking-[0.4em]">Scroll</span>
        <motion.div
          animate={{ height: [15, 32, 15] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-0.5 bg-gradient-to-b from-[#36bff6] to-transparent"
        />
      </div>
    </section>
  );
};

export default HeroSection;