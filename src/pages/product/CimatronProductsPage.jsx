

// import React, { useEffect, useRef, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   motion,
//   AnimatePresence,
//   useInView,
//   useMotionTemplate,
//   useMotionValue,
//   useReducedMotion,
//   useScroll,
//   useSpring,
//   useTransform,
// } from "framer-motion";
// import {
//   Layers,
//   Box,
//   Gauge,
//   Zap,
//   Play,
//   ArrowUpRight,
//   CheckCircle2,
//   ExternalLink,
//   Sparkles,
//   Mail,
//   Hammer,
// } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { BrandLogo } from "@/components/ui/BrandLogo";

// import cimatronFullLogo from "@/assets/logo/common/Cimatron_Logo.png";
// import cimatronIcon from "@/assets/logo/common/cimatron icon without name.png";

// /* lucide-react removed brand icons in newer versions */
// function Youtube({ className = "h-4 w-4" }) {
//   return (
//     <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
//       <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
//     </svg>
//   );
// }

// /* ========================================================================== */
// /*  PRODUCT DATA – Cimatron                                                   */
// /* ========================================================================== */
// const PRODUCTS = [
//   {
//     id: "cimatron-cad",
//     name: "Cimatron CAD",
//     short: "CAD",
//     logo: cimatronFullLogo,
//     icon: Box,
//     tagline: "Flexible 3D hybrid modeling for faster, higher-quality design",
//     overview:
//       "Cimatron CAD is a flexible 3D parametric hybrid modeling environment that combines history-based and direct-edit design tools. With advanced solid and surface modeling, robust assembly tools and fully associative 2D drawings and BOMs, it boosts productivity while supporting concurrent design and ECO management, and prepares parts for efficient CNC programming.",
//     features: [
//       "Hybrid solid and surface modeling with history-based and direct-edit tools",
//       "Direct modeling that simplifies holes, ribs, rounds, chamfers and tapers",
//       "Powerful surfacing and wireframe tools, plus supplier-catalog assemblies",
//       "Design verification with interference checking, cut verification and motion analysis",
//       "One-click associative 2D drawings and BOMs from 3D parts and assemblies",
//       "Model-based definition (PMI and GD&T) with direct OEM CAD translators",
//     ],
//     gmmspl:
//       "GMMSPL helps design teams adopt Cimatron CAD with training and custom automation, so hybrid modeling, drawings and BOMs flow smoothly into CNC programming.",
//     stats: [
//       { label: "Category", value: "3D CAD" },
//       { label: "Focus", value: "Hybrid Modeling" },
//       { label: "Outputs", value: "Parts · Assemblies · Drawings" },
//     ],
//     videos: [
//       { youtubeId: "", title: "Cimatron CAD overview" },
//     ],
//     searchQuery: "Cimatron CAD hybrid modeling",
//     officialUrl: "https://www.cimatron.com/en/cimatron-cad",
//     image: null,
//   },

//   {
//     id: "cimatron-mold",
//     name: "Cimatron Mold Design",
//     short: "Mold Design",
//     logo: cimatronFullLogo,
//     icon: Layers,
//     tagline: "Integrated CAD/CAM for mold making — from quote to manufacturing",
//     overview:
//       "Cimatron Mold is a single, integrated CAD/CAM solution dedicated to mold making. From quoting and parting analysis through core/cavity design, cooling, ejection and full NC programming, it helps toolmakers deliver high-quality molds of any complexity and size in record time.",
//     features: [
//       "QuickSplit – industry’s fastest & most accurate parting and cavity design",
//       "Hybrid CAD tools for complex surfaces, healing and design-for-manufacturing",
//       "Automated mold-base loading from commercial catalogs + dynamic templates",
//       "Conformal cooling, runners, lifters, inserts and ejection systems",
//       "Full ECO management and motion/collision analysis",
//       "2.5- to 5-axis machining strategies with simulation & post-processor support",
//     ],
//     gmmspl:
//       "GMMSPL helps mold shops adopt Cimatron’s full design-to-manufacture workflow, including training, custom automation and concurrent engineering practices.",
//     stats: [
//       { label: "Category", value: "Mold CAD/CAM" },
//       { label: "Focus", value: "Parting → NC" },
//       { label: "Strength", value: "Automation" },
//     ],
//     videos: [
//       { youtubeId: "DtnfJQ2YGnI", title: "Mold Design Overview – Cimatron" },
//       { youtubeId: "VwML2GvbvMg", title: "Part Analysis – Tutorial #1" },
//       { youtubeId: "6HxJ2Bh9h3g", title: "QuickSplit – Tutorial #2" },
//     ],
//     searchQuery: "Cimatron Mold Design official",
//     officialUrl: "https://www.cimatron.com/en/cimatron-mold",
//     image: null,
//   },
//   {
//     id: "cimatron-press-tool",
//     name: "Cimatron Die / Press Tool",
//     short: "Press Tool",
//     logo: cimatronFullLogo,
//     icon: Hammer,
//     tagline: "Progressive & transfer die design with strip layout and blanking",
//     overview:
//       "Cimatron Die is the dedicated CAD/CAM solution for progressive and transfer dies. From blank calculation and strip layout through forming shapes, punch/trim design and complete die-set construction, it enables toolmakers to deliver complex dies faster and with higher quality.",
//     features: [
//       "Fast blank design and forming-shape creation with material consideration",
//       "Powerful strip layout for progressive and transfer dies",
//       "Die-set design with commercial catalogs and user templates",
//       "Real-time simulation and analysis to reduce trial-and-error",
//       "Integrated hybrid CAD + specialized 2.5- to 5-axis machining strategies",
//       "DieQuote for rapid, accurate cost estimation",
//     ],
//     gmmspl:
//       "GMMSPL supports die shops with Cimatron implementation, strip-layout best practices, and training so progressive and transfer tooling is designed and programmed efficiently.",
//     stats: [
//       { label: "Category", value: "Die CAD/CAM" },
//       { label: "Focus", value: "Strip + Forming" },
//       { label: "Outputs", value: "Dies · Plates · NC" },
//     ],
//     videos: [
//       { youtubeId: "", title: "Cimatron Die Design overview" },
//     ],
//     searchQuery: "Cimatron Die Design progressive transfer",
//     officialUrl: "https://www.cimatron.com/en/cimatron-die",
//     image: null,
//   },
//   {
//     id: "cimatron-cam",
//     name: "Cimatron NC / CAM",
//     short: "CAM",
//     logo: cimatronFullLogo,
//     icon: Gauge,
//     tagline: "2.5- to 5-axis high-speed milling, drilling & plate machining",
//     overview:
//       "Cimatron NC Programming delivers efficient, safe toolpaths for molds, dies, plates and discrete parts. From powerful volume roughing and high-quality finishing to automated drilling and full 5-axis strategies, everything runs inside the same integrated environment with built-in CAD tools and simulation.",
//     features: [
//       "Efficient volume roughing (including VoluMill-style strategies)",
//       "Superior 3- to 5-axis finishing, cleanup and rest machining",
//       "Automated drilling – up to 90% faster hole programming",
//       "Plate machining, pocket manager and template-driven programming",
//       "Full 5-axis positioning & continuous milling with collision checks",
//       "Advanced simulation, remaining-stock analysis and post-processor library",
//     ],
//     gmmspl:
//       "GMMSPL helps teams standardize NC templates, optimize high-speed strategies and get the most out of Cimatron’s integrated CAD/CAM environment.",
//     stats: [
//       { label: "Category", value: "CAM / NC" },
//       { label: "Axes", value: "2.5 → 5" },
//       { label: "Strength", value: "Speed + Safety" },
//     ],
//     videos: [
//       { youtubeId: "BEzu-2YSqgY", title: "NC Process Manager & Volume Milling" },
//       { youtubeId: "wt0XEvatbXM", title: "CAD-AI Features Detection & NC – 2026" },
//     ],
//     searchQuery: "Cimatron NC Programming CAM",
//     officialUrl: "https://www.cimatron.com/en/cimatron-nc-programming",
//     image: null,
//   },
//   {
//     id: "cimatron-electrode",
//     name: "Cimatron Electrode",
//     short: "Electrode",
//     logo: cimatronFullLogo,
//     icon: Zap,
//     tagline: "Fast electrode design, burning process & machining",
//     overview:
//       "Cimatron Electrode is an all-in-one solution that dramatically accelerates electrode production. Design time can be cut by up to 80% with automated surface selection, holder/blank generation, templates, EDM setup sheets and direct 2.5- to 5-axis machining that respects spark gaps and orbiting.",
//     features: [
//       "Up to 80% reduction in electrode design time",
//       "Automatic burning-surface selection + holder & blank generation",
//       "Reusable design templates for families of similar electrodes",
//       "Error-free burning process definition (spark gaps, 2D/3D orbiting)",
//       "Automatic inspection, location and setup drawings",
//       "One-click 2.5- to 5-axis electrode machining with templates",
//     ],
//     gmmspl:
//       "GMMSPL implements Cimatron Electrode workflows so shops can move from design to lights-out EDM machining with far fewer errors and much higher throughput.",
//     stats: [
//       { label: "Category", value: "EDM Electrode" },
//       { label: "Speed", value: "Up to 80% faster" },
//       { label: "Scope", value: "Design → Burn → NC" },
//     ],
//     videos: [
//       { youtubeId: "z65_lx16esQ", title: "Introduction to Quick Electrode" },
//       { youtubeId: "5pK0mJwOQJ0", title: "Designing with solids & 3D trajectory" },
//       { youtubeId: "VvbUB555m4U", title: "EDM setup and documentation" },
//     ],
//     searchQuery: "Cimatron Electrode design manufacturing",
//     officialUrl: "https://www.cimatron.com/en/cimatron-electrodes",
//     image: null,
//   },
// ];

// const HERO_STATS = [
//   { label: "Cimatron Modules", value: 5, suffix: "" },
//   { label: "Years Supporting Tooling", value: 9, suffix: "+" },
//   { label: "Customers Served", value: 650, suffix: "+" },
// ];

// /* ========================================================================== */
// /*  SMALL HELPERS                                                             */
// /* ========================================================================== */
// function Counter({ to, suffix = "" }) {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, amount: 0.6 });
//   const [val, setVal] = useState(0);
//   useEffect(() => {
//     if (!inView) return;
//     let raf;
//     const start = performance.now();
//     const dur = 1500;
//     const tick = (now) => {
//       const p = Math.min(1, (now - start) / dur);
//       setVal(Math.round((1 - Math.pow(1 - p, 3)) * to));
//       if (p < 1) raf = requestAnimationFrame(tick);
//     };
//     raf = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(raf);
//   }, [inView, to]);
//   return (
//     <span ref={ref}>
//       {val}
//       {suffix}
//     </span>
//   );
// }

// function useSpotlight(color = "rgba(227,30,36,0.14)") {
//   const mx = useMotionValue(-300);
//   const my = useMotionValue(-300);
//   const background = useMotionTemplate`radial-gradient(340px circle at ${mx}px ${my}px, ${color}, transparent 70%)`;
//   const onMove = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     mx.set(e.clientX - r.left);
//     my.set(e.clientY - r.top);
//   };
//   return { background, onMove };
// }

