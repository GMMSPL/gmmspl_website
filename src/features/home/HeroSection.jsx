// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ArrowUpRight,
//   Cpu,
//   Layers,
//   Workflow,
//   ChevronLeft,
//   ChevronRight,
//   CheckCircle2,
//   Sparkles,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { BrandLogo } from "@/components/ui/BrandLogo";

// import ptcLogo from "@/assets/logo/ptc/ptc.png";
// import creoLogo from "@/assets/logo/ptc/creo.png";
// import windchillLogo from "@/assets/logo/ptc/windchill.png";

// import cimatronFullLogo from "@/assets/logo/common/Cimatron_Logo.png";
// import cimatronIcon from "@/assets/logo/common/cimatron icon without name.png";

// const SLIDE_THEMES = {
//   ptc: {
//     glow: "bg-emerald-500/15",
//     eyebrow: "text-emerald-400",
//     badge: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
//     lockupBox:
//       "border-emerald-500/35 bg-[#0C1816]/90 shadow-[0_0_24px_rgba(16,185,129,0.12)]",
//     subLockupBox: "border-emerald-500/20 bg-[#0B1318]/80",
//     check: "text-emerald-400",
//     secondaryBtn:
//       "hover:border-emerald-400/60 hover:bg-emerald-500/10 hover:text-emerald-300",
//     dotGradient: "from-emerald-400 to-teal-300",
//     navBtn:
//       "hover:border-emerald-400/60 hover:bg-emerald-500/10 hover:text-emerald-300",
//     card: "border-emerald-500/40 bg-gradient-to-b from-[#0E1C1A] to-[#091116] hover:border-emerald-400/75",
//     cardGlow: "bg-emerald-500/15 group-hover:bg-emerald-500/25",
//     cardTag: "text-emerald-400",
//     cardIcon: "border-emerald-400/40 bg-emerald-500/15 text-emerald-400",
//     barGradient: "from-emerald-400 via-green-400 to-teal-300",
//     statHover: "group-hover:border-emerald-400/30",
//   },
//   cimatron: {
//     glow: "bg-[#E31E24]/15",
//     eyebrow: "text-[#FF4D52]",
//     badge: "border-[#E31E24]/45 bg-[#E31E24]/15 text-red-300",
//     lockupBox:
//       "border-[#E31E24]/40 bg-[#180A0C]/90 shadow-[0_0_24px_rgba(227,30,36,0.14)]",
//     subLockupBox: "border-[#E31E24]/25 bg-[#140B0D]/80",
//     check: "text-[#FF4D52]",
//     secondaryBtn:
//       "hover:border-[#E31E24]/65 hover:bg-[#E31E24]/10 hover:text-red-300",
//     dotGradient: "from-[#FF4D52] to-[#FF6B00]",
//     navBtn:
//       "hover:border-[#E31E24]/65 hover:bg-[#E31E24]/10 hover:text-red-300",
//     card: "border-[#E31E24]/40 bg-gradient-to-b from-[#1D0D10] to-[#0B0E17] hover:border-[#E31E24]/75",
//     cardGlow: "bg-[#E31E24]/15 group-hover:bg-[#E31E24]/25",
//     cardTag: "text-[#FF4D52]",
//     cardIcon: "border-[#E31E24]/45 bg-[#E31E24]/15 text-[#FF4D52]",
//     barGradient: "from-[#E31E24] via-[#FF4D52] to-[#FF6B00]",
//     statHover: "group-hover:border-[#E31E24]/35",
//   },
//   cyan: {
//     glow: "bg-[#00D2FF]/15",
//     eyebrow: "text-[#00D2FF]",
//     badge: "border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF]",
//     lockupBox:
//       "border-[#00D2FF]/35 bg-[#0B1424]/90 shadow-[0_0_24px_rgba(0,210,255,0.12)]",
//     subLockupBox: "border-white/10 bg-[#0B1318]/80",
//     check: "text-[#00D2FF]",
//     secondaryBtn:
//       "hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]",
//     dotGradient: "from-[#00D2FF] to-[#FF6B00]",
//     navBtn:
//       "hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]",
//     card: "border-[#00D2FF]/35 bg-gradient-to-b from-[#111A2E] to-[#0B101D] hover:border-[#00D2FF]/70",
//     cardGlow: "bg-[#00D2FF]/15 group-hover:bg-[#00D2FF]/25",
//     cardTag: "text-[#00D2FF]",
//     cardIcon: "border-[#00D2FF]/40 bg-[#00D2FF]/15 text-[#00D2FF]",
//     barGradient: "from-[#00D2FF] via-cyan-300 to-[#FF6B00]",
//     statHover: "group-hover:border-[#00D2FF]/25",
//   },
// };

// const HERO_SLIDES = [
//   {
//     id: "cad-plm",
//     theme: "ptc",
//     eyebrow: "// TOP-DOWN DESIGN & DIGITAL THREAD",
//     badge: "PTC Ecosystem",
//     title: "Engineer Complex Products Faster with Precision CAD & PLM",
//     subtitle:
//       "Consultative top-down design, concurrent engineering, and lifecycle governance powered by PTC Creo, Windchill, Mathcad, Arbortext, and Vuforia.",
//     primaryCta: "Book Technical Demo",
//     secondaryCta: "Explore PTC Suite",
//     secondaryHref: "#solutions-bento",
//     icon: Layers,
//     heroLogo: ptcLogo,
//     heroLogoAlt: "PTC Logo",
//     subLogos: [
//       { src: creoLogo, alt: "PTC Creo logo" },
//       { src: windchillLogo, alt: "PTC Windchill logo" },
//     ],
//     metricLabel: "Design Cycle Acceleration",
//     metricValue: "Up to 45%",
//     highlights: [
//       "Top-down assembly & concurrent engineering workflows",
//       "Single-source BOM & revision control across teams",
//       "Technical documentation & AR shop-floor guidance",
//     ],
//     visualTag: "CREO + WINDCHILL // DIGITAL THREAD",
//     visualTitle: "Top-Down Assembly & BOM Sync",
//     visualDesc:
//       "Synchronize master skeleton models, engineering calculations, and controlled revisions without manual file handoffs.",
//     stats: [
//       { label: "Workflow Mode", value: "Top-Down" },
//       { label: "BOM Traceability", value: "End-to-End" },
//       { label: "Deployment", value: "On-Prem / Cloud" },
//     ],
//   },
//   {
//     id: "tooling-cam",
//     theme: "cimatron",
//     eyebrow: "// MOLD, PRESS TOOL & CNC MACHINING",
//     badge: "Cimatron Tooling & CAM",
//     title: "From Part Geometry to Production Tooling Without Bottlenecks",
//     subtitle:
//       "Purpose-built Cimatron workflows for mold design, progressive/transfer press tools, electrodes, and multi-axis CAM machining.",
//     primaryCta: "Request Tooling Audit",
//     secondaryCta: "View Cimatron CAM & Mold",
//     secondaryHref: "#solutions-bento",
//     icon: Cpu,
//     heroLogo: cimatronFullLogo,
//     heroLogoAlt: "Cimatron Logo",
//     iconSymbol: {
//       src: cimatronIcon,
//       alt: "Cimatron icon",
//       label: "Mold · Press Tool · CAM",
//     },
//     metricLabel: "Tooling Readiness",
//     metricValue: "2.5x–5-Axis",
//     highlights: [
//       "Automated parting lines, cooling layouts & mold bases",
//       "Strip layout, die design & EDM electrode automation",
//       "Collision-checked toolpaths for high-speed machining",
//     ],
//     visualTag: "CIMATRON // MOLD, DIE & CAM",
//     visualTitle: "Tooling & Machining Pipeline",
//     visualDesc:
//       "Bridge design-to-manufacturing gaps with dedicated mold, press tool, electrode, and high-speed NC programming.",
//     stats: [
//       { label: "Tooling Scope", value: "Mold & Die" },
//       { label: "Electrode Flow", value: "Automated" },
//       { label: "Machining", value: "2.5x to 5x" },
//     ],
//   },
//   {
//     id: "cad-automation",
//     theme: "cyan",
//     eyebrow: "// CUSTOM API PLUGINS & ENGINEERING AUTOMATION",
//     badge: "CAD Customization",
//     title: "Automate Repetitive CAD Tasks & Drive Assemblies by Rules",
//     subtitle:
//       "Turn hours of manual parameter entry, model regeneration, and BOM extraction into single-click engineering automation across PTC Creo and Cimatron.",
//     primaryCta: "Discuss Automation",
//     secondaryCta: "See How We Deliver",
//     secondaryHref: "#how-we-work",
//     icon: Workflow,
//     heroLogo: ptcLogo,
//     heroLogoAlt: "PTC Logo",
//     subLogos: [
//     //   { src: creoLogo, alt: "PTC Creo logo" },
//       { src: cimatronFullLogo, alt: "Cimatron Logo" },
//     ],
//     // iconSymbol: {
//     //   src: cimatronIcon,
//     //   alt: "Cimatron icon",
//     //   label: "PTC & Cimatron APIs",
//     // },
//     metricLabel: "Repetitive Manual Effort",
//     metricValue: "-70% Time",
//     highlights: [
//       "Rule-driven parameter updates & instant model regeneration",
//       "Automated BOM, mass & dimension extraction tools",
//       "Custom desktop & enterprise engineering integrations",
//     ],
//     visualTag: "PTC + CIMATRON // API AUTOMATION",
//     visualTitle: "Parametric Driver & Batch Engine",
//     visualDesc:
//       "Standardize engineering rules across custom configurations while eliminating human transcription and regeneration errors.",
//     stats: [
//       { label: "Platforms", value: "PTC & Cimatron" },
//       { label: "Parameter Sync", value: "Automated" },
//       { label: "Integration", value: "Custom APIs" },
//     ],
//   },
// ];

// export default function HeroSection() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [paused, setPaused] = useState(false);

//   useEffect(() => {
//     if (paused) return;
//     const timer = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
//     }, 6500);
//     return () => clearInterval(timer);
//   }, [paused]);

//   const slide = HERO_SLIDES[activeIndex];
//   const SlideIcon = slide.icon;
//   const t = SLIDE_THEMES[slide.theme] || SLIDE_THEMES.cyan;

//   const handlePrev = () => {
//     setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
//   };

//   const handleNext = () => {
//     setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
//   };

//   return (
//     <section
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}
//       className="relative overflow-hidden border-b border-white/10 bg-[#090D16] pt-10 pb-16 text-slate-100 md:pt-14 md:pb-24"
//     >
//       {/* Animated Swiss Engineering Grid + Moving Ambient Glows */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <motion.div
//           animate={{ backgroundPosition: ["0px 0px", "64px 64px"] }}
//           transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
//           className="h-full w-full opacity-[0.14]"
//           style={{
//             backgroundImage:
//               "linear-gradient(to right, rgba(0, 210, 255, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 255, 0.22) 1px, transparent 1px)",
//             backgroundSize: "64px 64px",
//           }}
//         />
//         <motion.div
//           animate={{ x: [0, 36, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }}
//           transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
//           className={`absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl transition-colors duration-500 ${t.glow}`}
//         />
//         <motion.div
//           animate={{ x: [0, -32, 0], y: [0, 28, 0], scale: [1, 1.1, 1] }}
//           transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#FF6B00]/12 blur-3xl"
//         />
//       </div>

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
//           {/* Left Column: Copy & CTAs */}
//           <div className="lg:col-span-7">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={slide.id}
//                 initial={{ opacity: 0, y: 14 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -14 }}
//                 transition={{ duration: 0.3, ease: "easeOut" }}
//               >
//                 <div className="flex flex-wrap items-center gap-3">
//                   <span
//                     className={`font-mono text-xs uppercase tracking-[0.18em] ${t.eyebrow}`}
//                   >
//                     {slide.eyebrow}
//                   </span>
//                   <Badge variant="outline" className={`font-mono text-[11px] ${t.badge}`}>
//                     {slide.badge}
//                   </Badge>
//                 </div>

