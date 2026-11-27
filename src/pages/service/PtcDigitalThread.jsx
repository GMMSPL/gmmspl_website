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
  Wrench,
  ListChecks,
  GitBranch,
  Box,
  Factory,
  Play,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Mail,
  Layers,
  Plus,
  Minus,
  Repeat,
  Unplug,
  Network,
  Database,
  Gauge,
  ShieldCheck,
  Smile,
  Zap,
  Quote,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/BrandLogo";

import ptcLogo from "@/assets/logo/ptc/ptc.png";
import windchillLogo from "@/assets/logo/ptc/windchill.png";
import arbortextLogo from "@/assets/logo/ptc/arbortext_CMYK_KO-gr.png";

/* YouTube brand icon (lucide removed brand icons) */
function Youtube({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  );
}

/* ========================================================================== */
/*  CONTENT                                                                   */
/*                                                                            */
/*  Everything below is summarised from ptc.com (official site):              */
/*   • /en/industry-insights/digital-thread                                   */
/*   • /en/technologies/service-lifecycle-management                          */
/*   • /en/technologies/application-lifecycle-management                      */
/*   • /en/technologies/plm                                                   */
/*                                                                            */
/*  VIDEOS (each pillar has a `videos` array)                                 */
/*   { type: "youtube",    youtubeId: "xxxxxxxxxxx", title }  ← PTC official  */
/*                         YouTube channel: paste the 11-char id after v=     */
/*   { type: "brightcove", src, poster, title }  ← video hosted on ptc.com    */
/*   { type: "search",     title }  ← no id yet → opens a YouTube search      */
/*                                                                            */
/*  IMAGES: `image` points to the official ptc.com image for that page.       */
/*  If it ever fails to load, a branded panel is shown automatically.         */
/*  To self-host, download the image, import it and put it in `image`.        */
/* ========================================================================== */
const PTC_IMG = "https://ptc-p-001.sitecorecontenthub.cloud/api/public/content/";

const OVERVIEW = {
  id: "services-digital-thread",
  image: `${PTC_IMG}38f75ca52a534030905b90aabedb4b19`,
  officialUrl: "https://www.ptc.com/en/industry-insights/digital-thread",
  vizUrl: "https://www.ptc.com/en/about/enterprise-digital-transformation-vev",
  definition:
    "A digital thread is a connected flow of product data that follows a product from the first idea, through design, manufacturing and service, to end of life. Every team works from the same trusted, up-to-date information instead of separate silos.",
  problems: [
    { icon: Unplug, title: "Data silos", text: "Product data lives in many systems, so nobody sees the full picture or can trace a change." },
    { icon: Network, title: "Product complexity", text: "Configurable products with many variants need tight control over engineering, quality and service." },
    { icon: Database, title: "Data volume", text: "More complexity means more data, and it is hard to organise and reuse across the value chain." },
  ],
  benefits: [
    { icon: Zap, title: "Faster time-to-market", text: "Design, engineering, operations and customer feedback are connected, so teams innovate and launch sooner." },
    { icon: Gauge, title: "Higher efficiency", text: "Less manual data entry and more concurrent work means fewer errors and faster decisions." },
    { icon: ShieldCheck, title: "Better quality", text: "Quality and usage data flows back to engineering to speed up corrective and preventive action." },
    { icon: CheckCircle2, title: "Easier compliance", text: "Traceability across the lifecycle makes audits and regulatory reporting far simpler." },
    { icon: Smile, title: "Better customer experience", text: "Engineering data is reused for service documents, helping technicians fix it right the first time." },
  ],
  faqs: [
    {
      q: "What does a digital thread actually do?",
      a: "It turns product data from a static record into a living asset. People at every stage of the lifecycle get the right data, in the right context, at the right time, so they can make better decisions.",
    },
    {
      q: "What is the difference between a digital thread and a digital twin?",
      a: "A digital twin is a live digital representation of a physical product or process, fed by IoT and service data. The digital thread supplies the product information needed to create and maintain that twin.",
    },
    {
      q: "What does a digital thread strategy involve?",
      a: "It is a plan for connecting your siloed product data across the lifecycle: integrating systems, automating tasks and making data the shared source of truth. It can start small and grow into an enterprise-wide programme.",
    },
    {
      q: "What makes a digital thread succeed?",
      a: "Strong integrations and governance (usually an open, enterprise PLM at the centre), forward flow of data with change control and feedback loops, the ability to analyse data across systems, and security that scales across sites and suppliers.",
    },
  ],
};