// /* ========================================================================== */
// /*  VIDEO PLAYER                                                              */
// /* ========================================================================== */
// function VideoPlayer({ product, reduce }) {
//   const [active, setActive] = useState(0);
//   const [playing, setPlaying] = useState(false);
//   const [thumbFailed, setThumbFailed] = useState(false);

//   const video = product.videos[active];
//   const hasId = Boolean(video.youtubeId);
//   const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(product.searchQuery)}`;
//   const Icon = product.icon;

//   const select = (i) => {
//     setActive(i);
//     setPlaying(false);
//     setThumbFailed(false);
//   };

//   return (
//     <div>
//       <div className="group relative aspect-video overflow-hidden rounded-xl border border-[#ED8B00]/40 bg-[#05080F] shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
//         <AnimatePresence mode="wait">
//           {hasId && playing ? (
//             <motion.iframe
//               key={video.youtubeId}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
//               title={video.title}
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//               allowFullScreen
//               className="absolute inset-0 h-full w-full"
//             />
//           ) : (
//             <motion.div
//               key={`poster-${active}`}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="absolute inset-0"
//             >
//               {hasId && !thumbFailed ? (
//                 <img
//                   src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
//                   alt={video.title}
//                   loading="lazy"
//                   onError={() => setThumbFailed(true)}
//                   className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//                 />
//               ) : (
//                 <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1A0A0C] via-[#0B1218] to-[#060A12]">
//                   <Icon className="h-24 w-24 text-[#FF4D52]/20" />
//                 </div>
//               )}
//               <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/90 via-[#050810]/20 to-transparent" />

//               {hasId ? (
//                 <button
//                   type="button"
//                   onClick={() => setPlaying(true)}
//                   aria-label={`Play video: ${video.title}`}
//                   className="absolute inset-0 flex items-center justify-center focus:outline-none"
//                 >
//                   <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#ED8B00] text-white shadow-[0_0_40px_rgba(227,30,36,0.6)] transition-transform duration-300 group-hover:scale-110">
//                     {!reduce && (
//                       <motion.span
//                         aria-hidden="true"
//                         animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
//                         transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
//                         className="absolute inset-0 rounded-full bg-[#FF4D52]"
//                       />
//                     )}
//                     <Play className="relative h-7 w-7 translate-x-0.5 fill-current" />
//                   </span>
//                 </button>
//               ) : (
//                 <a
//                   href={searchUrl}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center focus:outline-none"
//                 >
//                   <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-[0_0_30px_rgba(220,38,38,0.5)] transition-transform duration-300 group-hover:scale-110">
//                     <Youtube className="h-7 w-7" />
//                   </span>
//                   <span className="font-mono text-xs uppercase tracking-wider text-slate-200">
//                     Watch {product.short} videos on YouTube
//                   </span>
//                 </a>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>

//         <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between">
//           <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-sm">
//             {video.title}
//           </span>
//           <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FF4D52] backdrop-blur-sm">
//             Official Cimatron
//           </span>
//         </div>
//       </div>

//       {product.videos.length > 1 && (
//         <div className="mt-3 flex flex-wrap gap-2">
//           {product.videos.map((v, i) => (
//             <button
//               key={v.youtubeId || i}
//               type="button"
//               onClick={() => select(i)}
//               className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-all ${
//                 i === active
//                   ? "border-[#ED8B00]/70 bg-[#ED8B00]/15 text-[#FF4D52] shadow-[0_0_14px_rgba(227,30,36,0.25)]"
//                   : "border-white/10 text-slate-400 hover:border-[#ED8B00]/40 hover:text-slate-200"
//               }`}
//             >
//               {i + 1}. {v.title}
//             </button>
//           ))}
//         </div>
//       )}

//       <a
//         href={searchUrl}
//         target="_blank"
//         rel="noreferrer"
//         className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:text-[#FF4D52]"
//       >
//         <Youtube className="h-3.5 w-3.5" /> More {product.short} videos on YouTube
//         <ExternalLink className="h-3 w-3" />
//       </a>
//     </div>
//   );
// }

// /* ========================================================================== */
// /*  IMAGE PANEL                                                               */
// /* ========================================================================== */
// function ImagePanel({ product, reduce }) {
//   const [failed, setFailed] = useState(false);
//   const Icon = product.icon;
//   const { background, onMove } = useSpotlight();

//   return (
//     <div
//       onMouseMove={onMove}
//       className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0A1013] transition-colors duration-300 hover:border-[#ED8B00]/50"
//     >
//       <motion.div
//         aria-hidden="true"
//         style={{ background }}
//         className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
//       />
//       {product.image && !failed ? (
//         <img
//           src={product.image}
//           alt={`${product.name} – official image`}
//           loading="lazy"
//           onError={() => setFailed(true)}
//           className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-56"
//         />
//       ) : (
//         <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-[#1A0A0C] via-[#0B1218] to-[#070B14] sm:h-56">
//           <div
//             className="absolute inset-0 opacity-[0.12]"
//             style={{
//               backgroundImage:
//                 "linear-gradient(rgba(255,77,82,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,77,82,.6) 1px, transparent 1px)",
//               backgroundSize: "28px 28px",
//             }}
//           />
//           <Icon className="absolute -right-6 -bottom-6 h-44 w-44 text-[#FF4D52]/[0.07]" />
//           <motion.div
//             animate={reduce ? undefined : { y: [0, -6, 0] }}
//             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//             className="relative flex items-center gap-4 rounded-2xl border border-[#ED8B00]/30 bg-[#160A0C]/90 px-6 py-5 shadow-[0_0_40px_rgba(227,30,36,0.15)]"
//           >
//             <BrandLogo src={product.logo} alt={`${product.name} logo`} fallbackText={product.name} className="h-12 w-auto max-w-[200px]" />
//           </motion.div>
//         </div>
//       )}
//       <div className="relative flex items-center justify-between border-t border-white/10 bg-[#070B10] px-4 py-2.5 font-mono text-[11px] text-slate-400">
//         <span>{product.name}</span>
//         <span className="text-[#FF4D52]">cimatron.com</span>
//       </div>
//     </div>
//   );
// }

// /* ========================================================================== */
// /*  PRODUCT SECTION                                                           */
// /* ========================================================================== */
// function ProductSection({ product, index, reduce }) {
//   const flip = index % 2 === 1;
//   const Icon = product.icon;
//   const { background, onMove } = useSpotlight("rgba(227,30,36,0.10)");

//   return (
//     <section
//       id={product.id}
//       data-cimatron-section
//       className="relative scroll-mt-40 border-b border-white/10 py-16 md:py-20"
//     >
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
//           <motion.div
//             initial={{ opacity: 0, x: reduce ? 0 : flip ? 50 : -50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, amount: 0.2 }}
//             transition={{ duration: 0.6, ease: "easeOut" }}
//             className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}
//           >
//             <div className="flex items-center gap-3">
//               <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D52]">
//                 // 0{index + 1} · {product.short}
//               </span>
//               <Badge variant="outline" className="border-[#ED8B00]/40 bg-[#ED8B00]/10 font-mono text-[11px] text-red-300">
//                 Cimatron
//               </Badge>
//             </div>

//             <div className="mt-4 flex items-center gap-4">
//               <div className="flex h-14 items-center rounded-xl border border-[#ED8B00]/30 bg-[#160A0C]/90 px-4 shadow-[0_0_24px_rgba(227,30,36,0.12)]">
//                 <BrandLogo src={product.logo} alt={`${product.name} logo`} fallbackText={product.name} className="h-9 w-auto max-w-[170px]" />
//               </div>
//             </div>

//             <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
//               {product.name}
//             </h2>
//             <p className="mt-1 font-display text-base font-semibold text-[#FF4D52]">{product.tagline}</p>
//             <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{product.overview}</p>

//             <ul className="mt-6 space-y-2.5">
//               {product.features.map((f, i) => (
//                 <motion.li
//                   key={f}
//                   initial={{ opacity: 0, x: -14 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: 0.15 + i * 0.07, duration: 0.35 }}
//                   className="group/li flex items-start gap-2.5 text-sm text-slate-300 transition-colors hover:text-white"
//                 >
//                   <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D52] transition-transform group-hover/li:scale-125" />
//                   <span>{f}</span>
//                 </motion.li>
//               ))}
//             </ul>

//             <div className="mt-6 grid grid-cols-3 gap-2.5">
//               {product.stats.map((s) => (
//                 <div
//                   key={s.label}
//                   className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:border-[#ED8B00]/30 hover:bg-[#ED8B00]/10"
//                 >
//                   <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{s.label}</div>
//                   <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{s.value}</div>
//                 </div>
//               ))}
//             </div>

//             <div
//               onMouseMove={onMove}
//               className="group relative mt-6 overflow-hidden rounded-xl border border-[#ED8B00]/25 bg-gradient-to-br from-[#1A0A0C] to-[#0B1218] p-4 transition-colors hover:border-[#ED8B00]/60"
//             >
//               <motion.div
//                 aria-hidden="true"
//                 style={{ background }}
//                 className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
//               />
//               <div className="relative flex items-start gap-3">
//                 <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
//                 <p className="text-sm leading-relaxed text-slate-300">
//                   <span className="font-semibold text-white">With GMMSPL: </span>
//                   {product.gmmspl}
//                 </p>
//               </div>
//             </div>

//             <div className="mt-6 flex flex-wrap items-center gap-3">
//               <Button
//                 asChild
//                 className="group/btn relative overflow-hidden rounded-xl bg-[#FF6B00] px-5 font-semibold text-white shadow-[0_0_22px_rgba(255,107,0,0.35)] hover:bg-[#E05E00] hover:shadow-[0_0_32px_rgba(255,107,0,0.6)]"
//               >
//                 <Link to="/contact" className="flex items-center gap-2">
//                   <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover/btn:left-[120%] group-hover/btn:opacity-100" />
//                   <Mail className="relative h-4 w-4" />
//                   <span className="relative">Request a {product.short} demo</span>
//                 </Link>
//               </Button>
//               <a
//                 href={product.officialUrl}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-[#ED8B00]/60 hover:bg-[#ED8B00]/10 hover:text-[#FF4D52]"
//               >
//                 Official {product.short} page
//                 <ArrowUpRight className="h-4 w-4" />
//               </a>
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, x: reduce ? 0 : flip ? -50 : 50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, amount: 0.2 }}
//             transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
//             className={`space-y-4 lg:col-span-6 ${flip ? "lg:order-1" : ""}`}
//           >
//             <div className="relative rounded-2xl p-[1.5px]">
//               <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
//                 {!reduce && (
//                   <motion.div
//                     aria-hidden="true"
//                     animate={{ rotate: 360 }}
//                     transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
//                     className="absolute -inset-[100%] opacity-40"
//                     style={{
//                       backgroundImage:
//                         "conic-gradient(from 0deg, transparent 0deg, #ED8B00 70deg, transparent 140deg, #FF4D52 230deg, transparent 300deg)",
//                     }}
//                   />
//                 )}
//               </div>
//               <div className="relative space-y-4 rounded-[15px] border border-[#ED8B00]/20 bg-[#0B1218] p-4 sm:p-5">
//                 <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#FF4D52]">
//                   <Icon className="h-4 w-4" /> Watch &amp; explore
//                 </div>
//                 <VideoPlayer product={product} reduce={reduce} />
//                 <ImagePanel product={product} reduce={reduce} />
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ========================================================================== */
// /*  DIGITAL THREAD FLOW                                                       */
// /* ========================================================================== */
// function ThreadFlow({ reduce }) {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, amount: 0.4 });
//   return (
//     <section ref={ref} className="relative border-b border-white/10 py-16 md:py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D52]">// INTEGRATED TOOLING FLOW</span>
//         <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
//           One connected environment — from quote to the shop floor
//         </h2>
//         <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
//           Mold design, die design, electrode creation and NC programming all live in the same Cimatron system,
//           so data and best practices stay in sync.
//         </p>

