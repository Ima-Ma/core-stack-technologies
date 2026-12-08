import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  animate,
  useInView,
} from 'framer-motion';
import {
  ChevronLeft, ChevronRight, Terminal, Cpu, Activity, Maximize2, X,
  ShieldCheck, Zap, ArrowUpRight, Layers, Smartphone, Globe, Radio, Sparkles,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  SETTINGS + DATA (preserved)                                        */
/* ------------------------------------------------------------------ */
const WEB_DURATION = 5000;
const DASH_DURATION = 7000;
const MOB_DURATION = 5000;

const dashboards = [
  { id: 1, img: '/dashboard/1.jpeg', title: 'Fuel Management', metrics: '1.2M Hits', desc: 'Real-time telemetry for petroleum logistics and consumption tracking.', tech: ['IOT', 'Next.js', 'Redis'], status: 'Core_Module' },
  { id: 2, img: '/dashboard/2.jpeg', title: 'Flood Control', metrics: 'Active', desc: 'Predictive hydrosensor analysis and emergency alert dispatching.', tech: ['Python', 'AWS', 'TensorFlow'], status: 'Environmental' },
  { id: 3, img: '/dashboard/3.jpeg', title: 'People Counter', metrics: '99.9% Acc.', desc: 'Computer vision based occupancy monitoring and flow optimization.', tech: ['OpenCV', 'C++', 'MQTT'], status: 'Visual_AI' },
  { id: 4, img: '/dashboard/4.jpeg', title: 'Energy Grid', metrics: '84% Eff.', desc: 'Granular power grid diagnostics and load-balancing automation.', tech: ['Rust', 'GraphQL', 'Timescale'], status: 'Utility_Layer' },
  { id: 5, img: '/dashboard/5.jpeg', title: 'Water Quality', metrics: '40ms', desc: 'Ph levels and pressure distribution across municipal nodes.', tech: ['Node.js', 'InfluxDB', 'D3.js'], status: 'Fluid_Dynamics' },
];

const mobileProjects = [
  { id: 1, img: '/portfolio/mob1.png', title: 'Aromist', tech: 'Flutter', desc: 'Premium fragrance discovery and e-commerce experience.' },
  { id: 2, img: '/portfolio/mob2.png', title: 'Aspire Edge', tech: 'Flutter', desc: 'Performance tracking for elite athletes and gym enthusiasts.' },
  { id: 3, img: '/portfolio/mob3.png', title: 'ECO Cycle', tech: 'Flutter', desc: 'Smart waste management and sustainable living reward system.' },
  { id: 4, img: '/portfolio/mob4.png', title: 'Laptop Harbor', tech: 'Flutter', desc: 'Direct marketplace for high-end computing hardware.' },
  { id: 5, img: '/portfolio/mob5.png', title: 'Trip Budgeter', tech: 'Flutter', desc: 'Real-time expense tracking for global digital nomads.' },
];

const projects = [
  { id: 1, img: '/portfolio/1.PNG', title: 'Carspot', cat: 'Enterprise', tech: 'React • .NET' },
  { id: 2, img: '/portfolio/2.PNG', title: 'Covid Guard', cat: 'Realtime', tech: 'Socket.io • Node' },
  { id: 3, img: '/portfolio/3.PNG', title: 'ECO Cycle', cat: 'E-Commerce', tech: 'Next.js • Tailwind' },
  { id: 4, img: '/portfolio/4.PNG', title: 'Field Fusion', cat: 'Fintech', tech: 'Laravel • MySQL' },
  { id: 5, img: '/portfolio/5.PNG', title: 'Glamour', cat: 'Social', tech: 'MERN Stack' },
  { id: 6, img: '/portfolio/6.PNG', title: 'Kaam Ka Karavan', cat: 'Social', tech: 'MERN Stack' },
  { id: 7, img: '/portfolio/7.PNG', title: 'Marina Fleet', cat: 'Social', tech: 'MERN Stack' },
];

const skills = [
  { name: 'React / Next.js', level: 95, color: '#36bff6' },
  { name: 'Node / Express', level: 88, color: '#2f7bff' },
  { name: 'Laravel / PHP', level: 82, color: '#7ddcff' },
  { name: 'Python / AI', level: 75, color: '#36bff6' },
  { name: 'UI/UX Design', level: 90, color: '#34d399' },
];

const envTech = ['Docker', 'Redis', 'AWS', 'Nginx', 'Git', 'TRPC'];
const marqueeTech = ['React', 'Next.js', 'Node.js', '.NET', 'Laravel', 'Flutter', 'Python', 'TensorFlow', 'Docker', 'Redis', 'AWS', 'GraphQL', 'MongoDB', 'Tailwind'];

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */
const circ = (i, a, n) => {
  const h = Math.floor(n / 2);
  return ((((i - a) + h) % n) + n) % n - h;
};

const useIsSmall = () => {
  const [s, setS] = useState(false);
  useEffect(() => {
    const f = () => setS(window.innerWidth < 640);
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return s;
};

const Counter = ({ to, suffix = '', decimals = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: 'easeOut', onUpdate: (v) => setVal(v) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>;
};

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

const BlockTitle = ({ badge, title, accent, sub, icon }) => (
  <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
    <Badge icon={icon}>{badge}</Badge>
    <motion.h3
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="mt-5 font-['Sora',sans-serif] text-3xl md:text-5xl font-extrabold tracking-tight text-[#021b3a] leading-[1.08]"
    >
      {title} <span className="text-[#36bff6]">{accent}</span>
    </motion.h3>
    {sub && (
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25 }}
        className="mt-4 text-[#021b3a]/60 text-base md:text-lg"
      >
        {sub}
      </motion.p>
    )}
  </div>
);

const NavBtn = ({ onClick, children }) => (
  <motion.button
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.92 }}
    onClick={onClick}
    className="h-12 w-12 rounded-full bg-white border border-[#021b3a]/10 text-[#021b3a] flex items-center justify-center shadow-md hover:bg-[#021b3a] hover:text-[#36bff6] hover:border-[#36bff6]/50 transition-colors"
  >
    {children}
  </motion.button>
);

