import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaPaperPlane,
  FaShieldAlt,
  FaGlobeAmericas,
} from 'react-icons/fa';
import {
  HiOutlineMail,
  HiOutlineSparkles,
  HiArrowRight,
  HiArrowUp,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiCheck,
} from 'react-icons/hi';

/* ------------------------------------------------------------------ */
/*  SETTINGS                                                           */
/* ------------------------------------------------------------------ */
const EMAIL = 'corestack.technologies.pk@gmail.com';
const PHONE_DISPLAY = '+92 321 3735979';
const WA_NUMBER = '923213735979'; // WhatsApp number (country code ke saath, bina + / space / - ke)
const FB_URL = 'https://www.facebook.com/profile.php?id=61584875155164';
const INSTA_URL = 'https://www.instagram.com/corestacktechnologies/';
const WA_URL = `https://wa.me/${WA_NUMBER}`;
const LOCATION = 'Karachi, Pakistan';

const marqueeItems = ['Full Stack', 'Mobile Apps', 'UI / UX', 'Machine Learning', 'Graphic Design', 'Video Editing', 'Meta Ads', 'Social Media', 'Shopify', 'WordPress'];

const footerNav = [
  { l: 'Services', h: '#services' },
  { l: 'Work', h: '#work' },
  { l: 'Journal', h: '#blog' },
  { l: 'Contact', h: '#contact' },
];

const footerServices = ['Full Stack Development', 'Mobile App Development', 'UI/UX Architecture', 'Machine Learning', 'Meta Ads & Marketing', 'Shopify & WordPress'];

/* ------------------------------------------------------------------ */
/*  SHARED PIECES                                                      */
/* ------------------------------------------------------------------ */
const Badge = ({ children, icon }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#36bff6]/10 border border-[#36bff6]/30"
  >
    {icon || <span className="h-2 w-2 rounded-full bg-[#36bff6] animate-pulse" />}
    <span className="text-xs font-bold text-[#021b3a] tracking-wide">{children}</span>
  </motion.div>
);

const Chip = ({ children, className = '', delay = 0, dur = 4, amp = 10 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.6 }}
    whileInView={{ opacity: 1, scale: 1, y: [0, -amp, 0] }}
    viewport={{ once: true }}
    transition={{
      opacity: { duration: 0.5, delay },
      scale: { duration: 0.5, delay },
      y: { duration: dur, delay, repeat: Infinity, ease: 'easeInOut' },
    }}
    className={`absolute z-20 pointer-events-none flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-[#36bff6]/30 text-[11px] font-bold text-white shadow-[0_8px_30px_rgba(0,0,0,0.25)] ${className}`}
  >
    {children}
  </motion.div>
);

const Rings = ({ a = 'w-[88%]', b = 'w-[64%]' }) => (
  <>
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      className={`absolute pointer-events-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${a} aspect-square rounded-full border border-dashed border-[#36bff6]/30`}
    />
    <motion.div
      animate={{ rotate: -360 }}
      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      className={`absolute pointer-events-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${b} aspect-square rounded-full border border-[#36bff6]/20`}
    />
  </>
);