//         <div className="relative mt-12">
//           <div className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] bg-white/10 lg:block" />
//           <motion.div
//             initial={{ scaleX: 0 }}
//             animate={inView ? { scaleX: 1 } : {}}
//             transition={{ duration: 1.6, ease: "easeInOut" }}
//             className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] origin-left bg-gradient-to-r from-[#ED8B00] via-[#FF4D52] to-[#FF6B00] shadow-[0_0_12px_rgba(227,30,36,0.7)] lg:block"
//           />

//    <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-5">
//             {PRODUCTS.map((p, i) => {
//               const Icon = p.icon;
//               return (
//                 <motion.a
//                   key={p.id}
//                   href={`#${p.id}`}
//                   initial={{ opacity: 0, y: 24 }}
//                   animate={inView ? { opacity: 1, y: 0 } : {}}
//                   transition={{ duration: 0.5, delay: 0.2 + i * 0.18 }}
//                   whileHover={reduce ? undefined : { y: -6 }}
//                   className="group flex flex-col items-center text-center"
//                 >
//                   <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ED8B00]/40 bg-[#160A0C] text-[#FF4D52] shadow-[0_0_24px_rgba(227,30,36,0.18)] transition-all duration-300 group-hover:border-[#FF4D52] group-hover:shadow-[0_0_34px_rgba(227,30,36,0.5)]">
//                     <Icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
//                     <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#ED8B00] font-mono text-[11px] font-bold text-white">
//                       {i + 1}
//                     </span>
//                   </span>
//                   <span className="mt-3 font-display text-sm font-bold text-white transition-colors group-hover:text-[#FF4D52]">
//                     {p.short}
//                   </span>
//                   <span className="mt-1 max-w-[150px] font-mono text-[10px] uppercase tracking-wider text-slate-500">
//                    {["Design Parts", "Design Molds", "Design Dies", "Program NC", "Make Electrodes"][i]}
//                   </span>
//                 </motion.a>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ========================================================================== */
// /*  PAGE                                                                      */
// /* ========================================================================== */
// export default function CimatronProductsPage() {
//   const reduce = useReducedMotion();
//   const location = useLocation();
//   const [activeId, setActiveId] = useState(PRODUCTS[0].id);

//   const { scrollYProgress } = useScroll();
//   const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

//   const heroRef = useRef(null);
//   const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
//   const orbY = useTransform(heroP, [0, 1], [0, 120]);

//   useEffect(() => {
//     if (!location.hash) {
//       window.scrollTo({ top: 0 });
//       return;
//     }
//     const id = location.hash.slice(1);
//     const t = setTimeout(() => {
//       document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
//     }, 120);
//     return () => clearTimeout(t);
//   }, [location.hash, reduce]);

//   useEffect(() => {
//     const els = Array.from(document.querySelectorAll("[data-cimatron-section]"));
//     if (!els.length) return;
//     const io = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id));
//       },
//       { rootMargin: "-35% 0px -55% 0px" }
//     );
//     els.forEach((el) => io.observe(el));
//     return () => io.disconnect();
//   }, []);

//   const goTo = (id) => (e) => {
//     e.preventDefault();
//     document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
//   };

//   return (
//     <main id="products-cimatron" className="relative overflow-x-clip bg-[#090D16] text-slate-100">
//       <motion.div
//         style={{ scaleX: reduce ? 0 : bar }}
//         className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#ED8B00] via-[#FF4D52] to-[#FF6B00]"
//       />

//       {/* ------------------------------ HERO ------------------------------ */}
//       <section ref={heroRef} className="relative overflow-hidden border-b border-white/10 pb-16 pt-14 md:pb-24 md:pt-20">
//         <div
//           className="pointer-events-none absolute inset-0 opacity-[0.07]"
//           style={{
//             backgroundImage:
//               "linear-gradient(rgba(255,77,82,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,77,82,.7) 1px, transparent 1px)",
//             backgroundSize: "52px 52px",
//             maskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
//             WebkitMaskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
//           }}
//         />
//         <motion.div style={{ y: reduce ? 0 : orbY }} className="pointer-events-none absolute -left-24 -top-24">
//           <motion.div
//             animate={reduce ? undefined : { x: [0, 40, 0], scale: [1, 1.08, 1] }}
//             transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
//             className="h-96 w-96 rounded-full bg-[#ED8B00]/15 blur-3xl"
//           />
//         </motion.div>
//         <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="grid items-center gap-12 lg:grid-cols-12">
//             <div className="lg:col-span-7">
//               <motion.div
//                 initial={{ opacity: 0, y: -12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="flex flex-wrap items-center gap-3"
//               >
//                 <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D52]">// PRODUCTS · CIMATRON</span>
//                 <Badge variant="outline" className="border-[#ED8B00]/45 bg-[#ED8B00]/15 font-mono text-[11px] text-red-300">
//                   Tooling Partner
//                 </Badge>
//               </motion.div>

//               <motion.div
//                 initial={{ opacity: 0, y: 14 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.1 }}
//                 className="mt-5 inline-flex h-14 items-center rounded-xl border border-[#ED8B00]/35 bg-[#160A0C]/90 px-5 shadow-[0_0_30px_rgba(227,30,36,0.15)]"
//               >
//                 <BrandLogo src={cimatronFullLogo} alt="Cimatron logo" fallbackText="Cimatron" className="h-10 w-auto max-w-[190px]" />
//               </motion.div>

//               <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-6xl">
//                 {["Integrated", "Tooling,", "Mold,", "Die", "&", "CAM", "Suite"].map((w, i) => (
//                   <span key={i} className="inline-block overflow-hidden pb-1">
//                     <motion.span
//                       initial={{ y: reduce ? 0 : "110%" }}
//                       animate={{ y: 0 }}
//                       transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
//                       className={`inline-block ${
//                         i >= 4 ? "bg-gradient-to-r from-[#FF4D52] via-red-300 to-orange-200 bg-clip-text text-transparent" : ""
//                       }`}
//                     >
//                       {w}
//                     </motion.span>
//                   </span>
//                 ))}
//               </h1>

//               <motion.p
//                 initial={{ opacity: 0, y: 14 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.7 }}
//                 className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
//               >
//                 Mold Design, Press Tool / Die, CAM and Electrode — implemented, customized and supported by GMMSPL
//                 for toolmakers who need speed and first-time-right quality.
//               </motion.p>

//               <motion.div
//                 initial={{ opacity: 0, y: 14 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.85 }}
//                 className="mt-7 flex flex-wrap gap-3"
//               >
//                 <a
//                 href="#cimatron-cad"
// onClick={goTo("cimatron-cad")}
//                   className="inline-flex items-center gap-1.5 rounded-xl bg-[#ED8B00] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#FF4D52] hover:shadow-[0_0_30px_rgba(227,30,36,0.5)]"
//                 >
//                   Explore modules <ArrowUpRight className="h-4 w-4" />
//                 </a>
//                 <Link
//                   to="/contact"
//                   className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00]/10 px-5 py-2.5 text-sm font-semibold text-orange-200 transition-all hover:bg-[#FF6B00] hover:text-white hover:shadow-[0_0_28px_rgba(255,107,0,0.5)]"
//                 >
//                   <Mail className="h-4 w-4" /> Talk to GMMSPL
//                 </Link>
//               </motion.div>
//             </div>

//             <div className="lg:col-span-5">
//               <div className="grid grid-cols-2 gap-3 sm:gap-4">
//                 {PRODUCTS.map((p, i) => {
//                   const Icon = p.icon;
//                   return (
//                     <motion.a
//                       key={p.id}
//                       href={`#${p.id}`}
//                       onClick={goTo(p.id)}
//                       initial={{ opacity: 0, y: 28, scale: 0.94 }}
//                       animate={{ opacity: 1, y: 0, scale: 1 }}
//                       transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
//                       whileHover={reduce ? undefined : { y: -6, scale: 1.03 }}
//                       className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ED8B00]/25 bg-gradient-to-br from-[#1A0A0C] via-[#111827] to-[#0B1218] p-4 transition-all duration-300 hover:border-[#ED8B00]/70 hover:shadow-[0_16px_40px_rgba(227,30,36,0.2)] ${
//                         i === 0 ? "col-span-2" : ""
//                       }`}
//                     >
//                       <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#ED8B00] to-[#FF4D52] transition-transform duration-300 group-hover:scale-x-100" />
//                       <div className="flex items-center justify-between">
//                         <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF4D52]">0{i + 1}</span>
//                         <Icon className="h-5 w-5 text-[#FF4D52] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125" />
//                       </div>
//                       <div className="mt-3">
//                         <div className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#FF4D52]">
//                           {p.name}
//                         </div>
//                         <div className="mt-0.5 line-clamp-2 text-xs text-slate-400">{p.tagline}</div>
//                       </div>
//                     </motion.a>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           <div className="mt-14 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90">
//             {HERO_STATS.map((s, i) => (
//               <div
//                 key={s.label}
//                 className="group relative border-r border-white/10 p-5 transition-colors last:border-r-0 hover:bg-white/[0.04] sm:p-7"
//               >
//                 <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#ED8B00] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
//                 <div className={`font-display text-2xl font-bold sm:text-4xl ${i === 1 ? "text-[#FF6B00]" : "text-[#FF4D52]"}`}>
//                   <Counter to={s.value} suffix={s.suffix} />
//                 </div>
//                 <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:text-xs">{s.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ------------------------ STICKY PRODUCT TABS ------------------------ */}
//       <div className="sticky top-[76px] z-30 border-b border-white/10 bg-[#090D16]/90 backdrop-blur-xl">
//         <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
//           <nav className="flex min-w-max items-center gap-1 py-2.5" aria-label="Cimatron products">
//             {PRODUCTS.map((p) => {
//               const Icon = p.icon;
//               const isActive = activeId === p.id;
//               return (
//                 <a
//                   key={p.id}
//                   href={`#${p.id}`}
//                   onClick={goTo(p.id)}
//                   className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
//                     isActive ? "text-white" : "text-slate-400 hover:text-white"
//                   }`}
//                 >
//                   {isActive && (
//                     <motion.span
//                       layoutId="cimatron-tab-pill"
//                       transition={{ type: "spring", stiffness: 400, damping: 32 }}
//                       className="absolute inset-0 rounded-lg border border-[#ED8B00]/50 bg-[#ED8B00]/15 shadow-[0_0_20px_rgba(227,30,36,0.2)]"
//                     />
//                   )}
//                   <Icon className={`relative h-4 w-4 ${isActive ? "text-[#FF4D52]" : ""}`} />
//                   <span className="relative">{p.short}</span>
//                 </a>
//               );
//             })}
//           </nav>
//         </div>
//       </div>