//                 {/* Brand Logo & Icon Lockup */}
//                 {(slide.heroLogo || slide.iconSymbol || slide.subLogos) && (
//                   <div className="mt-4 flex flex-wrap items-center gap-3">
//                     {slide.heroLogo && (
//                       <div
//                         className={`inline-flex h-12 items-center rounded-xl border px-4 ${t.lockupBox}`}
//                       >
//                         <BrandLogo
//                           src={slide.heroLogo}
//                           alt={slide.heroLogoAlt || slide.badge}
//                           fallbackText={slide.badge}
//                           className="h-9 w-auto max-w-[165px]"
//                         />
//                       </div>
//                     )}

//                     {slide.subLogos &&
//                       slide.subLogos.map((sub) => (
//                         <div
//                           key={sub.alt}
//                           className={`inline-flex h-11 items-center rounded-xl border px-3.5 ${t.subLockupBox}`}
//                         >
//                           <BrandLogo
//                             src={sub.src}
//                             alt={sub.alt}
//                             className="h-8 w-auto max-w-[150px]"
//                           />
//                         </div>
//                       ))}

//                     {slide.iconSymbol && (
//                       <div
//                         className={`inline-flex h-11 items-center gap-2.5 rounded-xl border px-3.5 ${t.subLockupBox}`}
//                       >
//                         <BrandLogo
//                           src={slide.iconSymbol.src}
//                           alt={slide.iconSymbol.alt}
//                           className="h-7 w-7 shrink-0"
//                         />
//                         <span className="font-mono text-[11px] uppercase tracking-wider text-slate-200">
//                           {slide.iconSymbol.label}
//                         </span>
//                       </div>
//                     )}
//                   </div>
//                 )}

//                 <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-[56px]">
//                   {slide.title}
//                 </h1>

//                 <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
//                   {slide.subtitle}
//                 </p>

//                 <ul className="mt-6 space-y-2.5">
//                   {slide.highlights.map((point) => (
//                     <li
//                       key={point}
//                       className="flex items-center gap-2.5 text-sm text-slate-300"
//                     >
//                       <CheckCircle2 className={`h-4 w-4 shrink-0 ${t.check}`} />
//                       <span>{point}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 <div className="mt-8 flex flex-wrap items-center gap-3.5">
//                   <Button
//                     asChild
//                     size="lg"
//                     className="group rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00] px-6 font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all duration-300 hover:border-orange-300 hover:bg-[#E05E00] hover:shadow-[0_0_32px_rgba(255,107,0,0.55)]"
//                   >
//                     <a href="#contact" className="flex items-center gap-2">
//                       <span>{slide.primaryCta}</span>
//                       <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                     </a>
//                   </Button>

//                   <Button
//                     asChild
//                     size="lg"
//                     variant="outline"
//                     className={`rounded-xl border-white/15 bg-white/[0.04] px-6 font-semibold text-white backdrop-blur-sm transition-all ${t.secondaryBtn}`}
//                   >
//                     <a href={slide.secondaryHref}>{slide.secondaryCta}</a>
//                   </Button>
//                 </div>
//               </motion.div>
//             </AnimatePresence>

//             {/* Carousel Controls & Slide Selector */}
//             <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
//               <div className="flex items-center gap-2">
//                 {HERO_SLIDES.map((item, idx) => {
//                   const isCurrent = idx === activeIndex;
//                   const itemTheme = SLIDE_THEMES[item.theme] || SLIDE_THEMES.cyan;
//                   return (
//                     <button
//                       key={item.id}
//                       type="button"
//                       onClick={() => setActiveIndex(idx)}
//                       aria-label={`Show slide ${idx + 1}: ${item.badge}`}
//                       className={`h-2.5 rounded-full transition-all duration-300 ${
//                         isCurrent
//                           ? `w-9 bg-gradient-to-r ${itemTheme.dotGradient}`
//                           : "w-2.5 bg-white/20 hover:bg-white/40"
//                       }`}
//                     />
//                   );
//                 })}
//               </div>

//               <div className="flex items-center gap-2">
//                 <span className="mr-2 font-mono text-xs text-slate-400">
//                   0{activeIndex + 1} / 0{HERO_SLIDES.length}
//                 </span>
//                 <Button
//                   type="button"
//                   size="icon"
//                   variant="outline"
//                   onClick={handlePrev}
//                   aria-label="Previous Slide"
//                   className={`h-9 w-9 rounded-lg border-white/15 bg-white/[0.03] text-slate-200 ${t.navBtn}`}
//                 >
//                   <ChevronLeft className="h-4 w-4" />
//                 </Button>
//                 <Button
//                   type="button"
//                   size="icon"
//                   variant="outline"
//                   onClick={handleNext}
//                   aria-label="Next Slide"
//                   className={`h-9 w-9 rounded-lg border-white/15 bg-white/[0.03] text-slate-200 ${t.navBtn}`}
//                 >
//                   <ChevronRight className="h-4 w-4" />
//                 </Button>
//               </div>
//             </div>
//           </div>

//           {/* Right Column: Interactive Engineering Blueprint Card */}
//           <div className="lg:col-span-5">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={slide.id}
//                 initial={{ opacity: 0, scale: 0.97, y: 12 }}
//                 animate={{ opacity: 1, scale: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.97, y: -12 }}
//                 transition={{ duration: 0.32, ease: "easeOut" }}
//                 className={`group relative overflow-hidden rounded-2xl border p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-all duration-300 sm:p-8 ${t.card}`}
//               >
//                 {/* Top Corner Accent Glow */}
//                 <div
//                   className={`pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full blur-2xl transition-all duration-500 ${t.cardGlow}`}
//                 />

//                 <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
//                   <span
//                     className={`font-mono text-[11px] uppercase tracking-wider ${t.cardTag}`}
//                   >
//                     {slide.visualTag}
//                   </span>
//                   <div
//                     className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${t.cardIcon}`}
//                   >
//                     <SlideIcon className="h-5 w-5" />
//                   </div>
//                 </div>

//                 {/* Animated CAD / Telemetry Schematic Stage */}
//                 <div className="relative mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#070B14] p-5">
//                   <div className="flex items-center justify-between">
//                     <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
//                       {slide.metricLabel}
//                     </span>
//                     <Sparkles className="h-4 w-4 text-[#FF6B00]" />
//                   </div>
//                   <div className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
//                     {slide.metricValue}
//                   </div>

//                   {/* Animated Precision Scan Bar */}
//                   <div className="relative mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
//                     <motion.div
//                       key={slide.id + "-bar"}
//                       initial={{ width: "20%" }}
//                       animate={{ width: "88%" }}
//                       transition={{ duration: 0.9, ease: "easeOut" }}
//                       className={`h-full rounded-full bg-gradient-to-r ${t.barGradient}`}
//                     />
//                   </div>

//                   <h2 className="mt-5 font-display text-lg font-bold text-white">
//                     {slide.visualTitle}
//                   </h2>
//                   <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
//                     {slide.visualDesc}
//                   </p>
//                 </div>

//                 {/* Swiss Grid Spec Readouts */}
//                 <div className="mt-5 grid grid-cols-3 gap-2.5">
//                   {slide.stats.map((st) => (
//                     <div
//                       key={st.label}
//                       className={`rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors ${t.statHover}`}
//                     >
//                       <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
//                         {st.label}
//                       </div>
//                       <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">
//                         {st.value}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </motion.div>
//             </AnimatePresence>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Layers,
  Cpu,
  Workflow,
  CheckCircle2,
  ArrowUpRight,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/BrandLogo";

import ptcLogo from "@/assets/logo/ptc/ptc.png";
import creoLogo from "@/assets/logo/ptc/creo.png";
import windchillLogo from "@/assets/logo/ptc/windchill.png";
import cimatronIcon from "@/assets/logo/common/cimatron icon without name.png";
import cimatronFullLogo from "@/assets/logo/common/Cimatron_Logo.png";

/* -------------------------------------------------------------------------- */
/*  SETTINGS                                                                  */
/* -------------------------------------------------------------------------- */
const SLIDE_MS = 6500; // time each slide stays on screen

/** real pages (client-side navigation) vs. in-page / home anchors */
const isRoute = (href = "") => href.startsWith("/") && !href.startsWith("/#");

/** smooth-scroll to an in-page section; the target uses scroll-mt-* to clear the sticky navbar */
const scrollToAnchor = (e, href, reduce) => {
  if (!href.startsWith("#")) return;
  const el = document.getElementById(href.slice(1));
  if (!el) return; // let the browser handle it if the section is not on this page
  e.preventDefault();
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
};

