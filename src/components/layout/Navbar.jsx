import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import {
  Bell,
  Home,
  Info,
  Package,
  Settings,
  Landmark,
  Briefcase,
  Mail,
  ChevronDown,
  ChevronRight,
  Menu,
  ArrowUpRight,
  Users,
  Flag,
  Image as ImageIcon,
  CalendarDays,
  Box,
  Layers,
  Activity,
  Compass,
  Gauge,
  ShieldCheck,
  GitBranch,
  UserPlus,
  UserCheck,
  GraduationCap,
  Award,
  Code2,
  ScanEye,
  Globe,
  Building2,
  Bot,  
  Calculator,
  Eye,
} from "lucide-react";
import { JOBS } from "@/pages/careers/careersData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { MoldIcon, PressIcon, CamIcon, ElectrodeIcon } from "@/components/icons/CimatronIcons";
import ptcLogo from "@/assets/logo/ptc/ptc.png";
import altairLogo from "@/assets/logo/common/Altair.png";
import aresIcon from "@/assets/logo/common/ares icon.png";
import bricsCadIcon from "@/assets/logo/common/Brics Cad icon without name.png";
import ptcIcon from "@/assets/logo/common/ptc icon.png";
import cimatronIcon from "@/assets/logo/common/cimatron icon without name.png";
import cimatronFullLogo from "@/assets/logo/common/Cimatron_Logo.png";
import graebertLogo from "@/assets/logo/common/Graebert_logo .png";
import gmmsplMark from "@/assets/common/Gemini_Generated_Image (4).png";


/* -------------------------------------------------------------------------- */
/*  OPTIONAL: use your real GMMSPL logo image instead of the "GM" badge.      */
/*  1) import it, e.g. import gmmsplLogo from "@/assets/logo/common/gmmspl_logo.png";
/*  2) set BRAND_IMAGE = gmmsplLogo                                           */
/* -------------------------------------------------------------------------- */
const BRAND_IMAGE = null;

/* -------------------------------------------------------------------------- */
/*  THEMES                                                                    */
/* -------------------------------------------------------------------------- */
const THEME_STYLES = {
  ptc: {
    text: "text-emerald-400",
    hoverText: "group-hover:text-emerald-400",
    linkText: "text-emerald-400 hover:text-emerald-300",
    activeTab:
      "border-emerald-400/70 bg-gradient-to-r from-emerald-500/20 to-transparent text-white shadow-[0_0_22px_rgba(16,185,129,0.16)]",
    logoBoxActive: "border-emerald-400/50 bg-[#081311]",
    logoBoxIdle: "border-white/10 bg-[#090D16] group-hover:border-emerald-500/40",
    iconBoxActive: "border-emerald-400/50 bg-emerald-500/20 text-emerald-400",
    iconBoxSub: "text-emerald-400 group-hover:border-emerald-400/50",
    badge: "border-emerald-400/45 bg-emerald-500/15 text-emerald-300",
    subCard:
      "border-emerald-500/20 bg-[#0D1717]/80 hover:border-emerald-400/70 hover:bg-emerald-500/[0.08] hover:shadow-[0_0_24px_rgba(16,185,129,0.15)]",
    mobileBox: "border-emerald-500/30 bg-emerald-950/20",
    bar: "bg-emerald-400",
  },

  //before colour #E31E24
  // cimatron: {
  //   text: "text-[#FF4D52]",
  //   hoverText: "group-hover:text-[#FF4D52]",
  //   linkText: "text-[#FF4D52] hover:text-red-300",
  //   activeTab:
  //     "border-[#ED8B00]/75 bg-gradient-to-r from-[#ED8B00]/20 to-transparent text-white shadow-[0_0_22px_rgba(227,30,36,0.18)]",
  //   logoBoxActive: "border-[#ED8B00]/60 bg-[#180A0C]",
  //   logoBoxIdle: "border-white/10 bg-[#090D16] group-hover:border-[#ED8B00]/45",
  //   iconBoxActive: "border-[#ED8B00]/60 bg-[#ED8B00]/20 text-[#FF4D52]",
  //   iconBoxSub: "text-[#FF4D52] group-hover:border-[#ED8B00]/55",
  //   badge: "border-[#ED8B00]/50 bg-[#ED8B00]/15 text-red-300",
  //   subCard:
  //     "border-[#ED8B00]/25 bg-[#170C0E]/80 hover:border-[#ED8B00]/70 hover:bg-[#ED8B00]/[0.08] hover:shadow-[0_0_24px_rgba(227,30,36,0.16)]",
  //   mobileBox: "border-[#ED8B00]/35 bg-red-950/20",
  //   bar: "bg-[#FF4D52]",
  // },

  cimatron: {
  text: "text-[#FFB84D]",
  hoverText: "group-hover:text-[#FFB84D]",
  linkText: "text-[#FFB84D] hover:text-amber-200",
  activeTab:
    "border-[#ED8B00]/75 bg-gradient-to-r from-[#ED8B00]/20 to-transparent text-white shadow-[0_0_22px_rgba(237,139,0,0.2)]",
  logoBoxActive: "border-[#ED8B00]/60 bg-[#181005]",
  logoBoxIdle: "border-white/10 bg-[#090D16] group-hover:border-[#ED8B00]/45",
  iconBoxActive: "border-[#ED8B00]/60 bg-[#ED8B00]/20 text-[#ED8B00]",
  iconBoxSub: "text-[#ED8B00] group-hover:border-[#ED8B00]/55",
  badge: "border-[#ED8B00]/50 bg-[#ED8B00]/15 text-amber-300",
  subCard:
    "border-[#ED8B00]/25 bg-[#1C1305]/80 hover:border-[#ED8B00]/70 hover:bg-[#ED8B00]/[0.08] hover:shadow-[0_0_24px_rgba(237,139,0,0.18)]",
  mobileBox: "border-[#ED8B00]/35 bg-[#1C1305]/60",
  bar: "bg-[#ED8B00]",
},
  altair: {
    text: "text-[#38BDF8]",
    hoverText: "group-hover:text-[#38BDF8]",
    linkText: "text-[#38BDF8] hover:text-sky-300",
    activeTab:
      "border-[#0088CE]/75 bg-gradient-to-r from-[#0088CE]/20 to-transparent text-white shadow-[0_0_22px_rgba(0,136,206,0.18)]",
    logoBoxActive: "border-[#0088CE]/60 bg-[#08141E]",
    logoBoxIdle: "border-white/10 bg-[#090D16] group-hover:border-[#0088CE]/45",
    iconBoxActive: "border-[#0088CE]/60 bg-[#0088CE]/20 text-[#38BDF8]",
    iconBoxSub: "text-[#38BDF8] group-hover:border-[#0088CE]/55",
    badge: "border-[#0088CE]/50 bg-[#0088CE]/15 text-sky-300",
    subCard:
      "border-[#0088CE]/25 bg-[#0A141D]/80 hover:border-[#0088CE]/70 hover:bg-[#0088CE]/[0.08] hover:shadow-[0_0_24px_rgba(0,136,206,0.16)]",
    mobileBox: "border-[#0088CE]/35 bg-sky-950/20",
    bar: "bg-[#38BDF8]",
  },
  bricsys: {
    text: "text-[#4EA8FF]",
    hoverText: "group-hover:text-[#4EA8FF]",
    linkText: "text-[#4EA8FF] hover:text-blue-300",
    activeTab:
      "border-[#1E78C8]/75 bg-gradient-to-r from-[#1E78C8]/20 to-transparent text-white shadow-[0_0_22px_rgba(30,120,200,0.18)]",
    logoBoxActive: "border-[#1E78C8]/60 bg-[#091320]",
    logoBoxIdle: "border-white/10 bg-[#090D16] group-hover:border-[#1E78C8]/45",
    iconBoxActive: "border-[#1E78C8]/60 bg-[#1E78C8]/20 text-[#4EA8FF]",
    iconBoxSub: "text-[#4EA8FF] group-hover:border-[#1E78C8]/55",
    badge: "border-[#1E78C8]/50 bg-[#1E78C8]/15 text-blue-300",
    subCard:
      "border-[#1E78C8]/25 bg-[#0A131E]/80 hover:border-[#1E78C8]/70 hover:bg-[#1E78C8]/[0.08] hover:shadow-[0_0_24px_rgba(30,120,200,0.16)]",
    mobileBox: "border-[#1E78C8]/35 bg-blue-950/20",
    bar: "bg-[#4EA8FF]",
  },
  // grabert: {
  //   text: "text-[#38BDF8]",
  //   hoverText: "group-hover:text-[#38BDF8]",
  //   linkText: "text-[#38BDF8] hover:text-sky-300",
  //   activeTab:
  //     "border-[#0099DA]/75 bg-gradient-to-r from-[#0099DA]/20 to-transparent text-white shadow-[0_0_22px_rgba(0,153,218,0.18)]",
  //   logoBoxActive: "border-[#0099DA]/60 bg-[#08151F]",
  //   logoBoxIdle: "border-white/10 bg-[#090D16] group-hover:border-[#0099DA]/45",
  //   iconBoxActive: "border-[#0099DA]/60 bg-[#0099DA]/20 text-[#38BDF8]",
  //   iconBoxSub: "text-[#38BDF8] group-hover:border-[#0099DA]/55",
  //   badge: "border-[#0099DA]/50 bg-[#0099DA]/15 text-sky-300",
  //   subCard:
  //     "border-[#0099DA]/25 bg-[#0A141E]/80 hover:border-[#0099DA]/70 hover:bg-[#0099DA]/[0.08] hover:shadow-[0_0_24px_rgba(0,153,218,0.16)]",
  //   mobileBox: "border-[#0099DA]/35 bg-sky-950/20",
  //   bar: "bg-[#38BDF8]",
  // },
  cyan: {
    text: "text-[#00D2FF]",
    hoverText: "group-hover:text-[#00D2FF]",
    linkText: "text-[#00D2FF] hover:text-cyan-300",
    activeTab:
      "border-[#00D2FF]/60 bg-gradient-to-r from-[#00D2FF]/15 to-transparent text-white shadow-[0_0_20px_rgba(0,210,255,0.12)]",
    logoBoxActive: "border-[#00D2FF]/50 bg-[#090D16]",
    logoBoxIdle: "border-white/10 bg-[#090D16] group-hover:border-[#00D2FF]/40",
    iconBoxActive: "border-[#00D2FF]/50 bg-[#00D2FF]/20 text-[#00D2FF]",
    iconBoxSub: "text-[#00D2FF] group-hover:border-[#00D2FF]/50",
    badge: "border-[#00D2FF]/40 bg-[#00D2FF]/10 text-[#00D2FF]",
    subCard:
      "border-white/[0.08] bg-[#111827]/60 hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/[0.06] hover:shadow-[0_0_22px_rgba(0,210,255,0.12)]",
    mobileBox: "border-white/10 bg-white/[0.02]",
    bar: "bg-[#00D2FF]",
  },
};

/* -------------------------------------------------------------------------- */
/*  MENU DATA                                                                 */
/* -------------------------------------------------------------------------- */
const ABOUT_MENU = [
  { title: "Management", description: "Leadership team driving engineering excellence and strategy.", href: "/about/management", icon: Users },
  { title: "Milestone Journey", description: "9+ years of growth, key partnerships, and enterprise delivery.", href: "/about/milestones", icon: Flag },
  { title: "Gallery", description: "Inside our engineering labs, workshops, and corporate culture.", href: "/about/gallery", icon: ImageIcon },
  { title: "Events & News", description: "Latest product launches, webinars, and industry summits.", href: "/#about-events", icon: CalendarDays },
];

