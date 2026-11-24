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
  PenTool,
  Box,
  Cog,
  Building2,
  Layers,
  Cloud,
  RefreshCw,
  Key,
  ShieldCheck,
  GraduationCap,
  BookOpen,
  MessageSquare,
  LifeBuoy,
  Download,
  Play,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Mail,
  Monitor,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/BrandLogo";

import bricsCadIcon from "@/assets/logo/common/Brics Cad icon without name.png";

/* lucide-react no longer ships brand icons, so a tiny YouTube icon lives here */
function Youtube({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  );
}

/* ========================================================================== */
/*  OFFICIAL LINKS & ASSETS  (all taken from https://bricscad.octave.com/)     */
/* ========================================================================== */
const OFFICIAL = {
  home: "https://bricscad.octave.com/",
  trial: "https://bricscad.octave.com/bricscad-download",
  pricing: "https://bricscad.octave.com/store/bricscad",
  compare: "https://bricscad.octave.com/bricscad/compare",
  v27: "https://bricscad.octave.com/bricscad/v27",
  v27Tutorials: "https://bricscad.octave.com/v27/launch#tutorials",
  whyBricscad: "https://bricscad.octave.com/bricscad/why",
  migrate: "https://bricscad.octave.com/bricscad/migrating-to-bricscad",
  vsAutocad: "https://bricscad.octave.com/cad-software/cad-alternative",
  helpCenter: "https://help.bricsys.com/",
  learning: "https://learning.bricsys.com/",
  forum: "https://forum.bricsys.com/",
  blog: "https://bricscad.octave.com/blog",
  youtubeChannel: "https://www.youtube.com/channel/UC7SDB0FsAnYhBAMNoKCZqWQ",
  /* the channel's "uploads" playlist = "UU" + channel id without its first "UC" */
  youtubeUploadsPlaylist: "UU7SDB0FsAnYhBAMNoKCZqWQ",
  communicator:
    "https://help.bricsys.com/en-us/document/communicator-for-bricscad/communicator-for-bricscad-getting-started?version=V27",
};

/* Images hosted on the official site. Download them to /src/assets if you want
   to self-host – every <img> below falls back gracefully if a URL ever breaks. */
const IMG = {
  octaveLogo:
    "https://images.ctfassets.net/26961o1141cc/47i9MSuEkoaU030QbPP8LA/e0cc4c7d25bfbcb479648c8b1559249b/Octave_logo_primary_rgb_white_1.svg",
  collage:
    "https://images.ctfassets.net/26961o1141cc/3AvLh82PlT3FXZv7OCM5pl/67def2b4639ddca6c6dfe13e11cdde4a/FREE_Trial_-_Visual_Collage.png?w=1200&fm=webp&q=90",
  engineering:
    "https://images.ctfassets.net/26961o1141cc/3G09KQqRboM8GiXYiWgxQQ/c99ab62e70a85f58e282c99a2c55105a/Engineers.png?w=900&fm=webp&q=90",
  productDesign:
    "https://images.ctfassets.net/26961o1141cc/2n6ocOzVNEJh5rZcluhPuz/350c1173aa2faad1a48b0e56cf241a8c/Product_Designers.png?w=900&fm=webp&q=90",
  manufacturing:
    "https://images.ctfassets.net/26961o1141cc/3mS1A9gXb91YMcOQY0DZ3V/15c612ffad3ad7bdc26c694530c1b1b0/Manufacturing_Professionals.png?w=900&fm=webp&q=90",
  architecture:
    "https://images.ctfassets.net/26961o1141cc/M6xuKNxxIpH17FBjFw5lV/e102ad952772d57c2fc109ca2b1363f2/Architects.png?w=900&fm=webp&q=90",
  v27Keynote:
    "https://images.ctfassets.net/26961o1141cc/7l5J6CyOVExyVNlhs5rZbG/8ca55be5948fb1a040bfaee62dbcebcb/V26_Launch_keynote.png?w=1280&fm=webp&q=90",
};