//       {/* --------------------------- PRODUCT SECTIONS --------------------------- */}
//       {PRODUCTS.map((p, i) => (
//         <ProductSection key={p.id} product={p} index={i} reduce={reduce} />
//       ))}

//       <ThreadFlow reduce={reduce} />

//       {/* ------------------------------- CTA ------------------------------- */}
//       <section className="relative py-16 md:py-20">
//         <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 36 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ duration: 0.6 }}
//             className="group relative overflow-hidden rounded-3xl border border-[#ED8B00]/30 bg-gradient-to-br from-[#1A0A0C] via-[#111827] to-[#160E0A] p-8 text-center transition-all duration-300 hover:border-[#ED8B00]/60 hover:shadow-[0_0_60px_rgba(227,30,36,0.18)] sm:p-12"
//           >
//             <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#ED8B00] via-[#FF4D52] to-[#FF6B00]" />
//             <Layers className="mx-auto h-8 w-8 text-[#FF4D52]" />
//             <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">
//               Find the right Cimatron setup for your toolroom
//             </h2>
//             <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
//               Tell us about your mold, die or electrode challenges and we’ll recommend, implement and support the
//               right mix of Cimatron modules.
//             </p>
//             <div className="mt-7 flex flex-wrap justify-center gap-3">
//               <Link
//                 to="/contact"
//                 className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)]"
//               >
//                 <Mail className="h-4 w-4" /> Contact Us
//               </Link>
//               <a
//                 href="https://www.cimatron.com/en"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#ED8B00]/60 hover:text-[#FF4D52]"
//               >
//                 Official Cimatron site <ExternalLink className="h-4 w-4" />
//               </a>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//     </main>
//   );
// }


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
  Layers,
  Box,
  Gauge,
  Zap,
  Play,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Mail,
  Hammer,
  Calculator,
  Eye,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/BrandLogo";

import cimatronFullLogo from "@/assets/logo/common/Cimatron_Logo.png";
import cimatronIcon from "@/assets/logo/common/cimatron icon without name.png";

/* ========================================================================== */
/*  CIMATRON THEME                                                            */
/*  Primary  : #ED8B00  (orange / gold)                                       */
/*  Dark     : #764500  (golden brown)                                        */
/*  Light    : #FFB84D  (tint of primary, used for text/icons on dark bg)     */
/*  Hover    : #C97600  (slightly darker primary for button hover)            */
/*  Surfaces : #1C1305 / #181005 (warm brown-black), #090D16 / #0B1218 (base) */
/* ========================================================================== */

/* lucide-react removed brand icons in newer versions */
function Youtube({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  );
}

/* ========================================================================== */
/*  PRODUCT DATA – Cimatron                                                   */
/* ========================================================================== */
const PRODUCTS = [
  {
    id: "cimatron-cad",
    name: "Cimatron CAD",
    short: "CAD",
    logo: cimatronFullLogo,
    icon: Box,
    tagline: "Flexible 3D hybrid modeling for faster, higher-quality design",
    overview:
      "Cimatron CAD is a flexible 3D parametric hybrid modeling environment that combines history-based and direct-edit design tools. With advanced solid and surface modeling, robust assembly tools and fully associative 2D drawings and BOMs, it boosts productivity while supporting concurrent design and ECO management, and prepares parts for efficient CNC programming.",
    features: [
      "Hybrid solid and surface modeling with history-based and direct-edit tools",
      "Direct modeling that simplifies holes, ribs, rounds, chamfers and tapers",
      "Powerful surfacing and wireframe tools, plus supplier-catalog assemblies",
      "Design verification with interference checking, cut verification and motion analysis",
      "One-click associative 2D drawings and BOMs from 3D parts and assemblies",
      "Model-based definition (PMI and GD&T) with direct OEM CAD translators",
    ],
    gmmspl:
      "GMMSPL helps design teams adopt Cimatron CAD with training and custom automation, so hybrid modeling, drawings and BOMs flow smoothly into CNC programming.",
    stats: [
      { label: "Category", value: "3D CAD" },
      { label: "Focus", value: "Hybrid Modeling" },
      { label: "Outputs", value: "Parts · Assemblies · Drawings" },
    ],
    videos: [
      { youtubeId: "", title: "Cimatron CAD overview" },
    ],
    searchQuery: "Cimatron CAD hybrid modeling",
    officialUrl: "https://www.cimatron.com/en/cimatron-cad",
    image: null,
  },

  {
    id: "cimatron-mold",
    name: "Cimatron Mold Design",
    short: "Mold Design",
    logo: cimatronFullLogo,
    icon: Layers,
    tagline: "Integrated CAD/CAM for mold making — from quote to manufacturing",
    overview:
      "Cimatron Mold is a single, integrated CAD/CAM solution dedicated to mold making. From quoting and parting analysis through core/cavity design, cooling, ejection and full NC programming, it helps toolmakers deliver high-quality molds of any complexity and size in record time.",
    features: [
      "QuickSplit – industry’s fastest & most accurate parting and cavity design",
      "Hybrid CAD tools for complex surfaces, healing and design-for-manufacturing",
      "Automated mold-base loading from commercial catalogs + dynamic templates",
      "Conformal cooling, runners, lifters, inserts and ejection systems",
      "Full ECO management and motion/collision analysis",
      "2.5- to 5-axis machining strategies with simulation & post-processor support",
    ],
    gmmspl:
      "GMMSPL helps mold shops adopt Cimatron’s full design-to-manufacture workflow, including training, custom automation and concurrent engineering practices.",
    stats: [
      { label: "Category", value: "Mold CAD/CAM" },
      { label: "Focus", value: "Parting → NC" },
      { label: "Strength", value: "Automation" },
    ],
    videos: [
      { youtubeId: "DtnfJQ2YGnI", title: "Mold Design Overview – Cimatron" },
      { youtubeId: "VwML2GvbvMg", title: "Part Analysis – Tutorial #1" },
      { youtubeId: "6HxJ2Bh9h3g", title: "QuickSplit – Tutorial #2" },
    ],
    searchQuery: "Cimatron Mold Design official",
    officialUrl: "https://www.cimatron.com/en/cimatron-mold",
    image: null,
  },
  {
    id: "cimatron-press-tool",
    name: "Cimatron Die / Press Tool",
    short: "Press Tool",
    logo: cimatronFullLogo,
    icon: Hammer,
    tagline: "Progressive & transfer die design with strip layout and blanking",
    overview:
      "Cimatron Die is the dedicated CAD/CAM solution for progressive and transfer dies. From blank calculation and strip layout through forming shapes, punch/trim design and complete die-set construction, it enables toolmakers to deliver complex dies faster and with higher quality.",
    features: [
      "Fast blank design and forming-shape creation with material consideration",
      "Powerful strip layout for progressive and transfer dies",
      "Die-set design with commercial catalogs and user templates",
      "Real-time simulation and analysis to reduce trial-and-error",
      "Integrated hybrid CAD + specialized 2.5- to 5-axis machining strategies",
      "DieQuote for rapid, accurate cost estimation",
    ],
    gmmspl:
      "GMMSPL supports die shops with Cimatron implementation, strip-layout best practices, and training so progressive and transfer tooling is designed and programmed efficiently.",
    stats: [
      { label: "Category", value: "Die CAD/CAM" },
      { label: "Focus", value: "Strip + Forming" },
      { label: "Outputs", value: "Dies · Plates · NC" },
    ],
    videos: [
      { youtubeId: "", title: "Cimatron Die Design overview" },
    ],
    searchQuery: "Cimatron Die Design progressive transfer",
    officialUrl: "https://www.cimatron.com/en/cimatron-die",
    image: null,
  },
  {
    id: "cimatron-cam",
    name: "Cimatron NC / CAM",
    short: "CAM",
    logo: cimatronFullLogo,
    icon: Gauge,
    tagline: "2.5- to 5-axis high-speed milling, drilling & plate machining",
    overview:
      "Cimatron NC Programming delivers efficient, safe toolpaths for molds, dies, plates and discrete parts. From powerful volume roughing and high-quality finishing to automated drilling and full 5-axis strategies, everything runs inside the same integrated environment with built-in CAD tools and simulation.",
    features: [
      "Efficient volume roughing (including VoluMill-style strategies)",
      "Superior 3- to 5-axis finishing, cleanup and rest machining",
      "Automated drilling – up to 90% faster hole programming",
      "Plate machining, pocket manager and template-driven programming",
      "Full 5-axis positioning & continuous milling with collision checks",
      "Advanced simulation, remaining-stock analysis and post-processor library",
    ],
    gmmspl:
      "GMMSPL helps teams standardize NC templates, optimize high-speed strategies and get the most out of Cimatron’s integrated CAD/CAM environment.",
    stats: [
      { label: "Category", value: "CAM / NC" },
      { label: "Axes", value: "2.5 → 5" },
      { label: "Strength", value: "Speed + Safety" },
    ],
    videos: [
      { youtubeId: "BEzu-2YSqgY", title: "NC Process Manager & Volume Milling" },
      { youtubeId: "wt0XEvatbXM", title: "CAD-AI Features Detection & NC – 2026" },
    ],
    searchQuery: "Cimatron NC Programming CAM",
    officialUrl: "https://www.cimatron.com/en/cimatron-nc-programming",
    image: null,
  },
  {
    id: "cimatron-electrode",
    name: "Cimatron Electrode",
    short: "Electrode",
    logo: cimatronFullLogo,
    icon: Zap,
    tagline: "Fast electrode design, burning process & machining",
    overview:
      "Cimatron Electrode is an all-in-one solution that dramatically accelerates electrode production. Design time can be cut by up to 80% with automated surface selection, holder/blank generation, templates, EDM setup sheets and direct 2.5- to 5-axis machining that respects spark gaps and orbiting.",
    features: [
      "Up to 80% reduction in electrode design time",
      "Automatic burning-surface selection + holder & blank generation",
      "Reusable design templates for families of similar electrodes",
      "Error-free burning process definition (spark gaps, 2D/3D orbiting)",
      "Automatic inspection, location and setup drawings",
      "One-click 2.5- to 5-axis electrode machining with templates",
    ],
    gmmspl:
      "GMMSPL implements Cimatron Electrode workflows so shops can move from design to lights-out EDM machining with far fewer errors and much higher throughput.",
    stats: [
      { label: "Category", value: "EDM Electrode" },
      { label: "Speed", value: "Up to 80% faster" },
      { label: "Scope", value: "Design → Burn → NC" },
    ],
    videos: [
      { youtubeId: "z65_lx16esQ", title: "Introduction to Quick Electrode" },
      { youtubeId: "5pK0mJwOQJ0", title: "Designing with solids & 3D trajectory" },
      { youtubeId: "VvbUB555m4U", title: "EDM setup and documentation" },
    ],
    searchQuery: "Cimatron Electrode design manufacturing",
    officialUrl: "https://www.cimatron.com/en/cimatron-electrodes",
    image: null,
  },

  /* ------------------------------ NEW: DieQuote ------------------------------ */
  {
    id: "cimatron-diequote",
    name: "Cimatron DieQuote",
    short: "DieQuote",
    logo: cimatronFullLogo,
    icon: Calculator,
    tagline: "Cloud-based stamping die cost estimation in as little as ten minutes",
    overview:
      "Cimatron DieQuote is a cloud-based software solution that powers the creation of comprehensive stamping die cost estimates in as little as ten minutes. Using intelligent algorithms and customizable design parameters, it helps tool and die manufacturers improve productivity and competitiveness by ensuring that estimates reflect the many factors that influence how stamping dies are developed and produced — from simple progressive dies to complex transfer dies.",
    features: [
      "Quote generation: professional, customized job quotations in less than ten minutes",
      "Automated costing of machining times, material usage and other cost factors from CAD data and user-defined parameters",
      "Blank development with optimized blank shapes and sizes, plus nesting for efficient material utilization",
      "Customizable materials database with forming simulation to predict material behavior and flag feasibility issues",
      "Identify forming, flanging, piercing, trimming and restriking operations from geometrical features",
      "Standard components costing with customizable suppliers, plus labor rate management and flexible overhead allocation",
      "Detailed cost reports, summaries and historical data analysis",
      "Direct CAD data import from any CAD design software, with secure multi-user, cloud-based access from anywhere",
    ],
    gmmspl:
      "GMMSPL helps die shops set up DieQuote with their own processes, material preferences, labor rates and overhead structures, so every bid reflects the work they actually perform and quotes go out faster and with more confidence.",
    stats: [
      { label: "Category", value: "Die Cost Estimation" },
      { label: "Speed", value: "Quote in ~10 min" },
      { label: "Delivery", value: "Cloud · Multi-user" },
    ],
    videos: [
      { youtubeId: "lu_JP1T6nFA", title: "Cimatron DieQuote – Estimate your die cost in a few minutes" },
    ],
    searchQuery: "Cimatron DieQuote die cost estimation",
    officialUrl: "https://www.cimatron.com/en/cimatron-diequote",
    image: null,
  },

  /* ------------------------------ NEW: Viewer ------------------------------- */
  {
    id: "cimatron-viewer",
    name: "Cimatron Viewer",
    short: "Viewer",
    logo: cimatronFullLogo,
    icon: Eye,
    tagline: "Simplify workflows and share information easily across teams",
    overview:
      "Cimatron Viewer simplifies design and process reviews for mold and die drawings, parts, assemblies and CNC operations. It inspects native Cimatron data, eliminates the need to manage numerous data files, and gives project managers and other departments quick, intuitive access to comprehensive CAD/CAM information — improving communication, reducing errors and increasing productivity.",
    features: [
      "Quickly and reliably import files to analyze and validate designs, drawings, parts, assemblies and manufacturing data, and visualize engineering changes",
      "Mold design review: verify runners, gates, cooling and venting, parting lines, undercuts, parting methods, and clearance around ejector pins and baffles; calculate mold type and weight, tonnage and cavitation",
      "Die design review: analyze material properties, yield and tensile strength, thickness, optimal tonnage and feasibility, with drawing, forming, trimming and piercing operations shown in different colors",
      "Tool build review: zoom, pan, rotate, dynamic sectioning, wireframe view, hide/show plates and components, isolate layers, graphically dismantle assemblies and open/close tools",
      "Review GD&T and analyze product manufacturing information (PMI) in the build details",
      "CNC machining process review: machining and tool-change times, spindle, holder, fixture and clamp setups, 2.5-axis to 5-axis and 3+2 toolpaths, and quick G-code generation for any CNC machine",
    ],
    gmmspl:
      "GMMSPL helps teams roll out Cimatron Viewer across design, quoting, planning and the shop floor, so everyone can review molds, dies, tool builds and CNC processes from the same native data.",
    stats: [
      { label: "Category", value: "Design & Process Review" },
      { label: "Focus", value: "Mold · Die · CNC" },
      { label: "Strength", value: "Collaboration" },
    ],
    videos: [
      { youtubeId: "", title: "Cimatron Viewer overview" },
    ],
    searchQuery: "Cimatron Viewer",
    officialUrl: "https://www.cimatron.com/en/cimatron-viewer",
    image: null,
  },
];

