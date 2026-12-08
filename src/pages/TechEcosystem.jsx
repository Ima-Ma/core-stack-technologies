import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ------------------------------------------------------------------ */
/*  SETTINGS  (yahan se sab kuch tweak kar sakte hain)                 */
/* ------------------------------------------------------------------ */
// fx: 'swirl' = ghoomte hue, 'wave' = lehar, 'rain' = barish, 'burst' = dhamaka
const SCENES = [
  { src: '/Metas.png', name: 'Tech Ecosystem', fx: 'swirl' },
  { src: '/Saas.png', name: 'SaaS Dashboard', fx: 'wave' },
  { src: '/Mobile.png', name: 'Mobile Apps', fx: 'rain' },
  { src: '/Websites.png', name: 'Web Applications', fx: 'burst' },
];

const N_DESKTOP = 4200;      // particles (zyada = HD, kam = fast)
const N_MOBILE = 2600;
const MORPH_MS = 2200;       // particles se image banne ka time (slow = smooth)
const HOLD_MS = 3000;        // image ruki rehti hai + is dauran zoom in hota hai (1-3 sec)
const ZOOM_MAX = 1.2;        // image kitni qareeb aaye (1.1 halka, 1.3 zyada)
const ZOOM_MAX_MOBILE = 1.08;
const SHOW_LABEL = true;     // scene ka naam + dots
const IMG_SCALE = 1.3;       // image ka size (desktop)
const IMG_SCALE_MOBILE = 1.0;
const PAD = 0.3;             // canvas card se bahar kitna phaile (zoom/burst clip na ho)
const PARTICLE_SIZE = 9;     // particle ka base size

const SCENE_MS = MORPH_MS + HOLD_MS;

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */
const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);

const makeSprite = (rgb) => {
  const c = document.createElement('canvas');
  c.width = c.height = 48;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(24, 24, 0, 24, 24, 24);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.22, `rgba(${rgb},0.95)`);
  gr.addColorStop(0.55, `rgba(${rgb},0.22)`);
  gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr;
  g.fillRect(0, 0, 48, 48);
  return c;
};

// image ke asli rang ko halka cyan tint + brightness boost deta hai
const tint = (r, g, b) => {
  let R = r * 0.8 + 54 * 0.2;
  let G = g * 0.8 + 191 * 0.2;
  let B = b * 0.8 + 246 * 0.2;
  const m = Math.max(R, G, B);
  if (m < 150) {
    const f = 150 / m;
    R *= f; G *= f; B *= f;
  }
  const q = (v) => Math.min(255, Math.round(v / 51) * 51);
  return `${q(R)},${q(G)},${q(B)}`;
};

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

const sampleImage = (img, N, getSprite) => {
  const MAXD = 340;
  const ratio = img.naturalWidth / img.naturalHeight;
  const cw = ratio >= 1 ? MAXD : Math.round(MAXD * ratio);
  const ch = ratio >= 1 ? Math.round(MAXD / ratio) : MAXD;
  const off = document.createElement('canvas');
  off.width = cw;
  off.height = ch;
  const g = off.getContext('2d', { willReadFrequently: true });
  g.drawImage(img, 0, 0, cw, ch);
  const data = g.getImageData(0, 0, cw, ch).data;

  const fw = ratio >= 1 ? 1 : ratio;
  const fh = ratio >= 1 ? 1 / ratio : 1;

  const solid = [];
  const edge = [];
  const alphaAt = (x, y) =>
    x < 0 || y < 0 || x >= cw || y >= ch ? 0 : data[(y * cw + x) * 4 + 3];

  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const i = (y * cw + x) * 4;
      if (data[i + 3] < 60) continue;
      const isEdge =
        alphaAt(x - 1, y) < 60 || alphaAt(x + 1, y) < 60 ||
        alphaAt(x, y - 1) < 60 || alphaAt(x, y + 1) < 60;
      const p = {
        x: (x / cw - 0.5) * fw,
        y: (y / ch - 0.5) * fh,
        r: data[i], g: data[i + 1], b: data[i + 2],
      };
      (isEdge ? edge : solid).push(p);
    }
  }

  const all = solid.length + edge.length ? [...solid, ...edge] : [{ x: 0, y: 0, r: 54, g: 191, b: 246 }];
  const pts = [];
  for (let i = 0; i < N; i++) {
    const useEdge = edge.length && Math.random() < 0.1;
    const pool = useEdge ? edge : solid.length ? solid : all;
    const p = pool[Math.floor(Math.random() * pool.length)];
    pts.push({
      x: p.x,
      y: p.y,
      z: rnd(-0.06, 0.06),
      sp: getSprite(tint(p.r, p.g, p.b)),
      sz: (useEdge ? 8 : PARTICLE_SIZE) * rnd(0.8, 1.25),
    });
  }
  pts.sort((a, b) => a.y - b.y || a.x - b.x);
  return pts;
};

