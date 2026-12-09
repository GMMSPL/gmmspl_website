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
  Cog,
  Cpu,
  FileText,
  RefreshCw,
  Users,
  Layers,
  Clock,
  Recycle,
  Brain,
  ClipboardList,
  Box,
  Network,
  Search,
  Rocket,
  Zap,
  Target,
  TrendingUp,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  Wrench,
  Gauge,
  Factory,
  Thermometer,
  Truck,
  Building2,
  PaintBucket,
  Ruler,
  GitBranch,
  Quote,
  FileSpreadsheet,
  Crosshair,
  MousePointerClick,
  ShieldCheck,
  Globe,
  BadgeCheck,
  Wallet,
  LineChart,
  Image as ImageIcon,
  Boxes,
  X,
  Maximize2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/* ========================================================================== */
/*  IMAGES  (src/assets/cad_automation/)                                      */
/* ========================================================================== */
import mh1 from "@/assets/cad_automation/material_handling1.png";
import mh2 from "@/assets/cad_automation/material_handling2.png";
import mh3 from "@/assets/cad_automation/material_handling3.png";
import mh4 from "@/assets/cad_automation/material_handling4.png";
import mh5 from "@/assets/cad_automation/material_handling5.png";
import mh6 from "@/assets/cad_automation/material_handling6.png";

import he1 from "@/assets/cad_automation/heat_exchanger1.png";
import he2 from "@/assets/cad_automation/heat_exchanger2.png";
import he3 from "@/assets/cad_automation/heat_exchanger3.png";
import he4 from "@/assets/cad_automation/Picture4.png"; // 4th heat exchanger image (rename to heat_exchanger4.png if you like)
import he5 from "@/assets/cad_automation/heat_exchanger5.png";
import he6 from "@/assets/cad_automation/heat_exchanger6.png";

import pe1 from "@/assets/cad_automation/process_equipment1.png";
import pe2 from "@/assets/cad_automation/process_equipment2.png";
import pe3 from "@/assets/cad_automation/process_equipment3.png";
import pe4 from "@/assets/cad_automation/process_equipment4.png";
import pe5 from "@/assets/cad_automation/process_equipment5.png";
import pe6 from "@/assets/cad_automation/process_equipment6.png";

import hs1 from "@/assets/cad_automation/heavy_structure1.png";
import hs2 from "@/assets/cad_automation/heavy_structure2.png";

import drawingSetupImg from "@/assets/cad_automation/drawing_setup_automation.png";
import tubingImg from "@/assets/cad_automation/tubing_automation.png";
import pointExtractionImg from "@/assets/cad_automation/point_extraction.png";
import busBarImg from "@/assets/cad_automation/bus_bar_automation.png";

/* ========================================================================== */
/*  CONTACT / SETTINGS                                                        */
/* ========================================================================== */
const CONTACTS = [
  { name: "Akshay Rathod", email: "Akshay.rathod@gmmspl.com", phone: "8983028028", tel: "tel:+918983028028" },
  { name: "Kamlesh Joshi", email: "Kamlesh.joshi@gmmspl.com", phone: "7030109030", tel: "tel:+917030109030" },
];
const WEBSITE = "www.gmmspl.com";

/* ========================================================================== */
/*  DATA – taken from "GMMSPL Creo Automation Presentation"                   */
/* ========================================================================== */
const NAV = [
  { id: "au-overview", label: "Overview", icon: Cpu },
  { id: "au-challenges", label: "Challenges", icon: Gauge },
  { id: "au-opportunity", label: "Opportunity", icon: TrendingUp },
  { id: "au-approach", label: "Approach", icon: Network },
  { id: "au-product-automation", label: "Product Automation", icon: Cog },
  { id: "au-command-customization", label: "Command Customization", icon: MousePointerClick },
  { id: "au-why", label: "Why GMMSPL", icon: BadgeCheck },
];

const HERO_STATS = [
  { label: "Time saved in 3D model generation", prefix: "Up to ", value: 90, suffix: "%" },
  { label: "Time saved in drawing generation", prefix: "Up to ", value: 70, suffix: "%" },
  { label: "More projects handled per month", prefix: "", value: 3, suffix: "×", from: "2 – " },
  { label: "Happy clients across India", prefix: "", value: 650, suffix: "+" },
];

const KEY_CHARACTERISTICS = [
  { icon: RefreshCw, text: "Eliminates repetitive manual activities" },
  { icon: Zap, text: "Accelerates process execution" },
  { icon: Target, text: "Executes tasks consistently and accurately" },
  { icon: TrendingUp, text: "Improves productivity and efficiency" },
  { icon: ShieldCheck, text: "Reduces human errors" },
  { icon: ClipboardList, text: "Standardizes workflows and outputs" },
  { icon: Wallet, text: "Saves time and operational costs" },
];

const CHALLENGES = [
  { icon: FileText, title: "Documentation Workload", text: "Drawings, BOMs and reports consume engineer hours" },
  { icon: RefreshCw, title: "Frequent Design Modifications", text: "Changing requirements ripple across the full design" },
  { icon: Brain, title: "Knowledge Dependency", text: "Critical know-how concentrated in senior engineers" },
  { icon: Layers, title: "Multiple Customer Variants", text: "Every order is a unique configuration to engineer" },
  { icon: Clock, title: "Faster Delivery Expectations", text: "Customers expect shorter quote-to-dispatch cycles" },
  { icon: Recycle, title: "Repetitive Design Activity", text: "Similar elements re-designed from scratch each time" },
  { icon: Users, title: "Resource Limitations", text: "Engineering capacity is fixed while demand grows" },
];

