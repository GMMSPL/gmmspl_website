

// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   motion,
//   useInView,
//   useMotionValue,
//   useMotionTemplate,
//   useReducedMotion,
//   useScroll,
//   useSpring,
//   useTransform,
//   animate,
// } from "framer-motion";
// import {
//   Box,
//   Layers,
//   Code2,
//   Activity,
//   Landmark,
//   Gauge,
//   ArrowUpRight,
//   ExternalLink,
// } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { BrandLogo } from "@/components/ui/BrandLogo";

// import ptcLogo from "@/assets/logo/ptc/ptc.png";
// import creoLogo from "@/assets/logo/ptc/creo.png";
// import windchillLogo from "@/assets/logo/ptc/windchill.png";
// import arbortextLogo from "@/assets/logo/ptc/arbortext_CMYK_KO-gr.png";
// import vuforiaLogo from "@/assets/logo/ptc/vuforia.png";

// import ptcIcon from "@/assets/logo/common/ptc icon.png";
// import cimatronIcon from "@/assets/logo/common/cimatron icon without name.png";
// import cimatronFullLogo from "@/assets/logo/common/Cimatron_Logo.png";
// import altairLogo from "@/assets/logo/common/Altair.png";
// import bricsCadIcon from "@/assets/logo/common/Brics Cad icon without name.png";
// // import aresIcon from "@/assets/logo/common/ares icon.png";
// // import graebertLogo from "@/assets/logo/common/Graebert_logo .png";

// /* -------------------------------------------------------------------------- */
// /*  ROUTES – kept identical to the Navbar so every link goes to the same place */
// /* -------------------------------------------------------------------------- */
// const ROUTES = {
//   ptc: "/products/ptc",
//   ptcCreo: "/products/ptc#ptc-creo",
//   ptcWindchill: "/products/ptc#ptc-windchill",
//   ptcArbortext: "/products/ptc#ptc-arbortext",
//   ptcVuforia: "/products/ptc#ptc-vuforia",

//   cimatron: "/products/cimatron",
//   cimatronMold: "/products/cimatron#cimatron-mold",
//   cimatronPress: "/products/cimatron#cimatron-press-tool",
//   cimatronCam: "/products/cimatron#cimatron-cam",
//   cimatronElectrode: "/products/cimatron#cimatron-electrode",

//   altair: "/products/altair",
//   bricsys: "/products/BricsCad",
//   mesys: "/products/Mesys",
//   // grabert: "/#products/grabert",

//   // must match the <Route path> of the Engineering Automation page
//   cadCustomization: "/service/EngineeringAutomationPage",
//   talent: "/service/TalentAcquisition",
// };

// /** real pages (client-side navigation) vs. home-page anchors (browser handles) */
// function isPureRoute(href = "") {
//   return href.startsWith("/") && !href.startsWith("/#");
// }

// /** returns a click handler that uses the router for real pages (no full reload) */
// function useRouteClick() {
//   const navigate = useNavigate();
//   return (e, href) => {
//     if (!isPureRoute(href)) return; // "/#something" → default anchor behaviour
//     if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // allow open-in-new-tab
//     e.preventDefault();
//     navigate(href);
//   };
// }

// /* -------------------------------------------------------------------------- */
// /*  THEMES                                                                    */
// /* -------------------------------------------------------------------------- */
// const CARD_THEMES = {
//   ptc: {
//     border:
//       "border-emerald-500/35 bg-gradient-to-br from-[#0E1B1A] via-[#111827] to-[#0B1218] hover:border-emerald-400/80 hover:shadow-[0_18px_48px_rgba(16,185,129,0.22)]",
//     topBar: "bg-gradient-to-r from-emerald-400 via-green-400 to-teal-300",
//     tag: "text-emerald-400",
//     iconBox: "text-emerald-400 group-hover:border-emerald-400/60 group-hover:bg-emerald-500/15",
//     titleHover: "group-hover:text-emerald-400",
//     pill: "border-emerald-500/30 bg-emerald-500/10 text-emerald-200 group-hover:border-emerald-400/50",
//     pillLink: "hover:border-emerald-300 hover:bg-emerald-500/25 hover:text-white",
//     cta: "text-emerald-400",
//     lockup: "border-emerald-500/30 bg-[#091210]/90",
//     lockupLink: "hover:border-emerald-300/80 hover:shadow-[0_0_20px_rgba(16,185,129,0.35)]",
//     spot: "rgba(16,185,129,0.16)",
//     conic:
//       "conic-gradient(from 0deg, transparent 0deg, #10B981 70deg, transparent 140deg, #2DD4BF 230deg, transparent 300deg)",
//     glow: "bg-emerald-500/20",
//   },
//   cimatron: {
//     border:
//       "border-[#ED8B00]/35 bg-gradient-to-br from-[#1C0D10] via-[#111827] to-[#0B0E17] hover:border-[#ED8B00]/80 hover:shadow-[0_18px_48px_rgba(227,30,36,0.22)]",
//     topBar: "bg-gradient-to-r from-[#ED8B00] via-[#FF4D52] to-[#FF6B00]",
//     tag: "text-[#FF4D52]",
//     iconBox: "text-[#FF4D52] group-hover:border-[#ED8B00]/60 group-hover:bg-[#ED8B00]/15",
//     titleHover: "group-hover:text-[#FF4D52]",
//     pill: "border-[#ED8B00]/30 bg-[#ED8B00]/10 text-red-200 group-hover:border-[#ED8B00]/55",
//     pillLink: "hover:border-[#FF4D52] hover:bg-[#ED8B00]/25 hover:text-white",
//     cta: "text-[#FF4D52]",
//     lockup: "border-[#ED8B00]/30 bg-[#160A0C]/90",
//     lockupLink: "hover:border-[#FF4D52]/80 hover:shadow-[0_0_20px_rgba(227,30,36,0.35)]",
//     spot: "rgba(227,30,36,0.16)",
//     conic:
//       "conic-gradient(from 0deg, transparent 0deg, #ED8B00 70deg, transparent 140deg, #FF6B00 230deg, transparent 300deg)",
//     glow: "bg-[#ED8B00]/20",
//   },
//   altair: {
//     border:
//       "border-[#0088CE]/35 bg-gradient-to-br from-[#0B1724] via-[#111827] to-[#090F1A] hover:border-[#0088CE]/80 hover:shadow-[0_18px_48px_rgba(0,136,206,0.22)]",
//     topBar: "bg-gradient-to-r from-[#0088CE] via-[#38BDF8] to-[#00D2FF]",
//     tag: "text-[#38BDF8]",
//     iconBox: "text-[#38BDF8] group-hover:border-[#0088CE]/60 group-hover:bg-[#0088CE]/15",
//     titleHover: "group-hover:text-[#38BDF8]",
//     pill: "border-[#0088CE]/30 bg-[#0088CE]/10 text-sky-200 group-hover:border-[#0088CE]/55",
//     pillLink: "hover:border-[#38BDF8] hover:bg-[#0088CE]/25 hover:text-white",
//     cta: "text-[#38BDF8]",
//     lockup: "border-[#0088CE]/30 bg-[#09131E]/90",
//     lockupLink: "hover:border-[#38BDF8]/80 hover:shadow-[0_0_20px_rgba(56,189,248,0.35)]",
//     spot: "rgba(0,136,206,0.18)",
//     conic:
//       "conic-gradient(from 0deg, transparent 0deg, #0088CE 70deg, transparent 140deg, #00D2FF 230deg, transparent 300deg)",
//     glow: "bg-[#0088CE]/20",
//   },
//   cyan: {
//     border:
//       "border-white/10 bg-[#111827]/75 hover:border-[#00D2FF]/70 hover:bg-[#111827] hover:shadow-[0_16px_45px_rgba(0,210,255,0.18)]",
//     topBar: "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00]",
//     tag: "text-[#00D2FF]",
//     iconBox: "text-[#00D2FF] group-hover:border-[#00D2FF]/50 group-hover:bg-[#00D2FF]/15",
//     titleHover: "group-hover:text-[#00D2FF]",
//     pill: "border-white/10 bg-[#090D16]/80 text-slate-300 group-hover:border-[#00D2FF]/35 group-hover:text-cyan-200",
//     pillLink: "hover:border-[#00D2FF] hover:bg-[#00D2FF]/15 hover:text-white",
//     cta: "text-[#00D2FF]",
//     lockup: "border-[#00D2FF]/25 bg-[#09111E]/90",
//     lockupLink: "hover:border-[#00D2FF]/80 hover:shadow-[0_0_20px_rgba(0,210,255,0.35)]",
//     spot: "rgba(0,210,255,0.15)",
//     conic:
//       "conic-gradient(from 0deg, transparent 0deg, #00D2FF 70deg, transparent 140deg, #FF6B00 230deg, transparent 300deg)",
//     glow: "bg-[#00D2FF]/20",
//   },
// };