// smooth cubic ease (pehle quartic tha, wo jhatke se chalta tha)
const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const smoothstep = (p) => p * p * (3 - 2 * p);

const makeDelay = (fx, to) =>
  Float32Array.from(to, (b) => {
    switch (fx) {
      case 'wave': return (b.x + 0.5) * 0.42;
      case 'rain': return (b.y + 0.5) * 0.42;
      case 'burst': return Math.hypot(b.x, b.y) * 0.45 + rnd(0, 0.08);
      default: return rnd(0, 0.38);
    }
  });

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */
const TechEcosystem = ({ className = '' }) => {
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const floatRef = useRef(null);
  const boxRef = useRef(null);
  const glowRef = useRef(null);
  const canvasRef = useRef(null);
  const imgRefs = useRef([]);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const floater = floatRef.current;
    const box = boxRef.current;
    const glow = glowRef.current;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';

    const N = window.innerWidth < 640 ? N_MOBILE : N_DESKTOP;

    let cancelled = false;
    let raf = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const spriteCache = new Map();
    const getSprite = (rgb) => {
      let s = spriteCache.get(rgb);
      if (!s) { s = makeSprite(rgb); spriteCache.set(rgb, s); }
      return s;
    };
    const spCyan = getSprite('54,191,246');
    const spLight = getSprite('200,238,255');

    let W = 0, H = 0, dpr = 1, S = 300, CX = 0, CY = 0;
    let zoomMax = ZOOM_MAX;
    let visible = true;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const W0 = r.width, H0 = r.height;
      const mobile = window.innerWidth < 640;
      zoomMax = mobile ? ZOOM_MAX_MOBILE : ZOOM_MAX;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = W0 * (1 + 2 * PAD);
      H = H0 * (1 + 2 * PAD);
      stage.style.left = `${-PAD * W0}px`;
      stage.style.top = `${-PAD * H0}px`;
      stage.style.width = `${W}px`;
      stage.style.height = `${H}px`;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      S = Math.min(W0, H0 * 0.95) * (mobile ? IMG_SCALE_MOBILE : IMG_SCALE);
      CX = W / 2;
      CY = H / 2 - H0 * 0.03;
      box.style.width = `${S}px`;
      box.style.height = `${S}px`;
      box.style.left = `${CX - S / 2}px`;
      box.style.top = `${CY - S / 2}px`;
      const G = S * 1.1;
      glow.style.width = `${G}px`;
      glow.style.height = `${G}px`;
      glow.style.left = `${CX - G / 2}px`;
      glow.style.top = `${CY - G / 2}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(wrap);

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => { mouse.tx = 0; mouse.ty = 0; };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const run = async () => {
      const imgs = await Promise.all(SCENES.map((s) => loadImage(s.src)));
      if (cancelled) return;

      const valid = [];
      imgs.forEach((img, i) => {
        if (img) {
          const pts = sampleImage(img, N, getSprite);
          valid.push({ idx: i, pts, fx: SCENES[i].fx, delay: makeDelay(SCENES[i].fx, pts) });
        } else {
          console.warn(`[TechEcosystem] Image load nahi hui: ${SCENES[i].src} (public folder check karo)`);
        }
      });
      if (!valid.length) return;

      const SC = valid.length;
      const scatter = Array.from({ length: N }, () => {
        const a = rnd(0, Math.PI * 2);
        const r = rnd(0.45, 1.1);
        return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.75, z: rnd(-0.3, 0.3) };
      });

      const ang = Float32Array.from({ length: N }, () => rnd(0, Math.PI * 2));
      const cv = Float32Array.from({ length: N }, () => rnd(-1, 1));       // har particle ka apna curve
      const sw = Array.from({ length: N }, () => [rnd(-1, 1) * 0.3, rnd(-1, 1) * 0.3]);
      const imgAlpha = new Float32Array(SCENES.length);
      const imgZoom = new Float32Array(SCENES.length).fill(1);
      const dust = Array.from({ length: 90 }, () => ({
        x: rnd(-0.9, 0.9), y: rnd(-0.7, 0.7), v: rnd(0.01, 0.04),
      }));
      const orbit = Array.from({ length: 120 }, (_, i) => ({
        a: (i / 120) * Math.PI * 2,
        ring: i % 2,
        s: rnd(0.7, 1.3),
      }));

      const start = performance.now();
      let last = start;
      let lastScene = -1;

      const frame = (now) => {
        raf = requestAnimationFrame(frame);
        if (!visible || W === 0) { last = now; return; }

        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        const t = now - start;
        const k = Math.floor(t / SCENE_MS);
        const cur = k % SC;
        const local = t - k * SCENE_MS;
        const from = k === 0 ? scatter : valid[(cur - 1 + SC) % SC].pts;
        const sc = valid[cur];
        const to = sc.pts;
        const delay = sc.delay;
        const fx = sc.fx;
        const curIdx = sc.idx;

        if (k !== lastScene) { lastScene = k; setSceneIdx(curIdx); setCycle(k); }

        // ---- zoom: image ban jaye to dheere dheere qareeb aati hai
        const holdT = local < MORPH_MS ? 0 : Math.min(1, (local - MORPH_MS) / HOLD_MS);
        let Z;
        if (local < MORPH_MS) {
          // naye scene ke shuru mein pichla zoom smoothly wapas 1 par
          const q = Math.min(1, local / (MORPH_MS * 0.6));
          Z = 1 + (zoomMax - 1) * (k === 0 ? 0 : 1 - smoothstep(q));
        } else {
          Z = 1 + (zoomMax - 1) * (0.5 - 0.5 * Math.cos(Math.PI * holdT));
        }

        mouse.x += (mouse.tx - mouse.x) * 0.06;
        mouse.y += (mouse.ty - mouse.y) * 0.06;
        const fy = Math.sin(now * 0.0015) * 8;
        floater.style.transform =
          `translate3d(${mouse.x * 14}px, ${fy + mouse.y * 10}px, 0) rotateY(${mouse.x * 7}deg) rotateX(${-mouse.y * 5}deg)`;

        // ---- image fade in / zoom / fade out
        imgZoom[curIdx] = Z;
        for (let s = 0; s < SCENES.length; s++) {
          const show = s === curIdx && local > MORPH_MS * 0.85 && holdT < 0.86;
          const target = show ? 1 : 0;
          imgAlpha[s] += (target - imgAlpha[s]) * (1 - Math.exp(-dt * (target ? 5 : 7)));
          const el = imgRefs.current[s];
          if (el) {
            const a = imgAlpha[s];
            el.style.opacity = a < 0.01 ? 0 : a.toFixed(3);
            el.style.transform = `scale(${(imgZoom[s] * (0.92 + 0.08 * a)).toFixed(4)})`;
            el.style.filter = `blur(${((1 - a) * 8).toFixed(1)}px) drop-shadow(0 20px 40px rgba(0,0,0,0.45)) drop-shadow(0 0 28px rgba(54,191,246,0.4))`;
          }
        }
        const pAlpha = 1 - 0.72 * imgAlpha[curIdx];
        glow.style.opacity = (0.4 + 0.6 * imgAlpha[curIdx]).toFixed(3);
        glow.style.transform = `scale(${(1 + Math.sin(now * 0.002) * 0.05) * (1 + (Z - 1) * 0.7)})`;

        // ---- canvas
        const unit = Math.max(0.8, Math.min(1.9, S / 400));

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'lighter';

        // dust
        ctx.globalAlpha = 0.3;
        for (let i = 0; i < dust.length; i++) {
          const d = dust[i];
          d.y += dt * d.v;
          if (d.y > 0.75) d.y = -0.75;
          const sz = 7 * unit;
          ctx.drawImage(spCyan, CX + d.x * S * 1.3 - sz / 2, CY + d.y * S * 1.3 - sz / 2, sz, sz);
        }

        // orbit dots
        for (let i = 0; i < orbit.length; i++) {
          const o = orbit[i];
          const dir = o.ring ? -1 : 1;
          const a = o.a + now * 0.0002 * dir * o.s;
          const rx = (o.ring ? 0.68 : 0.58) * S;
          const ry = (o.ring ? 0.46 : 0.38) * S;
          const tilt = o.ring ? 0.35 : -0.25;
          const ex = Math.cos(a) * rx, ey = Math.sin(a) * ry;
          const px = ex * Math.cos(tilt) - ey * Math.sin(tilt);
          const py = ex * Math.sin(tilt) + ey * Math.cos(tilt);
          const front = (Math.sin(a) + 1) / 2;
          const sz = (4 + front * 5) * unit;
          ctx.globalAlpha = 0.25 + front * 0.45;
          ctx.drawImage(o.ring ? spLight : spCyan, CX + px - sz / 2, CY + py - sz / 2, sz, sz);
        }

        // main particles
        for (let i = 0; i < N; i++) {
          const a = from[i], b = to[i];
          let p = (local - delay[i] * MORPH_MS) / (MORPH_MS * 0.55);
          p = p < 0 ? 0 : p > 1 ? 1 : p;
          const e = easeInOut(p);
          const arc = Math.sin(Math.PI * p);
          const jit = Math.sin(now * 0.002 + i * 1.7) * 0.003;

          const dx = b.x - a.x, dy = b.y - a.y;
          let x = a.x + dx * e;
          let y = a.y + dy * e;

          // har particle seedha nahi, halka curve banake aata hai (organic feel)
          x += -dy * cv[i] * 0.35 * arc;
          y += dx * cv[i] * 0.35 * arc;

          if (fx === 'swirl') {
            const rot = (1 - e) * 3.2;
            const cs = Math.cos(rot), sn = Math.sin(rot);
            const rx = x * cs - y * sn;
            const ry = x * sn + y * cs;
            x = rx; y = ry;
          } else if (fx === 'wave') {
            y += Math.sin(e * Math.PI * 2 + b.x * 6) * 0.12 * arc + sw[i][1] * arc * 0.5;
            x += sw[i][0] * arc * 0.4;
          } else if (fx === 'rain') {
            y -= arc * 0.35;
            x += Math.sin(now * 0.004 + i) * 0.015 * arc + sw[i][0] * arc * 0.2;
          } else if (fx === 'burst') {
            x += Math.cos(ang[i]) * arc * 0.42;
            y += Math.sin(ang[i]) * arc * 0.42;
          }

          x = (x + jit) * Z;
          y = (y + jit) * Z;
          const z = a.z + (b.z - a.z) * e;
          const depth = 1 + z * 1.2;
          const d = b.sz * unit * depth * (1 + arc * 0.3) * (0.85 + 0.15 * Z);

          const al = pAlpha * (0.85 + z) * (1 + arc * 0.2);
          ctx.globalAlpha = al < 0.22 ? 0.22 : al > 1 ? 1 : al;
          ctx.drawImage(b.sp, CX + x * S - d / 2, CY + y * S - d / 2, d, d);
        }

        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
      };

      raf = requestAnimationFrame(frame);
    };

    run();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`relative w-full aspect-[5/4] ${className}`}>
      {/* stage: card se bada, taake kuch clip na ho */}
      <div ref={stageRef} className="absolute pointer-events-none" style={{ perspective: '1200px' }}>
        <div ref={floatRef} className="absolute inset-0 will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
          <div
            ref={glowRef}
            className="absolute rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(54,191,246,0.30) 0%, rgba(54,191,246,0.08) 45%, transparent 70%)' }}
          />
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
          <div ref={boxRef} className="absolute">
            {SCENES.map((s, i) => (
              <img
                key={s.src}
                ref={(el) => (imgRefs.current[i] = el)}
                src={s.src}
                alt={s.name}
                draggable={false}
                style={{ opacity: 0 }}
                className="absolute inset-0 w-full h-full object-contain select-none will-change-transform"
              />
            ))}
          </div>
        </div>
      </div>

      {SHOW_LABEL && (
        <div className="absolute left-2 right-2 bottom-0 md:bottom-2 flex items-center justify-between gap-3 pointer-events-none">
          <div className="relative flex items-center gap-3.5 pl-5 pr-7 py-3 md:py-3.5 rounded-full bg-white/10 backdrop-blur-xl border border-[#36bff6]/40 shadow-[0_0_35px_rgba(54,191,246,0.25)] min-w-[230px] md:min-w-[290px]">
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#36bff6] opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#36bff6] shadow-[0_0_12px_#36bff6]" />
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key={cycle}
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.35 }}
                className="flex flex-col leading-tight"
              >
                <span className="text-[11px] md:text-xs font-bold text-[#36bff6] font-['Manrope',sans-serif]">
                  {String(sceneIdx + 1).padStart(2, '0')} / {String(SCENES.length).padStart(2, '0')}
                </span>
                <span className="text-lg md:text-2xl font-extrabold tracking-tight text-white font-['Sora',sans-serif]">
                  {SCENES[sceneIdx].name}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/10">
            {SCENES.map((_, i) => (
              <span
                key={i}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === sceneIdx ? 'w-10 bg-[#36bff6] shadow-[0_0_12px_#36bff6]' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TechEcosystem;