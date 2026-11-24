import React, { useMemo, useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  Flag,
  Rocket,
  Users,
  Award,
  Globe,
  Cpu,
  Building2,
  GraduationCap,
  Target,
  Sparkles,
  TrendingUp,
  Layers,
  Box,
  Activity,
  Landmark,
  Glasses,
  Code2,
  Briefcase,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

/* -------------------------------------------------------------------------- */
/*  THEMES (full class strings so Tailwind can detect them)                   */
/* -------------------------------------------------------------------------- */
const THEMES = {
  ptc: {
    card: "border-emerald-500/30 bg-gradient-to-br from-[#0E1B1A] via-[#111827] to-[#0B1218] hover:border-emerald-400/80 hover:shadow-[0_18px_48px_rgba(16,185,129,0.22)]",
    topBar: "bg-gradient-to-r from-emerald-400 via-green-400 to-teal-300",
    tag: "text-emerald-400",
    iconBox:
      "text-emerald-400 group-hover:border-emerald-400/60 group-hover:bg-emerald-500/15",
    title: "group-hover:text-emerald-400",
    pill: "border-emerald-500/30 bg-emerald-500/10 text-emerald-200",
    node: "border-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.7)]",
    year: "from-emerald-300 to-teal-200",
    glow: "bg-emerald-500/20",
  },
  cimatron: {
    card: "border-[#E31E24]/30 bg-gradient-to-br from-[#1C0D10] via-[#111827] to-[#0B0E17] hover:border-[#E31E24]/80 hover:shadow-[0_18px_48px_rgba(227,30,36,0.22)]",
    topBar: "bg-gradient-to-r from-[#E31E24] via-[#FF4D52] to-[#FF6B00]",
    tag: "text-[#FF4D52]",
    iconBox:
      "text-[#FF4D52] group-hover:border-[#E31E24]/60 group-hover:bg-[#E31E24]/15",
    title: "group-hover:text-[#FF4D52]",
    pill: "border-[#E31E24]/30 bg-[#E31E24]/10 text-red-200",
    node: "border-[#FF4D52] shadow-[0_0_18px_rgba(227,30,36,0.7)]",
    year: "from-[#FF4D52] to-[#FF6B00]",
    glow: "bg-[#E31E24]/20",
  },
  altair: {
    card: "border-[#0088CE]/30 bg-gradient-to-br from-[#0B1724] via-[#111827] to-[#090F1A] hover:border-[#0088CE]/80 hover:shadow-[0_18px_48px_rgba(0,136,206,0.22)]",
    topBar: "bg-gradient-to-r from-[#0088CE] via-[#38BDF8] to-[#00D2FF]",
    tag: "text-[#38BDF8]",
    iconBox:
      "text-[#38BDF8] group-hover:border-[#0088CE]/60 group-hover:bg-[#0088CE]/15",
    title: "group-hover:text-[#38BDF8]",
    pill: "border-[#0088CE]/30 bg-[#0088CE]/10 text-sky-200",
    node: "border-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.7)]",
    year: "from-[#38BDF8] to-[#00D2FF]",
    glow: "bg-[#0088CE]/20",
  },
  cyan: {
    card: "border-white/10 bg-[#111827]/75 hover:border-[#00D2FF]/70 hover:bg-[#111827] hover:shadow-[0_16px_45px_rgba(0,210,255,0.18)]",
    topBar: "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00]",
    tag: "text-[#00D2FF]",
    iconBox:
      "text-[#00D2FF] group-hover:border-[#00D2FF]/50 group-hover:bg-[#00D2FF]/15",
    title: "group-hover:text-[#00D2FF]",
    pill: "border-white/10 bg-[#090D16]/80 text-slate-300",
    node: "border-[#00D2FF] shadow-[0_0_18px_rgba(0,210,255,0.7)]",
    year: "from-[#00D2FF] to-[#FF6B00]",
    glow: "bg-[#00D2FF]/20",
  },
};

/* -------------------------------------------------------------------------- */
/*  DUMMY DATA  (2016 → 2027)                                                 */
/*  Facts such as PTC, Cimatron, Altair, Bricsys, MESYS, Graebert, talent     */
/*  services, CAD customization, AR and Government verticals are taken from   */
/*  gmmspl.com. Numbers and dates are placeholders – replace with real ones.  */
/* -------------------------------------------------------------------------- */
const CURRENT_YEAR = 2026;

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "partnership", label: "Partnerships" },
  { id: "product", label: "Products" },
  { id: "service", label: "Services" },
  { id: "growth", label: "Growth" },
];

