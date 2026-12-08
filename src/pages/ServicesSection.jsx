import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Code2, Smartphone, Palette, Brain, PenTool, Film, Megaphone, Share2,
  ShoppingBag, Globe, Zap, ArrowUpRight, Bell, Heart, MessageCircle, Check,
  Activity, Play, TrendingUp, ShoppingCart, Users, Eye, Layers, Plug,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  SETTINGS                                                           */
/* ------------------------------------------------------------------ */
const DURATION = 8000; // auto-change time (ms)

const services = [
  {
    title: 'Full Stack Development', short: 'Full Stack', icon: <Code2 size={18} />,
    img: '/FullStack.png', tag: 'Core Engine', fx: 'stack',
    description: 'Engineering high-performance web architectures. We build scalable digital ecosystems that handle heavy traffic with 99.9% uptime.',
    techStack: ['React', 'Node.js', '.NET', 'Next.js', 'Laravel'],
    stats: [{ v: '99.9%', l: 'Uptime' }, { v: '<1s', l: 'Load Time' }, { v: '100%', l: 'Scalable' }],
  },
  {
    title: 'Mobile App Development', short: 'Mobile Apps', icon: <Smartphone size={18} />,
    img: '/MobileApp.png', tag: 'Mobile OS', fx: 'mobile',
    description: 'Crafting fluid, native experiences for iOS and Android. Performance-first approach using industry-leading frameworks like Flutter.',
    techStack: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase'],
    stats: [{ v: '60fps', l: 'Smooth UI' }, { v: 'iOS+', l: 'Android' }, { v: '4.9★', l: 'App Rating' }],
  },
  {
    title: 'UI/UX Architecture', short: 'UI / UX', icon: <Palette size={18} />,
    img: '/Userinterface.png', tag: 'Visual Systems', fx: 'design',
    description: 'Beyond just beauty. We build scalable design systems and prototypes that bridge the gap between user and logic.',
    techStack: ['Figma', 'Tailwind', 'Framer Motion', 'Adobe CC'],
    stats: [{ v: '100+', l: 'Screens' }, { v: '3x', l: 'Engagement' }, { v: 'A11y', l: 'Ready' }],
  },
  {
    title: 'Machine Learning', short: 'Machine Learning', icon: <Brain size={18} />,
    img: '/Ml.png', tag: 'AI Systems', fx: 'ml',
    description: 'Training smart models that predict, classify and automate. From computer vision to NLP, we turn raw data into intelligent products.',
    techStack: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV'],
    stats: [{ v: '95%+', l: 'Accuracy' }, { v: '1M+', l: 'Data Points' }, { v: 'Real-time', l: 'Inference' }],
  },
  {
    title: 'Graphic Designing', short: 'Graphic Design', icon: <PenTool size={18} />,
    img: '/Graphic.png', tag: 'Brand Identity', fx: 'graphic',
    description: 'Logos, branding, posters and social creatives that make your business look premium and get remembered at first glance.',
    techStack: ['Photoshop', 'Illustrator', 'Canva', 'Figma'],
    stats: [{ v: '500+', l: 'Designs' }, { v: '48h', l: 'Delivery' }, { v: '∞', l: 'Revisions' }],
  },
  {
    title: 'Video Editing', short: 'Video Editing', icon: <Film size={18} />,
    img: '/VideoEditor.png', tag: 'Motion Studio', fx: 'video',
    description: 'Reels, ads, promos and YouTube edits with smooth cuts, color grading and motion graphics that keep viewers watching.',
    techStack: ['Premiere Pro', 'After Effects', 'DaVinci', 'CapCut'],
    stats: [{ v: '4K', l: 'Quality' }, { v: '200+', l: 'Videos' }, { v: '24h', l: 'Turnaround' }],
  },
  {
    title: 'Meta Ads', short: 'Meta Ads', icon: <Megaphone size={18} />,
    img: '/MetaAds.png', tag: 'Growth Marketing', fx: 'ads',
    description: 'High-converting Facebook and Instagram campaigns. Smart targeting, creative testing and tracking that turn ad spend into real sales.',
    techStack: ['Facebook Ads', 'Instagram Ads', 'Pixel', 'Retargeting'],
    stats: [{ v: '4.8x', l: 'Avg. ROAS' }, { v: '-40%', l: 'Cost / Lead' }, { v: '1.2M', l: 'Reach' }],
  },
  {
    title: 'Social Media Handling', short: 'Social Media', icon: <Share2 size={18} />,
    img: '/SocialMedia.png', tag: 'Community', fx: 'social',
    description: 'Complete page management: content planning, posting, engagement and growth strategy so your brand stays active and trusted.',
    techStack: ['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'YouTube'],
    stats: [{ v: '10K+', l: 'Followers' }, { v: '30', l: 'Posts / Month' }, { v: '5x', l: 'Engagement' }],
  },
  {
    title: 'Shopify Development', short: 'Shopify', icon: <ShoppingBag size={18} />,
    img: '/Shopify.png', tag: 'E-Commerce', fx: 'shop',
    description: 'Fast, beautiful online stores built to sell. Custom themes, payment setup, product pages and checkout optimized for conversions.',
    techStack: ['Shopify', 'Liquid', 'Custom Theme', 'Payments', 'Apps'],
    stats: [{ v: '+60%', l: 'Conversions' }, { v: '100+', l: 'Products' }, { v: '24/7', l: 'Selling' }],
  },
  {
    title: 'WordPress Development', short: 'WordPress', icon: <Globe size={18} />,
    img: '/Word.png', tag: 'CMS Solutions', fx: 'wp',
    description: 'Professional business websites you can manage yourself. Custom themes, plugins, speed optimization and SEO-ready structure.',
    techStack: ['WordPress', 'Elementor', 'WooCommerce', 'PHP', 'SEO'],
    stats: [{ v: '90+', l: 'Speed Score' }, { v: 'SEO', l: 'Ready' }, { v: '100%', l: 'Responsive' }],
  },
];

const HALF = Math.ceil(services.length / 2); // 5 left, 5 right

/* ------------------------------------------------------------------ */
/*  SHARED PIECES                                                      */
/* ------------------------------------------------------------------ */
const Chip = ({ children, className = '', delay = 0, dur = 4, amp = 10 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.6 }}
    animate={{ opacity: 1, scale: 1, y: [0, -amp, 0] }}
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

/* ------------------------------------------------------------------ */
/*  MOTION GRAPHICS (har service ka unique backdrop)                   */
/* ------------------------------------------------------------------ */
const StackFX = () => (
  <>
    <Rings />
    {[12, 28, 46, 64, 82].map((l, i) => (
      <motion.span
        key={l}
        className="absolute top-0 w-px h-24 bg-gradient-to-b from-transparent via-[#36bff6] to-transparent"
        style={{ left: `${l}%` }}
        animate={{ y: ['-20%', '480%'], opacity: [0, 1, 0] }}
        transition={{ duration: 3 + i * 0.5, delay: i * 0.6, repeat: Infinity, ease: 'linear' }}
      />
    ))}
    <Chip className="top-[8%] left-[4%]" delay={0.1}>{'</>'} Frontend</Chip>
    <Chip className="top-[16%] right-[2%]" delay={0.3} dur={5}>API · REST</Chip>
    <Chip className="bottom-[20%] left-[0%]" delay={0.5} dur={4.5}>Database</Chip>
    <Chip className="bottom-[8%] right-[6%]" delay={0.7} dur={5.5}>{'{ }'} Backend</Chip>
  </>
);

const MobileFX = () => (
  <>
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="absolute left-1/2 top-1/2 w-[55%] aspect-square rounded-full border-2 border-[#36bff6]"
        style={{ x: '-50%', y: '-50%' }}
        animate={{ scale: [0.6, 1.7], opacity: [0.55, 0] }}
        transition={{ duration: 3.6, delay: i * 1.2, repeat: Infinity, ease: 'easeOut' }}
      />
    ))}
    <Chip className="top-[10%] left-[0%]" delay={0.1}><Ico><Bell size={12} /></Ico>New Order</Chip>
    <Chip className="top-[28%] right-[0%]" delay={0.4} dur={5}><Ico bg="bg-pink-500" fg="text-white"><Heart size={12} fill="currentColor" /></Ico>2.4k Likes</Chip>
    <Chip className="bottom-[24%] left-[0%]" delay={0.7} dur={4.5}><Ico bg="bg-white"><MessageCircle size={12} /></Ico>New Message</Chip>
    <Chip className="bottom-[8%] right-[4%]" delay={1} dur={5.5}><Ico bg="bg-emerald-400"><Check size={12} strokeWidth={3} /></Ico>Payment Done</Chip>
  </>
);