const HERO_STATS = [
  { label: "Cimatron Modules", value: 7, suffix: "" },
  { label: "Years Supporting Tooling", value: 9, suffix: "+" },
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

function useSpotlight(color = "rgba(237,139,0,0.14)") {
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
/*  VIDEO PLAYER                                                              */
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
      <div className="group relative aspect-video overflow-hidden rounded-xl border border-[#ED8B00]/40 bg-[#05080F] shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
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
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1C1305] via-[#0B1218] to-[#060A12]">
                  <Icon className="h-24 w-24 text-[#ED8B00]/20" />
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
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#ED8B00] text-white shadow-[0_0_40px_rgba(237,139,0,0.6)] transition-transform duration-300 group-hover:scale-110">
                    {!reduce && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full bg-[#FFB84D]"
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
                  {/* YouTube keeps its own brand red */}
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
          <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FFB84D] backdrop-blur-sm">
            Official Cimatron
          </span>
        </div>
      </div>

      {product.videos.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {product.videos.map((v, i) => (
            <button
              key={v.youtubeId || i}
              type="button"
              onClick={() => select(i)}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-all ${
                i === active
                  ? "border-[#ED8B00]/70 bg-[#ED8B00]/15 text-[#FFB84D] shadow-[0_0_14px_rgba(237,139,0,0.25)]"
                  : "border-white/10 text-slate-400 hover:border-[#ED8B00]/40 hover:text-slate-200"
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
        className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:text-[#FFB84D]"
      >
        <Youtube className="h-3.5 w-3.5" /> More {product.short} videos on YouTube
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

  return (
    <div
      onMouseMove={onMove}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0A1013] transition-colors duration-300 hover:border-[#ED8B00]/50"
    >
      <motion.div
        aria-hidden="true"
        style={{ background }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {product.image && !failed ? (
        <img
          src={product.image}
          alt={`${product.name} – official image`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-56"
        />
      ) : (
        <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-[#1C1305] via-[#0B1218] to-[#070B14] sm:h-56">
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(237,139,0,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(237,139,0,.6) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <Icon className="absolute -right-6 -bottom-6 h-44 w-44 text-[#ED8B00]/[0.08]" />
          <motion.div
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex items-center gap-4 rounded-2xl border border-[#ED8B00]/30 bg-[#181005]/90 px-6 py-5 shadow-[0_0_40px_rgba(237,139,0,0.15)]"
          >
            <BrandLogo src={product.logo} alt={`${product.name} logo`} fallbackText={product.name} className="h-12 w-auto max-w-[200px]" />
          </motion.div>
        </div>
      )}
      <div className="relative flex items-center justify-between border-t border-white/10 bg-[#070B10] px-4 py-2.5 font-mono text-[11px] text-slate-400">
        <span>{product.name}</span>
        <span className="text-[#FFB84D]">cimatron.com</span>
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
  const { background, onMove } = useSpotlight("rgba(237,139,0,0.10)");

  return (
    <section
      id={product.id}
      data-cimatron-section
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
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFB84D]">
                // 0{index + 1} · {product.short}
              </span>
              <Badge variant="outline" className="border-[#ED8B00]/40 bg-[#ED8B00]/10 font-mono text-[11px] text-amber-300">
                Cimatron
              </Badge>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-14 items-center rounded-xl border border-[#ED8B00]/30 bg-[#181005]/90 px-4 shadow-[0_0_24px_rgba(237,139,0,0.12)]">
                <BrandLogo src={product.logo} alt={`${product.name} logo`} fallbackText={product.name} className="h-9 w-auto max-w-[170px]" />
              </div>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              {product.name}
            </h2>
            <p className="mt-1 font-display text-base font-semibold text-[#ED8B00]">{product.tagline}</p>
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
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ED8B00] transition-transform group-hover/li:scale-125" />
                  <span>{f}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {product.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:border-[#ED8B00]/30 hover:bg-[#ED8B00]/10"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{s.label}</div>
                  <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{s.value}</div>
                </div>
              ))}
            </div>

            <div
              onMouseMove={onMove}
              className="group relative mt-6 overflow-hidden rounded-xl border border-[#764500]/60 bg-gradient-to-br from-[#1C1305] to-[#0B1218] p-4 transition-colors hover:border-[#ED8B00]/60"
            >
              <motion.div
                aria-hidden="true"
                style={{ background }}
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="relative flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#ED8B00]" />
                <p className="text-sm leading-relaxed text-slate-300">
                  <span className="font-semibold text-white">With GMMSPL: </span>
                  {product.gmmspl}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                asChild
                className="group/btn relative overflow-hidden rounded-xl bg-[#ED8B00] px-5 font-semibold text-white shadow-[0_0_22px_rgba(237,139,0,0.35)] hover:bg-[#C97600] hover:shadow-[0_0_32px_rgba(237,139,0,0.6)]"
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-[#ED8B00]/60 hover:bg-[#ED8B00]/10 hover:text-[#FFB84D]"
              >
                Official {product.short} page
                <ArrowUpRight className="h-4 w-4" />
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
                        "conic-gradient(from 0deg, transparent 0deg, #ED8B00 70deg, transparent 140deg, #764500 230deg, transparent 300deg)",
                    }}
                  />
                )}
              </div>
              <div className="relative space-y-4 rounded-[15px] border border-[#ED8B00]/20 bg-[#0B1218] p-4 sm:p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#FFB84D]">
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
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFB84D]">// INTEGRATED TOOLING FLOW</span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
          One connected environment — from quote to the shop floor
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Mold design, die design, electrode creation and NC programming all live in the same Cimatron system,
          so data and best practices stay in sync.
        </p>

        <div className="relative mt-12">
          <div className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] bg-white/10 lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] origin-left bg-gradient-to-r from-[#764500] via-[#ED8B00] to-[#FFB84D] shadow-[0_0_12px_rgba(237,139,0,0.7)] lg:block"
          />

          <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-7">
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
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ED8B00]/40 bg-[#181005] text-[#ED8B00] shadow-[0_0_24px_rgba(237,139,0,0.18)] transition-all duration-300 group-hover:border-[#FFB84D] group-hover:shadow-[0_0_34px_rgba(237,139,0,0.5)]">
                    <Icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#ED8B00] font-mono text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <span className="mt-3 font-display text-sm font-bold text-white transition-colors group-hover:text-[#FFB84D]">
                    {p.short}
                  </span>
                  <span className="mt-1 max-w-[150px] font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {["Design Parts", "Design Molds", "Design Dies", "Program NC", "Make Electrodes", "Estimate Die Cost", "Review & Share"][i]}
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
export default function CimatronProductsPage() {
  const reduce = useReducedMotion();
  const location = useLocation();
  const [activeId, setActiveId] = useState(PRODUCTS[0].id);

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
    const els = Array.from(document.querySelectorAll("[data-cimatron-section]"));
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
    <main id="products-cimatron" className="relative overflow-x-clip bg-[#090D16] text-slate-100">
      <motion.div
        style={{ scaleX: reduce ? 0 : bar }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#764500] via-[#ED8B00] to-[#FFB84D]"
      />

      {/* ------------------------------ HERO ------------------------------ */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-white/10 pb-16 pt-14 md:pb-24 md:pt-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(237,139,0,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(237,139,0,.7) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
          }}
        />
        <motion.div style={{ y: reduce ? 0 : orbY }} className="pointer-events-none absolute -left-24 -top-24">
          <motion.div
            animate={reduce ? undefined : { x: [0, 40, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="h-96 w-96 rounded-full bg-[#ED8B00]/15 blur-3xl"
          />
        </motion.div>
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#764500]/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFB84D]">// PRODUCTS · CIMATRON</span>
                <Badge variant="outline" className="border-[#ED8B00]/45 bg-[#ED8B00]/15 font-mono text-[11px] text-amber-300">
                  Tooling Partner
                </Badge>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-5 inline-flex h-14 items-center rounded-xl border border-[#ED8B00]/35 bg-[#181005]/90 px-5 shadow-[0_0_30px_rgba(237,139,0,0.15)]"
              >
                <BrandLogo src={cimatronFullLogo} alt="Cimatron logo" fallbackText="Cimatron" className="h-10 w-auto max-w-[190px]" />
              </motion.div>

              <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-6xl">
                {["Integrated", "Tooling,", "Mold,", "Die", "&", "CAM", "Suite"].map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: reduce ? 0 : "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className={`inline-block ${
                        i >= 4 ? "bg-gradient-to-r from-[#ED8B00] via-[#FFB84D] to-amber-200 bg-clip-text text-transparent" : ""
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
                Mold Design, Press Tool / Die, CAM and Electrode — implemented, customized and supported by GMMSPL
                for toolmakers who need speed and first-time-right quality.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85 }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <a
                  href="#cimatron-cad"
                  onClick={goTo("cimatron-cad")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#ED8B00] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#C97600] hover:shadow-[0_0_30px_rgba(237,139,0,0.5)]"
                >
                  Explore modules <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#ED8B00]/50 bg-[#764500]/30 px-5 py-2.5 text-sm font-semibold text-amber-200 transition-all hover:bg-[#764500] hover:text-white hover:shadow-[0_0_28px_rgba(237,139,0,0.4)]"
                >
                  <Mail className="h-4 w-4" /> Talk to GMMSPL
                </Link>
              </motion.div>
            </div>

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
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ED8B00]/25 bg-gradient-to-br from-[#1C1305] via-[#111827] to-[#0B1218] p-4 transition-all duration-300 hover:border-[#ED8B00]/70 hover:shadow-[0_16px_40px_rgba(237,139,0,0.2)] ${
                        i === 0 ? "col-span-2" : ""
                      }`}
                    >
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#764500] to-[#ED8B00] transition-transform duration-300 group-hover:scale-x-100" />
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#FFB84D]">0{i + 1}</span>
                        <Icon className="h-5 w-5 text-[#ED8B00] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125" />
                      </div>
                      <div className="mt-3">
                        <div className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#FFB84D]">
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

          <div className="mt-14 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90">
            {HERO_STATS.map((s, i) => (
              <div
                key={s.label}
                className="group relative border-r border-white/10 p-5 transition-colors last:border-r-0 hover:bg-white/[0.04] sm:p-7"
              >
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#764500] to-[#ED8B00] transition-all duration-300 group-hover:w-full" />
                <div className={`font-display text-2xl font-bold sm:text-4xl ${i === 1 ? "text-[#ED8B00]" : "text-[#FFB84D]"}`}>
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
          <nav className="flex min-w-max items-center gap-1 py-2.5" aria-label="Cimatron products">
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
                      layoutId="cimatron-tab-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-[#ED8B00]/50 bg-[#ED8B00]/15 shadow-[0_0_20px_rgba(237,139,0,0.2)]"
                    />
                  )}
                  <Icon className={`relative h-4 w-4 ${isActive ? "text-[#FFB84D]" : ""}`} />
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
            className="group relative overflow-hidden rounded-3xl border border-[#ED8B00]/30 bg-gradient-to-br from-[#1C1305] via-[#111827] to-[#1A1006] p-8 text-center transition-all duration-300 hover:border-[#ED8B00]/60 hover:shadow-[0_0_60px_rgba(237,139,0,0.18)] sm:p-12"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#764500] via-[#ED8B00] to-[#FFB84D]" />
            <Layers className="mx-auto h-8 w-8 text-[#ED8B00]" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">
              Find the right Cimatron setup for your toolroom
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
              Tell us about your mold, die or electrode challenges and we’ll recommend, implement and support the
              right mix of Cimatron modules.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#ED8B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(237,139,0,0.35)] transition-all hover:bg-[#C97600] hover:shadow-[0_0_34px_rgba(237,139,0,0.6)]"
              >
                <Mail className="h-4 w-4" /> Contact Us
              </Link>
              <a
                href="https://www.cimatron.com/en"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#ED8B00]/60 hover:text-[#FFB84D]"
              >
                Official Cimatron site <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

// import React, { useEffect, useRef, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   motion, AnimatePresence, useInView, useMotionTemplate, useMotionValue,
//   useReducedMotion, useScroll, useSpring, useTransform,
// } from "framer-motion";
// import { Layers, Gauge, Zap, Play, ArrowUpRight, CheckCircle2, ExternalLink, Sparkles, Mail, Hammer } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { BrandLogo } from "@/components/ui/BrandLogo";

// import cimatronFullLogo from "@/assets/logo/common/Cimatron_Logo.png";

// /* Cimatron official colour: #ED8B00 (orange). GMMSPL blue accent: #2f82c0. */

// /* Logo on a small white chip: shows the logo only, no extra box/padding */
// function Logo({ className = "h-10" }) {
//   return (
//     <span className="inline-block overflow-hidden rounded-md bg-white leading-[0] shadow-[0_0_30px_rgba(237,139,0,0.2)]">
//       <BrandLogo src={cimatronFullLogo} alt="Cimatron logo" fallbackText="Cimatron" className={`${className} w-auto max-w-[240px] object-contain`} />
//     </span>
//   );
// }

// function Youtube({ className = "h-4 w-4" }) {
//   return (
//     <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
//       <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
//     </svg>
//   );
// }

// /* ========================================================================== */
// /*  PRODUCT DATA – Cimatron                                                   */
// /* ========================================================================== */
// const PRODUCTS = [
//   {
//     id: "cimatron-mold", name: "Cimatron Mold Design", short: "Mold Design", icon: Layers,
//     tagline: "Integrated CAD/CAM for mold making — from quote to manufacturing",
//     overview: "Cimatron Mold is a single, integrated CAD/CAM solution dedicated to mold making. From quoting and parting analysis through core/cavity design, cooling, ejection and full NC programming, it helps toolmakers deliver high-quality molds of any complexity and size in record time.",
//     features: [
//       "QuickSplit – industry’s fastest & most accurate parting and cavity design",
//       "Hybrid CAD tools for complex surfaces, healing and design-for-manufacturing",
//       "Automated mold-base loading from commercial catalogs + dynamic templates",
//       "Conformal cooling, runners, lifters, inserts and ejection systems",
//       "Full ECO management and motion/collision analysis",
//       "2.5- to 5-axis machining strategies with simulation & post-processor support",
//     ],
//     gmmspl: "GMMSPL helps mold shops adopt Cimatron’s full design-to-manufacture workflow, including training, custom automation and concurrent engineering practices.",
//     stats: [{ label: "Category", value: "Mold CAD/CAM" }, { label: "Focus", value: "Parting → NC" }, { label: "Strength", value: "Automation" }],
//     videos: [
//       { youtubeId: "DtnfJQ2YGnI", title: "Mold Design Overview – Cimatron" },
//       { youtubeId: "VwML2GvbvMg", title: "Part Analysis – Tutorial #1" },
//       { youtubeId: "6HxJ2Bh9h3g", title: "QuickSplit – Tutorial #2" },
//     ],
//     searchQuery: "Cimatron Mold Design official", officialUrl: "https://www.cimatron.com/en/cimatron-mold", image: null,
//   },
//   {
//     id: "cimatron-press-tool", name: "Cimatron Die / Press Tool", short: "Press Tool", icon: Hammer,
//     tagline: "Progressive & transfer die design with strip layout and blanking",
//     overview: "Cimatron Die is the dedicated CAD/CAM solution for progressive and transfer dies. From blank calculation and strip layout through forming shapes, punch/trim design and complete die-set construction, it enables toolmakers to deliver complex dies faster and with higher quality.",
//     features: [
//       "Fast blank design and forming-shape creation with material consideration",
//       "Powerful strip layout for progressive and transfer dies",
//       "Die-set design with commercial catalogs and user templates",
//       "Real-time simulation and analysis to reduce trial-and-error",
//       "Integrated hybrid CAD + specialized 2.5- to 5-axis machining strategies",
//       "DieQuote for rapid, accurate cost estimation",
//     ],
//     gmmspl: "GMMSPL supports die shops with Cimatron implementation, strip-layout best practices, and training so progressive and transfer tooling is designed and programmed efficiently.",
//     stats: [{ label: "Category", value: "Die CAD/CAM" }, { label: "Focus", value: "Strip + Forming" }, { label: "Outputs", value: "Dies · Plates · NC" }],
//     videos: [{ youtubeId: "", title: "Cimatron Die Design overview" }],
//     searchQuery: "Cimatron Die Design progressive transfer", officialUrl: "https://www.cimatron.com/en/cimatron-die", image: null,
//   },
//   {
//     id: "cimatron-cam", name: "Cimatron NC / CAM", short: "CAM", icon: Gauge,
//     tagline: "2.5- to 5-axis high-speed milling, drilling & plate machining",
//     overview: "Cimatron NC Programming delivers efficient, safe toolpaths for molds, dies, plates and discrete parts. From powerful volume roughing and high-quality finishing to automated drilling and full 5-axis strategies, everything runs inside the same integrated environment with built-in CAD tools and simulation.",
//     features: [
//       "Efficient volume roughing (including VoluMill-style strategies)",
//       "Superior 3- to 5-axis finishing, cleanup and rest machining",
//       "Automated drilling – up to 90% faster hole programming",
//       "Plate machining, pocket manager and template-driven programming",
//       "Full 5-axis positioning & continuous milling with collision checks",
//       "Advanced simulation, remaining-stock analysis and post-processor library",
//     ],
//     gmmspl: "GMMSPL helps teams standardize NC templates, optimize high-speed strategies and get the most out of Cimatron’s integrated CAD/CAM environment.",
//     stats: [{ label: "Category", value: "CAM / NC" }, { label: "Axes", value: "2.5 → 5" }, { label: "Strength", value: "Speed + Safety" }],
//     videos: [
//       { youtubeId: "BEzu-2YSqgY", title: "NC Process Manager & Volume Milling" },
//       { youtubeId: "wt0XEvatbXM", title: "CAD-AI Features Detection & NC – 2026" },
//     ],
//     searchQuery: "Cimatron NC Programming CAM", officialUrl: "https://www.cimatron.com/en/cimatron-nc-programming", image: null,
//   },
//   {
//     id: "cimatron-electrode", name: "Cimatron Electrode", short: "Electrode", icon: Zap,
//     tagline: "Fast electrode design, burning process & machining",
//     overview: "Cimatron Electrode is an all-in-one solution that dramatically accelerates electrode production. Design time can be cut by up to 80% with automated surface selection, holder/blank generation, templates, EDM setup sheets and direct 2.5- to 5-axis machining that respects spark gaps and orbiting.",
//     features: [
//       "Up to 80% reduction in electrode design time",
//       "Automatic burning-surface selection + holder & blank generation",
//       "Reusable design templates for families of similar electrodes",
//       "Error-free burning process definition (spark gaps, 2D/3D orbiting)",
//       "Automatic inspection, location and setup drawings",
//       "One-click 2.5- to 5-axis electrode machining with templates",
//     ],
//     gmmspl: "GMMSPL implements Cimatron Electrode workflows so shops can move from design to lights-out EDM machining with far fewer errors and much higher throughput.",
//     stats: [{ label: "Category", value: "EDM Electrode" }, { label: "Speed", value: "Up to 80% faster" }, { label: "Scope", value: "Design → Burn → NC" }],
//     videos: [
//       { youtubeId: "z65_lx16esQ", title: "Introduction to Quick Electrode" },
//       { youtubeId: "5pK0mJwOQJ0", title: "Designing with solids & 3D trajectory" },
//       { youtubeId: "VvbUB555m4U", title: "EDM setup and documentation" },
//     ],
//     searchQuery: "Cimatron Electrode design manufacturing", officialUrl: "https://www.cimatron.com/en/cimatron-electrodes", image: null,
//   },
// ];

// const HERO_STATS = [
//   { label: "Cimatron Modules", value: 4, suffix: "" },
//   { label: "Years Supporting Tooling", value: 9, suffix: "+" },
//   { label: "Customers Served", value: 650, suffix: "+" },
// ];

// /* ========================================================================== */
// function Counter({ to, suffix = "" }) {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, amount: 0.6 });
//   const [val, setVal] = useState(0);
//   useEffect(() => {
//     if (!inView) return;
//     let raf;
//     const start = performance.now();
//     const tick = (now) => {
//       const p = Math.min(1, (now - start) / 1500);
//       setVal(Math.round((1 - Math.pow(1 - p, 3)) * to));
//       if (p < 1) raf = requestAnimationFrame(tick);
//     };
//     raf = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(raf);
//   }, [inView, to]);
//   return <span ref={ref}>{val}{suffix}</span>;
// }

// function useSpotlight(color = "rgba(237,139,0,0.14)") {
//   const mx = useMotionValue(-300);
//   const my = useMotionValue(-300);
//   const background = useMotionTemplate`radial-gradient(340px circle at ${mx}px ${my}px, ${color}, transparent 70%)`;
//   const onMove = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     mx.set(e.clientX - r.left);
//     my.set(e.clientY - r.top);
//   };
//   return { background, onMove };
// }

// function VideoPlayer({ product, reduce }) {
//   const [active, setActive] = useState(0);
//   const [playing, setPlaying] = useState(false);
//   const [thumbFailed, setThumbFailed] = useState(false);
//   const video = product.videos[active];
//   const hasId = Boolean(video.youtubeId);
//   const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(product.searchQuery)}`;
//   const Icon = product.icon;

//   return (
//     <div>
//       <div className="group relative aspect-video overflow-hidden rounded-xl border border-[#ED8B00]/40 bg-[#0B1830] shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
//         <AnimatePresence mode="wait">
//           {hasId && playing ? (
//             <motion.iframe
//               key={video.youtubeId} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
//               src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
//               title={video.title}
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//               allowFullScreen className="absolute inset-0 h-full w-full"
//             />
//           ) : (
//             <motion.div key={`poster-${active}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
//               {hasId && !thumbFailed ? (
//                 <img src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`} alt={video.title} loading="lazy"
//                   onError={() => setThumbFailed(true)}
//                   className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
//               ) : (
//                 <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#3A2A14] via-[#17294A] to-[#0E1A33]">
//                   <Icon className="h-24 w-24 text-[#F5A33A]/20" />
//                 </div>
//               )}
//               <div className="absolute inset-0 bg-gradient-to-t from-[#0B1830]/90 via-[#0B1830]/20 to-transparent" />
//               {hasId ? (
//                 <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${video.title}`}
//                   className="absolute inset-0 flex items-center justify-center focus:outline-none">
//                   <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#ED8B00] text-white shadow-[0_0_40px_rgba(237,139,0,0.6)] transition-transform duration-300 group-hover:scale-110">
//                     {!reduce && (
//                       <motion.span aria-hidden="true" animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
//                         transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
//                         className="absolute inset-0 rounded-full bg-[#F5A33A]" />
//                     )}
//                     <Play className="relative h-7 w-7 translate-x-0.5 fill-current" />
//                   </span>
//                 </button>
//               ) : (
//                 <a href={searchUrl} target="_blank" rel="noreferrer"
//                   className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center focus:outline-none">
//                   <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-[0_0_30px_rgba(220,38,38,0.5)] transition-transform duration-300 group-hover:scale-110">
//                     <Youtube className="h-7 w-7" />
//                   </span>
//                   <span className="font-mono text-xs uppercase tracking-wider text-slate-200">Watch {product.short} videos on YouTube</span>
//                 </a>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>
//         <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between">
//           <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-sm">{video.title}</span>
//           <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F5A33A] backdrop-blur-sm">Official Cimatron</span>
//         </div>
//       </div>

//       {product.videos.length > 1 && (
//         <div className="mt-3 flex flex-wrap gap-2">
//           {product.videos.map((v, i) => (
//             <button key={v.youtubeId || i} type="button"
//               onClick={() => { setActive(i); setPlaying(false); setThumbFailed(false); }}
//               className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-all ${
//                 i === active
//                   ? "border-[#ED8B00]/70 bg-[#ED8B00]/15 text-[#F5A33A] shadow-[0_0_14px_rgba(237,139,0,0.25)]"
//                   : "border-white/10 text-slate-400 hover:border-[#ED8B00]/40 hover:text-slate-200"
//               }`}>
//               {i + 1}. {v.title}
//             </button>
//           ))}
//         </div>
//       )}

//       <a href={searchUrl} target="_blank" rel="noreferrer"
//         className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:text-[#F5A33A]">
//         <Youtube className="h-3.5 w-3.5" /> More {product.short} videos on YouTube <ExternalLink className="h-3 w-3" />
//       </a>
//     </div>
//   );
// }

// function ImagePanel({ product, reduce }) {
//   const [failed, setFailed] = useState(false);
//   const Icon = product.icon;
//   const { background, onMove } = useSpotlight();
//   return (
//     <div onMouseMove={onMove}
//       className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#152847] transition-colors duration-300 hover:border-[#ED8B00]/50">
//       <motion.div aria-hidden="true" style={{ background }}
//         className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
//       {product.image && !failed ? (
//         <img src={product.image} alt={`${product.name} – official image`} loading="lazy" onError={() => setFailed(true)}
//           className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-56" />
//       ) : (
//         <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-[#3A2A14] via-[#17294A] to-[#12213C] sm:h-56">
//           <div className="absolute inset-0 opacity-[0.12]"
//             style={{ backgroundImage: "linear-gradient(rgba(245,163,58,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(245,163,58,.6) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
//           <Icon className="absolute -right-6 -bottom-6 h-44 w-44 text-[#F5A33A]/[0.07]" />
//           <motion.div animate={reduce ? undefined : { y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="relative">
//             <Logo className="h-12" />
//           </motion.div>
//         </div>
//       )}
//       <div className="relative flex items-center justify-between border-t border-white/10 bg-[#0F1F3A] px-4 py-2.5 font-mono text-[11px] text-slate-400">
//         <span>{product.name}</span>
//         <span className="text-[#F5A33A]">cimatron.com</span>
//       </div>
//     </div>
//   );
// }

// function ProductSection({ product, index, reduce }) {
//   const flip = index % 2 === 1;
//   const Icon = product.icon;
//   const { background, onMove } = useSpotlight("rgba(237,139,0,0.10)");
//   return (
//     <section id={product.id} data-cimatron-section className="relative scroll-mt-40 border-b border-white/10 py-16 md:py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
//           <motion.div
//             initial={{ opacity: 0, x: reduce ? 0 : flip ? 50 : -50 }} whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, ease: "easeOut" }}
//             className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
//             <div className="flex items-center gap-3">
//               <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5A33A]">// 0{index + 1} · {product.short}</span>
//               <Badge variant="outline" className="border-[#ED8B00]/40 bg-[#ED8B00]/10 font-mono text-[11px] text-amber-300">Cimatron</Badge>
//             </div>

//             <div className="mt-4"><Logo className="h-10" /></div>

//             <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">{product.name}</h2>
//             <p className="mt-1 font-display text-base font-semibold text-[#F5A33A]">{product.tagline}</p>
//             <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{product.overview}</p>

//             <ul className="mt-6 space-y-2.5">
//               {product.features.map((f, i) => (
//                 <motion.li key={f} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.07, duration: 0.35 }}
//                   className="group/li flex items-start gap-2.5 text-sm text-slate-300 transition-colors hover:text-white">
//                   <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A33A] transition-transform group-hover/li:scale-125" />
//                   <span>{f}</span>
//                 </motion.li>
//               ))}
//             </ul>

//             <div className="mt-6 grid grid-cols-3 gap-2.5">
//               {product.stats.map((s) => (
//                 <div key={s.label} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:border-[#ED8B00]/30 hover:bg-[#ED8B00]/10">
//                   <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{s.label}</div>
//                   <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{s.value}</div>
//                 </div>
//               ))}
//             </div>

//             <div onMouseMove={onMove}
//               className="group relative mt-6 overflow-hidden rounded-xl border border-[#ED8B00]/25 bg-gradient-to-br from-[#3A2A14] to-[#17294A] p-4 transition-colors hover:border-[#ED8B00]/60">
//               <motion.div aria-hidden="true" style={{ background }}
//                 className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
//               <div className="relative flex items-start gap-3">
//                 <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#2f82c0]" />
//                 <p className="text-sm leading-relaxed text-slate-300">
//                   <span className="font-semibold text-white">With GMMSPL: </span>{product.gmmspl}
//                 </p>
//               </div>
//             </div>

//             <div className="mt-6 flex flex-wrap items-center gap-3">
//               <Link to="/contact"
//                 className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#2f82c0] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_22px_rgba(47,130,192,0.35)] transition-all hover:bg-[#2670A8] hover:shadow-[0_0_32px_rgba(47,130,192,0.6)]">
//                 <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover/btn:left-[120%] group-hover/btn:opacity-100" />
//                 <Mail className="relative h-4 w-4" />
//                 <span className="relative">Request a {product.short} demo</span>
//               </Link>
//               <a href={product.officialUrl} target="_blank" rel="noreferrer"
//                 className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-[#ED8B00]/60 hover:bg-[#ED8B00]/10 hover:text-[#F5A33A]">
//                 Official {product.short} page <ArrowUpRight className="h-4 w-4" />
//               </a>
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, x: reduce ? 0 : flip ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
//             className={`space-y-4 lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
//             <div className="relative rounded-2xl p-[1.5px]">
//               <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
//                 {!reduce && (
//                   <motion.div aria-hidden="true" animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
//                     className="absolute -inset-[100%] opacity-40"
//                     style={{ backgroundImage: "conic-gradient(from 0deg, transparent 0deg, #ED8B00 70deg, transparent 140deg, #F5A33A 230deg, transparent 300deg)" }} />
//                 )}
//               </div>
//               <div className="relative space-y-4 rounded-[15px] border border-[#ED8B00]/20 bg-[#17294A] p-4 sm:p-5">
//                 <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#F5A33A]">
//                   <Icon className="h-4 w-4" /> Watch &amp; explore
//                 </div>
//                 <VideoPlayer product={product} reduce={reduce} />
//                 <ImagePanel product={product} reduce={reduce} />
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

// function ThreadFlow({ reduce }) {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, amount: 0.4 });
//   return (
//     <section ref={ref} className="relative border-b border-white/10 py-16 md:py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5A33A]">// INTEGRATED TOOLING FLOW</span>
//         <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">One connected environment — from quote to the shop floor</h2>
//         <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
//           Mold design, die design, electrode creation and NC programming all live in the same Cimatron system, so data and best practices stay in sync.
//         </p>
//         <div className="relative mt-12">
//           <div className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] bg-white/10 lg:block" />
//           <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 1.6, ease: "easeInOut" }}
//             className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] origin-left bg-gradient-to-r from-[#ED8B00] via-[#F5A33A] to-[#2f82c0] shadow-[0_0_12px_rgba(237,139,0,0.7)] lg:block" />
//           <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-4">
//             {PRODUCTS.map((p, i) => {
//               const Icon = p.icon;
//               return (
//                 <motion.a key={p.id} href={`#${p.id}`} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
//                   transition={{ duration: 0.5, delay: 0.2 + i * 0.18 }} whileHover={reduce ? undefined : { y: -6 }}
//                   className="group flex flex-col items-center text-center">
//                   <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ED8B00]/40 bg-[#3A2A14] text-[#F5A33A] shadow-[0_0_24px_rgba(237,139,0,0.18)] transition-all duration-300 group-hover:border-[#F5A33A] group-hover:shadow-[0_0_34px_rgba(237,139,0,0.5)]">
//                     <Icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
//                     <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#ED8B00] font-mono text-[11px] font-bold text-white">{i + 1}</span>
//                   </span>
//                   <span className="mt-3 font-display text-sm font-bold text-white transition-colors group-hover:text-[#F5A33A]">{p.short}</span>
//                   <span className="mt-1 max-w-[150px] font-mono text-[10px] uppercase tracking-wider text-slate-500">
//                     {["Design Molds", "Design Dies", "Program NC", "Make Electrodes"][i]}
//                   </span>
//                 </motion.a>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default function CimatronProductsPage() {
//   const reduce = useReducedMotion();
//   const location = useLocation();
//   const [activeId, setActiveId] = useState(PRODUCTS[0].id);
//   const { scrollYProgress } = useScroll();
//   const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
//   const heroRef = useRef(null);
//   const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
//   const orbY = useTransform(heroP, [0, 1], [0, 120]);

//   useEffect(() => {
//     if (!location.hash) { window.scrollTo({ top: 0 }); return; }
//     const id = location.hash.slice(1);
//     const t = setTimeout(() => { document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }, 120);
//     return () => clearTimeout(t);
//   }, [location.hash, reduce]);

//   useEffect(() => {
//     const els = Array.from(document.querySelectorAll("[data-cimatron-section]"));
//     if (!els.length) return;
//     const io = new IntersectionObserver((entries) => { entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)); }, { rootMargin: "-35% 0px -55% 0px" });
//     els.forEach((el) => io.observe(el));
//     return () => io.disconnect();
//   }, []);

//   const goTo = (id) => (e) => {
//     e.preventDefault();
//     document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
//   };

//   return (
//     <main id="products-cimatron" className="relative overflow-x-clip bg-[#10213A] text-slate-100">
//       <motion.div style={{ scaleX: reduce ? 0 : bar }}
//         className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#ED8B00] via-[#F5A33A] to-[#2f82c0]" />

//       {/* HERO */}
//       <section ref={heroRef} className="relative overflow-hidden border-b border-white/10 pb-16 pt-14 md:pb-24 md:pt-20">
//         <div className="pointer-events-none absolute inset-0 opacity-[0.07]"
//           style={{
//             backgroundImage: "linear-gradient(rgba(245,163,58,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(245,163,58,.7) 1px, transparent 1px)",
//             backgroundSize: "52px 52px",
//             maskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
//             WebkitMaskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
//           }} />
//         <motion.div style={{ y: reduce ? 0 : orbY }} className="pointer-events-none absolute -left-24 -top-24">
//           <motion.div animate={reduce ? undefined : { x: [0, 40, 0], scale: [1, 1.08, 1] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
//             className="h-96 w-96 rounded-full bg-[#ED8B00]/20 blur-3xl" />
//         </motion.div>
//         <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2f82c0]/15 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="grid items-center gap-12 lg:grid-cols-12">
//             <div className="lg:col-span-7">
//               <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-3">
//                 <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5A33A]">// PRODUCTS · CIMATRON</span>
//                 <Badge variant="outline" className="border-[#ED8B00]/45 bg-[#ED8B00]/15 font-mono text-[11px] text-amber-300">Tooling Partner</Badge>
//               </motion.div>

//               <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-5">
//                 <Logo className="h-14" />
//               </motion.div>

//               <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-6xl">
//                 {["Integrated", "Tooling,", "Mold,", "Die", "&", "CAM", "Suite"].map((w, i) => (
//                   <span key={i} className="inline-block overflow-hidden pb-1">
//                     <motion.span initial={{ y: reduce ? 0 : "110%" }} animate={{ y: 0 }}
//                       transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
//                       className={`inline-block ${i >= 4 ? "bg-gradient-to-r from-[#F5A33A] via-amber-300 to-yellow-200 bg-clip-text text-transparent" : ""}`}>
//                       {w}
//                     </motion.span>
//                   </span>
//                 ))}
//               </h1>

//               <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
//                 className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
//                 Mold Design, Press Tool / Die, CAM and Electrode — implemented, customized and supported by GMMSPL for toolmakers who need speed and first-time-right quality.
//               </motion.p>

//               <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="mt-7 flex flex-wrap gap-3">
//                 <a href="#cimatron-mold" onClick={goTo("cimatron-mold")}
//                   className="inline-flex items-center gap-1.5 rounded-xl bg-[#ED8B00] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#F5A33A] hover:shadow-[0_0_30px_rgba(237,139,0,0.5)]">
//                   Explore modules <ArrowUpRight className="h-4 w-4" />
//                 </a>
//                 <Link to="/contact"
//                   className="inline-flex items-center gap-1.5 rounded-xl border border-[#2f82c0]/60 bg-[#2f82c0]/10 px-5 py-2.5 text-sm font-semibold text-sky-200 transition-all hover:bg-[#2f82c0] hover:text-white hover:shadow-[0_0_28px_rgba(47,130,192,0.5)]">
//                   <Mail className="h-4 w-4" /> Talk to GMMSPL
//                 </Link>
//               </motion.div>
//             </div>

//             <div className="lg:col-span-5">
//               <div className="grid grid-cols-2 gap-3 sm:gap-4">
//                 {PRODUCTS.map((p, i) => {
//                   const Icon = p.icon;
//                   return (
//                     <motion.a key={p.id} href={`#${p.id}`} onClick={goTo(p.id)}
//                       initial={{ opacity: 0, y: 28, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }}
//                       transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }} whileHover={reduce ? undefined : { y: -6, scale: 1.03 }}
//                       className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ED8B00]/25 bg-gradient-to-br from-[#3A2A14] via-[#1E3358] to-[#17294A] p-4 transition-all duration-300 hover:border-[#ED8B00]/70 hover:shadow-[0_16px_40px_rgba(237,139,0,0.2)] ${i === 0 ? "col-span-2" : ""}`}>
//                       <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#ED8B00] to-[#F5A33A] transition-transform duration-300 group-hover:scale-x-100" />
//                       <div className="flex items-center justify-between">
//                         <span className="font-mono text-[10px] uppercase tracking-wider text-[#F5A33A]">0{i + 1}</span>
//                         <Icon className="h-5 w-5 text-[#F5A33A] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125" />
//                       </div>
//                       <div className="mt-3">
//                         <div className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#F5A33A]">{p.name}</div>
//                         <div className="mt-0.5 line-clamp-2 text-xs text-slate-400">{p.tagline}</div>
//                       </div>
//                     </motion.a>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           <div className="mt-14 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-[#10213A]/90">
//             {HERO_STATS.map((s, i) => (
//               <div key={s.label} className="group relative border-r border-white/10 p-5 transition-colors last:border-r-0 hover:bg-white/[0.04] sm:p-7">
//                 <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#ED8B00] to-[#2f82c0] transition-all duration-300 group-hover:w-full" />
//                 <div className={`font-display text-2xl font-bold sm:text-4xl ${i === 1 ? "text-[#2f82c0]" : "text-[#F5A33A]"}`}>
//                   <Counter to={s.value} suffix={s.suffix} />
//                 </div>
//                 <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:text-xs">{s.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* STICKY TABS */}
//       <div className="sticky top-[76px] z-30 border-b border-white/10 bg-[#10213A]/90 backdrop-blur-xl">
//         <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
//           <nav className="flex min-w-max items-center gap-1 py-2.5" aria-label="Cimatron products">
//             {PRODUCTS.map((p) => {
//               const Icon = p.icon;
//               const isActive = activeId === p.id;
//               return (
//                 <a key={p.id} href={`#${p.id}`} onClick={goTo(p.id)}
//                   className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${isActive ? "text-white" : "text-slate-400 hover:text-white"}`}>
//                   {isActive && (
//                     <motion.span layoutId="cimatron-tab-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }}
//                       className="absolute inset-0 rounded-lg border border-[#ED8B00]/50 bg-[#ED8B00]/15 shadow-[0_0_20px_rgba(237,139,0,0.2)]" />
//                   )}
//                   <Icon className={`relative h-4 w-4 ${isActive ? "text-[#F5A33A]" : ""}`} />
//                   <span className="relative">{p.short}</span>
//                 </a>
//               );
//             })}
//           </nav>
//         </div>
//       </div>

//       {PRODUCTS.map((p, i) => <ProductSection key={p.id} product={p} index={i} reduce={reduce} />)}

//       <ThreadFlow reduce={reduce} />

//       {/* CTA */}
//       <section className="relative py-16 md:py-20">
//         <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
//           <motion.div initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}
//             className="group relative overflow-hidden rounded-3xl border border-[#ED8B00]/30 bg-gradient-to-br from-[#3A2A14] via-[#1E3358] to-[#3A2A18] p-8 text-center transition-all duration-300 hover:border-[#ED8B00]/60 hover:shadow-[0_0_60px_rgba(237,139,0,0.18)] sm:p-12">
//             <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#ED8B00] via-[#F5A33A] to-[#2f82c0]" />
//             <Layers className="mx-auto h-8 w-8 text-[#F5A33A]" />
//             <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">Find the right Cimatron setup for your toolroom</h2>
//             <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
//               Tell us about your mold, die or electrode challenges and we’ll recommend, implement and support the right mix of Cimatron modules.
//             </p>
//             <div className="mt-7 flex flex-wrap justify-center gap-3">
//               <Link to="/contact"
//                 className="inline-flex items-center gap-1.5 rounded-xl bg-[#2f82c0] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(47,130,192,0.35)] transition-all hover:bg-[#2670A8] hover:shadow-[0_0_34px_rgba(47,130,192,0.6)]">
//                 <Mail className="h-4 w-4" /> Contact Us
//               </Link>
//               <a href="https://www.cimatron.com/en" target="_blank" rel="noreferrer"
//                 className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#ED8B00]/60 hover:text-[#F5A33A]">
//                 Official Cimatron site <ExternalLink className="h-4 w-4" />
//               </a>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//     </main>
//   );
// }