const MILESTONES = [
  {
    year: 2016,
    category: "growth",
    theme: "cyan",
    icon: Flag,
    title: "GMMSPL Founded in Nashik",
    description:
      "GM Manufacturing Services Pvt. Ltd. starts operations with a small engineering-support team and a clear mission: be the extended arm of our customers' engineering teams.",
    stat: { value: "10", label: "Founding Team" },
    tags: ["Foundation", "Nashik HQ"],
  },
  {
    year: 2017,
    category: "partnership",
    theme: "ptc",
    icon: Box,
    title: "PTC Creo Channel Partnership",
    description:
      "Became an authorised PTC reseller, bringing consultative top-down design with Creo to manufacturers across Maharashtra.",
    stat: { value: "40+", label: "First Creo Customers" },
    tags: ["PTC Creo", "CAD"],
  },
  {
    year: 2018,
    category: "partnership",
    theme: "cimatron",
    icon: Layers,
    title: "Cimatron Tooling Portfolio Added",
    description:
      "Launched Cimatron Mold Design, Press Tools, Electrodes and CAM to serve toolmakers and die-makers.",
    stat: { value: "4", label: "Cimatron Modules" },
    tags: ["Mold", "Press Tool", "CAM"],
  },
  {
    year: 2019,
    category: "product",
    theme: "ptc",
    icon: Cpu,
    title: "Windchill PLM & Mathcad Rollouts",
    description:
      "First enterprise PLM implementations went live, together with Mathcad for engineering calculations.",
    stat: { value: "12", label: "PLM Go-Lives" },
    tags: ["Windchill", "Mathcad"],
  },
  {
    year: 2020,
    category: "service",
    theme: "cyan",
    icon: Users,
    title: "100% Remote Support During Lockdown",
    description:
      "Moved technical support, training and onboarding online, keeping customers productive through the pandemic.",
    stat: { value: "24/7", label: "Online Support" },
    tags: ["Remote", "Training"],
  },
  {
    year: 2021,
    category: "service",
    theme: "cyan",
    icon: Briefcase,
    title: "Talent Acquisition Services Launched",
    description:
      "Introduced recruitment, contract staffing, training & placement and corporate training programs.",
    stat: { value: "300+", label: "Engineers Placed" },
    tags: ["Recruitment", "Staffing"],
  },
  {
    year: 2022,
    category: "service",
    theme: "cyan",
    icon: Code2,
    title: "CAD Customization & Automation Lab",
    description:
      "Built a dedicated lab for parameter drivers, macros and BOM/model automation across PTC and Cimatron.",
    stat: { value: "60+", label: "Automations Delivered" },
    tags: ["APIs", "Automation"],
  },
  {
    year: 2023,
    category: "product",
    theme: "ptc",
    icon: Glasses,
    title: "Vuforia AR & Arbortext Offerings",
    description:
      "Expanded the digital thread with industrial augmented reality and technical publication solutions.",
    stat: { value: "15", label: "AR Pilots" },
    tags: ["Vuforia", "Arbortext", "AR"],
  },
  {
    year: 2024,
    category: "partnership",
    theme: "altair",
    icon: Activity,
    title: "Altair, Bricsys, MESYS & Graebert Onboarded",
    description:
      "Added multiphysics simulation, DWG-based CAD and machine element calculation to the partner suite.",
    stat: { value: "4", label: "New Partners" },
    tags: ["Altair", "BricsCAD", "MESYS", "ARES"],
  },
  {
    year: 2025,
    category: "growth",
    theme: "cyan",
    icon: Award,
    title: "650+ Satisfied Customers",
    description:
      "Crossed 650 customers and a 40+ strong engineering and growth team, with repeat business above 80%.",
    stat: { value: "650+", label: "Customers" },
    tags: ["Customer Success", "Scale"],
  },
  {
    year: 2026,
    category: "service",
    theme: "altair",
    icon: Landmark,
    title: "E-Governance & Smart Cities Practice",
    description:
      "Opened the government vertical with digital governance and smart-city engineering programs.",
    stat: { value: "3", label: "Pilot Cities" },
    tags: ["E-Governance", "Smart Cities"],
  },
  {
    year: 2027,
    category: "growth",
    theme: "ptc",
    icon: Rocket,
    title: "Pan-India Engineering Hub",
    description:
      "Planned multi-city delivery centres and an AI-assisted support desk for faster resolution.",
    stat: { value: "3", label: "New Hubs" },
    tags: ["Expansion", "AI Support"],
  },
];