const PRODUCTS_MENU = [
  {
    id: "ptc", title: "PTC", tagline: "Enterprise CAD, PLM & Digital Thread Suite",
    href: "/products/ptc",
    theme: "ptc", icon: Box, logo: ptcLogo, badge: "Flagship",
    subItems: [
      { title: "PTC Creo", description: "3D parametric CAD, surfacing, and top-down assembly design.", href: "/products/ptc#ptc-creo", iconOnly: ptcIcon },
      { title: "PTC Mathcad", description: "Engineering math software for calculation documentation.", href: "/products/ptc#ptc-mathcad", iconOnly: ptcIcon },
      { title: "PTC Windchill", description: "Enterprise PLM, BOM management, and version governance.", href: "/products/ptc#ptc-windchill", iconOnly: ptcIcon },
      { title: "PTC Arbortext", description: "Dynamic technical publications and service documentation.", href: "/products/ptc#ptc-arbortext", iconOnly: ptcIcon },
{ title: "PTC Codebeamer", description: "ALM for requirements, risk, and test management.", href: "/products/ptc#ptc-codebeamer", iconOnly: ptcIcon },    ],
  },
  {
  id: "cimatron",
  title: "Cimatron",
  tagline: "Integrated Tooling, Mold, Die & CAM Solutions",
  href: "/products/cimatron",
  theme: "cimatron",
  icon: Layers,
  logo: cimatronFullLogo,
  badge: "Tooling",
  subItems: [
    { title: "CAD", description: "Hybrid solid and surface modeling with associative drawings and BOMs.", href: "/products/cimatron#cimatron-cad", icon: Box },
    { title: "Mold Design", description: "Automated parting lines, cooling channels, and mold bases.", href: "/products/cimatron#cimatron-mold", icon: MoldIcon },
    { title: "Press Tool", description: "Progressive and transfer die design with strip layout.", href: "/products/cimatron#cimatron-press-tool", icon: PressIcon },
    { title: "CAM", description: "2.5-axis to 5-axis high-speed milling and machining.", href: "/products/cimatron#cimatron-cam", icon: CamIcon },
    { title: "Electrode", description: "Automated EDM electrode extraction, design, and machining.", href: "/products/cimatron#cimatron-electrode", icon: ElectrodeIcon },
    { title: "DieQuote", description: "Cloud-based stamping die cost estimation in as little as ten minutes.", href: "/products/cimatron#cimatron-diequote", icon: Calculator },
    { title: "Viewer", description: "Review molds, dies, tool builds and CNC processes from native Cimatron data.", href: "/products/cimatron#cimatron-viewer", icon: Eye },
  ],
},
//  {
//   id: "cimatron",
//   title: "Cimatron",
//   tagline: "Integrated Tooling, Mold, Die & CAM Solutions",
//   href: "/products/cimatron",
//   theme: "cimatron",
//   icon: Layers,
//   iconOnly: cimatronIcon,
//   headerLogo: cimatronFullLogo,
//   badge: "Tooling",
//   subItems: [
//     {
//       title: "CAD",
//       description: "Hybrid solid and surface modeling with associative drawings and BOMs.",
//       href: "/products/cimatron#cimatron-cad",
//       iconOnly: cimatronIcon,
//     },
//     {
//       title: "Mold Design",
//       description: "Automated parting lines, cooling channels, and mold bases.",
//       href: "/products/cimatron#cimatron-mold",
//       iconOnly: cimatronIcon,
//     },
//     {
//       title: "Press Tool",
//       description: "Progressive and transfer die design with strip layout.",
//       href: "/products/cimatron#cimatron-press-tool",
//       iconOnly: cimatronIcon,
//     },
//     {
//       title: "CAM",
//       description: "2.5-axis to 5-axis high-speed milling and machining.",
//       href: "/products/cimatron#cimatron-cam",
//       iconOnly: cimatronIcon,
//     },
//     {
//       title: "Electrode",
//       description: "Automated EDM electrode extraction, design, and machining.",
//       href: "/products/cimatron#cimatron-electrode",
//       iconOnly: cimatronIcon,
//     },
//     {
//       title: "DieQuote",
//       description: "Cloud-based stamping die cost estimation in as little as ten minutes.",
//       href: "/products/cimatron#cimatron-diequote",
//       iconOnly: cimatronIcon,
//     },
//     {
//       title: "Viewer",
//       description: "Review molds, dies, tool builds and CNC processes from native Cimatron data.",
//       href: "/products/cimatron#cimatron-viewer",
//       iconOnly: cimatronIcon,
//     },
//   ],
// },
  {
    id: "altair", title: "Altair", tagline: "Simulation, HPC & AI-Driven Engineering", href: "/products/altair",
    theme: "altair", icon: Activity, logo: altairLogo,
    subItems: [
      { title: "Altair Simulation Suite (Simsolid)", description: "Structural, CFD, electromagnetic, and multiphysics CAE.", href: "/products/altair", icon: Activity },
    ],
  },
  {
    id: "bricsys", title: "Bricsys", tagline: "Cost-Effective 2D/3D DWG CAD & BIM", href: "/products/BricsCad",
    theme: "bricsys", icon: Compass, iconOnly: bricsCadIcon, displayName: "BricsCAD",
    subItems: [
      { title: "BricsCAD Platform", description: "Familiar DWG-based 2D drafting, 3D modeling, and mechanical design.", href: "/products/BricsCad", iconOnly: bricsCadIcon },
    ],
  },
  {
    id: "mesys", title: "Mesys", tagline: "Mechanical Machine Element Calculation", href: "/products/Mesys",
    theme: "cyan", icon: Gauge,
    subItems: [
      { title: "Shaft & Bearing Analysis", description: "Precision rolling bearing, shaft, and gear system calculations.", href: "/products/Mesys", icon: Gauge },
    ],
  },
  // {
  //   id: "grabert", title: "Grabert", tagline: "Specialized Industrial & Engineering Utilities", href: "/#products-grabert",
  //   theme: "grabert", icon: ShieldCheck, logo: graebertLogo,
  //   subItems: [
  //     { title: "Grabert Engineering Tools", description: "Dedicated software solutions for specialized design workflows.", href: "/#products-grabert", iconOnly: aresIcon },
  //   ],
  // },
];

const SERVICES_MENU = [
  {
    id: "digital-thread", title: "PTC Digital Thread", tagline: "Connected Lifecycle Across Engineering & Service", href: "/service/PtcDigitalThread",
    theme: "ptc", icon: GitBranch, iconOnly: ptcIcon, logo: ptcLogo,
    subItems: [
      { title: "SLM (Service Lifecycle Management)", description: "Optimize aftermarket service, spare parts, and field maintenance.", href: "/service/PtcDigitalThread#services-slm", iconOnly: ptcIcon },
      { title: "ALM (Application Lifecycle Management)", description: "Requirements traceability, software engineering, and testing.", href: "/service/PtcDigitalThread#services-slm", iconOnly: ptcIcon },
      { title: "PLM (Product Lifecycle Management)", description: "Single source of truth for CAD data, BOMs, and change control.", href: "/service/PtcDigitalThread#services-slm", iconOnly: ptcIcon },
    ],
  },
  {
    id: "talent-acquisition",
    title: "Talent Acquisition Services",
    tagline: "Specialized Engineering Staffing & Workforce Upskilling",
    href: "/service/TalentAcquisition",
    theme: "cyan",
    icon: Users,
    subItems: [
      {
        title: "Recruitment",
        description: "Permanent hiring of vetted CAD, CAM, CAE, and PLM engineers.",
        href: "/service/TalentAcquisition#services-recruitment",
        icon: UserPlus,
      },
      {
        title: "Contract Staffing",
        description: "Flexible on-site and remote engineering bandwidth on demand.",
        href: "/service/TalentAcquisition#services-contract-staffing",
        icon: UserCheck,
      },
      {
        title: "Training & Placement",
        description: "Industry-ready engineering bootcamps with placement support.",
        href: "/service/TalentAcquisition#services-training-placement",
        icon: GraduationCap,
      },
      {
        title: "Corporate Training",
        description: "Customized upskilling workshops for enterprise design teams.",
        href: "/service/TalentAcquisition#services-corporate-training",
        icon: Award,
      },
    ],
  },
    {
    id: "cad-customization", title: "CAD Customization", tagline: "Automation & Customization for All CAD Applications", href: "/service/EngineeringAutomationPage",
    theme: "cimatron", icon: Code2, badge: "Custom Dev",
    subItems: [
      { title: "CAD Automation & Customization", description: "Custom tools and templates to cut design and drafting time by up to 70%.", href: "/service/EngineeringAutomationPage", icon: Code2 },
    ],
  },
  // {
  //   id: "augmented-reality", title: "Augmented Reality (AR)", tagline: "Interactive 3D Shop-Floor & Training Experiences", href: "/#services-ar",
  //   theme: "ptc", icon: ScanEye,
  //   subItems: [
  //     { title: "Industrial AR Solutions", description: "Digital twin overlays, remote assistance, and guided assembly.", href: "/#services-ar", icon: ScanEye },
  //   ],
  // },
];

// const GOVERNMENT_MENU = [
//   { title: "E-Governance", description: "Digital citizen portals, workflow automation, and public sector IT.", href: "/#gov-egovernance", icon: Globe },
//   { title: "Smart Cities", description: "Connected urban infrastructure, GIS mapping, and digital twins.", href: "/#gov-smart-cities", icon: Building2 },
// ];

/* top-level nav config (drives the desktop bar) */
const NAV_ITEMS = [
  { key: "home", label: "Home", icon: Home, to: "/", match: (p) => p === "/" },
  { key: "about", label: "About Us", icon: Info, dropdown: true, match: (p) => p.startsWith("/about") },
  { key: "ai", label: "GMMSPL AI", icon: Bot, to: "/service/AIEngineering", match: (p) => p.startsWith("/service/AIEngineering") },
  { key: "products", label: "Products", icon: Package, dropdown: true, match: () => false },
  { key: "services", label: "Services", icon: Settings, dropdown: true, match: () => false },
  // { key: "government", label: "Government", icon: Landmark, dropdown: true, match: () => false },
  // { key: "careers", label: "Careers", icon: Briefcase, to: "/careers", match: () => false },
  { key: "careers", label: "Careers", icon: Briefcase, to: "/careers", match: () => false, notify: true },
];

/* -------------------------------------------------------------------------- */
/*  HELPERS                                                                   */
/* -------------------------------------------------------------------------- */
const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28, ease: "easeOut" } },
};

function isPureRoute(href = "") {
  return href.startsWith("/") && !href.startsWith("/#");
}

function SubItemVisual({ item, fallbackColorClass = "", imgClass = "h-5 w-5" }) {
  if (item.iconOnly) {
    return <BrandLogo src={item.iconOnly} alt={`${item.title} icon`} fallbackText={item.title} className={imgClass} />;
  }
  const IconComponent =
    typeof item.icon === "function" || (typeof item.icon === "object" && item.icon !== null) ? item.icon : Box;
  return <IconComponent className={`${imgClass} ${fallbackColorClass}`} />;
}
/* Set show:false to hide the bell everywhere. Count comes from careersData.js */
const CAREERS_NOTIFY = { show: true };
const OPENINGS = JOBS.length;