/* inline style gradient (Tailwind dynamic class issue se bachne ke liye) */
const NavyGrid = ({ spot = '75% 50%' }) => (
  <>
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ background: `radial-gradient(ellipse at ${spot}, #0d4078 0%, #021b3a 62%)` }}
    />
    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:24px_24px]" />
    <motion.div
      animate={{ y: ['-15%', '115%'] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
      className="absolute left-0 right-0 h-28 bg-gradient-to-b from-transparent via-[#36bff6]/10 to-transparent pointer-events-none"
    />
  </>
);

/* Tilt: preserve-3d hata diya taake inputs/click sahi kaam karein */
const Tilt = ({ children, className = '', max = 6 }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 16 });
  const sy = useSpring(my, { stiffness: 110, damping: 16 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const rotX = useTransform(sy, [-0.5, 0.5], [max, -max]);
  return (
    <div style={{ perspective: '1200px' }} className={className}>
      <motion.div
        style={{ rotateX: rotX, rotateY: rotY }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onMouseLeave={() => { mx.set(0); my.set(0); }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  FORM FIELD                                                         */
/* ------------------------------------------------------------------ */
const Field = ({ label, children }) => (
  <label className="block group/field">
    <span className="block mb-1.5 ml-1 text-[11px] font-bold tracking-widest uppercase text-white/50 group-focus-within/field:text-[#36bff6] transition-colors">
      {label}
    </span>
    <span className="relative block">
      {children}
      <span className="pointer-events-none absolute left-3 right-3 bottom-0 h-[2px] rounded-full bg-[#36bff6] origin-left scale-x-0 group-focus-within/field:scale-x-100 transition-transform duration-500" />
    </span>
  </label>
);

const inputCls =
  "relative z-10 w-full rounded-2xl bg-white/5 border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:bg-white/10 focus:border-[#36bff6]/60 transition-all font-['Manrope',sans-serif]";

/* ------------------------------------------------------------------ */
/*  SOCIAL CARD                                                        */
/* ------------------------------------------------------------------ */
const SocialCard = ({ href, icon, title, sub, color, bg, hoverBg, idx }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, x: 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.1 + idx * 0.12 }}
    whileHover={{ y: -5 }}
    className="group relative overflow-hidden flex items-center justify-between gap-4 rounded-[1.8rem] bg-white border border-[#021b3a]/10 p-4 md:p-5 shadow-lg hover:shadow-[0_25px_60px_rgba(2,27,58,0.18)] hover:border-[#36bff6]/60 transition-all duration-500"
  >
    <span
      className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
      style={{ background: hoverBg }}
    />
    <div className="relative flex items-center gap-4 min-w-0">
      <span className="relative h-12 w-12 shrink-0 rounded-2xl flex items-center justify-center" style={{ background: bg, color }}>
        <motion.span
          className="absolute inset-0 rounded-2xl"
          style={{ background: color, opacity: 0.25 }}
          animate={{ scale: [1, 1.45], opacity: [0.35, 0] }}
          transition={{ duration: 2.4, delay: idx * 0.5, repeat: Infinity, ease: 'easeOut' }}
        />
        <span className="relative">{icon}</span>
      </span>
      <div className="min-w-0">
        <h4 className="font-['Sora',sans-serif] text-[15px] font-extrabold text-[#021b3a] leading-tight">{title}</h4>
        <p className="text-xs text-[#021b3a]/55 truncate">{sub}</p>
      </div>
    </div>
    <span className="relative h-9 w-9 shrink-0 rounded-full bg-[#021b3a] text-[#36bff6] flex items-center justify-center group-hover:bg-[#36bff6] group-hover:text-[#021b3a] group-hover:-rotate-45 transition-all duration-300">
      <HiArrowRight size={16} />
    </span>
  </motion.a>
);

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */
const Footer = () => {
  const year = new Date().getFullYear();
  const [logoFailed, setLogoFailed] = useState(false);

  const socials = [
    { i: <FaFacebookF size={15} />, h: FB_URL, t: 'Facebook' },
    { i: <FaInstagram size={16} />, h: INSTA_URL, t: 'Instagram' },
    { i: <FaWhatsapp size={17} />, h: WA_URL, t: 'WhatsApp' },
    { i: <HiOutlineMail size={17} />, h: `mailto:${EMAIL}`, t: 'Email' },
  ];

  return (
    <footer className="relative w-full overflow-hidden bg-[#021b3a] font-['Manrope',sans-serif]">
      <NavyGrid spot="50% 0%" />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(54,191,246,0.3)_0%,transparent_65%)] pointer-events-none"
      />

      {/* marquee */}
      <div className="relative border-y border-[#36bff6]/20 bg-white/[0.03] py-4 overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#021b3a] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#021b3a] to-transparent z-10" />
        <div className="flex w-max gap-10 [animation:ctMarquee_32s_linear_infinite]">
          {[...marqueeItems, ...marqueeItems].map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-['Sora',sans-serif] text-sm md:text-base font-bold text-white/70 whitespace-nowrap">
              {t}
              <HiOutlineSparkles size={16} className="text-[#36bff6]" />
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[88rem] mx-auto px-4 md:px-8 pt-16 md:pt-20 pb-8">
        {/* big outline word */}
        <motion.span
          animate={{ x: [0, -40, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-6 left-4 font-['Sora',sans-serif] font-extrabold text-[15vw] leading-none text-transparent [-webkit-text-stroke:1.5px_#36bff61f] whitespace-nowrap pointer-events-none select-none"
        >
          CORE STACK
        </motion.span>

        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* brand */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-block group">
              {!logoFailed ? (
                <motion.img
                  src="/transparentlogo.png"
                  alt="Core Stack Technologies"
                  onError={() => setLogoFailed(true)}
                  draggable={false}
                  whileHover={{ scale: 1.05 }}
                  className="h-14 md:h-16 w-auto max-w-[240px] object-contain drop-shadow-[0_0_25px_rgba(54,191,246,0.35)]"
                />
              ) : (
                <div className="flex items-center gap-3">
                  <span className="relative h-12 w-12 rounded-2xl bg-[#36bff6] text-[#021b3a] flex items-center justify-center font-['Sora',sans-serif] font-extrabold text-lg shadow-[0_0_30px_rgba(54,191,246,0.6)]">
                    <motion.span
                      className="absolute inset-0 rounded-2xl bg-[#36bff6]/50"
                      animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                    />
                    <span className="relative">CS</span>
                  </span>
                  <div>
                    <div className="font-['Sora',sans-serif] text-xl font-extrabold text-white leading-none">Core Stack</div>
                    <div className="text-xs font-semibold text-[#36bff6] mt-1">Technologies</div>
                  </div>
                </div>
              )}
            </a>

            <p className="mt-6 text-white/60 text-[15px] leading-relaxed max-w-sm">
              From idea to launch, we design, build, market and scale digital products that make an impact.
            </p>

            <div className="mt-7 flex gap-3">
              {socials.map((s, i) => (
                <motion.a
                  key={s.t}
                  href={s.h}
                  target={s.h.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.t}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -5, scale: 1.08 }}
                  className="h-11 w-11 rounded-full bg-white/5 border border-white/15 text-white flex items-center justify-center hover:bg-[#36bff6] hover:text-[#021b3a] hover:border-[#36bff6] transition-colors"
                >
                  {s.i}
                </motion.a>
              ))}
            </div>
          </div>

          {/* nav */}
          <div className="md:col-span-2">
            <h5 className="font-['Sora',sans-serif] text-sm font-extrabold text-white mb-5 tracking-wide">Explore</h5>
            <ul className="space-y-3">
              {footerNav.map((n) => (
                <li key={n.l}>
                  <a href={n.h} className="group inline-flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-[#36bff6] transition-colors">
                    <span className="h-px w-0 bg-[#36bff6] group-hover:w-4 transition-all duration-300" />
                    {n.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* services */}
          <div className="md:col-span-3">
            <h5 className="font-['Sora',sans-serif] text-sm font-extrabold text-white mb-5 tracking-wide">What We Do</h5>
            <ul className="space-y-3">
              {footerServices.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm font-semibold text-white/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#36bff6]/70" /> {s}
                </li>
              ))}
            </ul>
          </div>

          {/* reach */}
          <div className="md:col-span-2">
            <h5 className="font-['Sora',sans-serif] text-sm font-extrabold text-white mb-5 tracking-wide">Reach Us</h5>
            <ul className="space-y-3.5 text-sm font-semibold text-white/60">
              <li className="flex items-start gap-2.5"><HiOutlineMail size={16} className="text-[#36bff6] mt-0.5 shrink-0" /> <span className="break-all">{EMAIL}</span></li>
              <li className="flex items-start gap-2.5"><HiOutlinePhone size={16} className="text-[#36bff6] mt-0.5 shrink-0" /> {PHONE_DISPLAY}</li>
              <li className="flex items-start gap-2.5"><HiOutlineLocationMarker size={16} className="text-[#36bff6] mt-0.5 shrink-0" /> {LOCATION}</li>
            </ul>
          </div>
        </div>

        {/* bottom bar: left | CENTER | right */}
        <div className="relative mt-14 pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 items-center gap-5">
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-semibold text-white/50 text-center md:text-left">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            © {year} Core Stack Technologies. All rights reserved.
          </div>

          <div className="flex items-center justify-center gap-2 text-center text-xs md:text-[13px] font-semibold text-white/60">
            <HiOutlineSparkles size={14} className="text-[#36bff6] shrink-0" />
            Designed &amp; Developed by <span className="text-[#36bff6] font-bold"> Core Stack Technologies.</span>
          </div>

          <div className="flex justify-center md:justify-end">
            <motion.a
              href="#top"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.94 }}
              className="group inline-flex items-center gap-2 px-5 h-11 rounded-full bg-white text-[#021b3a] text-sm font-bold relative overflow-hidden"
            >
              <span className="absolute inset-0 bg-[#36bff6] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 flex items-center gap-2">
                Back to Top
                <span className="flex items-center">
                  <HiArrowUp size={16} />
                </span>
              </span>
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* ------------------------------------------------------------------ */
/*  MAIN CONTACT SECTION                                               */
/* ------------------------------------------------------------------ */
const ContactSection = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const change = (k) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [k]: value }));
  };

  const submit = (e) => {
    e.preventDefault();

    const text =
      `*New Enquiry - Core Stack Technologies*\n\n` +
      `*Name:* ${form.name}\n` +
      `*Email:* ${form.email}\n\n` +
      `*Project Details:*\n${form.message}`;

    const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

    // popup block ho to usi tab mein khol do
    const win = window.open(waLink, '_blank');
    if (!win) {
      window.location.href = waLink;
    }

    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 4500);
  };

  return (
    <>
      <section
        id="contact"
        className="relative w-full py-20 md:py-28 px-4 md:px-8 overflow-hidden bg-white font-['Manrope',sans-serif]"
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap');
          @keyframes ctMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        `}</style>

        {/* BACKGROUND */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle,#021b3a22_1.5px,transparent_1.5px)] bg-[size:26px_26px]" />
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#36bff6]/15 blur-[110px]" />
          <div className="absolute top-1/2 -left-40 w-[460px] h-[460px] rounded-full bg-[#2f7bff]/10 blur-[120px]" />
          <div className="absolute -bottom-40 right-1/4 w-[520px] h-[520px] rounded-full bg-[#021b3a]/10 blur-[120px]" />
          <motion.span
            animate={{ x: [0, -60, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-6 right-0 font-['Sora',sans-serif] font-extrabold text-[16vw] leading-none text-transparent [-webkit-text-stroke:1.5px_#021b3a12] whitespace-nowrap"
          >
            CONTACT
          </motion.span>
          {[8, 24, 42, 64, 80, 93].map((l, i) => (
            <motion.span
              key={l}
              className="absolute h-2 w-2 rounded-full bg-[#36bff6]/50"
              style={{ left: `${l}%`, top: `${10 + ((i * 15) % 75)}%` }}
              animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2], scale: [1, 1.6, 1] }}
              transition={{ duration: 5 + i, delay: i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-[88rem] mx-auto">
          {/* HEADER */}
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <Badge>Let’s Work Together</Badge>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-6 font-['Sora',sans-serif] text-5xl md:text-7xl font-extrabold tracking-tight text-[#021b3a] leading-[1.04]"
            >
              Ready to{' '}
              <span className="relative inline-block text-[#36bff6]">
                Connect?
                <motion.svg viewBox="0 0 300 14" className="absolute left-0 -bottom-2 w-full" fill="none">
                  <motion.path
                    d="M3 9 C 60 1, 120 14, 180 6 S 270 4, 297 8"
                    stroke="#021b3a" strokeWidth="3" strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.6 }}
                  />
                </motion.svg>
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-[#021b3a]/60 text-base md:text-lg"
            >
              Tell us about your project. Website, app, branding or marketing, we will get back to you quickly.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* ---------- FORM CARD ---------- */}
            <Tilt className="lg:col-span-7" max={3}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative h-full rounded-[2.5rem] bg-[#021b3a] border border-[#36bff6]/20 overflow-hidden shadow-[0_35px_80px_rgba(2,27,58,0.4)]"
              >
                <NavyGrid spot="75% 20%" />
                <Rings a="w-[85%]" b="w-[58%]" />
                <span className="absolute top-2 right-5 font-['Sora',sans-serif] font-extrabold text-[100px] md:text-[140px] leading-none text-transparent [-webkit-text-stroke:1.5px_#36bff633] pointer-events-none select-none">
                  01
                </span>

                <Chip className="top-5 left-5 hidden sm:flex" delay={0.1}>
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> Available for projects
                </Chip>

                <div className="relative z-20 p-7 md:p-10 pt-20 md:pt-24">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#36bff6]/10 border border-[#36bff6]/30 text-[#36bff6] text-xs font-bold tracking-wide mb-5">
                    <HiOutlineSparkles size={13} /> Send an Enquiry
                  </div>
                  <h3 className="font-['Sora',sans-serif] text-3xl md:text-[40px] font-extrabold leading-[1.1] tracking-tight text-white mb-8">
                    Start your <span className="text-[#36bff6]">project</span> today
                  </h3>

                  <AnimatePresence mode="wait">
                    {sent ? (
                      <motion.div
                        key="done"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="py-14 flex flex-col items-center text-center"
                      >
                        <div className="relative h-20 w-20">
                          <motion.span
                            className="absolute inset-0 rounded-full bg-emerald-400/40"
                            animate={{ scale: [1, 1.7], opacity: [0.6, 0] }}
                            transition={{ duration: 1.6, repeat: Infinity }}
                          />
                          <motion.span
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                            className="relative h-20 w-20 rounded-full bg-emerald-400 text-[#021b3a] flex items-center justify-center shadow-[0_0_40px_rgba(52,211,153,0.6)]"
                          >
                            <HiCheck size={38} />
                          </motion.span>
                        </div>
                        <h4 className="mt-6 font-['Sora',sans-serif] text-2xl font-extrabold text-white">Almost there!</h4>
                        <p className="mt-2 text-white/60 text-sm max-w-xs">
                          WhatsApp has opened with your message ready. Just press send and we will reply soon.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        onSubmit={submit}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-4"
                      >
                        <div className="grid md:grid-cols-2 gap-4">
                          <Field label="Full Name">
                            <input required type="text" name="name" autoComplete="name" value={form.name} onChange={change('name')} placeholder="Your name" className={inputCls} />
                          </Field>
                          <Field label="Email">
                            <input required type="email" name="email" autoComplete="email" value={form.email} onChange={change('email')} placeholder="email@example.com" className={inputCls} />
                          </Field>
                        </div>
                        <Field label="Project Details">
                          <textarea required rows="4" name="message" value={form.message} onChange={change('message')} placeholder="Tell us what you want to build..." className={`${inputCls} resize-none`} />
                        </Field>

                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          className="group relative overflow-hidden mt-2 inline-flex items-center justify-center gap-3 w-full md:w-auto px-8 py-4 rounded-full bg-white text-[#021b3a] text-sm font-bold"
                        >
                          <span className="absolute inset-0 bg-[#36bff6] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                          <span className="relative z-10 flex items-center gap-3">
                            Send Enquiry
                            <motion.span
                              animate={{ x: [0, 4, 0], y: [0, -3, 0] }}
                              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                            >
                              <FaPaperPlane size={14} />
                            </motion.span>
                          </span>
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </Tilt>

            {/* ---------- RIGHT SIDE ---------- */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <SocialCard
                idx={0}
                href={FB_URL}
                icon={<FaFacebookF size={18} />}
                title="Facebook"
                sub="CoreStack Profile"
                color="#2563eb"
                bg="#dbeafe"
                hoverBg="rgba(54,191,246,0.08)"
              />
              <SocialCard
                idx={1}
                href={INSTA_URL}
                icon={<FaInstagram size={19} />}
                title="Instagram"
                sub="@corestacktechnologies"
                color="#e11d48"
                bg="#ffe4e6"
                hoverBg="rgba(236,72,153,0.08)"
              />
              <SocialCard
                idx={2}
                href={WA_URL}
                icon={<FaWhatsapp size={20} />}
                title="WhatsApp"
                sub={PHONE_DISPLAY}
                color="#059669"
                bg="#d1fae5"
                hoverBg="rgba(52,211,153,0.1)"
              />

              {/* EMAIL CARD */}
              <motion.a
                href={`mailto:${EMAIL}`}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                whileHover={{ y: -5 }}
                className="group relative flex-1 min-h-[190px] overflow-hidden rounded-[2rem] bg-[#021b3a] border border-[#36bff6]/20 p-6 md:p-7 flex flex-col justify-between shadow-[0_25px_60px_rgba(2,27,58,0.35)]"
              >
                <NavyGrid spot="80% 20%" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute -right-10 -top-10 text-[#36bff6]/25 pointer-events-none"
                >
                  <FaGlobeAmericas size={150} />
                </motion.div>
                <motion.span
                  className="absolute -right-6 -top-6 h-44 w-44 rounded-full border border-dashed border-[#36bff6]/30 pointer-events-none"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0.2, 0.6] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <span className="relative h-12 w-12 rounded-2xl bg-[#36bff6] text-[#021b3a] flex items-center justify-center shadow-[0_0_25px_rgba(54,191,246,0.6)]">
                  <HiOutlineMail size={22} />
                </span>
                <div className="relative">
                  <p className="text-[11px] font-bold tracking-widest uppercase text-[#36bff6] mb-1">Direct Email</p>
                  <h4 className="font-['Sora',sans-serif] text-lg md:text-xl font-extrabold text-white break-all flex items-center gap-2">
                    {EMAIL}
                    <HiArrowRight size={18} className="text-[#36bff6] group-hover:translate-x-1.5 transition-transform" />
                  </h4>
                </div>
              </motion.a>

              {/* SECURITY NOTE */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.65 }}
                className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-white border border-[#021b3a]/10 shadow-md"
              >
                <span className="relative h-9 w-9 rounded-xl bg-[#36bff6]/15 text-[#36bff6] flex items-center justify-center">
                  <motion.span
                    className="absolute inset-0 rounded-xl bg-[#36bff6]/30"
                    animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <FaShieldAlt size={14} className="relative" />
                </span>
                <span className="text-xs font-bold tracking-wide text-[#021b3a]/60">Your details stay private and secure</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ContactSection;