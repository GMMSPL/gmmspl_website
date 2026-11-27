import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  Cog,
  Disc3,
  Settings2,
  Waves,
  Layers,
  Play,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Mail,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BrandLogo } from "@/components/ui/BrandLogo";

/* Put the MESYS logo (download from mesys.ch) at this path, or change it. */
import mesysLogo from "@/assets/logo/mesys/mesys.png";

/* ========================================================================== */
/*  THEME – matched to BricsCAD dark style                                    */
/* ========================================================================== */
const T = {
  bg: "bg-[#090D16]",
  accent: "#4EA8FF",
  accentSoft: "text-[#4EA8FF]",
  accentBorder: "border-[#1E78C8]/40",
  accentBg: "bg-[#1E78C8]/15",
};

/* Logo on a small white chip */
function Logo({ className = "h-12" }) {
  return (
    <span className="inline-block overflow-hidden rounded-md bg-white leading-[0] shadow-[0_0_30px_rgba(30,120,200,0.25)]">
      <BrandLogo
        src={mesysLogo}
        alt="MESYS logo"
        fallbackText="MESYS"
        className={`${className} w-auto max-w-[240px] object-contain`}
      />
    </span>
  );
}

function Youtube({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  );
}

/* ========================================================================== */
/*  PRODUCT DATA – unchanged                                                  */
/* ========================================================================== */
const PRODUCTS = [
  {
    id: "mesys-shaft",
    name: "MESYS Shaft Calculation",
    short: "Shaft",
    icon: Waves,
    tagline: "Deflection, stress & natural frequencies of shafts and shaft systems",
    overview:
      "MESYS Shaft Calculation computes deflections, internal forces, bearing loads and natural frequencies for one or several connected shafts. Rolling bearings enter as non-linear stiffness, so statically indeterminate systems are solved realistically.",
    features: [
      "Import shaft geometry from 2D DXF or 3D STEP files",
      "Shaft strength according to DIN 743 (2012)",
      "Modal analysis with gyroscopic effect & Campbell diagram",
      "Load spectra and shaft speed constraints",
      "Rolling bearing calculation fully integrated",
    ],
    gmmspl:
      "GMMSPL supports installation, model setup, training and report templates so your shaft calculations are consistent and repeatable.",
    stats: [
      { label: "Category", value: "Shaft Analysis" },
      { label: "Standard", value: "DIN 743" },
      { label: "Results", value: "Forces · Stress · Modes" },
    ],
    videos: [{ youtubeId: "", title: "MESYS shaft calculation overview" }],
    searchQuery: "MESYS shaft calculation",
    officialUrl: "https://www.mesys.ch/",
    image: null,
  },
  {
    id: "mesys-bearing",
    name: "MESYS Rolling Bearing Calculation",
    short: "Bearing",
    icon: Disc3,
    tagline: "Load distribution, stiffness & life per ISO/TS 16281",
    overview:
      "The bearing module calculates the load distribution inside the bearing, including operating clearance, tilting and moment loads. It gives modified reference life per ISO/TS 16281 and the non-linear stiffness used by the shaft calculation.",
    features: [
      "Ball, roller, needle and three-point bearings",
      "Operating clearance, tilting & moment load effects",
      "Bearing life per ISO/TS 16281, with databases of bearings",
      "Track rollers with elastic outer ring",
      "Wheel bearings, turntables and slewing rings",
    ],
    gmmspl:
      "GMMSPL helps select, verify and compare bearing arrangements, and trains your team to read stiffness and life results.",
    stats: [
      { label: "Category", value: "Bearings" },
      { label: "Standard", value: "ISO/TS 16281" },
      { label: "Output", value: "Life · Stiffness" },
    ],
    videos: [{ youtubeId: "", title: "MESYS rolling bearing calculation" }],
    searchQuery: "MESYS rolling bearing calculation",
    officialUrl: "https://www.mesys.ch/",
    image: null,
  },
  {
    id: "mesys-gear",
    name: "MESYS Gear Calculation",
    short: "Gear",
    icon: Cog,
    tagline: "Cylindrical gear pairs connected to real shaft deflections",
    overview:
      "Gears are connected to the shaft model, so mesh loads, shaft deflection and bearing reactions influence each other. Gear parameters can be edited in the gear calculation and are read back into the shaft system.",
    features: [
      "Cylindrical gear pairs inside shaft systems",
      "Gear data exchange between shaft and gear calculation",
      "Planetary stages with centrifugal forces on planet shafts",
      "Shaft deflection included in mesh load analysis",
      "Interfaces to external gear calculation tools",
    ],
    gmmspl: "GMMSPL guides gearbox teams from first model to a verified gear, shaft and bearing system.",
    stats: [
      { label: "Category", value: "Gears" },
      { label: "Type", value: "Cylindrical · Planetary" },
      { label: "Links", value: "Shaft + Bearing" },
    ],
    videos: [{ youtubeId: "", title: "MESYS gear and planetary tutorial" }],
    searchQuery: "MESYS gear calculation planetary",
    officialUrl: "https://www.mesys.ch/",
    image: null,
  },
  {
    id: "mesys-system",
    name: "MESYS Shaft System",
    short: "System",
    icon: Layers,
    tagline: "Gearboxes with multiple shafts, planets and 3D elastic housings",
    overview:
      "The shaft system extension models complete gearboxes: several shafts connected by bearings and gear pairs, with optional 3D elastic parts such as housings and planet carriers for realistic stiffness.",
    features: [
      "Multiple shafts connected by bearings and gears",
      "3D elastic housings and planet carriers",
      "Tilting of planets and global torsional stiffness",
      "Shaft speeds from given constraints",
      "PDF reports and graphical result views",
    ],
    gmmspl: "GMMSPL builds complete gearbox models with you and sets up templates for recurring design checks.",
    stats: [
      { label: "Category", value: "Gearbox" },
      { label: "Scope", value: "Multi-Shaft" },
      { label: "Housing", value: "3D Elastic" },
    ],
    videos: [{ youtubeId: "", title: "MESYS shaft system tutorial" }],
    searchQuery: "MESYS shaft system gearbox",
    officialUrl: "https://www.mesys.ch/",
    image: null,
  },
  {
    id: "mesys-ballscrew",
    name: "MESYS Ballscrew Calculation",
    short: "Ballscrew",
    icon: Settings2,
    tagline: "Ballscrew load distribution, stiffness & life",
    overview:
      "The ballscrew calculation is integrated in the shaft calculation, so drives with ball screws are analysed together with shafts and supporting bearings.",
    features: [
      "Fully integrated in the shaft calculation",
      "Load distribution and stiffness of the nut",
      "Life calculation under varying loads",
      "Combined with support bearing analysis",
      "Reports for documentation",
    ],
    gmmspl: "GMMSPL helps size linear drives and check their stiffness and life before prototyping.",
    stats: [
      { label: "Category", value: "Linear Drive" },
      { label: "Use", value: "Stiffness · Life" },
      { label: "Part of", value: "Shaft Calc" },
    ],
    videos: [{ youtubeId: "", title: "MESYS ballscrew calculation" }],
    searchQuery: "MESYS ballscrew calculation",
    officialUrl: "https://www.mesys.ch/",
    image: null,
  },
];

