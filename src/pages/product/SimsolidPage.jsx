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
  Activity,
  Link2,
  SlidersHorizontal,
  FileInput,
  BarChart3,
  ScanLine,
  Boxes,
  Timer,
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

import altairLogo from "@/assets/logo/common/Altair.png";

/* ========================================================================== */
/*  THEME – Altair blue                                                       */
/*  #0088CE (brand blue) · #38BDF8 (accent) · #00D2FF (cyan) · #FF6B00 (CTA)  */
/* ========================================================================== */

/* Logo on a small white chip (readable on the dark background) */
function Logo({ className = "h-12" }) {
  return (
    <span className="inline-block overflow-hidden rounded-md bg-white leading-[0] shadow-[0_0_30px_rgba(0,136,206,0.3)]">
      <BrandLogo
        src={altairLogo}
        alt="Altair logo"
        fallbackText="Altair"
        className={`${className} w-auto max-w-[240px] object-contain p-1`}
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
/*  DATA – text from the official Siemens Simcenter Simsolid page             */
/*                                                                            */
/*  videos[].youtubeId → 11 characters after "watch?v=" of a video on        */
/*  Siemens' official YouTube channel. Leave "" to link to a YouTube search.  */
/*  image → import a licensed image and set image: myImport. null = brand     */
/*  panel with the feature chips.                                             */
/* ========================================================================== */
const OFFICIAL_URL =
  "https://www.siemens.com/en-us/products/simcenter/mechanical-simulation/simsolid/";

const PRODUCTS = [
  {
    id: "simsolid-analysis",
    name: "Full Range of Analysis Types",
    short: "Analysis",
    icon: Activity,
    tagline: "Structural Linear and nonlinear statics, thermal, modal, fatigue and dynamics",
    overview:
      "Simcenter Simsolid offers structural linear and nonlinear statics, thermal analysis, modal analysis, fatigue analysis and stress linearization. It also supports dynamic analysis simulations, enabling fast and comprehensive structural evaluation.",
    features: [
      "Structural Linear and nonlinear statics",
      "Thermal, modal and fatigue analysis",
      "Stress linearization",
      "Dynamic: time, frequency and global-local",
      "Buckling, composites, squeak and rattle",
      "Thermal stress and random response",
    ],
    chips: ["Statics", "Thermal", "Modal", "Fatigue", "Buckling", "Composites", "Random response"],
    gmmspl:
      "GMMSPL helps your team pick the right analysis type for each design question and get productive with Simsolid quickly.",
    stats: [
      { label: "Category", value: "Structural" },
      { label: "Statics", value: "Linear + Nonlinear" },
      { label: "Also", value: "Thermal · Fatigue" },
    ],
    videos: [
      { youtubeId: "", title: "Simcenter Simsolid overview" },
      { youtubeId: "", title: "Simsolid analysis types" },
    ],
    searchQuery: "Simcenter Simsolid overview",
    officialUrl: OFFICIAL_URL,
    image: null,
  },
  {
    id: "simsolid-connections",
    name: "Connections & Materials Library",
    short: "Connections",
    icon: Link2,
    tagline: "Contacts, fasteners and a wide range of material types",
    overview:
      "Supports bonded, sliding and separating contacts with friction, along with bolts, virtual connectors, welds, rivets, adhesives, joints and bushings. Simsolid also handles a wide range of material types.",
    features: [
      "Bonded, sliding and separating contacts with friction",
      "Bolts, welds, rivets and adhesives",
      "Virtual connectors, joints and bushings",
      "Isotropic and orthotropic materials",
      "Elasto-plastic and rigid materials",
      "Gas and liquid bodies",
    ],
    chips: ["Bolts", "Welds", "Rivets", "Adhesives", "Bushings", "Isotropic", "Orthotropic", "Elasto-plastic"],
    gmmspl:
      "GMMSPL supports model setup, training and best practices so your assemblies are connected the way they are built.",
    stats: [
      { label: "Category", value: "Assemblies" },
      { label: "Contacts", value: "Bonded · Sliding" },
      { label: "Fasteners", value: "Bolts · Welds" },
    ],
    videos: [{ youtubeId: "", title: "Simsolid contacts and connections" }],
    searchQuery: "Simcenter Simsolid connections contacts bolts",
    officialUrl: OFFICIAL_URL,
    image: null,
  },
  {
    id: "simsolid-boundary",
    name: "Boundary Conditions",
    short: "Loads",
    icon: SlidersHorizontal,
    tagline: "Simulate how a design interacts with its environment",
    overview:
      "Apply a wide variety of loads and constraints to see how a design behaves, from simple supports to bolt tightening, hydrostatic loads and remote loads.",
    features: [
      "Immovable, sliding and hinge supports",
      "Force, pressure and gravity loads",
      "Thermal and inertial loads, inertia relief",
      "Bolt/nut tightening and hydrostatic loads",
      "Bearing, volumetric expansion and shrinkage",
      "Distributed and remote mass and remote loads",
    ],
    chips: ["Force", "Pressure", "Gravity", "Thermal", "Inertia relief", "Bolt tightening", "Hydrostatic", "Remote loads"],
    gmmspl:
      "GMMSPL helps translate real operating conditions into correct loads and constraints.",
    stats: [
      { label: "Category", value: "Loads" },
      { label: "Supports", value: "Fixed · Hinge" },
      { label: "Special", value: "Bolt · Hydrostatic" },
    ],
    videos: [{ youtubeId: "", title: "Simsolid loads and constraints" }],
    searchQuery: "Simcenter Simsolid boundary conditions loads",
    officialUrl: OFFICIAL_URL,
    image: null,
  },
  {
    id: "simsolid-cad",
    name: "Open to All Major CAD Systems",
    short: "CAD",
    icon: FileInput,
    tagline: "Direct CAD and PLM file support, with no import/export step",
    overview:
      "Supports all major CAD and PLM file formats without the need to import or export files. It also offers direct integration with Onshape and Teamcenter for seamless data access.",
    features: [
      "Reads CATIA, NX, PTC Creo, Inventor and SOLIDWORKS",
      "Fusion 360, JT, STEP, VDA and Parasolid",
      "ACIS, PLMXML, CGR and STL formats",
      "No import/export step needed",
      "Direct integration with Onshape and Teamcenter",
    ],
    chips: ["CATIA", "NX", "PTC Creo", "Inventor", "Fusion 360", "SOLIDWORKS", "JT", "STEP", "VDA", "Parasolid", "ACIS", "PLMXML", "CGR", "STL"],
    gmmspl:
      "GMMSPL helps you connect Simsolid to the CAD you already use, including PTC Creo, so analysis starts from your own models.",
    stats: [
      { label: "Category", value: "Interoperability" },
      { label: "Formats", value: "14 CAD / PLM" },
      { label: "Direct", value: "Onshape · Teamcenter" },
    ],
    videos: [{ youtubeId: "", title: "Simsolid CAD interoperability" }],
    searchQuery: "Simcenter Simsolid CAD import Creo SOLIDWORKS",
    officialUrl: OFFICIAL_URL,
    image: null,
  },
  {
    id: "simsolid-results",
    name: "Output Data & Visualizations",
    short: "Results",
    icon: BarChart3,
    tagline: "Stress, strain, displacement, safety factors and mode shapes",
    overview:
      "View many result types with contour plots, animations, XY plots and probes, with detailed data on stress, strain, displacement, safety factors, modal frequencies, mode shapes and participation factors.",
    features: [
      "Contour plots, animations, XY plots and probes",
      "Stress, strain and displacement data",
      "Safety factors, modal frequencies and mode shapes",
      "Participation factors",
      "Results on datum planes or cut sections",
      "Superposition and envelope of multiple load cases",
    ],
    chips: ["Contour plots", "Animations", "XY plots", "Probes", "Safety factor", "Mode shapes", "Cut sections", "Load-case envelope"],
    gmmspl:
      "GMMSPL trains your engineers to read results confidently and turn them into design decisions and reports.",
    stats: [
      { label: "Category", value: "Post-processing" },
      { label: "Plots", value: "Contour · XY" },
      { label: "Cases", value: "Superposition" },
    ],
    videos: [{ youtubeId: "", title: "Simsolid results and visualization" }],
    searchQuery: "Simcenter Simsolid results stress safety factor",
    officialUrl: OFFICIAL_URL,
    image: null,
  },
];

const WHY = [
  {
    icon: ScanLine,
    title: "Eliminate prep work and focus on analysis",
    text: "Streamline your workflow by eliminating the need for geometry simplification and meshing, two of the most time-consuming and error-prone steps in traditional structural analysis.",
  },
  {
    icon: Boxes,
    title: "Analyze large, complex assemblies with ease",
    text: "Designed for speed and scalability, Simsolid handles complex parts and large assemblies efficiently, including rough contact surfaces, gaps or overlapping geometry.",
  },
  {
    icon: Timer,
    title: "Get results in minutes to seconds",
    text: "Accurate results in seconds to minutes on a standard PC. Quickly compare multiple design scenarios across a wide range of industries.",
  },
];

const HERO_STATS = [
  { label: "Meshing Steps Needed", value: 0, suffix: "" },
  { label: "Slow Steps Removed", value: 2, suffix: "" },
  { label: "CAD / PLM Formats", value: 14, suffix: "" },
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
      <div className="group relative aspect-video overflow-hidden rounded-xl border border-[#0088CE]/40 bg-[#04080F] shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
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
                  <Icon className="h-24 w-24 text-[#38BDF8]/20" />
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
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#0088CE] text-white shadow-[0_0_40px_rgba(0,136,206,0.7)] transition-transform duration-300 group-hover:scale-110">
                    {!reduce && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full bg-[#38BDF8]"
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
                  <span className="px-4 font-mono text-xs uppercase tracking-wider text-slate-200">
                    Watch Simsolid {product.short} videos on YouTube
                  </span>
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
          <span className="truncate rounded-md bg-black/60 px-2 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-sm">
            {video.title}
          </span>
          <span className="shrink-0 rounded-md bg-black/60 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#38BDF8] backdrop-blur-sm">
            Official Siemens
          </span>
        </div>
      </div>

      {product.videos.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {product.videos.map((v, i) => (
            <button
              key={v.title}
              type="button"
              onClick={() => {
                setActive(i);
                setPlaying(false);
                setThumbFailed(false);
              }}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-all ${
                i === active
                  ? "border-[#38BDF8]/70 bg-[#0088CE]/20 text-[#38BDF8] shadow-[0_0_14px_rgba(0,136,206,0.3)]"
                  : "border-white/10 text-slate-400 hover:border-[#38BDF8]/40 hover:text-slate-200"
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
        className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:text-[#38BDF8]"
      >
        <Youtube className="h-3.5 w-3.5" /> More Simsolid videos on YouTube{" "}
        <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
}

/* Image panel – official image if provided, otherwise logo + feature chips */
function ImagePanel({ product, reduce }) {
  const [failed, setFailed] = useState(false);
  const Icon = product.icon;
  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0A1013] transition-colors duration-300 hover:border-[#38BDF8]/50">
      {product.image && !failed ? (
        <img
          src={product.image}
          alt={`${product.name} – Simcenter Simsolid`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-56"
        />
      ) : (
        <div className="relative flex min-h-[12rem] flex-col items-center justify-center gap-4 overflow-hidden bg-gradient-to-br from-[#0A1626] via-[#0B1220] to-[#070B14] p-5 sm:min-h-[14rem]">
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(56,189,248,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,.6) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <Icon className="absolute -right-6 -bottom-6 h-44 w-44 text-[#38BDF8]/[0.07]" />
          <motion.div
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <Logo className="h-12" />
          </motion.div>
          <div className="relative flex flex-wrap justify-center gap-1.5">
            {product.chips.map((c) => (
              <span
                key={c}
                className="rounded-full border border-[#0088CE]/30 bg-[#0088CE]/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-200 transition-colors hover:border-[#38BDF8]/70 hover:bg-[#0088CE]/25"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="flex items-center justify-between border-t border-white/10 bg-[#070B10] px-4 py-2.5 font-mono text-[11px] text-slate-400">
        <span className="truncate">{product.name}</span>
        <span className="shrink-0 text-[#38BDF8]">siemens.com</span>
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
      data-simsolid-section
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
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                // 0{index + 1} · {product.short}
              </span>
              <Badge
                variant="outline"
                className="border-[#0088CE]/50 bg-[#0088CE]/15 font-mono text-[11px] text-sky-300"
              >
                Simsolid
              </Badge>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              {product.name}
            </h2>
            <p className="mt-1 font-display text-base font-semibold text-[#38BDF8]">{product.tagline}</p>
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
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{f}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {product.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:border-[#0088CE]/50 hover:bg-[#0088CE]/10"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{s.label}</div>
                  <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{s.value}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#0088CE]/30 bg-gradient-to-br from-[#0A1626] to-[#0B1218] p-4 transition-colors hover:border-[#38BDF8]/60">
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
                <Mail className="h-4 w-4" /> Request a Simsolid demo
              </Link>
              <a
                href={product.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-[#38BDF8]/60 hover:bg-[#0088CE]/10 hover:text-[#38BDF8]"
              >
                Official Simsolid page <ArrowUpRight className="h-4 w-4" />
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
            <div className="space-y-4 rounded-2xl border border-[#0088CE]/25 bg-[#0B1218] p-4 sm:p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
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

/* Why Simsolid – three official benefit cards */
function WhySection({ reduce }) {
  return (
    <section className="border-b border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">// WHY SIMSOLID</span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
          Why Simcenter Simsolid?
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400 sm:text-base">
          A game-changing simulation and structural analysis tool for designers and engineers. By eliminating geometry
          preparation and meshing, structural performance can be validated within minutes on fully featured CAD
          assemblies, saving time and reducing errors.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {WHY.map((w, i) => {
            const Icon = w.icon;
            return (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={reduce ? undefined : { y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-[#0088CE]/30 bg-gradient-to-br from-[#0A1626] via-[#111827] to-[#0B1218] p-6 transition-all duration-300 hover:border-[#38BDF8]/70 hover:shadow-[0_16px_40px_rgba(0,136,206,0.25)]"
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#0088CE] via-[#38BDF8] to-[#00D2FF] transition-transform duration-300 group-hover:scale-x-100" />
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#090D16] text-[#38BDF8] transition-all duration-300 group-hover:rotate-3 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white transition-colors group-hover:text-[#38BDF8]">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 group-hover:text-slate-300">{w.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ThreadFlow({ reduce }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const steps = ["Open CAD", "Connect", "Apply loads", "Solve", "Review"];
  return (
    <section ref={ref} className="border-b border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">// THE WORKFLOW</span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
          From CAD assembly to stress results, without meshing
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Open your CAD model directly, define connections and loads, solve in minutes to seconds and review stress,
          displacement and safety factors.
        </p>
        <div className="relative mt-12">
          <div className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] bg-white/10 lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] origin-left bg-gradient-to-r from-[#0088CE] via-[#38BDF8] to-[#FF6B00] lg:block"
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
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#0088CE]/40 bg-[#08121C] text-[#38BDF8] transition-all duration-300 group-hover:border-[#38BDF8] group-hover:shadow-[0_0_34px_rgba(0,136,206,0.5)]">
                    <Icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#0088CE] font-mono text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <span className="mt-3 font-display text-sm font-bold text-white group-hover:text-[#38BDF8]">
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

export default function SimsolidPage() {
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
    const els = Array.from(document.querySelectorAll("[data-simsolid-section]"));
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
    <main id="products-simsolid" className="relative overflow-x-clip bg-[#090D16] text-slate-100">
      {/* Progress bar */}
      <motion.div
        style={{ scaleX: reduce ? 0 : bar }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#0088CE] via-[#38BDF8] to-[#FF6B00]"
      />

      {/* ======================== HERO ======================== */}
      <section className="relative overflow-hidden border-b border-white/10 pb-16 pt-14 md:pb-24 md:pt-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(56,189,248,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,.7) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
          }}
        />
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#0088CE]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                  // PRODUCTS · ALTAIR
                </span>
                <Badge
                  variant="outline"
                  className="border-[#0088CE]/50 bg-[#0088CE]/15 font-mono text-[11px] text-sky-300"
                >
                  Simulation Partner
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
                {["Simcenter", "Simsolid:", "Analysis", "Without", "Meshing"].map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: reduce ? 0 : "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className={`inline-block ${
                        i >= 2
                          ? "bg-gradient-to-r from-[#38BDF8] via-[#00D2FF] to-[#0088CE] bg-clip-text text-transparent"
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
                Analyze fully-featured CAD assemblies in minutes by eliminating the need to simplify geometry and
                meshing, with sales, onboarding and support from GMMSPL.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85 }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <a
                  href="#simsolid-analysis"
                  onClick={goTo("simsolid-analysis")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0088CE] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#1A9BE0] hover:shadow-[0_0_30px_rgba(0,136,206,0.6)]"
                >
                  Explore capabilities <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00]/10 px-5 py-2.5 text-sm font-semibold text-orange-200 transition-all hover:bg-[#FF6B00] hover:text-white hover:shadow-[0_0_28px_rgba(255,107,0,0.5)]"
                >
                  <Mail className="h-4 w-4" /> Talk to GMMSPL
                </Link>
              </motion.div>
            </div>

            {/* Hero mosaic */}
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
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0088CE]/30 bg-gradient-to-br from-[#0A1626] via-[#111827] to-[#0B1218] p-4 transition-all duration-300 hover:border-[#38BDF8]/70 hover:shadow-[0_16px_40px_rgba(0,136,206,0.25)] ${
                        i === 0 ? "col-span-2" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#38BDF8]">
                          0{i + 1}
                        </span>
                        <Icon className="h-5 w-5 text-[#38BDF8] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125" />
                      </div>
                      <div className="mt-3">
                        <div className="font-display text-lg font-bold text-white group-hover:text-[#38BDF8]">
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

          {/* New era banner */}
          {/* <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-12 flex flex-col gap-1 rounded-xl border border-[#0088CE]/25 bg-[#0A1626]/70 px-5 py-4 sm:flex-row sm:items-center sm:gap-4"
          >
            <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
              <Sparkles className="h-4 w-4 text-[#FF6B00]" /> What&apos;s new in Simcenter · June 2026
            </span>
            <span className="text-sm text-slate-300">
              A new era for Simcenter begins now. Former Altair products join the Simcenter family for the first time.
            </span>
          </motion.div> */}

          {/* Stats */}
          <div className="mt-6 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90">
            {HERO_STATS.map((s, i) => (
              <div
                key={s.label}
                className="group relative border-r border-white/10 p-5 transition-colors last:border-r-0 hover:bg-white/[0.04] sm:p-7"
              >
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#0088CE] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
                <div
                  className={`font-display text-2xl font-bold sm:text-4xl ${
                    i === 1 ? "text-[#FF6B00]" : "text-[#38BDF8]"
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

      <WhySection reduce={reduce} />

      {/* ======================== STICKY TABS ======================== */}
      <div className="sticky top-[76px] z-30 border-b border-white/10 bg-[#090D16]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex min-w-max items-center gap-1 py-2.5" aria-label="Simsolid capabilities">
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
                      layoutId="simsolid-tab-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-[#38BDF8]/50 bg-[#0088CE]/20 shadow-[0_0_20px_rgba(0,136,206,0.3)]"
                    />
                  )}
                  <Icon className={`relative h-4 w-4 ${isActive ? "text-[#38BDF8]" : ""}`} />
                  <span className="relative">{p.short}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ======================== SECTIONS ======================== */}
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
            className="relative overflow-hidden rounded-3xl border border-[#0088CE]/35 bg-gradient-to-br from-[#0A1626] via-[#111827] to-[#160E0A] p-8 text-center transition-all duration-300 hover:border-[#38BDF8]/70 hover:shadow-[0_0_60px_rgba(0,136,206,0.22)] sm:p-12"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0088CE] via-[#38BDF8] to-[#FF6B00]" />
            <Layers className="mx-auto h-8 w-8 text-[#38BDF8]" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">
              Let&apos;s connect
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
              Contact us for sales and pricing information on Simcenter Simsolid and see your own CAD assemblies
              analyzed in minutes.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)]"
              >
                <Mail className="h-4 w-4" /> Contact Us
              </Link>
              <a
                href={OFFICIAL_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
              >
                Visit official Simsolid page <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}