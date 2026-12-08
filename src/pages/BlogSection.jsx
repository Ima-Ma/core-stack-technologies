import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight, BookOpen, Star, Rocket, X, Clock, Zap,
  Heart, MessageCircle, Check, Stethoscope, Globe,
  Megaphone, Share2, Sparkles, TrendingUp, Bell, Camera,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  CUSTOM INSTAGRAM ICON (naye lucide versions mein brand icons nahi) */
/* ------------------------------------------------------------------ */
const Instagram = ({ size = 24, className = '', strokeWidth = 2 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  SETTINGS                                                           */
/* ------------------------------------------------------------------ */
const INSTA_URL =
  'https://www.instagram.com/corestacktechnologies?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==';
const INSTA_HANDLE = '@corestacktechnologies';

const posts = [
  {
    id: 1,
    title: 'The Birth of Core Stack: From Freelancing to Founder',
    category: 'Founder Story',
    read: '5 min read',
    short: 'How late nights, small projects and constant learning turned into a purpose-driven startup.',
    description: `From Freelance Hustle to Startup Vision: The Birth of Core Stack Technologies 🚀
Every successful company starts with a small step — and for many in tech, that step begins with freelancing. What starts as late nights, small projects, and constant learning can evolve into something much bigger. This is the story of how passion turns into a purpose-driven startup — and how Core Stack Technologies can be born from that journey.

Freelancing is often the first real exposure to the professional world. You learn how to communicate with clients, manage deadlines, and deliver results independently. It’s not always easy — finding clients, handling revisions, and building trust takes time.

But freelancing teaches the most valuable lessons:
How to solve real-world problems
How to adapt to different client needs
How to grow through experience

It’s where skills meet reality.

As projects increase, something changes — you’re no longer just completing tasks, you’re building systems. Clients start coming back. Referrals grow. Work becomes consistent.

At this stage, freelancers begin to think bigger:
“What if I build a team?”
“What if I create a brand?”
“What if this becomes a company?”

This is where the mindset shifts from individual work to scalable impact.

That idea becomes reality — and Core Stack Technologies is born.

What started as freelancing evolves into a structured company with:
A clear vision
Defined services
A growing team
A strong identity

Core Stack Technologies represents more than just a name — it’s a foundation built on experience, hard work, and continuous learning.

A strong startup needs a strong technical backbone. Core Stack Technologies focuses on modern, scalable tools:
Frontend: HTML, CSS, JavaScript, React
Backend: Node.js, .NET, Python
Mobile: Flutter, React Native
Database: Firebase, MongoDB, MySQL
Cloud & Tools: AWS, Git, Docker

The journey doesn’t stop at becoming a startup. The real goal is growth, innovation, and impact.`,
    image: '/3.jpg',
    icon: <Rocket size={18} />,
  },
  {
    id: 2,
    title: 'Scaling a Fintech API to 1M Requests',
    category: 'Case Study',
    read: '4 min read',
    short: 'Architectural bottlenecks and caching strategies for real-time financial transactions.',
    description:
      'A deep dive into architectural bottlenecks and the caching strategies we implemented to handle massive financial transaction volumes in real-time.',
    image: '/1.jpg',
    icon: <TrendingUp size={18} />,
  },
  {
    id: 3,
    title: "Client Success: A Doctor's Complete Digital Presence",
    category: 'Success Stories',
    read: '3 min read',
    short: 'Website, social media handling and marketing, all under one roof for a doctor client.',
    description: `A Doctor’s Complete Digital Presence 🩺
A doctor’s reputation is built on trust, and today that trust starts online. Patients search, compare and decide before they ever walk into a clinic. So we took care of the whole journey for our client.

What we delivered:
Website Development: a clean, fast and professional website that explains services clearly and makes it easy for patients to reach out
Social Media Handling: regular content planning, posting and engagement so the profile stays active and trusted
Marketing: targeted campaigns that bring the right audience to the clinic’s online doorstep

Why it works:
One team handles design, development and growth
Website and social pages share the same look and message
Every post and campaign points people back to the website

The result is a doctor who looks credible everywhere patients look, while we keep handling the digital side so the focus stays on patient care.

And we are still working together. The website is live, the social media is being managed every day, and marketing keeps running to grow the practice.`,
    image: '/Client.png',
    icon: <Stethoscope size={18} />,
  },
];

const marquee = ['Founder Story', 'Case Studies', 'Client Success', 'Instagram', 'Web Development', 'Social Media', 'Marketing', 'Mobile Apps'];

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

const BlockTitle = ({ badge, icon, title, accent, sub }) => (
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
    className={`absolute z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-[#36bff6]/30 text-[11px] font-bold text-white shadow-[0_8px_30px_rgba(0,0,0,0.25)] ${className}`}
  >
    {children}
  </motion.div>
);

const Ico = ({ bg = 'bg-[#36bff6]', fg = 'text-[#021b3a]', children }) => (
  <span className={`h-6 w-6 rounded-lg flex items-center justify-center ${bg} ${fg}`}>{children}</span>
);

const Rings = ({ a = 'w-[88%]', b = 'w-[64%]' }) => (
  <>
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${a} aspect-square rounded-full border border-dashed border-[#36bff6]/30`}
    />
    <motion.div
      animate={{ rotate: -360 }}
      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${b} aspect-square rounded-full border border-[#36bff6]/20`}
    />
  </>
);

/* spot = CSS position jaise "75% 50%" (inline style, taake Tailwind purge na kare) */
const NavyGrid = ({ spot = '75% 50%' }) => (
  <>
    <div
      className="absolute inset-0"
      style={{ background: `radial-gradient(ellipse at ${spot}, #0d4078 0%, #021b3a 62%)` }}
    />
    <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:24px_24px]" />
    <motion.div
      animate={{ y: ['-15%', '115%'] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
      className="absolute left-0 right-0 h-28 bg-gradient-to-b from-transparent via-[#36bff6]/10 to-transparent pointer-events-none"
    />
  </>
);

/* image with icon fallback if file is missing */
const SafeImg = ({ src, alt, className = '', icon }) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`flex items-center justify-center bg-[#0b2f5c] text-[#36bff6] ${className}`}>
        <div className="scale-[2.2]">{icon}</div>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      decoding="async"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

/* 3D tilt wrapper */
const Tilt = ({ children, className = '', max = 8 }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 16 });
  const sy = useSpring(my, { stiffness: 110, damping: 16 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const rotX = useTransform(sy, [-0.5, 0.5], [max, -max]);
  return (
    <div style={{ perspective: '1200px' }} className={className}>
      <motion.div
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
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
/*  MODAL                                                              */
/* ------------------------------------------------------------------ */
const PostModal = ({ post, onClose }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const onScroll = (e) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    setProgress(max > 0 ? el.scrollTop / max : 0);
  };

  const paragraphs = post.description.split('\n\n');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-[#021b3a]/85 backdrop-blur-xl"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <motion.div
        initial={{ scale: 0.9, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 160, damping: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] rounded-[2rem] bg-white overflow-hidden shadow-[0_40px_120px_rgba(54,191,246,0.25)] border border-[#36bff6]/30 flex flex-col font-['Manrope',sans-serif]"
      >
        {/* reading progress */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#021b3a]/10 z-30">
          <div className="h-full bg-[#36bff6] origin-left" style={{ transform: `scaleX(${progress})` }} />
        </div>

        {/* header image */}
        <div className="relative h-40 md:h-52 shrink-0 bg-[#021b3a] overflow-hidden">
          <SafeImg src={post.image} alt={post.title} icon={post.icon} className="h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#021b3a] via-[#021b3a]/50 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:20px_20px]" />
          <div className="absolute bottom-4 left-6 md:left-8 right-16 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#36bff6]/15 border border-[#36bff6]/40 text-[#36bff6] text-xs font-bold">
              <Zap size={12} fill="currentColor" /> {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-white/70 text-xs font-semibold">
              <Clock size={12} /> {post.read}
            </span>
          </div>
          <motion.button
            whileHover={{ rotate: 90, scale: 1.1 }}
            onClick={onClose}
            className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#36bff6] hover:text-[#021b3a] transition-colors"
          >
            <X size={20} />
          </motion.button>
        </div>

        {/* body */}
        <div onScroll={onScroll} className="overflow-y-auto p-7 md:p-10 [scrollbar-width:thin]">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-['Sora',sans-serif] text-2xl md:text-4xl font-extrabold text-[#021b3a] leading-[1.1] tracking-tight mb-5"
          >
            {post.title}
          </motion.h2>
          <div className="flex items-center gap-5 mb-8 pb-6 border-b border-[#021b3a]/10 text-[11px] font-bold tracking-widest text-[#021b3a]/50 uppercase">
            <span className="flex items-center gap-2"><BookOpen size={13} className="text-[#36bff6]" /> Core Stack Archive</span>
            <span className="flex items-center gap-2"><Sparkles size={13} className="text-[#36bff6]" /> Volume 2026</span>
          </div>

          <div className="space-y-5">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + Math.min(i, 8) * 0.06 }}
                className="whitespace-pre-line text-[#021b3a]/70 text-[15px] md:text-base leading-[1.8] font-medium"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <a href="#contact" onClick={onClose} className="mt-10 inline-block">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#021b3a] text-white text-sm font-bold"
            >
              <span className="absolute inset-0 bg-[#36bff6] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 flex items-center gap-2 group-hover:text-[#021b3a] transition-colors">
                Discuss Your Project <ArrowUpRight size={16} />
              </span>
            </motion.span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/*  STORY CARDS                                                        */
/* ------------------------------------------------------------------ */
const FeaturedCard = ({ post, onOpen }) => (
  <Tilt className="lg:row-span-2 min-h-[420px] lg:min-h-[560px]" max={6}>
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={() => onOpen(post)}
      className="group relative h-full min-h-[420px] lg:min-h-[560px] rounded-[2rem] bg-[#021b3a] overflow-hidden cursor-pointer border border-[#36bff6]/20 shadow-[0_35px_80px_rgba(2,27,58,0.4)]"
    >
      <SafeImg src={post.image} alt={post.title} icon={post.icon} className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-[1500ms] group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#021b3a] via-[#021b3a]/60 to-[#021b3a]/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:24px_24px]" />
      <motion.div
        animate={{ y: ['-15%', '115%'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        className="absolute left-0 right-0 h-28 bg-gradient-to-b from-transparent via-[#36bff6]/10 to-transparent pointer-events-none"
      />
      <Rings a="w-[90%]" b="w-[62%]" />

      <span className="absolute top-2 right-5 font-['Sora',sans-serif] font-extrabold text-[110px] md:text-[150px] leading-none text-transparent [-webkit-text-stroke:1.5px_#36bff633] pointer-events-none select-none">
        01
      </span>

      <Chip className="top-6 left-6" delay={0.1}><Ico><Rocket size={12} /></Ico>Since Day One</Chip>
      <Chip className="top-[34%] right-5 hidden sm:flex" delay={0.4} dur={5}><Ico bg="bg-white"><Sparkles size={12} /></Ico>Founder Story</Chip>

      <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10 z-10" style={{ transform: 'translateZ(40px)' }}>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#36bff6]/10 border border-[#36bff6]/30 text-[#36bff6] text-xs font-bold tracking-wide mb-4">
          <Zap size={12} fill="currentColor" /> {post.category}
        </div>
        <h4 className="font-['Sora',sans-serif] text-2xl md:text-[34px] font-extrabold text-white leading-[1.12] mb-4">
          {post.title}
        </h4>
        <p className="text-white/65 text-sm md:text-[15px] leading-relaxed max-w-md border-l-4 border-[#36bff6] pl-4 mb-6">
          {post.short}
        </p>
        <div className="flex items-center gap-5">
          <span className="relative overflow-hidden inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#021b3a] text-sm font-bold">
            <span className="absolute inset-0 bg-[#36bff6] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative z-10 flex items-center gap-2">
              Read Story <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </span>
          <span className="flex items-center gap-1.5 text-white/50 text-xs font-semibold"><Clock size={13} /> {post.read}</span>
        </div>
      </div>
    </motion.div>
  </Tilt>
);

const SideCard = ({ post, idx, onOpen }) => (
  <motion.div
    initial={{ opacity: 0, x: 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.1 + idx * 0.12 }}
    whileHover={{ y: -6 }}
    onClick={() => onOpen(post)}
    className="group relative flex gap-5 items-center rounded-[2rem] bg-white border border-[#021b3a]/10 p-4 md:p-5 shadow-lg hover:shadow-[0_25px_60px_rgba(2,27,58,0.18)] hover:border-[#36bff6]/60 transition-all duration-500 cursor-pointer overflow-hidden min-h-[200px]"
  >
    <motion.span
      className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#36bff6]/15 blur-2xl"
      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 5, repeat: Infinity }}
    />
    <div className="relative h-36 w-28 md:h-44 md:w-36 shrink-0 rounded-2xl overflow-hidden bg-[#021b3a] border border-[#021b3a]/10">
      <SafeImg src={post.image} alt={post.title} icon={post.icon} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#021b3a]/70 to-transparent" />
      <span className="absolute bottom-2 left-2 h-8 w-8 rounded-lg bg-[#36bff6] text-[#021b3a] flex items-center justify-center shadow-[0_0_20px_rgba(54,191,246,0.6)]">
        {post.icon}
      </span>
    </div>

    <div className="relative flex flex-col justify-between self-stretch py-1 min-w-0">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="font-['Sora',sans-serif] text-[11px] font-extrabold text-[#36bff6] tracking-widest">0{idx + 2}</span>
          <span className="h-px w-6 bg-[#021b3a]/20" />
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#021b3a]/45">{post.category}</span>
        </div>
        <h4 className="font-['Sora',sans-serif] text-[17px] md:text-xl font-extrabold text-[#021b3a] leading-tight mb-2">
          {post.title}
        </h4>
        <p className="text-[13px] text-[#021b3a]/60 leading-relaxed line-clamp-2">{post.short}</p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#021b3a]/45"><Clock size={12} /> {post.read}</span>
        <span className="h-9 w-9 rounded-full bg-[#021b3a] text-[#36bff6] flex items-center justify-center group-hover:bg-[#36bff6] group-hover:text-[#021b3a] group-hover:rotate-45 transition-all duration-300">
          <ArrowUpRight size={16} />
        </span>
      </div>
    </div>
  </motion.div>
);

/* ------------------------------------------------------------------ */
/*  CLIENT SUCCESS SPOTLIGHT                                           */
/* ------------------------------------------------------------------ */
const clientSteps = [
  { icon: <Globe size={16} />, t: 'Website Development', d: 'Clean, fast and professional doctor website.' },
  { icon: <Share2 size={16} />, t: 'Social Media Handling', d: 'Daily content, posting and engagement.' },
  { icon: <Megaphone size={16} />, t: 'Marketing', d: 'Targeted campaigns that bring in patients.' },
];

const ClientSpotlight = ({ post, onOpen }) => (
  <div className="relative rounded-[2.5rem] bg-white border border-[#021b3a]/10 shadow-[0_35px_80px_rgba(2,27,58,0.15)] overflow-hidden">
    <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#36bff6]/15 blur-[90px]" />
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 md:p-10 relative">
      {/* VISUAL */}
      <Tilt max={7}>
        <div className="relative rounded-[2rem] bg-[#021b3a] overflow-hidden min-h-[360px] md:min-h-[460px] border border-[#36bff6]/20 shadow-[0_25px_60px_rgba(2,27,58,0.35)]">
          <NavyGrid spot="50% 50%" />
          <Rings a="w-[92%]" b="w-[66%]" />

          {/* browser frame */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-[8%] top-[14%] bottom-[14%] rounded-2xl overflow-hidden bg-[#06284f] border border-[#36bff6]/40 shadow-[0_0_60px_rgba(54,191,246,0.35)] z-10 flex flex-col"
          >
            <div className="flex items-center gap-1.5 px-3 py-2 bg-[#0b2f5c] border-b border-white/10 shrink-0">
              <span className="h-2 w-2 rounded-full bg-red-400" />
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="ml-2 flex-1 rounded-md bg-white/10 px-2 py-0.5 text-[9px] font-semibold text-white/50 flex items-center gap-1">
                <Check size={9} className="text-emerald-400" /> Live Website
              </span>
            </div>
            <div className="relative flex-1 min-h-0">
              <SafeImg src={post.image} alt="Client website" icon={post.icon} className="h-full w-full object-cover object-top" />
              <motion.div
                animate={{ y: ['-10%', '110%'] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-16 bg-gradient-to-b from-transparent via-[#36bff6]/25 to-transparent pointer-events-none"
              />
            </div>
          </motion.div>

          <Chip className="top-[5%] left-[4%]" delay={0.1}><Ico><Stethoscope size={12} /></Ico>Doctor Client</Chip>
          <Chip className="top-[7%] right-[4%]" delay={0.4} dur={5}><Ico bg="bg-pink-500" fg="text-white"><Heart size={12} fill="currentColor" /></Ico>Growing Daily</Chip>
          <Chip className="bottom-[4%] left-[6%]" delay={0.7} dur={4.5}><Ico bg="bg-emerald-400"><Check size={12} strokeWidth={3} /></Ico>Website Live</Chip>
          <Chip className="bottom-[5%] right-[5%]" delay={1} dur={5.5}><Ico bg="bg-white"><Megaphone size={12} /></Ico>Ads Running</Chip>
        </div>
      </Tilt>

      {/* TEXT */}
      <div className="flex flex-col justify-center">
        <div>
          <Badge icon={<Star size={14} className="text-[#36bff6]" />}>Client Success</Badge>
        </div>
        <motion.h3
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-5 font-['Sora',sans-serif] text-3xl md:text-[42px] font-extrabold tracking-tight text-[#021b3a] leading-[1.08]"
        >
          A Doctor’s <span className="text-[#36bff6]">Digital Presence,</span> Fully Handled
        </motion.h3>
        <p className="mt-4 text-[#021b3a]/60 text-base leading-relaxed">
          We built the doctor’s website, we manage the social media, and we run the marketing too. One team, one message, everywhere patients look.
        </p>

        <div className="relative mt-7 space-y-3">
          <span className="absolute left-[22px] top-6 bottom-6 w-px bg-gradient-to-b from-[#36bff6] via-[#36bff6]/40 to-transparent" />
          {clientSteps.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.15 }}
              whileHover={{ x: 6 }}
              className="relative flex items-center gap-4 rounded-2xl bg-[#021b3a]/[0.03] border border-[#021b3a]/10 px-4 py-3 hover:border-[#36bff6]/60 hover:bg-white hover:shadow-md transition-all"
            >
              <span className="relative h-11 w-11 shrink-0 rounded-xl bg-[#021b3a] text-[#36bff6] flex items-center justify-center">
                <motion.span
                  className="absolute inset-0 rounded-xl bg-[#36bff6]/40"
                  animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                  transition={{ duration: 2.2, delay: i * 0.5, repeat: Infinity }}
                />
                <span className="relative">{s.icon}</span>
              </span>
              <div className="flex-1 min-w-0">
                <div className="font-['Sora',sans-serif] text-[15px] font-bold text-[#021b3a]">{s.t}</div>
                <div className="text-xs text-[#021b3a]/55">{s.d}</div>
              </div>
              <span className="h-6 w-6 rounded-full bg-emerald-400 text-[#021b3a] flex items-center justify-center">
                <Check size={13} strokeWidth={3} />
              </span>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onOpen(post)}
          className="group relative overflow-hidden self-start mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#021b3a] text-white text-sm font-bold"
        >
          <span className="absolute inset-0 bg-[#36bff6] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <span className="relative z-10 flex items-center gap-2 group-hover:text-[#021b3a] transition-colors">
            Read Full Story <ArrowUpRight size={16} />
          </span>
        </motion.button>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  INSTAGRAM SECTION                                                  */
/* ------------------------------------------------------------------ */
const InstaSection = () => (
  <div className="relative rounded-[2.5rem] bg-[#021b3a] border border-[#36bff6]/20 overflow-hidden shadow-[0_35px_80px_rgba(2,27,58,0.4)]">
    <NavyGrid spot="75% 50%" />
    <motion.div
      animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute right-[6%] top-1/2 -translate-y-1/2 w-[440px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.28)_0%,rgba(54,191,246,0.22)_40%,transparent_68%)]"
    />
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
      className="absolute right-[3%] top-1/2 -translate-y-1/2 w-[540px] aspect-square rounded-full border border-dashed border-[#36bff6]/25 hidden md:block"
    />
    <span className="absolute -bottom-8 left-4 font-['Sora',sans-serif] font-extrabold text-[110px] md:text-[170px] leading-none text-transparent [-webkit-text-stroke:1.5px_#36bff622] pointer-events-none select-none">
      INSTA
    </span>

    <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center p-8 md:p-14">
      {/* TEXT */}
      <div className="order-2 md:order-1">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#36bff6]/10 border border-[#36bff6]/30 text-[#36bff6] text-xs font-bold tracking-wide mb-6">
          <Instagram size={13} /> Follow Our Journey
        </div>

        <h3 className="font-['Sora',sans-serif] text-4xl md:text-6xl font-extrabold leading-[1] tracking-tight text-white">
          Join Us on<br />
          <span className="bg-gradient-to-r from-[#36bff6] via-[#a78bfa] to-pink-400 bg-clip-text text-transparent">Instagram</span>
        </h3>

        {/* profile pill */}
        <div className="mt-7 inline-flex items-center gap-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md pr-6 pl-3 py-3">
          <span className="relative h-14 w-14 rounded-full p-[3px] overflow-hidden">
            <motion.span
              className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,#fcd34d,#ec4899,#36bff6,#fcd34d)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            />
            <span className="relative h-full w-full rounded-full bg-[#021b3a] flex items-center justify-center font-['Sora',sans-serif] text-sm font-extrabold text-white border-2 border-[#021b3a]">
              CS
            </span>
          </span>
          <div>
            <div className="font-['Sora',sans-serif] text-[15px] font-bold text-white">{INSTA_HANDLE}</div>
            <div className="text-xs text-white/50">Core Stack Technologies</div>
          </div>
        </div>

        <p className="mt-6 text-white/65 text-[15px] leading-relaxed max-w-md border-l-4 border-[#36bff6] pl-4">
          Behind the scenes, project updates, tech tips and client wins. Follow us for everything we build and ship.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {['Project Updates', 'Tech Tips', 'Reels', 'Client Wins'].map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.08 }}
              className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-white hover:bg-[#36bff6] hover:text-[#021b3a] hover:border-[#36bff6] transition-colors cursor-default"
            >
              {t}
            </motion.span>
          ))}
        </div>

        <a href={INSTA_URL} target="_blank" rel="noopener noreferrer" className="inline-block mt-8">
          <motion.span
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="group relative overflow-hidden inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white text-[#021b3a] text-sm font-bold"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#36bff6] via-[#a78bfa] to-pink-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative z-10 flex items-center gap-2">
              <Instagram size={18} /> Follow {INSTA_HANDLE}
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </motion.span>
        </a>
      </div>

      {/* PHONE */}
          {/* PHONE */}
      <div className="order-1 md:order-2 relative h-[470px] md:h-[540px] flex items-center justify-center" style={{ perspective: '1200px' }}>
        {/* rising hearts */}
        {[18, 34, 52, 68, 82].map((l, i) => (
          <motion.span
            key={l}
            className="absolute bottom-0 text-pink-400 z-0"
            style={{ left: `${l}%` }}
            animate={{ y: [0, -420], opacity: [0, 1, 0], x: [0, i % 2 ? 22 : -22, 0], scale: [0.6, 1.2, 0.8] }}
            transition={{ duration: 5 + (i % 3), delay: i * 0.9, repeat: Infinity, ease: 'easeOut' }}
          >
            <Heart size={18} fill="currentColor" />
          </motion.span>
        ))}

        {/* glow peeche (image ke neeche) */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-[300px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(54,191,246,0.35)_0%,transparent_65%)]"
        />

        <Tilt max={10} className="relative z-10">
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [0, 1.2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-[260px] h-[470px] md:w-[300px] md:h-[520px]"
          >
            <SafeImg
              src="/Insta.png"
              alt="Core Stack Technologies Instagram"
              icon={<Instagram size={18} />}
              className="h-full w-full object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.5)] drop-shadow-[0_0_30px_rgba(54,191,246,0.35)]"
            />
          </motion.div>
        </Tilt>

        <Chip className="top-[6%] left-[0%]" delay={0.1}><Ico bg="bg-pink-500" fg="text-white"><Heart size={12} fill="currentColor" /></Ico>2.4k Likes</Chip>
        <Chip className="top-[30%] right-[-2%]" delay={0.4} dur={5}><Ico bg="bg-white"><MessageCircle size={12} /></Ico>New Comment</Chip>
        <Chip className="bottom-[22%] left-[-2%]" delay={0.7} dur={4.5}><Ico><Camera size={12} /></Ico>New Post</Chip>
        <Chip className="bottom-[6%] right-[2%]" delay={1} dur={5.5}><Ico bg="bg-emerald-400"><Bell size={12} /></Ico>Stay Tuned</Chip>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  MAIN SECTION                                                       */
/* ------------------------------------------------------------------ */
const BlogSection = () => {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <section
      id="blog"
      className="relative w-full py-20 md:py-28 px-4 md:px-8 overflow-hidden bg-white font-['Manrope',sans-serif]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap');
        @keyframes blgMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>

      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle,#021b3a22_1.5px,transparent_1.5px)] bg-[size:26px_26px]" />
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[#36bff6]/15 blur-[110px]" />
        <div className="absolute top-1/2 -right-40 w-[460px] h-[460px] rounded-full bg-[#2f7bff]/10 blur-[120px]" />
        <div className="absolute -bottom-40 left-1/4 w-[520px] h-[520px] rounded-full bg-[#021b3a]/10 blur-[120px]" />
        <motion.span
          animate={{ x: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-6 left-0 font-['Sora',sans-serif] font-extrabold text-[16vw] leading-none text-transparent [-webkit-text-stroke:1.5px_#021b3a12] whitespace-nowrap"
        >
          JOURNAL
        </motion.span>
        {[10, 26, 44, 66, 84, 94].map((l, i) => (
          <motion.span
            key={l}
            className="absolute h-2 w-2 rounded-full bg-[#36bff6]/50"
            style={{ left: `${l}%`, top: `${10 + ((i * 14) % 75)}%` }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2], scale: [1, 1.6, 1] }}
            transition={{ duration: 5 + i, delay: i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[88rem] mx-auto space-y-24 md:space-y-32">

        {/* ================= HERO + STORIES ================= */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
            <Badge>Journal · Volume 2026</Badge>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-6 font-['Sora',sans-serif] text-5xl md:text-7xl font-extrabold tracking-tight text-[#021b3a] leading-[1.04]"
            >
              Stories &{' '}
              <span className="relative inline-block text-[#36bff6]">
                Insights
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
              Founder stories, real case studies and client wins from the Core Stack journey.
            </motion.p>
          </div>

          {/* BENTO */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-5">
            <FeaturedCard post={posts[0]} onOpen={setSelectedPost} />
            <SideCard post={posts[1]} idx={0} onOpen={setSelectedPost} />
            <SideCard post={posts[2]} idx={1} onOpen={setSelectedPost} />
          </div>

          {/* MARQUEE */}
          <div className="mt-8 relative overflow-hidden rounded-full border border-[#021b3a]/10 bg-white/70 backdrop-blur py-3">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
            <div className="flex w-max gap-10 [animation:blgMarquee_28s_linear_infinite]">
              {[...marquee, ...marquee].map((t, i) => (
                <span key={i} className="flex items-center gap-10 font-['Sora',sans-serif] text-sm font-bold text-[#021b3a]/70 whitespace-nowrap">
                  {t}
                  <Sparkles size={14} className="text-[#36bff6]" />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ================= CLIENT SUCCESS ================= */}
        <div>
          <BlockTitle
            badge="Success Stories"
            icon={<Star size={14} className="text-[#36bff6]" />}
            title="Clients We"
            accent="Grow"
            sub="Real work, real results, and a partnership that keeps going."
          />
          <ClientSpotlight post={posts[2]} onOpen={setSelectedPost} />
        </div>

        {/* ================= INSTAGRAM ================= */}
        <div>
          <BlockTitle
            badge="Social"
            icon={<Instagram size={14} className="text-[#36bff6]" />}
            title="Stay"
            accent="Connected"
            sub="Daily updates, behind the scenes and project highlights."
          />
          <InstaSection />
        </div>
      </div>

      {/* ================= MODAL ================= */}
      <AnimatePresence>
        {selectedPost && <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default BlogSection;