/* -------------------------------------------------------------------------- */
/*  THEMES                                                                    */
/* -------------------------------------------------------------------------- */
const SLIDE_THEMES = {
  ptc: {
    glow: "bg-emerald-500/15",
    eyebrow: "text-emerald-400",
    badge: "border-emerald-400/45 bg-emerald-500/15 text-emerald-300",
    lockupBox:
      "border-emerald-500/40 bg-[#0C1816]/90 shadow-[0_0_24px_rgba(16,185,129,0.14)] hover:shadow-[0_0_34px_rgba(16,185,129,0.32)]",
    subLockupBox: "border-emerald-500/25 bg-[#0A1412]/80 hover:border-emerald-400/55",
    check: "text-emerald-400",
    secondaryBtn:
      "hover:border-emerald-400/65 hover:bg-emerald-500/10 hover:text-emerald-300",
    dotGradient: "from-emerald-400 to-teal-300",
    navBtn:
      "hover:border-emerald-400/65 hover:bg-emerald-500/10 hover:text-emerald-300",
    card: "border-emerald-500/40 bg-gradient-to-b from-[#0F1F1C] to-[#0B0E17] hover:border-emerald-400/75",
    cardGlow: "bg-emerald-500/15 group-hover:bg-emerald-500/25",
    cardTag: "text-emerald-400",
    cardIcon: "border-emerald-500/45 bg-emerald-500/15 text-emerald-400",
    barGradient: "from-emerald-400 via-green-400 to-teal-300",
    statHover: "group-hover:border-emerald-400/35 hover:bg-emerald-500/10",
    titleGrad: "from-emerald-300 via-green-300 to-teal-200",
    stroke: "#10B981",
    spot: "rgba(16,185,129,0.16)",
    conic:
      "conic-gradient(from 0deg, transparent 0deg, #10B981 70deg, transparent 140deg, #2DD4BF 230deg, transparent 300deg)",
    progress: "bg-gradient-to-r from-emerald-400 to-teal-300",
  },
  cimatron: {
    glow: "bg-[#ED8B00]/15",
    eyebrow: "text-[#ED8B00]",
    badge: "border-[#ED8B00]/45 bg-[#ED8B00]/15 text-amber-300",
    lockupBox:
      "border-[#ED8B00]/40 bg-[#1A1105]/90 shadow-[0_0_24px_rgba(237,139,0,0.14)] hover:shadow-[0_0_34px_rgba(237,139,0,0.32)]",
    subLockupBox: "border-[#ED8B00]/25 bg-[#150E06]/80 hover:border-[#ED8B00]/55",
    check: "text-[#ED8B00]",
    secondaryBtn:
      "hover:border-[#ED8B00]/65 hover:bg-[#ED8B00]/10 hover:text-amber-300",
    dotGradient: "from-[#ED8B00] to-[#FF9A2E]",
    navBtn:
      "hover:border-[#ED8B00]/65 hover:bg-[#ED8B00]/10 hover:text-amber-300",
    card: "border-[#ED8B00]/40 bg-gradient-to-b from-[#1E1306] to-[#0B0E17] hover:border-[#ED8B00]/75",
    cardGlow: "bg-[#ED8B00]/15 group-hover:bg-[#ED8B00]/25",
    cardTag: "text-[#ED8B00]",
    cardIcon: "border-[#ED8B00]/45 bg-[#ED8B00]/15 text-[#ED8B00]",
    barGradient: "from-[#ED8B00] via-[#F59E0B] to-[#FFAD42]",
    statHover: "group-hover:border-[#ED8B00]/35 hover:bg-[#ED8B00]/10",
    titleGrad: "from-[#FBBF24] via-[#ED8B00] to-[#FF9A2E]",
    stroke: "#ED8B00",
    spot: "rgba(237,139,0,0.16)",
    conic:
      "conic-gradient(from 0deg, transparent 0deg, #ED8B00 70deg, transparent 140deg, #FF9A2E 230deg, transparent 300deg)",
    progress: "bg-gradient-to-r from-[#ED8B00] to-[#FF9A2E]",
  },
  cyan: {
    glow: "bg-[#00D2FF]/15",
    eyebrow: "text-[#00D2FF]",
    badge: "border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF]",
    lockupBox:
      "border-[#00D2FF]/35 bg-[#0B1424]/90 shadow-[0_0_24px_rgba(0,210,255,0.12)] hover:shadow-[0_0_34px_rgba(0,210,255,0.3)]",
    subLockupBox: "border-white/10 bg-[#0B1318]/80 hover:border-[#00D2FF]/45",
    check: "text-[#00D2FF]",
    secondaryBtn:
      "hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]",
    dotGradient: "from-[#00D2FF] to-[#FF6B00]",
    navBtn:
      "hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]",
    card: "border-[#00D2FF]/35 bg-gradient-to-b from-[#111A2E] to-[#0B101D] hover:border-[#00D2FF]/70",
    cardGlow: "bg-[#00D2FF]/15 group-hover:bg-[#00D2FF]/25",
    cardTag: "text-[#00D2FF]",
    cardIcon: "border-[#00D2FF]/40 bg-[#00D2FF]/15 text-[#00D2FF]",
    barGradient: "from-[#00D2FF] via-cyan-300 to-[#FF6B00]",
    statHover: "group-hover:border-[#00D2FF]/25 hover:bg-[#00D2FF]/10",
    titleGrad: "from-[#00D2FF] via-cyan-300 to-[#FF9A4D]",
    stroke: "#00D2FF",
    spot: "rgba(0,210,255,0.16)",
    conic:
      "conic-gradient(from 0deg, transparent 0deg, #00D2FF 70deg, transparent 140deg, #FF6B00 230deg, transparent 300deg)",
    progress: "bg-gradient-to-r from-[#00D2FF] to-[#FF6B00]",
  },
};