// /* themes for the two "technology portfolio" strips */
// const PORTFOLIO_THEMES = {
//   ptc: {
//     wrap: "border-emerald-500/25 shadow-[0_0_40px_rgba(16,185,129,0.06)]",
//     orb: "bg-emerald-500/10",
//     label: "text-emerald-400",
//     cta: "hover:text-emerald-400",
//     tile: "border-emerald-500/20 bg-[#0D161A]/85 hover:border-emerald-400/70 hover:bg-[#101F1D] hover:shadow-[0_12px_30px_rgba(16,185,129,0.2)]",
//     bar: "from-emerald-400 via-green-400 to-teal-300",
//     role: "group-hover:text-emerald-300",
//     name: "group-hover:text-emerald-300",
//     spot: "rgba(16,185,129,0.16)",
//   },
//   cimatron: {
//     wrap: "border-[#ED8B00]/25 shadow-[0_0_40px_rgba(227,30,36,0.07)]",
//     orb: "bg-[#ED8B00]/10",
//     label: "text-[#FF4D52]",
//     cta: "hover:text-[#FF4D52]",
//     tile: "border-[#ED8B00]/20 bg-[#150C0E]/85 hover:border-[#ED8B00]/70 hover:bg-[#1D0E11] hover:shadow-[0_12px_30px_rgba(227,30,36,0.22)]",
//     bar: "from-[#ED8B00] via-[#FF4D52] to-[#FF6B00]",
//     role: "group-hover:text-red-300",
//     name: "group-hover:text-[#FF4D52]",
//     spot: "rgba(227,30,36,0.16)",
//   },
// };

// /* -------------------------------------------------------------------------- */
// /*  DATA                                                                      */
// /* -------------------------------------------------------------------------- */
// const METRICS = [
//   { label: "Satisfied Customers", count: 650, suffix: "+", accent: "text-[#00D2FF]" },
//   { label: "Years of Operation", count: 9, suffix: "+", accent: "text-[#FF6B00]" },
//   { label: "Engineering & Growth Team", count: 40, suffix: "+", accent: "text-[#00D2FF]" },
//   { label: "Focus Areas", words: ["CAD", "PLM"], accent: "text-white" },
// ];

// const PTC_BRAND_LOGOS = [
//   { name: "PTC", src: ptcLogo, role: "Enterprise Partner Ecosystem", href: ROUTES.ptc },
//   { name: "Creo", src: creoLogo, role: "3D Parametric CAD", href: ROUTES.ptcCreo },
//   { name: "Windchill", src: windchillLogo, role: "Enterprise PLM", href: ROUTES.ptcWindchill },
//   { name: "Arbortext", src: arbortextLogo, role: "Technical Publications", href: ROUTES.ptcArbortext },
//   { name: "Vuforia", src: vuforiaLogo, role: "Industrial AR", href: ROUTES.ptcVuforia },
// ];

// /* Cimatron items mirror the Navbar's Cimatron menu */
// const CIMATRON_PORTFOLIO = [
//   { name: "Cimatron", src: cimatronFullLogo, role: "Tooling, Mold & CAM Suite", href: ROUTES.cimatron },
//   { name: "Mold Design", iconOnly: cimatronIcon, role: "Parting lines & mold bases", href: ROUTES.cimatronMold },
//   { name: "Press Tool", iconOnly: cimatronIcon, role: "Progressive & transfer dies", href: ROUTES.cimatronPress },
//   { name: "CAM", iconOnly: cimatronIcon, role: "2.5 to 5-axis machining", href: ROUTES.cimatronCam },
//   { name: "Electrode", iconOnly: cimatronIcon, role: "Automated EDM electrodes", href: ROUTES.cimatronElectrode },
// ];

// const COMMON_PARTNER_SHOWCASE = [
//   { id: "ptc-icon-card", label: "PTC", sublabel: "Digital Thread & CAD", iconOnly: ptcIcon, href: ROUTES.ptc, theme: "ptc", from: "left" },
//   { id: "cimatron-logo-card", label: "Cimatron", sublabel: "Mold · Die · CAM", logoWithName: cimatronFullLogo, href: ROUTES.cimatron, theme: "cimatron", from: "bottom" },
//   { id: "altair-logo-card", label: "Altair", sublabel: "CAE & Simulation", logoWithName: altairLogo, href: ROUTES.altair, theme: "altair", from: "bottom" },
//   { id: "bricscad-icon-card", label: "BricsCAD", sublabel: "DWG CAD Platform", iconOnly: bricsCadIcon, href: ROUTES.bricsys, theme: "cyan", from: "bottom" },
//   // { id: "graebert-logo-card", label: "Graebert", sublabel: "CAD Suite Logo", logoWithName: graebertLogo, href: ROUTES.grabert, theme: "altair", from: "right" },
//   // { id: "ares-icon-card", label: "ARES", sublabel: "Drafting Icon", iconOnly: aresIcon, href: ROUTES.grabert, theme: "cyan", from: "right" },
// ];