const GOALS = [
  {
    year: 2030,
    theme: "altair",
    icon: Target,
    title: "Vision 2030: National Engineering Leader",
    description:
      "Become the most trusted CAD, PLM and simulation partner for Indian manufacturers.",
    progress: 48,
    targets: [
      { label: "Customers", value: 1500, suffix: "+" },
      { label: "Team Size", value: 120, suffix: "+" },
      { label: "Cities Served", value: 25, suffix: "" },
    ],
    bullets: [
      "Launch a full-stack PLM + AR + simulation bundle",
      "Open 3 regional delivery centres",
      "Train 5,000 engineers through our academy",
    ],
  },
  {
    year: 2035,
    theme: "ptc",
    icon: Sparkles,
    title: "Vision 2035: Global Digital-Thread Partner",
    description:
      "Deliver end-to-end digital engineering and smart-governance solutions across Asia and beyond.",
    progress: 18,
    targets: [
      { label: "Customers", value: 5000, suffix: "+" },
      { label: "Team Size", value: 400, suffix: "+" },
      { label: "Countries", value: 10, suffix: "" },
    ],
    bullets: [
      "Own AI-driven design automation IP",
      "Operate smart-city programs at scale",
      "Become a top-tier global channel partner",
    ],
  },
];

const SUMMARY_METRICS = [
  { label: "Years of Operation", value: 9, suffix: "+" },
  { label: "Satisfied Customers", value: 650, suffix: "+" },
  { label: "Team Members", value: 40, suffix: "+" },
  { label: "Partner Brands", value: 8, suffix: "" },
];