/* -------------------------------------------------------------------------- */
/*  SLIDES                                                                    */
/* -------------------------------------------------------------------------- */
const HERO_SLIDES = [
  {
    id: "cad-plm",
    theme: "ptc",
    eyebrow: "// TOP-DOWN DESIGN & DIGITAL THREAD",
    badge: "PTC Ecosystem",
    title: "Engineer Complex Products Faster with Precision CAD & PLM",
    subtitle:
      "Consultative top-down design, concurrent engineering, and lifecycle governance powered by PTC Creo, Windchill, Mathcad, Arbortext, and Vuforia.",
    primaryCta: "Book Technical Demo",
    secondaryCta: "Explore PTC Suite",
    secondaryHref: "#ptc-portfolio",
    icon: Layers,
    heroLogo: ptcLogo,
    heroLogoAlt: "PTC Logo",
    subLogos: [
      { src: creoLogo, alt: "PTC Creo logo" },
      { src: windchillLogo, alt: "PTC Windchill logo" },
    ],
    metricLabel: "Design Cycle Acceleration",
    metricValue: "Up to 45%",
    metricFill: 88,
    highlights: [
      "Top-down assembly & concurrent engineering workflows",
      "Single-source BOM & revision control across teams",
      "Technical documentation & AR shop-floor guidance",
    ],
    visualTag: "CREO + WINDCHILL // DIGITAL THREAD",
    visualTitle: "Top-Down Assembly & BOM Sync",
    visualDesc:
      "Synchronize master skeleton models, engineering calculations, and controlled revisions without manual file handoffs.",
    stats: [
      { label: "Workflow Mode", value: "Top-Down" },
      { label: "BOM Traceability", value: "End-to-End" },
      { label: "Deployment", value: "On-Prem / Cloud" },
    ],
  },
  {
    id: "tooling-cam",
    theme: "cimatron",
    eyebrow: "// MOLD, PRESS TOOL & CNC MACHINING",
    badge: "Cimatron Tooling & CAM",
    title: "From Part Geometry to Production Tooling Without Bottlenecks",
    subtitle:
      "Purpose-built Cimatron workflows for mold design, progressive/transfer press tools, electrodes, and multi-axis CAM machining.",
    primaryCta: "Request Tooling Audit",
    secondaryCta: "View Cimatron CAM & Mold",
    secondaryHref: "#cimatron-portfolio",
    icon: Cpu,
    heroLogo: cimatronFullLogo,
    heroLogoAlt: "Cimatron Logo",
    iconSymbol: {
      src: cimatronIcon,
      alt: "Cimatron icon",
      label: "Mold · Press Tool · CAM",
    },
    metricLabel: "Tooling Readiness",
    metricValue: "2.5x–5-Axis",
    metricFill: 92,
    highlights: [
      "Automated parting lines, cooling layouts & mold bases",
      "Strip layout, die design & EDM electrode automation",
      "Collision-checked toolpaths for high-speed machining",
    ],
    visualTag: "CIMATRON // MOLD, DIE & CAM",
    visualTitle: "Tooling & Machining Pipeline",
    visualDesc:
      "Bridge design-to-manufacturing gaps with dedicated mold, press tool, electrode, and high-speed NC programming.",
    stats: [
      { label: "Tooling Scope", value: "Mold & Die" },
      { label: "Electrode Flow", value: "Automated" },
      { label: "Machining", value: "2.5x to 5x" },
    ],
  },
  {
    id: "cad-automation",
    theme: "cyan",
    eyebrow: "// CAD AUTOMATION & COMMAND CUSTOMIZATION",
    badge: "CAD Automation",
    title: "Eliminate Repetition. Automate CAD Models & Drawings",
    subtitle:
      "Rule-driven models, drawings and one-click custom commands across all the CAD software we offer, with our deepest expertise in PTC Creo and Cimatron.",
    primaryCta: "Request a Free Demo",
    secondaryCta: "Explore Automation",
    secondaryHref: "/service/EngineeringAutomationPage",
    icon: Workflow,
    heroLogo: ptcLogo,
    heroLogoAlt: "PTC Logo",
    subLogos: [{ src: cimatronFullLogo, alt: "Cimatron Logo" }],
    metricLabel: "Time Saved in 3D Model Generation",
    metricValue: "Up to 90%",
    metricFill: 90,
    highlights: [
      "Auto-generate 3D models, assemblies & drawings per customer order",
      "Custom commands such as drawing setup, tubing, point extraction and bus bar",
      "Automation for every CAD platform we offer, mainly PTC Creo & Cimatron",
    ],
    visualTag: "CREO + CIMATRON // CAD AUTOMATION",
    visualTitle: "Rule-Driven Models & One-Click Commands",
    visualDesc:
      "Capture engineering know-how as reusable logic so every variant is generated, not re-designed.",
    stats: [
      { label: "Main Platforms", value: "Creo · Cimatron" },
      { label: "Drawings", value: "Up to 70% faster" },
      { label: "Productivity", value: "2x – 5x" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  SLIDE TRANSITION VARIANTS (direction aware)                               */
/* -------------------------------------------------------------------------- */
const textVariants = {
  enter: (d) => ({ opacity: 0, x: d * 40 }),
  center: { opacity: 1, x: 0 },
  exit: (d) => ({ opacity: 0, x: d * -40 }),
};
const cardVariants = {
  enter: (d) => ({ opacity: 0, x: d * 60, scale: 0.96, rotateY: d * 8 }),
  center: { opacity: 1, x: 0, scale: 1, rotateY: 0 },
  exit: (d) => ({ opacity: 0, x: d * -60, scale: 0.96, rotateY: d * -8 }),
};

/* -------------------------------------------------------------------------- */
/*  BLUEPRINT SCHEMATIC (animated line drawing, per slide)                    */
/* -------------------------------------------------------------------------- */
function Blueprint({ slideId, color, reduce }) {
  const draw = (delay = 0) => ({
    initial: { pathLength: reduce ? 1 : 0, opacity: 0.2 },
    animate: { pathLength: 1, opacity: 0.85 },
    transition: { duration: 1.3, delay, ease: "easeInOut" },
  });

  return (
    <svg viewBox="0 0 320 110" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {/* faint dimension grid */}
      {[20, 55, 90].map((y) => (
        <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      ))}

      {slideId === "cad-plm" && (
        <g fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <motion.rect x="30" y="28" width="70" height="54" rx="4" {...draw(0)} />
          <motion.rect x="125" y="18" width="70" height="74" rx="4" {...draw(0.2)} />
          <motion.rect x="220" y="34" width="70" height="42" rx="4" {...draw(0.4)} />
          <motion.path d="M100 55 H125 M195 55 H220" strokeDasharray="3 4" {...draw(0.7)} />
          <motion.path d="M60 28 V12 H160 V18" {...draw(0.9)} />
        </g>
      )}
      {slideId === "tooling-cam" && (
        <g fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <motion.path d="M20 82 H300" {...draw(0)} />
          <motion.path d="M40 82 V50 H120 V82" {...draw(0.2)} />
          <motion.path d="M60 50 V34 H100 V50" {...draw(0.4)} />
          <motion.circle cx="210" cy="52" r="26" {...draw(0.3)} />
          <motion.circle cx="210" cy="52" r="10" {...draw(0.6)} />
          <motion.path d="M150 30 C 175 10, 245 10, 270 30" strokeDasharray="3 4" {...draw(0.9)} />
        </g>
      )}
      {slideId === "cad-automation" && (
        <g fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <motion.path d="M24 30 L44 42 L24 54" {...draw(0)} />
          <motion.path d="M54 56 H90" {...draw(0.2)} />
          <motion.path d="M24 78 H150" strokeDasharray="3 4" {...draw(0.3)} />
          <motion.circle cx="215" cy="55" r="22" {...draw(0.4)} />
          <motion.path d="M215 27 V19 M215 91 V83 M187 55 H179 M251 55 H243" {...draw(0.7)} />
          <motion.path d="M240 30 L296 30 M240 80 L296 80" strokeDasharray="3 4" {...draw(0.9)} />
        </g>
      )}

      {/* moving scan line */}
      {!reduce && (
        <motion.line
          y1="0"
          y2="110"
          stroke={color}
          strokeWidth="1"
          opacity="0.6"
          initial={{ x1: 0, x2: 0 }}
          animate={{ x1: [0, 320], x2: [0, 320] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
        />
      )}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  HERO                                                                      */
/* -------------------------------------------------------------------------- */
export default function HeroSection() {
  const reduce = useReducedMotion();
  const [[activeIndex, direction], setSlide] = useState([0, 1]);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [progress, setProgress] = useState(0); // 0 → 100

  const paused = hovered || userPaused || reduce;

  const go = useCallback((next, dir) => {
    setSlide(([cur]) => {
      const n = typeof next === "function" ? next(cur) : next;
      return [(n + HERO_SLIDES.length) % HERO_SLIDES.length, dir];
    });
    setProgress(0);
  }, []);

  const handleNext = useCallback(() => go((c) => c + 1, 1), [go]);
  const handlePrev = useCallback(() => go((c) => c - 1, -1), [go]);

  // autoplay with live progress
  useEffect(() => {
    if (paused) return;
    const step = 50;
    const timer = setInterval(() => {
      setProgress((p) => {
        const next = p + (step / SLIDE_MS) * 100;
        return next >= 100 ? 100 : next;
      });
    }, step);
    return () => clearInterval(timer);
  }, [paused, activeIndex]);

  useEffect(() => {
    if (progress >= 100) handleNext();
  }, [progress, handleNext]);

  const slide = HERO_SLIDES[activeIndex];
  const SlideIcon = slide.icon;
  const t = SLIDE_THEMES[slide.theme] || SLIDE_THEMES.cyan;

  /* mouse parallax for background glows */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 40, damping: 18 });
  const smy = useSpring(my, { stiffness: 40, damping: 18 });
  const glowX = useTransform(smx, [-1, 1], [-40, 40]);
  const glowY = useTransform(smy, [-1, 1], [-30, 30]);
  const glowX2 = useTransform(smx, [-1, 1], [30, -30]);
  const glowY2 = useTransform(smy, [-1, 1], [24, -24]);

  const onSectionMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  /* card tilt + spotlight */
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  const cx = useMotionValue(-300);
  const cy = useMotionValue(-300);
  const spotBg = useMotionTemplate`radial-gradient(320px circle at ${cx}px ${cy}px, ${t.spot}, transparent 70%)`;

  const onCardMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    cx.set(e.clientX - r.left);
    cy.set(e.clientY - r.top);
    if (!reduce) {
      sry.set(px * 12);
      srx.set(-py * 12);
    }
  };
  const onCardLeave = () => {
    srx.set(0);
    sry.set(0);
  };

  const titleWords = slide.title.split(" ");

  return (
    <section
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="GMMSPL solutions"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={onSectionMove}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") handleNext();
        if (e.key === "ArrowLeft") handlePrev();
      }}
      className="relative overflow-hidden border-b border-white/10 bg-[#090D16] pb-16 pt-10 text-slate-100 outline-none md:pb-24 md:pt-14"
    >
      {/* Animated grid + parallax glows + floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={reduce ? undefined : { backgroundPosition: ["0px 0px", "64px 64px"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="h-full w-full opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0, 210, 255, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 255, 0.22) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
            WebkitMaskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
          }}
        />
        <motion.div style={{ x: glowX, y: glowY }} className="absolute -left-24 -top-24">
          <motion.div
            animate={reduce ? undefined : { x: [0, 36, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className={`h-96 w-96 rounded-full blur-3xl transition-colors duration-700 ${t.glow}`}
          />
        </motion.div>
        <motion.div style={{ x: glowX2, y: glowY2 }} className="absolute bottom-0 right-0">
          <motion.div
            animate={reduce ? undefined : { x: [0, -32, 0], y: [0, 28, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
            className="h-96 w-96 rounded-full bg-[#FF6B00]/12 blur-3xl"
          />
        </motion.div>

        {!reduce &&
          [12, 28, 46, 63, 78, 91].map((left, i) => (
            <motion.span
              key={left}
              className="absolute h-1 w-1 rounded-full bg-[#00D2FF]/60"
              style={{ left: `${left}%`, bottom: "-4%" }}
              animate={{ y: [0, -620], opacity: [0, 0.8, 0] }}
              transition={{ duration: 9 + (i % 3) * 3, repeat: Infinity, delay: i * 1.3, ease: "easeOut" }}
            />
          ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ---------------- LEFT: copy & CTAs ---------------- */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={slide.id}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeOut" }}
                onPanEnd={(_, info) => {
                  if (info.offset.x < -60) handleNext();
                  else if (info.offset.x > 60) handlePrev();
                }}
                style={{ touchAction: "pan-y" }}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`font-mono text-xs uppercase tracking-[0.18em] ${t.eyebrow}`}>
                    {slide.eyebrow}
                  </span>
                  <Badge variant="outline" className={`font-mono text-[11px] ${t.badge}`}>
                    {slide.badge}
                  </Badge>
                </div>

                {/* Brand lockups – float in one after another */}
                {(slide.heroLogo || slide.iconSymbol || slide.subLogos) && (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {slide.heroLogo && (
                      <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.4 }}
                        whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
                        className={`inline-flex h-12 items-center rounded-xl border px-4 transition-shadow duration-300 ${t.lockupBox}`}
                      >
                        <BrandLogo
                          src={slide.heroLogo}
                          alt={slide.heroLogoAlt || slide.badge}
                          fallbackText={slide.badge}
                          className="h-9 w-auto max-w-[165px]"
                        />
                      </motion.div>
                    )}

                    {slide.subLogos &&
                      slide.subLogos.map((sub, i) => (
                        <motion.div
                          key={sub.alt}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
                          whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
                          className={`inline-flex h-11 items-center rounded-xl border px-3.5 transition-colors duration-300 ${t.subLockupBox}`}
                        >
                          <BrandLogo src={sub.src} alt={sub.alt} className="h-8 w-auto max-w-[150px]" />
                        </motion.div>
                      ))}

                    {slide.iconSymbol && (
                      <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
                        className={`inline-flex h-11 items-center gap-2.5 rounded-xl border px-3.5 transition-colors duration-300 ${t.subLockupBox}`}
                      >
                        <BrandLogo src={slide.iconSymbol.src} alt={slide.iconSymbol.alt} className="h-7 w-7 shrink-0" />
                        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-200">
                          {slide.iconSymbol.label}
                        </span>
                      </motion.div>
                    )}
                  </div>
                )}

                {/* Word-by-word title reveal */}
                <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-[56px]">
                  {titleWords.map((w, i) => {
                    const accent = i >= titleWords.length - 3; // last 3 words get the theme gradient
                    return (
                      <span key={`${slide.id}-${i}`} className="inline-block overflow-hidden pb-1">
                        <motion.span
                          initial={{ y: reduce ? 0 : "110%" }}
                          animate={{ y: 0 }}
                          transition={{ duration: 0.55, delay: 0.1 + i * 0.045, ease: [0.22, 1, 0.36, 1] }}
                          className={`inline-block ${
                            accent ? `bg-gradient-to-r bg-clip-text text-transparent ${t.titleGrad}` : ""
                          }`}
                        >
                          {w}
                        </motion.span>
                      </span>
                    );
                  })}
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.45 }}
                  className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
                >
                  {slide.subtitle}
                </motion.p>

                <ul className="mt-6 space-y-2.5">
                  {slide.highlights.map((point, i) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.45 + i * 0.1, duration: 0.4 }}
                      className="group/li flex items-center gap-2.5 text-sm text-slate-300 transition-colors hover:text-white"
                    >
                      <CheckCircle2 className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover/li:scale-125 ${t.check}`} />
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75, duration: 0.45 }}
                  className="mt-8 flex flex-wrap items-center gap-3.5"
                >
                  <Button
                    asChild
                    size="lg"
                    className="group relative overflow-hidden rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00] px-6 font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all duration-300 hover:border-orange-300 hover:bg-[#E05E00] hover:shadow-[0_0_36px_rgba(255,107,0,0.6)]"
                  >
                    <a
                      href="#contact"
                      onClick={(e) => scrollToAnchor(e, "#contact", reduce)}
                      className="flex items-center gap-2"
                    >
                      {/* shine sweep */}
                      <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
                      <span className="relative">{slide.primaryCta}</span>
                      <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </Button>

                  {/* secondary: real page → router Link (no reload), anchor → normal <a> */}
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className={`rounded-xl border-white/15 bg-white/[0.04] px-6 font-semibold text-white backdrop-blur-sm transition-all ${t.secondaryBtn}`}
                  >
                    {isRoute(slide.secondaryHref) ? (
                      <Link to={slide.secondaryHref}>{slide.secondaryCta}</Link>
                    ) : (
                      <a href={slide.secondaryHref} onClick={(e) => scrollToAnchor(e, slide.secondaryHref, reduce)}>
                        {slide.secondaryCta}
                      </a>
                    )}
                  </Button>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel controls with live autoplay progress */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((item, idx) => {
                  const isCurrent = idx === activeIndex;
                  const itemTheme = SLIDE_THEMES[item.theme] || SLIDE_THEMES.cyan;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go(idx, idx > activeIndex ? 1 : -1)}
                      aria-label={`Show slide ${idx + 1}: ${item.badge}`}
                      aria-current={isCurrent}
                      className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-300 ${
                        isCurrent ? "w-14 bg-white/15" : "w-2.5 bg-white/20 hover:bg-white/40"
                      }`}
                    >
                      {isCurrent && (
                        <span
                          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${itemTheme.dotGradient}`}
                          style={{ width: `${reduce ? 100 : progress}%` }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <span className="mr-2 font-mono text-xs text-slate-400">
                  0{activeIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={userPaused ? "Resume autoplay" : "Pause autoplay"}
                  className={`h-9 w-9 rounded-lg border-white/15 bg-white/[0.03] text-slate-200 ${t.navBtn}`}
                >
                  {userPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  onClick={handlePrev}
                  aria-label="Previous Slide"
                  className={`h-9 w-9 rounded-lg border-white/15 bg-white/[0.03] text-slate-200 transition-transform active:scale-90 ${t.navBtn}`}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  onClick={handleNext}
                  aria-label="Next Slide"
                  className={`h-9 w-9 rounded-lg border-white/15 bg-white/[0.03] text-slate-200 transition-transform active:scale-90 ${t.navBtn}`}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* ---------------- RIGHT: blueprint card ---------------- */}
          <div className="lg:col-span-5" style={{ perspective: 1100 }}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={slide.id}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <motion.div
                  onMouseMove={onCardMove}
                  onMouseLeave={onCardLeave}
                  style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
                  animate={reduce ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="group relative overflow-hidden rounded-2xl p-[1.5px]"
                >
                  {/* rotating glow border */}
                  {!reduce && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="pointer-events-none absolute -inset-[70%] opacity-40 transition-opacity duration-500 group-hover:opacity-100"
                      style={{ backgroundImage: t.conic }}
                    />
                  )}

                  <div
                    className={`relative overflow-hidden rounded-[15px] border p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-all duration-300 sm:p-8 ${t.card}`}
                  >
                    {/* mouse spotlight */}
                    <motion.div
                      aria-hidden="true"
                      style={{ background: spotBg }}
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div
                      className={`pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full blur-2xl transition-all duration-500 ${t.cardGlow}`}
                    />

                    <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
                      <span className={`font-mono text-[11px] uppercase tracking-wider ${t.cardTag}`}>
                        {slide.visualTag}
                      </span>
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${t.cardIcon}`}
                      >
                        <SlideIcon className="h-5 w-5" />
                      </div>
                    </div>

                    {/* Schematic stage */}
                    <div className="relative mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#070B14] p-5">
                      <div className="relative h-24 overflow-hidden rounded-lg border border-white/[0.06] bg-[#05080F]">
                        <Blueprint slideId={slide.id} color={t.stroke} reduce={reduce} />
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
                          {slide.metricLabel}
                        </span>
                        <motion.span
                          animate={reduce ? undefined : { rotate: [0, 18, -12, 0], scale: [1, 1.2, 1] }}
                          transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.5 }}
                        >
                          <Sparkles className="h-4 w-4 text-[#FF6B00]" />
                        </motion.span>
                      </div>

                      <div className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
                        {slide.metricValue}
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            key={slide.id + "-bar"}
                            initial={{ width: "0%" }}
                            animate={{ width: `${slide.metricFill}%` }}
                            transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
                            className={`relative h-full rounded-full bg-gradient-to-r ${t.barGradient}`}
                          >
                            {!reduce && (
                              <motion.span
                                animate={{ x: ["-100%", "400%"] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                                className="absolute inset-y-0 w-1/4 bg-white/40 blur-[2px]"
                              />
                            )}
                          </motion.div>
                        </div>
                        <span className="font-mono text-[11px] text-slate-400">{slide.metricFill}%</span>
                      </div>

                      <h2 className="mt-5 font-display text-lg font-bold text-white">{slide.visualTitle}</h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{slide.visualDesc}</p>
                    </div>

                    {/* spec readouts */}
                    <div className="mt-5 grid grid-cols-3 gap-2.5">
                      {slide.stats.map((st, i) => (
                        <motion.div
                          key={st.label}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 + i * 0.09, duration: 0.4 }}
                          whileHover={reduce ? undefined : { y: -3 }}
                          className={`rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors ${t.statHover}`}
                        >
                          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {st.label}
                          </div>
                          <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">
                            {st.value}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

// second 2

// import React from "react";
// import { motion } from "framer-motion";
// import {
//   ArrowUpRight,
//   CheckCircle2,
//   Cpu,
//   Layers,
//   Workflow,
//   ShieldCheck,
//   Sparkles,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { BrandLogo } from "@/components/ui/BrandLogo";

// import gmmsplBanner from "@/assets/common/GMMSPL Futuristic Engineering Banner.png";
// import ptcLogo from "@/assets/logo/ptc/ptc.png";
// import cimatronFullLogo from "@/assets/logo/common/Cimatron_Logo.png";
// import altairLogo from "@/assets/logo/common/Altair.png";

// const GMMSPL_PILLARS = [
//   {
//     icon: Layers,
//     title: "CAD, CAM, CAE & PLM Solutions",
//     desc: "Deployment, consulting, and lifecycle workflows across PTC Creo, Windchill, Cimatron mold/die/CAM, Altair simulation, and 2D/3D CAD platforms.",
//   },
//   {
//     icon: Workflow,
//     title: "CAD Customization & Design Automation",
//     desc: "Rule-driven parametric assembly drivers, automated BOM & mass extraction, and custom API tooling to cut repetitive engineering effort.",
//   },
//   {
//     icon: Cpu,
//     title: "Manufacturing & Engineering Services",
//     desc: "Product design, tooling & machining support, bearing/machine element analysis, AR workflows, and specialized engineering talent across OEMs and SMEs.",
//   },
// ];

// const GMMSPL_HIGHLIGHTS = [
//   "Partnering with OEMs, Tier 1/2 suppliers, and SMEs across Automotive, Industrial Machinery, Process & Material Handling",
//   "End-to-end digital thread from parametric 3D CAD & controlled PLM revisions to mold/press-tool CAM",
//   "Custom API automation, corporate training, and engineering staffing built for faster time-to-market",
// ];

// const PARTNER_LOGOS = [
//   { src: ptcLogo, alt: "PTC logo", maxClass: "max-w-[96px]" },
//   { src: cimatronFullLogo, alt: "Cimatron logo", maxClass: "max-w-[116px]" },
//   { src: altairLogo, alt: "Altair logo", maxClass: "max-w-[104px]" },
// ];

// export default function HeroSection() {
//   return (
//     <section className="relative overflow-hidden border-b border-white/10 bg-[#090D16] pt-10 pb-16 text-slate-100 md:pt-14 md:pb-24">
//       {/* Subtle Engineering Grid + Ambient Cyan & Orange Glows */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div
//           className="h-full w-full opacity-[0.14]"
//           style={{
//             backgroundImage:
//               "linear-gradient(to right, rgba(0, 210, 255, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 255, 0.22) 1px, transparent 1px)",
//             backgroundSize: "64px 64px",
//           }}
//         />
//         <motion.div
//           animate={{ x: [0, 32, 0], y: [0, -20, 0] }}
//           transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#00D2FF]/15 blur-3xl"
//         />
//         <motion.div
//           animate={{ x: [0, -30, 0], y: [0, 24, 0] }}
//           transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#FF6B00]/15 blur-3xl"
//         />
//       </div>

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
//           {/* Left Column: Who GMMSPL Is & What They Do */}
//           <motion.div
//             initial={{ opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.45, ease: "easeOut" }}
//             className="lg:col-span-6"
//           >
//             <div className="flex flex-wrap items-center gap-2.5">
//               <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#00D2FF]">
//                 // GM MANUFACTURING SERVICES PVT. LTD.
//               </span>
//               <Badge
//                 variant="outline"
//                 className="border-[#FF6B00]/45 bg-[#FF6B00]/10 font-mono text-[11px] text-orange-300"
//               >
//                 Your Innovations, Our Solutions
//               </Badge>
//             </div>

//             <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-[52px]">
//               Digital Engineering,{" "}
//               <span className="bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent">
//                 CAD/CAM/PLM
//               </span>{" "}
//               &amp; Design Automation
//             </h1>

//             <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
//               GMMSPL partners with Indian and global manufacturers to streamline
//               product design, tooling, lifecycle management, and engineering
//               workflows—combining enterprise CAD/CAM/CAE/PLM software with custom
//               automation, domain consulting, and technical talent.
//             </p>

//             {/* Key Value Points */}
//             <ul className="mt-6 space-y-2.5">
//               {GMMSPL_HIGHLIGHTS.map((item) => (
//                 <li
//                   key={item}
//                   className="flex items-start gap-2.5 text-sm text-slate-300"
//                 >
//                   <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D2FF]" />
//                   <span>{item}</span>
//                 </li>
//               ))}
//             </ul>

//             {/* Primary & Secondary CTAs */}
//             <div className="mt-8 flex flex-wrap items-center gap-3.5">
//               <Button
//                 asChild
//                 size="lg"
//                 className="group rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00] px-6 font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all duration-300 hover:border-orange-300 hover:bg-[#E05E00] hover:shadow-[0_0_32px_rgba(255,107,0,0.55)]"
//               >
//                 <a href="/#contact" className="flex items-center gap-2">
//                   <span>Book Technical Consultation</span>
//                   <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                 </a>
//               </Button>

//               <Button
//                 asChild
//                 size="lg"
//                 variant="outline"
//                 className="rounded-xl border-white/15 bg-white/[0.04] px-6 font-semibold text-white backdrop-blur-sm transition-all hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]"
//               >
//                 <a href="/#solutions-bento">Explore Solutions</a>
//               </Button>
//             </div>

//             {/* Core Technology Ecosystem Strip */}
//             <div className="mt-8 border-t border-white/10 pt-5">
//               <div className="flex flex-wrap items-center justify-between gap-3">
//                 <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
//                   Core Engineering Platforms
//                 </span>
//                 <div className="flex flex-wrap items-center gap-2.5">
//                   {PARTNER_LOGOS.map((logo) => (
//                     <div
//                       key={logo.alt}
//                       className="flex h-9 items-center rounded-lg border border-white/10 bg-[#0D1424]/90 px-3"
//                     >
//                       <BrandLogo
//                         src={logo.src}
//                         alt={logo.alt}
//                         className={`h-6 w-auto ${logo.maxClass}`}
//                       />
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </motion.div>

//           {/* Right Column: GMMSPL Futuristic Banner + Core Capabilities Summary */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
//             className="lg:col-span-6"
//           >
//             <div className="relative overflow-hidden rounded-2xl border border-[#00D2FF]/30 bg-gradient-to-b from-[#0E182B] to-[#090D16] p-4 shadow-[0_24px_65px_rgba(0,0,0,0.7)] sm:p-5">
//               {/* Banner Frame */}
//               <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#060A13]">
//                 <img
//                   src={gmmsplBanner}
//                   alt="GMMSPL - Your Innovations, Our Solutions - CAD, CAM, PLM, Automation, Digital Engineering"
//                   className="h-auto w-full object-cover"
//                 />
//                 <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#060A13]/95 via-[#060A13]/60 to-transparent px-4 py-2.5">
//                   <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
//                     <Sparkles className="h-3.5 w-3.5 text-[#FF6B00]" />
//                     Precision CAD · CAM · PLM · Automation
//                   </span>
//                   <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-300">
//                     <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
//                     ISO Certified
//                   </span>
//                 </div>
//               </div>

//               {/* What GMMSPL Does (3 Core Pillars) */}
//               <div className="mt-4 space-y-2.5">
//                 {GMMSPL_PILLARS.map((pillar) => {
//                   const Icon = pillar.icon;
//                   return (
//                     <div
//                       key={pillar.title}
//                       className="flex items-start gap-3.5 rounded-xl border border-white/[0.08] bg-[#0B1120]/90 p-3.5 transition-colors hover:border-[#00D2FF]/35"
//                     >
//                       <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF]">
//                         <Icon className="h-4 w-4" />
//                       </div>
//                       <div>
//                         <h2 className="font-display text-sm font-bold text-white">
//                           {pillar.title}
//                         </h2>
//                         <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
//                           {pillar.desc}
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }



//third 3


// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ArrowUpRight,
//   CheckCircle2,
//   ChevronLeft,
//   ChevronRight,
//   Cpu,
//   Layers,
//   Workflow,
//   Activity,
//   Compass,
//   Gauge,
//   ShieldCheck,
//   ShieldCheck as ShieldIcon,
//   Sparkles,
//   Images,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { BrandLogo } from "@/components/ui/BrandLogo";

// import gmmsplBanner from "@/assets/common/GMMSPL Futuristic Engineering Banner.png";
// import ptcLogo from "@/assets/logo/ptc/ptc.png";
// import creoLogo from "@/assets/logo/ptc/creo.png";
// import windchillLogo from "@/assets/logo/ptc/windchill.png";
// import cimatronFullLogo from "@/assets/logo/common/Cimatron_Logo.png";
// import cimatronIcon from "@/assets/logo/common/cimatron icon without name.png";
// import altairLogo from "@/assets/logo/common/Altair.png";
// import aresIcon from "@/assets/logo/common/ares icon.png";
// import bricsCadIcon from "@/assets/logo/common/Brics Cad icon without name.png";
// import graebertLogo from "@/assets/logo/common/Graebert_logo .png";

// const AUTO_SLIDE_MS = 5000;

// const SLIDE_THEMES = {
//   gmmspl: {
//     glow: "bg-[#00D2FF]/15",
//     eyebrow: "text-[#00D2FF]",
//     badge: "border-[#FF6B00]/45 bg-[#FF6B00]/10 text-orange-300",
//     check: "text-[#00D2FF]",
//     secondaryBtn:
//       "hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]",
//     dotGradient: "from-[#00D2FF] to-[#FF6B00]",
//     navBtn:
//       "hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]",
//     card: "border-[#00D2FF]/35 bg-gradient-to-b from-[#0E182B] to-[#090D16] hover:border-[#00D2FF]/70",
//     tagText: "text-[#00D2FF]",
//     iconBox: "border-[#00D2FF]/40 bg-[#00D2FF]/15 text-[#00D2FF]",
//     barGradient: "from-[#00D2FF] via-cyan-300 to-[#FF6B00]",
//   },
//   ptc: {
//     glow: "bg-emerald-500/15",
//     eyebrow: "text-emerald-400",
//     badge: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
//     check: "text-emerald-400",
//     secondaryBtn:
//       "hover:border-emerald-400/60 hover:bg-emerald-500/10 hover:text-emerald-300",
//     dotGradient: "from-emerald-400 to-teal-300",
//     navBtn:
//       "hover:border-emerald-400/60 hover:bg-emerald-500/10 hover:text-emerald-300",
//     card: "border-emerald-500/40 bg-gradient-to-b from-[#0E1C1A] to-[#091116] hover:border-emerald-400/75",
//     tagText: "text-emerald-400",
//     iconBox: "border-emerald-400/40 bg-emerald-500/15 text-emerald-400",
//     barGradient: "from-emerald-400 via-green-400 to-teal-300",
//   },
//   cimatron: {
//     glow: "bg-[#E31E24]/15",
//     eyebrow: "text-[#FF4D52]",
//     badge: "border-[#E31E24]/45 bg-[#E31E24]/15 text-red-300",
//     check: "text-[#FF4D52]",
//     secondaryBtn:
//       "hover:border-[#E31E24]/65 hover:bg-[#E31E24]/10 hover:text-red-300",
//     dotGradient: "from-[#FF4D52] to-[#FF6B00]",
//     navBtn:
//       "hover:border-[#E31E24]/65 hover:bg-[#E31E24]/10 hover:text-red-300",
//     card: "border-[#E31E24]/40 bg-gradient-to-b from-[#1D0D10] to-[#0B0E17] hover:border-[#E31E24]/75",
//     tagText: "text-[#FF4D52]",
//     iconBox: "border-[#E31E24]/45 bg-[#E31E24]/15 text-[#FF4D52]",
//     barGradient: "from-[#E31E24] via-[#FF4D52] to-[#FF6B00]",
//   },
//   altair: {
//     glow: "bg-sky-500/15",
//     eyebrow: "text-[#38BDF8]",
//     badge: "border-[#0088CE]/45 bg-[#0088CE]/15 text-sky-300",
//     check: "text-[#38BDF8]",
//     secondaryBtn:
//       "hover:border-[#0088CE]/65 hover:bg-[#0088CE]/10 hover:text-sky-300",
//     dotGradient: "from-[#38BDF8] to-[#0088CE]",
//     navBtn:
//       "hover:border-[#0088CE]/65 hover:bg-[#0088CE]/10 hover:text-sky-300",
//     card: "border-[#0088CE]/40 bg-gradient-to-b from-[#0A141E] to-[#090D16] hover:border-[#0088CE]/75",
//     tagText: "text-[#38BDF8]",
//     iconBox: "border-[#0088CE]/45 bg-[#0088CE]/15 text-[#38BDF8]",
//     barGradient: "from-[#0088CE] via-[#38BDF8] to-[#00D2FF]",
//   },
//   bricsys: {
//     glow: "bg-blue-500/15",
//     eyebrow: "text-[#4EA8FF]",
//     badge: "border-[#1E78C8]/45 bg-[#1E78C8]/15 text-blue-300",
//     check: "text-[#4EA8FF]",
//     secondaryBtn:
//       "hover:border-[#1E78C8]/65 hover:bg-[#1E78C8]/10 hover:text-blue-300",
//     dotGradient: "from-[#4EA8FF] to-[#1E78C8]",
//     navBtn:
//       "hover:border-[#1E78C8]/65 hover:bg-[#1E78C8]/10 hover:text-blue-300",
//     card: "border-[#1E78C8]/40 bg-gradient-to-b from-[#0A1320] to-[#090D16] hover:border-[#1E78C8]/75",
//     tagText: "text-[#4EA8FF]",
//     iconBox: "border-[#1E78C8]/45 bg-[#1E78C8]/15 text-[#4EA8FF]",
//     barGradient: "from-[#1E78C8] via-[#4EA8FF] to-[#00D2FF]",
//   },
//   mesys: {
//     glow: "bg-cyan-500/15",
//     eyebrow: "text-[#00D2FF]",
//     badge: "border-[#00D2FF]/40 bg-[#00D2FF]/10 text-cyan-300",
//     check: "text-[#00D2FF]",
//     secondaryBtn:
//       "hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]",
//     dotGradient: "from-[#00D2FF] to-cyan-300",
//     navBtn:
//       "hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]",
//     card: "border-[#00D2FF]/35 bg-gradient-to-b from-[#0B1726] to-[#090D16] hover:border-[#00D2FF]/70",
//     tagText: "text-[#00D2FF]",
//     iconBox: "border-[#00D2FF]/40 bg-[#00D2FF]/15 text-[#00D2FF]",
//     barGradient: "from-[#00D2FF] via-cyan-300 to-[#FF6B00]",
//   },
//   grabert: {
//     glow: "bg-sky-500/15",
//     eyebrow: "text-[#38BDF8]",
//     badge: "border-[#0099DA]/45 bg-[#0099DA]/15 text-sky-300",
//     check: "text-[#38BDF8]",
//     secondaryBtn:
//       "hover:border-[#0099DA]/65 hover:bg-[#0099DA]/10 hover:text-sky-300",
//     dotGradient: "from-[#38BDF8] to-[#0099DA]",
//     navBtn:
//       "hover:border-[#0099DA]/65 hover:bg-[#0099DA]/10 hover:text-sky-300",
//     card: "border-[#0099DA]/40 bg-gradient-to-b from-[#0A141E] to-[#090D16] hover:border-[#0099DA]/75",
//     tagText: "text-[#38BDF8]",
//     iconBox: "border-[#0099DA]/45 bg-[#0099DA]/15 text-[#38BDF8]",
//     barGradient: "from-[#0099DA] via-[#38BDF8] to-[#00D2FF]",
//   },
// };

// const HERO_SLIDES = [
//   // 1. GMMSPL OVERVIEW (Always #1)
//   {
//     id: "gmmspl-overview",
//     theme: "gmmspl",
//     eyebrow: "// 01 · GM MANUFACTURING SERVICES PVT. LTD.",
//     badge: "Your Innovations, Our Solutions",
//     title: "Digital Engineering, CAD/CAM/CAE & PLM Partner",
//     subtitle:
//       "Founded in 2016 with operations across Pune and Mumbai, GMMSPL partners with OEMs, Tier 1/2 suppliers, and SMEs to accelerate product engineering, tooling, lifecycle governance, custom CAD automation, and technical talent.",
//     primaryCta: "Book Consultation",
//     secondaryCta: "Explore Solutions",
//     secondaryHref: "/#solutions-bento",
//     icon: Workflow,
//     mainImage: gmmsplBanner,
//     mainImageAlt:
//       "GMMSPL - Your Innovations, Our Solutions - CAD, CAM, PLM, Automation, Digital Engineering",
//     galleryImages: [
//       {
//         src: ptcLogo,
//         alt: "PTC logo",
//         caption: "PTC Suite",
//         maxClass: "max-w-[78px]",
//       },
//       {
//         src: cimatronFullLogo,
//         alt: "Cimatron logo",
//         caption: "Cimatron",
//         maxClass: "max-w-[90px]",
//       },
//       {
//         src: altairLogo,
//         alt: "Altair logo",
//         caption: "Altair CAE",
//         maxClass: "max-w-[82px]",
//       },
//       {
//         src: graebertLogo,
//         alt: "Graebert logo",
//         caption: "Graebert CAD",
//         maxClass: "max-w-[82px]",
//       },
//     ],
//     metricLabel: "Core Capabilities",
//     metricValue: "CAD · CAM · CAE · PLM",
//     visualTag: "GMMSPL // WHO WE ARE & WHAT WE DO",
//     visualTitle: "Engineering Consulting, Automation & Talent",
//     visualDesc:
//       "Delivering enterprise engineering software, custom parameter/API automation, mold/press-tool & CNC workflows, corporate training, and staffing.",
//     highlights: [
//       "CAD, CAM, CAE & PLM deployment, consulting, and lifecycle alignment",
//       "Custom CAD customization & design automation for faster assembly design",
//       "Engineering staffing, corporate training, and specialized software tools",
//     ],
//     stats: [
//       { label: "Est. Year", value: "2016" },
//       { label: "Presence", value: "Pune & Mumbai" },
//       { label: "Focus", value: "OEM & SME" },
//     ],
//   },

//   // 2. PRODUCT: PTC
//   {
//     id: "product-ptc",
//     theme: "ptc",
//     eyebrow: "// 02 · PRODUCT CAROUSEL · PTC SUITE",
//     badge: "PTC Ecosystem",
//     title: "PTC Creo, Windchill, Mathcad, Arbortext & Vuforia",
//     subtitle:
//       "Enterprise 3D parametric CAD, top-down assembly design, product lifecycle management (PLM), engineering math calculations, technical publications, and industrial AR.",
//     primaryCta: "Request PTC Demo",
//     secondaryCta: "View PTC Products",
//     secondaryHref: "/#products-ptc",
//     icon: Layers,
//     mainImage: ptcLogo,
//     mainImageAlt: "PTC Logo",
//     isLogoCard: true,
//     galleryImages: [
//       {
//         src: creoLogo,
//         alt: "PTC Creo logo",
//         caption: "PTC Creo",
//         maxClass: "max-w-[90px]",
//       },
//       {
//         src: windchillLogo,
//         alt: "PTC Windchill logo",
//         caption: "Windchill PLM",
//         maxClass: "max-w-[94px]",
//       },
//       {
//         src: gmmsplBanner,
//         alt: "GMMSPL Banner",
//         caption: "Digital Thread",
//         maxClass: "max-w-[90px]",
//       },
//     ],
//     metricLabel: "Product Line",
//     metricValue: "Creo · Windchill",
//     visualTag: "PTC // CAD, PLM & DIGITAL THREAD",
//     visualTitle: "Top-Down Design & Lifecycle Control",
//     visualDesc:
//       "Unify parametric 3D design, BOM traceability, engineering calculations, and AR instructions across engineering and manufacturing teams.",
//     highlights: [
//       "PTC Creo for parametric 3D CAD, surfacing & top-down assemblies",
//       "PTC Windchill for enterprise PLM, BOMs & revision governance",
//       "PTC Mathcad, Arbortext & Vuforia for calculations, docs & AR",
//     ],
//     stats: [
//       { label: "3D CAD", value: "PTC Creo" },
//       { label: "PLM", value: "Windchill" },
//       { label: "AR & Docs", value: "Vuforia / Arbortext" },
//     ],
//   },

//   // 3. PRODUCT: CIMATRON
//   {
//     id: "product-cimatron",
//     theme: "cimatron",
//     eyebrow: "// 03 · PRODUCT CAROUSEL · CIMATRON",
//     badge: "Mold, Press Tool & CAM",
//     title: "Cimatron Integrated Tooling & Multi-Axis CAM",
//     subtitle:
//       "Purpose-built CAD/CAM tooling software for injection mold design, progressive/transfer press tools, EDM electrodes, and 2.5-axis to 5-axis CNC machining.",
//     primaryCta: "Request Cimatron Demo",
//     secondaryCta: "View Cimatron",
//     secondaryHref: "/#products-cimatron",
//     icon: Cpu,
//     mainImage: cimatronFullLogo,
//     mainImageAlt: "Cimatron Logo",
//     isLogoCard: true,
//     galleryImages: [
//       {
//         src: cimatronIcon,
//         alt: "Cimatron icon",
//         caption: "Tooling Icon",
//         maxClass: "max-w-[54px]",
//       },
//       {
//         src: cimatronFullLogo,
//         alt: "Cimatron full logo",
//         caption: "Cimatron CAM",
//         maxClass: "max-w-[94px]",
//       },
//       {
//         src: gmmsplBanner,
//         alt: "GMMSPL Banner",
//         caption: "Shop-Floor",
//         maxClass: "max-w-[90px]",
//       },
//     ],
//     metricLabel: "CNC Machining",
//     metricValue: "2.5x – 5-Axis",
//     visualTag: "CIMATRON // MOLD, DIE & ELECTRODE CAM",
//     visualTitle: "End-to-End Toolmaking & NC Programming",
//     visualDesc:
//       "Accelerate parting lines, cooling channels, strip layouts, die plates, electrode extraction, and collision-checked toolpaths.",
//     highlights: [
//       "Mold Design with automated parting lines, cooling & mold bases",
//       "Press Tool progressive & transfer die workflows with strip layout",
//       "Electrode design & 2.5x–5-axis high-speed CAM machining",
//     ],
//     stats: [
//       { label: "Tooling", value: "Mold & Press" },
//       { label: "Electrodes", value: "Automated" },
//       { label: "Machining", value: "2.5x – 5-Axis" },
//     ],
//   },

//   // 4. PRODUCT: ALTAIR
//   {
//     id: "product-altair",
//     theme: "altair",
//     eyebrow: "// 04 · PRODUCT CAROUSEL · ALTAIR",
//     badge: "Simulation & HPC",
//     title: "Altair Simulation, Structural Analysis & Optimization",
//     subtitle:
//       "Validate product performance virtually with structural, thermal, CFD, electromagnetic, and multiphysics simulation before committing to physical prototypes.",
//     primaryCta: "Request Altair Demo",
//     secondaryCta: "View Altair",
//     secondaryHref: "/#products-altair",
//     icon: Activity,
//     mainImage: altairLogo,
//     mainImageAlt: "Altair Logo",
//     isLogoCard: true,
//     galleryImages: [
//       {
//         src: altairLogo,
//         alt: "Altair logo",
//         caption: "Altair CAE",
//         maxClass: "max-w-[92px]",
//       },
//       {
//         src: gmmsplBanner,
//         alt: "GMMSPL Banner",
//         caption: "Engineering",
//         maxClass: "max-w-[90px]",
//       },
//     ],
//     metricLabel: "Simulation Scope",
//     metricValue: "FEA · CFD · Multi-CAE",
//     visualTag: "ALTAIR // SIMULATION & ENGINEERING ANALYSIS",
//     visualTitle: "Virtual Validation & Design Optimization",
//     visualDesc:
//       "Identify stress concentrations, fluid/thermal bottlenecks, and weight-reduction opportunities early in development.",
//     highlights: [
//       "Structural, nonlinear, and durability simulation workflows",
//       "Thermal, fluid flow (CFD), and multiphysics engineering analysis",
//       "Faster design verification with fewer physical prototype iterations",
//     ],
//     stats: [
//       { label: "Domains", value: "Structural & CFD" },
//       { label: "Validation", value: "Virtual CAE" },
//       { label: "Impact", value: "Fewer Prototypes" },
//     ],
//   },

//   // 5. PRODUCT: BRICSYS / BRICSCAD
//   {
//     id: "product-bricsys",
//     theme: "bricsys",
//     eyebrow: "// 05 · PRODUCT CAROUSEL · BRICSYS",
//     badge: "BricsCAD 2D/3D DWG",
//     title: "Bricsys BricsCAD — DWG-Compatible 2D Drafting & 3D CAD",
//     subtitle:
//       "Familiar DWG-based 2D drafting paired with direct 3D modeling and mechanical design capabilities for cost-effective engineering seats.",
//     primaryCta: "Request BricsCAD Demo",
//     secondaryCta: "View Bricsys",
//     secondaryHref: "/#products-bricsys",
//     icon: Compass,
//     mainImage: bricsCadIcon,
//     mainImageAlt: "BricsCAD Logo",
//     isLogoCard: true,
//     galleryImages: [
//       {
//         src: bricsCadIcon,
//         alt: "BricsCAD icon",
//         caption: "BricsCAD",
//         maxClass: "max-w-[60px]",
//       },
//       {
//         src: gmmsplBanner,
//         alt: "GMMSPL Banner",
//         caption: "2D / 3D CAD",
//         maxClass: "max-w-[90px]",
//       },
//     ],
//     metricLabel: "File Standard",
//     metricValue: "Native .DWG",
//     visualTag: "BRICSYS // 2D DRAFTING & 3D MODELING",
//     visualTitle: "Seamless DWG Compatibility & 3D Design",
//     visualDesc:
//       "Adopt fast 2D drafting and 3D modeling with minimal retraining for engineering and manufacturing teams.",
//     highlights: [
//       "Native DWG compatibility for 2D drawings, blocks & annotations",
//       "Direct 3D modeling and mechanical assembly capabilities",
//       "Flexible licensing options for growing engineering teams",
//     ],
//     stats: [
//       { label: "Format", value: "Native DWG" },
//       { label: "Modes", value: "2D & 3D CAD" },
//       { label: "Adoption", value: "Fast Onboarding" },
//     ],
//   },

//   // 6. PRODUCT: MESYS
//   {
//     id: "product-mesys",
//     theme: "mesys",
//     eyebrow: "// 06 · PRODUCT CAROUSEL · MESYS",
//     badge: "Machine Element Analysis",
//     title: "Mesys Shaft, Rolling Bearing & Gear Calculation Suite",
//     subtitle:
//       "Specialized engineering calculation software for shafts, rolling bearings, gears, and bolted/press connections in mechanical power transmission.",
//     primaryCta: "Request Mesys Info",
//     secondaryCta: "View Mesys",
//     secondaryHref: "/#products-mesys",
//     icon: Gauge,
//     mainImage: gmmsplBanner,
//     mainImageAlt: "GMMSPL and Mesys Mechanical Engineering",
//     galleryImages: [
//       {
//         src: gmmsplBanner,
//         alt: "GMMSPL Banner",
//         caption: "Machine Elements",
//         maxClass: "max-w-[90px]",
//       },
//       {
//         src: ptcLogo,
//         alt: "PTC logo",
//         caption: "CAD Integration",
//         maxClass: "max-w-[78px]",
//       },
//     ],
//     metricLabel: "Calculation Scope",
//     metricValue: "Shafts · Bearings · Gears",
//     visualTag: "MESYS // MECHANICAL DRIVETRAIN CALCULATION",
//     visualTitle: "Precision Bearing Life & Shaft Deflection",
//     visualDesc:
//       "Verify bearing rating life, shaft stiffness, gear contact/root stresses, and connection loads quickly and accurately.",
//     highlights: [
//       "Rolling bearing life, internal load distribution & clearance checks",
//       "Shaft bending, deflection, and critical speed calculations",
//       "Cylindrical/bevel gear & mechanical connection sizing",
//     ],
//     stats: [
//       { label: "Bearings", value: "Life & Load" },
//       { label: "Shafts", value: "Deflection" },
//       { label: "Gears", value: "Stress Checks" },
//     ],
//   },

//   // 7. PRODUCT: GRABERT
//   {
//     id: "product-grabert",
//     theme: "grabert",
//     eyebrow: "// 07 · PRODUCT CAROUSEL · GRABERT",
//     badge: "Industrial CAD & Utilities",
//     title: "Grabert Engineering Software & CAD Utilities",
//     subtitle:
//       "Specialized engineering and CAD productivity solutions supporting reliable drafting, design workflows, and technical operations.",
//     primaryCta: "Request Grabert Info",
//     secondaryCta: "View Grabert",
//     secondaryHref: "/#products-grabert",
//     icon: ShieldCheck,
//     mainImage: graebertLogo,
//     mainImageAlt: "Grabert / Graebert Logo",
//     isLogoCard: true,
//     galleryImages: [
//       {
//         src: graebertLogo,
//         alt: "Graebert logo",
//         caption: "Graebert",
//         maxClass: "max-w-[92px]",
//       },
//       {
//         src: aresIcon,
//         alt: "ARES icon",
//         caption: "CAD Utilities",
//         maxClass: "max-w-[56px]",
//       },
//       {
//         src: gmmsplBanner,
//         alt: "GMMSPL Banner",
//         caption: "GMMSPL",
//         maxClass: "max-w-[90px]",
//       },
//     ],
//     metricLabel: "Workflow Focus",
//     metricValue: "CAD & Utilities",
//     visualTag: "GRABERT // INDUSTRIAL ENGINEERING TOOLS",
//     visualTitle: "Streamlined Design & Drafting Utilities",
//     visualDesc:
//       "Equip engineering teams with practical CAD tools that support consistent documentation and everyday design tasks.",
//     highlights: [
//       "Practical CAD & engineering software tools for daily workflows",
//       "Consistent drawing and design file handling across teams",
//       "Backed by GMMSPL consultation and technical support",
//     ],
//     stats: [
//       { label: "Category", value: "CAD Utilities" },
//       { label: "Workflow", value: "Streamlined" },
//       { label: "Support", value: "GMMSPL Team" },
//     ],
//   },
// ];

// export default function HeroSection() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(-1);

//   useEffect(() => {
//     setSelectedGalleryIdx(-1);
//   }, [activeIndex]);

//   useEffect(() => {
//     if (paused) return;
//     const timer = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
//     }, AUTO_SLIDE_MS);
//     return () => clearInterval(timer);
//   }, [paused, activeIndex]);

//   const slide = HERO_SLIDES[activeIndex];
//   const SlideIcon = slide.icon;
//   const t = SLIDE_THEMES[slide.theme] || SLIDE_THEMES.gmmspl;

//   const activeGalleryItem =
//     selectedGalleryIdx >= 0 &&
//     slide.galleryImages &&
//     slide.galleryImages[selectedGalleryIdx]
//       ? slide.galleryImages[selectedGalleryIdx]
//       : null;

//   const previewImage = activeGalleryItem
//     ? activeGalleryItem.src
//     : slide.mainImage;
//   const previewAlt = activeGalleryItem
//     ? activeGalleryItem.alt
//     : slide.mainImageAlt;
//   const isPreviewLogo = Boolean(activeGalleryItem) || Boolean(slide.isLogoCard);

//   const handlePrev = () => {
//     setActiveIndex(
//       (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
//     );
//   };

//   const handleNext = () => {
//     setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
//   };

//   return (
//     <section
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}
//       className="relative overflow-hidden border-b border-white/10 bg-[#090D16] pt-10 pb-16 text-slate-100 md:pt-14 md:pb-24"
//     >
//       {/* Engineering Grid + Ambient Cyan & Orange Glows */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div
//           className="h-full w-full opacity-[0.14]"
//           style={{
//             backgroundImage:
//               "linear-gradient(to right, rgba(0, 210, 255, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 255, 0.22) 1px, transparent 1px)",
//             backgroundSize: "64px 64px",
//           }}
//         />
//         <motion.div
//           animate={{ x: [0, 32, 0], y: [0, -20, 0] }}
//           transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
//           className={`absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl transition-colors duration-500 ${t.glow}`}
//         />
//         <motion.div
//           animate={{ x: [0, -30, 0], y: [0, 24, 0] }}
//           transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#FF6B00]/12 blur-3xl"
//         />
//       </div>

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
//           {/* Left Column: Auto-Sliding Copy, Highlights & 5s Carousel Controls */}
//           <div className="lg:col-span-6">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={slide.id}
//                 initial={{ opacity: 0, y: 14 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -14 }}
//                 transition={{ duration: 0.28, ease: "easeOut" }}
//               >
//                 <div className="flex flex-wrap items-center gap-2.5">
//                   <span
//                     className={`font-mono text-xs uppercase tracking-[0.18em] ${t.eyebrow}`}
//                   >
//                     {slide.eyebrow}
//                   </span>
//                   <Badge
//                     variant="outline"
//                     className={`font-mono text-[11px] ${t.badge}`}
//                   >
//                     {slide.badge}
//                   </Badge>
//                 </div>

//                 <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-[52px]">
//                   {slide.title}
//                 </h1>

//                 <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
//                   {slide.subtitle}
//                 </p>

//                 <ul className="mt-6 space-y-2.5">
//                   {slide.highlights.map((item) => (
//                     <li
//                       key={item}
//                       className="flex items-start gap-2.5 text-sm text-slate-300"
//                     >
//                       <CheckCircle2
//                         className={`mt-0.5 h-4 w-4 shrink-0 ${t.check}`}
//                       />
//                       <span>{item}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 <div className="mt-8 flex flex-wrap items-center gap-3.5">
//                   <Button
//                     asChild
//                     size="lg"
//                     className="group rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00] px-6 font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all duration-300 hover:border-orange-300 hover:bg-[#E05E00] hover:shadow-[0_0_32px_rgba(255,107,0,0.55)]"
//                   >
//                     <a href="/#contact" className="flex items-center gap-2">
//                       <span>{slide.primaryCta}</span>
//                       <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                     </a>
//                   </Button>

//                   <Button
//                     asChild
//                     size="lg"
//                     variant="outline"
//                     className={`rounded-xl border-white/15 bg-white/[0.04] px-6 font-semibold text-white backdrop-blur-sm transition-all ${t.secondaryBtn}`}
//                   >
//                     <a href={slide.secondaryHref}>{slide.secondaryCta}</a>
//                   </Button>
//                 </div>
//               </motion.div>
//             </AnimatePresence>

//             {/* 5-Second Auto-Slide Progress Bar & Controls */}
//             <div className="mt-9 border-t border-white/10 pt-5">
//               <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
//                 <motion.div
//                   key={`${slide.id}-${paused ? "paused" : "running"}`}
//                   initial={{ width: "0%" }}
//                   animate={{ width: paused ? undefined : "100%" }}
//                   transition={{
//                     duration: AUTO_SLIDE_MS / 1000,
//                     ease: "linear",
//                   }}
//                   className={`h-full rounded-full bg-gradient-to-r ${t.barGradient}`}
//                 />
//               </div>

//               <div className="flex flex-wrap items-center justify-between gap-4">
//                 <div className="flex items-center gap-2">
//                   {HERO_SLIDES.map((item, idx) => {
//                     const isCurrent = idx === activeIndex;
//                     const itemTheme =
//                       SLIDE_THEMES[item.theme] || SLIDE_THEMES.gmmspl;
//                     return (
//                       <button
//                         key={item.id}
//                         type="button"
//                         onClick={() => setActiveIndex(idx)}
//                         aria-label={`Show slide ${idx + 1}: ${item.badge}`}
//                         className={`h-2.5 rounded-full transition-all duration-300 ${
//                           isCurrent
//                             ? `w-9 bg-gradient-to-r ${itemTheme.dotGradient}`
//                             : "w-2.5 bg-white/20 hover:bg-white/40"
//                         }`}
//                       />
//                     );
//                   })}
//                 </div>

//                 <div className="flex items-center gap-2">
//                   <span className="mr-2 font-mono text-xs text-slate-400">
//                     0{activeIndex + 1} / 0{HERO_SLIDES.length} ·{" "}
//                     {paused ? "Paused" : "5s Auto"}
//                   </span>
//                   <Button
//                     type="button"
//                     size="icon"
//                     variant="outline"
//                     onClick={handlePrev}
//                     aria-label="Previous Slide"
//                     className={`h-9 w-9 rounded-lg border-white/15 bg-white/[0.03] text-slate-200 ${t.navBtn}`}
//                   >
//                     <ChevronLeft className="h-4 w-4" />
//                   </Button>
//                   <Button
//                     type="button"
//                     size="icon"
//                     variant="outline"
//                     onClick={handleNext}
//                     aria-label="Next Slide"
//                     className={`h-9 w-9 rounded-lg border-white/15 bg-white/[0.03] text-slate-200 ${t.navBtn}`}
//                   >
//                     <ChevronRight className="h-4 w-4" />
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Column: Main Visual + Multi-Image Switcher + Slide Summary */}
//           <div className="lg:col-span-6">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={slide.id}
//                 initial={{ opacity: 0, scale: 0.98, y: 12 }}
//                 animate={{ opacity: 1, scale: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.98, y: -12 }}
//                 transition={{ duration: 0.3, ease: "easeOut" }}
//                 className={`relative overflow-hidden rounded-2xl border p-4 shadow-[0_24px_65px_rgba(0,0,0,0.7)] transition-all duration-300 sm:p-5 ${t.card}`}
//               >
//                 <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
//                   <span
//                     className={`font-mono text-[11px] uppercase tracking-wider ${t.tagText}`}
//                   >
//                     {slide.visualTag}
//                   </span>
//                   <div
//                     className={`flex h-9 w-9 items-center justify-center rounded-xl border ${t.iconBox}`}
//                   >
//                     <SlideIcon className="h-4 w-4" />
//                   </div>
//                 </div>