// /* the CAE / DWG products shown inside the "Altair, Bricsys, MESYS" card */
// const CAE_PARTNER_LINKS = [
//   { name: "Altair", logo: altairLogo, href: ROUTES.altair, kind: "logo" },
//   { name: "BricsCAD", logo: bricsCadIcon, href: ROUTES.bricsys, kind: "icon" },
//   { name: "MESYS", href: ROUTES.mesys, kind: "text" }, // no logo file yet → gauge icon
//   // { name: "Grabert", logo: graebertLogo, href: ROUTES.grabert, kind: "logo" },
// ];

// const BENTO_ITEMS = [
//   {
//     id: "ptc-cad-plm", span: "md:col-span-7", from: "left", theme: "ptc", tag: "// PTC ECOSYSTEM",
//     title: "PTC CAD, Simulation & Digital Thread",
//     description:
//       "Consultative top-down design and lifecycle workflows with PTC Creo, Mathcad, Windchill, Arbortext, and Vuforia—plus SLM, ALM, and PLM.",
//     pills: ["PTC Creo", "Windchill PLM", "Mathcad", "Vuforia AR"],
//     href: ROUTES.ptc, icon: Box, headerIconOnly: ptcIcon, headerIconName: "PTC",
//   },
//   {
//     id: "cimatron-tooling", span: "md:col-span-5", from: "right", theme: "cimatron", tag: "// TOOLING & CAM",
//     title: "Cimatron Mold, Die & CAM",
//     description:
//       "Streamlined mold design, press tools, EDM electrodes, and multi-axis CAM machining built for toolmakers.",
//     pills: ["Mold Design", "Press Tool", "CAM", "Electrode"],
//     href: ROUTES.cimatron, icon: Layers, headerLogoWithName: cimatronFullLogo, headerLogoAlt: "Cimatron Logo",
//   },
//   {
//     id: "cad-customization", span: "md:col-span-4", from: "left", theme: "cyan", tag: "// CAD AUTOMATION",
//     title: "CAD Automation & Customization",
//     description:
//       "We automate models, drawings and repetitive tasks across all the CAD software we offer, with our deepest expertise in PTC Creo and Cimatron.",
//     pills: ["PTC Creo", "Cimatron", "All CAD Software"],
//     href: ROUTES.cadCustomization, icon: Code2,
//     headerLogos: [
//       { src: ptcLogo, alt: "PTC Logo", name: "PTC" },
//       { src: cimatronFullLogo, alt: "Cimatron Logo", name: "Cimatron" },
//     ],
//   },
//   {
//     /* multi-product card: every logo and every badge is its own link */
//     id: "cae-cad-partners", span: "md:col-span-4", from: "bottom", theme: "altair", tag: "// CAE & DWG CAD",
//     title: "Altair, Bricsys, MESYS",
//     // title: "Altair, Bricsys, MESYS & Grabert",
//     description:
//       "Multiphysics simulation, machine element calculations, and DWG/3D design tools for diverse engineering teams.",
//     pills: [
//       { label: "Altair", href: ROUTES.altair },
//       { label: "BricsCAD", href: ROUTES.bricsys },
//       { label: "MESYS", href: ROUTES.mesys },
//       // { label: "Grabert", href: ROUTES.grabert },
//     ],
//     href: ROUTES.altair, icon: Activity,
//     partnerLinks: CAE_PARTNER_LINKS,
//   },
//   {
//     id: "talent-gov", span: "md:col-span-4", from: "right", theme: "cyan", tag: "// TALENT & PUBLIC SECTOR",
//     title: "Talent Acquisition & Smart Governance",
//     description:
//       "Recruitment, contract staffing, corporate training, plus E-Governance and Smart Cities solutions.",
//     pills: ["Corporate Training", "Staffing", "Smart Cities"],
//     href: ROUTES.talent, icon: Landmark,
//   },
// ];

// /* -------------------------------------------------------------------------- */
// /*  HELPERS                                                                   */
// /* -------------------------------------------------------------------------- */
// function getDirectionalInitial(direction) {
//   if (direction === "left") return { opacity: 0, x: -42, y: 12 };
//   if (direction === "right") return { opacity: 0, x: 42, y: 12 };
//   return { opacity: 0, x: 0, y: 36 };
// }

// function Counter({ to, suffix = "", duration = 1.8 }) {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, amount: 0.6 });
//   const [val, setVal] = useState(0);
//   useEffect(() => {
//     if (!inView) return;
//     const c = animate(0, to, { duration, ease: "easeOut", onUpdate: (v) => setVal(Math.round(v)) });
//     return () => c.stop();
//   }, [inView, to, duration]);
//   return (
//     <span ref={ref}>
//       {val.toLocaleString("en-IN")}
//       {suffix}
//     </span>
//   );
// }

// /** mouse-follow spotlight */
// function useSpotlight(color) {
//   const mx = useMotionValue(-300);
//   const my = useMotionValue(-300);
//   const background = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, ${color}, transparent 70%)`;
//   const onMove = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     mx.set(e.clientX - r.left);
//     my.set(e.clientY - r.top);
//   };
//   return { background, onMove };
// }

// function SpotLayer({ background }) {
//   return (
//     <motion.div
//       aria-hidden="true"
//       style={{ background }}
//       className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
//     />
//   );
// }

// /* Focus-areas metric: words cycle highlight */
// function FocusWords({ words, reduce }) {
//   const [i, setI] = useState(0);
//   useEffect(() => {
//     if (reduce) return;
//     const t = setInterval(() => setI((p) => (p + 1) % words.length), 1400);
//     return () => clearInterval(t);
//   }, [words.length, reduce]);
//   return (
//     <span className="inline-flex flex-wrap items-center gap-x-2">
//       {words.map((w, idx) => (
//         <React.Fragment key={w}>
//           <span
//             className={`transition-all duration-300 ${
//               idx === i
//                 ? "bg-gradient-to-r from-[#00D2FF] to-[#FF6B00] bg-clip-text text-transparent"
//                 : "text-white"
//             }`}
//           >
//             {w}
//           </span>
//           {idx < words.length - 1 && <span className="text-slate-500">·</span>}
//         </React.Fragment>
//       ))}
//     </span>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  PARTNER TILE                                                              */
// /* -------------------------------------------------------------------------- */
// function PartnerTile({ partner, idx, reduce }) {
//   const ct = CARD_THEMES[partner.theme] || CARD_THEMES.cyan;
//   const { background, onMove } = useSpotlight(ct.spot);
//   const go = useRouteClick();