const DesignFX = () => (
  <>
    <div className="absolute inset-0 bg-[linear-gradient(#36bff614_1px,transparent_1px),linear-gradient(90deg,#36bff614_1px,transparent_1px)] bg-[size:36px_36px]" />
    <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full">
      <motion.path
        d="M30 300 C 100 60, 200 360, 370 100" fill="none" stroke="#36bff6" strokeWidth="2.5" strokeLinecap="round"
        animate={{ pathLength: [0, 1, 1, 0], opacity: [0.2, 1, 1, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.5, 0.85, 1] }}
      />
      <line x1="30" y1="300" x2="100" y2="60" stroke="#36bff6" strokeOpacity="0.35" strokeDasharray="4 4" />
      <line x1="370" y1="100" x2="200" y2="360" stroke="#36bff6" strokeOpacity="0.35" strokeDasharray="4 4" />
      {[[30, 300], [370, 100]].map(([x, y]) => (
        <rect key={x} x={x - 6} y={y - 6} width="12" height="12" fill="#fff" stroke="#36bff6" strokeWidth="2" />
      ))}
      {[[100, 60], [200, 360]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#36bff6" />)}
      <motion.g
        animate={{ x: [30, 140, 250, 370, 30], y: [300, 190, 215, 100, 300] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M0 0 L0 20 L5.5 15 L9 23 L12 21.5 L8.5 14 L16 14 Z" fill="#fff" stroke="#021b3a" strokeWidth="1.2" />
      </motion.g>
    </svg>
    {['#36bff6', '#ffffff', '#2f7bff', '#7ddcff'].map((c, i) => (
      <motion.span
        key={c}
        className="absolute z-20 h-8 w-8 rounded-full border-2 border-white/60 shadow-lg"
        style={{ background: c, top: `${10 + i * 20}%`, left: i % 2 ? '88%' : '2%' }}
        animate={{ y: [0, -14, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 4 + i, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
      />
    ))}
    <Chip className="bottom-[6%] left-[8%]" delay={0.2}>Aa · Sora</Chip>
  </>
);

/* Machine Learning: neural network */
const MLFX = () => {
  const layers = [3, 5, 5, 3];
  const pos = layers.map((n, l) =>
    Array.from({ length: n }, (_, k) => [60 + l * 93, 200 + (k - (n - 1) / 2) * 52])
  );
  const links = [];
  pos.forEach((L, l) => {
    if (l === layers.length - 1) return;
    L.forEach((a, i) => pos[l + 1].forEach((b, j) => links.push({ a, b, k: `${l}-${i}-${j}`, d: (i + j + l) * 0.15 })));
  });
  return (
    <>
      <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full">
        {links.map(({ a, b, k, d }) => (
          <motion.line
            key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#36bff6" strokeWidth="1"
            animate={{ opacity: [0.08, 0.6, 0.08] }}
            transition={{ duration: 2.6, delay: d % 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
        {pos.flat().map(([x, y], i) => (
          <motion.circle
            key={i} cx={x} cy={y} r="6" fill="#36bff6"
            animate={{ r: [5, 8, 5], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.2, delay: (i % 7) * 0.2, repeat: Infinity }}
          />
        ))}
      </svg>
      <Chip className="top-[8%] left-[4%]" delay={0.1}><Brain size={12} className="text-[#36bff6]" /> Training…</Chip>
      <Chip className="top-[14%] right-[2%]" delay={0.4} dur={5}>Accuracy 96.4%</Chip>
      <Chip className="bottom-[10%] left-[8%]" delay={0.7} dur={4.5}>Loss ↓ 0.04</Chip>
    </>
  );
};

/* Graphic design: rotating shapes + pen path */
const GraphicFX = () => (
  <>
    <Rings a="w-[80%]" b="w-[56%]" />
    <motion.div
      className="absolute top-[12%] left-[10%] h-14 w-14 rounded-2xl border-2 border-[#36bff6]/70 bg-[#36bff6]/10"
      animate={{ rotate: [0, 90, 180, 270, 360], y: [0, -12, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
    />
    <motion.div
      className="absolute bottom-[16%] right-[10%] h-16 w-16 rounded-full bg-gradient-to-br from-[#36bff6] to-[#2f7bff] opacity-70"
      animate={{ scale: [1, 1.2, 1], y: [0, 14, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute top-[22%] right-[8%] w-0 h-0 border-l-[24px] border-r-[24px] border-b-[42px] border-l-transparent border-r-transparent border-b-white/70"
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
    />
    <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full">
      <motion.path
        d="M40 330 Q 120 180 200 260 T 360 120" fill="none" stroke="#7ddcff" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 8"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', times: [0, 0.5, 0.85, 1] }}
      />
    </svg>
    <Chip className="top-[6%] right-[26%]" delay={0.1}><PenTool size={12} className="text-[#36bff6]" /> Logo</Chip>
    <Chip className="bottom-[26%] left-[0%]" delay={0.4} dur={5}>Branding</Chip>
    <Chip className="bottom-[6%] left-[34%]" delay={0.7} dur={4.5}>Poster · Social</Chip>
  </>
);

/* Video editing: timeline + playhead */
const VideoFX = () => (
  <>
    <Rings a="w-[78%]" b="w-[54%]" />
    <div className="absolute left-[6%] right-[6%] bottom-[8%] h-[24%] rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-2 overflow-hidden">
      {[
        { w: '34%', l: '2%', t: '12%', c: 'bg-[#36bff6]/60' },
        { w: '26%', l: '38%', t: '12%', c: 'bg-[#2f7bff]/60' },
        { w: '30%', l: '66%', t: '12%', c: 'bg-[#7ddcff]/50' },
        { w: '44%', l: '8%', t: '56%', c: 'bg-white/25' },
        { w: '36%', l: '56%', t: '56%', c: 'bg-[#36bff6]/40' },
      ].map((b, i) => (
        <motion.span
          key={i}
          className={`absolute h-[30%] rounded-md ${b.c}`}
          style={{ width: b.w, left: b.l, top: b.t }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, delay: i * 0.3, repeat: Infinity }}
        />
      ))}
      <motion.span
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_#36bff6]"
        animate={{ left: ['2%', '98%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      />
    </div>
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="absolute top-[10%] h-12 w-9 rounded-md border border-[#36bff6]/50 bg-[#36bff6]/10"
        style={{ left: `${8 + i * 12}%` }}
        animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3.5, delay: i * 0.4, repeat: Infinity }}
      />
    ))}
    <Chip className="top-[10%] right-[4%]" delay={0.1}>
      <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" /> REC
    </Chip>
    <Chip className="top-[34%] right-[0%]" delay={0.4} dur={5}><Play size={11} className="text-[#36bff6]" fill="currentColor" /> 4K · 60fps</Chip>
  </>
);

/* Meta ads: target rings + growth line */
const AdsFX = () => (
  <>
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="absolute left-1/2 top-1/2 w-[40%] aspect-square rounded-full border-2 border-[#36bff6]/70"
        style={{ x: '-50%', y: '-50%' }}
        animate={{ scale: [0.7, 2.2], opacity: [0.6, 0] }}
        transition={{ duration: 3.6, delay: i * 1.2, repeat: Infinity, ease: 'easeOut' }}
      />
    ))}
    <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full">
      <motion.path
        d="M20 330 L90 280 L140 300 L210 210 L260 235 L330 130 L380 90" fill="none" stroke="#7ddcff" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', times: [0, 0.55, 0.9, 1] }}
      />
    </svg>
    <Chip className="top-[8%] left-[2%]" delay={0.1}><Ico><TrendingUp size={12} /></Ico>ROAS 4.8x</Chip>
    <Chip className="top-[30%] right-[0%]" delay={0.4} dur={5}><Ico bg="bg-white"><Eye size={12} /></Ico>1.2M Reach</Chip>
    <Chip className="bottom-[22%] left-[0%]" delay={0.7} dur={4.5}><Ico bg="bg-emerald-400"><Check size={12} strokeWidth={3} /></Ico>CTR +3.2%</Chip>
    <Chip className="bottom-[8%] right-[6%]" delay={1} dur={5.5}>Leads +128%</Chip>
  </>
);

/* Social media: hearts rising */
const SocialFX = () => (
  <>
    <Rings a="w-[84%]" b="w-[60%]" />
    {[10, 24, 38, 54, 68, 82].map((l, i) => (
      <motion.span
        key={l}
        className="absolute bottom-0 text-pink-400"
        style={{ left: `${l}%` }}
        animate={{ y: [0, -420], opacity: [0, 1, 0], x: [0, i % 2 ? 22 : -22, 0], scale: [0.6, 1.2, 0.8] }}
        transition={{ duration: 5 + (i % 3), delay: i * 0.9, repeat: Infinity, ease: 'easeOut' }}
      >
        <Heart size={20} fill="currentColor" />
      </motion.span>
    ))}
    <Chip className="top-[8%] left-[2%]" delay={0.1}><Ico><Users size={12} /></Ico>+10K Followers</Chip>
    <Chip className="top-[26%] right-[0%]" delay={0.4} dur={5}><Ico bg="bg-pink-500" fg="text-white"><Heart size={12} fill="currentColor" /></Ico>5.8k Likes</Chip>
    <Chip className="bottom-[24%] left-[0%]" delay={0.7} dur={4.5}><Ico bg="bg-white"><MessageCircle size={12} /></Ico>New Comment</Chip>
    <Chip className="bottom-[8%] right-[4%]" delay={1} dur={5.5}><Ico bg="bg-emerald-400"><Check size={12} strokeWidth={3} /></Ico>Post Scheduled</Chip>
  </>
);

/* Shopify: coins + order chips */
const ShopFX = () => (
  <>
    <Rings a="w-[80%]" b="w-[56%]" />
    {[16, 32, 50, 68, 84].map((l, i) => (
      <motion.span
        key={l}
        className="absolute top-0 h-6 w-6 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 border border-amber-200 text-[10px] font-black text-[#021b3a] flex items-center justify-center shadow-lg"
        style={{ left: `${l}%` }}
        animate={{ y: [-30, 440], rotate: [0, 360], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 4.5, delay: i * 0.8, repeat: Infinity, ease: 'easeIn' }}
      >
        $
      </motion.span>
    ))}
    <Chip className="top-[8%] left-[2%]" delay={0.1}><Ico><ShoppingCart size={12} /></Ico>Order #1024</Chip>
    <Chip className="top-[28%] right-[0%]" delay={0.4} dur={5}><Ico bg="bg-red-500" fg="text-white"><Zap size={12} fill="currentColor" /></Ico>Sale -30%</Chip>
    <Chip className="bottom-[24%] left-[0%]" delay={0.7} dur={4.5}><Ico bg="bg-white"><ShoppingBag size={12} /></Ico>Added to Cart</Chip>
    <Chip className="bottom-[8%] right-[4%]" delay={1} dur={5.5}><Ico bg="bg-emerald-400"><Check size={12} strokeWidth={3} /></Ico>Payment Done</Chip>
  </>
);

/* WordPress: website blocks assembling */
const WPFX = () => (
  <>
    <Rings a="w-[82%]" b="w-[58%]" />
    <div className="absolute left-[8%] right-[8%] top-[10%] h-[34%] rounded-2xl border border-[#36bff6]/30 bg-white/5 backdrop-blur-sm p-3 flex flex-col gap-2">
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-[#36bff6]/60" />)}
      </div>
      {[100, 70, 85].map((w, i) => (
        <motion.span
          key={i}
          className="h-2.5 rounded bg-[#36bff6]/40 origin-left"
          style={{ width: `${w}%` }}
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 4.5, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut', times: [0, 0.3, 0.85, 1] }}
        />
      ))}
      <div className="flex gap-2 mt-auto">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="flex-1 h-8 rounded-lg bg-white/10"
            animate={{ y: [14, 0, 0, 14], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 4.5, delay: 0.8 + i * 0.3, repeat: Infinity, times: [0, 0.3, 0.85, 1] }}
          />
        ))}
      </div>
    </div>
    <Chip className="top-[50%] left-[0%]" delay={0.1}><Ico><Plug size={12} /></Ico>Plugins</Chip>
    <Chip className="top-[56%] right-[0%]" delay={0.4} dur={5}><Ico bg="bg-white"><Layers size={12} /></Ico>Custom Theme</Chip>
    <Chip className="bottom-[10%] left-[10%]" delay={0.7} dur={4.5}><Ico bg="bg-emerald-400"><Check size={12} strokeWidth={3} /></Ico>SEO Ready</Chip>
    <Chip className="bottom-[6%] right-[8%]" delay={1} dur={5.5}><Activity size={12} className="text-[#36bff6]" /> Speed 95</Chip>
  </>
);

const FX = {
  stack: StackFX, mobile: MobileFX, design: DesignFX, ml: MLFX, graphic: GraphicFX,
  video: VideoFX, ads: AdsFX, social: SocialFX, shop: ShopFX, wp: WPFX,
};

/* ------------------------------------------------------------------ */
/*  IMAGE (file na mile to icon fallback)                              */
/* ------------------------------------------------------------------ */
const ServiceImage = ({ service }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="h-36 w-36 rounded-full bg-[#36bff6]/15 border border-[#36bff6]/40 flex items-center justify-center text-[#36bff6] shadow-[0_0_60px_rgba(54,191,246,0.4)]">
        <div className="scale-[2.4]">{service.icon}</div>
      </div>
    );
  }
  return (
    <img
      src={service.img}
      alt={service.title}
      draggable={false}
      decoding="async"
      onError={() => setFailed(true)}
      style={{ imageRendering: 'auto' }}
      className="w-full h-full object-contain pointer-events-none select-none drop-shadow-[0_25px_45px_rgba(0,0,0,0.5)] drop-shadow-[0_0_30px_rgba(54,191,246,0.35)]"
    />
  );
};

/* ------------------------------------------------------------------ */
/*  TAB BUTTON (left / right / mobile teeno ke liye)                   */
/* ------------------------------------------------------------------ */
const TabButton = ({ s, idx, on, side, tick, isHovered, onSelect, onNext }) => {
  const right = side === 'right';
  return (
    <button
      onClick={() => onSelect(idx)}
      className={`relative overflow-hidden shrink-0 min-w-[190px] lg:min-w-0 lg:flex-1 lg:max-h-[86px] flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-all duration-500 border
        ${right ? 'lg:flex-row-reverse lg:text-right' : 'text-left'}
        ${on
          ? `bg-[#021b3a] border-[#36bff6]/40 shadow-[0_15px_35px_rgba(2,27,58,0.3)] ${right ? 'lg:-translate-x-1.5' : 'lg:translate-x-1.5'}`
          : 'bg-white border-[#021b3a]/10 hover:border-[#36bff6]/60 hover:shadow-md'}`}
    >
      <span
        className={`h-9 w-9 shrink-0 rounded-xl flex items-center justify-center transition-all duration-500
          ${on ? 'bg-[#36bff6] text-[#021b3a] shadow-[0_0_20px_rgba(54,191,246,0.6)]' : 'bg-[#021b3a]/5 text-[#021b3a]/60'}`}
      >
        {s.icon}
      </span>
      <span className="flex flex-col min-w-0 flex-1">
        <span className={`text-[9px] font-bold tracking-widest ${on ? 'text-[#36bff6]' : 'text-[#021b3a]/40'}`}>
          {String(idx + 1).padStart(2, '0')}
        </span>
        <span className={`font-['Sora',sans-serif] text-[13px] font-bold leading-tight truncate ${on ? 'text-white' : 'text-[#021b3a]'}`}>
          {s.short}
        </span>
      </span>
      {on && (
        <span className="absolute left-0 right-0 bottom-0 h-[3px] bg-white/10">
          <span
            key={`${idx}-${tick}`}
            className="block h-full bg-[#36bff6] origin-left"
            style={{
              animation: `svcProgress ${DURATION}ms linear forwards`,
              animationPlayState: isHovered ? 'paused' : 'running',
            }}
            onAnimationEnd={onNext}
          />
        </span>
      )}
    </button>
  );
};

/* ------------------------------------------------------------------ */
/*  MAIN SECTION                                                       */
/* ------------------------------------------------------------------ */
const ServicesSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [tick, setTick] = useState(0); // same tab dubara click par progress reset

  const active = services[activeTab];
  const ActiveFX = FX[active.fx];

  // 3D parallax (mouse)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 16 });
  const sy = useSpring(my, { stiffness: 90, damping: 16 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const rotX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const shiftX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const shiftY = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  const select = (i) => { setActiveTab(i); setTick((t) => t + 1); };
  const next = () => { setActiveTab((t) => (t + 1) % services.length); setTick((t) => t + 1); };

  const renderTab = (s, idx, side) => (
    <TabButton
      key={s.title}
      s={s}
      idx={idx}
      on={activeTab === idx}
      side={side}
      tick={tick}
      isHovered={isHovered}
      onSelect={select}
      onNext={next}
    />
  );

  const leftTabs = services.slice(0, HALF);
  const rightTabs = services.slice(HALF);

  return (
    <section
      id="services"
      className="relative w-full py-20 md:py-24 px-4 md:px-8 overflow-hidden bg-white font-['Manrope',sans-serif]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <style>{`@keyframes svcProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>

      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle,#021b3a22_1.5px,transparent_1.5px)] bg-[size:26px_26px]" />
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#36bff6]/15 blur-[110px]" />
        <div className="absolute -bottom-40 -right-32 w-[520px] h-[520px] rounded-full bg-[#021b3a]/10 blur-[120px]" />
        <motion.span
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-4 left-0 font-['Sora',sans-serif] font-extrabold text-[16vw] leading-none text-transparent [-webkit-text-stroke:1.5px_#021b3a12] whitespace-nowrap"
        >
          SERVICES
        </motion.span>
      </div>

      <div className="relative z-10 max-w-[88rem] mx-auto">
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#36bff6]/10 border border-[#36bff6]/30"
          >
            <span className="h-2 w-2 rounded-full bg-[#36bff6] animate-pulse" />
            <span className="text-xs font-bold text-[#021b3a] tracking-wide">What We Do</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 font-['Sora',sans-serif] text-4xl md:text-5xl font-extrabold tracking-tight text-[#021b3a] leading-[1.08]"
          >
            Services That <span className="text-[#36bff6]">Power</span> Your Growth
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="mt-4 text-[#021b3a]/60 text-base md:text-lg"
          >
            From idea to launch, we design, build, market and scale digital products that make an impact.
          </motion.p>
        </div>

        {/* 3 COLUMN LAYOUT: LEFT 5 | CARD | RIGHT 5 */}
        <div className="grid grid-cols-1 lg:grid-cols-[215px_minmax(0,1fr)_215px] gap-4 lg:gap-5">

          {/* ---------- MOBILE / TABLET: saare 10 tabs ek scroll row mein ---------- */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {services.map((s, idx) => renderTab(s, idx, 'left'))}
          </div>

          {/* ---------- LEFT TABS (01 - 05) ---------- */}
          <div className="hidden lg:flex flex-col gap-2.5 min-h-[540px]">
            {leftTabs.map((s, i) => renderTab(s, i, 'left'))}
          </div>

          {/* ---------- CENTER CARD ---------- */}
          <div
            className="relative rounded-[2rem] bg-[#021b3a] overflow-hidden shadow-[0_35px_80px_rgba(2,27,58,0.4)] border border-[#36bff6]/20 min-h-[540px]"
            onMouseMove={onMove}
            onMouseLeave={onLeave}
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,#0d4078_0%,#021b3a_62%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,#36bff61c_1px,transparent_1px)] bg-[size:24px_24px]" />
            <motion.div
              animate={{ y: ['-15%', '115%'] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="absolute left-0 right-0 h-28 bg-gradient-to-b from-transparent via-[#36bff6]/8 to-transparent pointer-events-none"
            />

            {/* big outline number */}
            <AnimatePresence mode="wait">
              <motion.span
                key={activeTab}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5 }}
                className="absolute top-2 right-5 font-['Sora',sans-serif] font-extrabold text-[100px] md:text-[130px] leading-none text-transparent [-webkit-text-stroke:1.5px_#36bff633] pointer-events-none select-none"
              >
                {String(activeTab + 1).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 min-h-[540px]">
              {/* TEXT */}
              <div className="p-7 md:p-8 xl:p-10 flex flex-col justify-center order-2 md:order-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 30 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#36bff6]/10 border border-[#36bff6]/30 text-[#36bff6] text-xs font-bold tracking-wide mb-5">
                      <Zap size={12} fill="currentColor" /> {active.tag}
                    </div>

                    <h3 className="font-['Sora',sans-serif] text-3xl md:text-[32px] xl:text-[36px] font-extrabold leading-[1.1] tracking-tight text-white mb-4">
                      {active.title}
                    </h3>

                    <p className="text-white/65 text-[14px] xl:text-[15px] leading-relaxed max-w-md mb-6 border-l-4 border-[#36bff6] pl-4">
                      {active.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-7">
                      {active.techStack.map((tech, i) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15 + i * 0.07 }}
                          className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-semibold text-white hover:bg-[#36bff6] hover:text-[#021b3a] hover:border-[#36bff6] transition-colors cursor-default"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-4 max-w-sm mb-8">
                      {active.stats.map((st, i) => (
                        <motion.div
                          key={st.l}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                        >
                          <div className="font-['Sora',sans-serif] text-xl md:text-2xl font-extrabold text-[#36bff6]">{st.v}</div>
                          <div className="text-[11px] font-semibold text-white/50 mt-0.5">{st.l}</div>
                        </motion.div>
                      ))}
                    </div>

                    <a href="#contact" className="self-start inline-block">
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                        className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#021b3a] text-sm font-bold relative overflow-hidden"
                      >
                        <span className="absolute inset-0 bg-[#36bff6] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        <span className="relative z-10 flex items-center gap-2">
                          Discuss Your Project
                          <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                      </motion.span>
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* VISUAL */}
              <div className="relative order-1 md:order-2 h-[320px] md:h-auto" style={{ perspective: '1200px' }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`fx-${activeTab}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 pointer-events-none"
                  >
                    <ActiveFX />
                  </motion.div>
                </AnimatePresence>

                <motion.div
                  animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.9, 0.5] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(54,191,246,0.35)_0%,transparent_65%)]"
                />

                <motion.div
                  style={{ rotateX: rotX, rotateY: rotY, x: shiftX, y: shiftY, transformStyle: 'preserve-3d' }}
                  className="absolute inset-0 flex items-center justify-center z-10 px-3 py-6"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, scale: 0.8, y: 40, filter: 'blur(14px)' }}
                      animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 1.1, y: -30, filter: 'blur(14px)' }}
                      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <motion.div
                        animate={{ y: [0, -16, 0], rotate: [0, 1.2, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-full h-full flex items-center justify-center"
                      >
                        <ServiceImage service={active} />
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>
            </div>
          </div>

          {/* ---------- RIGHT TABS (06 - 10) ---------- */}
          <div className="hidden lg:flex flex-col gap-2.5 min-h-[540px]">
            {rightTabs.map((s, i) => renderTab(s, HALF + i, 'right'))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;