//                 {/* Main Visual Preview Frame */}
//                 <div className="relative mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#060A13]">
//                   {!isPreviewLogo ? (
//                     <img
//                       src={slide.mainImage}
//                       alt={slide.mainImageAlt}
//                       className="h-auto w-full object-cover"
//                     />
//                   ) : (
//                     <div className="flex min-h-[210px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B1324] via-[#070B14] to-[#0D1526] p-6">
//                       <BrandLogo
//                         src={previewImage}
//                         alt={previewAlt}
//                         className="h-16 w-auto max-w-[240px]"
//                       />
//                       {activeGalleryItem && (
//                         <span className="font-mono text-xs uppercase tracking-widest text-slate-300">
//                           {activeGalleryItem.caption}
//                         </span>
//                       )}
//                     </div>
//                   )}

//                   <div className="pointer-events-none flex items-center justify-between border-t border-white/10 bg-[#070B14]/95 px-4 py-2">
//                     <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
//                       <Sparkles className="h-3.5 w-3.5 text-[#FF6B00]" />
//                       {activeGalleryItem
//                         ? `Preview: ${activeGalleryItem.caption}`
//                         : slide.badge}
//                     </span>
//                     <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-300">
//                       <ShieldIcon className="h-3.5 w-3.5 text-emerald-400" />
//                       GMMSPL
//                     </span>
//                   </div>
//                 </div>