//   return (
//     <motion.a
//       href={partner.href}
//       onClick={(e) => go(e, partner.href)}
//       onMouseMove={onMove}
//       initial={getDirectionalInitial(partner.from)}
//       whileInView={{ opacity: 1, x: 0, y: 0 }}
//       viewport={{ once: true, amount: 0.2 }}
//       transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
//       whileHover={reduce ? undefined : { y: -6, scale: 1.03 }}
//       className={`group relative flex min-h-[150px] flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border px-4 py-5 text-center transition-all duration-300 ${ct.border}`}
//     >
//       <SpotLayer background={background} />
//       <span className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${ct.topBar}`} />

//       <motion.div
//         animate={reduce ? undefined : { y: [0, -4, 0] }}
//         transition={{ duration: 3.6 + (idx % 3) * 0.5, repeat: Infinity, ease: "easeInOut", delay: idx * 0.25 }}
//         className="relative flex h-14 w-full items-center justify-center"
//       >
//         {partner.logoWithName ? (
//           <BrandLogo
//             src={partner.logoWithName}
//             alt={`${partner.label} logo`}
//             fallbackText={partner.label}
//             className="h-auto max-h-10 w-auto max-w-[150px] object-contain transition-transform duration-300 group-hover:scale-105"
//           />
//         ) : (
//           <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl ring-1 ring-white/10 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110">
//             <BrandLogo
//               src={partner.iconOnly}
//               alt={`${partner.label} icon`}
//               fallbackText={partner.label}
//               className="h-full w-full object-cover"
//             />
//           </span>
//         )}
//       </motion.div>

//       <div className="relative">
//         <div className={`font-display text-sm font-bold text-white transition-colors ${ct.titleHover}`}>{partner.label}</div>
//         <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">{partner.sublabel}</div>
//       </div>
//     </motion.a>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  PORTFOLIO STRIP (used for PTC and Cimatron)                               */
// /* -------------------------------------------------------------------------- */
// function PortfolioTile({ item, idx, themeKey, reduce }) {
//   const pt = PORTFOLIO_THEMES[themeKey];
//   const { background, onMove } = useSpotlight(pt.spot);
//   const go = useRouteClick();

//   return (
//     <motion.a
//       href={item.href}
//       onClick={(e) => go(e, item.href)}
//       onMouseMove={onMove}
//       initial={{ opacity: 0, y: 30, scale: 0.95 }}
//       whileInView={{ opacity: 1, y: 0, scale: 1 }}
//       viewport={{ once: true, amount: 0.2 }}
//       transition={{ duration: 0.45, delay: idx * 0.07, ease: "easeOut" }}
//       whileHover={reduce ? undefined : { y: -6 }}
//       className={`group relative flex flex-col items-center justify-center overflow-hidden rounded-xl border px-4 py-6 text-center transition-all duration-300 ${pt.tile}`}
//     >
//       <SpotLayer background={background} />
//       <span className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 group-hover:scale-x-100 ${pt.bar}`} />

//       {item.iconOnly ? (
//         <div className="relative flex h-14 flex-col items-center justify-center sm:h-16">
//           <BrandLogo
//             src={item.iconOnly}
//             alt={`${item.name} icon`}
//             fallbackText={item.name}
//             className="h-10 w-10 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125 sm:h-12 sm:w-12"
//           />
//         </div>
//       ) : (
//         <div className="relative flex h-14 items-center justify-center sm:h-16">
//           <BrandLogo
//             src={item.src}
//             alt={`${item.name} logo`}
//             fallbackText={item.name}
//             className="h-auto max-h-12 w-auto max-w-[190px] object-contain transition-transform duration-300 group-hover:scale-105"
//           />
//         </div>
//       )}

//       {item.iconOnly && (
//         <span className={`relative mt-2 font-display text-sm font-bold text-white transition-colors ${pt.name}`}>
//           {item.name}
//         </span>
//       )}
//       <span className={`relative mt-2 font-mono text-[10px] uppercase tracking-wider text-slate-400 transition-colors ${pt.role}`}>
//         {item.role}
//       </span>
//     </motion.a>
//   );
// }

// function PortfolioStrip({ id, themeKey, headerIcon, headerFallback, label, ctaLabel, ctaHref, items, fromX, reduce }) {
//   const pt = PORTFOLIO_THEMES[themeKey];
//   return (
//     <motion.div
//       id={id}
//       initial={{ opacity: 0, x: fromX }}
//       whileInView={{ opacity: 1, x: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{ duration: 0.55, ease: "easeOut" }}
//       className={`relative mt-8 scroll-mt-32 overflow-hidden rounded-2xl border bg-[#090D16]/90 p-5 sm:p-6 ${pt.wrap}`}
//     >
//       <div className={`pointer-events-none absolute -top-24 right-1/4 h-56 w-56 rounded-full blur-3xl ${pt.orb}`} />

//       <div className="relative mb-4 flex flex-wrap items-center justify-between gap-2">
//         <div className="flex items-center gap-2.5">
//           <BrandLogo src={headerIcon} alt={`${headerFallback} icon`} fallbackText={headerFallback} className="h-6 w-6 rounded" />
//           <span className={`font-mono text-[11px] uppercase tracking-[0.18em] ${pt.label}`}>{label}</span>
//         </div>
//         <a
//           href={ctaHref}
//           target="_blank"
//           rel="noreferrer"
//           className={`inline-flex items-center gap-1 font-mono text-[11px] text-slate-400 transition-colors ${pt.cta}`}
//         >
//           <span>{ctaLabel}</span>
//           <ExternalLink className="h-3 w-3" />
//         </a>
//       </div>

//       <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
//         {items.map((item, idx) => (
//           <PortfolioTile key={item.name} item={item} idx={idx} themeKey={themeKey} reduce={reduce} />
//         ))}
//       </div>
//     </motion.div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  CAE PARTNER LOCKUP (logo / icon / text chip – each one is a link)         */
// /* -------------------------------------------------------------------------- */
// function PartnerLockup({ p, theme, go }) {
//   return (
//     <a
//       href={p.href}
//       onClick={(e) => go(e, p.href)}
//       aria-label={`Open ${p.name}`}
//       className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.04] ${theme.lockup} ${theme.lockupLink}`}
//     >
//       {p.kind === "logo" && (
//         <BrandLogo src={p.logo} alt={`${p.name} logo`} fallbackText={p.name} className="h-6 w-auto max-w-[96px]" />
//       )}
//       {p.kind === "icon" && (
//         <>
//           <BrandLogo src={p.logo} alt={`${p.name} icon`} fallbackText={p.name} className="h-6 w-6 shrink-0" />
//           <span className="font-display text-xs font-bold text-white">{p.name}</span>
//         </>
//       )}
//       {p.kind === "text" && (
//         <>
//           <Gauge className="h-5 w-5 shrink-0 text-[#38BDF8]" />
//           <span className="font-display text-xs font-bold text-white">{p.name}</span>
//         </>
//       )}
//     </a>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  BENTO CARD                                                                */
// /* -------------------------------------------------------------------------- */
// function BentoCard({ card, index, reduce }) {
//   const Icon = card.icon;
//   const theme = CARD_THEMES[card.theme] || CARD_THEMES.cyan;
//   const { background, onMove } = useSpotlight(theme.spot);
//   const go = useRouteClick();