const PILLARS = [
  /* ------------------------------------------------------------------ SLM */
  {
    id: "services-slm",
    short: "SLM",
    name: "Service Lifecycle Management",
    icon: Wrench,
    tagline: "Keep every asset running with connected service, parts and content",
    overview:
      "SLM lines up field service, service parts, technical content and product support so customers' machines stay up and running. It extends PLM into the field: PLM manages the as-designed and as-built product, SLM manages the as-maintained asset, and service insight flows back to engineering.",
    features: [
      "Field service management: scheduling, dispatch and mobile work orders",
      "Service parts planning with demand forecasting and inventory optimisation",
      "Service information: manuals and parts catalogs delivered per asset",
      "Warranty and service contract management to stop revenue leakage",
      "Asset intelligence and predictive maintenance using IoT data",
      "AI assistance for scheduling, parts planning and technicians",
    ],
    stagesLabel: "The four stages of SLM",
    stages: ["Connect", "Orchestrate", "Execute", "Optimize"],
    tools: [
      { name: "ServiceMax", text: "Field service management and the system of record for as-maintained assets." },
      { name: "Servigistics", text: "AI-powered service parts planning and optimisation." },
      { name: "Arbortext", text: "Dynamic service content delivered to technicians and customers.", logo: arbortextLogo },
      { name: "PTC Warranty", text: "Warranty entitlements, claims and recovery." },
    ],
    stats: [
      { label: "Category", value: "SLM" },
      { label: "Focus", value: "Uptime & Parts" },
      { label: "Feeds back to", value: "Engineering" },
    ],
    stories: [
      {
        org: "Kirloskar Oil Engines",
        text: "Windchill and Arbortext give 435 service outlets one trusted source for parts and service information.",
        href: "https://www.ptc.com/en/case-studies/kirolskar-implements-digital-thread",
      },
      {
        org: "Boeing",
        text: "A flexible service parts management solution for an exceptionally complex aerospace supply chain.",
        href: "https://www.ptc.com/en/technologies/service-lifecycle-management#case-studies",
      },
      {
        org: "B. Braun",
        text: "ServiceMax improves product uptime and compliance management with harmonised data.",
        href: "https://www.ptc.com/en/technologies/service-lifecycle-management#case-studies",
      },
    ],
    gmmspl:
      "GMMSPL helps you plan an SLM roadmap that links service content, parts and field work to your engineering data, from first workshop to rollout.",
    videos: [{ type: "search", title: "PTC service lifecycle management videos", query: "PTC service lifecycle management ServiceMax Servigistics" }],
    image: `${PTC_IMG}6d0f7a1068764356af8826e011c8ebd9`,
    officialUrl: "https://www.ptc.com/en/technologies/service-lifecycle-management",
    officialLabel: "Official SLM page",
  },
  /* ------------------------------------------------------------------ ALM */
  {
    id: "services-alm",
    short: "ALM",
    name: "Application Lifecycle Management",
    icon: ListChecks,
    tagline: "Requirements, risk and test in one traceable workflow",
    overview:
      "ALM manages a software-driven product from the first requirement through design, development, testing, release and maintenance. With Agile practices and end-to-end traceability, teams build the right software correctly and prove compliance when regulators or customers ask.",
    features: [
      "Requirements, risk and test management in a single platform",
      "Full traceability from requirement to design, code, test and release",
      "Works with Scrum, SAFe, V-model or hybrid processes",
      "Ready-made templates for ISO 26262, IEC 62304, ISO 14971 and Automotive SPICE",
      "Variant and product-line management for reusable assets",
      "Integrations with Windchill, source code tools and CI/CD, plus AI assistance",
    ],
    stagesLabel: "The six stages of ALM",
    stages: ["Requirements", "Design", "Development", "Testing & QA", "Deployment", "Maintenance"],
    tools: [
      { name: "Codebeamer", text: "Unifies requirements, risk and test management with Agile and OSLC integration." },
      { name: "PTC Modeler", text: "Model-based systems engineering with code generation and synchronisation." },
      { name: "PTC RV&S", text: "Built-in software change and configuration management." },
      { name: "Pure Variants", text: "Systematic reuse of assets across whole product portfolios." },
    ],
    stats: [
      { label: "Category", value: "ALM" },
      { label: "Strength", value: "Traceability" },
      { label: "Standards", value: "ISO 26262 · IEC 62304" },
    ],
    stories: [
      {
        org: "Veoneer",
        text: "Uses Codebeamer to improve safety in advanced automotive systems.",
        href: "https://www.ptc.com/en/technologies/application-lifecycle-management#case-studies",
      },
      {
        org: "Medtronic",
        text: "Scaled Agile development while staying compliant with medical regulations.",
        href: "https://www.ptc.com/en/technologies/application-lifecycle-management#case-studies",
      },
      {
        org: "Navya",
        text: "Modernised its development toolset for the first commercial self-driving shuttle.",
        href: "https://www.ptc.com/en/technologies/application-lifecycle-management#case-studies",
      },
    ],
    gmmspl:
      "GMMSPL supports Codebeamer adoption: process set-up, compliance templates, integration with your PLM and training for your engineering teams.",
    videos: [{ type: "search", title: "PTC Codebeamer ALM videos", query: "PTC Codebeamer application lifecycle management" }],
    image: `${PTC_IMG}f10a9389d4ce486c810d4286ea9534bd?v=2932a734`,
    officialUrl: "https://www.ptc.com/en/technologies/application-lifecycle-management",
    officialLabel: "Official ALM page",
  },
  /* ------------------------------------------------------------------ PLM */
  {
    id: "services-plm",
    short: "PLM",
    name: "Product Lifecycle Management",
    icon: GitBranch,
    tagline: "The backbone that connects CAD, ALM and service data",
    overview:
      "PLM is the authoritative source of product data across the lifecycle: bills of materials, changes and configurations. It is the foundation of the digital thread, connecting CAD, ALM, SLM, ERP and MES so the right people get trusted data in the right context.",
    features: [
      "Multi-view BOM management (engineering, manufacturing and service BOMs)",
      "Engineering change and configuration management with full traceability",
      "Multi-CAD product data management and concurrent design",
      "Requirements, quality and closed-loop traceability",
      "Supplier collaboration with IP security",
      "Variant management at scale, plus AI to automate routine work",
    ],
    stagesLabel: "Five phases PLM supports",
    stages: ["Concept & design", "Development", "Production & launch", "Service & support", "Retirement"],
    tools: [
      { name: "Windchill", text: "Enterprise PLM with core PDM and advanced PLM applications.", logo: windchillLogo },
      { name: "Windchill+", text: "Windchill delivered as SaaS with built-in security." },
      { name: "Arena", text: "Cloud-native PLM and quality management." },
      { name: "FlexPLM", text: "Visual PLM for retail and apparel brands." },
    ],
    stats: [
      { label: "Category", value: "PLM" },
      { label: "Focus", value: "BOM & Change" },
      { label: "Deployment", value: "On-Prem / SaaS" },
    ],
    stories: [
      {
        org: "Vestas",
        text: "A model-based digital thread links materials data with Creo and Windchill to support sustainability goals.",
        href: "https://www.ptc.com/en/resources/plm-on-demand/working-concurrently-with-the-factory-and-the-field-at-vestas-power",
      },
      {
        org: "VCST",
        text: "Connecting ThingWorx and Windchill is expected to speed up process changes by about 25%.",
        href: "https://www.ptc.com/en/case-studies/vcst-fuels-continuous-improvements-through-smart-factory-initiatives",
      },
      {
        org: "Groupe Beneteau",
        text: "A PLM-led digital thread supports customised boat configurations across 10+ brands.",
        href: "https://www.ptc.com/en/technologies/plm/digital-innovation/innovator-spotlight-groupe-beneteau",
      },
    ],
    gmmspl:
      "GMMSPL's PLM team handles Windchill implementation, data migration, customisation and user training, building the foundation your digital thread runs on.",
    videos: [
      {
        type: "brightcove",
        title: "Digital thread at Vestas (PTC)",
        src: "https://players.brightcove.net/1532789042001/HknUe20R_default/index.html?videoId=6346555756112",
        poster: `${PTC_IMG}f17b7e8742284235b693e957553c178c?v=e4d7cef7&t=ptc300x200`,
      },
      { type: "search", title: "PTC Windchill PLM videos", query: "PTC Windchill PLM digital thread" },
    ],
    image: `${PTC_IMG}9021b35af75e4219a21adf7ee7f7a828`,
    officialUrl: "https://www.ptc.com/en/technologies/plm",
    officialLabel: "Official PLM page",
  },
];