//                 {/* Multi-Image Thumbnails for Current Slide */}
//                 {slide.galleryImages && slide.galleryImages.length > 0 && (
//                   <div className="mt-3.5">
//                     <div className="mb-2 flex items-center justify-between">
//                       <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
//                         <Images className="h-3.5 w-3.5 text-[#00D2FF]" />
//                         Slide Images ({slide.galleryImages.length + 1})
//                       </span>
//                       <button
//                         type="button"
//                         onClick={() => setSelectedGalleryIdx(-1)}
//                         className={`font-mono text-[10px] uppercase tracking-wider transition-colors ${
//                           selectedGalleryIdx === -1
//                             ? "font-semibold text-[#FF6B00]"
//                             : "text-slate-400 hover:text-white"
//                         }`}
//                       >
//                         Primary View
//                       </button>
//                     </div>

//                     <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
//                       <button
//                         type="button"
//                         onClick={() => setSelectedGalleryIdx(-1)}
//                         className={`flex flex-col items-center justify-center rounded-xl border p-2 text-center transition-all ${
//                           selectedGalleryIdx === -1
//                             ? "border-[#00D2FF]/70 bg-[#00D2FF]/15 text-white"
//                             : "border-white/10 bg-[#0B1120]/80 text-slate-300 hover:border-white/25"
//                         }`}
//                       >
//                         {slide.isLogoCard ? (
//                           <div className="flex h-7 w-full items-center justify-center">
//                             <BrandLogo
//                               src={slide.mainImage}
//                               alt={slide.mainImageAlt}
//                               className="h-6 w-auto max-w-[82px]"
//                             />
//                           </div>
//                         ) : (
//                           <img
//                             src={slide.mainImage}
//                             alt={slide.mainImageAlt}
//                             className="h-7 w-full rounded object-cover"
//                           />
//                         )}
//                         <span className="mt-1 truncate font-mono text-[10px]">
//                           Main Visual
//                         </span>
//                       </button>