//   // A card that contains its own links can't itself be an <a> (no nested anchors)
//   const isMulti = Boolean(card.partnerLinks);
//   const Root = isMulti ? motion.div : motion.a;
//   const rootProps = isMulti ? {} : { href: card.href, onClick: (e) => go(e, card.href) };

//   return (
//     <Root
//       {...rootProps}
//       onMouseMove={onMove}
//       initial={getDirectionalInitial(card.from)}
//       whileInView={{ opacity: 1, x: 0, y: 0 }}
//       viewport={{ once: true, amount: 0.2 }}
//       transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
//       whileHover={reduce ? undefined : { y: -8 }}
//       className={`group relative flex rounded-2xl p-[1.5px] ${card.span}`}
//     >
//       {/* rotating conic border (hover) */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
//         {!reduce && (
//           <motion.div
//             aria-hidden="true"
//             animate={{ rotate: 360 }}
//             transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
//             className="absolute -inset-[80%] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
//             style={{ backgroundImage: theme.conic }}
//           />
//         )}
//       </div>

//       <div
//         className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[15px] border p-6 transition-all duration-300 sm:p-7 ${theme.border}`}
//       >
//         <SpotLayer background={background} />
//         <span className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${theme.topBar}`} />
//         <span className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${theme.glow}`} />

//         {!reduce && (
//           <motion.div
//             aria-hidden="true"
//             animate={{ x: ["-100%", "250%"] }}
//             transition={{ duration: 6.5, repeat: Infinity, repeatDelay: 3 + index, ease: "easeInOut" }}
//             className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.035] to-transparent"
//           />
//         )}

//         <div className="relative">
//           <div className="flex items-center justify-between gap-3">
//             <span className={`font-mono text-[11px] uppercase tracking-widest ${theme.tag}`}>{card.tag}</span>
//             <div className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#090D16] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 ${theme.iconBox}`}>
//               <Icon className="h-5 w-5" />
//             </div>
//           </div>

//           {/* multi-product logos (each is a link) */}
//           {isMulti && (
//             <div className="mt-4 flex flex-wrap items-center gap-2">
//               {card.partnerLinks.map((p) => (
//                 <PartnerLockup key={p.name} p={p} theme={theme} go={go} />
//               ))}
//             </div>
//           )}

//           {!isMulti &&
//             (card.headerIconOnly || card.headerLogoWithName || (card.headerLogos && card.headerLogos.length > 0)) && (
//               <div className="mt-4 flex flex-wrap items-center gap-2.5">
//                 {card.headerLogos &&
//                   card.headerLogos.map((logoItem) => (
//                     <div key={logoItem.name} className={`inline-flex h-10 items-center rounded-lg border px-3 transition-transform duration-300 group-hover:scale-[1.04] ${theme.lockup}`}>
//                       <BrandLogo src={logoItem.src} alt={logoItem.alt} fallbackText={logoItem.name} className="h-7 w-auto max-w-[120px]" />
//                     </div>
//                   ))}

//                 {card.headerLogoWithName && (
//                   <div className={`inline-flex h-11 items-center rounded-lg border px-3.5 transition-transform duration-300 group-hover:scale-[1.04] ${theme.lockup}`}>
//                     <BrandLogo src={card.headerLogoWithName} alt={card.headerLogoAlt || card.title} fallbackText={card.title} className="h-8 w-auto max-w-[165px]" />
//                   </div>
//                 )}

//                 {card.headerIconOnly && (
//                   <div className={`inline-flex h-11 items-center gap-2.5 rounded-lg border px-3.5 transition-transform duration-300 group-hover:scale-[1.04] ${theme.lockup}`}>
//                     <BrandLogo src={card.headerIconOnly} alt={`${card.headerIconName} icon`} fallbackText={card.headerIconName} className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" />
//                     <span className="font-display text-xs font-bold text-white">{card.headerIconName}</span>
//                   </div>
//                 )}
//               </div>
//             )}

//           <h3 className={`mt-4 font-display text-xl font-bold text-white transition-colors duration-200 sm:text-2xl ${theme.titleHover}`}>
//             {card.title}
//           </h3>
//           <p className="mt-2.5 text-sm leading-relaxed text-slate-400 transition-colors group-hover:text-slate-300">
//             {card.description}
//           </p>
//         </div>

//         <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
//           <div className="flex flex-wrap gap-1.5">
//             {card.pills.map((pill, i) => {
//               const p = typeof pill === "string" ? { label: pill } : pill;
//               const badge = (
//                 <Badge
//                   variant="outline"
//                   className={`font-mono text-[11px] transition-all duration-200 group-hover:-translate-y-0.5 ${theme.pill} ${
//                     p.href ? `cursor-pointer ${theme.pillLink}` : ""
//                   }`}
//                 >
//                   {p.label}
//                 </Badge>
//               );
//               return (
//                 <motion.span
//                   key={p.label}
//                   initial={{ opacity: 0, scale: 0.85 }}
//                   whileInView={{ opacity: 1, scale: 1 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: 0.3 + i * 0.07, type: "spring", stiffness: 260, damping: 18 }}
//                 >
//                   {p.href ? (
//                     <a href={p.href} onClick={(e) => go(e, p.href)} aria-label={`Open ${p.label}`}>
//                       {badge}
//                     </a>
//                   ) : (
//                     badge
//                   )}
//                 </motion.span>
//               );
//             })}
//           </div>

//           {isMulti ? (
//             <a
//               href={card.href}
//               onClick={(e) => go(e, card.href)}
//               className={`inline-flex items-center gap-1 text-xs font-semibold ${theme.cta}`}
//             >
//               Explore
//               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" />
//             </a>
//           ) : (
//             <span className={`inline-flex items-center gap-1 text-xs font-semibold ${theme.cta}`}>
//               Explore
//               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" />
//             </span>
//           )}
//         </div>
//       </div>
//     </Root>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  SECTION                                                                   */
// /* -------------------------------------------------------------------------- */
// const HEADING = "Platforms, Automation & Services Built for Scale".split(" ");

// export default function MetricsAndBentoSection() {
//   const reduce = useReducedMotion();
//   const sectionRef = useRef(null);
//   const headingRef = useRef(null);
//   const headingIn = useInView(headingRef, { once: true, amount: 0.3 });