/* ========================================================================== */
/*  DATA                                                                      */
/* ========================================================================== */
const EDITIONS = [
  {
    id: "bricscad-lite",
    name: "BricsCAD Lite",
    short: "Lite",
    label: "2D CAD DRAFTING",
    icon: PenTool,
    tagline: "Professional 2D drafting and detailing on native DWG",
    overview:
      "Professional 2D drafting and detailing for creating, editing and managing DWG drawings. Includes familiar CAD tools, LISP customisation and productivity features such as Blockify and Move Guided.",
    features: [
      "Create, edit and manage DWG drawings",
      "Familiar CAD tools and commands",
      "LISP customisation",
      "Productivity features such as Blockify and Move Guided",
      "Professional 2D drafting and detailing",
    ],
    suitable: "Drafting teams, design offices, fabrication and engineering companies.",
    includes: [],
    stats: [
      { label: "Primary use", value: "2D drafting" },
      { label: "Core capability", value: "DWG drafting" },
      { label: "Level", value: "01 · Entry" },
    ],
    videos: [
      { youtubeId: "V0kJrhdS8mc", title: "Getting started with BricsCAD" },
      { youtubeId: "4OYgsXHJggc", title: "The power of BricsCAD for 2D" },
    ],
    searchQuery: "BricsCAD Lite official site:youtube.com/channel/UC7SDB0FsAnYhBAMNoKCZqWQ",
    officialUrl: "https://bricscad.octave.com/bricscad/lite",
    image: IMG.engineering,
  },
  {
    id: "bricscad-pro",
    name: "BricsCAD Pro",
    short: "Pro",
    label: "2D + 3D CAD",
    icon: Box,
    tagline: "2D and 3D CAD with direct solid modelling",
    overview:
      "Includes Lite capabilities plus direct 3D solid modelling, 3D constraints, rendering, materials, lighting, point-cloud tools and support for third-party applications.",
    features: [
      "Everything in BricsCAD Lite",
      "Direct 3D solid modelling",
      "3D constraints",
      "Rendering, materials and lighting",
      "Point-cloud tools",
      "Support for third-party applications",
    ],
    suitable: "Mechanical engineers, product designers and machine manufacturers.",
    includes: ["Lite"],
    stats: [
      { label: "Primary use", value: "2D & 3D CAD" },
      { label: "Core capability", value: "Direct 3D + visualisation" },
      { label: "Level", value: "02 · Professional" },
    ],
    videos: [
      { youtubeId: "mweBrLvqg6Y", title: "BricsCAD V27 Launch overview" },
      { youtubeId: "V0kJrhdS8mc", title: "Getting started with BricsCAD" },
    ],
    searchQuery: "BricsCAD Pro official site:youtube.com/channel/UC7SDB0FsAnYhBAMNoKCZqWQ",
    officialUrl: "https://bricscad.octave.com/bricscad/pro",
    image: IMG.productDesign,
  },
  {
    id: "bricscad-mechanical",
    name: "BricsCAD Mechanical",
    short: "Mechanical",
    label: "MECHANICAL DESIGN & MANUFACTURING",
    icon: Cog,
    tagline: "Assemblies, sheet metal and manufacturing documentation",
    overview:
      "Includes Pro capabilities with specialised mechanical design tools such as assembly modelling, sheet metal design, bill of materials (BOM), exploded views and manufacturing documentation.",
    features: [
      "Everything in BricsCAD Pro",
      "Assembly modelling",
      "Sheet metal design",
      "Bill of materials (BOM)",
      "Exploded views",
      "Manufacturing documentation",
    ],
    suitable: "Sheet-metal companies, fabrication units, machine builders and toolrooms.",
    includes: ["Pro"],
    stats: [
      { label: "Primary use", value: "Mechanical design" },
      { label: "Core capability", value: "Assemblies · sheet metal · BOM" },
      { label: "Level", value: "03 · Toolset" },
    ],
    videos: [
      { youtubeId: "uySLCCMUK7M", title: "BricsCAD Mechanical – Assembly Instructions" },
      { youtubeId: "mweBrLvqg6Y", title: "BricsCAD V27 Launch (Mechanical section)" },
    ],
    searchQuery: "BricsCAD Mechanical official site:youtube.com/channel/UC7SDB0FsAnYhBAMNoKCZqWQ",
    officialUrl: "https://bricscad.octave.com/bricscad/mechanical",
    image: IMG.manufacturing,
  },
  {
    id: "bricscad-bim",
    name: "BricsCAD BIM",
    short: "BIM",
    label: "BUILDING INFORMATION MODELLING",
    icon: Building2,
    tagline: "Intelligent building models and IFC-based collaboration",
    overview:
      "Includes Pro capabilities and BIM tools for intelligent building models, automatic classification, architectural workflows, structural and MEP modelling, and IFC-based collaboration.",
    features: [
      "Everything in BricsCAD Pro",
      "Intelligent building models",
      "Automatic classification",
      "Architectural workflows",
      "Structural and MEP modelling",
      "IFC-based collaboration",
    ],
    suitable: "Architects, civil and structural engineers, BIM consultants and construction teams.",
    includes: ["Pro"],
    stats: [
      { label: "Primary use", value: "Building design" },
      { label: "Core capability", value: "Intelligent BIM + IFC" },
      { label: "Level", value: "04 · Toolset" },
    ],
    videos: [
      { youtubeId: "4_W0CWuYXF8", title: "BricsCAD BIM Essentials – Before you start" },
      { youtubeId: "mweBrLvqg6Y", title: "BricsCAD V27 Launch (BIM section)" },
    ],
    searchQuery: "BricsCAD BIM official site:youtube.com/channel/UC7SDB0FsAnYhBAMNoKCZqWQ",
    officialUrl: "https://bricscad.octave.com/bricscad/bim",
    image: IMG.architecture,
  },
  {
    id: "bricscad-ultimate",
    name: "BricsCAD Ultimate",
    short: "Ultimate",
    label: "INTEGRATED CAD PLATFORM",
    icon: Layers,
    tagline: "Pro, Mechanical and BIM in one product level",
    overview:
      "Combines BricsCAD Pro, Mechanical and BIM capabilities in one product level, supporting 2D drafting, 3D modelling, mechanical design and BIM workflows.",
    features: [
      "BricsCAD Pro, Mechanical and BIM in one product level",
      "2D drafting and 3D modelling",
      "Mechanical design workflows",
      "BIM workflows",
    ],
    suitable: "Organisations working across multiple engineering and building-design disciplines.",
    includes: ["Pro", "Mechanical", "BIM"],
    stats: [
      { label: "Primary use", value: "Combined workflows" },
      { label: "Core capability", value: "Mechanical + BIM + Pro" },
      { label: "Level", value: "05 · Bundle" },
    ],
    videos: [
      { youtubeId: "mweBrLvqg6Y", title: "BricsCAD V27 Launch – full overview" },
      { youtubeId: "V0kJrhdS8mc", title: "Getting started with BricsCAD" },
    ],
    searchQuery: "BricsCAD Ultimate official site:youtube.com/channel/UC7SDB0FsAnYhBAMNoKCZqWQ",
    officialUrl: "https://bricscad.octave.com/bricscad/ultimate",
    image: IMG.collage,
  },
];