//                       {slide.galleryImages.map((imgItem, gIdx) => {
//                         const isSelected = selectedGalleryIdx === gIdx;
//                         return (
//                           <button
//                             key={imgItem.caption}
//                             type="button"
//                             onClick={() => setSelectedGalleryIdx(gIdx)}
//                             className={`flex flex-col items-center justify-center rounded-xl border p-2 text-center transition-all ${
//                               isSelected
//                                 ? "border-[#00D2FF]/70 bg-[#00D2FF]/15 text-white"
//                                 : "border-white/10 bg-[#0B1120]/80 text-slate-300 hover:border-white/25"
//                             }`}
//                           >
//                             <div className="flex h-7 w-full items-center justify-center">
//                               <BrandLogo
//                                 src={imgItem.src}
//                                 alt={imgItem.alt}
//                                 className={`h-6 w-auto ${imgItem.maxClass}`}
//                               />
//                             </div>
//                             <span className="mt-1 truncate font-mono text-[10px]">
//                               {imgItem.caption}
//                             </span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 )}

//                 {/* Highlight Summary Box */}
//                 <div className="mt-4 rounded-xl border border-white/10 bg-[#070B14] p-4">
//                   <div className="flex items-center justify-between gap-2">
//                     <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
//                       {slide.metricLabel}
//                     </span>
//                     <span className="font-display text-lg font-bold text-white sm:text-xl">
//                       {slide.metricValue}
//                     </span>
//                   </div>

//                   <h2 className="mt-3 font-display text-base font-bold text-white">
//                     {slide.visualTitle}
//                   </h2>
//                   <p className="mt-1 text-xs leading-relaxed text-slate-400">
//                     {slide.visualDesc}
//                   </p>
//                 </div>

//                 {/* 3 Quick Specs */}
//                 <div className="mt-3.5 grid grid-cols-3 gap-2.5">
//                   {slide.stats.map((st) => (
//                     <div
//                       key={st.label}
//                       className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-2.5"
//                     >
//                       <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
//                         {st.label}
//                       </div>
//                       <div className="mt-0.5 font-display text-xs font-semibold text-white sm:text-sm">
//                         {st.value}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </motion.div>
//             </AnimatePresence>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }