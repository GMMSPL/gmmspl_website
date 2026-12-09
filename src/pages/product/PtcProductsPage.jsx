import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Box,
  Sigma,
  GitBranch,
  BookOpen,
  ListChecks,
  Play,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Mail,
  Layers,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/BrandLogo";

import ptcLogo from "@/assets/logo/ptc/ptc.png";
import creoLogo from "@/assets/logo/ptc/creo.png";
import windchillLogo from "@/assets/logo/ptc/windchill.png";
import arbortextLogo from "@/assets/logo/ptc/arbortext_CMYK_KO-gr.png";
import codebeamerLogo from "@/assets/logo/ptc/codebeamer.png";
import ptcIcon from "@/assets/logo/common/ptc icon.png";


/* lucide-react removed brand icons (Youtube etc.) in newer versions,
   so we define our own small YouTube icon with the same props. */
function Youtube({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  );
}

/* ========================================================================== */
/*  PRODUCT DATA                                                              */
/*                                                                            */
/*  videos[]   → youtubeId = the 11-character id after "watch?v=" of a video  */
/*               on PTC's official YouTube channels. If youtubeId is "" the   */
/*               card links to a YouTube search for that product instead.     */
/*  image      → paste an image you downloaded from ptc.com / PTC brand       */
/*               guide (import it at the top and set image: myImport).        */
/*               Leave null to show the built-in brand panel.                 */
/*  officialUrl→ the product's page on ptc.com ("Learn more" button).         */
/* ========================================================================== */
const PRODUCTS = [
  {
    id: "ptc-creo",
    name: "PTC Creo",
    short: "Creo",
    logo: creoLogo,
    icon: Box,
    tagline: "3D parametric CAD, surfacing & top-down assembly design",
    overview:
      "Creo is PTC's 3D CAD suite for designing complex products. Parametric and direct modeling, advanced surfacing and large-assembly tools sit in one environment, so teams can move from concept to manufacturing-ready models without switching tools.",
    features: [
      "Parametric & direct 3D modeling in one environment",
      "Top-down assembly design with skeleton models",
      "Advanced surfacing, sheet metal & weldments",
      "Simulation, model-based definition (MBD) & additive tools",
      "Associative drawings, BOM and downstream deliverables",
    ],
    gmmspl:
      "GMMSPL helps teams adopt true top-down design and concurrent engineering with Creo, plus training, application support and custom automation.",
    stats: [
      { label: "Category", value: "3D CAD" },
      { label: "Approach", value: "Top-Down" },
      { label: "Outputs", value: "Models · Drawings · BOM" },
    ],
    videos: [
      { youtubeId: "R4Y0HXmgiUk", title: "Creo 3D parametric modeling overview" },
    ],
    searchQuery: "PTC Creo official",
    officialUrl: "https://www.ptc.com/en/products/creo",
    image: null,
  },
  {
    id: "ptc-mathcad",
    name: "PTC Mathcad",
    short: "Mathcad",
    logo: ptcLogo,
    icon: Sigma,
    tagline: "Engineering math software for calculation documentation",
    overview:
      "Mathcad Prime lets engineers solve, analyze, document and share calculations in a live worksheet. Math, units and text sit side by side, so design intent and the numbers behind it stay readable, checkable and reusable.",
    features: [
      "Live math with automatic unit checking",
      "Readable, formatted calculation worksheets",
      "Algebra, calculus, plots & numerical solvers",
      "Convert legacy Mathcad 15 worksheets to Mathcad Prime",
      "Connect calculations to Creo models",
    ],
    gmmspl:
      "GMMSPL supports Mathcad rollout, worksheet migration and training so your calculation know-how is documented and reusable.",
    stats: [
      { label: "Category", value: "Calculations" },
      { label: "Strength", value: "Units + Math" },
      { label: "Integrates", value: "Creo" },
    ],
    videos: [
      { youtubeId: "Ry0jzYFZkJM", title: "Getting started with PTC Mathcad" },
      { youtubeId: "SBtS8gGQDhc", title: "What is Mathcad Prime? An overview" },
      { youtubeId: "Hpm2OANSpH0", title: "What's new in PTC Mathcad Prime 7" },
    ],
    searchQuery: "PTC Mathcad Prime official",
    officialUrl: "https://www.ptc.com/en/products/mathcad",
    image: null,
  },
  {
    id: "ptc-windchill",
    name: "PTC Windchill",
    short: "Windchill",
    logo: windchillLogo,
    icon: GitBranch,
    tagline: "Enterprise PLM, BOM management & version governance",
    overview:
      "Windchill is PTC's enterprise PLM software. It connects product data, processes and people across the lifecycle, giving every team a single, controlled source for CAD data, bills of materials and change.",
    features: [
      "Single source of truth for CAD data & documents",
      "Multi-view BOM management (engineering to manufacturing)",
      "Change & configuration management workflows",
      "Revision control and access governance",
      "Foundation for the digital thread across ERP, MES & service",
    ],
    gmmspl:
      "GMMSPL's PLM team handles implementation, migration, customization and user training for Windchill.",
    stats: [
      { label: "Category", value: "PLM" },
      { label: "Focus", value: "BOM & Change" },
      { label: "Deployment", value: "On-Prem / Cloud" },
    ],
    videos: [{ youtubeId: "", title: "Windchill PLM overview" }],
    searchQuery: "PTC Windchill PLM overview",
    officialUrl: "https://www.ptc.com/en/products/Windchill",
    image: null,
  },
  {
    id: "ptc-arbortext",
    name: "PTC Arbortext",
    short: "Arbortext",
    logo: arbortextLogo,
    icon: BookOpen,
    tagline: "Dynamic technical publications & service documentation",
    overview:
      "Arbortext helps organizations create, manage and publish technical documentation. Structured, reusable content is authored once and delivered across manuals, service information and digital channels in many languages.",
    features: [
      "Structured authoring for manuals & service content",
      "Content reuse to cut writing and translation effort",
      "Multi-channel publishing (print, PDF, web)",
      "Illustration and 3D-based technical graphics",
      "Links documentation to product data from PLM",
    ],
    gmmspl:
      "GMMSPL helps teams set up Arbortext publishing workflows so documentation stays in step with the product.",
    stats: [
      { label: "Category", value: "Tech Pubs" },
      { label: "Method", value: "Structured Content" },
      { label: "Delivery", value: "Print · Web · Service" },
    ],
    videos: [{ youtubeId: "", title: "Arbortext technical publishing" }],
    searchQuery: "PTC Arbortext technical documentation",
    officialUrl: "https://www.ptc.com/en/products/arbortext",
    image: null,
  },
  {
    id: "ptc-codebeamer",
    name: "PTC Codebeamer",
    short: "Codebeamer",
    logo: codebeamerLogo,
    icon: ListChecks,
    tagline: "Application Lifecycle Management (ALM) for product & software engineering",
    overview:
      "Codebeamer is PTC's ALM platform for developing complex products and software. It brings requirements, risks and tests together with traceability, and supports product line engineering for managing variants.",
    features: [
      "Requirements management with end-to-end traceability",
      "Risk management, including hazard analysis and FMEA",
      "Test and quality management",
      "Product line engineering for variants and reuse",
      "Agile, Waterfall and hybrid ways of working, with DevOps integrations",
    ],
    gmmspl:
      "GMMSPL helps teams set up Codebeamer workflows for requirements, risk and test traceability.",
    stats: [
      { label: "Category", value: "ALM" },
      { label: "Focus", value: "Traceability" },
      { label: "Methods", value: "Agile · Waterfall" },
    ],
    videos: [{ youtubeId: "", title: "Codebeamer ALM overview" }],
    searchQuery: "PTC Codebeamer ALM overview",
    officialUrl: "https://www.ptc.com/en/products/codebeamer",
    image: null,
  },
];