//   // gentle parallax for background orbs
//   const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
//   const orbY = useTransform(scrollYProgress, [0, 1], [-60, 140]);
//   const orbY2 = useTransform(scrollYProgress, [0, 1], [120, -80]);
//   const lineScale = useSpring(useTransform(scrollYProgress, [0.05, 0.45], [0, 1]), { stiffness: 100, damping: 26 });

//   return (
//     <section
//       ref={sectionRef}
//       id="solutions-bento"
//       className="relative overflow-hidden border-b border-white/10 bg-[#0B101D] py-20 text-slate-100 md:py-28"
//     >
//       {/* background: faint grid + parallax orbs */}
//       <div
//         className="pointer-events-none absolute inset-0 opacity-[0.05]"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
//           backgroundSize: "56px 56px",
//           maskImage: "radial-gradient(ellipse at 50% 15%, black 15%, transparent 65%)",
//           WebkitMaskImage: "radial-gradient(ellipse at 50% 15%, black 15%, transparent 65%)",
//         }}
//       />
//       <motion.div style={{ y: reduce ? 0 : orbY }} className="pointer-events-none absolute left-1/2 top-12 -translate-x-1/2">
//         <motion.div
//           animate={reduce ? undefined : { x: [0, 45, 0] }}
//           transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
//           className="h-80 w-80 rounded-full bg-[#00D2FF]/10 blur-3xl"
//         />
//       </motion.div>
//       <motion.div style={{ y: reduce ? 0 : orbY2 }} className="pointer-events-none absolute -right-16 top-1/2">
//         <div className="h-80 w-80 rounded-full bg-[#FF6B00]/10 blur-3xl" />
//       </motion.div>

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {/* ---------------- METRICS ---------------- */}
//         <div className="relative grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90 lg:grid-cols-4">
//           <motion.span
//             aria-hidden="true"
//             style={{ scaleX: reduce ? 1 : lineScale }}
//             className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-gradient-to-r from-[#00D2FF] via-emerald-400 to-[#FF6B00]"
//           />
//           {METRICS.map((item, idx) => {
//             const dir = idx % 2 === 0 ? "left" : "right";
//             return (
//               <motion.div
//                 key={item.label}
//                 initial={getDirectionalInitial(dir)}
//                 whileInView={{ opacity: 1, x: 0, y: 0 }}
//                 viewport={{ once: true, amount: 0.25 }}
//                 transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
//                 whileHover={reduce ? undefined : { y: -3 }}
//                 className="group relative border-b border-white/10 p-6 transition-all duration-300 hover:bg-white/[0.04] sm:p-8 lg:border-b-0 lg:border-r last:border-r-0"
//               >
//                 <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#00D2FF] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
//                 <div
//                   className={`font-display text-3xl font-bold transition-transform duration-300 group-hover:origin-left group-hover:scale-105 sm:text-4xl ${item.accent}`}
//                 >
//                   {item.words ? <FocusWords words={item.words} reduce={reduce} /> : <Counter to={item.count} suffix={item.suffix} />}
//                 </div>
//                 <div className="mt-1.5 font-mono text-xs uppercase tracking-wider text-slate-400 transition-colors group-hover:text-slate-200">
//                   {item.label}
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* ---------------- PARTNER SUITE ---------------- */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.15 }}
//           transition={{ duration: 0.55, ease: "easeOut" }}
//           className="relative mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90 p-5 shadow-[0_0_40px_rgba(0,210,255,0.06)] sm:p-6"
//         >
//           <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
//             <div className="flex items-center gap-2">
//               <span className="relative flex h-2 w-2">
//                 {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00D2FF]/70" />}
//                 <span className="relative h-2 w-2 rounded-full bg-[#00D2FF] shadow-[0_0_10px_rgba(0,210,255,0.85)]" />
//               </span>
//               <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00D2FF]">
//                 // ENGINEERING &amp; CAD PARTNER SUITE
//               </span>
//             </div>
//             <span className="font-mono text-[11px] text-slate-400">
//               {COMMON_PARTNER_SHOWCASE.length} partner platforms
//             </span>
//           </div>

//           <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
//             {COMMON_PARTNER_SHOWCASE.map((partner, idx) => (
//               <PartnerTile key={partner.id} partner={partner} idx={idx} reduce={reduce} />
//             ))}
//           </div>
//         </motion.div>

//         {/* ---------------- PTC PORTFOLIO ---------------- */}
//         <PortfolioStrip
//           themeKey="ptc"
//           id="ptc-portfolio"
//           headerIcon={ptcIcon}
//           headerFallback="PTC"
//           label="// PTC TECHNOLOGY PORTFOLIO"
//           ctaLabel="PTC Brand Guidelines"
//           ctaHref="https://www.ptc.com/en/brand-guide/downloads"
//           items={PTC_BRAND_LOGOS}
//           fromX={-36}
//           reduce={reduce}
//         />

//         {/* ---------------- CIMATRON PORTFOLIO ---------------- */}
//         <PortfolioStrip
//           themeKey="cimatron"
//           id="cimatron-portfolio"
//           headerIcon={cimatronIcon}
//           headerFallback="Cimatron"
//           label="// CIMATRON TECHNOLOGY PORTFOLIO"
//           ctaLabel="Cimatron Official Site"
//           ctaHref="https://www.cimatron.com/"
//           items={CIMATRON_PORTFOLIO}
//           fromX={36}
//           reduce={reduce}
//         />

//         {/* ---------------- HEADING ---------------- */}
//         <div className="mt-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
//           <div>
//             <motion.span
//               initial={{ opacity: 0, x: -16 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true, amount: 0.5 }}
//               transition={{ duration: 0.45 }}
//               className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]"
//             >
//               // EXTENDED ARM IN ENGINEERING
//             </motion.span>
//             <h2 ref={headingRef} className="mt-3 flex flex-wrap gap-x-[0.3em] font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
//               {HEADING.map((w, i) => (
//                 <span key={i} className="inline-block overflow-hidden pb-1">
//                   <motion.span
//                     initial={{ y: reduce ? 0 : "110%" }}
//                     animate={{ y: headingIn || reduce ? 0 : "110%" }}
//                     transition={{ duration: 0.55, delay: 0.05 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
//                     className={`inline-block ${
//                       i >= HEADING.length - 3
//                         ? "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent"
//                         : ""
//                     }`}
//                   >
//                     {w}
//                   </motion.span>
//                 </span>
//               ))}
//             </h2>
//           </div>
//           <motion.p
//             initial={{ opacity: 0, y: 18 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.4 }}
//             transition={{ duration: 0.5, delay: 0.25 }}
//             className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base"
//           >
//             We understand engineering challenges, strengthen team capabilities, and deliver tailored workflows across
//             design, tooling, and enterprise IT.
//           </motion.p>
//         </div>