const LEVERS = [
  { icon: Layers, title: "Design Standardization", text: "Common building blocks across variants" },
  { icon: Brain, title: "Knowledge Reuse", text: "Capture senior engineering know-how" },
  { icon: Cog, title: "Process Automation", text: "Remove manual, repeatable steps" },
  { icon: Box, title: "Template-Based Engineering", text: "Start from proven configurations" },
  { icon: Boxes, title: "Engineering Data Reuse", text: "Leverage past project data" },
  { icon: FileText, title: "Automated Documentation", text: "Generate outputs, not re-type them" },
];

const MATURITY = [
  { title: "Ad-Hoc", text: "Every project from scratch" },
  { title: "Repeatable", text: "Some informal reuse" },
  { title: "Standardized", text: "Common templates & modules" },
  { title: "Automated & Scalable", text: "Systematic reuse and automation" },
];

const APPROACH = [
  { icon: Search, title: "Engineering Assessment", text: "Understand current workflow, effort distribution and pain points first-hand" },
  { icon: Network, title: "Process Mapping", text: "Document how design, documentation and review actually flow today" },
  { icon: Layers, title: "Standardization Strategy", text: "Define reusable modules, templates and design standards" },
  { icon: Rocket, title: "Automation & Productivity Roadmap", text: "Sequence initiatives by impact and implementation effort" },
];

/* ---------------- PRODUCT AUTOMATION ---------------- */
const PA_METRICS = [
  { value: "Up to 90%", label: "Time saved in 3D model generation" },
  { value: "Up to 70%", label: "Time saved in drawing generation" },
  { value: "2 – 3×", label: "More projects handled per month" },
];

const PA_INDUSTRIES = [
  { icon: Factory, name: "Process Equipment" },
  { icon: Thermometer, name: "Heat Exchangers" },
  { icon: Truck, name: "Material Handling" },
  { icon: Building2, name: "Heavy Structures" },
  { icon: Wrench, name: "Fixture Design" },
  { icon: PaintBucket, name: "Paint Booths & Many More" },
];

const PA_CAPABILITIES = [
  {
    title: "Logic & Conditions",
    icon: Brain,
    items: [
      "Logic & conditions",
      "Part size variations (L × W × H)",
      "Advanced pattern adjustment",
      "Automatic material addition",
      "Geometry changes",
      "Parameter-driven updates",
    ],
  },
  {
    title: "Based on Data",
    icon: FileSpreadsheet,
    items: [
      "Solid / sheetmetal / assembly templates",
      "Drawing format templates",
      "Mapkeys & shortcuts",
      "UDF & family table management",
      "Automation training – basic",
    ],
  },
  {
    title: "Geometry & Assemblies",
    icon: Cog,
    items: [
      "Automatic feature ON/OFF",
      "Automatic parts ON/OFF",
      "Automatic part / assembly ON/OFF",
      "Bought-out parts handling",
      "Drawing auto-dimension ON/OFF",
    ],
  },
];

/* images: [] → add imports from the PPT; each item is a src string or null */
const SHOWCASES = [
  {
    id: "material-handling",
    name: "Material Handling",
    icon: Truck,
    caption: "Quick model / drafting generation",
    text: "Configurable conveyors generated as 3D models, assemblies and manufacturing drawings directly from order inputs.",
    images: [mh1, mh2, mh3, mh4, mh5, mh6],
  },
  {
    id: "heat-exchanger",
    name: "Heat Exchanger",
    icon: Thermometer,
    caption: "Quick model / drafting generation",
    text: "Shell, tube and nozzle configurations driven by parameters, with the matching drawing set produced automatically.",
    images: [he1, he2, he3, he4, he5, he6],
  },
  {
    id: "process-equipment",
    name: "Process Equipment",
    icon: Factory,
    caption: "Quick model / drafting generation",
    text: "Vessels, skids and process equipment that change size, shape or configuration per customer order.",
    images: [pe1, pe2, pe3, pe4, pe5, pe6],
  },
  {
    id: "heavy-structure",
    name: "Heavy Structure",
    icon: Building2,
    caption: "Quick model generation",
    text: "Large structural assemblies created quickly from a small set of driving parameters.",
    images: [hs1, hs2],
  },
];

const PA_BENEFITS = [
  {
    title: "Business Impact",
    icon: TrendingUp,
    items: [
      { t: "Increased Engineering Productivity", d: "Allows engineers to focus on innovation and problem-solving rather than routine tasks." },
      { t: "More Time for Innovation", d: "Frees engineers to focus on high-value engineering and creative problem-solving." },
      { t: "Higher Output with Same Team", d: "Enables more projects and deliverables without increasing headcount." },
      { t: "Faster Time-to-Market", d: "Speeds up product development cycles and project delivery." },
    ],
  },
  {
    title: "Quality & Standardization",
    icon: Target,
    items: [
      { t: "Improved Design Accuracy", d: "Minimizes manual errors and ensures consistent output across all projects." },
      { t: "Standardized Engineering Practices", d: "Ensures every design follows company standards, best practices, and approved workflows." },
      { t: "Knowledge Capture & Reuse", d: "Converts expert engineering knowledge into reusable automation logic for future projects." },
      { t: "Consistent Engineering Output", d: "Delivers reliable, repeatable, and standardized results across all projects." },
    ],
  },
  {
    title: "Speed & Efficiency",
    icon: Zap,
    items: [
      { t: "Automated Design Generation", d: "Automatically creates models, assemblies, and drawings based on predefined rules and inputs." },
      { t: "Reduced Design Cycle Time", d: "Cuts engineering effort from hours to minutes by eliminating repetitive design activities." },
      { t: "Faster Drawing Generation", d: "Accelerates creation of engineering drawings and documentation." },
      { t: "Reduced Repetitive Work", d: "Eliminates manual, repetitive engineering tasks through automation." },
    ],
  },
];