const GLANCE_ROWS = [
  { edition: "Lite", use: "2D drafting", cap: "DWG-based drafting and detailing", to: "bricscad-lite" },
  { edition: "Pro", use: "2D & 3D CAD", cap: "Direct 3D modelling and visualisation", to: "bricscad-pro" },
  { edition: "Mechanical", use: "Mechanical design", cap: "Assemblies, sheet metal and BOM", to: "bricscad-mechanical" },
  { edition: "BIM", use: "Building design", cap: "Intelligent BIM and IFC workflows", to: "bricscad-bim" },
  { edition: "Ultimate", use: "Combined workflows", cap: "Mechanical + BIM + Pro capabilities", to: "bricscad-ultimate" },
];

const ADDITIONAL_SOLUTIONS = [
  {
    id: "communicator",
    icon: RefreshCw,
    title: "Communicator for BricsCAD",
    kind: "3D CAD data exchange",
    text:
      "A 3D CAD data exchange solution for importing and exporting models between supported CAD formats. In BricsCAD V27, STEP and IGES are included with Pro and BIM; Mechanical and Ultimate support the broader Communicator format set.",
    note: "Installation and format availability depend on the active license and operating system.",
    href: OFFICIAL.communicator,
    cta: "Communicator documentation",
  },
  {
    id: "bricsys-247",
    icon: Cloud,
    title: "Bricsys 24/7",
    kind: "Cloud collaboration",
    text:
      "A cloud-based document management and collaboration platform for project teams. It helps organise project files, share information, manage document versions and coordinate review and approval workflows.",
    note: "",
    href: OFFICIAL.home,
    cta: "Visit the BricsCAD site",
  },
];

const LICENSING = [
  { icon: Key, title: "Perpetual", text: "Own your licence with a one-time purchase." },
  { icon: RefreshCw, title: "Subscription", text: "Pay as you go with a subscription licence." },
  { icon: Monitor, title: "Single-user", text: "A licence assigned to an individual user." },
  {
    icon: ShieldCheck,
    title: "Network multi-user",
    text: "A defined number of users access the available licence pool concurrently.",
  },
];

const WHY_POINTS = [
  "DWG-based CAD environment",
  "Tools for 2D drafting and 3D design",
  "Specialised mechanical and BIM workflows",
  "Customisation and automation capabilities",
  "Flexible licensing options across product levels",
];

const INDUSTRIES = [
  { label: "Engineering", href: "https://bricscad.octave.com/industries/engineering" },
  { label: "Product Designers", href: "https://bricscad.octave.com/industries/product-design-professionals" },
  { label: "Manufacturing Professionals", href: "https://bricscad.octave.com/industries/manufacturing-professionals" },
  { label: "Architecture", href: "https://bricscad.octave.com/industries/architecture" },
  { label: "Civil Engineering", href: "https://bricscad.octave.com/industries/civil-engineering" },
  { label: "Surveying", href: "https://bricscad.octave.com/industries/surveying" },
  { label: "General Contracting", href: "https://bricscad.octave.com/industries/general-contracting" },
  { label: "Subcontracting", href: "https://bricscad.octave.com/industries/subcontracting" },
];

const RESOURCES = [
  { icon: GraduationCap, title: "Learning Center", text: "Self-paced online courses on the fundamentals of BricsCAD.", href: OFFICIAL.learning },
  { icon: BookOpen, title: "Help Center", text: "Technical product documentation, FAQs and release information.", href: OFFICIAL.helpCenter },
  { icon: MessageSquare, title: "Community Forum", text: "Connect with the BricsCAD community and learn from your peers.", href: OFFICIAL.forum },
  { icon: LifeBuoy, title: "Migrating to BricsCAD", text: "Tips for CAD and IT administrators who are switching.", href: OFFICIAL.migrate },
];

