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
  Users,
  Building2,
  GraduationCap,
  Sparkles,
  Layers,
  Box,
  Code2,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

/* -------------------------------------------------------------------------- */
/*  THEMES, one per phase (full class strings so Tailwind can detect them)    */
/* -------------------------------------------------------------------------- */
const THEMES = {
  p1: {
    card: "border-white/10 bg-[#111827]/75 hover:border-[#00D2FF]/70 hover:bg-[#111827] hover:shadow-[0_16px_45px_rgba(0,210,255,0.18)]",
    topBar: "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#0088CE]",
    tag: "text-[#00D2FF]",
    iconBox:
      "text-[#00D2FF] group-hover:border-[#00D2FF]/50 group-hover:bg-[#00D2FF]/15",
    title: "group-hover:text-[#00D2FF]",
    pill: "border-[#00D2FF]/30 bg-[#00D2FF]/10 text-cyan-100",
    node: "border-[#00D2FF] shadow-[0_0_18px_rgba(0,210,255,0.7)]",
    year: "from-[#00D2FF] to-cyan-200",
    glow: "bg-[#00D2FF]/20",
  },
  p2: {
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
  p3: {
    card: "border-[#FF6B00]/30 bg-gradient-to-br from-[#1C120B] via-[#111827] to-[#0B0E17] hover:border-[#FF6B00]/80 hover:shadow-[0_18px_48px_rgba(255,107,0,0.22)]",
    topBar: "bg-gradient-to-r from-[#FF6B00] via-[#FF9A4D] to-[#FFC48A]",
    tag: "text-[#FF8A3D]",
    iconBox:
      "text-[#FF8A3D] group-hover:border-[#FF6B00]/60 group-hover:bg-[#FF6B00]/15",
    title: "group-hover:text-[#FF8A3D]",
    pill: "border-[#FF6B00]/30 bg-[#FF6B00]/10 text-orange-200",
    node: "border-[#FF8A3D] shadow-[0_0_18px_rgba(255,107,0,0.7)]",
    year: "from-[#FF8A3D] to-[#FFC48A]",
    glow: "bg-[#FF6B00]/20",
  },
};

const FLAG_FILL = {
  p1: "#00D2FF",
  p2: "#10B981",
  p3: "#FF6B00",
};

/* -------------------------------------------------------------------------- */
/*  DATA                                                                      */
/* -------------------------------------------------------------------------- */
const PHASES = {
  p1: { name: "Phase 1 · Building Capabilities", range: "2016–2019" },
  p2: { name: "Phase 2 · Expanding Expertise", range: "2021–2022" },
  p3: { name: "Phase 3 · Diversifying into New Businesses", range: "2024–2026" },
};

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "p1", label: "Building Capabilities" },
  { id: "p2", label: "Expanding Expertise" },
  { id: "p3", label: "Diversifying" },
];

const MILESTONES = [
  {
    id: "2016",
    year: "2016",
    flag: "16",
    phase: "p1",
    icon: Flag,
    title: "The Beginning",
    description:
      "GMMSPL was established in Pune with a clear focus on CAD and PLM engineering services. We began by helping businesses improve their product design and engineering processes.",
    tags: ["CAD / PLM Services"],
  },
  {
    id: "2017-18",
    year: "2017–18",
    flag: "17",
    phase: "p1",
    icon: Layers,
    title: "Building Our Foundation",
    description:
      "We strengthened our CAD/PLM expertise, built deeper technical capabilities and expanded our customer base across industries.",
    tags: ["CAD / PLM Services"],
  },
  {
    id: "2019",
    year: "2019",
    flag: "19",
    phase: "p1",
    icon: Briefcase,
    title: "Expanding into Recruitment",
    description:
      "We extended our services into recruitment, helping engineering and technology companies find the right talent for their business needs.",
    tags: ["Recruitment Services"],
  },
  {
    id: "2021",
    year: "2021",
    flag: "21",
    phase: "p2",
    icon: Code2,
    title: "Embracing CAD Automation",
    description:
      "We entered CAD automation, developing customised solutions that automate repetitive engineering tasks, improve productivity and streamline design workflows.",
    tags: ["CAD Automation"],
  },
  {
    id: "2022",
    year: "2022",
    flag: "22",
    phase: "p2",
    icon: GraduationCap,
    title: "Training & Placement",
    description:
      "We started training and placement services to bridge the gap between industry needs and available technical skills, helping aspiring professionals build careers in engineering and technology.",
    tags: ["Training & Placement"],
  },
  {
    id: "2024",
    year: "2024",
    flag: "24",
    phase: "p3",
    icon: Building2,
    title: "Entering Manufacturing – Aumworx",
    description:
      "A major milestone in our journey. We ventured into manufacturing with Aumworx, establishing a hot forging facility in Chakan, Pune, serving the automotive and defence sectors.",
    tags: ["Hot Forging Manufacturing"],
  },
  {
    id: "2025",
    year: "2025",
    flag: "25",
    phase: "p3",
    icon: Box,
    title: "Expanding into CAD Customisation",
    description:
      "We started CAD customisation services, tailoring CAD software to each customer's products, standards and design processes, so their engineering teams work faster with tools built around them.",
    tags: ["CAD Customisation"],
  },
  {
    id: "2026",
    year: "2026",
    flag: "26",
    phase: "p3",
    icon: Sparkles,
    title: "Launching Trendworx – Agentic AI",
    description:
      "We launched Trendworx as a dedicated arm for technology services, with a focus on Agentic AI: building AI agents that take on real business workflows and help organisations work smarter.",
    tags: ["Agentic AI Services"],
  },
];