/* ---------------- COMMAND CUSTOMIZATION ---------------- */
const CC_METRICS = [
  { value: "2 hrs → 10–30 min", label: "Design cycle time reduction", note: "Tasks taking 2 hours can often be completed in 10–30 minutes." },
  { value: "2x – 5x", label: "Productivity improvement", note: "Increase in engineer productivity for automated workflows." },
  { value: "Up to 90%", label: "Error reduction", note: "Reduction in manual input errors." },
];

const UTILITIES = [
  {
    id: "drawing-setup",
    name: "Drawing Setup Automation",
    icon: FileText,
    summary: "Create, validate and standardize whole drawing sets in a single operation.",
    features: [
      { t: "Automated Drawing Creation", d: "Generate multiple drawings instantly using predefined templates and standards." },
      { t: "Bulk Processing Capability", d: "Create, open, validate, and manage multiple drawings in a single operation." },
      { t: "Reduce Design Cycle Time", d: "Eliminate repetitive manual drawing setup activities and accelerate documentation." },
      { t: "Minimize Human Errors", d: "Automatic parameter population and drawing validation reduce documentation mistakes." },
      { t: "Standardized Drawing Output", d: "Ensure consistent formats, views, notes, and title blocks across all drawings." },
      { t: "Improve Engineering Productivity", d: "Engineers spend less time on drawing preparation and more time on design innovation." },
    ],
    images: [drawingSetupImg],
  },
  {
    id: "tubing",
    name: "Tubing Automation",
    icon: GitBranch,
    summary: "From geometry check to manufacturing files, the full tube workflow in a few commands.",
    features: [
      { t: "Intelligent Tube Geometry Verification", d: "Identifies geometry issues before processing, reducing rework and improving design quality." },
      { t: "Automated Tube Point Extraction", d: "Eliminates manual point creation, reducing engineering effort and improving accuracy." },
      { t: "Automatic Tube Creation from Extracted Points", d: "Accelerates tube modeling by auto-generating tube geometry with bend radii and corner detection." },
      { t: "PTS File Generation for Manufacturing", d: "Produces PTS files ready for tube bending and downstream manufacturing." },
      { t: "Automatic Tube Location Table Generation", d: "Builds tube location tables automatically for drawings and documentation." },
    ],
    images: [tubingImg],
  },
  {
    id: "point-extraction",
    name: "Point Extraction",
    icon: Crosshair,
    summary: "Pull XYZ coordinates straight from Creo models into the formats your shop floor uses.",
    features: [
      { t: "Automatic XYZ Coordinate Extraction", d: "From part & assembly models. Eliminates manual coordinate measurement and reduces engineering effort." },
      { t: "Default & Custom Coordinate Systems (CSYS)", d: "Provides flexibility to generate coordinates in customer, manufacturing, or inspection reference frames." },
      { t: "Extract All Points or User-Selected Points", d: "Faster processing and improved control over required engineering data." },
      { t: "Export to Excel and Text Formats", d: "Seamless integration with manufacturing, inspection, CNC, and downstream documentation processes." },
    ],
    images: [pointExtractionImg],
  },
  {
    id: "bus-bar",
    name: "Bus Bar Automation",
    icon: Zap,
    summary: "Parametric bus bar design, placement and insulation with minimal manual modeling.",
    features: [
      { t: "Parametric Bus Bar Library", d: "Reduces design creation time while ensuring standardized and error-free models." },
      { t: "Automated Bus Bar Placement", d: "Eliminates manual assembly constraints and significantly speeds up assembly creation." },
      { t: "One-Click Insulation Generation", d: "Minimizes repetitive modeling effort and improves engineering productivity." },
      { t: "Flexible Surface-Based Insulation Control", d: "Enables quick adaptation to different design requirements while maintaining design accuracy." },
    ],
    images: [busBarImg],
  },
  {
    id: "bom-excel",
    name: "BOM Thumbnail → Excel",
    icon: FileSpreadsheet,
    summary: "Export the Creo BOM together with part thumbnails into Excel.",
    features: [
      { t: "BOM to Excel", d: "Send the assembly bill of materials to Excel in one command." },
      { t: "Part Thumbnails Included", d: "Each BOM line carries its part thumbnail for quick visual identification." },
      { t: "Ready for Downstream Use", d: "Share with purchase, production and quality teams without re-typing." },
    ],
    images: [null],
  },
];

const CC_BENEFITS = [
  {
    title: "Business Impact",
    icon: TrendingUp,
    items: [
      { t: "Faster User Adoption", d: "Simplifies complex operations, making software easier to learn and use." },
      { t: "Seamless System Integration", d: "Connects Creo with PLM, ERP, databases, Excel, and internal business applications." },
      { t: "Lower Engineering Costs", d: "Reduces engineering hours, rework, and project delivery time, improving ROI." },
      { t: "Higher Productivity & ROI", d: "Enables teams to accomplish more with existing resources." },
    ],
  },
  {
    title: "Speed & Efficiency",
    icon: Zap,
    items: [
      { t: "One-Click Task Execution", d: "Combines multiple Creo operations into a single command for faster execution." },
      { t: "Reduced Manual Effort", d: "Eliminates repetitive clicks, selections, and data entry operations." },
      { t: "Accelerated Task Completion", d: "Reduces time spent on routine engineering activities." },
      { t: "Simplified User Operations", d: "Streamlines complex workflows into easy-to-use commands." },
    ],
  },
  {
    title: "Quality & Standardization",
    icon: Target,
    items: [
      { t: "Standardized Workflows", d: "Ensures all users follow the same approved engineering process." },
      { t: "Consistent Process Execution", d: "Reduces variation and improves compliance with engineering standards." },
      { t: "Improved User Consistency", d: "Delivers repeatable results across teams and projects." },
      { t: "Process Compliance & Control", d: "Ensures approved workflows and best practices are consistently followed." },
    ],
  },
];