/* -------------------------------------------------------------------------- */
/*  HELPERS                                                                   */
/* -------------------------------------------------------------------------- */
function Counter({ to, suffix = "", duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

function getStatus(year) {
  if (year < CURRENT_YEAR) return "done";
  if (year === CURRENT_YEAR) return "current";
  return "upcoming";
}

const STATUS_UI = {
  done: { label: "Completed", icon: CheckCircle2, cls: "text-emerald-400" },
  current: { label: "In progress", icon: Activity, cls: "text-[#00D2FF]" },
  upcoming: { label: "Planned", icon: Clock3, cls: "text-[#FF6B00]" },
};

/* -------------------------------------------------------------------------- */
/*  SECTIONS                                                                  */
/* -------------------------------------------------------------------------- */
function Hero({ reduce }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0B101D] pt-28 pb-16 md:pt-36 md:pb-24">
      <motion.div
        animate={reduce ? undefined : { x: [0, 50, 0], y: [0, 24, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-10 left-1/3 h-96 w-96 rounded-full bg-[#00D2FF]/10 blur-3xl"
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, -40, 0], y: [0, -18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-20 right-10 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
            // ABOUT · MILESTONE JOURNEY
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            From 2016 to 2035:{" "}
            <span className="bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent">
              Our Engineering Journey
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Nine-plus years of growth, key partnerships and enterprise delivery
            — and the goals we are building toward for 2030 and 2035.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#timeline"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00D2FF] to-[#0088CE] px-5 py-2.5 text-sm font-semibold text-[#06101C] transition-all hover:shadow-[0_0_30px_rgba(0,210,255,0.45)]"
            >
              Explore Timeline <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#future-goals"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-slate-200 transition-all hover:border-[#FF6B00]/70 hover:text-[#FF6B00] hover:shadow-[0_0_24px_rgba(255,107,0,0.25)]"
            >
              Future Goals <Target className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Summary metrics */}
        <div className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90 lg:grid-cols-4">
          {SUMMARY_METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative border-b border-white/10 p-6 transition-colors duration-300 hover:bg-white/[0.04] sm:p-8 lg:border-b-0 lg:border-r last:border-r-0"
            >
              <span className="absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#00D2FF] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
              <div
                className={`font-display text-3xl font-bold sm:text-4xl ${
                  i % 2 === 0 ? "text-[#00D2FF]" : "text-[#FF6B00]"
                }`}
              >
                <Counter to={m.value} suffix={m.suffix} />
              </div>
              <div className="mt-1.5 font-mono text-xs uppercase tracking-wider text-slate-400 group-hover:text-slate-200">
                {m.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FilterBar({ active, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {CATEGORIES.map((c) => {
        const isActive = active === c.id;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onChange(c.id)}
            className={`relative rounded-full border px-4 py-1.5 font-mono text-xs transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] ${
              isActive
                ? "border-[#00D2FF]/70 bg-[#00D2FF]/10 text-[#00D2FF] shadow-[0_0_18px_rgba(0,210,255,0.25)]"
                : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/30 hover:text-slate-200"
            }`}
          >
            {c.label}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  FLAG MARKER  (pole + waving pennant + year chip)                          */
/* -------------------------------------------------------------------------- */
const FLAG_FILL = {
  ptc: "#10B981",
  cimatron: "#E31E24",
  altair: "#0088CE",
  cyan: "#00D2FF",
};

function FlagMarker({ item, reduce, labelSide = "right" }) {
  const theme = THEMES[item.theme];
  const status = getStatus(item.year);
  const fill = FLAG_FILL[item.theme];

  return (
    <motion.a
      href={`#milestone-${item.year}`}
      initial={{ opacity: 0, y: -24, scale: 0.6 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ type: "spring", stiffness: 240, damping: 16, delay: 0.1 }}
      whileHover={reduce ? undefined : { scale: 1.12 }}
      aria-label={`Milestone ${item.year}`}
      className="group/flag relative flex items-end focus:outline-none"
    >
      {/* base on the path */}
      <span
        className={`relative z-10 block h-4 w-4 shrink-0 rounded-full border-2 bg-[#0B101D] ${theme.node}`}
      >
        {status === "current" && !reduce && (
          <span className="absolute inset-0 animate-ping rounded-full bg-[#00D2FF]/60" />
        )}
      </span>

      {/* pole + pennant */}
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        className="absolute -top-14 left-[7px] overflow-visible"
        aria-hidden="true"
      >
        <line x1="1" y1="62" x2="1" y2="2" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <motion.path
          d="M3 4 L52 4 L42 17 L52 30 L3 30 Z"
          fill={fill}
          style={{ originX: 0, originY: 0.5, filter: `drop-shadow(0 0 8px ${fill}99)` }}
          animate={reduce ? undefined : { scaleX: [1, 0.88, 1.04, 0.92, 1], skewY: [0, 3, -2, 2, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <text
          x="10"
          y="22"
          fill="#06101C"
          fontSize="12"
          fontWeight="700"
          fontFamily="ui-monospace, monospace"
        >
          {String(item.year).slice(2)}
        </text>
      </svg>

      {/* year label */}
      <span
        className={`absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#090D16]/90 px-2 py-0.5 font-mono text-[11px] ${theme.tag} md:block ${
          labelSide === "right" ? "left-7" : "right-7"
        }`}
      >
        {item.year}
      </span>
    </motion.a>
  );
}

/* -------------------------------------------------------------------------- */
/*  MILESTONE CARD (content only)                                             */
/* -------------------------------------------------------------------------- */
function MilestoneCard({ item, fromLeft, reduce, className = "" }) {
  const theme = THEMES[item.theme];
  const Icon = item.icon;
  const status = STATUS_UI[getStatus(item.year)];
  const StatusIcon = status.icon;

  return (
    <motion.article
      id={`milestone-${item.year}`}
      initial={{ opacity: 0, x: reduce ? 0 : fromLeft ? -70 : 70, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={reduce ? undefined : { y: -6 }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-300 sm:p-7 ${theme.card} ${className}`}
    >
      <span
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${theme.topBar}`}
      />
      <span
        className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${theme.glow}`}
      />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <div
            className={`bg-gradient-to-r bg-clip-text font-display text-4xl font-bold text-transparent sm:text-5xl ${theme.year}`}
          >
            {item.year}
          </div>
          <div className={`mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] ${status.cls}`}>
            <StatusIcon className="h-3.5 w-3.5" />
            {status.label}
          </div>
        </div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#090D16] transition-all duration-300 group-hover:rotate-3 group-hover:scale-110 ${theme.iconBox}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <h3 className={`relative mt-4 font-display text-xl font-bold text-white transition-colors duration-200 sm:text-2xl ${theme.title}`}>
        {item.title}
      </h3>
      <p className="relative mt-2.5 text-sm leading-relaxed text-slate-400 transition-colors group-hover:text-slate-300">
        {item.description}
      </p>

      <div className="relative mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.08] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <Badge
              key={t}
              variant="outline"
              className={`font-mono text-[11px] transition-transform duration-200 group-hover:-translate-y-0.5 ${theme.pill}`}
            >
              {t}
            </Badge>
          ))}
        </div>
        <div className="text-right">
          <div className={`font-display text-xl font-bold ${theme.tag}`}>{item.stat.value}</div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            {item.stat.label}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* -------------------------------------------------------------------------- */
/*  SNAKE (zig-zag) PATH TIMELINE  – desktop                                  */
/* -------------------------------------------------------------------------- */
const ROW_H = 400; // vertical distance between two flags

function SnakeTimeline({ items, reduce }) {
  const wrapRef = useRef(null);
  const [width, setWidth] = useState(1000);

  useEffect(() => {
    if (!wrapRef.current) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start 65%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const n = items.length;
  const totalH = n * ROW_H;
  const xR = width * 0.75;
  const xL = width * 0.25;
  const px = (i) => (i % 2 === 0 ? xR : xL);
  const py = (i) => i * ROW_H + ROW_H / 2;

  const d = useMemo(() => {
    if (n === 0) return "";
    let path = `M ${px(0)} 0 L ${px(0)} ${py(0)}`;
    for (let i = 0; i < n - 1; i++) {
      path += ` C ${px(i)} ${py(i) + ROW_H * 0.6}, ${px(i + 1)} ${py(i + 1) - ROW_H * 0.6}, ${px(i + 1)} ${py(i + 1)}`;
    }
    path += ` L ${px(n - 1)} ${totalH}`;
    return path;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, width]);

  return (
    <div ref={wrapRef} className="relative hidden md:block" style={{ height: totalH }}>
      <svg
        width={width}
        height={totalH}
        viewBox={`0 0 ${width} ${totalH}`}
        className="pointer-events-none absolute inset-0 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="snake-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={totalH}>
            <stop offset="0%" stopColor="#00D2FF" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
          <filter id="snake-glow" x="-20%" y="-5%" width="140%" height="110%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* road */}
        <path d={d} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="14" strokeLinecap="round" />
        {/* dashed lane */}
        <path d={d} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeDasharray="4 12" strokeLinecap="round" />
        {/* glowing progress */}
        <motion.path
          d={d}
          fill="none"
          stroke="url(#snake-grad)"
          strokeWidth="5"
          strokeLinecap="round"
          filter="url(#snake-glow)"
          style={{ pathLength: reduce ? 1 : progress }}
        />
      </svg>

      {items.map((item, i) => {
        const flagRight = i % 2 === 0; // flag on right → card on left
        return (
          <React.Fragment key={item.year}>
            {/* Flag on the path */}
            <div
              className="absolute z-10"
              style={{
                left: `${(px(i) / width) * 100}%`,
                top: py(i),
                transform: "translate(-8px, -8px)",
              }}
            >
              <FlagMarker item={item} reduce={reduce} labelSide={flagRight ? "right" : "left"} />
            </div>

            {/* Card on the opposite side */}
            <div
              className="absolute w-[44%]"
              style={{
                top: py(i),
                transform: "translateY(-50%)",
                [flagRight ? "left" : "right"]: 0,
              }}
            >
              <MilestoneCard item={item} fromLeft={flagRight} reduce={reduce} />
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  MOBILE: wavy rail with flags                                              */
/* -------------------------------------------------------------------------- */
function MobileTimeline({ items, reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <div ref={ref} className="relative md:hidden">
      <div className="absolute bottom-0 left-[15px] top-0 w-px border-l border-dashed border-white/20" />
      <motion.div
        style={{ scaleY: reduce ? 1 : progress }}
        className="absolute bottom-0 left-[13px] top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#00D2FF] via-emerald-400 to-[#FF6B00] shadow-[0_0_14px_rgba(0,210,255,0.7)]"
      />
      <div className="space-y-10">
        {items.map((item, i) => (
          <div key={item.year} className="relative pl-12 pt-8">
            <div className="absolute left-[8px] top-12 z-10">
              <FlagMarker item={item} reduce={reduce} />
            </div>
            <MilestoneCard item={item} fromLeft={i % 2 === 0} reduce={reduce} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Timeline({ reduce }) {
  const [filter, setFilter] = useState("all");
  const items = useMemo(
    () => MILESTONES.filter((m) => filter === "all" || m.category === filter),
    [filter]
  );

  return (
    <section
      id="timeline"
      className="relative overflow-hidden border-b border-white/10 bg-[#0B101D] py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
              // 2016 → 2027
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
              Key Milestones Over the Years
            </h2>
          </div>
          <FilterBar active={filter} onChange={setFilter} />
        </motion.div>

        <div className="mt-14">
          {/* key forces a clean re-mount (and re-animation) when the filter changes */}
          <SnakeTimeline key={`s-${filter}`} items={items} reduce={reduce} />
          <MobileTimeline key={`m-${filter}`} items={items} reduce={reduce} />
        </div>
      </div>
    </section>
  );
}

function GoalCard({ goal, index, reduce }) {
  const theme = THEMES[goal.theme];
  const Icon = goal.icon;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: reduce ? 0 : index === 0 ? -50 : 50, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
      whileHover={reduce ? undefined : { y: -6 }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border p-7 transition-all duration-300 sm:p-8 ${theme.card}`}
    >
      <span
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${theme.topBar}`}
      />
      <span
        className={`pointer-events-none absolute -left-10 -bottom-10 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${theme.glow}`}
      />
      {/* Shimmer */}
      {!reduce && (
        <motion.div
          animate={{ x: ["-100%", "250%"] }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            repeatDelay: 3,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent"
        />
      )}

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <span
            className={`font-mono text-[11px] uppercase tracking-widest ${theme.tag}`}
          >
            // FUTURE GOAL
          </span>
          <div
            className={`mt-2 bg-gradient-to-r bg-clip-text font-display text-6xl font-bold text-transparent sm:text-7xl ${theme.year}`}
          >
            {goal.year}
          </div>
        </div>
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#090D16] transition-all duration-300 group-hover:rotate-3 group-hover:scale-110 ${theme.iconBox}`}
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>

      <h3
        className={`relative mt-4 font-display text-xl font-bold text-white transition-colors sm:text-2xl ${theme.title}`}
      >
        {goal.title}
      </h3>
      <p className="relative mt-2.5 text-sm leading-relaxed text-slate-400 group-hover:text-slate-300">
        {goal.description}
      </p>

      {/* Targets */}
      <div className="relative mt-6 grid grid-cols-3 gap-3">
        {goal.targets.map((t) => (
          <div
            key={t.label}
            className="rounded-xl border border-white/10 bg-[#090D16]/70 p-3 text-center transition-colors group-hover:border-white/20"
          >
            <div className={`font-display text-xl font-bold sm:text-2xl ${theme.tag}`}>
              <Counter to={t.value} suffix={t.suffix} />
            </div>
            <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
              {t.label}
            </div>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="relative mt-6">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Progress toward goal</span>
          <span className={theme.tag}>{goal.progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: inView ? `${goal.progress}%` : 0 }}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
            className={`h-full rounded-full ${theme.topBar} shadow-[0_0_14px_rgba(0,210,255,0.5)]`}
          />
        </div>
      </div>

      {/* Bullets */}
      <ul className="relative mt-6 space-y-2 border-t border-white/[0.08] pt-5">
        {goal.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-sm text-slate-300">
            <TrendingUp className={`mt-0.5 h-4 w-4 shrink-0 ${theme.tag}`} />
            {b}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function FutureGoals({ reduce }) {
  return (
    <section
      id="future-goals"
      className="relative overflow-hidden border-b border-white/10 bg-[#090D16] py-20 md:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-[#FF6B00]/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B00]">
            // WHAT'S NEXT
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
            Future Goals We Are Working Toward
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Our roadmap for 2030 and 2035 builds on the partnerships and
            services we have grown since 2016.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {GOALS.map((g, i) => (
            <GoalCard key={g.year} goal={g} index={i} reduce={reduce} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="relative overflow-hidden bg-[#0B101D] py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-4xl px-4 sm:px-6"
      >
        <div className="group relative overflow-hidden rounded-3xl border border-[#00D2FF]/25 bg-gradient-to-br from-[#0B1724] via-[#111827] to-[#160E0A] p-8 text-center transition-all duration-300 hover:border-[#00D2FF]/60 hover:shadow-[0_0_60px_rgba(0,210,255,0.2)] sm:p-12">
          <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00]" />
          <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">
            Be part of our next milestone
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            Talk to our engineering team about CAD, PLM, simulation or talent
            for your next project.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00D2FF] to-[#0088CE] px-6 py-3 text-sm font-semibold text-[#06101C] transition-all hover:shadow-[0_0_30px_rgba(0,210,255,0.45)]"
            >
              Contact Us <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/about/management"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#FF6B00]/70 hover:text-[#FF6B00]"
            >
              Meet Management <Users className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  PAGE                                                                      */
/* -------------------------------------------------------------------------- */
export default function MilestonesPage() {
  const reduce = useReducedMotion();

  // Page-level scroll progress bar
  const { scrollYProgress } = useScroll();
  const barScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="relative">
      <motion.div
        style={{ scaleX: reduce ? 0 : barScale }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#00D2FF] via-emerald-400 to-[#FF6B00]"
      />
      <Hero reduce={reduce} />
      <Timeline reduce={reduce} />
      <FutureGoals reduce={reduce} />
      <Cta />
    </div>
  );
}