const HERO_STATS = [
  { label: "Product levels", value: 5, suffix: "" },
  { label: "Free trial (days)", value: 30, suffix: "" },
  { label: "Platforms", value: 3, suffix: "", hint: "Windows · Mac · Linux" },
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
    const dur = 1400;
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

function useSpotlight(color = "rgba(30,120,200,0.18)") {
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

function SpotLayer({ background, z = "" }) {
  return (
    <motion.div
      aria-hidden="true"
      style={{ background }}
      className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${z}`}
    />
  );
}

const CONIC =
  "conic-gradient(from 0deg, transparent 0deg, #1E78C8 70deg, transparent 140deg, #4EA8FF 230deg, transparent 300deg)";

/* image with graceful fallback */
function SafeImg({ src, alt, className, fallback }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return fallback || null;
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
}

/* ========================================================================== */
/*  VIDEO PLAYER – loads YouTube only after click (fast + privacy friendly)   */
/* ========================================================================== */
function VideoPlayer({ product, reduce }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const video = product.videos[active] || { youtubeId: "", title: `${product.short} overview` };
  const hasId = Boolean(video.youtubeId);
  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(product.searchQuery || `BricsCAD ${product.short} official`)}`;
  const Icon = product.icon;

  const select = (i) => {
    setActive(i);
    setPlaying(false);
    setThumbFailed(false);
  };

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
            Official BricsCAD
          </span>
        </div>
      </div>

      {/* playlist chips */}
      {product.videos && product.videos.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {product.videos.map((v, i) => (
            <button
              key={v.youtubeId || i}
              type="button"
              onClick={() => select(i)}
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
        <Youtube className="h-3.5 w-3.5" /> More {product.short} videos on official channel
        <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
}

/* ========================================================================== */
/*  IMAGE PANEL                                                               */
/* ========================================================================== */
function ImagePanel({ product, reduce }) {
  const [failed, setFailed] = useState(false);
  const Icon = product.icon;
  const { background, onMove } = useSpotlight();

  const brandPanel = (
    <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1626] via-[#0B1220] to-[#070B14] sm:h-56">
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(78,168,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(78,168,255,.6) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <Icon className="absolute -bottom-6 -right-6 h-44 w-44 text-[#4EA8FF]/[0.07]" />
      <motion.div
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex items-center gap-3 rounded-2xl border border-[#1E78C8]/40 bg-[#08121C]/90 px-6 py-5 shadow-[0_0_40px_rgba(30,120,200,0.25)]"
      >
        <BrandLogo src={bricsCadIcon} alt="BricsCAD" fallbackText="BricsCAD" className="h-12 w-12" />
        <span className="font-display text-2xl font-bold text-white">{product.short}</span>
      </motion.div>
    </div>
  );

  return (
    <div
      onMouseMove={onMove}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0A1013] transition-colors duration-300 hover:border-[#4EA8FF]/50"
    >
      <SpotLayer background={background} />
      {product.image && !failed ? (
        <SafeImg
          src={product.image}
          alt={`${product.name} – official BricsCAD image`}
          className="h-48 w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 sm:h-56"
          fallback={brandPanel}
        />
      ) : (
        brandPanel
      )}
      <div className="relative flex items-center justify-between border-t border-white/10 bg-[#070B10] px-4 py-2.5 font-mono text-[11px] text-slate-400">
        <span>{product.name}</span>
        <span className="text-[#4EA8FF]">bricscad.octave.com</span>
      </div>
    </div>
  );
}

/* ========================================================================== */
/*  EDITION SECTION                                                           */
/* ========================================================================== */
function EditionSection({ edition, index, reduce }) {
  const flip = index % 2 === 1;
  const Icon = edition.icon;
  const { background, onMove } = useSpotlight("rgba(30,120,200,0.12)");

  return (
    <section
      id={edition.id}
      data-bc-section
      className="relative scroll-mt-40 border-b border-white/10 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* text */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : flip ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4EA8FF]">
                // 0{index + 1} · {edition.short}
              </span>
              <Badge variant="outline" className="border-[#1E78C8]/50 bg-[#1E78C8]/15 font-mono text-[11px] text-blue-300">
                {edition.label}
              </Badge>
            </div>

            <div className="mt-4 flex h-14 w-fit items-center gap-3 rounded-xl border border-[#1E78C8]/40 bg-[#08121C]/90 px-4 shadow-[0_0_24px_rgba(30,120,200,0.18)]">
              <BrandLogo src={bricsCadIcon} alt="BricsCAD icon" fallbackText="BricsCAD" className="h-9 w-9" />
              <span className="font-display text-lg font-bold text-white">{edition.name}</span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              {edition.name}
            </h2>
            <p className="mt-1 font-display text-base font-semibold text-[#4EA8FF]">{edition.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{edition.overview}</p>

            {edition.includes.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">Builds on</span>
                {edition.includes.map((inc) => (
                  <span
                    key={inc}
                    className="rounded-full border border-[#1E78C8]/40 bg-[#1E78C8]/10 px-3 py-1 font-mono text-[11px] text-blue-200"
                  >
                    {inc}
                  </span>
                ))}
              </div>
            )}

            <ul className="mt-6 space-y-2.5">
              {edition.features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 + i * 0.07, duration: 0.35 }}
                  className="group/li flex items-start gap-2.5 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4EA8FF] transition-transform group-hover/li:scale-125" />
                  <span>{f}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {edition.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:border-[#1E78C8]/50 hover:bg-[#1E78C8]/10"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{s.label}</div>
                  <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{s.value}</div>
                </div>
              ))}
            </div>

            {/* suitable for + GMMSPL */}
            <div
              onMouseMove={onMove}
              className="group relative mt-6 overflow-hidden rounded-xl border border-[#1E78C8]/30 bg-gradient-to-br from-[#0A1626] to-[#0B1218] p-4 transition-colors hover:border-[#4EA8FF]/60"
            >
              <SpotLayer background={background} />
              <div className="relative space-y-2.5 text-sm leading-relaxed text-slate-300">
                <p>
                  <span className="font-semibold text-white">Suitable for: </span>
                  {edition.suitable}
                </p>
                <p className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                  <span>
                    <span className="font-semibold text-white">With GMMSPL: </span>
                    product guidance, licensing assistance, demonstration and support for {edition.name}.
                  </span>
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
                  <span className="relative">Request a {edition.short} demo</span>
                </Link>
              </Button>
              <a
                href={edition.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-[#4EA8FF]/60 hover:bg-[#1E78C8]/10 hover:text-[#4EA8FF]"
              >
                Official {edition.short} page <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* media column – video + image (same pattern as PTC) */}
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
                    style={{ backgroundImage: CONIC }}
                  />
                )}
              </div>
              <div className="relative space-y-4 rounded-[15px] border border-[#1E78C8]/25 bg-[#0B1218] p-4 sm:p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#4EA8FF]">
                  <Icon className="h-4 w-4" /> Watch &amp; explore
                </div>
                <VideoPlayer product={edition} reduce={reduce} />
                <ImagePanel product={edition} reduce={reduce} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/*  AT A GLANCE TABLE                                                         */
/* ========================================================================== */
function GlanceTable({ reduce }) {
  const goTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <section id="bricscad-compare" data-bc-section className="relative scroll-mt-40 border-b border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4EA8FF]">// AT A GLANCE</span>
        <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
            Which BricsCAD edition fits?
          </h2>
          <a
            href={OFFICIAL.compare}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition-colors hover:text-[#4EA8FF]"
          >
            Official comparison of product levels <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-8 overflow-x-auto rounded-2xl border border-[#1E78C8]/30 bg-[#090D16]/90"
        >
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-[#0A1626] font-mono text-[11px] uppercase tracking-wider text-[#4EA8FF]">
                <th className="px-5 py-3.5 font-semibold">Edition</th>
                <th className="px-5 py-3.5 font-semibold">Primary use</th>
                <th className="px-5 py-3.5 font-semibold">Core capability</th>
                <th className="px-5 py-3.5" />
              </tr>
            </thead>
            <tbody>
              {GLANCE_ROWS.map((r, i) => (
                <motion.tr
                  key={r.edition}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                  className="group border-b border-white/[0.06] transition-colors last:border-b-0 hover:bg-[#1E78C8]/[0.08]"
                >
                  <td className="px-5 py-4 font-display font-bold text-white">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-5 w-[3px] rounded-full bg-[#1E78C8] transition-all duration-300 group-hover:h-6 group-hover:bg-[#4EA8FF]" />
                      {r.edition}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-300">{r.use}</td>
                  <td className="px-5 py-4 text-slate-300">{r.cap}</td>
                  <td className="px-5 py-4 text-right">
                    <a
                      href={`#${r.to}`}
                      onClick={goTo(r.to)}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#4EA8FF] opacity-70 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                    >
                      Details <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/*  ADDITIONAL SOLUTIONS                                                      */
/* ========================================================================== */
function AdditionalSolutions({ reduce }) {
  return (
    <section id="bricscad-solutions" data-bc-section className="relative scroll-mt-40 border-b border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4EA8FF]">// ADDITIONAL BRICSYS SOLUTIONS</span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
          Extend BricsCAD beyond the drawing board
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {ADDITIONAL_SOLUTIONS.map((s, i) => {
            const Icon = s.icon;
            return <SolutionCard key={s.id} s={s} Icon={Icon} i={i} reduce={reduce} />;
          })}
        </div>
      </div>
    </section>
  );
}

function SolutionCard({ s, Icon, i, reduce }) {
  const { background, onMove } = useSpotlight();
  return (
    <motion.div
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: i * 0.1 }}
      whileHover={reduce ? undefined : { y: -6 }}
      className="group relative overflow-hidden rounded-2xl border border-[#1E78C8]/30 bg-gradient-to-br from-[#0A1626] via-[#111827] to-[#0B1218] p-6 transition-all duration-300 hover:border-[#4EA8FF]/70 hover:shadow-[0_18px_48px_rgba(30,120,200,0.22)] sm:p-7"
    >
      <SpotLayer background={background} />
      <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#1E78C8] via-[#4EA8FF] to-[#00D2FF] transition-transform duration-300 group-hover:scale-x-100" />
      <div className="relative flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#4EA8FF]">{s.kind}</span>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1E78C8]/40 bg-[#1E78C8]/15 text-[#4EA8FF] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <h3 className="relative mt-4 font-display text-xl font-bold text-white transition-colors group-hover:text-[#4EA8FF] sm:text-2xl">
        {s.title}
      </h3>
      <p className="relative mt-3 text-sm leading-relaxed text-slate-300">{s.text}</p>
      {s.note && <p className="relative mt-3 text-xs leading-relaxed text-slate-500">{s.note}</p>}
      <a
        href={s.href}
        target="_blank"
        rel="noreferrer"
        className="relative mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4EA8FF] transition-colors hover:text-white"
      >
        {s.cta} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </motion.div>
  );
}

/* ========================================================================== */
/*  LICENSING + WHY                                                           */
/* ========================================================================== */
function LicensingAndWhy({ reduce }) {
  return (
    <section id="bricscad-licensing" data-bc-section className="relative scroll-mt-40 border-b border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4EA8FF]">// LICENSING OPTIONS</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              Choose how you license BricsCAD
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              BricsCAD editions are offered through perpetual and subscription licensing. Depending on the selected
              edition and commercial terms, customers can choose single-user or network multi-user licensing.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {LICENSING.map((l, i) => {
                const Icon = l.icon;
                return (
                  <motion.div
                    key={l.title}
                    initial={{ opacity: 0, y: 28, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    whileHover={reduce ? undefined : { y: -5 }}
                    className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#111827]/70 p-5 transition-all duration-300 hover:border-[#4EA8FF]/60 hover:bg-[#111827] hover:shadow-[0_14px_36px_rgba(30,120,200,0.2)]"
                  >
                    <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#1E78C8] to-[#4EA8FF] transition-transform duration-300 group-hover:scale-x-100" />
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1E78C8]/40 bg-[#1E78C8]/15 text-[#4EA8FF] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold text-white">{l.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{l.text}</p>
                  </motion.div>
                );
              })}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-slate-500">
              Please confirm current availability and terms with GMMSPL.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={OFFICIAL.pricing}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-[#4EA8FF]/60 hover:text-[#4EA8FF]"
              >
                Official plans &amp; pricing <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative h-full overflow-hidden rounded-2xl border border-[#1E78C8]/35 bg-gradient-to-br from-[#0A1626] via-[#111827] to-[#0B1218] p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#1E78C8]/20 blur-3xl" />
              <span className="relative font-mono text-xs uppercase tracking-[0.2em] text-[#4EA8FF]">// WHY BRICSCAD?</span>
              <h2 className="relative mt-3 font-display text-2xl font-bold text-white sm:text-3xl">A familiar, flexible CAD platform</h2>
              <ul className="relative mt-6 space-y-3.5">
                {WHY_POINTS.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.1, duration: 0.4 }}
                    className="flex items-start gap-3 text-sm text-slate-200"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E78C8]/25 text-[#4EA8FF]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                    {p}
                  </motion.li>
                ))}
              </ul>
              <a
                href={OFFICIAL.whyBricscad}
                target="_blank"
                rel="noreferrer"
                className="relative mt-7 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4EA8FF] transition-colors hover:text-white"
              >
                More on the official site <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/*  WATCH & LEARN                                                             */
/* ========================================================================== */
function WatchAndLearn({ reduce }) {
  return (
    <section id="bricscad-learn" data-bc-section className="relative scroll-mt-40 border-b border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4EA8FF]">// WATCH &amp; LEARN</span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
          Videos, training and community
        </h2>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-2xl p-[1.5px]">
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                {!reduce && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-[100%] opacity-40"
                    style={{ backgroundImage: CONIC }}
                  />
                )}
              </div>
              <div className="relative space-y-4 rounded-[15px] border border-[#1E78C8]/25 bg-[#0B1218] p-4 sm:p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#4EA8FF]">
                  <Youtube className="h-4 w-4" /> Official BricsCAD YouTube channel
                </div>
                <ChannelVideo reduce={reduce} />
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href={OFFICIAL.youtubeChannel}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:text-[#4EA8FF]"
                  >
                    <Youtube className="h-3.5 w-3.5" /> All videos on YouTube <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={OFFICIAL.v27Tutorials}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:text-[#4EA8FF]"
                  >
                    BricsCAD V27 tutorials <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {RESOURCES.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.a
                  key={r.title}
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, x: reduce ? 0 : 36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  whileHover={reduce ? undefined : { x: -4 }}
                  className="group flex items-start gap-4 rounded-xl border border-white/10 bg-[#111827]/70 p-4 transition-all duration-300 hover:border-[#4EA8FF]/60 hover:bg-[#111827] hover:shadow-[0_12px_32px_rgba(30,120,200,0.18)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1E78C8]/40 bg-[#1E78C8]/15 text-[#4EA8FF] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center justify-between font-display text-sm font-bold text-white transition-colors group-hover:text-[#4EA8FF]">
                      {r.title}
                      <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4EA8FF]" />
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-400">{r.text}</span>
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>

        <div className="mt-14">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4EA8FF]">// BUILT FOR</span>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {INDUSTRIES.map((ind, i) => (
              <motion.a
                key={ind.label}
                href={ind.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, type: "spring", stiffness: 260, damping: 18 }}
                whileHover={reduce ? undefined : { y: -3 }}
                className="rounded-full border border-[#1E78C8]/35 bg-[#1E78C8]/10 px-4 py-1.5 font-mono text-xs text-blue-200 transition-all hover:border-[#4EA8FF] hover:bg-[#1E78C8]/25 hover:text-white hover:shadow-[0_0_18px_rgba(30,120,200,0.4)]"
              >
                {ind.label}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Channel playlist player (used in Watch & Learn) */
function ChannelVideo({ reduce }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="group relative aspect-video overflow-hidden rounded-xl border border-[#1E78C8]/40 bg-[#04080F] shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/videoseries?list=${OFFICIAL.youtubeUploadsPlaylist}&autoplay=1&rel=0&modestbranding=1`}
          title="Official BricsCAD YouTube channel – latest videos"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <>
          <SafeImg
            src={IMG.v27Keynote}
            alt="BricsCAD V27 launch"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            fallback={<div className="h-full w-full bg-gradient-to-br from-[#0A1626] via-[#0B1220] to-[#060A12]" />}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/90 via-[#050810]/25 to-transparent" />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play the latest BricsCAD videos"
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
          <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between">
            <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-sm">
              Latest from the official BricsCAD channel
            </span>
            <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#4EA8FF] backdrop-blur-sm">
              Official
            </span>
          </div>
        </>
      )}
    </div>
  );
}

/* ========================================================================== */
/*  PAGE                                                                      */
/* ========================================================================== */
const TABS = [
  ...EDITIONS.map((e) => ({ id: e.id, label: e.short, icon: e.icon })),
  { id: "bricscad-compare", label: "Compare", icon: Layers },
  { id: "bricscad-solutions", label: "Add-ons", icon: Cloud },
  { id: "bricscad-licensing", label: "Licensing", icon: Key },
  { id: "bricscad-learn", label: "Learn", icon: GraduationCap },
];

export default function BricsCadProductsPage() {
  const reduce = useReducedMotion();
  const location = useLocation();
  const [activeId, setActiveId] = useState(TABS[0].id);

  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const heroRef = useRef(null);
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const orbY = useTransform(heroP, [0, 1], [0, 120]);
  const imgY = useTransform(heroP, [0, 1], [0, 40]);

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

  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-bc-section]"));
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
    <main id="products-bricscad" className="relative overflow-x-clip bg-[#090D16] text-slate-100">
      <motion.div
        style={{ scaleX: reduce ? 0 : bar }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#1E78C8] via-[#4EA8FF] to-[#FF6B00]"
      />

      {/* ------------------------------ HERO ------------------------------ */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-white/10 pb-16 pt-14 md:pb-24 md:pt-20">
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
        <motion.div style={{ y: reduce ? 0 : orbY }} className="pointer-events-none absolute -left-24 -top-24">
          <motion.div
            animate={reduce ? undefined : { x: [0, 40, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="h-96 w-96 rounded-full bg-[#1E78C8]/20 blur-3xl"
          />
        </motion.div>
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4EA8FF]">// PRODUCTS · BRICSCAD</span>
                <Badge variant="outline" className="border-[#1E78C8]/50 bg-[#1E78C8]/15 font-mono text-[11px] text-blue-300">
                  V27 available
                </Badge>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-5 flex flex-wrap items-center gap-3"
              >
                <div className="inline-flex h-14 items-center gap-3 rounded-xl border border-[#1E78C8]/45 bg-[#08121C]/90 px-5 shadow-[0_0_30px_rgba(30,120,200,0.2)]">
                  <BrandLogo src={bricsCadIcon} alt="BricsCAD" fallbackText="BricsCAD" className="h-9 w-9" />
                  <span className="font-display text-xl font-bold tracking-tight text-white">BricsCAD</span>
                </div>
                <div className="inline-flex h-14 items-center gap-2.5 rounded-xl border border-white/10 bg-black/60 px-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Bricsys now part of</span>
                  <SafeImg
                    src={IMG.octaveLogo}
                    alt="Octave"
                    className="h-6 w-auto"
                    fallback={<span className="font-display text-sm font-bold text-white">Octave</span>}
                  />
                </div>
              </motion.div>

              <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-[54px]">
                {["Complete", "CAD", "Solutions", "for", "Design,", "Engineering", "&", "Manufacturing"].map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: reduce ? 0 : "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className={`inline-block ${
                        i >= 5 ? "bg-gradient-to-r from-[#4EA8FF] via-[#7CC4FF] to-[#00D2FF] bg-clip-text text-transparent" : ""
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
                transition={{ delay: 0.75 }}
                className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                GM Manufacturing Services Pvt. Ltd. (GMMSPL) offers BricsCAD solutions for 2D drafting, 3D modelling,
                mechanical product design and Building Information Modelling (BIM). BricsCAD uses the DWG format, helping
                teams work with familiar CAD workflows across a range of design disciplines.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <a
                  href="#bricscad-lite"
                  onClick={goTo("bricscad-lite")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E78C8] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#2B8BE0] hover:shadow-[0_0_30px_rgba(30,120,200,0.6)]"
                >
                  Explore editions <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={OFFICIAL.trial}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-[#4EA8FF]/60 hover:text-[#4EA8FF]"
                >
                  <Download className="h-4 w-4" /> Free 30-day trial
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00]/10 px-5 py-2.5 text-sm font-semibold text-orange-200 transition-all hover:bg-[#FF6B00] hover:text-white hover:shadow-[0_0_28px_rgba(255,107,0,0.5)]"
                >
                  <Mail className="h-4 w-4" /> Talk to GMMSPL
                </Link>
              </motion.div>
            </div>

            {/* hero visual */}
            <motion.div
              initial={{ opacity: 0, x: reduce ? 0 : 50, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-2xl p-[1.5px]">
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                  {!reduce && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="absolute -inset-[100%] opacity-50"
                      style={{ backgroundImage: CONIC }}
                    />
                  )}
                </div>
                <div className="relative overflow-hidden rounded-[15px] border border-[#1E78C8]/30 bg-[#08121C] p-3 shadow-[0_24px_65px_rgba(0,0,0,0.7)] sm:p-4">
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#050912]">
                    <motion.div style={{ y: reduce ? 0 : imgY }}>
                      <SafeImg
                        src={IMG.collage}
                        alt="BricsCAD 2D drawings, 3D models and BIM views"
                        className="h-auto w-full object-cover"
                        fallback={
                          <div className="flex h-72 items-center justify-center bg-gradient-to-br from-[#0A1626] to-[#070B14]">
                            <BrandLogo src={bricsCadIcon} alt="BricsCAD" fallbackText="BricsCAD" className="h-24 w-24 opacity-90" />
                          </div>
                        }
                      />
                    </motion.div>
                    {!reduce && (
                      <motion.div
                        aria-hidden="true"
                        animate={{ x: ["-120%", "320%"] }}
                        transition={{ duration: 5, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
                        className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      />
                    )}
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-[#4EA8FF]">
                      <Sparkles className="h-3.5 w-3.5 text-[#FF6B00]" /> 2D · 3D · Mechanical · BIM
                    </span>
                    <span>Windows · Mac · Linux</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* edition mosaic */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {EDITIONS.map((e, i) => {
              const Icon = e.icon;
              return (
                <motion.a
                  key={e.id}
                  href={`#${e.id}`}
                  onClick={goTo(e.id)}
                  initial={{ opacity: 0, y: 28, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
                  whileHover={reduce ? undefined : { y: -6, scale: 1.03 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#1E78C8]/30 bg-gradient-to-br from-[#0A1626] via-[#111827] to-[#0B1218] p-4 transition-all duration-300 hover:border-[#4EA8FF]/70 hover:shadow-[0_16px_40px_rgba(30,120,200,0.25)]"
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#1E78C8] to-[#4EA8FF] transition-transform duration-300 group-hover:scale-x-100" />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#4EA8FF]">0{i + 1}</span>
                    <Icon className="h-5 w-5 text-[#4EA8FF] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125" />
                  </div>
                  <div className="mt-3">
                    <div className="font-display text-base font-bold text-white transition-colors group-hover:text-[#4EA8FF]">{e.short}</div>
                    <div className="mt-0.5 line-clamp-2 font-mono text-[10px] uppercase tracking-wide text-slate-400">{e.label}</div>
                  </div>
                </motion.a>
              );
            })}
          </div>

          {/* stats */}
          <div className="mt-8 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90">
            {HERO_STATS.map((s, i) => (
              <div key={s.label} className="group relative border-r border-white/10 p-5 transition-colors last:border-r-0 hover:bg-white/[0.04] sm:p-7">
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#1E78C8] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
                <div className={`font-display text-2xl font-bold sm:text-4xl ${i === 1 ? "text-[#FF6B00]" : "text-[#4EA8FF]"}`}>
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:text-xs">{s.label}</div>
                {s.hint && <div className="mt-0.5 hidden font-mono text-[10px] text-slate-500 sm:block">{s.hint}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------ STICKY TABS ------------------------ */}
      <div className="sticky top-[76px] z-30 border-b border-white/10 bg-[#090D16]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex min-w-max items-center gap-1 py-2.5" aria-label="BricsCAD sections">
            {TABS.map((t) => {
              const Icon = t.icon;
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
                      layoutId="bc-tab-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-[#4EA8FF]/50 bg-[#1E78C8]/20 shadow-[0_0_20px_rgba(30,120,200,0.3)]"
                    />
                  )}
                  <Icon className={`relative h-4 w-4 ${isActive ? "text-[#4EA8FF]" : ""}`} />
                  <span className="relative">{t.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ------------------------ CONTENT ------------------------ */}
      {EDITIONS.map((e, i) => (
        <EditionSection key={e.id} edition={e} index={i} reduce={reduce} />
      ))}
      <GlanceTable reduce={reduce} />
      <AdditionalSolutions reduce={reduce} />
      <LicensingAndWhy reduce={reduce} />
      <WatchAndLearn reduce={reduce} />

      {/* ------------------------ CTA ------------------------ */}
      <section className="relative py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-3xl border border-[#1E78C8]/35 bg-gradient-to-br from-[#0A1626] via-[#111827] to-[#160E0A] p-8 text-center transition-all duration-300 hover:border-[#4EA8FF]/70 hover:shadow-[0_0_60px_rgba(30,120,200,0.22)] sm:p-12"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#1E78C8] via-[#4EA8FF] to-[#FF6B00]" />
            <BrandLogo src={bricsCadIcon} alt="BricsCAD" fallbackText="BricsCAD" className="mx-auto h-12 w-12" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">
              Need help selecting the right BricsCAD edition?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
              Contact GM Manufacturing Services Pvt. Ltd. for product guidance, licensing assistance, a demonstration
              and support.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)]"
              >
                <Mail className="h-4 w-4" /> Contact GMMSPL
              </Link>
              <a
                href={OFFICIAL.trial}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#4EA8FF]/60 hover:text-[#4EA8FF]"
              >
                <Download className="h-4 w-4" /> Start free trial
              </a>
            </div>
          </motion.div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-[11px] leading-relaxed text-slate-500">
            Product capabilities, supported file formats, operating-system support and licensing terms may vary by
            release and configuration. Please confirm current details with GMMSPL or the official{" "}
            <a href={OFFICIAL.helpCenter} target="_blank" rel="noreferrer" className="underline hover:text-[#4EA8FF]">
              Bricsys Help Center
            </a>
            . BricsCAD is a product of Octave (Bricsys); all trademarks belong to their respective owners.
          </p>
        </div>
      </section>
    </main>
  );
}