const FLOW = [
  { label: "Define", sub: "ALM", icon: ListChecks, target: "services-alm" },
  { label: "Design", sub: "CAD", icon: Box },
  { label: "Govern", sub: "PLM", icon: GitBranch, target: "services-plm" },
  { label: "Build", sub: "Manufacturing", icon: Factory },
  { label: "Serve", sub: "SLM", icon: Wrench, target: "services-slm" },
];

const HERO_STATS = [
  { label: "Core Pillars", value: 3, suffix: "" },
  { label: "Years as Partner", value: 9, suffix: "+" },
  { label: "Customers Served", value: 650, suffix: "+" },
];

const TAB_ITEMS = [
  { id: OVERVIEW.id, short: "Overview", icon: Layers },
  ...PILLARS.map((p) => ({ id: p.id, short: p.short, icon: p.icon })),
];

/* ========================================================================== */
/*  HELPERS                                                                   */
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
/*  VIDEO PLAYER – YouTube / ptc.com (Brightcove) load only after click        */
/* ========================================================================== */
function VideoPlayer({ pillar, reduce }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const video = pillar.videos[active];
  const isYoutube = video.type === "youtube" && Boolean(video.youtubeId);
  const isBrightcove = video.type === "brightcove";
  const canEmbed = isYoutube || isBrightcove;
  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    video.query || `PTC ${pillar.short} official`
  )}`;
  const Icon = pillar.icon;

  const embedSrc = isYoutube
    ? `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`
    : isBrightcove
    ? `${video.src}${video.src.includes("?") ? "&" : "?"}autoplay=true`
    : "";
  const poster = isYoutube
    ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
    : isBrightcove
    ? video.poster
    : null;

  const select = (i) => {
    setActive(i);
    setPlaying(false);
    setThumbFailed(false);
  };

  return (
    <div>
      <div className="group relative aspect-video overflow-hidden rounded-xl border border-emerald-500/30 bg-[#05080F] shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
        <AnimatePresence mode="wait">
          {canEmbed && playing ? (
            <motion.iframe
              key={embedSrc}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              src={embedSrc}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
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
              {poster && !thumbFailed ? (
                <img
                  src={poster}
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

              {canEmbed ? (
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
                  <span className="px-4 font-mono text-xs uppercase tracking-wider text-slate-200">
                    Watch {pillar.short} videos on PTC’s YouTube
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
          <span className="shrink-0 rounded-md bg-black/60 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300 backdrop-blur-sm">
            Official PTC
          </span>
        </div>
      </div>

      {pillar.videos.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {pillar.videos.map((v, i) => (
            <button
              key={v.title}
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
        <Youtube className="h-3.5 w-3.5" /> More {pillar.short} videos on YouTube
        <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
}

/* ========================================================================== */
/*  IMAGE PANEL – official ptc.com image, branded fallback                     */
/* ========================================================================== */
function ImagePanel({ image, name, icon: Icon, reduce }) {
  const [failed, setFailed] = useState(false);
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
      {image && !failed ? (
        <img
          src={image}
          alt={`${name} – official PTC image`}
          loading="lazy"
          referrerPolicy="no-referrer"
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
          <Icon className="absolute -bottom-6 -right-6 h-44 w-44 text-emerald-400/[0.07]" />
          <motion.div
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex items-center gap-4 rounded-2xl border border-emerald-500/30 bg-[#091210]/90 px-6 py-5 shadow-[0_0_40px_rgba(16,185,129,0.15)]"
          >
            <BrandLogo src={ptcLogo} alt="PTC logo" fallbackText="PTC" className="h-12 w-auto max-w-[200px]" />
          </motion.div>
        </div>
      )}
      <div className="relative flex items-center justify-between border-t border-white/10 bg-[#070B10] px-4 py-2.5 font-mono text-[11px] text-slate-400">
        <span>{name}</span>
        <span className="text-emerald-400">ptc.com</span>
      </div>
    </div>
  );
}

/* ========================================================================== */
/*  STAGE STEPPER – a real sequence, so numbering is meaningful               */
/* ========================================================================== */
function StageStepper({ label, stages }) {
  return (
    <div className="mt-6">
      <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">{label}</div>
      <ol className="mt-3 flex flex-wrap gap-2">
        {stages.map((s, i) => (
          <motion.li
            key={s}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.3 }}
            className="group/st flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-1 pr-3 text-xs font-medium text-slate-300 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-white"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 font-mono text-[10px] font-bold text-emerald-300 transition-colors group-hover/st:bg-emerald-500 group-hover/st:text-[#04110C]">
              {i + 1}
            </span>
            {s}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

/* ========================================================================== */
/*  PILLAR SECTION (SLM / ALM / PLM)                                          */
/* ========================================================================== */
function PillarSection({ pillar, index, reduce }) {
  const flip = index % 2 === 1;
  const Icon = pillar.icon;
  const { background, onMove } = useSpotlight("rgba(16,185,129,0.10)");

  return (
    <section
      id={pillar.id}
      data-dt-section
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
                // {pillar.short} · Digital Thread
              </span>
              <Badge variant="outline" className="border-emerald-400/40 bg-emerald-500/10 font-mono text-[11px] text-emerald-300">
                PTC
              </Badge>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-emerald-500/30 bg-[#0C1816]/90 text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.12)]">
                <Icon className="h-7 w-7" />
              </div>
              <span className="font-display text-4xl font-extrabold tracking-tight text-white/90">{pillar.short}</span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              {pillar.name}
            </h2>
            <p className="mt-1 font-display text-base font-semibold text-emerald-300">{pillar.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{pillar.overview}</p>

            <ul className="mt-6 space-y-2.5">
              {pillar.features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.35 }}
                  className="group/li flex items-start gap-2.5 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400 transition-transform group-hover/li:scale-125" />
                  <span>{f}</span>
                </motion.li>
              ))}
            </ul>

            <StageStepper label={pillar.stagesLabel} stages={pillar.stages} />

            {/* PTC tools */}
            <div className="mt-7">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">PTC solutions</div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {pillar.tools.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 transition-all hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-emerald-500/[0.07]"
                  >
                    {t.logo ? (
                      <BrandLogo src={t.logo} alt={t.name} fallbackText={t.name} className="h-6 w-auto max-w-[110px]" />
                    ) : (
                      <div className="font-display text-sm font-bold text-white">{t.name}</div>
                    )}
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{t.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* spec chips */}
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {pillar.stats.map((s) => (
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
                  {pillar.gmmspl}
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
                  <span className="relative">Talk to us about {pillar.short}</span>
                </Link>
              </Button>
              <a
                href={pillar.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-emerald-400/60 hover:bg-emerald-500/10 hover:text-emerald-300"
              >
                {pillar.officialLabel}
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
                <VideoPlayer pillar={pillar} reduce={reduce} />
                <ImagePanel image={pillar.image} name={`${pillar.short} · ${pillar.name}`} icon={Icon} reduce={reduce} />
              </div>
            </div>

            {/* customer stories */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <Quote className="h-3.5 w-3.5 text-emerald-400" /> Customer stories (ptc.com)
              </div>
              <ul className="mt-3 divide-y divide-white/[0.07]">
                {pillar.stories.map((s) => (
                  <li key={s.org}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group/story flex items-start justify-between gap-3 py-3 transition-colors"
                    >
                      <span>
                        <span className="font-display text-sm font-semibold text-white transition-colors group-hover/story:text-emerald-300">
                          {s.org}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-slate-400">{s.text}</span>
                      </span>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 transition-all group-hover/story:-translate-y-0.5 group-hover/story:translate-x-0.5 group-hover/story:text-emerald-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/*  OVERVIEW SECTION                                                          */
/* ========================================================================== */
function OverviewSection({ reduce }) {
  return (
    <section
      id={OVERVIEW.id}
      data-dt-section
      className="relative scroll-mt-40 border-b border-white/10 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">// Overview</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              What is a digital thread?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{OVERVIEW.definition}</p>

            <div className="mt-7 font-mono text-[11px] uppercase tracking-wider text-slate-400">Why companies need one</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {OVERVIEW.problems.map((p) => {
                const PIcon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all hover:-translate-y-0.5 hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/[0.06]"
                  >
                    <PIcon className="h-5 w-5 text-[#FF6B00]" />
                    <div className="mt-2.5 font-display text-sm font-bold text-white">{p.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{p.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={OVERVIEW.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-emerald-400/60 hover:bg-emerald-500/10 hover:text-emerald-300"
              >
                Official PTC digital thread page <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={OVERVIEW.vizUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300 transition-all hover:bg-emerald-500 hover:text-[#04110C]"
              >
                Interactive enterprise view <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4 lg:col-span-6"
          >
            <ImagePanel image={OVERVIEW.image} name="PTC · Digital Thread" icon={GitBranch} reduce={reduce} />

            <div className="grid gap-3 sm:grid-cols-2">
              {OVERVIEW.benefits.slice(0, 4).map((b) => {
                const BIcon = b.icon;
                return (
                  <div
                    key={b.title}
                    className="group rounded-xl border border-white/[0.08] bg-[#0E1B1A]/60 p-4 transition-all hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/[0.08]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#090D16] text-emerald-400 transition-transform group-hover:scale-110 group-hover:rotate-3">
                        <BIcon className="h-4 w-4" />
                      </span>
                      <span className="font-display text-sm font-bold text-white">{b.title}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{b.text}</p>
                  </div>
                );
              })}
            </div>
            {/* fifth benefit spans full width */}
            {(() => {
              const b = OVERVIEW.benefits[4];
              const BIcon = b.icon;
              return (
                <div className="group rounded-xl border border-white/[0.08] bg-[#0E1B1A]/60 p-4 transition-all hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/[0.08]">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#090D16] text-emerald-400 transition-transform group-hover:scale-110 group-hover:rotate-3">
                      <BIcon className="h-4 w-4" />
                    </span>
                    <span className="font-display text-sm font-bold text-white">{b.title}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{b.text}</p>
                </div>
              );
            })()}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/*  CLOSED-LOOP FLOW                                                          */
/* ========================================================================== */
function ThreadFlow({ reduce }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  const jump = (id) => (e) => {
    if (!id) return;
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section ref={ref} className="relative border-b border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">// THE CLOSED LOOP</span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
          From first requirement to field service, and back again
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          PLM sits at the centre, connecting ALM, CAD and SLM. What happens in the field flows back to
          engineering, so each new release is better than the last.
        </p>

        <div className="relative mt-12">
          <div className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] bg-white/10 lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] origin-left bg-gradient-to-r from-emerald-400 via-teal-300 to-[#FF6B00] shadow-[0_0_12px_rgba(16,185,129,0.7)] lg:block"
          />

          <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {FLOW.map((f, i) => {
              const FIcon = f.icon;
              const Wrapper = f.target ? motion.a : motion.div;
              return (
                <Wrapper
                  key={f.label}
                  {...(f.target ? { href: `#${f.target}`, onClick: jump(f.target) } : {})}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.18 }}
                  whileHover={reduce || !f.target ? undefined : { y: -6 }}
                  className="group flex flex-col items-center text-center"
                >
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/40 bg-[#0C1816] text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.18)] transition-all duration-300 group-hover:border-emerald-300 group-hover:shadow-[0_0_34px_rgba(16,185,129,0.5)]">
                    <FIcon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 font-mono text-[11px] font-bold text-[#04110C]">
                      {i + 1}
                    </span>
                  </span>
                  <span className="mt-3 font-display text-sm font-bold text-white transition-colors group-hover:text-emerald-300">
                    {f.label}
                  </span>
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">{f.sub}</span>
                </Wrapper>
              );
            })}
          </div>

          {/* feedback loop */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-3 rounded-2xl border border-[#FF6B00]/30 bg-[#FF6B00]/[0.07] px-5 py-3 text-center text-xs text-orange-100 sm:text-sm"
          >
            <Repeat className="h-4 w-4 shrink-0 text-[#FF6B00]" />
            Service and quality insight feed back into requirements and design.
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/*  FAQ                                                                       */
/* ========================================================================== */
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="relative border-b border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">// QUESTIONS</span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
          Digital thread, answered
        </h2>
        <div className="mt-8 space-y-3">
          {OVERVIEW.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen ? "border-emerald-400/50 bg-emerald-500/[0.06]" : "border-white/10 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
                >
                  <span className="font-display text-sm font-semibold text-white sm:text-base">{f.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-emerald-400">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-slate-300">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/*  PAGE                                                                      */
/* ========================================================================== */
export default function PtcDigitalThreadPage() {
  const reduce = useReducedMotion();
  const location = useLocation();
  const [activeId, setActiveId] = useState(OVERVIEW.id);

  // page progress bar
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // hero parallax
  const heroRef = useRef(null);
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const orbY = useTransform(heroP, [0, 1], [0, 120]);

  // open on a hash such as /service/PtcDigitalThread#services-alm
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
    const els = Array.from(document.querySelectorAll("[data-dt-section]"));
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
    <main id="services-digital-thread-page" className="relative overflow-x-clip bg-[#090D16] text-slate-100">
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
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">// SERVICES · PTC DIGITAL THREAD</span>
                <Badge variant="outline" className="border-emerald-400/45 bg-emerald-500/15 font-mono text-[11px] text-emerald-300">
                  SLM · ALM · PLM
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
                {["One", "connected", "flow", "of", "product", "data,", "from", "concept", "to", "service"].map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: reduce ? 0 : "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className={`inline-block ${
                        i >= 7 ? "bg-gradient-to-r from-emerald-300 via-green-300 to-teal-200 bg-clip-text text-transparent" : ""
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
                transition={{ delay: 0.8 }}
                className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                PTC’s digital thread connects people, processes and data across service, application and product
                lifecycles. GMMSPL helps you plan it, implement it and make it work for your teams.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.95 }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <a
                  href={`#${OVERVIEW.id}`}
                  onClick={goTo(OVERVIEW.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#04110C] transition-all hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
                >
                  Explore the digital thread <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00]/10 px-5 py-2.5 text-sm font-semibold text-orange-200 transition-all hover:bg-[#FF6B00] hover:text-white hover:shadow-[0_0_28px_rgba(255,107,0,0.5)]"
                >
                  <Mail className="h-4 w-4" /> Talk to GMMSPL
                </Link>
              </motion.div>
            </div>

            {/* hero: the three pillars on one thread */}
            <div className="lg:col-span-5">
              <div className="relative pl-1">
                <div className="absolute bottom-8 left-[29px] top-8 w-[2px] bg-white/10" />
                {!reduce && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ top: ["8%", "88%"], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-[26px] h-6 w-2 rounded-full bg-gradient-to-b from-transparent via-emerald-300 to-transparent blur-[1px]"
                  />
                )}
                <div className="space-y-4">
                  {PILLARS.map((p, i) => {
                    const PIcon = p.icon;
                    return (
                      <motion.a
                        key={p.id}
                        href={`#${p.id}`}
                        onClick={goTo(p.id)}
                        initial={{ opacity: 0, x: 28 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35 + i * 0.12, duration: 0.5 }}
                        whileHover={reduce ? undefined : { x: 6 }}
                        className="group relative flex items-center gap-4"
                      >
                        <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/40 bg-[#0C1816] text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.2)] transition-all duration-300 group-hover:border-emerald-300 group-hover:shadow-[0_0_34px_rgba(16,185,129,0.5)]">
                          <PIcon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                        </span>
                        <span className="relative flex-1 overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#0E1B1A] via-[#111827] to-[#0B1218] p-4 transition-all duration-300 group-hover:border-emerald-400/70 group-hover:shadow-[0_16px_40px_rgba(16,185,129,0.2)]">
                          <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-emerald-400 to-teal-300 transition-transform duration-300 group-hover:scale-x-100" />
                          <span className="block font-display text-lg font-bold text-white transition-colors group-hover:text-emerald-300">
                            {p.short} <span className="text-sm font-medium text-slate-400">· {p.name}</span>
                          </span>
                          <span className="mt-0.5 line-clamp-2 block text-xs text-slate-400">{p.tagline}</span>
                        </span>
                      </motion.a>
                    );
                  })}
                </div>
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

      {/* ------------------------ STICKY SECTION TABS ------------------------ */}
      <div className="sticky top-[76px] z-30 border-b border-white/10 bg-[#090D16]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex min-w-max items-center gap-1 py-2.5" aria-label="Digital thread sections">
            {TAB_ITEMS.map((t) => {
              const TIcon = t.icon;
              const isActive = activeId === t.id;
              return (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  onClick={goTo(t.id)}
                  className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dt-tab-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-emerald-400/50 bg-emerald-500/15 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                    />
                  )}
                  <TIcon className={`relative h-4 w-4 ${isActive ? "text-emerald-400" : ""}`} />
                  <span className="relative">{t.short}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ------------------------------ SECTIONS ------------------------------ */}
      <OverviewSection reduce={reduce} />
      {PILLARS.map((p, i) => (
        <PillarSection key={p.id} pillar={p} index={i} reduce={reduce} />
      ))}
      <ThreadFlow reduce={reduce} />
      <Faq />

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
              Start your digital thread with the right first step
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
              It can start small and grow enterprise-wide. Tell us where your product data is stuck and we’ll
              suggest where to begin: service, software or product data.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)]"
              >
                <Mail className="h-4 w-4" /> Contact Us
              </Link>
              <a
                href={OVERVIEW.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-emerald-400/60 hover:text-emerald-300"
              >
                PTC digital thread (official) <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}