const HERO_STATS = [
  { label: "MESYS Modules", value: 5, suffix: "" },
  { label: "Years as Partner", value: 9, suffix: "+" },
  { label: "Customers Served", value: 650, suffix: "+" },
];

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1500);
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/* Video: YouTube loads only after click */
function VideoPlayer({ product, reduce }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  const video = product.videos[active];
  const hasId = Boolean(video.youtubeId);
  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(product.searchQuery)}`;
  const Icon = product.icon;

  return (
    <div>
      <div className="group relative aspect-video overflow-hidden rounded-xl border border-[#1E78C8]/40 bg-[#04080F] shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
        <AnimatePresence mode="wait">
          {hasId && playing ? (
            <motion.iframe
              key={video.youtubeId}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <motion.div
              key={`poster-${active}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
            >
              {hasId && !thumbFailed ? (
                <img
                  src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                  alt={video.title}
                  loading="lazy"
                  onError={() => setThumbFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0A1626] via-[#0B1220] to-[#060A12]">
                  <Icon className="h-24 w-24 text-[#4EA8FF]/20" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/90 via-[#050810]/25 to-transparent" />
              {hasId ? (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label={`Play video: ${video.title}`}
                  className="absolute inset-0 flex items-center justify-center focus:outline-none"
                >
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#1E78C8] text-white shadow-[0_0_40px_rgba(30,120,200,0.7)] transition-transform duration-300 group-hover:scale-110">
                    {!reduce && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full bg-[#4EA8FF]"
                      />
                    )}
                    <Play className="relative h-7 w-7 translate-x-0.5 fill-current" />
                  </span>
                </button>
              ) : (
                <a
                  href={searchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center focus:outline-none"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-[0_0_30px_rgba(220,38,38,0.5)] transition-transform duration-300 group-hover:scale-110">
                    <Youtube className="h-7 w-7" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-200">
                    Watch {product.short} videos on YouTube
                  </span>
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between">
          <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-sm">
            {video.title}
          </span>
          <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#4EA8FF] backdrop-blur-sm">
            Official MESYS
          </span>
        </div>
      </div>

      {product.videos.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {product.videos.map((v, i) => (
            <button
              key={v.youtubeId || i}
              type="button"
              onClick={() => {
                setActive(i);
                setPlaying(false);
                setThumbFailed(false);
              }}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-all ${
                i === active
                  ? "border-[#4EA8FF]/70 bg-[#1E78C8]/20 text-[#4EA8FF] shadow-[0_0_14px_rgba(30,120,200,0.3)]"
                  : "border-white/10 text-slate-400 hover:border-[#4EA8FF]/40 hover:text-slate-200"
              }`}
            >
              {i + 1}. {v.title}
            </button>
          ))}
        </div>
      )}

      <a
        href={searchUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:text-[#4EA8FF]"
      >
        <Youtube className="h-3.5 w-3.5" /> More {product.short} videos on YouTube{" "}
        <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
}

function ImagePanel({ product, reduce }) {
  const [failed, setFailed] = useState(false);
  const Icon = product.icon;
  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0A1013] transition-colors duration-300 hover:border-[#4EA8FF]/50">
      {product.image && !failed ? (
        <img
          src={product.image}
          alt={`${product.name} – official MESYS image`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-56"
        />
      ) : (
        <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1626] via-[#0B1220] to-[#070B14] sm:h-56">
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(78,168,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(78,168,255,.6) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <Icon className="absolute -right-6 -bottom-6 h-44 w-44 text-[#4EA8FF]/[0.07]" />
          <motion.div
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <Logo className="h-14" />
          </motion.div>
        </div>
      )}
      <div className="flex items-center justify-between border-t border-white/10 bg-[#070B10] px-4 py-2.5 font-mono text-[11px] text-slate-400">
        <span>{product.name}</span>
        <span className="text-[#4EA8FF]">mesys.ch</span>
      </div>
    </div>
  );
}

function ProductSection({ product, index, reduce }) {
  const flip = index % 2 === 1;
  const Icon = product.icon;
  return (
    <section
      id={product.id}
      data-mesys-section
      className="relative scroll-mt-40 border-b border-white/10 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : flip ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4EA8FF]">
                // 0{index + 1} · {product.short}
              </span>
              <Badge
                variant="outline"
                className="border-[#1E78C8]/50 bg-[#1E78C8]/15 font-mono text-[11px] text-blue-300"
              >
                MESYS
              </Badge>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              {product.name}
            </h2>
            <p className="mt-1 font-display text-base font-semibold text-[#4EA8FF]">{product.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{product.overview}</p>

            <ul className="mt-6 space-y-2.5">
              {product.features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.35 }}
                  className="flex items-start gap-2.5 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4EA8FF]" />
                  <span>{f}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {product.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:border-[#1E78C8]/50 hover:bg-[#1E78C8]/10"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{s.label}</div>
                  <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{s.value}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#1E78C8]/30 bg-gradient-to-br from-[#0A1626] to-[#0B1218] p-4 transition-colors hover:border-[#4EA8FF]/60">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                <p className="text-sm leading-relaxed text-slate-300">
                  <span className="font-semibold text-white">With GMMSPL: </span>
                  {product.gmmspl}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_22px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_32px_rgba(255,107,0,0.6)]"
              >
                <Mail className="h-4 w-4" /> Request a {product.short} demo
              </Link>
              <a
                href={product.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-[#4EA8FF]/60 hover:bg-[#1E78C8]/10 hover:text-[#4EA8FF]"
              >
                Official MESYS page <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : flip ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className={`space-y-4 lg:col-span-6 ${flip ? "lg:order-1" : ""}`}
          >
            <div className="space-y-4 rounded-2xl border border-[#1E78C8]/25 bg-[#0B1218] p-4 sm:p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#4EA8FF]">
                <Icon className="h-4 w-4" /> Watch &amp; explore
              </div>
              <VideoPlayer product={product} reduce={reduce} />
              <ImagePanel product={product} reduce={reduce} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ThreadFlow({ reduce }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const steps = ["Shaft", "Bearing", "Gear", "System", "Drive"];
  return (
    <section ref={ref} className="border-b border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4EA8FF]">
          // ONE CONNECTED MODEL
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
          Shafts, bearings and gears calculated together
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Bearing stiffness feeds the shaft model, shaft deflection feeds the gear mesh, and loads flow back, giving a
          realistic picture of the whole drive train.
        </p>
        <div className="relative mt-12">
          <div className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] bg-white/10 lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] origin-left bg-gradient-to-r from-[#1E78C8] via-[#4EA8FF] to-[#FF6B00] lg:block"
          />
          <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {PRODUCTS.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.a
                  key={p.id}
                  href={`#${p.id}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.18 }}
                  whileHover={reduce ? undefined : { y: -6 }}
                  className="group flex flex-col items-center text-center"
                >
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#1E78C8]/40 bg-[#08121C] text-[#4EA8FF] transition-all duration-300 group-hover:border-[#4EA8FF] group-hover:shadow-[0_0_34px_rgba(30,120,200,0.5)]">
                    <Icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#1E78C8] font-mono text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <span className="mt-3 font-display text-sm font-bold text-white group-hover:text-[#4EA8FF]">
                    {p.short}
                  </span>
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {steps[i]}
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function MesysProductsPage() {
  const reduce = useReducedMotion();
  const location = useLocation();
  const [activeId, setActiveId] = useState(PRODUCTS[0].id);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const t = setTimeout(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
      });
    }, 120);
    return () => clearTimeout(t);
  }, [location.hash, reduce]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-mesys-section]"));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <main id="products-mesys" className="relative overflow-x-clip bg-[#090D16] text-slate-100">
      {/* Progress bar – same as BricsCAD */}
      <motion.div
        style={{ scaleX: reduce ? 0 : bar }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#1E78C8] via-[#4EA8FF] to-[#FF6B00]"
      />

      {/* ======================== HERO ======================== */}
      <section className="relative overflow-hidden border-b border-white/10 pb-16 pt-14 md:pb-24 md:pt-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(78,168,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(78,168,255,.7) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
          }}
        />
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#1E78C8]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4EA8FF]">
                  // PRODUCTS · MESYS
                </span>
                <Badge
                  variant="outline"
                  className="border-[#1E78C8]/50 bg-[#1E78C8]/15 font-mono text-[11px] text-blue-300"
                >
                  Partner Software
                </Badge>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-5"
              >
                <Logo className="h-14" />
              </motion.div>

              <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-6xl">
                {["Shaft,", "Bearing", "&", "Gear", "Calculation", "Software"].map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: reduce ? 0 : "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className={`inline-block ${
                        i >= 3
                          ? "bg-gradient-to-r from-[#4EA8FF] via-[#7CC4FF] to-[#00D2FF] bg-clip-text text-transparent"
                          : ""
                      }`}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                Accurate load distribution, stiffness, life and strength for drive trains — MESYS software supplied,
                trained and supported by GMMSPL.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85 }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <a
                  href="#mesys-shaft"
                  onClick={goTo("mesys-shaft")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E78C8] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#2B8BE0] hover:shadow-[0_0_30px_rgba(30,120,200,0.6)]"
                >
                  Explore modules <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00]/10 px-5 py-2.5 text-sm font-semibold text-orange-200 transition-all hover:bg-[#FF6B00] hover:text-white hover:shadow-[0_0_28px_rgba(255,107,0,0.5)]"
                >
                  <Mail className="h-4 w-4" /> Talk to GMMSPL
                </Link>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {PRODUCTS.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <motion.a
                      key={p.id}
                      href={`#${p.id}`}
                      onClick={goTo(p.id)}
                      initial={{ opacity: 0, y: 28, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                      whileHover={reduce ? undefined : { y: -6, scale: 1.03 }}
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#1E78C8]/30 bg-gradient-to-br from-[#0A1626] via-[#111827] to-[#0B1218] p-4 transition-all duration-300 hover:border-[#4EA8FF]/70 hover:shadow-[0_16px_40px_rgba(30,120,200,0.25)] ${
                        i === 0 ? "col-span-2" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#4EA8FF]">
                          0{i + 1}
                        </span>
                        <Icon className="h-5 w-5 text-[#4EA8FF] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125" />
                      </div>
                      <div className="mt-3">
                        <div className="font-display text-lg font-bold text-white group-hover:text-[#4EA8FF]">
                          {p.short}
                        </div>
                        <div className="mt-0.5 line-clamp-2 text-xs text-slate-400">{p.tagline}</div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90">
            {HERO_STATS.map((s, i) => (
              <div
                key={s.label}
                className="group relative border-r border-white/10 p-5 transition-colors last:border-r-0 hover:bg-white/[0.04] sm:p-7"
              >
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#1E78C8] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
                <div
                  className={`font-display text-2xl font-bold sm:text-4xl ${
                    i === 1 ? "text-[#FF6B00]" : "text-[#4EA8FF]"
                  }`}
                >
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:text-xs">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== STICKY TABS ======================== */}
      <div className="sticky top-[76px] z-30 border-b border-white/10 bg-[#090D16]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex min-w-max items-center gap-1 py-2.5" aria-label="MESYS modules">
            {PRODUCTS.map((p) => {
              const Icon = p.icon;
              const isActive = activeId === p.id;
              return (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  onClick={goTo(p.id)}
                  className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mesys-tab-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-[#4EA8FF]/50 bg-[#1E78C8]/20 shadow-[0_0_20px_rgba(30,120,200,0.3)]"
                    />
                  )}
                  <Icon className={`relative h-4 w-4 ${isActive ? "text-[#4EA8FF]" : ""}`} />
                  <span className="relative">{p.short}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ======================== PRODUCT SECTIONS ======================== */}
      {PRODUCTS.map((p, i) => (
        <ProductSection key={p.id} product={p} index={i} reduce={reduce} />
      ))}

      <ThreadFlow reduce={reduce} />

      {/* ======================== CTA ======================== */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-[#1E78C8]/35 bg-gradient-to-br from-[#0A1626] via-[#111827] to-[#160E0A] p-8 text-center transition-all duration-300 hover:border-[#4EA8FF]/70 hover:shadow-[0_0_60px_rgba(30,120,200,0.22)] sm:p-12"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#1E78C8] via-[#4EA8FF] to-[#FF6B00]" />
            <Layers className="mx-auto h-8 w-8 text-[#4EA8FF]" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">
              Get the right MESYS setup for your drive train
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
              Tell us about your shafts, bearings and gearboxes and we'll recommend, train and support the right MESYS
              modules.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)]"
              >
                <Mail className="h-4 w-4" /> Contact Us
              </Link>
              <a
                href="https://www.mesys.ch/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#4EA8FF]/60 hover:text-[#4EA8FF]"
              >
                Visit mesys.ch <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}