const HIGHLIGHTS = [
  { phase: "p1", count: 650, suffix: "+", value: "650+", label: "Customers who trust our engineering services" },
  { phase: "p1", value: "Pan-India", label: "Nationwide reach across industries" },
  { phase: "p2", value: "ISO", label: "Certified quality and process maturity" },
  { phase: "p3", value: "USD 1M+", label: "Invested in our hot forging facility" },
  { phase: "p3", value: "Aug 2024", label: "Aumworx forging operations began in Chakan" },
];

const BUSINESS_AREAS = [
  "CAD / PLM Engineering",
  "Recruitment",
  "CAD Automation",
  "CAD Customisation",
  "Training & Placement",
  "Hot Forging Manufacturing",
  "Agentic AI Services",
];

const SUMMARY_METRICS = [
  { label: "Milestones", value: MILESTONES.length, suffix: "" },
  { label: "Growth Phases", value: Object.keys(PHASES).length, suffix: "" },
  { label: "Customers", value: 650, suffix: "+" },
  { label: "Business Areas", value: BUSINESS_AREAS.length, suffix: "" },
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
            // OUR JOURNEY · 2016–2026
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            A Decade of Growth.{" "}
            <span className="bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent">
              A Journey of Diversification.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            From our beginnings in CAD/PLM engineering in 2016 to our presence
            across engineering services, talent development, manufacturing and
            AI-led IT solutions in 2026, our journey has been driven by one
            constant belief: keep evolving, keep creating value.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#timeline"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00D2FF] to-[#0088CE] px-5 py-2.5 text-sm font-semibold text-[#06101C] transition-all hover:shadow-[0_0_30px_rgba(0,210,255,0.45)]"
            >
              Explore Timeline <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#highlights"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-slate-200 transition-all hover:border-[#FF6B00]/70 hover:text-[#FF6B00] hover:shadow-[0_0_24px_rgba(255,107,0,0.25)]"
            >
              Highlights <Sparkles className="h-4 w-4" />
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
function FlagMarker({ item, reduce, labelSide = "right" }) {
  const theme = THEMES[item.phase];
  const fill = FLAG_FILL[item.phase];

  return (
    <motion.a
      href={`#milestone-${item.id}`}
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
      />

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
          {item.flag}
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
/*  MILESTONE CARD                                                            */
/* -------------------------------------------------------------------------- */
function MilestoneCard({ item, fromLeft, reduce, className = "" }) {
  const theme = THEMES[item.phase];
  const Icon = item.icon;

  return (
    <motion.article
      id={`milestone-${item.id}`}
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
          <div className={`mt-1 font-mono text-[11px] ${theme.tag}`}>
            {PHASES[item.phase].name}
          </div>
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#090D16] transition-all duration-300 group-hover:rotate-3 group-hover:scale-110 ${theme.iconBox}`}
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

      <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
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
          <React.Fragment key={item.id}>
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
/*  MOBILE: rail with flags                                                   */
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
          <div key={item.id} className="relative pl-12 pt-8">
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
    () => MILESTONES.filter((m) => filter === "all" || m.phase === filter),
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
              // 2016 → 2026
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
              Eight milestones, three phases
            </h2>
          </div>
          <FilterBar active={filter} onChange={setFilter} />
        </motion.div>

        {/* Phase legend */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {Object.entries(PHASES).map(([key, p]) => (
            <div
              key={key}
              className="rounded-xl border border-white/10 bg-[#090D16]/70 px-4 py-3"
            >
              <div className={`font-mono text-[11px] uppercase tracking-wider ${THEMES[key].tag}`}>
                {p.range}
              </div>
              <div className="mt-1 text-sm font-semibold text-white">
                {p.name.split(" · ")[1]}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          {/* key forces a clean re-mount (and re-animation) when the filter changes */}
          <SnakeTimeline key={`s-${filter}`} items={items} reduce={reduce} />
          <MobileTimeline key={`m-${filter}`} items={items} reduce={reduce} />
        </div>
      </div>
    </section>
  );
}

function Highlights({ reduce }) {
  return (
    <section
      id="highlights"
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
            // HIGHLIGHTS ALONG THE WAY
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
            Built on trust, reach and quality
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HIGHLIGHTS.map((h, i) => {
            const theme = THEMES[h.phase];
            return (
              <motion.div
                key={h.value}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                whileHover={reduce ? undefined : { y: -6 }}
                className={`group relative flex flex-col gap-2 overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${theme.card}`}
              >
                <span
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] ${theme.topBar}`}
                />
                <div className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${theme.tag}`}>
                  {h.count ? <Counter to={h.count} suffix={h.suffix} /> : h.value}
                </div>
                <div className="text-sm leading-snug text-slate-400 transition-colors group-hover:text-slate-300">
                  {h.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BiggerPicture() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0B101D] py-20 md:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B1724] via-[#111827] to-[#160E0A] p-8 sm:p-12 lg:p-16"
        >
          <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00D2FF] via-emerald-400 to-[#FF6B00]" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B00]">
            // THE BIGGER PICTURE
          </span>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
            From Engineering Services to a Diversified Business Group
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            What began in 2016 as a specialised CAD/PLM services company has
            steadily grown into a diversified organisation. Each new venture
            has been a natural next step, building on the capabilities we
            already had, entering new markets and creating opportunities for
            the future.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {BUSINESS_AREAS.map((a, i) => (
              <motion.span
                key={a}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="rounded-full border border-white/20 px-4 py-2 text-sm text-slate-200 transition-colors hover:border-[#00D2FF]/60 hover:text-[#00D2FF]"
              >
                {a}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="relative overflow-hidden bg-[#090D16] py-20">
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
            Talk to our team about engineering services, talent, manufacturing
            or AI solutions for your next project.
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
      <Highlights reduce={reduce} />
      <BiggerPicture />
      <Cta />
    </div>
  );
}