const WHY = [
  { icon: Users, big: "650+", text: "Happy clients across India" },
  { icon: BadgeCheck, big: "10+", text: "Years combined Creo expertise" },
  { icon: Wallet, big: "0", text: "Large upfront cost, subscription model" },
  { icon: LineChart, big: "ROI", text: "Proven, measurable time savings" },
];

/* ========================================================================== */
/*  HELPERS                                                                   */
/* ========================================================================== */
function Counter({ to, suffix = "", prefix = "" }) {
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
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

function useSpotlight(color = "rgba(255,107,0,0.12)") {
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

const Brand = () => (
  <>
    <span className="text-[#00D2FF]">GMM</span>
    <span className="text-[#FF6B00]">SPL</span>
  </>
);

function SectionHead({ index, label, title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl"
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
        // {index} · {label}
      </span>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{text}</p>}
    </motion.div>
  );
}

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Image slot: shows the picture, or a branded placeholder while src is null */
function Shot({ src, label, icon: Icon = ImageIcon, tall = false, className = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-white/10 bg-[#0A1013] transition-colors duration-300 hover:border-[#00D2FF]/50 ${className}`}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={label}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`w-full object-contain bg-[#05080F] transition-transform duration-700 group-hover:scale-[1.03] ${
            tall ? "h-64 sm:h-80" : "h-44 sm:h-52"
          }`}
        />
      ) : (
        <div
          className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1620] via-[#0B1218] to-[#160E0A] ${
            tall ? "h-64 sm:h-80" : "h-44 sm:h-52"
          }`}
        >
          <div
            className="absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,210,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,210,255,.6) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
          <Icon className="absolute -bottom-6 -right-6 h-36 w-36 text-[#00D2FF]/[0.07]" />
          <div className="relative flex flex-col items-center gap-2 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF]">
              <Icon className="h-5 w-5" />
            </span>
            <span className="px-3 font-mono text-[10px] uppercase tracking-wider text-slate-400">{label}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========================================================================== */
/*  BENEFIT GROUPS (3 columns)                                                */
/* ========================================================================== */
function BenefitGroups({ groups }) {
  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-3">
      {groups.map((g, gi) => {
        const GIcon = g.icon;
        const orange = gi === 1;
        return (
          <Reveal key={g.title} delay={gi * 0.08}>
            <div
              className={`h-full rounded-2xl border bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 ${
                orange
                  ? "border-white/10 hover:border-[#FF6B00]/60 hover:shadow-[0_18px_44px_rgba(255,107,0,0.16)]"
                  : "border-white/10 hover:border-[#00D2FF]/60 hover:shadow-[0_18px_44px_rgba(0,210,255,0.16)]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                    orange
                      ? "border-[#FF6B00]/35 bg-[#FF6B00]/10 text-[#FF6B00]"
                      : "border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF]"
                  }`}
                >
                  <GIcon className="h-5 w-5" />
                </span>
                <h4 className="font-display text-lg font-bold text-white">{g.title}</h4>
              </div>
              <ul className="mt-5 space-y-4">
                {g.items.map((it) => (
                  <li key={it.t} className="flex items-start gap-2.5">
                    <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${orange ? "text-[#FF6B00]" : "text-[#00D2FF]"}`} />
                    <div>
                      <div className="text-sm font-semibold text-white">{it.t}</div>
                      <div className="mt-0.5 text-[13px] leading-relaxed text-slate-400">{it.d}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ========================================================================== */
/*  PRODUCT AUTOMATION – showcase tabs                                        */
/* ========================================================================== */
function ShowcaseTabs() {
  const [active, setActive] = useState(0);
  const s = SHOWCASES[active];
  const Icon = s.icon;
  return (
    <div className="mt-8 rounded-2xl border border-[#00D2FF]/20 bg-[#0B1218] p-4 sm:p-6">
      <div className="flex flex-wrap gap-2">
        {SHOWCASES.map((x, i) => {
          const XI = x.icon;
          const isActive = i === active;
          return (
            <button
              key={x.id}
              type="button"
              onClick={() => setActive(i)}
              className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/60 ${
                isActive ? "text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="au-showcase-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-lg border border-[#FF6B00]/50 bg-[#FF6B00]/15 shadow-[0_0_20px_rgba(255,107,0,0.2)]"
                />
              )}
              <XI className={`relative h-4 w-4 ${isActive ? "text-[#FF6B00]" : ""}`} />
              <span className="relative">{x.name}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={s.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <h4 className="font-display text-xl font-bold text-white">Product Automation – {s.name}</h4>
            <Badge variant="outline" className="border-[#FF6B00]/40 bg-[#FF6B00]/10 font-mono text-[11px] text-orange-200">
              {s.caption}
            </Badge>
          </div>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">{s.text}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {s.images.map((src, i) => (
              <Shot key={i} src={src} icon={Icon} label={`${s.name} · ${i + 1}`} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ========================================================================== */
/*  COMMAND CUSTOMIZATION – utility explorer (mobile-friendly)                */
/* ========================================================================== */

/* Natural-height image + tap to zoom, so screenshots stay readable on phones */
function ScreenshotFrame({ src, label, icon: Icon, onOpen }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0A1620] via-[#0B1218] to-[#160E0A]">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF]">
            <Icon className="h-5 w-5" />
          </span>
          <span className="px-3 font-mono text-[10px] uppercase tracking-wider text-slate-400">{label}</span>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(src, label)}
      aria-label={`Open ${label} full screen`}
      className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-[#05080F] text-left transition-colors hover:border-[#00D2FF]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/60"
    >
      <img
        src={src}
        alt={label}
        onError={() => setFailed(true)}
        className="block h-auto max-h-[70vh] w-full object-contain"
      />
      <span className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/60 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 backdrop-blur">
        <Maximize2 className="h-3.5 w-3.5 text-[#00D2FF]" />
        Tap to zoom
      </span>
    </button>
  );
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.label}
          className="fixed inset-0 z-[100] flex flex-col bg-black/90 p-3 backdrop-blur-sm sm:p-6"
        >
          <div className="flex items-center justify-between gap-3 pb-3">
            <span className="truncate text-sm font-medium text-slate-200">{item.label}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/60"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto rounded-xl" onClick={(e) => e.stopPropagation()}>
            <img src={item.src} alt={item.label} className="mx-auto h-auto max-h-full w-auto max-w-none sm:max-w-full" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function UtilityExplorer() {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(null);
  const u = UTILITIES[active];
  const Icon = u.icon;
  const hasImage = u.images.some(Boolean);

  const openZoom = (src, label) => setZoom({ src, label });
  const closeZoom = () => setZoom(null);

  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-12">
      {/* picker: 2-column grid on mobile, vertical list on desktop */}
      <div className="lg:col-span-4">
        <div role="tablist" aria-label="Creo utilities" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          {UTILITIES.map((x, i) => {
            const XI = x.icon;
            const isActive = i === active;
            return (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(i)}
                className={`group relative flex items-center gap-2.5 rounded-xl border px-3 py-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/60 lg:gap-3 lg:px-4 ${
                  isActive
                    ? "border-[#00D2FF]/60 bg-[#00D2FF]/10 shadow-[0_0_24px_rgba(0,210,255,0.15)]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25"
                } ${i === UTILITIES.length - 1 && UTILITIES.length % 2 === 1 ? "col-span-2 lg:col-span-1" : ""}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border lg:h-9 lg:w-9 ${
                    isActive
                      ? "border-[#00D2FF]/50 bg-[#00D2FF]/15 text-[#00D2FF]"
                      : "border-white/10 text-slate-400 group-hover:text-white"
                  }`}
                >
                  <XI className="h-4 w-4" />
                </span>
                <span className={`text-[13px] font-semibold leading-tight sm:text-sm ${isActive ? "text-white" : "text-slate-300"}`}>
                  {x.name}
                </span>
                <ArrowRight className={`ml-auto hidden h-4 w-4 lg:block ${isActive ? "text-[#00D2FF]" : "text-slate-600"}`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* detail */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={u.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-white/10 bg-[#0B1218] p-4 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF6B00]/35 bg-[#FF6B00]/10 text-[#FF6B00] sm:h-12 sm:w-12">
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
              <div className="min-w-0">
                <h4 className="font-display text-lg font-bold text-white sm:text-xl">{u.name}</h4>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-400">{u.summary}</p>
              </div>
            </div>

            <div className={`mt-5 grid gap-3 ${u.images.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {u.images.map((src, i) => (
                <ScreenshotFrame
                  key={i}
                  src={src}
                  icon={Icon}
                  label={`${u.name}${u.images.length > 1 ? ` · ${i + 1}` : ""}`}
                  onOpen={openZoom}
                />
              ))}
            </div>
            {!hasImage && <p className="mt-2 text-xs text-slate-500">Screenshot coming soon.</p>}

            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {u.features.map((f, i) => (
                <motion.li
                  key={f.t}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-[#00D2FF]/40 hover:bg-[#00D2FF]/[0.06]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D2FF]" />
                    <div>
                      <div className="text-sm font-semibold text-white">{f.t}</div>
                      <div className="mt-1 text-[13px] leading-relaxed text-slate-400">{f.d}</div>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      <Lightbox item={zoom} onClose={closeZoom} />
    </div>
  );
}

/* ========================================================================== */
/*  PAGE                                                                      */
/* ========================================================================== */
export default function EngineeringAutomationPage() {
  const reduce = useReducedMotion();
  const location = useLocation();
  const [activeId, setActiveId] = useState(NAV[0].id);
  const paSpot = useSpotlight("rgba(255,107,0,0.12)");
  const ccSpot = useSpotlight("rgba(0,210,255,0.12)");

  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const heroRef = useRef(null);
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const orbY = useTransform(heroP, [0, 1], [0, 120]);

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
    const els = Array.from(document.querySelectorAll("[data-au-section]"));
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

  const sectionCls = "relative scroll-mt-40 border-b border-white/10 py-16 md:py-20";
  const wrapCls = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

  return (
    <main id="services-automation" className="relative overflow-x-clip bg-[#090D16] text-slate-100">
      <motion.div
        style={{ scaleX: reduce ? 0 : bar }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#00D2FF] via-cyan-400 to-[#FF6B00]"
      />

      {/* ============================== HERO ============================== */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-white/10 pb-16 pt-14 md:pb-24 md:pt-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,210,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(0,210,255,.7) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
          }}
        />
        <motion.div style={{ y: reduce ? 0 : orbY }} className="pointer-events-none absolute -left-24 -top-24">
          <motion.div
            animate={reduce ? undefined : { x: [0, 40, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="h-96 w-96 rounded-full bg-[#00D2FF]/15 blur-3xl"
          />
        </motion.div>
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FF6B00]/12 blur-3xl" />

        <div className={`relative ${wrapCls}`}>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
                  // SERVICES · ENGINEERING AUTOMATION
                </span>
                <Badge variant="outline" className="border-[#00D2FF]/45 bg-[#00D2FF]/15 font-mono text-[11px] text-cyan-300">
                  Creo Automation
                </Badge>
              </motion.div>

              <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-6xl">
                {["Eliminate", "Repetition.", "Maximize", "Productivity."].map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: reduce ? 0 : "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.6, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className={`inline-block ${
                        i >= 2 ? "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent" : ""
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
                <Brand />, your extended arm. We automate Creo models, assemblies and drawings for configurable products,
                and build custom Creo commands that turn hours of routine work into minutes.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85 }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)]"
                >
                  <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
                  <Mail className="relative h-4 w-4" />
                  <span className="relative">Request a Free Demo</span>
                </Link>
                <a
                  href="#au-product-automation"
                  onClick={goTo("au-product-automation")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]"
                >
                  Explore solutions <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            </div>

            {/* hero mosaic */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  {
                    id: "au-product-automation",
                    n: "01",
                    icon: Cog,
                    name: "Product Automation",
                    text: "Automated 3D models and drawings for configurable products",
                    wide: true,
                  },
                  {
                    id: "au-command-customization",
                    n: "02",
                    icon: MousePointerClick,
                    name: "Command Customization",
                    text: "Custom Creo commands for your design process",
                    wide: true,
                  },
                  { id: "au-challenges", n: "03", icon: Gauge, name: "Challenges", text: "Seven pressures on engineering" },
                  { id: "au-approach", n: "04", icon: Network, name: "Our Approach", text: "Four steps to scalable engineering" },
                ].map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <motion.a
                      key={c.id}
                      href={`#${c.id}`}
                      onClick={goTo(c.id)}
                      initial={{ opacity: 0, y: 28, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                      whileHover={reduce ? undefined : { y: -6, scale: 1.03 }}
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#00D2FF]/25 bg-gradient-to-br from-[#0A1620] via-[#111827] to-[#0B1218] p-4 transition-all duration-300 hover:border-[#00D2FF]/70 hover:shadow-[0_16px_40px_rgba(0,210,255,0.2)] ${
                        c.wide ? "col-span-2" : ""
                      }`}
                    >
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#00D2FF] to-[#FF6B00] transition-transform duration-300 group-hover:scale-x-100" />
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#00D2FF]">{c.n}</span>
                        <Icon className="h-5 w-5 text-[#00D2FF] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125" />
                      </div>
                      <div className="mt-3">
                        <div className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#00D2FF]">
                          {c.name}
                        </div>
                        <div className="mt-0.5 line-clamp-2 text-xs text-slate-400">{c.text}</div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* stats */}
          <div className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90 sm:grid-cols-4">
            {HERO_STATS.map((s, i) => (
              <div
                key={s.label}
                className="group relative border-b border-r border-white/10 p-5 transition-colors hover:bg-white/[0.04] sm:border-b-0 sm:p-7 [&:nth-child(2n)]:border-r-0 sm:[&:nth-child(2n)]:border-r sm:last:border-r-0"
              >
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#00D2FF] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
                <div className={`font-display text-2xl font-bold sm:text-3xl ${i % 2 === 1 ? "text-[#FF6B00]" : "text-[#00D2FF]"}`}>
                  <Counter to={s.value} suffix={s.suffix} prefix={(s.prefix || "") + (s.from || "")} />
                </div>
                <div className="mt-1 text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== STICKY TABS ======================== */}
      <div className="sticky top-[76px] z-30 border-b border-white/10 bg-[#090D16]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex min-w-max items-center gap-1 py-2.5" aria-label="Engineering automation sections">
            {NAV.map((n) => {
              const Icon = n.icon;
              const isActive = activeId === n.id;
              return (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={goTo(n.id)}
                  className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="au-tab-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-[#00D2FF]/50 bg-[#00D2FF]/15 shadow-[0_0_20px_rgba(0,210,255,0.25)]"
                    />
                  )}
                  <Icon className={`relative h-4 w-4 ${isActive ? "text-[#00D2FF]" : ""}`} />
                  <span className="relative">{n.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ======================== 01 OVERVIEW ======================== */}
      <section id="au-overview" data-au-section className={sectionCls}>
        <div className={wrapCls}>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">// 01 · OVERVIEW</span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
                What is Automation
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Automation is the process of using predefined rules, logic, and technology to perform repetitive tasks
                automatically with minimal human intervention.
              </p>
              <div className="relative mt-6 rounded-2xl border border-[#FF6B00]/30 bg-gradient-to-br from-[#1A0F08] to-[#0B1218] p-5">
                <Quote className="h-6 w-6 text-[#FF6B00]" />
                <p className="mt-2 text-sm italic leading-relaxed text-orange-100">
                  Engineering Automation enables organizations to reduce repetitive work, improve design accuracy,
                  accelerate product development, and maximize engineering productivity.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">Key characteristics of automation</div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {KEY_CHARACTERISTICS.map((k, i) => {
                  const Icon = k.icon;
                  return (
                    <motion.div
                      key={k.text}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: i * 0.06, duration: 0.4 }}
                      className={`group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/50 hover:shadow-[0_14px_36px_rgba(0,210,255,0.14)] ${
                        i === KEY_CHARACTERISTICS.length - 1 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-sm font-medium text-slate-200">{k.text}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== 02 CHALLENGES ======================== */}
      <section id="au-challenges" data-au-section className={sectionCls}>
        <div className={wrapCls}>
          <SectionHead
            index="02"
            label="CHALLENGES"
            title="Current industry challenges"
            text="Seven recurring pressures compound engineering workload across every project."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHALLENGES.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.title} delay={(i % 4) * 0.07}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B00]/60 hover:shadow-[0_18px_44px_rgba(255,107,0,0.16)]">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF6B00]/35 bg-[#FF6B00]/10 text-[#FF6B00] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-white">{c.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{c.text}</p>
                  </div>
                </Reveal>
              );
            })}
            {/* closing card */}
            <Reveal delay={0.28}>
              <div className="flex h-full flex-col justify-center rounded-2xl border border-[#00D2FF]/30 bg-gradient-to-br from-[#0A1620] to-[#0B1218] p-5">
                <Sparkles className="h-6 w-6 text-[#00D2FF]" />
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  <span className="font-semibold text-white">The answer is automation.</span> Remove repetition, keep
                  your engineers on value-added work.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ======================== 03 OPPORTUNITY ======================== */}
      <section id="au-opportunity" data-au-section className={sectionCls}>
        <div className={wrapCls}>
          <SectionHead
            index="03"
            label="OPPORTUNITY"
            title="The engineering productivity opportunity"
            text="Six levers move engineering from ad-hoc execution to a scalable, repeatable capability."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LEVERS.map((l, i) => {
              const Icon = l.icon;
              return (
                <Reveal key={l.title} delay={(i % 3) * 0.08}>
                  <div className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/60 hover:shadow-[0_18px_44px_rgba(0,210,255,0.16)]">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">{l.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">{l.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* maturity progression */}
          <div className="mt-14">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B00]">Engineering maturity progression</div>
            <div className="relative mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="absolute left-[12%] right-[12%] top-7 hidden h-[2px] bg-white/10 lg:block" />
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
                className="absolute left-[12%] right-[12%] top-7 hidden h-[2px] origin-left bg-gradient-to-r from-[#00D2FF] via-emerald-400 to-[#FF6B00] lg:block"
              />
              {MATURITY.map((m, i) => (
                <Reveal key={m.title} delay={i * 0.15} className="group relative text-center">
                  <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00D2FF]/40 bg-[#0B1626] font-display text-xl font-bold text-[#00D2FF] shadow-[0_0_24px_rgba(0,210,255,0.2)] transition-all duration-300 group-hover:border-[#FF6B00]/60 group-hover:text-[#FF6B00] group-hover:shadow-[0_0_30px_rgba(255,107,0,0.35)]">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-white">{m.title}</h3>
                  <p className="mx-auto mt-1.5 max-w-[220px] text-sm leading-relaxed text-slate-400">{m.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======================== 04 APPROACH ======================== */}
      <section id="au-approach" data-au-section className={sectionCls}>
        <div className={wrapCls}>
          <SectionHead
            index="04"
            label="APPROACH"
            title="Our approach"
            text="A structured, four-step path from current state to a scalable engineering function."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH.map((a, i) => {
              const Icon = a.icon;
              return (
                <Reveal key={a.title} delay={i * 0.1}>
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0A1620] via-[#111827] to-[#0B1218] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00D2FF]/60 hover:shadow-[0_18px_44px_rgba(0,210,255,0.18)]">
                    <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#00D2FF] to-[#FF6B00] transition-transform duration-500 group-hover:scale-x-100" />
                    <div className="flex items-center justify-between">
                      <span className="font-display text-4xl font-bold text-white/10 transition-colors group-hover:text-[#00D2FF]/30">
                        0{i + 1}
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-base font-bold text-white">{a.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{a.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================== SOLUTION 1 – PRODUCT AUTOMATION ======================== */}
      <section id="au-product-automation" data-au-section className={sectionCls}>
        <div className={wrapCls}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">// OUR SOLUTION · 1</span>
            <Badge variant="outline" className="border-[#FF6B00]/40 bg-[#FF6B00]/10 font-mono text-[11px] text-orange-200">
              Configurable products
            </Badge>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">Product Automation</h2>

          {/* what we do */}
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-wider text-[#00D2FF]">What we do</div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                We help manufacturing companies to automate design and manufacturing drawing generation for configurable
                products, those that change size, shape, or configuration as per customer order.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                We eliminate repetitive engineering effort, accelerate product development, and enable engineering teams
                to deliver significantly higher output with the same resources, while allowing them to focus more on
                value-added engineering and innovation.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2.5">
                {PA_METRICS.map((m, i) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/10 sm:p-4"
                  >
                    <div className={`font-display text-lg font-bold sm:text-2xl ${i === 1 ? "text-[#FF6B00]" : "text-[#00D2FF]"}`}>
                      {m.value}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-slate-400">{m.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div
                onMouseMove={paSpot.onMove}
                className="group relative overflow-hidden rounded-2xl border border-[#FF6B00]/25 bg-gradient-to-br from-[#1A0F08] to-[#0B1218] p-5 transition-colors hover:border-[#FF6B00]/60"
              >
                <motion.div
                  aria-hidden="true"
                  style={{ background: paSpot.background }}
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative font-mono text-xs uppercase tracking-wider text-[#FF6B00]">Industries we automate</div>
                <ul className="relative mt-4 grid grid-cols-2 gap-3">
                  {PA_INDUSTRIES.map((x) => {
                    const Icon = x.icon;
                    return (
                      <li key={x.name} className="flex items-center gap-2.5 text-sm text-slate-200">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#FF6B00]/35 bg-[#FF6B00]/10 text-[#FF6B00]">
                          <Icon className="h-4 w-4" />
                        </span>
                        {x.name}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* capabilities */}
          <div className="mt-14">
            <h3 className="font-display text-2xl font-bold text-white">Automation capabilities</h3>
            <div className="mt-6 grid gap-5 lg:grid-cols-3">
              {PA_CAPABILITIES.map((g, gi) => {
                const Icon = g.icon;
                return (
                  <Reveal key={g.title} delay={gi * 0.08}>
                    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/60 hover:shadow-[0_18px_44px_rgba(0,210,255,0.16)]">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h4 className="font-display text-lg font-bold text-white">{g.title}</h4>
                      </div>
                      <ul className="mt-5 space-y-2.5">
                        {g.items.map((it) => (
                          <li key={it} className="flex items-start gap-2.5 text-sm text-slate-300">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D2FF]" />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* showcases */}
          <div className="mt-14">
            <h3 className="font-display text-2xl font-bold text-white">See it in action</h3>
            <p className="mt-2 text-sm text-slate-400">Pick an industry to see quick model and drafting generation.</p>
            <ShowcaseTabs />
          </div>

          {/* benefits */}
          <div className="mt-14">
            <h3 className="font-display text-2xl font-bold text-white">Product Automation benefits</h3>
            <BenefitGroups groups={PA_BENEFITS} />
          </div>
        </div>
      </section>

      {/* ======================== SOLUTION 2 – COMMAND CUSTOMIZATION ======================== */}
      <section id="au-command-customization" data-au-section className={sectionCls}>
        <div className={wrapCls}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">// OUR SOLUTION · 2</span>
            <Badge variant="outline" className="border-[#00D2FF]/40 bg-[#00D2FF]/10 font-mono text-[11px] text-cyan-300">
              Creo commands
            </Badge>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
            Command Customization
          </h2>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="font-mono text-xs uppercase tracking-wider text-[#00D2FF]">What we do</div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                We develop customized Creo commands and automation solutions tailored to your engineering and design
                process. By integrating customer-specific design standards, calculations, modeling practices, and
                documentation requirements into a single command, engineers can perform complex tasks with minimal manual
                effort.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Our command customization solutions help design teams standardize processes, reduce repetitive work,
                eliminate manual errors, and significantly improve productivity throughout the product development cycle.
              </p>
            </Reveal>

            <div className="grid gap-3 lg:col-span-6">
              {CC_METRICS.map((m, i) => (
                <Reveal key={m.label} delay={i * 0.08}>
                  <div
                    onMouseMove={ccSpot.onMove}
                    className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.025] p-4 transition-all duration-300 hover:border-[#00D2FF]/55"
                  >
                    <div className="relative flex items-center justify-between gap-4">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{m.label}</div>
                        <div className="mt-1 text-xs leading-relaxed text-slate-400">{m.note}</div>
                      </div>
                      <div
                        className={`shrink-0 text-right font-display text-xl font-bold sm:text-2xl ${
                          i === 1 ? "text-[#FF6B00]" : "text-[#00D2FF]"
                        }`}
                      >
                        {m.value}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <h3 className="font-display text-2xl font-bold text-white">Customized utilities</h3>
            <p className="mt-2 text-sm text-slate-400">
              A few examples of the Creo commands we build. Select one to explore.
            </p>
            <UtilityExplorer />
          </div>

          <div className="mt-14">
            <h3 className="font-display text-2xl font-bold text-white">Command Customization benefits</h3>
            <BenefitGroups groups={CC_BENEFITS} />
          </div>
        </div>
      </section>

      {/* ======================== WHY GMMSPL + CTA ======================== */}
      <section id="au-why" data-au-section className="relative py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead index="07" label="WHY GMMSPL" title="Get started today" text="Why choose GMMSPL for Creo automation?" />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => {
              const Icon = w.icon;
              return (
                <Reveal key={w.text} delay={i * 0.08}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B00]/60 hover:shadow-[0_18px_44px_rgba(255,107,0,0.16)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF6B00]/35 bg-[#FF6B00]/10 text-[#FF6B00] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="mt-4 font-display text-3xl font-bold text-[#00D2FF]">{w.big}</div>
                    <div className="mt-1 text-sm text-slate-300">{w.text}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="group relative mt-10 overflow-hidden rounded-3xl border border-[#00D2FF]/30 bg-gradient-to-br from-[#0A1620] via-[#111827] to-[#160E0A] p-8 text-center transition-all duration-300 hover:border-[#00D2FF]/60 hover:shadow-[0_0_60px_rgba(0,210,255,0.18)] sm:p-12"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00D2FF] via-cyan-400 to-[#FF6B00]" />
            <Cpu className="mx-auto h-8 w-8 text-[#FF6B00]" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">Request a free demo</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              See how <Brand /> can cut your design and drawing effort. Serving 650+ clients pan-India with a
              subscription model and no large upfront cost.
            </p>

            <div className="mx-auto mt-7 grid max-w-3xl gap-3 sm:grid-cols-2">
              {CONTACTS.map((c) => (
                <div key={c.name} className="rounded-xl border border-white/10 bg-black/20 p-4 text-left">
                  <div className="font-display text-sm font-bold text-white">{c.name}</div>
                  <a
                    href={`mailto:${c.email}`}
                    className="mt-2 flex items-center gap-2 break-all text-sm text-slate-300 transition-colors hover:text-[#00D2FF]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#00D2FF]" /> {c.email}
                  </a>
                  <a
                    href={c.tel}
                    className="mt-1.5 flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-[#00D2FF]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#00D2FF]" /> {c.phone}
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button
                asChild
                className="group/btn relative overflow-hidden rounded-xl bg-[#FF6B00] px-6 font-semibold text-white shadow-[0_0_22px_rgba(255,107,0,0.35)] hover:bg-[#E05E00] hover:shadow-[0_0_32px_rgba(255,107,0,0.6)]"
              >
                <Link to="/contact" className="flex items-center gap-2">
                  <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover/btn:left-[120%] group-hover/btn:opacity-100" />
                  <Mail className="relative h-4 w-4" />
                  <span className="relative">Request a Free Demo</span>
                </Link>
              </Button>
              <a
                href={`https://${WEBSITE}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-[#00D2FF]/60 hover:text-[#00D2FF]"
              >
                <Globe className="h-4 w-4" /> {WEBSITE}
              </a>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5" /> Pune, Maharashtra, India
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}