//         {/* ---------------- BENTO GRID ---------------- */}
//         <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
//           {BENTO_ITEMS.map((card, index) => (
//             <BentoCard key={card.id} card={card} index={index} reduce={reduce} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, animate, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight, Box, Calculator, Code2, ExternalLink, Eye, Gauge, Landmark, Bot,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

import ptcIcon from "@/assets/logo/common/ptc icon.png";
import cimatronLogo from "@/assets/logo/common/Cimatron_Logo.png";
import altairLogo from "@/assets/logo/common/Altair.png";
import bricsCadIcon from "@/assets/logo/common/Brics Cad icon without name.png";

import ptcLogo from "@/assets/logo/ptc/ptc.png";
import creoLogo from "@/assets/logo/ptc/creo.png";
import windchillLogo from "@/assets/logo/ptc/windchill.png";
import arbortextLogo from "@/assets/logo/ptc/arbortext_CMYK_KO-gr.png";
import codebeamerLogo from "@/assets/logo/ptc/codebeamer.png";

/* custom tooling icons, drawn on a 48px grid */
const toolIcon = (d) =>
  function ToolIcon(props) {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        <path d={d} />
      </svg>
    );
  };

// two mold halves, sprue and part cavity
const MoldIcon = toolIcon("M6 8h15v6h6V8h15v14H6zM6 27h12v5q6 5 12 0v-5h12v13H6zM24 3v11M12 15h.01M36 15h.01");
// punch plate, shaped punches, strip and die block
const PressIcon = toolIcon("M8 5h32v7H8zM14 12v13l5-4v-9M29 12v12h6V12M4 30h40M8 36h9v7H8zM23 36h17v7H23z");
// ball-nose cutter following a 3D surface
const CamIcon = toolIcon("M17 4h14v8H17zM19 12v14a5 5 0 0 0 10 0V12M19 17l10 5M19 24l10 5M4 40c8-10 14 6 22-1s12-6 18-3");
// electrode in holder, sparking against the workpiece
const ElectrodeIcon = toolIcon("M12 4h24v8H12zM18 12v8l3 8h6l3-8v-8M24 31v5M16 31l-4 4M32 31l4 4M6 38h12q6 7 12 0h12v6H6z");

const PORTFOLIOS = [
  {
    id: "ptc-portfolio",
    title: "PTC Technology Portfolio",
    color: "#40AA1D",
    logo: ptcIcon,
    link: ["PTC Brand Guidelines", "https://www.ptc.com/en/brand-guide/downloads"],
    items: [
      { name: "PTC", src: ptcLogo, role: "Enterprise Partner Ecosystem", href: "/products/ptc" },
      { name: "Creo", src: creoLogo, role: "3D Parametric CAD", href: "/products/ptc#ptc-creo" },
      { name: "Windchill", src: windchillLogo, role: "Enterprise PLM", href: "/products/ptc#ptc-windchill" },
      { name: "Arbortext", src: arbortextLogo, role: "Technical Publications", href: "/products/ptc#ptc-arbortext" },
      { name: "Codebeamer", src: codebeamerLogo, role: "Application Lifecycle Management", href: "/products/ptc#ptc-codebeamer" },
    ],
  },
  {
    id: "cimatron-portfolio",
    title: "Cimatron Technology Portfolio",
    color: "#ED8B00",
    link: ["Cimatron Official Site", "https://www.cimatron.com/"],
    items: [
      { name: "Cimatron", src: cimatronLogo, role: "Tooling, Mold & CAM Suite", href: "/products/cimatron" },
      { name: "CAD", Icon: Box, role: "Hybrid solid & surface modeling", href: "/products/cimatron#cimatron-cad" },
      { name: "Mold Design", Icon: MoldIcon, role: "Parting lines & mold bases", href: "/products/cimatron#cimatron-mold" },
      { name: "Press Tool", Icon: PressIcon, role: "Progressive & transfer dies", href: "/products/cimatron#cimatron-press-tool" },
      { name: "CAM", Icon: CamIcon, role: "2.5 to 5-axis machining", href: "/products/cimatron#cimatron-cam" },
      { name: "Electrode", Icon: ElectrodeIcon, role: "Automated EDM electrodes", href: "/products/cimatron#cimatron-electrode" },
      { name: "DieQuote", Icon: Calculator, role: "Cloud die cost estimation", href: "/products/cimatron#cimatron-diequote" },
      { name: "Viewer", Icon: Eye, role: "Design & process review", href: "/products/cimatron#cimatron-viewer" },
    ],
  },
];

const METRICS = [
  { label: "Satisfied Customers", count: 650, color: "text-[#00D2FF]" },
  { label: "Years of Operation", count: 9, color: "text-[#FF6B00]" },
  { label: "Engineering & Growth Team", count: 40, color: "text-[#00D2FF]" },
  { label: "Focus Areas", text: "CAD · PLM · AI", color: "text-white" },
];

/* Each tile + the data shown when it is hovered. `color` drives the accent. */
const SUITE = [
  {
    pills: ["LLM Integration", "Computer Vision", "Agentic AI", "AI Engineering"],
    name: "GMMSPL AI Engineering",
    sub: "LLM · Vision · Agents",
    Icon: Bot,
    color: "#00D2FF",
    href: "/service/AIEngineering", // ← change this path to match your real route
    title: "AI that understands your data, talks to your customers & finishes the work",
    text: "LLM integration over your documents & data, computer vision for images and video, agentic workflows that call your CRM, ERP and other tools, and the engineering that keeps models reliable in production.",
  },
  {
    pills: ["PTC Creo", "Windchill PLM", "Mathcad", "Codebeamer ALM"],
    name: "PTC",
    sub: "CAD & Digital Thread",
    logo: ptcIcon,
    color: "#40AA1D",
    href: "/products/ptc",
    title: "PTC CAD, Simulation & Digital Thread",
    text: "Consultative top-down design and lifecycle workflows with PTC Creo, Mathcad, Windchill, Arbortext and Codebeamer, plus SLM, ALM and PLM.",
  },
  {
    pills: ["CAD", "Mold Design", "Press Tool", "CAM", "Electrode", "DieQuote", "Viewer"],
    name: "Cimatron",
    sub: "CAD · Mold · Die · CAM",
    logo: cimatronLogo,
    wide: true,
    color: "#ED8B00",
    href: "/products/cimatron",
    title: "Cimatron CAD, Mold, Die & CAM",
    text: "Hybrid CAD modeling, mold design, press tools, EDM electrodes, multi-axis CAM machining, cloud die cost estimation and native-data design review built for toolmakers.",
  },
  {
    pills: ["Multiphysics Simulation", "CAE"],
    name: "Altair",
    sub: "CAE & Simulation",
    logo: altairLogo,
    wide: true,
    color: "#38BDF8",
    href: "/products/altair",
    title: "Altair Simulation",
    text: "Multiphysics simulation for diverse engineering teams.",
  },
  {
    pills: ["DWG CAD", "3D Design"],
    name: "BricsCAD",
    sub: "DWG CAD Platform",
    logo: bricsCadIcon,
    color: "#00D2FF",
    href: "/products/BricsCad",
    title: "BricsCAD",
    text: "DWG and 3D design tools for diverse engineering teams.",
  },
  {
    pills: ["Machine Elements", "Calculations"],
    name: "MESYS",
    sub: "Machine Elements",
    Icon: Gauge,
    color: "#38BDF8",
    href: "/products/Mesys",
    title: "MESYS",
    text: "Machine element calculations for engineering design.",
  },
  
  {
    pills: ["Model Automation", "Drawing Automation", "All CAD Applications"],
    name: "Automation",
    sub: "CAD Customization",
    Icon: Code2,
    color: "#00D2FF",
    href: "/service/EngineeringAutomationPage",
    title: "CAD Automation & Customization",
    text: "We customize and automate models, drawings and repetitive tasks in all CAD applications.",
  },
  {
    pills: ["Recruitment", "Contract Staffing", "Corporate Training"],
    name: "Talent",
    sub: "Staffing & Training",
    Icon: Landmark,
    color: "#FF6B00",
    href: "/service/TalentAcquisition",
    title: "Talent Acquisition",
    text: "Recruitment, contract staffing and corporate training.",
  },
];