function NotifyBadge({ count = 0, reduce = false, className = "" }) {
  if (!count) return null;
  return (
    <span
      className={`relative inline-flex items-center ${className}`}
      aria-label={`${count} open positions`}
      title={`${count} open positions`}
    >
      {/* ringing bell */}
      <motion.span
        animate={reduce ? undefined : { rotate: [0, -18, 16, -12, 10, -6, 0] }}
        transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" }}
        style={{ transformOrigin: "50% 0%" }}
        className="inline-flex"
      >
        <Bell className="h-5 w-5 text-[#FF8A3D] drop-shadow-[0_0_6px_rgba(255,107,0,0.6)]" />
      </motion.span>

      {/* blinking count */}
      <span className="absolute -right-2.5 -top-2 flex h-4 min-w-[16px] items-center justify-center">
        {!reduce && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B00] opacity-75" />
        )}
        <motion.span
          animate={reduce ? undefined : { opacity: [1, 0.35, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="relative inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FF6B00] px-1 font-mono text-[10px] font-bold leading-none text-white shadow-[0_0_10px_rgba(255,107,0,0.7)]"
        >
          {count}
        </motion.span>
      </span>
    </span>
  );
}
/* Brand mark – bigger, with rotating glow ring, pulse and shine */
function BrandMark({ scrolled, reduce }) {
  return (
    <div className="flex items-center gap-3.5">
      {BRAND_IMAGE ? (
        <img
          src={BRAND_IMAGE}
          alt="GMMSPL"
          className={`w-auto transition-all duration-300 group-hover:scale-105 ${scrolled ? "h-11" : "h-14"}`}
        />
      ) : (
        <>
<div
  className={`relative shrink-0 transition-all duration-300 ${scrolled ? "h-12 w-12" : "h-14 w-14"}`}
>
  {/* rotating conic glow */}
  {!reduce && (
    <motion.span
      aria-hidden="true"
      animate={{ rotate: 360 }}
      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      className="absolute -inset-[2px] rounded-full opacity-70 transition-opacity duration-300 group-hover:opacity-100"
      style={{
        backgroundImage:
          "conic-gradient(from 0deg, transparent 0deg, #00D2FF 90deg, transparent 180deg, #FF6B00 270deg, transparent 360deg)",
      }}
    />
  )}

  {/* circular dark badge – logo fills it */}
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#0E2233] to-[#0A0F1B] shadow-[0_0_24px_rgba(0,210,255,0.22)] transition-shadow duration-300 group-hover:shadow-[0_0_34px_rgba(0,210,255,0.5)]">
    <img
      src={gmmsplMark}
      alt="GMMSPL"
      className="h-full w-full scale-[1.12] object-contain transition-transform duration-300 group-hover:scale-[1.18]"
    />
    {!reduce && (
      <motion.span
        aria-hidden="true"
        animate={{ x: ["-130%", "330%"] }}
        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 3.5, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />
    )}
  </div>
</div>

          <div className="flex flex-col leading-none">
            <span
              className={`font-display font-extrabold tracking-tight transition-all duration-300 ${scrolled ? "text-2xl" : "text-[28px]"
                }`}
            >
              <span className="text-[#00D2FF] transition-colors group-hover:text-cyan-300">GMM</span>
              <span className="text-[#FF6B00] transition-colors group-hover:text-orange-400">SPL</span>
            </span>
            <span className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 transition-colors group-hover:text-slate-200">
              Your Extended Arm
            </span>
          </div>
        </>
      )}
    </div>
  );
}

/* Card used in About + Government panels */
function MenuCard({ item, ctaLabel, size = "md", onNavigate }) {
  const Icon = item.icon;
  const classes =
    "group relative flex h-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#111827]/65 transition-all duration-200 hover:-translate-y-1 hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/[0.06] hover:shadow-[0_12px_32px_rgba(0,210,255,0.15)]";
  const inner = (
    <>
      <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#00D2FF] to-[#FF6B00] transition-transform duration-300 group-hover:scale-x-100" />
      <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#00D2FF]/0 blur-2xl transition-colors duration-500 group-hover:bg-[#00D2FF]/20" />
      {size === "md" ? (
        <div className="relative flex flex-col justify-between p-4">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#090D16] text-[#00D2FF] transition-all duration-200 group-hover:rotate-6 group-hover:scale-110">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-3.5 font-display text-sm font-bold text-white group-hover:text-[#00D2FF]">{item.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.description}</p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#00D2FF]">
            {ctaLabel}
            <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      ) : (
        <div className="relative flex w-full items-start gap-4 p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#090D16] text-[#00D2FF] transition-all duration-200 group-hover:rotate-6 group-hover:scale-110">
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-white group-hover:text-[#00D2FF]">{item.title}</h3>
              <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00D2FF]" />
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.description}</p>
          </div>
        </div>
      )}
    </>
  );

  return (
    <motion.div variants={itemVariants} className="h-full">
      {isPureRoute(item.href) ? (
        <Link to={item.href} onClick={(e) => onNavigate(e, item.href)} className={classes}>
          {inner}
        </Link>
      ) : (
        <a href={item.href} onClick={(e) => onNavigate(e, item.href)} className={classes}>
          {inner}
        </a>
      )}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  NAVBAR                                                                    */
/* -------------------------------------------------------------------------- */
export default function Navbar() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoverKey, setHoverKey] = useState(null);
  const [activeProductTab, setActiveProductTab] = useState("ptc");
  const [activeServiceTab, setActiveServiceTab] = useState("digital-thread");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menus on route change + Escape
  useEffect(() => {
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActiveDropdown(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleNavAction = (e, href, closeMobile = false) => {
    setActiveDropdown(null);
    if (closeMobile) setMobileOpen(false);
    if (!href) return;

    if (isPureRoute(href) && href !== "/") {
      e.preventDefault();
      navigate(href);
      return;
    }

    if (href === "/") {
      if (location.pathname === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1) {
      const targetHash = href.slice(hashIndex + 1);
      if (location.pathname !== "/") {
        e.preventDefault();
        navigate("/");
        setTimeout(() => {
          const el = document.getElementById(targetHash);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 80);
      }
    }
  };

  const currentProduct = PRODUCTS_MENU.find((p) => p.id === activeProductTab) || PRODUCTS_MENU[0];
  const currentService = SERVICES_MENU.find((s) => s.id === activeServiceTab) || SERVICES_MENU[0];
  const productTheme = THEME_STYLES[currentProduct.theme] || THEME_STYLES.cyan;
  const serviceTheme = THEME_STYLES[currentService.theme] || THEME_STYLES.cyan;
  const currentProductHeaderLogo = currentProduct.headerLogo || currentProduct.logo || null;

  const navBtnBase =
    "group relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors";

  return (
    <header
      onMouseLeave={() => {
        setActiveDropdown(null);
        setHoverKey(null);
      }}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled || activeDropdown
        ? "border-b border-white/10 bg-[#090D16]/95 shadow-[0_10px_35px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        : "border-b border-white/[0.06] bg-[#090D16]/80 backdrop-blur-md"
        }`}
    >
      {/* scroll progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reduce ? 0 : progress }}
        className="absolute inset-x-0 bottom-0 z-10 h-[2px] origin-left bg-gradient-to-r from-[#00D2FF] via-emerald-400 to-[#FF6B00] shadow-[0_0_10px_rgba(0,210,255,0.7)]"
      />

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${scrolled ? "h-[76px]" : "h-[92px]"
          }`}
      >
        {/* BRAND */}
        <Link
          to="/"
          onClick={(e) => handleNavAction(e, "/")}
          aria-label="GMMSPL home"
          className="group flex shrink-0 items-center"
        >
          <BrandMark scrolled={scrolled} reduce={reduce} />
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" onMouseLeave={() => setHoverKey(null)}>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isOpen = activeDropdown === item.key;
            const isRoute = item.match(location.pathname);
            const hovered = hoverKey === item.key || isOpen;
const content = (
  <>
    {/* sliding hover pill */}
    {hovered && (
      <motion.span
        layoutId="nav-hover-pill"
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
        className="absolute inset-0 -z-0 rounded-lg bg-white/[0.07]"
      />
    )}
    <Icon
      className={`relative h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${hovered || isRoute ? "text-[#00D2FF]" : "text-[#00D2FF]/80"
        } ${item.key === "services" ? "group-hover:rotate-45" : ""}`}
    />
    <span className={`relative ${hovered || isRoute ? "text-white" : ""}`}>{item.label}</span>

    {/* ✅ NEW: notification badge (only on items with notify: true) */}
   {item.notify && CAREERS_NOTIFY.show && (
  <NotifyBadge count={OPENINGS} reduce={reduce} className="relative mr-1" />
)}

    {item.dropdown && (
      <ChevronDown
        className={`relative h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#00D2FF]" : "text-slate-400"
          }`}
      />
    )}
    {isRoute && (
      <motion.span
        layoutId="nav-active-bar"
        className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#00D2FF] to-[#FF6B00]"
      />
    )}
  </>
);

            if (!item.dropdown && item.to === "/") {
              return (
                <Link
                  key={item.key}
                  to="/"
                  onMouseEnter={() => {
                    setActiveDropdown(null);
                    setHoverKey(item.key);
                  }}
                  onClick={(e) => handleNavAction(e, "/")}
                  className={`${navBtnBase} text-slate-300`}
                >
                  {content}
                </Link>
              );
            }

            if (!item.dropdown) {
              return (
                <a
                  key={item.key}
                  href={item.to}
                  onMouseEnter={() => {
                    setActiveDropdown(null);
                    setHoverKey(item.key);
                  }}
                  onClick={(e) => handleNavAction(e, item.to)}
                  className={`${navBtnBase} text-slate-300`}
                >
                  {content}
                </a>
              );
            }

            return (
              <button
                key={item.key}
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="true"
                onMouseEnter={() => {
                  setActiveDropdown(item.key);
                  setHoverKey(item.key);
                }}
                onClick={() => setActiveDropdown(isOpen ? null : item.key)}
                className={`${navBtnBase} ${isOpen ? "text-[#00D2FF]" : "text-slate-300"}`}
              >
                {content}
              </button>
            );
          })}
        </nav>

        {/* CONTACT CTA */}
        <div className="hidden items-center lg:flex">
          <Button
            asChild
            className="group relative overflow-hidden rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(255,107,0,0.3)] transition-all duration-300 hover:border-orange-300 hover:bg-[#E05E00] hover:shadow-[0_0_30px_rgba(255,107,0,0.6)]"
          >
            <a href="/contact" onClick={(e) => handleNavAction(e, "/contact")} className="flex items-center gap-1.5">
              <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
              <Mail className="relative h-4 w-4" />
              <span className="relative">Contact</span>
              <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Button>
        </div>

        {/* MOBILE DRAWER */}
        <div className="lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Toggle Menu"
                className="h-11 w-11 border-white/15 bg-white/[0.05] text-slate-200 hover:border-[#00D2FF]/50 hover:bg-white/10 hover:text-white"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[90vw] max-w-md overflow-y-auto border-white/10 bg-[#090D16] text-slate-100"
            >
              <SheetHeader className="border-b border-white/10 pb-4 text-left">
                <SheetTitle className="font-display text-2xl font-extrabold">
                  <span className="text-[#00D2FF]">GMM</span>
                  <span className="text-[#FF6B00]">SPL</span>{" "}
                  <span className="text-sm font-normal text-slate-400">Menu</span>
                </SheetTitle>
              </SheetHeader>

              <motion.div
                initial="hidden"
                animate={mobileOpen ? "show" : "hidden"}
                variants={listVariants}
                className="mt-4 flex flex-col gap-3"
              >
                <motion.div variants={itemVariants}>
                  <Link
                    to="/"
                    onClick={(e) => handleNavAction(e, "/", true)}
                    className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm font-semibold text-white hover:border-[#00D2FF]/40"
                  >
                    <Home className="h-4 w-4 text-[#00D2FF]" />
                    Home
                  </Link>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Accordion type="single" collapsible defaultValue="about">
                    <AccordionItem value="about" className="border-white/10">
                      <AccordionTrigger className="text-sm font-semibold text-white hover:text-[#00D2FF] hover:no-underline">
                        <span className="flex items-center gap-2.5">
                          <Info className="h-4 w-4 text-[#00D2FF]" />
                          About Us
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-1.5 pl-6 pt-1">
                        {ABOUT_MENU.map((item) => {
                          const Icon = item.icon;
                          const cls =
                            "flex items-center gap-2 rounded-lg py-1.5 text-sm text-slate-300 hover:text-[#00D2FF]";
                          return isPureRoute(item.href) ? (
                            <Link key={item.title} to={item.href} onClick={(e) => handleNavAction(e, item.href, true)} className={cls}>
                              <Icon className="h-3.5 w-3.5 text-[#00D2FF]/80" />
                              {item.title}
                            </Link>
                          ) : (
                            <a key={item.title} href={item.href} onClick={(e) => handleNavAction(e, item.href, true)} className={cls}>
                              <Icon className="h-3.5 w-3.5 text-[#00D2FF]/80" />
                              {item.title}
                            </a>

                            
                          );
                        })}
                      </AccordionContent>

                                            <a
  href="/service/AIEngineering"
  onClick={(e) => handleNavAction(e, "/service/AIEngineering", true)}
  className="flex items-center gap-2.5 border-b border-white/10 py-4 text-sm font-semibold text-white hover:text-[#00D2FF]"
>
  <Bot className="h-4 w-4 text-[#00D2FF]" />
  GMMSPL AI
</a>
                    </AccordionItem>

                    <AccordionItem value="products" className="border-white/10">
                      <AccordionTrigger className="text-sm font-semibold text-white hover:text-[#00D2FF] hover:no-underline">
                        <span className="flex items-center gap-2.5">
                          <Package className="h-4 w-4 text-[#00D2FF]" />
                          Products
                        </span>
                      </AccordionTrigger>


                      <AccordionContent className="space-y-3 pl-4 pt-2">
                        {PRODUCTS_MENU.map((product) => {
                          const t = THEME_STYLES[product.theme] || THEME_STYLES.cyan;
                          return (
                            <div key={product.id} className={`rounded-lg border p-3 ${t.mobileBox}`}>
                              <a
                                href={product.href}
                                onClick={(e) => handleNavAction(e, product.href, true)}
                                className={`flex items-center justify-between text-sm font-semibold ${t.text}`}
                              >
                                <span className="flex items-center gap-2.5">
                                  {product.logo ? (
                                    <BrandLogo src={product.logo} alt={product.title} fallbackText={product.title} className="h-8 w-auto max-w-[140px]" />
                                  ) : product.iconOnly ? (
                                    <>
                                      <BrandLogo src={product.iconOnly} alt={`${product.title} icon`} fallbackText={product.title} className="h-7 w-7" />
                                      <span className="font-display text-sm font-bold text-white">{product.displayName || product.title}</span>
                                    </>
                                  ) : (
                                    <span className="font-display text-sm font-bold text-white">{product.displayName || product.title}</span>
                                  )}
                                </span>
                                {product.badge && (
                                  <Badge variant="outline" className={`text-[10px] ${t.badge}`}>
                                    {product.badge}
                                  </Badge>
                                )}
                              </a>
                              <div className="mt-2.5 space-y-1.5 border-l border-white/10 pl-3">
                                {product.subItems.map((sub) => (
                                  <a
                                    key={sub.title}
                                    href={sub.href}
                                    onClick={(e) => handleNavAction(e, sub.href, true)}
                                    className="flex items-center gap-2 py-1 text-xs text-slate-300 hover:text-white"
                                  >
                                    <SubItemVisual item={sub} fallbackColorClass={t.text} imgClass="h-4 w-4 shrink-0" />
                                    <span>{sub.title}</span>
                                  </a>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="services" className="border-white/10">
                      <AccordionTrigger className="text-sm font-semibold text-white hover:text-[#00D2FF] hover:no-underline">
                        <span className="flex items-center gap-2.5">
                          <Settings className="h-4 w-4 text-[#00D2FF]" />
                          Services
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3 pl-4 pt-2">
                        {SERVICES_MENU.map((service) => {
                          const t = THEME_STYLES[service.theme] || THEME_STYLES.cyan;
                          return (
                            <div key={service.id} className={`rounded-lg border p-3 ${t.mobileBox}`}>
                              <a
                                href={service.href}
                                onClick={(e) => handleNavAction(e, service.href, true)}
                                className={`flex items-center gap-2.5 text-sm font-semibold ${t.text}`}
                              >
                                {service.logo && <BrandLogo src={service.logo} alt={service.title} fallbackText={service.title} className="h-7 w-auto max-w-[125px]" />}
                                {service.iconOnly && <BrandLogo src={service.iconOnly} alt={`${service.title} icon`} fallbackText={service.title} className="h-6 w-6" />}
                                <span>{service.title}</span>
                              </a>
                              <div className="mt-2 space-y-1 border-l border-white/10 pl-3">
                                {service.subItems.map((sub) => (
                                  <a
                                    key={sub.title}
                                    href={sub.href}
                                    onClick={(e) => handleNavAction(e, sub.href, true)}
                                    className="flex items-center gap-2 py-1 text-xs text-slate-300 hover:text-white"
                                  >
                                    <SubItemVisual item={sub} fallbackColorClass={t.text} imgClass="h-3.5 w-3.5 shrink-0" />
                                    <span>{sub.title}</span>
                                  </a>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </AccordionContent>
                    </AccordionItem>

                    {/* <AccordionItem value="government" className="border-white/10">
                      <AccordionTrigger className="text-sm font-semibold text-white hover:text-[#00D2FF] hover:no-underline">
                        <span className="flex items-center gap-2.5">
                          <Landmark className="h-4 w-4 text-[#00D2FF]" />
                          Government
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-1.5 pl-6 pt-1">
                        {GOVERNMENT_MENU.map((item) => {
                          const Icon = item.icon;
                          return (
                            <a
                              key={item.title}
                              href={item.href}
                              onClick={(e) => handleNavAction(e, item.href, true)}
                              className="flex items-center gap-2 rounded-lg py-1.5 text-sm text-slate-300 hover:text-[#00D2FF]"
                            >
                              <Icon className="h-3.5 w-3.5 text-[#00D2FF]/80" />
                              {item.title}
                            </a>
                          );
                        })}
                      </AccordionContent>
                    </AccordionItem> */}
                  </Accordion>
                </motion.div>

                <motion.div variants={itemVariants}>
 <a
  href="/careers"
  onClick={(e) => handleNavAction(e, "/careers", true)}
  className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm font-semibold text-white hover:border-[#00D2FF]/40"
>
  <Briefcase className="h-4 w-4 text-[#00D2FF]" />
  Careers
  {CAREERS_NOTIFY.show && (
    <span className="ml-auto flex items-center gap-2 pr-2">
      <span className="font-mono text-[11px] uppercase text-[#FF8A3D]">
        {OPENINGS} openings
      </span>
      <NotifyBadge count={OPENINGS} reduce={reduce} />
    </span>
  )}
</a>

                </motion.div>

                <motion.div variants={itemVariants}>
                  <Button asChild className="mt-2 w-full bg-[#FF6B00] font-semibold text-white hover:bg-[#E05E00]">
                    <a
                      href="/contact"
                      onClick={(e) => handleNavAction(e, "/contact", true)}
                      className="flex items-center justify-center gap-2"
                    >
                      <Mail className="h-4 w-4" />
                      Contact Us
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                </motion.div>
              </motion.div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* DESKTOP MEGA DROPDOWNS */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            key="mega"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative hidden overflow-hidden border-t border-white/10 bg-[#090D16]/98 shadow-2xl backdrop-blur-2xl lg:block"
          >
            {/* ambient glows + animated top line */}
            <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#00D2FF]/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-[#FF6B00]/10 blur-3xl" />
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] origin-left bg-gradient-to-r from-[#00D2FF] via-transparent to-[#FF6B00]"
            />

            <div className="relative mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
              {/* ABOUT */}
              {activeDropdown === "about" && (
                <motion.div
                  key="about"
                  variants={listVariants}
                  initial="hidden"
                  animate="show"
                  className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
                >
                  {ABOUT_MENU.map((item) => (
                    <MenuCard
                      key={item.title}
                      item={item}
                      ctaLabel={isPureRoute(item.href) ? "Open Page" : "Explore"}
                      onNavigate={handleNavAction}
                    />
                  ))}
                </motion.div>
              )}

              {/* PRODUCTS */}
              {activeDropdown === "products" && (
                <div className="grid grid-cols-12 gap-6">
                  <motion.div
                    variants={listVariants}
                    initial="hidden"
                    animate="show"
                    className="col-span-4 space-y-1.5 border-r border-white/10 pr-4"
                  >
                    <div className="mb-2 px-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Product Families
                    </div>
                    {PRODUCTS_MENU.map((product) => {
                      const isActive = product.id === currentProduct.id;
                      const t = THEME_STYLES[product.theme] || THEME_STYLES.cyan;
                      const FallbackIcon = product.icon;
                      return (
                        <motion.button
                          key={product.id}
                          variants={itemVariants}
                          type="button"
                          onMouseEnter={() => setActiveProductTab(product.id)}
                          onClick={() => setActiveProductTab(product.id)}
                          className={`group relative flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${isActive
                            ? t.activeTab
                            : "border-transparent text-slate-300 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
                            }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="product-active-bar"
                              className={`absolute inset-y-2 left-0 w-[3px] rounded-full ${t.bar}`}
                            />
                          )}
                          <span className="flex min-w-0 items-center gap-3">
                            {product.logo ? (
                              <span className={`flex h-9 w-[124px] shrink-0 items-center justify-center rounded-lg border px-2 transition-colors ${isActive ? t.logoBoxActive : t.logoBoxIdle}`}>
                                <BrandLogo src={product.logo} alt={product.title} fallbackText={product.title} className="h-7 w-auto max-w-[110px]" />
                              </span>
                            ) : product.iconOnly ? (
                              <>
                                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${isActive ? t.logoBoxActive : t.logoBoxIdle}`}>
                                  <BrandLogo src={product.iconOnly} alt={`${product.title} icon`} fallbackText={product.title} className="h-7 w-7" />
                                </span>
                                <span className="truncate font-display text-sm font-bold text-white">{product.displayName || product.title}</span>
                              </>
                            ) : (
                              <>
                                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${isActive ? t.iconBoxActive : `border-white/10 bg-[#090D16] ${t.iconBoxSub}`}`}>
                                  <FallbackIcon className="h-4 w-4" />
                                </span>
                                <span className="truncate font-display text-sm font-bold text-white">{product.displayName || product.title}</span>
                              </>
                            )}
                          </span>
                          <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${isActive ? `translate-x-0.5 ${t.text}` : "text-slate-500"}`} />
                        </motion.button>
                      );
                    })}
                  </motion.div>

                  <div className="col-span-8 pl-2">
                    <motion.div
                      key={currentProduct.id}
                      variants={listVariants}
                      initial="hidden"
                      animate="show"
                    >
                      <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4"
                      >
                        <div className="flex items-center gap-3.5">
                          {currentProductHeaderLogo ? (
                            <div className={`flex h-12 items-center rounded-xl border px-3.5 ${productTheme.logoBoxActive}`}>
                              <BrandLogo src={currentProductHeaderLogo} alt={currentProduct.title} fallbackText={currentProduct.title} className="h-9 w-auto max-w-[190px]" />
                            </div>
                          ) : currentProduct.iconOnly ? (
                            <div className={`flex h-12 items-center gap-2.5 rounded-xl border px-3.5 ${productTheme.logoBoxActive}`}>
                              <BrandLogo src={currentProduct.iconOnly} alt={`${currentProduct.title} icon`} fallbackText={currentProduct.title} className="h-8 w-8" />
                              <span className="font-display text-base font-bold text-white">{currentProduct.displayName || currentProduct.title}</span>
                            </div>
                          ) : (
                            <h3 className="font-display text-xl font-bold text-white">{currentProduct.displayName || currentProduct.title}</h3>
                          )}
                          <div>
                            <div className="flex items-center gap-2">
                              <span className={`font-display text-base font-bold ${productTheme.text}`}>{currentProduct.displayName || currentProduct.title}</span>
                              {currentProduct.badge && (
                                <Badge variant="outline" className={`font-mono text-[10px] ${productTheme.badge}`}>
                                  {currentProduct.badge}
                                </Badge>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-slate-400">{currentProduct.tagline}</p>
                          </div>
                        </div>
                        <a
                          href={currentProduct.href}
                          onClick={(e) => handleNavAction(e, currentProduct.href)}
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${productTheme.linkText}`}
                        >
                          View All {currentProduct.title}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </motion.div>

                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {currentProduct.subItems.map((sub) => (
                          <motion.a
                            key={sub.title}
                            variants={itemVariants}
                            href={sub.href}
                            onClick={(e) => handleNavAction(e, sub.href)}
                            className={`group flex items-start gap-3 rounded-xl border p-3.5 transition-all hover:-translate-y-0.5 ${productTheme.subCard}`}
                          >
                            <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#090D16] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${productTheme.iconBoxSub}`}>
                              <SubItemVisual item={sub} fallbackColorClass={productTheme.text} imgClass="h-5 w-5" />
                            </div>
                            <div>
                              <div className={`font-display text-sm font-semibold text-white transition-colors ${productTheme.hoverText}`}>{sub.title}</div>
                              <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{sub.description}</p>
                            </div>
                          </motion.a>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              )}

              {/* SERVICES */}
              {activeDropdown === "services" && (
                <div className="grid grid-cols-12 gap-6">
                  <motion.div
                    variants={listVariants}
                    initial="hidden"
                    animate="show"
                    className="col-span-4 space-y-1.5 border-r border-white/10 pr-4"
                  >
                    <div className="mb-2 px-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Engineering &amp; IT Services
                    </div>
                    {SERVICES_MENU.map((service) => {
                      const Icon = service.icon;
                      const isActive = service.id === currentService.id;
                      const t = THEME_STYLES[service.theme] || THEME_STYLES.cyan;
                      return (
                        <motion.button
                          key={service.id}
                          variants={itemVariants}
                          type="button"
                          onMouseEnter={() => setActiveServiceTab(service.id)}
                          onClick={() => setActiveServiceTab(service.id)}

                          className={`group relative flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${isActive
                            ? t.activeTab
                            : "border-transparent text-slate-300 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
                            }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="service-active-bar"
                              className={`absolute inset-y-2 left-0 w-[3px] rounded-full ${t.bar}`}
                            />
                          )}
                          <span className="flex min-w-0 items-center gap-3">
                            {service.logo ? (
                              <span className={`flex h-9 w-[112px] shrink-0 items-center justify-center rounded-lg border px-2 transition-colors ${isActive ? t.logoBoxActive : t.logoBoxIdle}`}>
                                <BrandLogo src={service.logo} alt={service.title} fallbackText={service.title} className="h-7 w-auto max-w-[98px]" />
                              </span>
                            ) : (
                              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${isActive ? t.iconBoxActive : `border-white/10 bg-[#090D16] ${t.iconBoxSub}`}`}>
                                <Icon className="h-4 w-4" />
                              </span>
                            )}
                            <span className="truncate text-sm font-semibold">{service.title}</span>
                          </span>
                          <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${isActive ? `translate-x-0.5 ${t.text}` : "text-slate-500"}`} />
                        </motion.button>
                      );
                    })}
                  </motion.div>

                  <div className="col-span-8 pl-2">
                    <motion.div key={currentService.id} variants={listVariants} initial="hidden" animate="show">
                      <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4"
                      >
                        <div className="flex items-center gap-3.5">
                          {currentService.logo && (
                            <div className={`flex h-11 items-center rounded-xl border px-3 ${serviceTheme.logoBoxActive}`}>
                              <BrandLogo src={currentService.logo} alt={currentService.title} fallbackText={currentService.title} className="h-8 w-auto max-w-[150px]" />
                            </div>
                          )}
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className={`font-display text-xl font-bold ${currentService.logo ? serviceTheme.text : "text-white"}`}>
                                {currentService.title}
                              </h3>
                              {currentService.badge && (
                                <Badge variant="outline" className={`font-mono text-[10px] ${serviceTheme.badge}`}>
                                  {currentService.badge}
                                </Badge>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-slate-400">{currentService.tagline}</p>
                          </div>
                        </div>
                        <a
                          href={currentService.href}
                          onClick={(e) => handleNavAction(e, currentService.href)}
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${serviceTheme.linkText}`}
                        >
                          Explore Service
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </motion.div>

                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {currentService.subItems.map((sub) => (
                          <motion.a
                            key={sub.title}
                            variants={itemVariants}
                            href={sub.href}
                            onClick={(e) => handleNavAction(e, sub.href)}
                            className={`group flex items-start gap-3 rounded-xl border p-3.5 transition-all hover:-translate-y-0.5 ${serviceTheme.subCard}`}
                          >
                            <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#090D16] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${serviceTheme.iconBoxSub}`}>
                              <SubItemVisual item={sub} fallbackColorClass={serviceTheme.text} imgClass="h-5 w-5" />
                            </div>
                            <div>
                              <div className={`font-display text-sm font-semibold text-white transition-colors ${serviceTheme.hoverText}`}>{sub.title}</div>
                              <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{sub.description}</p>
                            </div>
                          </motion.a>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              )}

              {/* GOVERNMENT */}
              {/* {activeDropdown === "government" && (
                <motion.div
                  key="government"
                  variants={listVariants}
                  initial="hidden"
                  animate="show"
                  className="grid grid-cols-1 gap-4 md:grid-cols-2"
                >
                  {GOVERNMENT_MENU.map((item) => (
                    <MenuCard key={item.title} item={item} size="lg" onNavigate={handleNavAction} />
                  ))}
                </motion.div>
              )} */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}


// import React, { useState, useEffect } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from "framer-motion";
// import {
//   Home, Info, Package, Settings, Briefcase, Mail, ChevronDown, ChevronRight, Menu, ArrowUpRight,
//   Users, Flag, Image as ImageIcon, CalendarDays, Box, Layers, Activity, Compass, Gauge, ShieldCheck,
//   GitBranch, UserPlus, UserCheck, GraduationCap, Award, Code2,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
// import { BrandLogo } from "@/components/ui/BrandLogo";

// import ptcLogo from "@/assets/logo/ptc/ptc.png";
// import altairLogo from "@/assets/logo/common/Altair.png";
// import aresIcon from "@/assets/logo/common/ares icon.png";
// import bricsCadIcon from "@/assets/logo/common/Brics Cad icon without name.png";
// import ptcIcon from "@/assets/logo/common/ptc icon.png";
// import cimatronIcon from "@/assets/logo/common/cimatron icon without name.png";
// import cimatronFullLogo from "@/assets/logo/common/Cimatron_Logo.png";
// import graebertLogo from "@/assets/logo/common/Graebert_logo .png";

// /* -------------------------------------------------------------------------- */
// /*  BRAND COLOURS                                                             */
// /*  GMM = #2f82c0 (blue)   SPL = #dd8634 (orange)   Cimatron = #ED8B00        */
// /*  Page/nav background = medium navy (not too dark)                          */
// /*    header  #152847   panels/chips  #1D3459   cards  #1E3358                */
// /* -------------------------------------------------------------------------- */

// /* OPTIONAL: real GMMSPL logo image instead of the "GM" badge. */
// const BRAND_IMAGE = null;

// /* -------------------------------------------------------------------------- */
// /*  THEMES                                                                    */
// /* -------------------------------------------------------------------------- */
// const THEME_STYLES = {
//   ptc: {
//     text: "text-emerald-400", hoverText: "group-hover:text-emerald-400", linkText: "text-emerald-400 hover:text-emerald-300",
//     activeTab: "border-emerald-400/70 bg-gradient-to-r from-emerald-500/25 to-transparent text-white shadow-[0_0_22px_rgba(16,185,129,0.16)]",
//     logoBoxActive: "border-emerald-400/50 bg-[#14322E]", logoBoxIdle: "border-white/15 bg-[#1D3459] group-hover:border-emerald-500/40",
//     iconBoxActive: "border-emerald-400/50 bg-emerald-500/20 text-emerald-400", iconBoxSub: "text-emerald-400 group-hover:border-emerald-400/50",
//     badge: "border-emerald-400/45 bg-emerald-500/15 text-emerald-300",
//     subCard: "border-emerald-500/25 bg-[#17332F]/80 hover:border-emerald-400/70 hover:bg-emerald-500/[0.1] hover:shadow-[0_0_24px_rgba(16,185,129,0.15)]",
//     mobileBox: "border-emerald-500/30 bg-emerald-950/20", bar: "bg-emerald-400",
//   },
//   cimatron: {
//     text: "text-[#ED8B00]", hoverText: "group-hover:text-[#ED8B00]", linkText: "text-[#ED8B00] hover:text-amber-300",
//     activeTab: "border-[#ED8B00]/75 bg-gradient-to-r from-[#ED8B00]/25 to-transparent text-white shadow-[0_0_22px_rgba(237,139,0,0.2)]",
//     logoBoxActive: "border-[#ED8B00]/60 bg-[#3A2A12]", logoBoxIdle: "border-white/15 bg-[#1D3459] group-hover:border-[#ED8B00]/45",
//     iconBoxActive: "border-[#ED8B00]/60 bg-[#ED8B00]/20 text-[#ED8B00]", iconBoxSub: "text-[#ED8B00] group-hover:border-[#ED8B00]/55",
//     badge: "border-[#ED8B00]/50 bg-[#ED8B00]/15 text-amber-300",
//     subCard: "border-[#ED8B00]/30 bg-[#392914]/80 hover:border-[#ED8B00]/70 hover:bg-[#ED8B00]/[0.1] hover:shadow-[0_0_24px_rgba(237,139,0,0.18)]",
//     mobileBox: "border-[#ED8B00]/35 bg-amber-950/20", bar: "bg-[#ED8B00]",
//   },
//   altair: {
//     text: "text-[#38BDF8]", hoverText: "group-hover:text-[#38BDF8]", linkText: "text-[#38BDF8] hover:text-sky-300",
//     activeTab: "border-[#0088CE]/75 bg-gradient-to-r from-[#0088CE]/25 to-transparent text-white shadow-[0_0_22px_rgba(0,136,206,0.18)]",
//     logoBoxActive: "border-[#0088CE]/60 bg-[#14304A]", logoBoxIdle: "border-white/15 bg-[#1D3459] group-hover:border-[#0088CE]/45",
//     iconBoxActive: "border-[#0088CE]/60 bg-[#0088CE]/20 text-[#38BDF8]", iconBoxSub: "text-[#38BDF8] group-hover:border-[#0088CE]/55",
//     badge: "border-[#0088CE]/50 bg-[#0088CE]/15 text-sky-300",
//     subCard: "border-[#0088CE]/30 bg-[#17304A]/80 hover:border-[#0088CE]/70 hover:bg-[#0088CE]/[0.1] hover:shadow-[0_0_24px_rgba(0,136,206,0.16)]",
//     mobileBox: "border-[#0088CE]/35 bg-sky-950/20", bar: "bg-[#38BDF8]",
//   },
//   bricsys: {
//     text: "text-[#4EA8FF]", hoverText: "group-hover:text-[#4EA8FF]", linkText: "text-[#4EA8FF] hover:text-blue-300",
//     activeTab: "border-[#1E78C8]/75 bg-gradient-to-r from-[#1E78C8]/25 to-transparent text-white shadow-[0_0_22px_rgba(30,120,200,0.18)]",
//     logoBoxActive: "border-[#1E78C8]/60 bg-[#15305A]", logoBoxIdle: "border-white/15 bg-[#1D3459] group-hover:border-[#1E78C8]/45",
//     iconBoxActive: "border-[#1E78C8]/60 bg-[#1E78C8]/20 text-[#4EA8FF]", iconBoxSub: "text-[#4EA8FF] group-hover:border-[#1E78C8]/55",
//     badge: "border-[#1E78C8]/50 bg-[#1E78C8]/15 text-blue-300",
//     subCard: "border-[#1E78C8]/30 bg-[#162F52]/80 hover:border-[#1E78C8]/70 hover:bg-[#1E78C8]/[0.1] hover:shadow-[0_0_24px_rgba(30,120,200,0.16)]",
//     mobileBox: "border-[#1E78C8]/35 bg-blue-950/20", bar: "bg-[#4EA8FF]",
//   },
//   grabert: {
//     text: "text-[#38BDF8]", hoverText: "group-hover:text-[#38BDF8]", linkText: "text-[#38BDF8] hover:text-sky-300",
//     activeTab: "border-[#0099DA]/75 bg-gradient-to-r from-[#0099DA]/25 to-transparent text-white shadow-[0_0_22px_rgba(0,153,218,0.18)]",
//     logoBoxActive: "border-[#0099DA]/60 bg-[#14314C]", logoBoxIdle: "border-white/15 bg-[#1D3459] group-hover:border-[#0099DA]/45",
//     iconBoxActive: "border-[#0099DA]/60 bg-[#0099DA]/20 text-[#38BDF8]", iconBoxSub: "text-[#38BDF8] group-hover:border-[#0099DA]/55",
//     badge: "border-[#0099DA]/50 bg-[#0099DA]/15 text-sky-300",
//     subCard: "border-[#0099DA]/30 bg-[#172F4C]/80 hover:border-[#0099DA]/70 hover:bg-[#0099DA]/[0.1] hover:shadow-[0_0_24px_rgba(0,153,218,0.16)]",
//     mobileBox: "border-[#0099DA]/35 bg-sky-950/20", bar: "bg-[#38BDF8]",
//   },
//   cyan: {
//     text: "text-[#4F9FD6]", hoverText: "group-hover:text-[#4F9FD6]", linkText: "text-[#4F9FD6] hover:text-sky-300",
//     activeTab: "border-[#2f82c0]/70 bg-gradient-to-r from-[#2f82c0]/25 to-transparent text-white shadow-[0_0_20px_rgba(47,130,192,0.18)]",
//     logoBoxActive: "border-[#2f82c0]/55 bg-[#1D3459]", logoBoxIdle: "border-white/15 bg-[#1D3459] group-hover:border-[#2f82c0]/50",
//     iconBoxActive: "border-[#2f82c0]/55 bg-[#2f82c0]/20 text-[#4F9FD6]", iconBoxSub: "text-[#4F9FD6] group-hover:border-[#2f82c0]/55",
//     badge: "border-[#2f82c0]/45 bg-[#2f82c0]/15 text-[#7DB8E3]",
//     subCard: "border-white/[0.12] bg-[#1E3358]/70 hover:border-[#2f82c0]/65 hover:bg-[#2f82c0]/[0.1] hover:shadow-[0_0_22px_rgba(47,130,192,0.18)]",
//     mobileBox: "border-white/15 bg-white/[0.04]", bar: "bg-[#2f82c0]",
//   },
// };

// /* -------------------------------------------------------------------------- */
// /*  MENU DATA                                                                 */
// /* -------------------------------------------------------------------------- */
// const ABOUT_MENU = [
//   { title: "Management", description: "Leadership team driving engineering excellence and strategy.", href: "/about/management", icon: Users },
//   { title: "Milestone Journey", description: "9+ years of growth, key partnerships, and enterprise delivery.", href: "/about/milestones", icon: Flag },
//   { title: "Gallery", description: "Inside our engineering labs, workshops, and corporate culture.", href: "/#about-gallery", icon: ImageIcon },
//   { title: "Events & News", description: "Latest product launches, webinars, and industry summits.", href: "/#about-events", icon: CalendarDays },
// ];

// const PRODUCTS_MENU = [
//   {
//     id: "ptc", title: "PTC", tagline: "Enterprise CAD, PLM & Digital Thread Suite", href: "/products/ptc",
//     theme: "ptc", icon: Box, logo: ptcLogo, badge: "Flagship",
//     subItems: [
//       { title: "PTC Creo", description: "3D parametric CAD, surfacing, and top-down assembly design.", href: "/products/ptc#ptc-creo", iconOnly: ptcIcon },
//       { title: "PTC Mathcad", description: "Engineering math software for calculation documentation.", href: "/products/ptc#ptc-mathcad", iconOnly: ptcIcon },
//       { title: "PTC Windchill", description: "Enterprise PLM, BOM management, and version governance.", href: "/products/ptc#ptc-windchill", iconOnly: ptcIcon },
//       { title: "PTC Arbortext", description: "Dynamic technical publications and service documentation.", href: "/products/ptc#ptc-arbortext", iconOnly: ptcIcon },
//       { title: "PTC Codebeamer", description: "Industrial Augmented Reality (AR) work instructions.", href: "/products/ptc#ptc-codebeamer", iconOnly: ptcIcon },
//     ],
//   },
//   {
//     id: "cimatron", title: "Cimatron", tagline: "Integrated Tooling, Mold, Die & CAM Solutions", href: "/products/cimatron",
//     theme: "cimatron", icon: Layers, iconOnly: cimatronIcon, headerLogo: cimatronFullLogo, badge: "Tooling",
//     subItems: [
//       { title: "Mold Design", description: "Automated parting lines, cooling channels, and mold bases.", href: "/products/cimatron#cimatron-mold", iconOnly: cimatronIcon },
//       { title: "Press Tool", description: "Progressive and transfer die design with strip layout.", href: "/products/cimatron#cimatron-press-tool", iconOnly: cimatronIcon },
//       { title: "CAM", description: "2.5-axis to 5-axis high-speed milling and machining.", href: "/products/cimatron#cimatron-cam", iconOnly: cimatronIcon },
//       { title: "Electrode", description: "Automated EDM electrode extraction, design, and machining.", href: "/products/cimatron#cimatron-electrode", iconOnly: cimatronIcon },
//     ],
//   },
//   {
//     id: "altair", title: "Altair", tagline: "Simulation, HPC & AI-Driven Engineering", href: "/#products-altair",
//     theme: "altair", icon: Activity, logo: altairLogo,
//     subItems: [{ title: "Altair Simulation Suite", description: "Structural, CFD, electromagnetic, and multiphysics CAE.", href: "/#products-altair", icon: Activity }],
//   },
//   {
//     id: "bricsys", title: "Bricsys", tagline: "Cost-Effective 2D/3D DWG CAD & BIM", href: "/products/BricsCad",
//     theme: "bricsys", icon: Compass, iconOnly: bricsCadIcon, displayName: "BricsCAD",
//     subItems: [{ title: "BricsCAD Platform", description: "Familiar DWG-based 2D drafting, 3D modeling, and mechanical design.", href: "/products/BricsCad", iconOnly: bricsCadIcon }],
//   },
//   {
//     id: "mesys", title: "Mesys", tagline: "Mechanical Machine Element Calculation", href: "/products/Mesys",
//     theme: "cyan", icon: Gauge,
//     subItems: [{ title: "Shaft & Bearing Analysis", description: "Precision rolling bearing, shaft, and gear system calculations.", href: "/products/Mesys", icon: Gauge }],
//   },
//   {
//     id: "grabert", title: "Grabert", tagline: "Specialized Industrial & Engineering Utilities", href: "/#products-grabert",
//     theme: "grabert", icon: ShieldCheck, logo: graebertLogo,
//     subItems: [{ title: "Grabert Engineering Tools", description: "Dedicated software solutions for specialized design workflows.", href: "/#products-grabert", iconOnly: aresIcon }],
//   },
// ];

// const SERVICES_MENU = [
//   {
//     id: "digital-thread", title: "PTC Digital Thread", tagline: "Connected Lifecycle Across Engineering & Service", href: "/service/PtcDigitalThread",
//     theme: "ptc", icon: GitBranch, iconOnly: ptcIcon, logo: ptcLogo,
//     subItems: [
//       { title: "SLM (Service Lifecycle Management)", description: "Optimize aftermarket service, spare parts, and field maintenance.", href: "/service/PtcDigitalThread#services-slm", iconOnly: ptcIcon },
//       { title: "ALM (Application Lifecycle Management)", description: "Requirements traceability, software engineering, and testing.", href: "/service/PtcDigitalThread#services-slm", iconOnly: ptcIcon },
//       { title: "PLM (Product Lifecycle Management)", description: "Single source of truth for CAD data, BOMs, and change control.", href: "/service/PtcDigitalThread#services-slm", iconOnly: ptcIcon },
//     ],
//   },
//   {
//     id: "talent-acquisition", title: "Talent Acquisition Services", tagline: "Specialized Engineering Staffing & Workforce Upskilling",
//     href: "/service/TalentAcquisition", theme: "cyan", icon: Users,
//     subItems: [
//       { title: "Recruitment", description: "Permanent hiring of vetted CAD, CAM, CAE, and PLM engineers.", href: "/service/TalentAcquisition#services-recruitment", icon: UserPlus },
//       { title: "Contract Staffing", description: "Flexible on-site and remote engineering bandwidth on demand.", href: "/service/TalentAcquisition#services-contract-staffing", icon: UserCheck },
//       { title: "Training & Placement", description: "Industry-ready engineering bootcamps with placement support.", href: "/service/TalentAcquisition#services-training-placement", icon: GraduationCap },
//       { title: "Corporate Training", description: "Customized upskilling workshops for enterprise design teams.", href: "/service/TalentAcquisition#services-corporate-training", icon: Award },
//     ],
//   },
//   {
//     id: "cad-customization", title: "CAD Customization", tagline: "Automated Parameter Drivers, API Plugins & Macros", href: "/#services-cad-customization",
//     theme: "cimatron", icon: Code2, badge: "Custom Dev",
//     subItems: [{ title: "Creo & Cimatron API Automation", description: "Custom VB.NET, C#, and toolkit apps to cut design time by 70%.", href: "/#services-cad-customization", icon: Code2 }],
//   },
// ];

// const NAV_ITEMS = [
//   { key: "home", label: "Home", icon: Home, to: "/", match: (p) => p === "/" },
//   { key: "about", label: "About Us", icon: Info, dropdown: true, match: (p) => p.startsWith("/about") },
//   { key: "products", label: "Products", icon: Package, dropdown: true, match: () => false },
//   { key: "services", label: "Services", icon: Settings, dropdown: true, match: () => false },
//   { key: "careers", label: "Careers", icon: Briefcase, to: "/careers", match: () => false },
// ];

// /* -------------------------------------------------------------------------- */
// /*  HELPERS                                                                   */
// /* -------------------------------------------------------------------------- */
// const listVariants = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } } };
// const itemVariants = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.28, ease: "easeOut" } } };

// function isPureRoute(href = "") {
//   return href.startsWith("/") && !href.startsWith("/#");
// }

// function SubItemVisual({ item, fallbackColorClass = "", imgClass = "h-5 w-5" }) {
//   if (item.iconOnly) return <BrandLogo src={item.iconOnly} alt={`${item.title} icon`} fallbackText={item.title} className={imgClass} />;
//   const IconComponent = typeof item.icon === "function" || (typeof item.icon === "object" && item.icon !== null) ? item.icon : Box;
//   return <IconComponent className={`${imgClass} ${fallbackColorClass}`} />;
// }

// /* Brand mark: GMM #2f82c0 + SPL #dd8634 */
// function BrandMark({ scrolled, reduce }) {
//   return (
//     <div className="flex items-center gap-3.5">
//       {BRAND_IMAGE ? (
//         <img src={BRAND_IMAGE} alt="GMMSPL" className={`w-auto transition-all duration-300 group-hover:scale-105 ${scrolled ? "h-11" : "h-14"}`} />
//       ) : (
//         <>
//           <div className={`relative shrink-0 transition-all duration-300 ${scrolled ? "h-12 w-12" : "h-14 w-14"}`}>
//             {!reduce && (
//               <motion.span
//                 aria-hidden="true" animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
//                 className="absolute -inset-[2px] rounded-2xl opacity-70 transition-opacity duration-300 group-hover:opacity-100"
//                 style={{ backgroundImage: "conic-gradient(from 0deg, transparent 0deg, #2f82c0 90deg, transparent 180deg, #dd8634 270deg, transparent 360deg)" }}
//               />
//             )}
//             <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[#2f82c0]/50 bg-gradient-to-br from-[#25507F] to-[#1B3558] shadow-[0_0_24px_rgba(47,130,192,0.3)] transition-shadow duration-300 group-hover:shadow-[0_0_34px_rgba(47,130,192,0.55)]">
//               <span className={`font-display font-extrabold tracking-tighter transition-all duration-300 ${scrolled ? "text-xl" : "text-2xl"}`}>
//                 <span className="text-white">G</span><span className="text-[#dd8634]">M</span>
//               </span>
//               {!reduce && (
//                 <motion.span
//                   aria-hidden="true" animate={{ x: ["-130%", "330%"] }}
//                   transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 3.5, ease: "easeInOut" }}
//                   className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
//                 />
//               )}
//             </div>
//           </div>
//           <div className="flex flex-col leading-none">
//             <span className={`font-display font-extrabold tracking-tight transition-all duration-300 ${scrolled ? "text-2xl" : "text-[28px]"}`}>
//               <span className="text-[#2f82c0] transition-colors group-hover:text-[#4F9FD6]">GMM</span>
//               <span className="text-[#dd8634] transition-colors group-hover:text-[#EDA25C]">SPL</span>
//             </span>
//             <span className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300 transition-colors group-hover:text-white">
//               Engineering Systems
//             </span>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// /* Card used in About panel */
// function MenuCard({ item, ctaLabel, size = "md", onNavigate }) {
//   const Icon = item.icon;
//   const classes =
//     "group relative flex h-full overflow-hidden rounded-xl border border-white/[0.12] bg-[#1E3358]/75 transition-all duration-200 hover:-translate-y-1 hover:border-[#2f82c0]/70 hover:bg-[#2f82c0]/[0.1] hover:shadow-[0_12px_32px_rgba(47,130,192,0.22)]";
//   const inner = (
//     <>
//       <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#2f82c0] to-[#dd8634] transition-transform duration-300 group-hover:scale-x-100" />
//       <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#2f82c0]/0 blur-2xl transition-colors duration-500 group-hover:bg-[#2f82c0]/25" />
//       {size === "md" ? (
//         <div className="relative flex flex-col justify-between p-4">
//           <div>
//             <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#1D3459] text-[#4F9FD6] transition-all duration-200 group-hover:rotate-6 group-hover:scale-110">
//               <Icon className="h-5 w-5" />
//             </div>
//             <h3 className="mt-3.5 font-display text-sm font-bold text-white group-hover:text-[#7DB8E3]">{item.title}</h3>
//             <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.description}</p>
//           </div>
//           <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#dd8634]">
//             {ctaLabel}
//             <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
//           </span>
//         </div>
//       ) : (
//         <div className="relative flex w-full items-start gap-4 p-5">
//           <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#1D3459] text-[#4F9FD6]">
//             <Icon className="h-5 w-5" />
//           </div>
//           <div className="flex-1">
//             <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
//             <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.description}</p>
//           </div>
//         </div>
//       )}
//     </>
//   );

//   return (
//     <motion.div variants={itemVariants} className="h-full">
//       {isPureRoute(item.href) ? (
//         <Link to={item.href} onClick={(e) => onNavigate(e, item.href)} className={classes}>{inner}</Link>
//       ) : (
//         <a href={item.href} onClick={(e) => onNavigate(e, item.href)} className={classes}>{inner}</a>
//       )}
//     </motion.div>
//   );
// }

// /* Shared sidebar tab + detail header used by Products and Services panels */
// const CONTACT_BTN =
//   "group relative inline-flex items-center gap-1.5 overflow-hidden rounded-xl border border-[#dd8634]/60 bg-[#dd8634] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(221,134,52,0.35)] transition-all duration-300 hover:border-orange-200 hover:bg-[#C97426] hover:shadow-[0_0_30px_rgba(221,134,52,0.6)]";

// /* -------------------------------------------------------------------------- */
// /*  NAVBAR                                                                    */
// /* -------------------------------------------------------------------------- */
// export default function Navbar() {
//   const reduce = useReducedMotion();
//   const [scrolled, setScrolled] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [hoverKey, setHoverKey] = useState(null);
//   const [activeProductTab, setActiveProductTab] = useState("ptc");
//   const [activeServiceTab, setActiveServiceTab] = useState("digital-thread");
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const navigate = useNavigate();
//   const location = useLocation();
//   const { scrollYProgress } = useScroll();
//   const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 16);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => { setActiveDropdown(null); }, [location.pathname]);

//   useEffect(() => {
//     const onKey = (e) => e.key === "Escape" && setActiveDropdown(null);
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);

//   const handleNavAction = (e, href, closeMobile = false) => {
//     setActiveDropdown(null);
//     if (closeMobile) setMobileOpen(false);
//     if (!href) return;

//     if (isPureRoute(href) && href !== "/") {
//       e.preventDefault();
//       navigate(href);
//       return;
//     }
//     if (href === "/") {
//       if (location.pathname === "/") {
//         e.preventDefault();
//         window.scrollTo({ top: 0, behavior: "smooth" });
//       }
//       return;
//     }
//     const hashIndex = href.indexOf("#");
//     if (hashIndex !== -1) {
//       const targetHash = href.slice(hashIndex + 1);
//       if (location.pathname !== "/") {
//         e.preventDefault();
//         navigate("/");
//         setTimeout(() => document.getElementById(targetHash)?.scrollIntoView({ behavior: "smooth" }), 80);
//       }
//     }
//   };

//   const currentProduct = PRODUCTS_MENU.find((p) => p.id === activeProductTab) || PRODUCTS_MENU[0];
//   const currentService = SERVICES_MENU.find((s) => s.id === activeServiceTab) || SERVICES_MENU[0];
//   const productTheme = THEME_STYLES[currentProduct.theme] || THEME_STYLES.cyan;
//   const serviceTheme = THEME_STYLES[currentService.theme] || THEME_STYLES.cyan;
//   const currentProductHeaderLogo = currentProduct.headerLogo || currentProduct.logo || null;

//   const navBtnBase = "group relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors";

//   return (
//     <header
//       onMouseLeave={() => { setActiveDropdown(null); setHoverKey(null); }}
//       className={`sticky top-0 z-50 w-full transition-all duration-300 ${
//         scrolled || activeDropdown
//           ? "border-b border-white/15 bg-[#152847]/95 shadow-[0_10px_30px_rgba(8,20,40,0.35)] backdrop-blur-xl"
//           : "border-b border-white/10 bg-[#152847]/85 backdrop-blur-md"
//       }`}
//     >
//       {/* scroll progress line */}
//       <motion.div
//         aria-hidden="true" style={{ scaleX: reduce ? 0 : progress }}
//         className="absolute inset-x-0 bottom-0 z-10 h-[2px] origin-left bg-gradient-to-r from-[#2f82c0] via-[#7DB8E3] to-[#dd8634] shadow-[0_0_10px_rgba(47,130,192,0.7)]"
//       />

//       <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${scrolled ? "h-[76px]" : "h-[92px]"}`}>
//         {/* BRAND */}
//         <Link to="/" onClick={(e) => handleNavAction(e, "/")} aria-label="GMMSPL home" className="group flex shrink-0 items-center">
//           <BrandMark scrolled={scrolled} reduce={reduce} />
//         </Link>

//         {/* DESKTOP NAV */}
//         <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" onMouseLeave={() => setHoverKey(null)}>
//           {NAV_ITEMS.map((item) => {
//             const Icon = item.icon;
//             const isOpen = activeDropdown === item.key;
//             const isRoute = item.match(location.pathname);
//             const hovered = hoverKey === item.key || isOpen;

//             const content = (
//               <>
//                 {hovered && (
//                   <motion.span layoutId="nav-hover-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }}
//                     className="absolute inset-0 -z-0 rounded-lg bg-white/[0.1]" />
//                 )}
//                 <Icon className={`relative h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${hovered || isRoute ? "text-[#4F9FD6]" : "text-[#4F9FD6]/80"} ${item.key === "services" ? "group-hover:rotate-45" : ""}`} />
//                 <span className={`relative ${hovered || isRoute ? "text-white" : ""}`}>{item.label}</span>
//                 {item.dropdown && (
//                   <ChevronDown className={`relative h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#4F9FD6]" : "text-slate-300"}`} />
//                 )}
//                 {isRoute && (
//                   <motion.span layoutId="nav-active-bar" className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#2f82c0] to-[#dd8634]" />
//                 )}
//               </>
//             );

//             if (!item.dropdown && item.to === "/") {
//               return (
//                 <Link key={item.key} to="/" onMouseEnter={() => { setActiveDropdown(null); setHoverKey(item.key); }}
//                   onClick={(e) => handleNavAction(e, "/")} className={`${navBtnBase} text-slate-200`}>
//                   {content}
//                 </Link>
//               );
//             }
//             if (!item.dropdown) {
//               return (
//                 <a key={item.key} href={item.to} onMouseEnter={() => { setActiveDropdown(null); setHoverKey(item.key); }}
//                   onClick={(e) => handleNavAction(e, item.to)} className={`${navBtnBase} text-slate-200`}>
//                   {content}
//                 </a>
//               );
//             }
//             return (
//               <button key={item.key} type="button" aria-expanded={isOpen} aria-haspopup="true"
//                 onMouseEnter={() => { setActiveDropdown(item.key); setHoverKey(item.key); }}
//                 onClick={() => setActiveDropdown(isOpen ? null : item.key)}
//                 className={`${navBtnBase} ${isOpen ? "text-[#7DB8E3]" : "text-slate-200"}`}>
//                 {content}
//               </button>
//             );
//           })}
//         </nav>

//         {/* CONTACT CTA */}
//         <div className="hidden items-center lg:flex">
//           <a href="/contact" onClick={(e) => handleNavAction(e, "/contact")} className={CONTACT_BTN}>
//             <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
//             <Mail className="relative h-4 w-4" />
//             <span className="relative">Contact</span>
//             <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//           </a>
//         </div>

//         {/* MOBILE DRAWER */}
//         <div className="lg:hidden">
//           <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
//             {/* base-ui Sheet: use `render` instead of `asChild` (avoids button-in-button) */}
//             <SheetTrigger
//               render={
//                 <Button
//                   variant="outline" size="icon" aria-label="Toggle Menu"
//                   className="h-11 w-11 border-white/20 bg-white/[0.08] text-slate-100 hover:border-[#2f82c0]/60 hover:bg-white/15 hover:text-white"
//                 />
//               }
//             >
//               <Menu className="h-5 w-5" />
//             </SheetTrigger>
//             <SheetContent side="right" className="w-[90vw] max-w-md overflow-y-auto border-white/15 bg-[#152847] text-slate-100">
//               <SheetHeader className="border-b border-white/15 pb-4 text-left">
//                 <SheetTitle className="font-display text-2xl font-extrabold">
//                   <span className="text-[#2f82c0]">GMM</span>
//                   <span className="text-[#dd8634]">SPL</span>{" "}
//                   <span className="text-sm font-normal text-slate-300">Menu</span>
//                 </SheetTitle>
//               </SheetHeader>

//               <motion.div initial="hidden" animate={mobileOpen ? "show" : "hidden"} variants={listVariants} className="mt-4 flex flex-col gap-3 px-4 pb-6">
//                 <motion.div variants={itemVariants}>
//                   <Link to="/" onClick={(e) => handleNavAction(e, "/", true)}
//                     className="flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-sm font-semibold text-white hover:border-[#2f82c0]/50">
//                     <Home className="h-4 w-4 text-[#4F9FD6]" /> Home
//                   </Link>
//                 </motion.div>

//                 <motion.div variants={itemVariants}>
//                   <Accordion type="single" collapsible defaultValue="about">
//                     <AccordionItem value="about" className="border-white/15">
//                       <AccordionTrigger className="text-sm font-semibold text-white hover:text-[#7DB8E3] hover:no-underline">
//                         <span className="flex items-center gap-2.5"><Info className="h-4 w-4 text-[#4F9FD6]" /> About Us</span>
//                       </AccordionTrigger>
//                       <AccordionContent className="space-y-1.5 pl-6 pt-1">
//                         {ABOUT_MENU.map((item) => {
//                           const Icon = item.icon;
//                           const cls = "flex items-center gap-2 rounded-lg py-1.5 text-sm text-slate-200 hover:text-[#7DB8E3]";
//                           return isPureRoute(item.href) ? (
//                             <Link key={item.title} to={item.href} onClick={(e) => handleNavAction(e, item.href, true)} className={cls}>
//                               <Icon className="h-3.5 w-3.5 text-[#4F9FD6]" /> {item.title}
//                             </Link>
//                           ) : (
//                             <a key={item.title} href={item.href} onClick={(e) => handleNavAction(e, item.href, true)} className={cls}>
//                               <Icon className="h-3.5 w-3.5 text-[#4F9FD6]" /> {item.title}
//                             </a>
//                           );
//                         })}
//                       </AccordionContent>
//                     </AccordionItem>

//                     <AccordionItem value="products" className="border-white/15">
//                       <AccordionTrigger className="text-sm font-semibold text-white hover:text-[#7DB8E3] hover:no-underline">
//                         <span className="flex items-center gap-2.5"><Package className="h-4 w-4 text-[#4F9FD6]" /> Products</span>
//                       </AccordionTrigger>
//                       <AccordionContent className="space-y-3 pl-4 pt-2">
//                         {PRODUCTS_MENU.map((product) => {
//                           const t = THEME_STYLES[product.theme] || THEME_STYLES.cyan;
//                           return (
//                             <div key={product.id} className={`rounded-lg border p-3 ${t.mobileBox}`}>
//                               <a href={product.href} onClick={(e) => handleNavAction(e, product.href, true)}
//                                 className={`flex items-center justify-between text-sm font-semibold ${t.text}`}>
//                                 <span className="flex items-center gap-2.5">
//                                   {product.logo ? (
//                                     <BrandLogo src={product.logo} alt={product.title} fallbackText={product.title} className="h-8 w-auto max-w-[140px]" />
//                                   ) : product.iconOnly ? (
//                                     <>
//                                       <BrandLogo src={product.iconOnly} alt={`${product.title} icon`} fallbackText={product.title} className="h-7 w-7" />
//                                       <span className="font-display text-sm font-bold text-white">{product.displayName || product.title}</span>
//                                     </>
//                                   ) : (
//                                     <span className="font-display text-sm font-bold text-white">{product.displayName || product.title}</span>
//                                   )}
//                                 </span>
//                                 {product.badge && <Badge variant="outline" className={`text-[10px] ${t.badge}`}>{product.badge}</Badge>}
//                               </a>
//                               <div className="mt-2.5 space-y-1.5 border-l border-white/15 pl-3">
//                                 {product.subItems.map((sub) => (
//                                   <a key={sub.title} href={sub.href} onClick={(e) => handleNavAction(e, sub.href, true)}
//                                     className="flex items-center gap-2 py-1 text-xs text-slate-200 hover:text-white">
//                                     <SubItemVisual item={sub} fallbackColorClass={t.text} imgClass="h-4 w-4 shrink-0" />
//                                     <span>{sub.title}</span>
//                                   </a>
//                                 ))}
//                               </div>
//                             </div>
//                           );
//                         })}
//                       </AccordionContent>
//                     </AccordionItem>

//                     <AccordionItem value="services" className="border-white/15">
//                       <AccordionTrigger className="text-sm font-semibold text-white hover:text-[#7DB8E3] hover:no-underline">
//                         <span className="flex items-center gap-2.5"><Settings className="h-4 w-4 text-[#4F9FD6]" /> Services</span>
//                       </AccordionTrigger>
//                       <AccordionContent className="space-y-3 pl-4 pt-2">
//                         {SERVICES_MENU.map((service) => {
//                           const t = THEME_STYLES[service.theme] || THEME_STYLES.cyan;
//                           return (
//                             <div key={service.id} className={`rounded-lg border p-3 ${t.mobileBox}`}>
//                               <a href={service.href} onClick={(e) => handleNavAction(e, service.href, true)}
//                                 className={`flex items-center gap-2.5 text-sm font-semibold ${t.text}`}>
//                                 {service.logo && <BrandLogo src={service.logo} alt={service.title} fallbackText={service.title} className="h-7 w-auto max-w-[125px]" />}
//                                 {service.iconOnly && <BrandLogo src={service.iconOnly} alt={`${service.title} icon`} fallbackText={service.title} className="h-6 w-6" />}
//                                 <span>{service.title}</span>
//                               </a>
//                               <div className="mt-2 space-y-1 border-l border-white/15 pl-3">
//                                 {service.subItems.map((sub) => (
//                                   <a key={sub.title} href={sub.href} onClick={(e) => handleNavAction(e, sub.href, true)}
//                                     className="flex items-center gap-2 py-1 text-xs text-slate-200 hover:text-white">
//                                     <SubItemVisual item={sub} fallbackColorClass={t.text} imgClass="h-3.5 w-3.5 shrink-0" />
//                                     <span>{sub.title}</span>
//                                   </a>
//                                 ))}
//                               </div>
//                             </div>
//                           );
//                         })}
//                       </AccordionContent>
//                     </AccordionItem>
//                   </Accordion>
//                 </motion.div>

//                 <motion.div variants={itemVariants}>
//                   <a href="/careers" onClick={(e) => handleNavAction(e, "/careers", true)}
//                     className="flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-sm font-semibold text-white hover:border-[#2f82c0]/50">
//                     <Briefcase className="h-4 w-4 text-[#4F9FD6]" /> Careers
//                   </a>
//                 </motion.div>

//                 <motion.div variants={itemVariants}>
//                   <a href="/contact" onClick={(e) => handleNavAction(e, "/contact", true)}
//                     className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#dd8634] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C97426]">
//                     <Mail className="h-4 w-4" /> Contact Us <ArrowUpRight className="h-4 w-4" />
//                   </a>
//                 </motion.div>
//               </motion.div>
//             </SheetContent>
//           </Sheet>
//         </div>
//       </div>

//       {/* DESKTOP MEGA DROPDOWNS */}
//       <AnimatePresence>
//         {activeDropdown && (
//           <motion.div
//             key="mega" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
//             transition={{ duration: 0.2, ease: "easeOut" }}
//             className="relative hidden overflow-hidden border-t border-white/15 bg-[#183056]/98 shadow-2xl backdrop-blur-2xl lg:block"
//           >
//             <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#2f82c0]/20 blur-3xl" />
//             <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-[#dd8634]/15 blur-3xl" />
//             <motion.span aria-hidden="true" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.5, ease: "easeOut" }}
//               className="pointer-events-none absolute inset-x-0 top-0 h-[1px] origin-left bg-gradient-to-r from-[#2f82c0] via-transparent to-[#dd8634]" />

//             <div className="relative mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
//               {/* ABOUT */}
//               {activeDropdown === "about" && (
//                 <motion.div key="about" variants={listVariants} initial="hidden" animate="show" className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
//                   {ABOUT_MENU.map((item) => (
//                     <MenuCard key={item.title} item={item} ctaLabel={isPureRoute(item.href) ? "Open Page" : "Explore"} onNavigate={handleNavAction} />
//                   ))}
//                 </motion.div>
//               )}

//               {/* PRODUCTS */}
//               {activeDropdown === "products" && (
//                 <div className="grid grid-cols-12 gap-6">
//                   <motion.div variants={listVariants} initial="hidden" animate="show" className="col-span-4 space-y-1.5 border-r border-white/15 pr-4">
//                     <div className="mb-2 px-2 font-mono text-[11px] uppercase tracking-wider text-slate-300">Product Families</div>
//                     {PRODUCTS_MENU.map((product) => {
//                       const isActive = product.id === currentProduct.id;
//                       const t = THEME_STYLES[product.theme] || THEME_STYLES.cyan;
//                       const FallbackIcon = product.icon;
//                       return (
//                         <motion.button
//                           key={product.id} variants={itemVariants} type="button"
//                           onMouseEnter={() => setActiveProductTab(product.id)} onClick={() => setActiveProductTab(product.id)}
//                           className={`group relative flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
//                             isActive ? t.activeTab : "border-transparent text-slate-200 hover:border-white/15 hover:bg-white/[0.07] hover:text-white"
//                           }`}
//                         >
//                           {isActive && <motion.span layoutId="product-active-bar" className={`absolute inset-y-2 left-0 w-[3px] rounded-full ${t.bar}`} />}
//                           <span className="flex min-w-0 items-center gap-3">
//                             {product.logo ? (
//                               <span className={`flex h-9 w-[124px] shrink-0 items-center justify-center rounded-lg border px-2 transition-colors ${isActive ? t.logoBoxActive : t.logoBoxIdle}`}>
//                                 <BrandLogo src={product.logo} alt={product.title} fallbackText={product.title} className="h-7 w-auto max-w-[110px]" />
//                               </span>
//                             ) : product.iconOnly ? (
//                               <>
//                                 <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${isActive ? t.logoBoxActive : t.logoBoxIdle}`}>
//                                   <BrandLogo src={product.iconOnly} alt={`${product.title} icon`} fallbackText={product.title} className="h-7 w-7" />
//                                 </span>
//                                 <span className="truncate font-display text-sm font-bold text-white">{product.displayName || product.title}</span>
//                               </>
//                             ) : (
//                               <>
//                                 <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${isActive ? t.iconBoxActive : `border-white/15 bg-[#1D3459] ${t.iconBoxSub}`}`}>
//                                   <FallbackIcon className="h-4 w-4" />
//                                 </span>
//                                 <span className="truncate font-display text-sm font-bold text-white">{product.displayName || product.title}</span>
//                               </>
//                             )}
//                           </span>
//                           <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${isActive ? `translate-x-0.5 ${t.text}` : "text-slate-400"}`} />
//                         </motion.button>
//                       );
//                     })}
//                   </motion.div>

//                   <div className="col-span-8 pl-2">
//                     <motion.div key={currentProduct.id} variants={listVariants} initial="hidden" animate="show">
//                       <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
//                         <div className="flex items-center gap-3.5">
//                           {currentProductHeaderLogo ? (
//                             <div className={`flex h-12 items-center rounded-xl border px-3.5 ${productTheme.logoBoxActive}`}>
//                               <BrandLogo src={currentProductHeaderLogo} alt={currentProduct.title} fallbackText={currentProduct.title} className="h-9 w-auto max-w-[190px]" />
//                             </div>
//                           ) : currentProduct.iconOnly ? (
//                             <div className={`flex h-12 items-center gap-2.5 rounded-xl border px-3.5 ${productTheme.logoBoxActive}`}>
//                               <BrandLogo src={currentProduct.iconOnly} alt={`${currentProduct.title} icon`} fallbackText={currentProduct.title} className="h-8 w-8" />
//                               <span className="font-display text-base font-bold text-white">{currentProduct.displayName || currentProduct.title}</span>
//                             </div>
//                           ) : (
//                             <h3 className="font-display text-xl font-bold text-white">{currentProduct.displayName || currentProduct.title}</h3>
//                           )}
//                           <div>
//                             <div className="flex items-center gap-2">
//                               <span className={`font-display text-base font-bold ${productTheme.text}`}>{currentProduct.displayName || currentProduct.title}</span>
//                               {currentProduct.badge && <Badge variant="outline" className={`font-mono text-[10px] ${productTheme.badge}`}>{currentProduct.badge}</Badge>}
//                             </div>
//                             <p className="mt-0.5 text-xs text-slate-300">{currentProduct.tagline}</p>
//                           </div>
//                         </div>
//                         <a href={currentProduct.href} onClick={(e) => handleNavAction(e, currentProduct.href)}
//                           className={`inline-flex items-center gap-1 text-xs font-semibold ${productTheme.linkText}`}>
//                           View All {currentProduct.title} <ArrowUpRight className="h-3.5 w-3.5" />
//                         </a>
//                       </motion.div>

//                       <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
//                         {currentProduct.subItems.map((sub) => (
//                           <motion.a key={sub.title} variants={itemVariants} href={sub.href} onClick={(e) => handleNavAction(e, sub.href)}
//                             className={`group flex items-start gap-3 rounded-xl border p-3.5 transition-all hover:-translate-y-0.5 ${productTheme.subCard}`}>
//                             <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#1D3459] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${productTheme.iconBoxSub}`}>
//                               <SubItemVisual item={sub} fallbackColorClass={productTheme.text} imgClass="h-5 w-5" />
//                             </div>
//                             <div>
//                               <div className={`font-display text-sm font-semibold text-white transition-colors ${productTheme.hoverText}`}>{sub.title}</div>
//                               <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{sub.description}</p>
//                             </div>
//                           </motion.a>
//                         ))}
//                       </div>
//                     </motion.div>
//                   </div>
//                 </div>
//               )}

//               {/* SERVICES */}
//               {activeDropdown === "services" && (
//                 <div className="grid grid-cols-12 gap-6">
//                   <motion.div variants={listVariants} initial="hidden" animate="show" className="col-span-4 space-y-1.5 border-r border-white/15 pr-4">
//                     <div className="mb-2 px-2 font-mono text-[11px] uppercase tracking-wider text-slate-300">Engineering &amp; IT Services</div>
//                     {SERVICES_MENU.map((service) => {
//                       const Icon = service.icon;
//                       const isActive = service.id === currentService.id;
//                       const t = THEME_STYLES[service.theme] || THEME_STYLES.cyan;
//                       return (
//                         <motion.button
//                           key={service.id} variants={itemVariants} type="button"
//                           onMouseEnter={() => setActiveServiceTab(service.id)} onClick={() => setActiveServiceTab(service.id)}
//                           className={`group relative flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
//                             isActive ? t.activeTab : "border-transparent text-slate-200 hover:border-white/15 hover:bg-white/[0.07] hover:text-white"
//                           }`}
//                         >
//                           {isActive && <motion.span layoutId="service-active-bar" className={`absolute inset-y-2 left-0 w-[3px] rounded-full ${t.bar}`} />}
//                           <span className="flex min-w-0 items-center gap-3">
//                             {service.logo ? (
//                               <span className={`flex h-9 w-[112px] shrink-0 items-center justify-center rounded-lg border px-2 transition-colors ${isActive ? t.logoBoxActive : t.logoBoxIdle}`}>
//                                 <BrandLogo src={service.logo} alt={service.title} fallbackText={service.title} className="h-7 w-auto max-w-[98px]" />
//                               </span>
//                             ) : (
//                               <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${isActive ? t.iconBoxActive : `border-white/15 bg-[#1D3459] ${t.iconBoxSub}`}`}>
//                                 <Icon className="h-4 w-4" />
//                               </span>
//                             )}
//                             <span className="truncate text-sm font-semibold">{service.title}</span>
//                           </span>
//                           <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${isActive ? `translate-x-0.5 ${t.text}` : "text-slate-400"}`} />
//                         </motion.button>
//                       );
//                     })}
//                   </motion.div>

//                   <div className="col-span-8 pl-2">
//                     <motion.div key={currentService.id} variants={listVariants} initial="hidden" animate="show">
//                       <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
//                         <div className="flex items-center gap-3.5">
//                           {currentService.logo && (
//                             <div className={`flex h-11 items-center rounded-xl border px-3 ${serviceTheme.logoBoxActive}`}>
//                               <BrandLogo src={currentService.logo} alt={currentService.title} fallbackText={currentService.title} className="h-8 w-auto max-w-[150px]" />
//                             </div>
//                           )}
//                           <div>
//                             <div className="flex items-center gap-2">
//                               <h3 className={`font-display text-xl font-bold ${currentService.logo ? serviceTheme.text : "text-white"}`}>{currentService.title}</h3>
//                               {currentService.badge && <Badge variant="outline" className={`font-mono text-[10px] ${serviceTheme.badge}`}>{currentService.badge}</Badge>}
//                             </div>
//                             <p className="mt-0.5 text-xs text-slate-300">{currentService.tagline}</p>
//                           </div>
//                         </div>
//                         <a href={currentService.href} onClick={(e) => handleNavAction(e, currentService.href)}
//                           className={`inline-flex items-center gap-1 text-xs font-semibold ${serviceTheme.linkText}`}>
//                           Explore Service <ArrowUpRight className="h-3.5 w-3.5" />
//                         </a>
//                       </motion.div>

//                       <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
//                         {currentService.subItems.map((sub) => (
//                           <motion.a key={sub.title} variants={itemVariants} href={sub.href} onClick={(e) => handleNavAction(e, sub.href)}
//                             className={`group flex items-start gap-3 rounded-xl border p-3.5 transition-all hover:-translate-y-0.5 ${serviceTheme.subCard}`}>
//                             <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#1D3459] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${serviceTheme.iconBoxSub}`}>
//                               <SubItemVisual item={sub} fallbackColorClass={serviceTheme.text} imgClass="h-5 w-5" />
//                             </div>
//                             <div>
//                               <div className={`font-display text-sm font-semibold text-white transition-colors ${serviceTheme.hoverText}`}>{sub.title}</div>
//                               <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{sub.description}</p>
//                             </div>
//                           </motion.a>
//                         ))}
//                       </div>
//                     </motion.div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