/* ------------------------------------------------------------------ */
/*  MAIN SECTION                                                       */
/* ------------------------------------------------------------------ */
const WorkSection = () => {
  const isSmall = useIsSmall();
  const [selectedImage, setSelectedImage] = useState(null);

  // web
  const [webIdx, setWebIdx] = useState(0);
  const [webTick, setWebTick] = useState(0);
  const [webHover, setWebHover] = useState(false);
  const webGo = (i) => { setWebIdx(i); setWebTick((t) => t + 1); };
  const webNext = () => webGo((webIdx + 1) % projects.length);
  const webPrev = () => webGo((webIdx - 1 + projects.length) % projects.length);

  // dashboards
  const [dashIdx, setDashIdx] = useState(0);
  const [dashTick, setDashTick] = useState(0);
  const [dashHover, setDashHover] = useState(false);
  const dashGo = (i) => { setDashIdx(i); setDashTick((t) => t + 1); };
  const dashNext = () => dashGo((dashIdx + 1) % dashboards.length);

  // mobile
  const [mobIdx, setMobIdx] = useState(0);
  const [mobTick, setMobTick] = useState(0);
  const [mobHover, setMobHover] = useState(false);
  const mobGo = (i) => { setMobIdx(i); setMobTick((t) => t + 1); };
  const mobNext = () => mobGo((mobIdx + 1) % mobileProjects.length);
  const mobPrev = () => mobGo((mobIdx - 1 + mobileProjects.length) % mobileProjects.length);

  const activeWeb = projects[webIdx];
  const activeDash = dashboards[dashIdx];
  const activeMob = mobileProjects[mobIdx];

  const stats = [
    { v: 42, s: '+', l: 'Projects Delivered', d: 0 },
    { v: 99.98, s: '%', l: 'System Stability', d: 2 },
    { v: mobileProjects.length, s: '', l: 'Flutter Apps', d: 0 },
    { v: dashboards.length, s: '', l: 'Live Dashboards', d: 0 },
  ];

  return (
    <section
      id="work"
      className="relative w-full py-20 md:py-28 px-4 md:px-8 overflow-hidden bg-white font-['Manrope',sans-serif]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap');
        @keyframes wkProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes wkMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>

      {/* ---------------- BACKGROUND ---------------- */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle,#021b3a22_1.5px,transparent_1.5px)] bg-[size:26px_26px]" />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#36bff6]/15 blur-[110px]" />
        <div className="absolute top-1/3 -left-40 w-[460px] h-[460px] rounded-full bg-[#2f7bff]/10 blur-[120px]" />
        <div className="absolute -bottom-40 right-1/4 w-[520px] h-[520px] rounded-full bg-[#021b3a]/10 blur-[120px]" />
        <motion.span
          animate={{ x: [0, -60, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-6 right-0 font-['Sora',sans-serif] font-extrabold text-[16vw] leading-none text-transparent [-webkit-text-stroke:1.5px_#021b3a12] whitespace-nowrap"
        >
          PORTFOLIO
        </motion.span>
        {[8, 22, 40, 62, 78, 92].map((l, i) => (
          <motion.span
            key={l}
            className="absolute h-2 w-2 rounded-full bg-[#36bff6]/50"
            style={{ left: `${l}%`, top: `${12 + (i * 13) % 70}%` }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2], scale: [1, 1.6, 1] }}
            transition={{ duration: 5 + i, delay: i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[88rem] mx-auto space-y-24 md:space-y-32">

        {/* ================= HERO ================= */}
        <div className="text-center max-w-3xl mx-auto">
          <Badge>System Registry v3.0</Badge>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-['Sora',sans-serif] text-5xl md:text-7xl font-extrabold tracking-tight text-[#021b3a] leading-[1.04]"
          >
            Digital <span className="relative inline-block text-[#36bff6]">
              Manifesto
              <motion.svg
                viewBox="0 0 300 14" className="absolute left-0 -bottom-2 w-full" fill="none"
              >
                <motion.path
                  d="M3 9 C 60 1, 120 14, 180 6 S 270 4, 297 8" stroke="#021b3a" strokeWidth="3" strokeLinecap="round"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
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
            Web platforms, live dashboards and mobile apps. Every build engineered, animated and shipped with obsession.
          </motion.p>
        </div>

        {/* ================= STATS ================= */}
        <div className="-mt-12 md:-mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="relative overflow-hidden rounded-3xl bg-[#021b3a] border border-[#36bff6]/20 p-6 shadow-[0_20px_50px_rgba(2,27,58,0.25)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:20px_20px]" />
              <motion.div
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 4, delay: i * 0.6, repeat: Infinity, ease: 'linear' }}
                className="absolute top-0 bottom-0 w-16 bg-gradient-to-r from-transparent via-[#36bff6]/15 to-transparent skew-x-12"
              />
              <div className="relative font-['Sora',sans-serif] text-3xl md:text-4xl font-extrabold text-[#36bff6]">
                <Counter to={s.v} suffix={s.s} decimals={s.d} />
              </div>
              <div className="relative mt-1 text-xs font-semibold text-white/55">{s.l}</div>
            </motion.div>
          ))}
        </div>

        {/* ================= SKILLS + ENV ================= */}
        <div>
          <BlockTitle badge="Stack Audit" icon={<Terminal size={14} className="text-[#36bff6]" />} title="Tools I" accent="Master" sub="Proficiency across the stack that powers every project." />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 relative rounded-[2rem] bg-[#021b3a] border border-[#36bff6]/20 overflow-hidden p-7 md:p-10 shadow-[0_35px_80px_rgba(2,27,58,0.35)]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,#0d4078_0%,#021b3a_62%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:24px_24px]" />
              <div className="relative grid grid-cols-2 md:grid-cols-5 gap-6">
                {skills.map((sk, i) => {
                  const R = 42;
                  return (
                    <motion.div
                      key={sk.name}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.12 }}
                      className="flex flex-col items-center text-center"
                    >
                      <div className="relative h-28 w-28">
                        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                          <circle cx="50" cy="50" r={R} fill="none" stroke="#ffffff14" strokeWidth="6" />
                          <motion.circle
                            cx="50" cy="50" r={R} fill="none" stroke={sk.color} strokeWidth="6" strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: sk.level / 100 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.6, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
                            style={{ filter: `drop-shadow(0 0 6px ${sk.color})` }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center font-['Sora',sans-serif] text-xl font-extrabold text-white">
                          <Counter to={sk.level} suffix="%" />
                        </div>
                        <motion.span
                          className="absolute inset-0 rounded-full border border-[#36bff6]/30"
                          animate={{ scale: [1, 1.18], opacity: [0.6, 0] }}
                          transition={{ duration: 2.6, delay: i * 0.4, repeat: Infinity, ease: 'easeOut' }}
                        />
                      </div>
                      <div className="mt-3 text-[12px] font-bold text-white/80 leading-tight">{sk.name}</div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-5">
              <motion.div
                whileHover={{ y: -4 }}
                className="relative overflow-hidden rounded-[2rem] bg-white border border-[#021b3a]/10 p-6 shadow-lg"
              >
                <div className="relative h-12 w-12 mb-4">
                  <motion.span
                    className="absolute inset-0 rounded-2xl bg-[#36bff6]/30"
                    animate={{ scale: [1, 1.5], opacity: [0.7, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="relative h-12 w-12 rounded-2xl bg-[#36bff6] text-[#021b3a] flex items-center justify-center shadow-[0_0_25px_rgba(54,191,246,0.6)]">
                    <ShieldCheck size={22} />
                  </span>
                </div>
                <h4 className="font-['Sora',sans-serif] text-lg font-extrabold text-[#021b3a] mb-1">Integrity Protocol</h4>
                <p className="text-sm text-[#021b3a]/60 leading-relaxed">End-to-end encrypted architecture with automated failover clusters.</p>
              </motion.div>

              <div className="rounded-[2rem] bg-white border border-[#021b3a]/10 p-6 shadow-lg flex-1">
                <div className="flex items-center gap-2 text-[#021b3a] mb-5">
                  <Cpu size={16} className="text-[#36bff6]" />
                  <span className="text-xs font-bold tracking-widest uppercase">Environment</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {envTech.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 }}
                      whileHover={{ y: -3 }}
                      className="py-2.5 text-center rounded-xl text-xs font-bold bg-[#021b3a]/5 text-[#021b3a]/70 border border-transparent hover:bg-[#021b3a] hover:text-[#36bff6] hover:border-[#36bff6]/40 transition-colors cursor-default"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* MARQUEE */}
          <div className="mt-8 relative overflow-hidden rounded-full border border-[#021b3a]/10 bg-white/70 backdrop-blur py-3">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
            <div className="flex w-max gap-10 [animation:wkMarquee_30s_linear_infinite]">
              {[...marqueeTech, ...marqueeTech].map((t, i) => (
                <span key={i} className="flex items-center gap-10 font-['Sora',sans-serif] text-sm font-bold text-[#021b3a]/70 whitespace-nowrap">
                  {t}
                  <Sparkles size={14} className="text-[#36bff6]" />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ================= WEB PROJECTS (3D COVERFLOW) ================= */}
        <div onMouseEnter={() => setWebHover(true)} onMouseLeave={() => setWebHover(false)}>
          <BlockTitle badge="Digital Labs" icon={<Globe size={14} className="text-[#36bff6]" />} title="Web Platforms" accent="We Built" sub="Click the centre card to view the full screenshot." />

          <div className="relative rounded-[2.5rem] bg-[#021b3a] border border-[#36bff6]/20 overflow-hidden shadow-[0_35px_80px_rgba(2,27,58,0.4)] pt-10 pb-8 px-4">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#0d4078_0%,#021b3a_65%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:24px_24px]" />
            <motion.div
              animate={{ y: ['-15%', '115%'] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
              className="absolute left-0 right-0 h-28 bg-gradient-to-b from-transparent via-[#36bff6]/8 to-transparent pointer-events-none"
            />
            <AnimatePresence mode="wait">
              <motion.span
                key={webIdx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="absolute top-2 left-6 font-['Sora',sans-serif] font-extrabold text-[100px] md:text-[150px] leading-none text-transparent [-webkit-text-stroke:1.5px_#36bff633] pointer-events-none select-none"
              >
                {String(webIdx + 1).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>

            {/* floating chips */}
         {/* floating chips */}
{[
  { t: 'Live', c: 'top-6 right-6 md:right-12', d: 0 },
  { t: 'Responsive', c: 'top-[38%] left-4 md:left-12', d: 0.6 },
  { t: 'Production', c: 'top-[55%] right-4 md:right-12', d: 1.1 },
].map((c) => (
              <motion.div
                key={c.t}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, delay: c.d, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute z-20 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-[#36bff6]/30 text-[11px] font-bold text-white ${c.c}`}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> {c.t}
              </motion.div>
            ))}

            {/* coverflow */}
            <div
              className="relative z-10 h-[230px] sm:h-[330px] md:h-[380px] flex items-center justify-center"
              style={{ perspective: '1400px' }}
            >
              {projects.map((p, i) => {
                const diff = circ(i, webIdx, projects.length);
                if (Math.abs(diff) > 2) return null;
                const on = diff === 0;
                return (
                  <motion.div
                    key={p.id}
                    onClick={() => (on ? setSelectedImage(p.img) : webGo(i))}
                    initial={false}
                    animate={{
                      x: diff * (isSmall ? 110 : 270),
                      scale: on ? 1 : 0.8 - Math.abs(diff) * 0.06,
                      rotateY: diff * -28,
                      opacity: Math.abs(diff) > 1 ? 0.25 : on ? 1 : 0.55,
                      zIndex: 10 - Math.abs(diff),
                      filter: on ? 'blur(0px)' : 'blur(2px)',
                    }}
                    transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                    className={`absolute w-[250px] sm:w-[400px] md:w-[500px] cursor-pointer rounded-2xl overflow-hidden bg-[#06284f] border ${on ? 'border-[#36bff6]/60 shadow-[0_0_50px_rgba(54,191,246,0.35)]' : 'border-white/10'}`}
                  >
                    <div className="flex items-center gap-1.5 px-3 py-2 bg-[#0b2f5c] border-b border-white/10">
                      <span className="h-2 w-2 rounded-full bg-red-400" />
                      <span className="h-2 w-2 rounded-full bg-amber-300" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span className="ml-2 flex-1 truncate rounded-md bg-white/10 px-2 py-0.5 text-[9px] font-semibold text-white/50">
                        {p.title.toLowerCase().replace(/\s/g, '')}.com
                      </span>
                    </div>
                    <div className="relative aspect-video overflow-hidden group">
                      <img src={p.img} alt={p.title} draggable={false} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      {on && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#021b3a]/50 opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#021b3a] text-xs font-bold">
                            <Maximize2 size={14} /> Preview
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* info + controls */}
            <div className="relative z-10 mt-4 flex flex-col md:flex-row items-center justify-between gap-6 px-2 md:px-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={webIdx}
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 25 }}
                  transition={{ duration: 0.45 }}
                  className="text-center md:text-left"
                >
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#36bff6]/10 border border-[#36bff6]/30 text-[#36bff6] text-xs font-bold mb-3">
                    <Zap size={12} fill="currentColor" /> {activeWeb.cat}
                  </div>
                  <h4 className="font-['Sora',sans-serif] text-3xl md:text-4xl font-extrabold text-white leading-tight">{activeWeb.title}</h4>
                  <p className="mt-1 text-sm font-semibold text-white/50">{activeWeb.tech}</p>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-3">
                <NavBtn onClick={webPrev}><ChevronLeft size={20} /></NavBtn>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedImage(activeWeb.img)}
                  className="group relative overflow-hidden inline-flex items-center gap-2 px-6 h-12 rounded-full bg-white text-[#021b3a] text-sm font-bold"
                >
                  <span className="absolute inset-0 bg-[#36bff6] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <span className="relative z-10 flex items-center gap-2">
                    View Project <ArrowUpRight size={16} />
                  </span>
                </motion.button>
                <NavBtn onClick={webNext}><ChevronRight size={20} /></NavBtn>
              </div>
            </div>

            {/* segmented progress */}
            <div className="relative z-10 mt-8 flex gap-2 px-2 md:px-8">
              {projects.map((p, i) => (
                <button key={p.id} onClick={() => webGo(i)} className="relative h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                  {i < webIdx && <span className="absolute inset-0 bg-[#36bff6]/60" />}
                  {i === webIdx && (
                    <span
                      key={`${webIdx}-${webTick}`}
                      className="block h-full bg-[#36bff6] origin-left"
                      style={{
                        animation: `wkProgress ${WEB_DURATION}ms linear forwards`,
                        animationPlayState: webHover ? 'paused' : 'running',
                      }}
                      onAnimationEnd={webNext}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ================= DASHBOARDS ================= */}
        <div onMouseEnter={() => setDashHover(true)} onMouseLeave={() => setDashHover(false)}>
          <BlockTitle badge="Control Center" icon={<Radio size={14} className="text-[#36bff6]" />} title="Data" accent="Surveillance" sub="Operational metrics and node monitoring in real time." />

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-5">
            {/* PREVIEW */}
            <div className="relative rounded-[2rem] bg-[#021b3a] border border-[#36bff6]/20 overflow-hidden shadow-[0_35px_80px_rgba(2,27,58,0.4)] min-h-[360px] md:min-h-[520px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDash.id}
                  initial={{ opacity: 0, scale: 1.12 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute inset-0"
                >
                  <img src={activeDash.img} alt={activeDash.title} draggable={false} className="h-full w-full object-cover opacity-60" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#021b3a] via-[#021b3a]/40 to-[#021b3a]/20" />
              <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:24px_24px]" />
              <motion.div
                animate={{ y: ['-10%', '110%'] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-24 bg-gradient-to-b from-transparent via-[#36bff6]/20 to-transparent pointer-events-none"
              />

              {/* corner brackets */}
              {['top-4 left-4 border-t-2 border-l-2', 'top-4 right-4 border-t-2 border-r-2', 'bottom-4 left-4 border-b-2 border-l-2', 'bottom-4 right-4 border-b-2 border-r-2'].map((c) => (
                <motion.span
                  key={c}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                  className={`absolute h-7 w-7 border-[#36bff6] ${c}`}
                />
              ))}

              {/* HUD top */}
              <div className="absolute top-8 left-8 right-8 flex items-start justify-between gap-4 z-10">
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#36bff6]/30 text-[11px] font-bold text-white">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> Uplink Active
                </div>
                <div className="flex items-end gap-[3px] h-6">
                  {[0, 1, 2, 3, 4, 5].map((b) => (
                    <motion.span
                      key={b}
                      className="w-[3px] h-full rounded-full bg-[#36bff6] origin-bottom"
                      animate={{ scaleY: [0.2, 1, 0.3, 0.8, 0.2] }}
                      transition={{ duration: 1.6, delay: b * 0.15, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedImage(activeDash.img)}
                className="absolute z-20 top-8 right-8 mt-10 h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#36bff6] hover:text-[#021b3a] transition-colors"
              >
                <Maximize2 size={16} />
              </button>

              {/* bottom info */}
              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10 z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDash.id}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full bg-[#36bff6]/10 border border-[#36bff6]/40 text-[#36bff6] text-[11px] font-bold">{activeDash.status}</span>
                      <span className="flex items-center gap-1.5 text-white/70 text-xs font-bold">
                        <Activity size={13} className="text-[#36bff6]" /> {activeDash.metrics}
                      </span>
                    </div>
                    <h4 className="font-['Sora',sans-serif] text-3xl md:text-5xl font-extrabold text-white leading-[1.05] mb-3">{activeDash.title}</h4>
                    <p className="text-white/65 text-sm md:text-[15px] leading-relaxed max-w-md border-l-4 border-[#36bff6] pl-4 mb-5">{activeDash.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {activeDash.tech.map((t, i) => (
                        <motion.span
                          key={t}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15 + i * 0.08 }}
                          className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-white hover:bg-[#36bff6] hover:text-[#021b3a] transition-colors cursor-default"
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* TABS */}
            <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {dashboards.map((d, i) => {
                const on = dashIdx === i;
                return (
                  <button
                    key={d.id}
                    onClick={() => dashGo(i)}
                    className={`relative overflow-hidden shrink-0 min-w-[220px] lg:min-w-0 lg:flex-1 flex items-center gap-3.5 px-4 py-3 rounded-2xl text-left transition-all duration-500 border
                      ${on
                        ? 'bg-[#021b3a] border-[#36bff6]/40 shadow-[0_15px_35px_rgba(2,27,58,0.3)] lg:-translate-x-1.5'
                        : 'bg-white border-[#021b3a]/10 hover:border-[#36bff6]/60 hover:shadow-md'}`}
                  >
                    <span className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center font-['Sora',sans-serif] text-sm font-extrabold transition-all duration-500
                      ${on ? 'bg-[#36bff6] text-[#021b3a] shadow-[0_0_20px_rgba(54,191,246,0.6)]' : 'bg-[#021b3a]/5 text-[#021b3a]/60'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex flex-col min-w-0 flex-1">
                      <span className={`font-['Sora',sans-serif] text-[14px] font-bold leading-tight truncate ${on ? 'text-white' : 'text-[#021b3a]'}`}>{d.title}</span>
                      <span className={`text-[10px] font-bold tracking-wider ${on ? 'text-[#36bff6]' : 'text-[#021b3a]/40'}`}>{d.status}</span>
                    </span>
                    {on && <Activity size={14} className="text-[#36bff6] animate-pulse" />}
                    {on && (
                      <span className="absolute left-0 right-0 bottom-0 h-[3px] bg-white/10">
                        <span
                          key={`${dashIdx}-${dashTick}`}
                          className="block h-full bg-[#36bff6] origin-left"
                          style={{
                            animation: `wkProgress ${DASH_DURATION}ms linear forwards`,
                            animationPlayState: dashHover ? 'paused' : 'running',
                          }}
                          onAnimationEnd={dashNext}
                        />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= MOBILE ================= */}
        <div onMouseEnter={() => setMobHover(true)} onMouseLeave={() => setMobHover(false)}>
          <div className="relative rounded-[2.5rem] bg-[#021b3a] border border-[#36bff6]/20 overflow-hidden shadow-[0_35px_80px_rgba(2,27,58,0.4)]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,#0d4078_0%,#021b3a_62%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:24px_24px]" />
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute right-[8%] top-1/2 -translate-y-1/2 w-[420px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(54,191,246,0.4)_0%,transparent_65%)]"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
              className="absolute right-[4%] top-1/2 -translate-y-1/2 w-[520px] aspect-square rounded-full border border-dashed border-[#36bff6]/25 hidden md:block"
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center p-8 md:p-14">
              {/* TEXT */}
              <div className="order-2 md:order-1">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#36bff6]/10 border border-[#36bff6]/30 text-[#36bff6] text-xs font-bold tracking-wide mb-6">
                  <Smartphone size={13} /> Pocket Interface
                </div>
                <h3 className="font-['Sora',sans-serif] text-6xl md:text-7xl font-extrabold leading-[0.95] tracking-tight text-white">
                  Liquid<br /><span className="text-[#36bff6]">UX</span>
                </h3>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={mobIdx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.45 }}
                    className="mt-7"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <h4 className="font-['Sora',sans-serif] text-2xl font-extrabold text-white">{activeMob.title}</h4>
                      <span className="px-3 py-1 rounded-full bg-[#36bff6] text-[#021b3a] text-[11px] font-extrabold">{activeMob.tech}</span>
                    </div>
                    <p className="text-white/65 text-[15px] leading-relaxed max-w-sm border-l-4 border-[#36bff6] pl-4">{activeMob.desc}</p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center gap-5">
                  <NavBtn onClick={mobPrev}><ChevronLeft size={20} /></NavBtn>
                  <div className="flex gap-2.5">
                    {mobileProjects.map((m, i) => (
                      <button key={m.id} onClick={() => mobGo(i)} className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-500 ${mobIdx === i ? 'w-14 bg-white/15' : 'w-2.5 bg-white/20'}`}>
                        {mobIdx === i && (
                          <span
                            key={`${mobIdx}-${mobTick}`}
                            className="block h-full bg-[#36bff6] origin-left"
                            style={{
                              animation: `wkProgress ${MOB_DURATION}ms linear forwards`,
                              animationPlayState: mobHover ? 'paused' : 'running',
                            }}
                            onAnimationEnd={mobNext}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                  <NavBtn onClick={mobNext}><ChevronRight size={20} /></NavBtn>
                </div>
              </div>

              {/* PHONES */}
              <div className="order-1 md:order-2 relative h-[440px] md:h-[500px] flex items-center justify-center" style={{ perspective: '1200px' }}>
                {mobileProjects.map((m, i) => {
                  const diff = circ(i, mobIdx, mobileProjects.length);
                  const on = diff === 0;
                  return (
                    <motion.div
                      key={m.id}
                      onClick={() => (on ? setSelectedImage(m.img) : mobGo(i))}
                      initial={false}
                      animate={{
                        x: diff * (isSmall ? 85 : 130),
                        scale: 1 - Math.abs(diff) * 0.16,
                        rotate: diff * 9,
                        rotateY: diff * -18,
                        opacity: Math.abs(diff) > 1 ? 0.3 : on ? 1 : 0.6,
                        zIndex: 10 - Math.abs(diff),
                        filter: on ? 'blur(0px)' : 'blur(1.5px)',
                      }}
                      transition={{ type: 'spring', stiffness: 130, damping: 18 }}
                      className={`absolute w-[190px] h-[390px] cursor-pointer rounded-[2.4rem] border-[6px] bg-black overflow-hidden ${on ? 'border-[#0b2f5c] shadow-[0_0_60px_rgba(54,191,246,0.45)]' : 'border-[#0b2f5c]/70'}`}
                    >
                      <span className="absolute top-2 left-1/2 -translate-x-1/2 h-4 w-16 rounded-full bg-black z-20" />
                      <motion.div
                        animate={on ? { y: [0, -8, 0] } : { y: 0 }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="h-full w-full"
                      >
                        <img src={m.img} alt={m.title} draggable={false} className="h-full w-full object-cover" />
                      </motion.div>
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none" />
                    </motion.div>
                  );
                })}

                {[
                  { t: 'Flutter', c: 'top-[6%] left-0', d: 0 },
                  { t: 'iOS + Android', c: 'bottom-[8%] right-0', d: 0.8 },
                ].map((c) => (
                  <motion.div
                    key={c.t}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4.5, delay: c.d, repeat: Infinity, ease: 'easeInOut' }}
                    className={`absolute z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-[#36bff6]/30 text-[11px] font-bold text-white ${c.c}`}
                  >
                    <Layers size={12} className="text-[#36bff6]" /> {c.t}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= LIGHTBOX ================= */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#021b3a]/95 backdrop-blur-2xl flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:24px_24px]" />
            <motion.img
              initial={{ scale: 0.88, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 160, damping: 20 }}
              src={selectedImage}
              alt="preview"
              className="relative max-w-full max-h-[85vh] rounded-2xl border border-[#36bff6]/40 shadow-[0_0_100px_rgba(54,191,246,0.25)] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <motion.button
              whileHover={{ rotate: 90, scale: 1.1 }}
              className="absolute top-8 right-8 h-12 w-12 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-[#36bff6] hover:text-[#021b3a] transition-colors"
            >
              <X size={22} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default WorkSection;