function Counter({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.8,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>{value}+</span>;
}

function PartnerSuite() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const timer = useRef(null);
  const firstTap = useRef(false);
  const current = SUITE[active];

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  // small delay so passing over a tile on the way to the panel doesn't switch it
  const preview = (i) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(i), 120);
  };

  return (
    <div className="mt-10 rounded-2xl border border-white/10 bg-[#090D16] p-4 sm:p-6">
      <h3 className="mb-4 font-display text-lg font-bold text-white">
        Engineering & CAD Partner Suite
      </h3>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8">
        {SUITE.map(({ name, sub, logo, wide, Icon, color, href }, i) => (
          <Link
            key={name}
            to={href}
            onMouseEnter={() => preview(i)}
            onMouseLeave={() => {
              if (timer.current) clearTimeout(timer.current);
            }}
            onFocus={() => setActive(i)}
            onPointerDown={(e) => {
              firstTap.current = e.pointerType === "touch" && active !== i;
            }}
            onClick={(e) => {
              // touch screens: first tap shows the data, second tap opens the page
              if (firstTap.current) {
                e.preventDefault();
                setActive(i);
              }
              firstTap.current = false;
            }}
            style={{
              borderColor: active === i ? color : undefined,
              boxShadow: active === i ? `0 10px 30px ${color}33` : undefined,
            }}
            className="flex min-h-[130px] flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#111827] px-2 py-4 text-center transition-all duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className="flex h-12 items-center justify-center">
              {logo ? (
                <BrandLogo
                  src={logo}
                  alt=""
                  fallbackText={name}
                  className={wide ? "max-h-9 w-auto max-w-[120px] object-contain" : "h-11 w-11 rounded-lg object-contain"}
                />
              ) : (
                <Icon className="h-9 w-9" style={{ color }} />
              )}
            </span>
            <span className="font-display text-sm font-bold text-white">{name}</span>
            <span className="text-[11px] text-slate-400">{sub}</span>
          </Link>
        ))}
      </div>

      <div
        className="mt-4 min-h-[190px] rounded-xl border border-white/10 bg-[#111827]/70 p-5"
        style={{ borderTopColor: current.color }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="max-w-2xl">
                <h4 className="font-display text-xl font-bold text-white">{current.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{current.text}</p>
              </div>
              <Link
                to={current.href}
                className="inline-flex items-center gap-1 text-sm font-semibold"
                style={{ color: current.color }}
              >
                Explore {current.name} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <ul className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {current.pills.map((pill) => (
                <li
                  key={pill}
                  className="rounded-md border border-white/15 px-3 py-1 text-xs text-slate-200"
                >
                  {pill}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Portfolio({ id, title, color, logo, link, items }) {
  return (
    <div id={id} className="mt-6 scroll-mt-32 rounded-2xl border border-white/10 bg-[#090D16] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          {logo ? (
            <BrandLogo src={logo} alt="" fallbackText="PTC" className="h-6 w-6 rounded" />
          ) : (
            <MoldIcon className="h-6 w-6" style={{ color }} />
          )}
          <h3 className="font-display text-lg font-bold text-white">{title}</h3>
        </div>
        <a
          href={link[1]}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
        >
          {link[0]} <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div
        className={`grid grid-cols-2 gap-3 sm:grid-cols-3 ${
          items.length > 6 ? "lg:grid-cols-4" : items.length > 5 ? "lg:grid-cols-6" : "lg:grid-cols-5"
        }`}
      >
        {items.map(({ name, src, Icon, role, href }) => (
          <Link
            key={name}
            to={href}
            style={{ "--brand": color }}
            className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#111827] px-3 py-5 text-center transition hover:-translate-y-1 hover:border-[color:var(--brand)] hover:shadow-[0_10px_30px_-8px_var(--brand)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className="flex h-14 items-center justify-center">
              {src ? (
                <BrandLogo
                  src={src}
                  alt={`${name} logo`}
                  fallbackText={name}
                  className="max-h-12 w-auto max-w-[170px] object-contain"
                />
              ) : (
                <Icon className="h-12 w-12 transition-transform group-hover:scale-110" style={{ color }} />
              )}
            </span>
            {Icon && (
              <span className="font-display text-sm font-bold text-white group-hover:text-[color:var(--brand)]">
                {name}
              </span>
            )}
            <span className="text-xs text-slate-400 group-hover:text-white">{role}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function MetricsAndBentoSection() {
  return (
    <section id="solutions-bento" className="border-b border-white/10 bg-[#0B101D] py-20 text-slate-100 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="bg-[#090D16] p-6 sm:p-8">
              <div className={`font-display text-3xl font-bold sm:text-4xl ${m.color}`}>
                {m.text || <Counter to={m.count} />}
              </div>
              <div className="mt-1.5 text-xs text-slate-400">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Platforms, Automation & Services Built for Scale
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            We understand engineering challenges, strengthen team capabilities, and deliver tailored workflows across
            design, tooling, enterprise IT and AI.
          </p>
        </div>

        <PartnerSuite />
        {PORTFOLIOS.map((portfolio) => (
          <Portfolio key={portfolio.id} {...portfolio} />
        ))}
      </div>
    </section>
  );
}