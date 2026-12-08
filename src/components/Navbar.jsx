import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Phone, Zap, LayoutGrid, BookOpen, ArrowUpRight, Menu, X } from 'lucide-react';

const Navbar = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', icon: <Home size={17} />, href: '#home' },
    { name: 'Services', icon: <LayoutGrid size={17} />, href: '#services' },
    { name: 'Work', icon: <Zap size={17} />, href: '#work' },
    { name: 'Blog', icon: <BookOpen size={17} />, href: '#blog' },
    { name: 'Contact', icon: <Phone size={17} />, href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      className="fixed top-0 w-full z-[100] px-3 md:px-6 pt-4 md:pt-6 flex flex-col items-center pointer-events-none font-['Manrope',sans-serif]"
    >
      <div
        className={`pointer-events-auto w-full flex items-center justify-between rounded-full
          bg-[#021b3a] border border-[#36bff6]/30 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
          ${scrolled
            ? 'max-w-[1050px] px-4 md:px-6 py-2 shadow-[0_15px_50px_rgba(2,27,58,0.35)]'
            : 'max-w-[1250px] px-5 md:px-8 py-3 md:py-4 shadow-[0_20px_60px_rgba(2,27,58,0.25)]'}
        `}
      >
        {/* LOGO */}
        <a href="#home" className="flex items-center group">
          <div className={`flex items-center justify-center transition-all duration-500 ${scrolled ? 'h-11 w-36 md:h-12 md:w-40' : 'h-12 w-40 md:h-16 md:w-52'}`}>
            <img
              src="/transparentlogo.png"
              alt="Core Stack Logo"
              className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </a>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.name;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`group/link relative flex items-center gap-2 px-5 py-3 rounded-full text-[14px] font-bold tracking-wide transition-colors duration-300
                  ${isActive ? 'text-[#021b3a]' : 'text-white/95 hover:text-white'}`}
              >
                {/* hover pill (sirf inactive links ke liye) */}
                {!isActive && (
                  <span className="absolute inset-0 rounded-full bg-white/0 group-hover/link:bg-white/10 transition-colors duration-300 -z-10" />
                )}
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 bg-[#36bff6] rounded-full -z-10 shadow-[0_0_25px_rgba(54,191,246,0.55)]"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className={isActive ? 'text-[#021b3a]' : 'text-[#36bff6] group-hover/link:scale-110 transition-transform'}>
                  {link.icon}
                </span>
                <span>{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden sm:block">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group relative overflow-hidden px-6 py-3 md:px-7 md:py-3.5 bg-white text-[#021b3a] rounded-full font-extrabold text-[14px] tracking-wide"
            >
              <span className="relative z-10 flex items-center gap-2">
                Hire Us
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-[#36bff6] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.button>
          </a>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden h-11 w-11 flex items-center justify-center rounded-full bg-[#36bff6] text-[#021b3a]"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.97 }}
            className="pointer-events-auto md:hidden w-full max-w-[500px] mt-3 p-3 rounded-3xl bg-[#021b3a] border border-[#36bff6]/30 shadow-[0_20px_60px_rgba(2,27,58,0.4)]"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-5 py-4 rounded-2xl text-[15px] font-bold transition-colors
                    ${isActive ? 'bg-[#36bff6] text-[#021b3a]' : 'text-white/95 hover:bg-white/10'}`}
                >
                  <span className={isActive ? 'text-[#021b3a]' : 'text-[#36bff6]'}>{link.icon}</span>
                  {link.name}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-white text-[#021b3a] text-[15px] font-extrabold"
            >
              Hire Us <ArrowUpRight size={16} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;