const HERO_STATS = [
  { label: "PTC Products", value: 5, suffix: "" },
  { label: "Years as Partner", value: 9, suffix: "+" },
  { label: "Customers Served", value: 650, suffix: "+" },
];

/* ========================================================================== */
/*  SMALL HELPERS                                                             */
/* ========================================================================== */
function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const dur = 1500;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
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

function useSpotlight(color = "rgba(16,185,129,0.14)") {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const background = useMotionTemplate`radial-gradient(340px circle at ${mx}px ${my}px, ${color}, transparent 70%)`;
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  return { background, onMove };
}

/* ========================================================================== */
/*  VIDEO PLAYER – loads YouTube only after click (fast + privacy friendly)   */
/* ========================================================================== */
function VideoPlayer({ product, reduce }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const video = product.videos[active];
  const hasId = Boolean(video.youtubeId);
  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(product.searchQuery)}`;
  const Icon = product.icon;

  const select = (i) => {
    setActive(i);
    setPlaying(false);
    setThumbFailed(false);
  };

  return (
    <div>
      <div className="group relative aspect-video overflow-hidden rounded-xl border border-emerald-500/30 bg-[#05080F] shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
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
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0E1C1A] via-[#0B1218] to-[#060A12]">
                  <Icon className="h-24 w-24 text-emerald-400/20" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/90 via-[#050810]/20 to-transparent" />

              {hasId ? (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label={`Play video: ${video.title}`}
                  className="absolute inset-0 flex items-center justify-center focus:outline-none"
                >
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-[#04110C] shadow-[0_0_40px_rgba(16,185,129,0.6)] transition-transform duration-300 group-hover:scale-110">
                    {!reduce && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full bg-emerald-400"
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
          <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300 backdrop-blur-sm">
            Official PTC
          </span>
        </div>
      </div>

      {/* playlist chips */}
      {product.videos.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {product.videos.map((v, i) => (
            <button
              key={v.youtubeId || i}
              type="button"
              onClick={() => select(i)}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-all ${
                i === active
                  ? "border-emerald-400/70 bg-emerald-500/15 text-emerald-300 shadow-[0_0_14px_rgba(16,185,129,0.25)]"
                  : "border-white/10 text-slate-400 hover:border-emerald-400/40 hover:text-slate-200"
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
        className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:text-emerald-300"
      >
        <Youtube className="h-3.5 w-3.5" /> More {product.short} videos on YouTube
        <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
}

/* ========================================================================== */
/*  IMAGE PANEL – official image if provided, branded panel otherwise         */
/* ========================================================================== */
function ImagePanel({ product, reduce }) {
  const [failed, setFailed] = useState(false);
  const Icon = product.icon;
  const { background, onMove } = useSpotlight();

  return (
    <div
      onMouseMove={onMove}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0A1013] transition-colors duration-300 hover:border-emerald-400/50"
    >
      <motion.div
        aria-hidden="true"
        style={{ background }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {product.image && !failed ? (
        <img
          src={product.image}
          alt={`${product.name} – official PTC image`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-56"
        />
      ) : (
        <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-[#0E1C1A] via-[#0B1218] to-[#070B14] sm:h-56">
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(52,211,153,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.6) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <Icon className="absolute -right-6 -bottom-6 h-44 w-44 text-emerald-400/[0.07]" />
          <motion.div
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex items-center gap-4 rounded-2xl border border-emerald-500/30 bg-[#091210]/90 px-6 py-5 shadow-[0_0_40px_rgba(16,185,129,0.15)]"
          >
            <BrandLogo src={product.logo} alt={`${product.name} logo`} fallbackText={product.name} className="h-12 w-auto max-w-[200px]" />
          </motion.div>
        </div>
      )}
      <div className="relative flex items-center justify-between border-t border-white/10 bg-[#070B10] px-4 py-2.5 font-mono text-[11px] text-slate-400">
        <span>{product.name}</span>
        <span className="text-emerald-400">ptc.com</span>
      </div>
    </div>
  );
}

/* ========================================================================== */
/*  PRODUCT SECTION                                                           */
/* ========================================================================== */
function ProductSection({ product, index, reduce }) {
  const flip = index % 2 === 1;
  const Icon = product.icon;
  const { background, onMove } = useSpotlight("rgba(16,185,129,0.10)");

  return (
    <section
      id={product.id}
      data-ptc-section
      className="relative scroll-mt-40 border-b border-white/10 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* text column */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : flip ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                // 0{index + 1} · {product.short}
              </span>
              <Badge variant="outline" className="border-emerald-400/40 bg-emerald-500/10 font-mono text-[11px] text-emerald-300">
                PTC
              </Badge>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-14 items-center rounded-xl border border-emerald-500/30 bg-[#0C1816]/90 px-4 shadow-[0_0_24px_rgba(16,185,129,0.12)]">
                <BrandLogo src={product.logo} alt={`${product.name} logo`} fallbackText={product.name} className="h-9 w-auto max-w-[170px]" />
              </div>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              {product.name}
            </h2>
            <p className="mt-1 font-display text-base font-semibold text-emerald-300">{product.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{product.overview}</p>

            <ul className="mt-6 space-y-2.5">
              {product.features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.35 }}
                  className="group/li flex items-start gap-2.5 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400 transition-transform group-hover/li:scale-125" />
                  <span>{f}</span>
                </motion.li>
              ))}
            </ul>

            {/* spec chips */}
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {product.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:border-emerald-400/30 hover:bg-emerald-500/10"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{s.label}</div>
                  <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{s.value}</div>
                </div>
              ))}
            </div>

            {/* GMMSPL callout */}
            <div
              onMouseMove={onMove}
              className="group relative mt-6 overflow-hidden rounded-xl border border-emerald-500/25 bg-gradient-to-br from-[#0E1B1A] to-[#0B1218] p-4 transition-colors hover:border-emerald-400/60"
            >
              <motion.div
                aria-hidden="true"
                style={{ background }}
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="relative flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                <p className="text-sm leading-relaxed text-slate-300">
                  <span className="font-semibold text-white">With GMMSPL: </span>
                  {product.gmmspl}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                asChild
                className="group/btn relative overflow-hidden rounded-xl bg-[#FF6B00] px-5 font-semibold text-white shadow-[0_0_22px_rgba(255,107,0,0.35)] hover:bg-[#E05E00] hover:shadow-[0_0_32px_rgba(255,107,0,0.6)]"
              >
                <Link to="/contact" className="flex items-center gap-2">
                  <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover/btn:left-[120%] group-hover/btn:opacity-100" />
                  <Mail className="relative h-4 w-4" />
                  <span className="relative">Request a {product.short} demo</span>
                </Link>
              </Button>
              <a
                href={product.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-emerald-400/60 hover:bg-emerald-500/10 hover:text-emerald-300"
              >
                Official {product.short} page
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* media column */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : flip ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className={`space-y-4 lg:col-span-6 ${flip ? "lg:order-1" : ""}`}
          >
            <div className="relative rounded-2xl p-[1.5px]">
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                {!reduce && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-[100%] opacity-40"
                    style={{
                      backgroundImage:
                        "conic-gradient(from 0deg, transparent 0deg, #10B981 70deg, transparent 140deg, #2DD4BF 230deg, transparent 300deg)",
                    }}
                  />
                )}
              </div>
              <div className="relative space-y-4 rounded-[15px] border border-emerald-500/20 bg-[#0B1218] p-4 sm:p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  <Icon className="h-4 w-4" /> Watch &amp; explore
                </div>
                <VideoPlayer product={product} reduce={reduce} />
                <ImagePanel product={product} reduce={reduce} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/*  DIGITAL THREAD FLOW                                                       */
/* ========================================================================== */
function ThreadFlow({ reduce }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <section ref={ref} className="relative border-b border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">// THE DIGITAL THREAD</span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
          One connected flow, from requirements to release
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Each PTC product covers part of the work. Together they connect calculations, models, product data,
          documentation, requirements and tests.
        </p>

        <div className="relative mt-12">
          {/* connecting line (desktop) */}
          <div className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] bg-white/10 lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] origin-left bg-gradient-to-r from-emerald-400 via-teal-300 to-[#FF6B00] shadow-[0_0_12px_rgba(16,185,129,0.7)] lg:block"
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
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/40 bg-[#0C1816] text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.18)] transition-all duration-300 group-hover:border-emerald-300 group-hover:shadow-[0_0_34px_rgba(16,185,129,0.5)]">
                    <Icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 font-mono text-[11px] font-bold text-[#04110C]">
                      {i + 1}
                    </span>
                  </span>
                  <span className="mt-3 font-display text-sm font-bold text-white transition-colors group-hover:text-emerald-300">
                    {p.short}
                  </span>
                  <span className="mt-1 max-w-[150px] font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {["Design", "Calculate", "Manage", "Document", "Trace"][i]}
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

/* ========================================================================== */
/*  PAGE                                                                      */
/* ========================================================================== */
export default function PtcProductsPage() {
  const reduce = useReducedMotion();
  const location = useLocation();
  const [activeId, setActiveId] = useState(PRODUCTS[0].id);

  // page progress bar
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // hero parallax
  const heroRef = useRef(null);
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const orbY = useTransform(heroP, [0, 1], [0, 120]);

  // open on a hash such as /products/ptc#ptc-windchill
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const id = location.hash.slice(1);
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }, 120);
    return () => clearTimeout(t);
  }, [location.hash, reduce]);

  // scroll-spy for the sticky tab bar
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-ptc-section]"));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id));
      },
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
    <main id="products-ptc" className="relative overflow-x-clip bg-[#090D16] text-slate-100">
      <motion.div
        style={{ scaleX: reduce ? 0 : bar }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-emerald-400 via-teal-300 to-[#FF6B00]"
      />

      {/* ------------------------------ HERO ------------------------------ */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-white/10 pb-16 pt-14 md:pb-24 md:pt-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(52,211,153,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.7) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
          }}
        />
        <motion.div style={{ y: reduce ? 0 : orbY }} className="pointer-events-none absolute -left-24 -top-24">
          <motion.div
            animate={reduce ? undefined : { x: [0, 40, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl"
          />
        </motion.div>
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">// PRODUCTS · PTC</span>
                <Badge variant="outline" className="border-emerald-400/45 bg-emerald-500/15 font-mono text-[11px] text-emerald-300">
                  Flagship Partner
                </Badge>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-5 inline-flex h-14 items-center rounded-xl border border-emerald-500/35 bg-[#0C1816]/90 px-5 shadow-[0_0_30px_rgba(16,185,129,0.15)]"
              >
                <BrandLogo src={ptcLogo} alt="PTC logo" fallbackText="PTC" className="h-10 w-auto max-w-[190px]" />
              </motion.div>

              <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-6xl">
                {["Enterprise", "CAD,", "PLM", "&", "Digital", "Thread", "Suite"].map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: reduce ? 0 : "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className={`inline-block ${
                        i >= 4 ? "bg-gradient-to-r from-emerald-300 via-green-300 to-teal-200 bg-clip-text text-transparent" : ""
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
                Creo, Mathcad, Windchill, Arbortext and Codebeamer — implemented, customized and supported by GMMSPL, an
                authorised PTC partner.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85 }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <a
                  href="#ptc-creo"
                  onClick={goTo("ptc-creo")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#04110C] transition-all hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
                >
                  Explore products <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00]/10 px-5 py-2.5 text-sm font-semibold text-orange-200 transition-all hover:bg-[#FF6B00] hover:text-white hover:shadow-[0_0_28px_rgba(255,107,0,0.5)]"
                >
                  <Mail className="h-4 w-4" /> Talk to GMMSPL
                </Link>
              </motion.div>
            </div>

            {/* hero product mosaic */}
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
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#0E1B1A] via-[#111827] to-[#0B1218] p-4 transition-all duration-300 hover:border-emerald-400/70 hover:shadow-[0_16px_40px_rgba(16,185,129,0.2)] ${
                        i === 0 ? "col-span-2" : ""
                      }`}
                    >
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-emerald-400 to-teal-300 transition-transform duration-300 group-hover:scale-x-100" />
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">0{i + 1}</span>
                        <Icon className="h-5 w-5 text-emerald-400 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125" />
                      </div>
                      <div className="mt-3">
                        <div className="font-display text-lg font-bold text-white transition-colors group-hover:text-emerald-300">
                          {p.name}
                        </div>
                        <div className="mt-0.5 line-clamp-2 text-xs text-slate-400">{p.tagline}</div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* hero stats */}
          <div className="mt-14 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90">
            {HERO_STATS.map((s, i) => (
              <div
                key={s.label}
                className="group relative border-r border-white/10 p-5 transition-colors last:border-r-0 hover:bg-white/[0.04] sm:p-7"
              >
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-emerald-400 to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
                <div className={`font-display text-2xl font-bold sm:text-4xl ${i === 1 ? "text-[#FF6B00]" : "text-emerald-400"}`}>
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------ STICKY PRODUCT TABS ------------------------ */}
      <div className="sticky top-[76px] z-30 border-b border-white/10 bg-[#090D16]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex min-w-max items-center gap-1 py-2.5" aria-label="PTC products">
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
                      layoutId="ptc-tab-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-emerald-400/50 bg-emerald-500/15 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                    />
                  )}
                  <Icon className={`relative h-4 w-4 ${isActive ? "text-emerald-400" : ""}`} />
                  <span className="relative">{p.short}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* --------------------------- PRODUCT SECTIONS --------------------------- */}
      {PRODUCTS.map((p, i) => (
        <ProductSection key={p.id} product={p} index={i} reduce={reduce} />
      ))}

      <ThreadFlow reduce={reduce} />

      {/* ------------------------------- CTA ------------------------------- */}
      <section className="relative py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-[#0E1B1A] via-[#111827] to-[#160E0A] p-8 text-center transition-all duration-300 hover:border-emerald-400/60 hover:shadow-[0_0_60px_rgba(16,185,129,0.18)] sm:p-12"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-400 via-teal-300 to-[#FF6B00]" />
            <Layers className="mx-auto h-8 w-8 text-emerald-400" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">
              Find the right PTC setup for your team
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
              Tell us about your design, PLM or documentation challenges and we'll recommend, implement and support the
              right mix of PTC products.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)]"
              >
                <Mail className="h-4 w-4" /> Contact Us
              </Link>
              <a
                href="https://www.ptc.com/en/brand-guide/downloads"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-emerald-400/60 hover:text-emerald-300"
              >
                PTC brand assets <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}