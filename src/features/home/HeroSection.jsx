// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
// import { ArrowUpRight, Building2, CheckCircle2, ChevronLeft, ChevronRight, Cpu, Layers, Pause, Play, Sparkles, Users, Workflow } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { BrandLogo } from "@/components/ui/BrandLogo";

// import ptcLogo from "@/assets/logo/ptc/ptc.png";
// import creoLogo from "@/assets/logo/ptc/creo.png";
// import windchillLogo from "@/assets/logo/ptc/windchill.png";
// import codebeamerLogo from "@/assets/logo/ptc/codebeamer.png";
// import cimatronLogo from "@/assets/logo/common/Cimatron_Logo.png";

// const SLIDE_SECONDS = 7;

// const SLIDES = [
//   {
//     tab: "GMMSPL", color: "#00D2FF", tag: "ISO certified · Since 2016",
//     title: "Your extended engineering arm for design, tooling and talent",
//     text: "We help Indian manufacturers design better products, build better tools and deploy the right talent.",
//     points: ["Product design: CAD, PLM and design automation", "Tool room: molds, dies, electrodes and NC programming", "Talent: recruitment, staffing and training"],
//     cta: "Talk to our team", link: ["Explore our solutions", "#solutions-bento"],
//     metric: ["1200+", "customers served"],
//     stats: [["350+", "Live installations"], ["10+", "Years in operation"], ["5", "States: MH, GJ, MP, KA, AP"]],
//   },
//   {
//     tab: "PTC", color: "#40AA1D", tag: "PTC digital thread",
//     title: "Connect product, software and service in one thread",
//     text: "CAD, PLM, ALM and SLM with PTC Creo, Windchill, Mathcad, Arbortext and Codebeamer.",
//     logos: [["PTC", ptcLogo], ["Creo", creoLogo], ["Windchill", windchillLogo], ["Codebeamer", codebeamerLogo]],
//     points: ["One source of truth for every design and BOM", "Requirements to release, fully traceable", "Field teams see the latest product data"],
//     cta: "Book a technical demo", link: ["Explore PTC suite", "#ptc-portfolio"],
//     metric: ["Up to 30%", "faster product launches"],
//     stats: [["PLM", "Product lifecycle"], ["ALM", "Software lifecycle"], ["SLM", "Service lifecycle"]],
//   },
//   {
//     tab: "Cimatron", color: "#ED8B00", tag: "Tool room transformation",
//     title: "From design to first-time-right tooling",
//     text: "Unified Cimatron workflows for molds, press tools, electrodes and NC programming.",
//     logos: [["Cimatron", cimatronLogo]],
//     points: ["Auto core, cavity, sliders and cooling", "Forming CAE, springback compensation and strip layout", "Collision checks before steel is cut"],
//     cta: "Request a tooling audit", link: ["View Cimatron", "#cimatron-portfolio"],
//     metric: ["Up to 50%", "faster mold design"],
//     stats: [["Up to 60%", "Faster die design"], ["Up to 80%", "Less electrode design time"], ["2.5–5", "Axis machining"]],
//   },
//   {
//     tab: "Automation", color: "#00D2FF", tag: "CAD automation and customization",
//     title: "Turn hours of design work into minutes",
//     text: "Automation for all CAD applications, built for your parts, drawings and standards.",
//     points: ["Custom drafting, modelling, BOM and symbol templates", "Repetitive design tasks scripted", "Role-based training on your live projects"],
//     cta: "Request a free demo", link: ["Explore automation", "/service/EngineeringAutomationPage"],
//     metric: ["Up to 70%", "less design and drafting time"],
//     stats: [["Up to 40%", "Faster design cycles"], ["Up to 50%", "More RFPs handled"], ["5", "Step delivery method"]],
//   },
//   {
//     tab: "Talent", color: "#FF6B00", tag: "Talent and capability building",
//     title: "The right engineers, productive from day one",
//     text: "Engineers trained on your tools, ready for contract, project or full-time roles.",
//     points: ["Recruitment and staffing", "Expert-led CAD, CAM, CAE and PLM training", "Job-ready engineering graduates"],
//     cta: "Discuss your hiring", link: ["Explore talent services", "/service/TalentAcquisition"],
//     metric: ["300+", "engineers placed last year"],
//     stats: [["100+", "Freshers trained last year"], ["Day 1", "Productivity on your tools"], ["4", "Talent services"]],
//   },
// ];

// /* card details, in the same order as SLIDES: [icon, drawing, bar %, heading, description] */
// const CARDS = [
//   [Building2, 0, 100, "We engineer outcomes, not just software", "We study your products and process first, then engineer the solution around them."],
//   [Layers, 0, 30, "Nothing re-keyed between teams", "PLM creates, ALM connects and SLM learns."],
//   [Cpu, 1, 50, "Quote to NC on one platform", "One data model across design, electrode and machining."],
//   [Workflow, 2, 70, "Our 5-step method", "Study, standardise, automate, enable and sustain."],
//   [Users, 2, 100, "Scale your team up or down", "Recruitment, staffing, training and fresher placement."],
// ];

// /* gradient partners for each accent colour */
// const BLEND = { "#00D2FF": "#FF6B00", "#40AA1D": "#2DD4BF", "#ED8B00": "#FF9A2E", "#FF6B00": "#FBBF24" };

// function Blueprint({ type, color, reduce }) {
//   const draw = (delay) => ({
//     initial: { pathLength: reduce ? 1 : 0, opacity: 0.2 },
//     animate: { pathLength: 1, opacity: 0.85 },
//     transition: { duration: 1.3, delay, ease: "easeInOut" },
//   });
//   return (
//     <svg viewBox="0 0 320 110" className="h-24 w-full rounded-lg border border-white/[0.06] bg-[#05080F]" aria-hidden="true">
//       {[20, 55, 90].map((y) => (
//         <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="rgba(255,255,255,0.05)" />
//       ))}
//       <g fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
//         {type === 0 && (
//           <>
//             <motion.rect x="30" y="28" width="70" height="54" rx="4" {...draw(0)} />
//             <motion.rect x="125" y="18" width="70" height="74" rx="4" {...draw(0.2)} />
//             <motion.rect x="220" y="34" width="70" height="42" rx="4" {...draw(0.4)} />
//             <motion.path d="M100 55 H125 M195 55 H220" strokeDasharray="3 4" {...draw(0.7)} />
//             <motion.path d="M60 28 V12 H160 V18" {...draw(0.9)} />
//           </>
//         )}
//         {type === 1 && (
//           <>
//             <motion.path d="M20 82 H300" {...draw(0)} />
//             <motion.path d="M40 82 V50 H120 V82" {...draw(0.2)} />
//             <motion.path d="M60 50 V34 H100 V50" {...draw(0.4)} />
//             <motion.circle cx="210" cy="52" r="26" {...draw(0.3)} />
//             <motion.circle cx="210" cy="52" r="10" {...draw(0.6)} />
//             <motion.path d="M150 30 C 175 10, 245 10, 270 30" strokeDasharray="3 4" {...draw(0.9)} />
//           </>
//         )}
//         {type === 2 && (
//           <>
//             <motion.path d="M24 30 L44 42 L24 54" {...draw(0)} />
//             <motion.path d="M54 56 H90" {...draw(0.2)} />
//             <motion.path d="M24 78 H150" strokeDasharray="3 4" {...draw(0.3)} />
//             <motion.circle cx="215" cy="55" r="22" {...draw(0.4)} />
//             <motion.path d="M215 27 V19 M215 91 V83 M187 55 H179 M251 55 H243" {...draw(0.7)} />
//             <motion.path d="M240 30 L296 30 M240 80 L296 80" strokeDasharray="3 4" {...draw(0.9)} />
//           </>
//         )}
//       </g>
//       {!reduce && (
//         <motion.line y1="0" y2="110" stroke={color} opacity="0.6" initial={{ x1: 0, x2: 0 }} animate={{ x1: [0, 320], x2: [0, 320] }} transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }} />
//       )}
//     </svg>
//   );
// }

// const slideMotion = {
//   enter: (d) => ({ opacity: 0, x: d * 40 }),
//   center: { opacity: 1, x: 0 },
//   exit: (d) => ({ opacity: 0, x: d * -40 }),
// };
// const cardMotion = {
//   enter: (d) => ({ opacity: 0, x: d * 60, scale: 0.96, rotateY: d * 8 }),
//   center: { opacity: 1, x: 0, scale: 1, rotateY: 0 },
//   exit: (d) => ({ opacity: 0, x: d * -60, scale: 0.96, rotateY: d * -8 }),
// };

// const control = "flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] text-slate-200 transition hover:bg-white/10 active:scale-90";
// const button = "inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all";

// export default function HeroSection() {
//   const reduce = useReducedMotion();
//   const [index, setIndex] = useState(0);
//   const [hovered, setHovered] = useState(false);
//   const [stopped, setStopped] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const rotateX = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
//   const rotateY = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });

//   const slide = SLIDES[index];
//   const [Icon, drawing, fill, cardTitle, cardText] = CARDS[index];
//   const c = slide.color;
//   const [linkLabel, href] = slide.link;
//   const words = slide.title.split(" ");

//   const [direction, setDirection] = useState(1);
//   const mx = useSpring(0, { stiffness: 40, damping: 18 });
//   const my = useSpring(0, { stiffness: 40, damping: 18 });
//   const glowX2 = useTransform(mx, (v) => -v * 0.75);
//   const glowY2 = useTransform(my, (v) => -v * 0.8);
//   const cx = useMotionValue(-300);
//   const cy = useMotionValue(-300);
//   const spot = useMotionTemplate`radial-gradient(320px circle at ${cx}px ${cy}px, ${c}29, transparent 70%)`;

//   const parallax = (e) => {
//     if (reduce) return;
//     const r = e.currentTarget.getBoundingClientRect();
//     mx.set(((e.clientX - r.left) / r.width - 0.5) * 80);
//     my.set(((e.clientY - r.top) / r.height - 0.5) * 60);
//   };

//   const go = (n) => {
//     setDirection(n < index ? -1 : 1);
//     setIndex((n + SLIDES.length) % SLIDES.length);
//     setProgress(0);
//   };

//   useEffect(() => {
//     if (hovered || stopped || reduce) return;
//     const timer = setInterval(() => setProgress((p) => Math.min(100, p + 5 / SLIDE_SECONDS)), 50);
//     return () => clearInterval(timer);
//   }, [hovered, stopped, reduce, index]);

//   useEffect(() => {
//     if (progress >= 100) go(index + 1);
//   }, [progress]);

//   const scrollTo = (e, target) => {
//     const el = document.getElementById(target.slice(1));
//     if (!el) return;
//     e.preventDefault();
//     el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
//   };

//   const tilt = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     cx.set(e.clientX - r.left);
//     cy.set(e.clientY - r.top);
//     if (reduce) return;
//     rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 12);
//     rotateX.set((0.5 - (e.clientY - r.top) / r.height) * 12);
//   };

//   const secondary = `${button} border border-white/15 bg-white/[0.04] hover:bg-white/10`;

//   return (
//     <section
//       tabIndex={0}
//       onMouseMove={parallax}
//       aria-roledescription="carousel"
//       aria-label="GMMSPL solutions"
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       onKeyDown={(e) => {
//         if (e.key === "ArrowRight") go(index + 1);
//         if (e.key === "ArrowLeft") go(index - 1);
//       }}
//       className="relative overflow-hidden border-b border-white/10 bg-[#090D16] pb-16 pt-10 text-slate-100 outline-none md:pb-24 md:pt-14"
//     >
//       {/* grid, glows and particles */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <motion.div
//           animate={reduce ? undefined : { backgroundPosition: ["0px 0px", "64px 64px"] }}
//           transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
//           className="h-full w-full opacity-[0.14]"
//           style={{
//             backgroundImage: "linear-gradient(to right, rgba(0,210,255,.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,210,255,.22) 1px, transparent 1px)",
//             backgroundSize: "64px 64px",
//             maskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
//             WebkitMaskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
//           }}
//         />
//         <motion.div style={{ x: mx, y: my }} className="absolute -left-24 -top-24">
//           <motion.div animate={reduce ? undefined : { x: [0, 36, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} className="h-96 w-96 rounded-full blur-3xl transition-colors duration-700" style={{ background: `${c}26` }} />
//         </motion.div>
//         <motion.div style={{ x: glowX2, y: glowY2 }} className="absolute bottom-0 right-0">
//           <motion.div animate={reduce ? undefined : { x: [0, -32, 0], y: [0, 28, 0], scale: [1, 1.1, 1] }} transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }} className="h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />
//         </motion.div>
//         {!reduce && [12, 28, 46, 63, 78, 91].map((left, i) => (
//           <motion.span
//             key={left}
//             className="absolute -bottom-2 h-1 w-1 rounded-full bg-[#00D2FF]/60"
//             style={{ left: `${left}%` }}
//             animate={{ y: [0, -620], opacity: [0, 0.8, 0] }}
//             transition={{ duration: 9 + (i % 3) * 3, repeat: Infinity, delay: i * 1.3 }}
//           />
//         ))}
//       </div>

//       <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
//         {/* left: copy */}
//         <div className="lg:col-span-7">
//           <AnimatePresence mode="wait" custom={direction}>
//             <motion.div
//               key={slide.tab}
//               custom={direction}
//               variants={slideMotion}
//               initial="enter"
//               animate="center"
//               exit="exit"
//               transition={{ duration: 0.35 }}
//               onPanEnd={(_, info) => {
//                 if (info.offset.x < -60) go(index + 1);
//                 else if (info.offset.x > 60) go(index - 1);
//               }}
//               style={{ touchAction: "pan-y" }}
//             >
//               <div className="flex flex-wrap items-center gap-3">
//                 <span className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: c }}>// {slide.tag}</span>
//                 <Badge variant="outline" className="font-mono text-[11px]" style={{ color: c, borderColor: `${c}66`, background: `${c}1a` }}>{slide.tab}</Badge>
//               </div>

//               {slide.logos && (
//                 <div className="mt-4 flex flex-wrap gap-3">
//                   {slide.logos.map(([name, src], i) => (
//                     <motion.div
//                       key={name}
//                       initial={{ opacity: 0, y: 14 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: 0.1 + i * 0.08 }}
//                       whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
//                       className="inline-flex h-12 items-center rounded-xl border bg-[#0B1318]/90 px-4"
//                       style={{ borderColor: `${c}66` }}
//                     >
//                       <BrandLogo src={src} alt={`${name} logo`} fallbackText={name} className="h-8 w-auto max-w-[150px]" />
//                     </motion.div>
//                   ))}
//                 </div>
//               )}

//               <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-[56px]">
//                 {words.map((w, i) => (
//                   <span key={i} className="inline-block overflow-hidden pb-1">
//                     <motion.span
//                       initial={{ y: reduce ? 0 : "110%" }}
//                       animate={{ y: 0 }}
//                       transition={{ duration: 0.55, delay: 0.1 + i * 0.045 }}
//                       className={`inline-block ${i >= words.length - 3 ? "bg-clip-text text-transparent" : ""}`}
//                       style={i >= words.length - 3 ? { backgroundImage: `linear-gradient(90deg, ${c}, ${BLEND[c]})` } : undefined}
//                     >
//                       {w}
//                     </motion.span>
//                   </span>
//                 ))}
//               </h1>
//               <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{slide.text}</p>

//               <ul className="mt-6 space-y-2.5">
//                 {slide.points.map((point, i) => (
//                   <motion.li key={point} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 + i * 0.1 }} className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white">
//                     <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: c }} />
//                     {point}
//                   </motion.li>
//                 ))}
//               </ul>

//               <div className="mt-8 flex flex-wrap gap-3.5">
//                 <a href="#contact" onClick={(e) => scrollTo(e, "#contact")} className={`group relative overflow-hidden ${button} bg-[#FF6B00] shadow-[0_0_24px_rgba(255,107,0,0.35)] hover:bg-[#E05E00] hover:shadow-[0_0_36px_rgba(255,107,0,0.6)]`}>
//                   <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
//                   {slide.cta} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//                 </a>
//                 {href.startsWith("#") ? (
//                   <a href={href} onClick={(e) => scrollTo(e, href)} className={secondary}>{linkLabel}</a>
//                 ) : (
//                   <Link to={href} className={secondary}>{linkLabel}</Link>
//                 )}
//               </div>
//             </motion.div>
//           </AnimatePresence>

//           <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
//             <div className="flex items-center gap-2">
//               {SLIDES.map((s, i) => (
//                 <button key={s.tab} type="button" onClick={() => go(i)} aria-label={`Show ${s.tab} slide`} aria-current={i === index} className={`h-2.5 overflow-hidden rounded-full bg-white/20 transition-all ${i === index ? "w-14" : "w-2.5 hover:bg-white/40"}`}>
//                   {i === index && <span className="block h-full rounded-full" style={{ width: `${reduce ? 100 : progress}%`, background: c }} />}
//                 </button>
//               ))}
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="mr-2 font-mono text-xs text-slate-400">0{index + 1} / 0{SLIDES.length}</span>
//               <button type="button" className={control} onClick={() => setStopped((v) => !v)} aria-label={stopped ? "Resume autoplay" : "Pause autoplay"}>
//                 {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
//               </button>
//               <button type="button" className={control} onClick={() => go(index - 1)} aria-label="Previous slide"><ChevronLeft className="h-4 w-4" /></button>
//               <button type="button" className={control} onClick={() => go(index + 1)} aria-label="Next slide"><ChevronRight className="h-4 w-4" /></button>
//             </div>
//           </div>
//         </div>

//         {/* right: blueprint card */}
//         <div className="lg:col-span-5" style={{ perspective: 1100 }}>
//           <AnimatePresence mode="wait" custom={direction}>
//           <motion.div key={index} custom={direction} variants={cardMotion} initial="enter" animate="center" exit="exit" transition={{ duration: 0.4 }}>
//           <motion.div
//             animate={reduce ? undefined : { y: [0, -6, 0] }}
//             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//             onMouseMove={tilt}
//             onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }}
//             style={{ rotateX, rotateY }}
//             className="group relative overflow-hidden rounded-2xl p-[1.5px]"
//           >
//             {!reduce && (
//               <motion.div
//                 aria-hidden="true"
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
//                 className="pointer-events-none absolute -inset-[70%] opacity-40 group-hover:opacity-100"
//                 style={{ backgroundImage: `conic-gradient(transparent 0deg, ${c} 70deg, transparent 140deg, ${BLEND[c]} 230deg, transparent 300deg)` }}
//               />
//             )}
//             <div className="relative rounded-[15px] border bg-[#0D1220] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-8" style={{ borderColor: `${c}66` }}>
//               <motion.div aria-hidden="true" style={{ background: spot }} className="pointer-events-none absolute inset-0 rounded-[15px] opacity-0 transition-opacity group-hover:opacity-100" />
//               <div className="flex items-center justify-between border-b border-white/10 pb-4">
//                 <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: c }}>GMMSPL // {slide.tab}</span>
//                 <span className="flex h-10 w-10 items-center justify-center rounded-xl border" style={{ color: c, borderColor: `${c}73`, background: `${c}26` }}>
//                   <Icon className="h-5 w-5" />
//                 </span>
//               </div>

//               <div className="mt-6 rounded-xl border border-white/10 bg-[#070B14] p-5">
//                 <Blueprint type={drawing} color={c} reduce={reduce} />
//                 <div className="mt-4 flex items-center justify-between">
//                   <span className="font-mono text-xs uppercase tracking-widest text-slate-400">{slide.metric[1]}</span>
//                   <motion.span animate={reduce ? undefined : { rotate: [0, 18, -12, 0], scale: [1, 1.2, 1] }} transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.5 }}>
//                     <Sparkles className="h-4 w-4 text-[#FF6B00]" />
//                   </motion.span>
//                 </div>
//                 <div className="mt-2 font-display text-4xl font-bold text-white">{slide.metric[0]}</div>
//                 <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
//                   <motion.div key={index} initial={{ width: 0 }} animate={{ width: `${fill}%` }} transition={{ duration: 1.1 }} className="relative h-full overflow-hidden rounded-full" style={{ background: `linear-gradient(90deg, ${c}, ${BLEND[c]})` }}>
//                     {!reduce && <motion.span animate={{ x: ["-100%", "400%"] }} transition={{ duration: 2, repeat: Infinity, delay: 1.2 }} className="absolute inset-y-0 w-1/4 bg-white/40 blur-[2px]" />}
//                   </motion.div>
//                 </div>
//                 <h2 className="mt-5 font-display text-lg font-bold text-white">{cardTitle}</h2>
//                 <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{cardText}</p>
//               </div>

//               <div className="mt-5 grid grid-cols-3 gap-2.5">
//                 {slide.stats.map(([value, label], i) => (
//                   <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.09 }} whileHover={reduce ? undefined : { y: -3 }} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.06]">
//                     <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{label}</div>
//                     <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{value}</div>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//           </motion.div>
//           </AnimatePresence>
//         </div>
//       </div>
//     </section>
//   );
// }


//demo 

// import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence, animate, useMotionTemplate, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform } from "framer-motion";
// import { ArrowUpRight, Building2, CheckCircle2, ChevronLeft, ChevronRight, Cpu, Layers, Pause, Play, Sparkles, Users, Workflow } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { BrandLogo } from "@/components/ui/BrandLogo";

// import ptcLogo from "@/assets/logo/ptc/ptc.png";
// import creoLogo from "@/assets/logo/ptc/creo.png";
// import windchillLogo from "@/assets/logo/ptc/windchill.png";
// import codebeamerLogo from "@/assets/logo/ptc/codebeamer.png";
// import cimatronLogo from "@/assets/logo/common/Cimatron_Logo.png";

// const SLIDE_SECONDS = 7;
// const CLOCK_SECONDS = 2; /* one working cycle of every machine */

// const SLIDES = [
//   {
//     tab: "GMMSPL", color: "#00D2FF", tag: "ISO certified · Since 2016",
//     title: "Your extended engineering arm for design, tooling and talent",
//     text: "We help Indian manufacturers design better products, build better tools and deploy the right talent.",
//     points: ["Product design: CAD, PLM and design automation", "Tool room: molds, dies, electrodes and NC programming", "Talent: recruitment, staffing and training"],
//     cta: "Talk to our team", link: ["Explore our solutions", "#solutions-bento"],
//     metric: ["1200+", "customers served"],
//     stats: [["350+", "Live installations"], ["10+", "Years in operation"], ["5", "States: MH, GJ, MP, KA, AP"]],
//   },
//   {
//     tab: "PTC", color: "#40AA1D", tag: "PTC digital thread",
//     title: "Connect product, software and service in one thread",
//     text: "CAD, PLM, ALM and SLM with PTC Creo, Windchill, Mathcad, Arbortext and Codebeamer.",
//     logos: [["PTC", ptcLogo], ["Creo", creoLogo], ["Windchill", windchillLogo], ["Codebeamer", codebeamerLogo]],
//     points: ["One source of truth for every design and BOM", "Requirements to release, fully traceable", "Field teams see the latest product data"],
//     cta: "Book a technical demo", link: ["Explore PTC suite", "#ptc-portfolio"],
//     metric: ["Up to 30%", "faster product launches"],
//     stats: [["PLM", "Product lifecycle"], ["ALM", "Software lifecycle"], ["SLM", "Service lifecycle"]],
//   },
//   {
//     tab: "Cimatron", color: "#ED8B00", tag: "Tool room transformation",
//     title: "From design to first-time-right tooling",
//     text: "Unified Cimatron workflows for molds, press tools, electrodes and NC programming.",
//     logos: [["Cimatron", cimatronLogo]],
//     points: ["Auto core, cavity, sliders and cooling", "Forming CAE, springback compensation and strip layout", "Collision checks before steel is cut"],
//     cta: "Request a tooling audit", link: ["View Cimatron", "#cimatron-portfolio"],
//     metric: ["Up to 50%", "faster mold design"],
//     stats: [["Up to 60%", "Faster die design"], ["Up to 80%", "Less electrode design time"], ["2.5–5", "Axis machining"]],
//   },
//   {
//     tab: "Automation", color: "#00D2FF", tag: "CAD automation and customization",
//     title: "Turn hours of design work into minutes",
//     text: "Automation for all CAD applications, built for your parts, drawings and standards.",
//     points: ["Custom drafting, modelling, BOM and symbol templates", "Repetitive design tasks scripted", "Role-based training on your live projects"],
//     cta: "Request a free demo", link: ["Explore automation", "/service/EngineeringAutomationPage"],
//     metric: ["Up to 70%", "less design and drafting time"],
//     stats: [["Up to 40%", "Faster design cycles"], ["Up to 50%", "More RFPs handled"], ["5", "Step delivery method"]],
//   },
//   {
//     tab: "Talent", color: "#FF6B00", tag: "Talent and capability building",
//     title: "The right engineers, productive from day one",
//     text: "Engineers trained on your tools, ready for contract, project or full-time roles.",
//     points: ["Recruitment and staffing", "Expert-led CAD, CAM, CAE and PLM training", "Job-ready engineering graduates"],
//     cta: "Discuss your hiring", link: ["Explore talent services", "/service/TalentAcquisition"],
//     metric: ["300+", "engineers placed last year"],
//     stats: [["100+", "Freshers trained last year"], ["Day 1", "Productivity on your tools"], ["4", "Talent services"]],
//   },
// ];

// /* card details, in the same order as SLIDES: [icon, (unused), bar %, heading, description] */
// const CARDS = [
//   [Building2, 0, 100, "We engineer outcomes, not just software", "We study your products and process first, then engineer the solution around them."],
//   [Layers, 0, 30, "Nothing re-keyed between teams", "PLM creates, ALM connects and SLM learns."],
//   [Cpu, 1, 50, "Quote to NC on one platform", "One data model across design, electrode and machining."],
//   [Workflow, 2, 70, "Our 5-step method", "Study, standardise, automate, enable and sustain."],
//   [Users, 2, 100, "Scale your team up or down", "Recruitment, staffing, training and fresher placement."],
// ];

// /* gradient partners for each accent colour */
// const BLEND = { "#00D2FF": "#FF6B00", "#40AA1D": "#2DD4BF", "#ED8B00": "#FF9A2E", "#FF6B00": "#FBBF24" };

// /* ------------------------------------------------------------------ */
// /*  FIVE MACHINES, one per slide                                       */
// /*    0 Drone · 1 Robot arm · 2 Engine piston · 3 Crane · 4 Turbine    */
// /*                                                                     */
// /*  Each machine has five parts, listed top-most first, base last.     */
// /*  The base is built first and the top part lands last.               */
// /*    at   = joint position when assembled (for the lock-in pulse)     */
// /*    from = offset the part flies in from                             */
// /* ------------------------------------------------------------------ */

// const mix = (a, b, t) => {
//   const p = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
//   return "#" + [0, 1, 2].map((i) => Math.round(p(b, i) + (p(a, i) - p(b, i)) * t).toString(16).padStart(2, "0")).join("");
// };
// const bolts = (pts, color) => pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" fill={color} stroke="none" />);
// const hatch = "url(#asm-hatch)";
// const haz = "url(#asm-haz)";
// const TAU = Math.PI * 2;
// const DEG = 180 / Math.PI;
// const rot = (d, x, y) => `rotate(${d.toFixed(2)} ${x} ${y})`;

// /* A <g> whose transform follows the shared clock.
//    ck.w   loops 0 → 1 every CLOCK_SECONDS
//    ck.run eases 0 → 1 once the machine is built, so every motion starts from the assembled pose */
// function Tf({ ck, fn, children }) {
//   const ref = useRef(null);
//   const v = useTransform([ck.w, ck.run], ([w, r]) => fn(w, r));
//   useLayoutEffect(() => { if (ref.current) ref.current.setAttribute("transform", v.get()); }, [v]);
//   useMotionValueEvent(v, "change", (val) => { if (ref.current) ref.current.setAttribute("transform", val); });
//   return <g ref={ref}>{children}</g>;
// }

// /* working motions */
// const robotAng = (w, r) => [14 * r * Math.sin(TAU * w), 20 * r * Math.sin(TAU * w + 1.2), 26 * r * Math.sin(TAU * w + 2.4)];
// const robotPose = {
//   upper: (w, r) => rot(robotAng(w, r)[0], 300, 500),
//   fore: (w, r) => { const [a, b] = robotAng(w, r); return `${rot(a, 300, 500)} ${rot(b, 230, 290)}`; },
//   wrist: (w, r) => { const [a, b, g] = robotAng(w, r); return `${rot(a, 300, 500)} ${rot(b, 230, 290)} ${rot(g, 400, 170)}`; },
// };
// const jaw = (dir) => (w, r) => `translate(${(dir * 7 * r * (0.5 + 0.5 * Math.sin(TAU * 2 * w))).toFixed(2)} 0)`;

// const CR = 34, CL = 148; /* crank radius, rod length */
// const engTh = (w, r) => TAU * 3 * w * r;
// const enginePose = {
//   crank: (w, r) => rot(engTh(w, r) * DEG, 300, 372),
//   piston: (w, r) => { const th = engTh(w, r); return `translate(0 ${(182 - CR * Math.cos(th) - Math.sqrt(CL * CL - (CR * Math.sin(th)) ** 2)).toFixed(2)})`; },
//   rod: (w, r) => {
//     const th = engTh(w, r), sx = CR * Math.sin(th);
//     return `translate(${sx.toFixed(2)} ${(CR - CR * Math.cos(th)).toFixed(2)}) ${rot(-Math.asin(sx / CL) * DEG, 300, 338)}`;
//   },
// };

// const slewA = (w, r) => 0.7 * r * Math.sin(TAU * w);
// const hoistY = (w, r) => 36 * r * Math.sin(TAU * 2 * w + 0.8);
// const trolleyX = (w, r) => 60 * r * Math.sin(TAU * w + 1);
// const cranePose = {
//   slew: (w, r) => `translate(300 0) scale(${Math.cos(slewA(w, r)).toFixed(3)} 1) translate(-300 0)`,
//   trolley: (w, r) => `translate(${((180 + trolleyX(w, r)) * Math.cos(slewA(w, r)) - 180).toFixed(2)} 0)`,
//   cable: (w, r) => `translate(0 116) scale(1 ${((180 + hoistY(w, r)) / 180).toFixed(3)}) translate(0 -116)`,
//   load: (w, r) => `translate(0 ${hoistY(w, r).toFixed(2)})`,
// };

// const turbinePose = (w, r) => rot(360 * w * r, 300, 190);

// /* ---------- 0. DRONE ---------- */
// const DRONE = {
//   code: "DR-01", name: "Quadcopter", hover: 7, viewBox: "0 -20 600 420", ground: null,
//   parts: [
//     {
//       at: [300, 130], from: [0, -230],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           {[112, 488].map((px) => (
//             <Tf key={px} ck={ck} fn={(w, r) => `translate(${px} 124) scale(${Math.cos(TAU * 12 * w * r).toFixed(3)} 1) translate(${-px} -124)`}>
//               <ellipse cx={px} cy="124" rx="86" ry="7" fill={f} />
//               <ellipse cx={px} cy="124" rx="86" ry="7" fill={hatch} stroke="none" />
//             </Tf>
//           ))}
//           <circle cx="112" cy="124" r="9" fill={hub} />
//           <circle cx="488" cy="124" r="9" fill={hub} />
//         </g>
//       ),
//     },
//     {
//       at: [300, 160], from: [-150, -170],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="92" y="134" width="40" height="46" rx="5" fill={f} />
//           <rect x="468" y="134" width="40" height="46" rx="5" fill={f} />
//           <rect x="92" y="134" width="14" height="46" rx="5" fill={hatch} stroke="none" />
//           <rect x="468" y="134" width="14" height="46" rx="5" fill={hatch} stroke="none" />
//           <rect x="96" y="160" width="32" height="8" fill={haz} stroke="none" />
//           <rect x="472" y="160" width="32" height="8" fill={haz} stroke="none" />
//         </g>
//       ),
//     },
//     {
//       at: [300, 205], from: [150, -120],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <polygon points="230,196 230,222 112,190 112,166" fill={f} />
//           <polygon points="370,196 370,222 488,190 488,166" fill={f} />
//           <polygon points="230,196 230,222 112,190 112,166" fill={hatch} stroke="none" />
//           <polygon points="370,196 370,222 488,190 488,166" fill={hatch} stroke="none" />
//           {bolts([[222, 209], [378, 209]], s)}
//         </g>
//       ),
//     },
//     {
//       at: [300, 262], from: [-170, 120],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="292" y="248" width="16" height="16" fill={f} />
//           <circle cx="300" cy="282" r="24" fill={hub} />
//           <circle cx="300" cy="282" r="10" fill={f} />
//           <circle cx="306" cy="276" r="3" fill={s} stroke="none" />
//         </g>
//       ),
//     },
//     {
//       at: [300, 220], from: [0, 190],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="238" y="246" width="12" height="86" fill={f} />
//           <rect x="350" y="246" width="12" height="86" fill={f} />
//           <rect x="220" y="330" width="48" height="9" rx="2" fill={hub} />
//           <rect x="332" y="330" width="48" height="9" rx="2" fill={hub} />
//           <rect x="226" y="190" width="148" height="62" rx="16" fill={f} />
//           <rect x="226" y="190" width="60" height="62" rx="16" fill={hatch} stroke="none" />
//           <rect x="258" y="228" width="84" height="10" fill={haz} stroke="none" />
//           <circle cx="300" cy="212" r="9" fill={hub} />
//           {bolts([[246, 205], [354, 205]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 1. ROBOT ARM ---------- */
// const ROBOT = {
//   code: "RA-02", name: "Robot arm", viewBox: "120 -10 640 690", ground: [120, 760, 646],
//   parts: [
//     {
//       at: [473, 183], from: [230, -50],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.wrist}>
//         <g transform="translate(473 183) rotate(100)">
//           <Tf ck={ck} fn={jaw(-1)}><polygon points="-30,-50 -30,-112 -10,-112 -10,-84 -16,-84 -16,-50" fill={f} /></Tf>
//           <Tf ck={ck} fn={jaw(1)}><polygon points="30,-50 30,-112 10,-112 10,-84 16,-84 16,-50" fill={f} /></Tf>
//           <rect x="-30" y="-52" width="60" height="52" rx="3" fill={f} />
//           <rect x="-30" y="-52" width="60" height="52" rx="3" fill={hatch} stroke="none" />
//           <rect x="-18" y="-30" width="36" height="14" fill={haz} stroke="none" />
//           {bolts([[-21, -42], [21, -42], [-21, -8], [21, -8]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [400, 170], from: [160, -190],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.wrist}>
//         <g transform="translate(400 170) rotate(100)">
//           <rect x="-24" y="-64" width="48" height="64" rx="4" fill={f} />
//           <rect x="-24" y="-64" width="48" height="64" rx="4" fill={hatch} stroke="none" />
//           <rect x="-30" y="-74" width="60" height="10" fill={hub} />
//           <circle r="30" fill={hub} />
//           <circle r="11" fill={f} />
//           {bolts([[-18, -48], [18, -48]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [230, 290], from: [-40, -210],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.fore}>
//         <g transform="translate(230 290) rotate(54.8)">
//           <polygon points="-34,0 34,0 24,-208 -24,-208" fill={f} />
//           <polygon points="-34,0 -12,0 -8,-208 -24,-208" fill={hatch} stroke="none" />
//           <rect x="-26" y="-130" width="52" height="24" fill={haz} stroke="none" />
//           <rect x="-30" y="-216" width="60" height="12" fill={hub} />
//           <circle r="30" fill={hub} />
//           <circle r="10" fill={f} />
//           {bolts([[-14, -190], [14, -190]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [300, 500], from: [-210, 40],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.upper}>
//         <g transform="translate(300 500) rotate(-18.5)">
//           <polygon points="-40,0 40,0 30,-221 -30,-221" fill={f} />
//           <polygon points="-40,0 -14,0 -10,-221 -30,-221" fill={hatch} stroke="none" />
//           <rect x="-32" y="-150" width="64" height="26" fill={haz} stroke="none" />
//           <circle r="44" fill={hub} />
//           <circle r="16" fill={f} />
//           <circle cy="-221" r="38" fill={hub} />
//           <circle cy="-221" r="13" fill={f} />
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [300, 570], from: [0, 150],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="170" y="604" width="260" height="34" rx="3" fill={f} />
//           <rect x="225" y="520" width="150" height="84" rx="5" fill={f} />
//           <rect x="225" y="520" width="60" height="84" rx="5" fill={hatch} stroke="none" />
//           <rect x="300" y="548" width="60" height="22" fill={haz} stroke="none" />
//           <circle cx="300" cy="500" r="56" fill={hub} />
//           <circle cx="300" cy="500" r="22" fill={f} />
//           {bolts([[190, 621], [410, 621], [243, 590], [357, 590]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 2. ENGINE PISTON ---------- */
// const ENGINE = {
//   code: "EP-03", name: "Piston engine", viewBox: "0 -60 600 640", ground: null,
//   parts: [
//     { /* cylinder head */
//       at: [300, 110], from: [-180, -170],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="292" y="18" width="16" height="24" fill={hub} />
//           <rect x="284" y="40" width="32" height="8" fill={f} />
//           <rect x="252" y="108" width="10" height="20" fill={hub} />
//           <rect x="338" y="108" width="10" height="20" fill={hub} />
//           <rect x="200" y="46" width="200" height="64" rx="6" fill={f} />
//           <rect x="200" y="46" width="70" height="64" rx="6" fill={hatch} stroke="none" />
//           <rect x="230" y="82" width="140" height="12" fill={haz} stroke="none" />
//           {bolts([[214, 60], [386, 60], [214, 98], [386, 98]], s)}
//         </g>
//       ),
//     },
//     { /* piston */
//       at: [300, 190], from: [200, -120],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={enginePose.piston}>
//         <g>
//           <rect x="232" y="130" width="136" height="80" rx="6" fill={f} />
//           <rect x="232" y="130" width="50" height="80" rx="6" fill={hatch} stroke="none" />
//           <rect x="232" y="140" width="136" height="5" fill={hub} />
//           <rect x="232" y="152" width="136" height="5" fill={hub} />
//           <rect x="232" y="164" width="136" height="5" fill={hub} />
//           <circle cx="300" cy="190" r="17" fill={hub} />
//           <circle cx="300" cy="190" r="7" fill={f} />
//         </g>
//         </Tf>
//       ),
//     },
//     { /* connecting rod */
//       at: [300, 338], from: [-200, 60],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={enginePose.rod}>
//         <g>
//           <polygon points="288,332 312,332 306,196 294,196" fill={f} />
//           <polygon points="288,332 298,332 297,196 294,196" fill={hatch} stroke="none" />
//           <circle cx="300" cy="190" r="11" fill={hub} />
//           <circle cx="300" cy="338" r="22" fill={hub} />
//           <circle cx="300" cy="338" r="9" fill={f} />
//         </g>
//         </Tf>
//       ),
//     },
//     { /* crankshaft */
//       at: [300, 400], from: [200, 130],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={enginePose.crank}>
//         <g>
//           <circle cx="300" cy="372" r="40" fill={hub} />
//           <path d="M260,372 A40,40 0 0 0 340,372 Z" fill={f} />
//           <path d="M260,372 A40,40 0 0 0 340,372 Z" fill={hatch} stroke="none" />
//           <rect x="250" y="368" width="100" height="8" fill={haz} stroke="none" />
//           <circle cx="300" cy="372" r="11" fill={f} />
//           <circle cx="300" cy="338" r="9" fill={f} />
//         </g>
//         </Tf>
//       ),
//     },
//     { /* block + oil pan */
//       at: [300, 400], from: [0, 210],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="200" y="110" width="26" height="292" fill={f} />
//           <rect x="374" y="110" width="26" height="292" fill={f} />
//           <rect x="200" y="110" width="12" height="292" fill={hatch} stroke="none" />
//           <polygon points="176,400 424,400 404,462 196,462" fill={f} />
//           <polygon points="176,400 260,400 250,462 196,462" fill={hatch} stroke="none" />
//           <rect x="260" y="430" width="80" height="12" fill={haz} stroke="none" />
//           {bolts([[190, 412], [410, 412]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 3. TOWER CRANE ---------- */
// const CRANE = {
//   code: "CR-04", name: "Tower crane", viewBox: "40 -100 580 680", ground: [40, 620, 562],
//   parts: [
//     { /* trolley, cable, hook and load */
//       at: [480, 114], from: [200, 150],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={cranePose.trolley}>
//           <rect x="460" y="102" width="40" height="14" fill={hub} />
//           <Tf ck={ck} fn={cranePose.cable}>
//             <line x1="480" y1="116" x2="480" y2="296" strokeWidth="2" />
//           </Tf>
//           <Tf ck={ck} fn={cranePose.load}>
//             <rect x="464" y="296" width="32" height="30" fill={f} />
//             <rect x="464" y="296" width="12" height="30" fill={hatch} stroke="none" />
//             <path d="M480,326 v14 a14,14 0 1 1 -14,14" fill="none" />
//             <line x1="480" y1="332" x2="450" y2="388" strokeWidth="2" />
//             <line x1="480" y1="332" x2="510" y2="388" strokeWidth="2" />
//             <rect x="436" y="386" width="88" height="46" fill={f} />
//             <rect x="436" y="386" width="88" height="46" fill={haz} stroke="none" opacity="0.7" />
//           </Tf>
//         </Tf>
//       ),
//     },
//     { /* jib, counter-jib, apex */
//       at: [300, 104], from: [-230, -150],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={cranePose.slew}>
//         <g>
//           <polygon points="282,82 300,10 318,82" fill={f} />
//           <line x1="300" y1="10" x2="566" y2="82" strokeWidth="2" />
//           <line x1="300" y1="10" x2="125" y2="86" strokeWidth="2" />
//           <rect x="300" y="80" width="270" height="22" fill={f} />
//           <rect x="300" y="80" width="270" height="22" fill={hatch} stroke="none" />
//           <polyline points="300,102 330,80 360,102 390,80 420,102 450,80 480,102 510,80 540,102 570,80" fill="none" strokeWidth="2" />
//           <rect x="110" y="84" width="190" height="18" fill={f} />
//           <rect x="116" y="102" width="58" height="38" fill={f} />
//           <rect x="116" y="102" width="58" height="38" fill={haz} stroke="none" />
//           {bolts([[290, 93], [560, 91]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     { /* slewing unit and cab */
//       at: [300, 138], from: [220, -60],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={cranePose.slew}>
//         <g>
//           <rect x="250" y="110" width="100" height="22" fill={f} />
//           <rect x="262" y="132" width="76" height="8" fill={hub} />
//           <rect x="352" y="100" width="38" height="34" rx="3" fill={f} />
//           <rect x="376" y="106" width="10" height="14" fill={hub} />
//           <rect x="250" y="110" width="40" height="22" fill={hatch} stroke="none" />
//         </g>
//         </Tf>
//       ),
//     },
//     { /* mast */
//       at: [300, 490], from: [-220, 40],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="270" y="140" width="60" height="350" fill={f} />
//           <rect x="270" y="140" width="60" height="350" fill={hatch} stroke="none" />
//           <polyline points="270,490 330,420 270,350 330,280 270,210 330,140" fill="none" strokeWidth="2" />
//           <rect x="270" y="446" width="60" height="26" fill={haz} stroke="none" />
//         </g>
//       ),
//     },
//     { /* foundation and ballast */
//       at: [300, 520], from: [0, 160],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="190" y="520" width="220" height="42" rx="3" fill={f} />
//           <rect x="190" y="520" width="80" height="42" rx="3" fill={hatch} stroke="none" />
//           <rect x="204" y="490" width="62" height="30" fill={f} />
//           <rect x="334" y="490" width="62" height="30" fill={f} />
//           <rect x="204" y="490" width="62" height="30" fill={haz} stroke="none" opacity="0.7" />
//           <rect x="258" y="484" width="84" height="10" fill={hub} />
//           {bolts([[206, 541], [394, 541]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 4. WIND TURBINE ---------- */
// const bladeAngles = [0, 120, 240];
// const TURBINE = {
//   code: "WT-05", name: "Wind turbine", viewBox: "60 -80 480 570", ground: [60, 540, 470],
//   parts: [
//     { /* blades */
//       at: [300, 190], from: [0, -170],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={turbinePose}>
//         <g>
//           {bladeAngles.map((a) => (
//             <g key={a} transform={`translate(300 190) rotate(${a})`}>
//               <polygon points="-12,-28 -5,-165 4,-160 14,-28" fill={f} />
//               <polygon points="-12,-28 -5,-165 -1,-163 -1,-28" fill={hatch} stroke="none" />
//             </g>
//           ))}
//         </g>
//         </Tf>
//       ),
//     },
//     { /* hub and spinner */
//       at: [300, 190], from: [-160, -60],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={turbinePose}>
//         <g>
//           <circle cx="300" cy="190" r="28" fill={f} />
//           <circle cx="300" cy="190" r="18" fill={hub} />
//           <circle cx="300" cy="190" r="8" fill={f} />
//           {bolts([[300, 168], [322, 190], [300, 212], [278, 190]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     { /* nacelle */
//       at: [300, 216], from: [180, -100],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="240" y="162" width="120" height="56" rx="14" fill={f} />
//           <rect x="240" y="162" width="44" height="56" rx="14" fill={hatch} stroke="none" />
//           <rect x="252" y="206" width="96" height="8" fill={haz} stroke="none" />
//         </g>
//       ),
//     },
//     { /* tower */
//       at: [300, 432], from: [-200, 40],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <polygon points="290,216 310,216 330,432 270,432" fill={f} />
//           <polygon points="290,216 298,216 304,432 270,432" fill={hatch} stroke="none" />
//           <rect x="281" y="340" width="38" height="22" fill={haz} stroke="none" />
//           <rect x="293" y="384" width="14" height="40" fill={hub} />
//           <rect x="264" y="432" width="72" height="8" fill={hub} />
//         </g>
//       ),
//     },
//     { /* foundation */
//       at: [300, 440], from: [0, 150],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="235" y="440" width="130" height="30" rx="3" fill={f} />
//           <rect x="235" y="440" width="50" height="30" rx="3" fill={hatch} stroke="none" />
//           {bolts([[250, 455], [350, 455]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// const MACHINES = [DRONE, ROBOT, ENGINE, CRANE, TURBINE];

// const N = 5;
// const clamp01 = (x) => Math.min(1, Math.max(0, x));
// const smooth = (a, b, x) => {
//   const t = clamp01((x - a) / (b - a));
//   return t * t * (3 - 2 * t);
// };

// /*  One clock t runs 0 → 1 every SLIDE_SECONDS, on its own, no scroll.
//     0.04–0.46  parts fly in and lock together, base first
//     0.46–0.56  machine starts up: rotors spin, arm swings, piston fires...
//     0.56–0.95  machine keeps working
//     0.96–1     parts fade, loop restarts                               */
// function MachinePart({ part, i, t, c, ck }) {
//   const k = N - 1 - i;
//   const aS = 0.04 + k * 0.07, aE = aS + 0.14;

//   const x = useTransform(t, (v) => (1 - smooth(aS, aE, v)) * part.from[0]);
//   const y = useTransform(t, (v) => (1 - smooth(aS, aE, v)) * part.from[1]);
//   const opacity = useTransform(t, (v) => Math.min(1, smooth(aS, aE, v) * 3) * (1 - smooth(0.95, 1, v)));
//   const ringR = useTransform(t, (v) => 8 + clamp01((v - aE) / 0.08) * 30);
//   const ringO = useTransform(t, (v) => {
//     const d = (v - aE) / 0.08;
//     return d < 0 || d > 1 ? 0 : 0.9 * (1 - d);
//   });

//   const body = mix(c, "#0D1220", i % 2 ? 0.3 : 0.4);

//   return (
//     <>
//       {i < N - 1 && <motion.circle cx={part.at[0]} cy={part.at[1]} r={ringR} fill="none" stroke={c} strokeWidth="2.5" style={{ opacity: ringO }} />}
//       <motion.g
//         style={{ x, y, opacity }}
//         stroke={c}
//         strokeWidth="3"
//         strokeLinejoin="round"
//         strokeLinecap="round"
//       >
//         {part.draw({ f: body, s: c, hub: "#070B14", ck })}
//       </motion.g>
//     </>
//   );
// }

// function Assembly({ color: c, index, reduce }) {
//   const t = useMotionValue(reduce ? 0.5 : 0);
//   const [phase, setPhase] = useState(reduce ? "Assembled" : "Assembling");
//   const machine = MACHINES[index % MACHINES.length];
//   const w = useMotionValue(0);
//   const run = useTransform(t, (v) => (reduce ? 0 : smooth(0.46, 0.56, v)));
//   const ck = { w, run };

//   useEffect(() => {
//     if (reduce) return;
//     const ctl = animate(t, [0, 1], { duration: SLIDE_SECONDS, ease: "linear", repeat: Infinity });
//     const clock = animate(w, [0, 1], { duration: CLOCK_SECONDS, ease: "linear", repeat: Infinity });
//     return () => { ctl.stop(); clock.stop(); };
//   }, [reduce, t, w]);

//   useMotionValueEvent(t, "change", (v) => {
//     const next = v < 0.46 ? "Assembling" : "Running";
//     setPhase((p) => (p === next ? p : next));
//   });

//   return (
//     <div className="relative h-60 w-full overflow-hidden rounded-lg border border-white/[0.06] bg-[#05080F] sm:h-72">
//       <div
//         className="pointer-events-none absolute inset-0 opacity-60"
//         style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
//       />
//       <svg viewBox={machine.viewBox} className="relative h-full w-full" role="img" aria-label={`${machine.name} assembling and disassembling`}>
//         <defs>
//           <pattern id="asm-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
//             <line x1="0" y1="0" x2="0" y2="8" stroke={c} strokeWidth="1.6" opacity="0.3" />
//           </pattern>
//           <pattern id="asm-haz" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
//             <rect width="6" height="12" fill={c} opacity="0.7" />
//           </pattern>
//         </defs>
//         {machine.ground && (
//           <line x1={machine.ground[0]} x2={machine.ground[1]} y1={machine.ground[2]} y2={machine.ground[2]} stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeDasharray="8 8" />
//         )}
//         <Tf ck={ck} fn={(wv, r) => `translate(0 ${(-(machine.hover || 0) * r * Math.sin(TAU * 2 * wv)).toFixed(2)})`}>
//           {[...machine.parts.keys()].reverse().map((i) => (
//             <MachinePart key={`${machine.code}-${i}`} part={machine.parts[i]} i={i} t={t} c={c} ck={ck} />
//           ))}
//         </Tf>
//       </svg>

//       <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: c }}>
//         <span className="relative flex h-2 w-2">
//           {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: c }} />}
//           <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: c }} />
//         </span>
//         {phase}
//       </div>
//       <div className="pointer-events-none absolute bottom-3 right-3 font-mono text-[11px] uppercase tracking-wider text-slate-400">
//         {machine.code} · {machine.name}
//       </div>
//     </div>
//   );
// }

// const slideMotion = {
//   enter: (d) => ({ opacity: 0, x: d * 40 }),
//   center: { opacity: 1, x: 0 },
//   exit: (d) => ({ opacity: 0, x: d * -40 }),
// };
// const cardMotion = {
//   enter: (d) => ({ opacity: 0, x: d * 60, scale: 0.96, rotateY: d * 8 }),
//   center: { opacity: 1, x: 0, scale: 1, rotateY: 0 },
//   exit: (d) => ({ opacity: 0, x: d * -60, scale: 0.96, rotateY: d * -8 }),
// };

// const control = "flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] text-slate-200 transition hover:bg-white/10 active:scale-90";
// const button = "inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all";

// export default function HeroSection() {
//   const reduce = useReducedMotion();
//   const [index, setIndex] = useState(0);
//   const [hovered, setHovered] = useState(false);
//   const [stopped, setStopped] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const rotateX = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
//   const rotateY = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });

//   const slide = SLIDES[index];
//   const [Icon, , fill, cardTitle, cardText] = CARDS[index];
//   const c = slide.color;
//   const [linkLabel, href] = slide.link;
//   const words = slide.title.split(" ");

//   const [direction, setDirection] = useState(1);
//   const mx = useSpring(0, { stiffness: 40, damping: 18 });
//   const my = useSpring(0, { stiffness: 40, damping: 18 });
//   const glowX2 = useTransform(mx, (v) => -v * 0.75);
//   const glowY2 = useTransform(my, (v) => -v * 0.8);
//   const cx = useMotionValue(-300);
//   const cy = useMotionValue(-300);
//   const spot = useMotionTemplate`radial-gradient(320px circle at ${cx}px ${cy}px, ${c}29, transparent 70%)`;

//   const parallax = (e) => {
//     if (reduce) return;
//     const r = e.currentTarget.getBoundingClientRect();
//     mx.set(((e.clientX - r.left) / r.width - 0.5) * 80);
//     my.set(((e.clientY - r.top) / r.height - 0.5) * 60);
//   };

//   const go = (n) => {
//     setDirection(n < index ? -1 : 1);
//     setIndex((n + SLIDES.length) % SLIDES.length);
//     setProgress(0);
//   };

//   useEffect(() => {
//     if (hovered || stopped || reduce) return;
//     const timer = setInterval(() => setProgress((p) => Math.min(100, p + 5 / SLIDE_SECONDS)), 50);
//     return () => clearInterval(timer);
//   }, [hovered, stopped, reduce, index]);

//   useEffect(() => {
//     if (progress >= 100) go(index + 1);
//   }, [progress]);

//   const scrollTo = (e, target) => {
//     const el = document.getElementById(target.slice(1));
//     if (!el) return;
//     e.preventDefault();
//     el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
//   };

//   const tilt = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     cx.set(e.clientX - r.left);
//     cy.set(e.clientY - r.top);
//     if (reduce) return;
//     rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 12);
//     rotateX.set((0.5 - (e.clientY - r.top) / r.height) * 12);
//   };

//   const secondary = `${button} border border-white/15 bg-white/[0.04] hover:bg-white/10`;

//   return (
//     <section
//       tabIndex={0}
//       onMouseMove={parallax}
//       aria-roledescription="carousel"
//       aria-label="GMMSPL solutions"
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       onKeyDown={(e) => {
//         if (e.key === "ArrowRight") go(index + 1);
//         if (e.key === "ArrowLeft") go(index - 1);
//       }}
//       className="relative overflow-hidden border-b border-white/10 bg-[#090D16] pb-16 pt-10 text-slate-100 outline-none md:pb-24 md:pt-14"
//     >
//       {/* grid, glows and particles */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <motion.div
//           animate={reduce ? undefined : { backgroundPosition: ["0px 0px", "64px 64px"] }}
//           transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
//           className="h-full w-full opacity-[0.14]"
//           style={{
//             backgroundImage: "linear-gradient(to right, rgba(0,210,255,.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,210,255,.22) 1px, transparent 1px)",
//             backgroundSize: "64px 64px",
//             maskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
//             WebkitMaskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
//           }}
//         />
//         <motion.div style={{ x: mx, y: my }} className="absolute -left-24 -top-24">
//           <motion.div animate={reduce ? undefined : { x: [0, 36, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} className="h-96 w-96 rounded-full blur-3xl transition-colors duration-700" style={{ background: `${c}26` }} />
//         </motion.div>
//         <motion.div style={{ x: glowX2, y: glowY2 }} className="absolute bottom-0 right-0">
//           <motion.div animate={reduce ? undefined : { x: [0, -32, 0], y: [0, 28, 0], scale: [1, 1.1, 1] }} transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }} className="h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />
//         </motion.div>
//         {!reduce && [12, 28, 46, 63, 78, 91].map((left, i) => (
//           <motion.span
//             key={left}
//             className="absolute -bottom-2 h-1 w-1 rounded-full bg-[#00D2FF]/60"
//             style={{ left: `${left}%` }}
//             animate={{ y: [0, -620], opacity: [0, 0.8, 0] }}
//             transition={{ duration: 9 + (i % 3) * 3, repeat: Infinity, delay: i * 1.3 }}
//           />
//         ))}
//       </div>

//       <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
//         {/* left: copy */}
//         <div className="lg:col-span-7">
//           <AnimatePresence mode="wait" custom={direction}>
//             <motion.div
//               key={slide.tab}
//               custom={direction}
//               variants={slideMotion}
//               initial="enter"
//               animate="center"
//               exit="exit"
//               transition={{ duration: 0.35 }}
//               onPanEnd={(_, info) => {
//                 if (info.offset.x < -60) go(index + 1);
//                 else if (info.offset.x > 60) go(index - 1);
//               }}
//               style={{ touchAction: "pan-y" }}
//             >
//               <div className="flex flex-wrap items-center gap-3">
//                 <span className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: c }}>// {slide.tag}</span>
//                 <Badge variant="outline" className="font-mono text-[11px]" style={{ color: c, borderColor: `${c}66`, background: `${c}1a` }}>{slide.tab}</Badge>
//               </div>

//               {slide.logos && (
//                 <div className="mt-4 flex flex-wrap gap-3">
//                   {slide.logos.map(([name, src], i) => (
//                     <motion.div
//                       key={name}
//                       initial={{ opacity: 0, y: 14 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: 0.1 + i * 0.08 }}
//                       whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
//                       className="inline-flex h-12 items-center rounded-xl border bg-[#0B1318]/90 px-4"
//                       style={{ borderColor: `${c}66` }}
//                     >
//                       <BrandLogo src={src} alt={`${name} logo`} fallbackText={name} className="h-8 w-auto max-w-[150px]" />
//                     </motion.div>
//                   ))}
//                 </div>
//               )}

//               <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-[56px]">
//                 {words.map((w, i) => (
//                   <span key={i} className="inline-block overflow-hidden pb-1">
//                     <motion.span
//                       initial={{ y: reduce ? 0 : "110%" }}
//                       animate={{ y: 0 }}
//                       transition={{ duration: 0.55, delay: 0.1 + i * 0.045 }}
//                       className={`inline-block ${i >= words.length - 3 ? "bg-clip-text text-transparent" : ""}`}
//                       style={i >= words.length - 3 ? { backgroundImage: `linear-gradient(90deg, ${c}, ${BLEND[c]})` } : undefined}
//                     >
//                       {w}
//                     </motion.span>
//                   </span>
//                 ))}
//               </h1>
//               <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{slide.text}</p>

//               <ul className="mt-6 space-y-2.5">
//                 {slide.points.map((point, i) => (
//                   <motion.li key={point} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 + i * 0.1 }} className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white">
//                     <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: c }} />
//                     {point}
//                   </motion.li>
//                 ))}
//               </ul>

//               <div className="mt-8 flex flex-wrap gap-3.5">
//                 <a href="#contact" onClick={(e) => scrollTo(e, "#contact")} className={`group relative overflow-hidden ${button} bg-[#FF6B00] shadow-[0_0_24px_rgba(255,107,0,0.35)] hover:bg-[#E05E00] hover:shadow-[0_0_36px_rgba(255,107,0,0.6)]`}>
//                   <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
//                   {slide.cta} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//                 </a>
//                 {href.startsWith("#") ? (
//                   <a href={href} onClick={(e) => scrollTo(e, href)} className={secondary}>{linkLabel}</a>
//                 ) : (
//                   <Link to={href} className={secondary}>{linkLabel}</Link>
//                 )}
//               </div>
//             </motion.div>
//           </AnimatePresence>

//           <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
//             <div className="flex items-center gap-2">
//               {SLIDES.map((s, i) => (
//                 <button key={s.tab} type="button" onClick={() => go(i)} aria-label={`Show ${s.tab} slide`} aria-current={i === index} className={`h-2.5 overflow-hidden rounded-full bg-white/20 transition-all ${i === index ? "w-14" : "w-2.5 hover:bg-white/40"}`}>
//                   {i === index && <span className="block h-full rounded-full" style={{ width: `${reduce ? 100 : progress}%`, background: c }} />}
//                 </button>
//               ))}
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="mr-2 font-mono text-xs text-slate-400">0{index + 1} / 0{SLIDES.length}</span>
//               <button type="button" className={control} onClick={() => setStopped((v) => !v)} aria-label={stopped ? "Resume autoplay" : "Pause autoplay"}>
//                 {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
//               </button>
//               <button type="button" className={control} onClick={() => go(index - 1)} aria-label="Previous slide"><ChevronLeft className="h-4 w-4" /></button>
//               <button type="button" className={control} onClick={() => go(index + 1)} aria-label="Next slide"><ChevronRight className="h-4 w-4" /></button>
//             </div>
//           </div>
//         </div>

//         {/* right: assembly card */}
//         <div className="lg:col-span-5" style={{ perspective: 1100 }}>
//           <AnimatePresence mode="wait" custom={direction}>
//           <motion.div key={index} custom={direction} variants={cardMotion} initial="enter" animate="center" exit="exit" transition={{ duration: 0.4 }}>
//           <motion.div
//             animate={reduce ? undefined : { y: [0, -6, 0] }}
//             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//             onMouseMove={tilt}
//             onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }}
//             style={{ rotateX, rotateY }}
//             className="group relative overflow-hidden rounded-2xl p-[1.5px]"
//           >
//             {!reduce && (
//               <motion.div
//                 aria-hidden="true"
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
//                 className="pointer-events-none absolute -inset-[70%] opacity-40 group-hover:opacity-100"
//                 style={{ backgroundImage: `conic-gradient(transparent 0deg, ${c} 70deg, transparent 140deg, ${BLEND[c]} 230deg, transparent 300deg)` }}
//               />
//             )}
//             <div className="relative rounded-[15px] border bg-[#0D1220] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-8" style={{ borderColor: `${c}66` }}>
//               <motion.div aria-hidden="true" style={{ background: spot }} className="pointer-events-none absolute inset-0 rounded-[15px] opacity-0 transition-opacity group-hover:opacity-100" />
//               <div className="flex items-center justify-between border-b border-white/10 pb-4">
//                 <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: c }}>GMMSPL // {slide.tab}</span>
//                 <span className="flex h-10 w-10 items-center justify-center rounded-xl border" style={{ color: c, borderColor: `${c}73`, background: `${c}26` }}>
//                   <Icon className="h-5 w-5" />
//                 </span>
//               </div>

//               <div className="mt-6 rounded-xl border border-white/10 bg-[#070B14] p-5">
//                 <Assembly color={c} index={index} reduce={reduce} />
//                 <div className="mt-4 flex items-center justify-between">
//                   <span className="font-mono text-xs uppercase tracking-widest text-slate-400">{slide.metric[1]}</span>
//                   <motion.span animate={reduce ? undefined : { rotate: [0, 18, -12, 0], scale: [1, 1.2, 1] }} transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.5 }}>
//                     <Sparkles className="h-4 w-4 text-[#FF6B00]" />
//                   </motion.span>
//                 </div>
//                 <div className="mt-2 font-display text-4xl font-bold text-white">{slide.metric[0]}</div>
//                 <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
//                   <motion.div key={index} initial={{ width: 0 }} animate={{ width: `${fill}%` }} transition={{ duration: 1.1 }} className="relative h-full overflow-hidden rounded-full" style={{ background: `linear-gradient(90deg, ${c}, ${BLEND[c]})` }}>
//                     {!reduce && <motion.span animate={{ x: ["-100%", "400%"] }} transition={{ duration: 2, repeat: Infinity, delay: 1.2 }} className="absolute inset-y-0 w-1/4 bg-white/40 blur-[2px]" />}
//                   </motion.div>
//                 </div>
//                 <h2 className="mt-5 font-display text-lg font-bold text-white">{cardTitle}</h2>
//                 <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{cardText}</p>
//               </div>

//               <div className="mt-5 grid grid-cols-3 gap-2.5">
//                 {slide.stats.map(([value, label], i) => (
//                   <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.09 }} whileHover={reduce ? undefined : { y: -3 }} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.06]">
//                     <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{label}</div>
//                     <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{value}</div>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//           </motion.div>
//           </AnimatePresence>
//         </div>
//       </div>
//     </section>
//   );
// }



//-----------------Hr Animation-----------------



// import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence, animate, useMotionTemplate, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform } from "framer-motion";
// import { ArrowUpRight, Building2, CheckCircle2, ChevronLeft, ChevronRight, Cpu, Layers, Pause, Play, Sparkles, Users, Workflow } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { BrandLogo } from "@/components/ui/BrandLogo";

// import ptcLogo from "@/assets/logo/ptc/ptc.png";
// import creoLogo from "@/assets/logo/ptc/creo.png";
// import windchillLogo from "@/assets/logo/ptc/windchill.png";
// import codebeamerLogo from "@/assets/logo/ptc/codebeamer.png";
// import cimatronLogo from "@/assets/logo/common/Cimatron_Logo.png";

// const SLIDE_SECONDS = 7;
// const CLOCK_SECONDS = 2; /* one working cycle of every machine */

// const SLIDES = [
//   {
//     tab: "GMMSPL", color: "#00D2FF", tag: "ISO certified · Since 2016",
//     title: "Your extended engineering arm for design, tooling and talent",
//     text: "We help Indian manufacturers design better products, build better tools and deploy the right talent.",
//     points: ["Product design: CAD, PLM and design automation", "Tool room: molds, dies, electrodes and NC programming", "Talent: recruitment, staffing and training"],
//     cta: "Talk to our team", link: ["Explore our solutions", "#solutions-bento"],
//     metric: ["1200+", "customers served"],
//     stats: [["350+", "Live installations"], ["10+", "Years in operation"], ["5", "States: MH, GJ, MP, KA, AP"]],
//   },
//   {
//     tab: "PTC", color: "#40AA1D", tag: "PTC digital thread",
//     title: "Connect product, software and service in one thread",
//     text: "CAD, PLM, ALM and SLM with PTC Creo, Windchill, Mathcad, Arbortext and Codebeamer.",
//     logos: [["PTC", ptcLogo], ["Creo", creoLogo], ["Windchill", windchillLogo], ["Codebeamer", codebeamerLogo]],
//     points: ["One source of truth for every design and BOM", "Requirements to release, fully traceable", "Field teams see the latest product data"],
//     cta: "Book a technical demo", link: ["Explore PTC suite", "#ptc-portfolio"],
//     metric: ["Up to 30%", "faster product launches"],
//     stats: [["PLM", "Product lifecycle"], ["ALM", "Software lifecycle"], ["SLM", "Service lifecycle"]],
//   },
//   {
//     tab: "Cimatron", color: "#ED8B00", tag: "Tool room transformation",
//     title: "From design to first-time-right tooling",
//     text: "Unified Cimatron workflows for molds, press tools, electrodes and NC programming.",
//     logos: [["Cimatron", cimatronLogo]],
//     points: ["Auto core, cavity, sliders and cooling", "Forming CAE, springback compensation and strip layout", "Collision checks before steel is cut"],
//     cta: "Request a tooling audit", link: ["View Cimatron", "#cimatron-portfolio"],
//     metric: ["Up to 50%", "faster mold design"],
//     stats: [["Up to 60%", "Faster die design"], ["Up to 80%", "Less electrode design time"], ["2.5–5", "Axis machining"]],
//   },
//   {
//     tab: "Automation", color: "#00D2FF", tag: "CAD automation and customization",
//     title: "Turn hours of design work into minutes",
//     text: "Automation for all CAD applications, built for your parts, drawings and standards.",
//     points: ["Custom drafting, modelling, BOM and symbol templates", "Repetitive design tasks scripted", "Role-based training on your live projects"],
//     cta: "Request a free demo", link: ["Explore automation", "/service/EngineeringAutomationPage"],
//     metric: ["Up to 70%", "less design and drafting time"],
//     stats: [["Up to 40%", "Faster design cycles"], ["Up to 50%", "More RFPs handled"], ["5", "Step delivery method"]],
//   },
//   {
//     tab: "Talent", color: "#FF6B00", tag: "Talent and capability building",
//     title: "The right engineers, productive from day one",
//     text: "Engineers trained on your tools, ready for contract, project or full-time roles.",
//     points: ["Recruitment and staffing", "Expert-led CAD, CAM, CAE and PLM training", "Job-ready engineering graduates"],
//     cta: "Discuss your hiring", link: ["Explore talent services", "/service/TalentAcquisition"],
//     metric: ["300+", "engineers placed last year"],
//     stats: [["100+", "Freshers trained last year"], ["Day 1", "Productivity on your tools"], ["4", "Talent services"]],
//   },
// ];

// /* card details, in the same order as SLIDES: [icon, (unused), bar %, heading, description] */
// const CARDS = [
//   [Building2, 0, 100, "We engineer outcomes, not just software", "We study your products and process first, then engineer the solution around them."],
//   [Layers, 0, 30, "Nothing re-keyed between teams", "PLM creates, ALM connects and SLM learns."],
//   [Cpu, 1, 50, "Quote to NC on one platform", "One data model across design, electrode and machining."],
//   [Workflow, 2, 70, "Our 5-step method", "Study, standardise, automate, enable and sustain."],
//   [Users, 2, 100, "Scale your team up or down", "Recruitment, staffing, training and fresher placement."],
// ];

// /* gradient partners for each accent colour */
// const BLEND = { "#00D2FF": "#FF6B00", "#40AA1D": "#2DD4BF", "#ED8B00": "#FF9A2E", "#FF6B00": "#FBBF24" };

// /* ------------------------------------------------------------------ */
// /*  FIVE MACHINES, one per slide                                       */
// /*    0 Drone · 1 Robot arm · 2 Engine piston · 3 Crane · 4 Engineer   */
// /*                                                                     */
// /*  Each machine has five parts, listed top-most first, base last.     */
// /*  The base is built first and the top part lands last.               */
// /*    at   = joint position when assembled (for the lock-in pulse)     */
// /*    from = offset the part flies in from                             */
// /* ------------------------------------------------------------------ */

// const mix = (a, b, t) => {
//   const p = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
//   return "#" + [0, 1, 2].map((i) => Math.round(p(b, i) + (p(a, i) - p(b, i)) * t).toString(16).padStart(2, "0")).join("");
// };
// const bolts = (pts, color) => pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" fill={color} stroke="none" />);
// const hatch = "url(#asm-hatch)";
// const haz = "url(#asm-haz)";
// const TAU = Math.PI * 2;
// const DEG = 180 / Math.PI;
// const rot = (d, x, y) => `rotate(${d.toFixed(2)} ${x} ${y})`;

// /* A <g> whose transform follows the shared clock.
//    ck.w   loops 0 → 1 every CLOCK_SECONDS
//    ck.run eases 0 → 1 once the machine is built, so every motion starts from the assembled pose */
// function Tf({ ck, fn, children }) {
//   const ref = useRef(null);
//   const v = useTransform([ck.w, ck.run], ([w, r]) => fn(w, r));
//   useLayoutEffect(() => { if (ref.current) ref.current.setAttribute("transform", v.get()); }, [v]);
//   useMotionValueEvent(v, "change", (val) => { if (ref.current) ref.current.setAttribute("transform", val); });
//   return <g ref={ref}>{children}</g>;
// }

// /* working motions */
// const robotAng = (w, r) => [14 * r * Math.sin(TAU * w), 20 * r * Math.sin(TAU * w + 1.2), 26 * r * Math.sin(TAU * w + 2.4)];
// const robotPose = {
//   upper: (w, r) => rot(robotAng(w, r)[0], 300, 500),
//   fore: (w, r) => { const [a, b] = robotAng(w, r); return `${rot(a, 300, 500)} ${rot(b, 230, 290)}`; },
//   wrist: (w, r) => { const [a, b, g] = robotAng(w, r); return `${rot(a, 300, 500)} ${rot(b, 230, 290)} ${rot(g, 400, 170)}`; },
// };
// const jaw = (dir) => (w, r) => `translate(${(dir * 7 * r * (0.5 + 0.5 * Math.sin(TAU * 2 * w))).toFixed(2)} 0)`;

// const CR = 34, CL = 148; /* crank radius, rod length */
// const engTh = (w, r) => TAU * 3 * w * r;
// const enginePose = {
//   crank: (w, r) => rot(engTh(w, r) * DEG, 300, 372),
//   piston: (w, r) => { const th = engTh(w, r); return `translate(0 ${(182 - CR * Math.cos(th) - Math.sqrt(CL * CL - (CR * Math.sin(th)) ** 2)).toFixed(2)})`; },
//   rod: (w, r) => {
//     const th = engTh(w, r), sx = CR * Math.sin(th);
//     return `translate(${sx.toFixed(2)} ${(CR - CR * Math.cos(th)).toFixed(2)}) ${rot(-Math.asin(sx / CL) * DEG, 300, 338)}`;
//   },
// };

// const slewA = (w, r) => 0.7 * r * Math.sin(TAU * w);
// const hoistY = (w, r) => 36 * r * Math.sin(TAU * 2 * w + 0.8);
// const trolleyX = (w, r) => 60 * r * Math.sin(TAU * w + 1);
// const cranePose = {
//   slew: (w, r) => `translate(300 0) scale(${Math.cos(slewA(w, r)).toFixed(3)} 1) translate(-300 0)`,
//   trolley: (w, r) => `translate(${((180 + trolleyX(w, r)) * Math.cos(slewA(w, r)) - 180).toFixed(2)} 0)`,
//   cable: (w, r) => `translate(0 116) scale(1 ${((180 + hoistY(w, r)) / 180).toFixed(3)}) translate(0 -116)`,
//   load: (w, r) => `translate(0 ${hoistY(w, r).toFixed(2)})`,
// };


// /* ---------- 0. DRONE ---------- */
// const DRONE = {
//   code: "DR-01", name: "Quadcopter", hover: 7, viewBox: "0 -20 600 420", ground: null,
//   parts: [
//     {
//       at: [300, 130], from: [0, -230],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           {[112, 488].map((px) => (
//             <Tf key={px} ck={ck} fn={(w, r) => `translate(${px} 124) scale(${Math.cos(TAU * 12 * w * r).toFixed(3)} 1) translate(${-px} -124)`}>
//               <ellipse cx={px} cy="124" rx="86" ry="7" fill={f} />
//               <ellipse cx={px} cy="124" rx="86" ry="7" fill={hatch} stroke="none" />
//             </Tf>
//           ))}
//           <circle cx="112" cy="124" r="9" fill={hub} />
//           <circle cx="488" cy="124" r="9" fill={hub} />
//         </g>
//       ),
//     },
//     {
//       at: [300, 160], from: [-150, -170],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="92" y="134" width="40" height="46" rx="5" fill={f} />
//           <rect x="468" y="134" width="40" height="46" rx="5" fill={f} />
//           <rect x="92" y="134" width="14" height="46" rx="5" fill={hatch} stroke="none" />
//           <rect x="468" y="134" width="14" height="46" rx="5" fill={hatch} stroke="none" />
//           <rect x="96" y="160" width="32" height="8" fill={haz} stroke="none" />
//           <rect x="472" y="160" width="32" height="8" fill={haz} stroke="none" />
//         </g>
//       ),
//     },
//     {
//       at: [300, 205], from: [150, -120],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <polygon points="230,196 230,222 112,190 112,166" fill={f} />
//           <polygon points="370,196 370,222 488,190 488,166" fill={f} />
//           <polygon points="230,196 230,222 112,190 112,166" fill={hatch} stroke="none" />
//           <polygon points="370,196 370,222 488,190 488,166" fill={hatch} stroke="none" />
//           {bolts([[222, 209], [378, 209]], s)}
//         </g>
//       ),
//     },
//     {
//       at: [300, 262], from: [-170, 120],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="292" y="248" width="16" height="16" fill={f} />
//           <circle cx="300" cy="282" r="24" fill={hub} />
//           <circle cx="300" cy="282" r="10" fill={f} />
//           <circle cx="306" cy="276" r="3" fill={s} stroke="none" />
//         </g>
//       ),
//     },
//     {
//       at: [300, 220], from: [0, 190],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="238" y="246" width="12" height="86" fill={f} />
//           <rect x="350" y="246" width="12" height="86" fill={f} />
//           <rect x="220" y="330" width="48" height="9" rx="2" fill={hub} />
//           <rect x="332" y="330" width="48" height="9" rx="2" fill={hub} />
//           <rect x="226" y="190" width="148" height="62" rx="16" fill={f} />
//           <rect x="226" y="190" width="60" height="62" rx="16" fill={hatch} stroke="none" />
//           <rect x="258" y="228" width="84" height="10" fill={haz} stroke="none" />
//           <circle cx="300" cy="212" r="9" fill={hub} />
//           {bolts([[246, 205], [354, 205]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 1. ROBOT ARM ---------- */
// const ROBOT = {
//   code: "RA-02", name: "Robot arm", viewBox: "120 -10 640 690", ground: [120, 760, 646],
//   parts: [
//     {
//       at: [473, 183], from: [230, -50],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.wrist}>
//         <g transform="translate(473 183) rotate(100)">
//           <Tf ck={ck} fn={jaw(-1)}><polygon points="-30,-50 -30,-112 -10,-112 -10,-84 -16,-84 -16,-50" fill={f} /></Tf>
//           <Tf ck={ck} fn={jaw(1)}><polygon points="30,-50 30,-112 10,-112 10,-84 16,-84 16,-50" fill={f} /></Tf>
//           <rect x="-30" y="-52" width="60" height="52" rx="3" fill={f} />
//           <rect x="-30" y="-52" width="60" height="52" rx="3" fill={hatch} stroke="none" />
//           <rect x="-18" y="-30" width="36" height="14" fill={haz} stroke="none" />
//           {bolts([[-21, -42], [21, -42], [-21, -8], [21, -8]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [400, 170], from: [160, -190],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.wrist}>
//         <g transform="translate(400 170) rotate(100)">
//           <rect x="-24" y="-64" width="48" height="64" rx="4" fill={f} />
//           <rect x="-24" y="-64" width="48" height="64" rx="4" fill={hatch} stroke="none" />
//           <rect x="-30" y="-74" width="60" height="10" fill={hub} />
//           <circle r="30" fill={hub} />
//           <circle r="11" fill={f} />
//           {bolts([[-18, -48], [18, -48]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [230, 290], from: [-40, -210],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.fore}>
//         <g transform="translate(230 290) rotate(54.8)">
//           <polygon points="-34,0 34,0 24,-208 -24,-208" fill={f} />
//           <polygon points="-34,0 -12,0 -8,-208 -24,-208" fill={hatch} stroke="none" />
//           <rect x="-26" y="-130" width="52" height="24" fill={haz} stroke="none" />
//           <rect x="-30" y="-216" width="60" height="12" fill={hub} />
//           <circle r="30" fill={hub} />
//           <circle r="10" fill={f} />
//           {bolts([[-14, -190], [14, -190]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [300, 500], from: [-210, 40],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.upper}>
//         <g transform="translate(300 500) rotate(-18.5)">
//           <polygon points="-40,0 40,0 30,-221 -30,-221" fill={f} />
//           <polygon points="-40,0 -14,0 -10,-221 -30,-221" fill={hatch} stroke="none" />
//           <rect x="-32" y="-150" width="64" height="26" fill={haz} stroke="none" />
//           <circle r="44" fill={hub} />
//           <circle r="16" fill={f} />
//           <circle cy="-221" r="38" fill={hub} />
//           <circle cy="-221" r="13" fill={f} />
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [300, 570], from: [0, 150],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="170" y="604" width="260" height="34" rx="3" fill={f} />
//           <rect x="225" y="520" width="150" height="84" rx="5" fill={f} />
//           <rect x="225" y="520" width="60" height="84" rx="5" fill={hatch} stroke="none" />
//           <rect x="300" y="548" width="60" height="22" fill={haz} stroke="none" />
//           <circle cx="300" cy="500" r="56" fill={hub} />
//           <circle cx="300" cy="500" r="22" fill={f} />
//           {bolts([[190, 621], [410, 621], [243, 590], [357, 590]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 2. ENGINE PISTON ---------- */
// const ENGINE = {
//   code: "EP-03", name: "Piston engine", viewBox: "0 -60 600 640", ground: null,
//   parts: [
//     { /* cylinder head */
//       at: [300, 110], from: [-180, -170],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="292" y="18" width="16" height="24" fill={hub} />
//           <rect x="284" y="40" width="32" height="8" fill={f} />
//           <rect x="252" y="108" width="10" height="20" fill={hub} />
//           <rect x="338" y="108" width="10" height="20" fill={hub} />
//           <rect x="200" y="46" width="200" height="64" rx="6" fill={f} />
//           <rect x="200" y="46" width="70" height="64" rx="6" fill={hatch} stroke="none" />
//           <rect x="230" y="82" width="140" height="12" fill={haz} stroke="none" />
//           {bolts([[214, 60], [386, 60], [214, 98], [386, 98]], s)}
//         </g>
//       ),
//     },
//     { /* piston */
//       at: [300, 190], from: [200, -120],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={enginePose.piston}>
//         <g>
//           <rect x="232" y="130" width="136" height="80" rx="6" fill={f} />
//           <rect x="232" y="130" width="50" height="80" rx="6" fill={hatch} stroke="none" />
//           <rect x="232" y="140" width="136" height="5" fill={hub} />
//           <rect x="232" y="152" width="136" height="5" fill={hub} />
//           <rect x="232" y="164" width="136" height="5" fill={hub} />
//           <circle cx="300" cy="190" r="17" fill={hub} />
//           <circle cx="300" cy="190" r="7" fill={f} />
//         </g>
//         </Tf>
//       ),
//     },
//     { /* connecting rod */
//       at: [300, 338], from: [-200, 60],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={enginePose.rod}>
//         <g>
//           <polygon points="288,332 312,332 306,196 294,196" fill={f} />
//           <polygon points="288,332 298,332 297,196 294,196" fill={hatch} stroke="none" />
//           <circle cx="300" cy="190" r="11" fill={hub} />
//           <circle cx="300" cy="338" r="22" fill={hub} />
//           <circle cx="300" cy="338" r="9" fill={f} />
//         </g>
//         </Tf>
//       ),
//     },
//     { /* crankshaft */
//       at: [300, 400], from: [200, 130],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={enginePose.crank}>
//         <g>
//           <circle cx="300" cy="372" r="40" fill={hub} />
//           <path d="M260,372 A40,40 0 0 0 340,372 Z" fill={f} />
//           <path d="M260,372 A40,40 0 0 0 340,372 Z" fill={hatch} stroke="none" />
//           <rect x="250" y="368" width="100" height="8" fill={haz} stroke="none" />
//           <circle cx="300" cy="372" r="11" fill={f} />
//           <circle cx="300" cy="338" r="9" fill={f} />
//         </g>
//         </Tf>
//       ),
//     },
//     { /* block + oil pan */
//       at: [300, 400], from: [0, 210],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="200" y="110" width="26" height="292" fill={f} />
//           <rect x="374" y="110" width="26" height="292" fill={f} />
//           <rect x="200" y="110" width="12" height="292" fill={hatch} stroke="none" />
//           <polygon points="176,400 424,400 404,462 196,462" fill={f} />
//           <polygon points="176,400 260,400 250,462 196,462" fill={hatch} stroke="none" />
//           <rect x="260" y="430" width="80" height="12" fill={haz} stroke="none" />
//           {bolts([[190, 412], [410, 412]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 3. TOWER CRANE ---------- */
// const CRANE = {
//   code: "CR-04", name: "Tower crane", viewBox: "40 -100 580 680", ground: [40, 620, 562],
//   parts: [
//     { /* trolley, cable, hook and load */
//       at: [480, 114], from: [200, 150],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={cranePose.trolley}>
//           <rect x="460" y="102" width="40" height="14" fill={hub} />
//           <Tf ck={ck} fn={cranePose.cable}>
//             <line x1="480" y1="116" x2="480" y2="296" strokeWidth="2" />
//           </Tf>
//           <Tf ck={ck} fn={cranePose.load}>
//             <rect x="464" y="296" width="32" height="30" fill={f} />
//             <rect x="464" y="296" width="12" height="30" fill={hatch} stroke="none" />
//             <path d="M480,326 v14 a14,14 0 1 1 -14,14" fill="none" />
//             <line x1="480" y1="332" x2="450" y2="388" strokeWidth="2" />
//             <line x1="480" y1="332" x2="510" y2="388" strokeWidth="2" />
//             <rect x="436" y="386" width="88" height="46" fill={f} />
//             <rect x="436" y="386" width="88" height="46" fill={haz} stroke="none" opacity="0.7" />
//           </Tf>
//         </Tf>
//       ),
//     },
//     { /* jib, counter-jib, apex */
//       at: [300, 104], from: [-230, -150],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={cranePose.slew}>
//         <g>
//           <polygon points="282,82 300,10 318,82" fill={f} />
//           <line x1="300" y1="10" x2="566" y2="82" strokeWidth="2" />
//           <line x1="300" y1="10" x2="125" y2="86" strokeWidth="2" />
//           <rect x="300" y="80" width="270" height="22" fill={f} />
//           <rect x="300" y="80" width="270" height="22" fill={hatch} stroke="none" />
//           <polyline points="300,102 330,80 360,102 390,80 420,102 450,80 480,102 510,80 540,102 570,80" fill="none" strokeWidth="2" />
//           <rect x="110" y="84" width="190" height="18" fill={f} />
//           <rect x="116" y="102" width="58" height="38" fill={f} />
//           <rect x="116" y="102" width="58" height="38" fill={haz} stroke="none" />
//           {bolts([[290, 93], [560, 91]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     { /* slewing unit and cab */
//       at: [300, 138], from: [220, -60],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={cranePose.slew}>
//         <g>
//           <rect x="250" y="110" width="100" height="22" fill={f} />
//           <rect x="262" y="132" width="76" height="8" fill={hub} />
//           <rect x="352" y="100" width="38" height="34" rx="3" fill={f} />
//           <rect x="376" y="106" width="10" height="14" fill={hub} />
//           <rect x="250" y="110" width="40" height="22" fill={hatch} stroke="none" />
//         </g>
//         </Tf>
//       ),
//     },
//     { /* mast */
//       at: [300, 490], from: [-220, 40],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="270" y="140" width="60" height="350" fill={f} />
//           <rect x="270" y="140" width="60" height="350" fill={hatch} stroke="none" />
//           <polyline points="270,490 330,420 270,350 330,280 270,210 330,140" fill="none" strokeWidth="2" />
//           <rect x="270" y="446" width="60" height="26" fill={haz} stroke="none" />
//         </g>
//       ),
//     },
//     { /* foundation and ballast */
//       at: [300, 520], from: [0, 160],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="190" y="520" width="220" height="42" rx="3" fill={f} />
//           <rect x="190" y="520" width="80" height="42" rx="3" fill={hatch} stroke="none" />
//           <rect x="204" y="490" width="62" height="30" fill={f} />
//           <rect x="334" y="490" width="62" height="30" fill={f} />
//           <rect x="204" y="490" width="62" height="30" fill={haz} stroke="none" opacity="0.7" />
//           <rect x="258" y="484" width="84" height="10" fill={hub} />
//           {bolts([[206, 541], [394, 541]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 4. ENGINEER WORKSTATION (Talent slide) ---------- */
// const chipPos = [[380, 192], [406, 192], [380, 216], [406, 216]];
// const wsPose = {
//   gear: (w, r) => rot(360 * w * r, 334, 214),
//   chip: (i) => (w, r) => {
//     const [x, y] = chipPos[i];
//     const sc = r * smooth(0.12 + i * 0.14, 0.26 + i * 0.14, w) * (1 - smooth(0.9, 1, w));
//     return `translate(${x} ${y}) scale(${sc.toFixed(3)}) translate(${-x} ${-y})`;
//   },
//   bar: (w, r) => `translate(306 0) scale(${(r * smooth(0.05, 0.85, w) * (1 - smooth(0.93, 1, w))).toFixed(3)} 1) translate(-306 0)`,
//   type: (w, r) => rot(3 * r * Math.sin(TAU * 6 * w), 150, 314),
//   nod: (w, r) => rot(2.5 * r * Math.sin(TAU * 2 * w), 108, 252),
// };

// const WORKSTATION = {
//   code: "TA-05", name: "Engineer workstation", viewBox: "40 100 460 350", ground: [40, 500, 430],
//   parts: [
//     { /* screen content: CAD part, skill chips, progress bar */
//       at: [365, 220], from: [0, -150],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <Tf ck={ck} fn={wsPose.gear}>
//             <circle cx="334" cy="214" r="24" fill="none" strokeWidth="8" strokeDasharray="9 6.08" />
//             <circle cx="334" cy="214" r="17" fill={f} />
//             <circle cx="334" cy="214" r="6" fill={hub} />
//           </Tf>
//           {chipPos.map(([x, y], i) => (
//             <Tf key={i} ck={ck} fn={wsPose.chip(i)}>
//               <rect x={x - 10} y={y - 10} width="20" height="20" rx="4" fill={f} />
//               <path d={`M${x - 5} ${y} l4 4 l7 -8`} fill="none" strokeWidth="2.5" />
//             </Tf>
//           ))}
//           <rect x="306" y="252" width="118" height="8" rx="4" fill="rgba(255,255,255,0.12)" strokeWidth="1.5" />
//           <Tf ck={ck} fn={wsPose.bar}>
//             <rect x="306" y="252" width="118" height="8" rx="4" fill={s} stroke="none" />
//           </Tf>
//         </g>
//       ),
//     },
//     { /* monitor and keyboard */
//       at: [365, 290], from: [200, -100],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="358" y="270" width="14" height="30" fill={f} />
//           <rect x="332" y="292" width="66" height="8" rx="3" fill={hub} />
//           <rect x="240" y="290" width="76" height="10" rx="3" fill={f} />
//           <rect x="290" y="170" width="150" height="104" rx="6" fill={f} />
//           <rect x="290" y="170" width="40" height="104" rx="6" fill={hatch} stroke="none" />
//           <rect x="298" y="178" width="134" height="88" rx="2" fill={hub} />
//         </g>
//       ),
//     },
//     { /* engineer with hard hat, vest and typing arm */
//       at: [110, 300], from: [-200, -60],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="80" y="262" width="46" height="80" rx="12" fill={f} />
//           <rect x="80" y="262" width="16" height="80" rx="8" fill={hatch} stroke="none" />
//           <rect x="80" y="300" width="46" height="12" fill={haz} stroke="none" />
//           <rect x="100" y="326" width="92" height="16" rx="6" fill={f} />
//           <rect x="178" y="338" width="12" height="74" rx="5" fill={f} />
//           <rect x="168" y="408" width="32" height="10" rx="4" fill={hub} />
//           <rect x="100" y="250" width="16" height="14" fill={f} />
//           <Tf ck={ck} fn={wsPose.nod}>
//             <circle cx="108" cy="232" r="22" fill={f} />
//             <circle cx="120" cy="234" r="2.5" fill={s} stroke="none" />
//             <path d="M82 228 A26 26 0 0 1 134 228 Z" fill={f} />
//             <rect x="104" y="204" width="8" height="22" fill={haz} stroke="none" />
//             <rect x="76" y="226" width="64" height="7" rx="3" fill={hub} />
//           </Tf>
//           <path d="M112 280 L150 314" fill="none" strokeWidth="15" />
//           <path d="M112 280 L150 314" fill="none" stroke={f} strokeWidth="9" />
//           <Tf ck={ck} fn={wsPose.type}>
//             <path d="M150 314 L258 298" fill="none" strokeWidth="14" />
//             <path d="M150 314 L258 298" fill="none" stroke={f} strokeWidth="8" />
//           </Tf>
//         </g>
//       ),
//     },
//     { /* chair */
//       at: [110, 380], from: [-180, 100],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="62" y="240" width="14" height="112" rx="6" fill={f} />
//           <rect x="62" y="240" width="14" height="40" rx="6" fill={haz} stroke="none" />
//           <rect x="70" y="340" width="96" height="12" rx="5" fill={f} />
//           <rect x="112" y="352" width="10" height="50" fill={hub} />
//           <rect x="70" y="402" width="94" height="8" rx="3" fill={f} />
//           <circle cx="80" cy="420" r="8" fill={hub} />
//           <circle cx="154" cy="420" r="8" fill={hub} />
//         </g>
//       ),
//     },
//     { /* desk */
//       at: [300, 330], from: [0, 160],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="170" y="300" width="300" height="14" rx="2" fill={f} />
//           <rect x="170" y="300" width="100" height="14" rx="2" fill={hatch} stroke="none" />
//           <rect x="206" y="314" width="12" height="116" fill={f} />
//           <rect x="390" y="314" width="74" height="116" fill={f} />
//           <rect x="390" y="314" width="26" height="116" fill={hatch} stroke="none" />
//           <rect x="402" y="346" width="50" height="14" fill={haz} stroke="none" />
//           {bolts([[428, 384], [452, 384]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// const MACHINES = [DRONE, ROBOT, ENGINE, CRANE, WORKSTATION];

// const N = 5;
// const clamp01 = (x) => Math.min(1, Math.max(0, x));
// const smooth = (a, b, x) => {
//   const t = clamp01((x - a) / (b - a));
//   return t * t * (3 - 2 * t);
// };

// /*  One clock t runs 0 → 1 every SLIDE_SECONDS, on its own, no scroll.
//     0.04–0.46  parts fly in and lock together, base first
//     0.46–0.56  machine starts up: rotors spin, arm swings, piston fires...
//     0.56–0.95  machine keeps working
//     0.96–1     parts fade, loop restarts                               */
// function MachinePart({ part, i, t, c, ck }) {
//   const k = N - 1 - i;
//   const aS = 0.04 + k * 0.07, aE = aS + 0.14;

//   const x = useTransform(t, (v) => (1 - smooth(aS, aE, v)) * part.from[0]);
//   const y = useTransform(t, (v) => (1 - smooth(aS, aE, v)) * part.from[1]);
//   const opacity = useTransform(t, (v) => Math.min(1, smooth(aS, aE, v) * 3) * (1 - smooth(0.95, 1, v)));
//   const ringR = useTransform(t, (v) => 8 + clamp01((v - aE) / 0.08) * 30);
//   const ringO = useTransform(t, (v) => {
//     const d = (v - aE) / 0.08;
//     return d < 0 || d > 1 ? 0 : 0.9 * (1 - d);
//   });

//   const body = mix(c, "#0D1220", i % 2 ? 0.3 : 0.4);

//   return (
//     <>
//       {i < N - 1 && <motion.circle cx={part.at[0]} cy={part.at[1]} r={ringR} fill="none" stroke={c} strokeWidth="2.5" style={{ opacity: ringO }} />}
//       <motion.g
//         style={{ x, y, opacity }}
//         stroke={c}
//         strokeWidth="3"
//         strokeLinejoin="round"
//         strokeLinecap="round"
//       >
//         {part.draw({ f: body, s: c, hub: "#070B14", ck })}
//       </motion.g>
//     </>
//   );
// }

// function Assembly({ color: c, index, reduce }) {
//   const t = useMotionValue(reduce ? 0.5 : 0);
//   const [phase, setPhase] = useState(reduce ? "Assembled" : "Assembling");
//   const machine = MACHINES[index % MACHINES.length];
//   const w = useMotionValue(0);
//   const run = useTransform(t, (v) => (reduce ? 0 : smooth(0.46, 0.56, v)));
//   const ck = { w, run };

//   useEffect(() => {
//     if (reduce) return;
//     const ctl = animate(t, [0, 1], { duration: SLIDE_SECONDS, ease: "linear", repeat: Infinity });
//     const clock = animate(w, [0, 1], { duration: CLOCK_SECONDS, ease: "linear", repeat: Infinity });
//     return () => { ctl.stop(); clock.stop(); };
//   }, [reduce, t, w]);

//   useMotionValueEvent(t, "change", (v) => {
//     const next = v < 0.46 ? "Assembling" : "Running";
//     setPhase((p) => (p === next ? p : next));
//   });

//   return (
//     <div className="relative h-60 w-full overflow-hidden rounded-lg border border-white/[0.06] bg-[#05080F] sm:h-72">
//       <div
//         className="pointer-events-none absolute inset-0 opacity-60"
//         style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
//       />
//       <svg viewBox={machine.viewBox} className="relative h-full w-full" role="img" aria-label={`${machine.name} assembling and disassembling`}>
//         <defs>
//           <pattern id="asm-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
//             <line x1="0" y1="0" x2="0" y2="8" stroke={c} strokeWidth="1.6" opacity="0.3" />
//           </pattern>
//           <pattern id="asm-haz" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
//             <rect width="6" height="12" fill={c} opacity="0.7" />
//           </pattern>
//         </defs>
//         {machine.ground && (
//           <line x1={machine.ground[0]} x2={machine.ground[1]} y1={machine.ground[2]} y2={machine.ground[2]} stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeDasharray="8 8" />
//         )}
//         <Tf ck={ck} fn={(wv, r) => `translate(0 ${(-(machine.hover || 0) * r * Math.sin(TAU * 2 * wv)).toFixed(2)})`}>
//           {[...machine.parts.keys()].reverse().map((i) => (
//             <MachinePart key={`${machine.code}-${i}`} part={machine.parts[i]} i={i} t={t} c={c} ck={ck} />
//           ))}
//         </Tf>
//       </svg>

//       <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: c }}>
//         <span className="relative flex h-2 w-2">
//           {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: c }} />}
//           <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: c }} />
//         </span>
//         {phase}
//       </div>
//       <div className="pointer-events-none absolute bottom-3 right-3 font-mono text-[11px] uppercase tracking-wider text-slate-400">
//         {machine.code} · {machine.name}
//       </div>
//     </div>
//   );
// }

// const slideMotion = {
//   enter: (d) => ({ opacity: 0, x: d * 40 }),
//   center: { opacity: 1, x: 0 },
//   exit: (d) => ({ opacity: 0, x: d * -40 }),
// };
// const cardMotion = {
//   enter: (d) => ({ opacity: 0, x: d * 60, scale: 0.96, rotateY: d * 8 }),
//   center: { opacity: 1, x: 0, scale: 1, rotateY: 0 },
//   exit: (d) => ({ opacity: 0, x: d * -60, scale: 0.96, rotateY: d * -8 }),
// };

// const control = "flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] text-slate-200 transition hover:bg-white/10 active:scale-90";
// const button = "inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all";

// export default function HeroSection() {
//   const reduce = useReducedMotion();
//   const [index, setIndex] = useState(0);
//   const [hovered, setHovered] = useState(false);
//   const [stopped, setStopped] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const rotateX = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
//   const rotateY = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });

//   const slide = SLIDES[index];
//   const [Icon, , fill, cardTitle, cardText] = CARDS[index];
//   const c = slide.color;
//   const [linkLabel, href] = slide.link;
//   const words = slide.title.split(" ");

//   const [direction, setDirection] = useState(1);
//   const mx = useSpring(0, { stiffness: 40, damping: 18 });
//   const my = useSpring(0, { stiffness: 40, damping: 18 });
//   const glowX2 = useTransform(mx, (v) => -v * 0.75);
//   const glowY2 = useTransform(my, (v) => -v * 0.8);
//   const cx = useMotionValue(-300);
//   const cy = useMotionValue(-300);
//   const spot = useMotionTemplate`radial-gradient(320px circle at ${cx}px ${cy}px, ${c}29, transparent 70%)`;

//   const parallax = (e) => {
//     if (reduce) return;
//     const r = e.currentTarget.getBoundingClientRect();
//     mx.set(((e.clientX - r.left) / r.width - 0.5) * 80);
//     my.set(((e.clientY - r.top) / r.height - 0.5) * 60);
//   };

//   const go = (n) => {
//     setDirection(n < index ? -1 : 1);
//     setIndex((n + SLIDES.length) % SLIDES.length);
//     setProgress(0);
//   };

//   useEffect(() => {
//     if (hovered || stopped || reduce) return;
//     const timer = setInterval(() => setProgress((p) => Math.min(100, p + 5 / SLIDE_SECONDS)), 50);
//     return () => clearInterval(timer);
//   }, [hovered, stopped, reduce, index]);

//   useEffect(() => {
//     if (progress >= 100) go(index + 1);
//   }, [progress]);

//   const scrollTo = (e, target) => {
//     const el = document.getElementById(target.slice(1));
//     if (!el) return;
//     e.preventDefault();
//     el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
//   };

//   const tilt = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     cx.set(e.clientX - r.left);
//     cy.set(e.clientY - r.top);
//     if (reduce) return;
//     rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 12);
//     rotateX.set((0.5 - (e.clientY - r.top) / r.height) * 12);
//   };

//   const secondary = `${button} border border-white/15 bg-white/[0.04] hover:bg-white/10`;

//   return (
//     <section
//       tabIndex={0}
//       onMouseMove={parallax}
//       aria-roledescription="carousel"
//       aria-label="GMMSPL solutions"
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       onKeyDown={(e) => {
//         if (e.key === "ArrowRight") go(index + 1);
//         if (e.key === "ArrowLeft") go(index - 1);
//       }}
//       className="relative overflow-hidden border-b border-white/10 bg-[#090D16] pb-16 pt-10 text-slate-100 outline-none md:pb-24 md:pt-14"
//     >
//       {/* grid, glows and particles */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <motion.div
//           animate={reduce ? undefined : { backgroundPosition: ["0px 0px", "64px 64px"] }}
//           transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
//           className="h-full w-full opacity-[0.14]"
//           style={{
//             backgroundImage: "linear-gradient(to right, rgba(0,210,255,.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,210,255,.22) 1px, transparent 1px)",
//             backgroundSize: "64px 64px",
//             maskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
//             WebkitMaskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
//           }}
//         />
//         <motion.div style={{ x: mx, y: my }} className="absolute -left-24 -top-24">
//           <motion.div animate={reduce ? undefined : { x: [0, 36, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} className="h-96 w-96 rounded-full blur-3xl transition-colors duration-700" style={{ background: `${c}26` }} />
//         </motion.div>
//         <motion.div style={{ x: glowX2, y: glowY2 }} className="absolute bottom-0 right-0">
//           <motion.div animate={reduce ? undefined : { x: [0, -32, 0], y: [0, 28, 0], scale: [1, 1.1, 1] }} transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }} className="h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />
//         </motion.div>
//         {!reduce && [12, 28, 46, 63, 78, 91].map((left, i) => (
//           <motion.span
//             key={left}
//             className="absolute -bottom-2 h-1 w-1 rounded-full bg-[#00D2FF]/60"
//             style={{ left: `${left}%` }}
//             animate={{ y: [0, -620], opacity: [0, 0.8, 0] }}
//             transition={{ duration: 9 + (i % 3) * 3, repeat: Infinity, delay: i * 1.3 }}
//           />
//         ))}
//       </div>

//       <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
//         {/* left: copy */}
//         <div className="lg:col-span-7">
//           <AnimatePresence mode="wait" custom={direction}>
//             <motion.div
//               key={slide.tab}
//               custom={direction}
//               variants={slideMotion}
//               initial="enter"
//               animate="center"
//               exit="exit"
//               transition={{ duration: 0.35 }}
//               onPanEnd={(_, info) => {
//                 if (info.offset.x < -60) go(index + 1);
//                 else if (info.offset.x > 60) go(index - 1);
//               }}
//               style={{ touchAction: "pan-y" }}
//             >
//               <div className="flex flex-wrap items-center gap-3">
//                 <span className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: c }}>// {slide.tag}</span>
//                 <Badge variant="outline" className="font-mono text-[11px]" style={{ color: c, borderColor: `${c}66`, background: `${c}1a` }}>{slide.tab}</Badge>
//               </div>

//               {slide.logos && (
//                 <div className="mt-4 flex flex-wrap gap-3">
//                   {slide.logos.map(([name, src], i) => (
//                     <motion.div
//                       key={name}
//                       initial={{ opacity: 0, y: 14 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: 0.1 + i * 0.08 }}
//                       whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
//                       className="inline-flex h-12 items-center rounded-xl border bg-[#0B1318]/90 px-4"
//                       style={{ borderColor: `${c}66` }}
//                     >
//                       <BrandLogo src={src} alt={`${name} logo`} fallbackText={name} className="h-8 w-auto max-w-[150px]" />
//                     </motion.div>
//                   ))}
//                 </div>
//               )}

//               <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-[56px]">
//                 {words.map((w, i) => (
//                   <span key={i} className="inline-block overflow-hidden pb-1">
//                     <motion.span
//                       initial={{ y: reduce ? 0 : "110%" }}
//                       animate={{ y: 0 }}
//                       transition={{ duration: 0.55, delay: 0.1 + i * 0.045 }}
//                       className={`inline-block ${i >= words.length - 3 ? "bg-clip-text text-transparent" : ""}`}
//                       style={i >= words.length - 3 ? { backgroundImage: `linear-gradient(90deg, ${c}, ${BLEND[c]})` } : undefined}
//                     >
//                       {w}
//                     </motion.span>
//                   </span>
//                 ))}
//               </h1>
//               <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{slide.text}</p>

//               <ul className="mt-6 space-y-2.5">
//                 {slide.points.map((point, i) => (
//                   <motion.li key={point} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 + i * 0.1 }} className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white">
//                     <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: c }} />
//                     {point}
//                   </motion.li>
//                 ))}
//               </ul>

//               <div className="mt-8 flex flex-wrap gap-3.5">
//                 <a href="#contact" onClick={(e) => scrollTo(e, "#contact")} className={`group relative overflow-hidden ${button} bg-[#FF6B00] shadow-[0_0_24px_rgba(255,107,0,0.35)] hover:bg-[#E05E00] hover:shadow-[0_0_36px_rgba(255,107,0,0.6)]`}>
//                   <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
//                   {slide.cta} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//                 </a>
//                 {href.startsWith("#") ? (
//                   <a href={href} onClick={(e) => scrollTo(e, href)} className={secondary}>{linkLabel}</a>
//                 ) : (
//                   <Link to={href} className={secondary}>{linkLabel}</Link>
//                 )}
//               </div>
//             </motion.div>
//           </AnimatePresence>

//           <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
//             <div className="flex items-center gap-2">
//               {SLIDES.map((s, i) => (
//                 <button key={s.tab} type="button" onClick={() => go(i)} aria-label={`Show ${s.tab} slide`} aria-current={i === index} className={`h-2.5 overflow-hidden rounded-full bg-white/20 transition-all ${i === index ? "w-14" : "w-2.5 hover:bg-white/40"}`}>
//                   {i === index && <span className="block h-full rounded-full" style={{ width: `${reduce ? 100 : progress}%`, background: c }} />}
//                 </button>
//               ))}
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="mr-2 font-mono text-xs text-slate-400">0{index + 1} / 0{SLIDES.length}</span>
//               <button type="button" className={control} onClick={() => setStopped((v) => !v)} aria-label={stopped ? "Resume autoplay" : "Pause autoplay"}>
//                 {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
//               </button>
//               <button type="button" className={control} onClick={() => go(index - 1)} aria-label="Previous slide"><ChevronLeft className="h-4 w-4" /></button>
//               <button type="button" className={control} onClick={() => go(index + 1)} aria-label="Next slide"><ChevronRight className="h-4 w-4" /></button>
//             </div>
//           </div>
//         </div>

//         {/* right: assembly card */}
//         <div className="lg:col-span-5" style={{ perspective: 1100 }}>
//           <AnimatePresence mode="wait" custom={direction}>
//           <motion.div key={index} custom={direction} variants={cardMotion} initial="enter" animate="center" exit="exit" transition={{ duration: 0.4 }}>
//           <motion.div
//             animate={reduce ? undefined : { y: [0, -6, 0] }}
//             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//             onMouseMove={tilt}
//             onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }}
//             style={{ rotateX, rotateY }}
//             className="group relative overflow-hidden rounded-2xl p-[1.5px]"
//           >
//             {!reduce && (
//               <motion.div
//                 aria-hidden="true"
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
//                 className="pointer-events-none absolute -inset-[70%] opacity-40 group-hover:opacity-100"
//                 style={{ backgroundImage: `conic-gradient(transparent 0deg, ${c} 70deg, transparent 140deg, ${BLEND[c]} 230deg, transparent 300deg)` }}
//               />
//             )}
//             <div className="relative rounded-[15px] border bg-[#0D1220] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-8" style={{ borderColor: `${c}66` }}>
//               <motion.div aria-hidden="true" style={{ background: spot }} className="pointer-events-none absolute inset-0 rounded-[15px] opacity-0 transition-opacity group-hover:opacity-100" />
//               <div className="flex items-center justify-between border-b border-white/10 pb-4">
//                 <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: c }}>GMMSPL // {slide.tab}</span>
//                 <span className="flex h-10 w-10 items-center justify-center rounded-xl border" style={{ color: c, borderColor: `${c}73`, background: `${c}26` }}>
//                   <Icon className="h-5 w-5" />
//                 </span>
//               </div>

//               <div className="mt-6 rounded-xl border border-white/10 bg-[#070B14] p-5">
//                 <Assembly color={c} index={index} reduce={reduce} />
//                 <div className="mt-4 flex items-center justify-between">
//                   <span className="font-mono text-xs uppercase tracking-widest text-slate-400">{slide.metric[1]}</span>
//                   <motion.span animate={reduce ? undefined : { rotate: [0, 18, -12, 0], scale: [1, 1.2, 1] }} transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.5 }}>
//                     <Sparkles className="h-4 w-4 text-[#FF6B00]" />
//                   </motion.span>
//                 </div>
//                 <div className="mt-2 font-display text-4xl font-bold text-white">{slide.metric[0]}</div>
//                 <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
//                   <motion.div key={index} initial={{ width: 0 }} animate={{ width: `${fill}%` }} transition={{ duration: 1.1 }} className="relative h-full overflow-hidden rounded-full" style={{ background: `linear-gradient(90deg, ${c}, ${BLEND[c]})` }}>
//                     {!reduce && <motion.span animate={{ x: ["-100%", "400%"] }} transition={{ duration: 2, repeat: Infinity, delay: 1.2 }} className="absolute inset-y-0 w-1/4 bg-white/40 blur-[2px]" />}
//                   </motion.div>
//                 </div>
//                 <h2 className="mt-5 font-display text-lg font-bold text-white">{cardTitle}</h2>
//                 <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{cardText}</p>
//               </div>

//               <div className="mt-5 grid grid-cols-3 gap-2.5">
//                 {slide.stats.map(([value, label], i) => (
//                   <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.09 }} whileHover={reduce ? undefined : { y: -3 }} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.06]">
//                     <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{label}</div>
//                     <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{value}</div>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//           </motion.div>
//           </AnimatePresence>
//         </div>
//       </div>
//     </section>
//   );
// }



// //------------
// import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence, animate, useMotionTemplate, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform } from "framer-motion";
// import { ArrowUpRight, Building2, CheckCircle2, ChevronLeft, ChevronRight, Cpu, Layers, Pause, Play, Sparkles, Users, Workflow } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { BrandLogo } from "@/components/ui/BrandLogo";

// import ptcLogo from "@/assets/logo/ptc/ptc.png";
// import creoLogo from "@/assets/logo/ptc/creo.png";
// import windchillLogo from "@/assets/logo/ptc/windchill.png";
// import codebeamerLogo from "@/assets/logo/ptc/codebeamer.png";
// import cimatronLogo from "@/assets/logo/common/Cimatron_Logo.png";

// const SLIDE_SECONDS = 7;
// const CLOCK_SECONDS = 2; /* one working cycle of every machine */

// const SLIDES = [
//   {
//     tab: "GMMSPL", color: "#00D2FF", tag: "ISO certified · Since 2016",
//     title: "Your extended engineering arm for design, tooling and talent",
//     text: "We help Indian manufacturers design better products, build better tools and deploy the right talent.",
//     points: ["Product design: CAD, PLM and design automation", "Tool room: molds, dies, electrodes and NC programming", "Talent: recruitment, staffing and training"],
//     cta: "Talk to our team", link: ["Explore our solutions", "#solutions-bento"],
//     metric: ["1200+", "customers served"],
//     stats: [["350+", "Live installations"], ["10+", "Years in operation"], ["5", "States: MH, GJ, MP, KA, AP"]],
//   },
//   {
//     tab: "PTC", color: "#40AA1D", tag: "PTC digital thread",
//     title: "Connect product, software and service in one thread",
//     text: "CAD, PLM, ALM and SLM with PTC Creo, Windchill, Mathcad, Arbortext and Codebeamer.",
//     logos: [["PTC", ptcLogo], ["Creo", creoLogo], ["Windchill", windchillLogo], ["Codebeamer", codebeamerLogo]],
//     points: ["One source of truth for every design and BOM", "Requirements to release, fully traceable", "Field teams see the latest product data"],
//     cta: "Book a technical demo", link: ["Explore PTC suite", "#ptc-portfolio"],
//     metric: ["Up to 30%", "faster product launches"],
//     stats: [["PLM", "Product lifecycle"], ["ALM", "Software lifecycle"], ["SLM", "Service lifecycle"]],
//   },
//   {
//     tab: "Cimatron", color: "#ED8B00", tag: "Tool room transformation",
//     title: "From design to first-time-right tooling",
//     text: "Unified Cimatron workflows for molds, press tools, electrodes and NC programming.",
//     logos: [["Cimatron", cimatronLogo]],
//     points: ["Auto core, cavity, sliders and cooling", "Forming CAE, springback compensation and strip layout", "Collision checks before steel is cut"],
//     cta: "Request a tooling audit", link: ["View Cimatron", "#cimatron-portfolio"],
//     metric: ["Up to 50%", "faster mold design"],
//     stats: [["Up to 60%", "Faster die design"], ["Up to 80%", "Less electrode design time"], ["2.5–5", "Axis machining"]],
//   },
//   {
//     tab: "Automation", color: "#00D2FF", tag: "CAD automation and customization",
//     title: "Turn hours of design work into minutes",
//     text: "Automation for all CAD applications, built for your parts, drawings and standards.",
//     points: ["Custom drafting, modelling, BOM and symbol templates", "Repetitive design tasks scripted", "Role-based training on your live projects"],
//     cta: "Request a free demo", link: ["Explore automation", "/service/EngineeringAutomationPage"],
//     metric: ["Up to 70%", "less design and drafting time"],
//     stats: [["Up to 40%", "Faster design cycles"], ["Up to 50%", "More RFPs handled"], ["5", "Step delivery method"]],
//   },
//   {
//     tab: "Talent", color: "#FF6B00", tag: "Talent and capability building",
//     title: "The right engineers, productive from day one",
//     text: "Engineers trained on your tools, ready for contract, project or full-time roles.",
//     points: ["Recruitment and staffing", "Expert-led CAD, CAM, CAE and PLM training", "Job-ready engineering graduates"],
//     cta: "Discuss your hiring", link: ["Explore talent services", "/service/TalentAcquisition"],
//     metric: ["300+", "engineers placed last year"],
//     stats: [["100+", "Freshers trained last year"], ["Day 1", "Productivity on your tools"], ["4", "Talent services"]],
//   },
// ];

// /* card details, in the same order as SLIDES: [icon, (unused), bar %, heading, description] */
// const CARDS = [
//   [Building2, 0, 100, "We engineer outcomes, not just software", "We study your products and process first, then engineer the solution around them."],
//   [Layers, 0, 30, "Nothing re-keyed between teams", "PLM creates, ALM connects and SLM learns."],
//   [Cpu, 1, 50, "Quote to NC on one platform", "One data model across design, electrode and machining."],
//   [Workflow, 2, 70, "Our 5-step method", "Study, standardise, automate, enable and sustain."],
//   [Users, 2, 100, "Scale your team up or down", "Recruitment, staffing, training and fresher placement."],
// ];

// /* gradient partners for each accent colour */
// const BLEND = { "#00D2FF": "#FF6B00", "#40AA1D": "#2DD4BF", "#ED8B00": "#FF9A2E", "#FF6B00": "#FBBF24" };

// /* ------------------------------------------------------------------ */
// /*  FIVE MACHINES, one per slide                                       */
// /*    0 Robot arm · 1 Digital thread · 2 Injection mold ·             */
// /*    3 CAD automation · 4 Engineer workstation                       */
// /*                                                                     */
// /*  Each machine has five parts, listed top-most first, base last.     */
// /*  The base is built first and the top part lands last.               */
// /*    at   = joint position when assembled (for the lock-in pulse)     */
// /*    from = offset the part flies in from                             */
// /* ------------------------------------------------------------------ */

// const mix = (a, b, t) => {
//   const p = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
//   return "#" + [0, 1, 2].map((i) => Math.round(p(b, i) + (p(a, i) - p(b, i)) * t).toString(16).padStart(2, "0")).join("");
// };
// const bolts = (pts, color) => pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" fill={color} stroke="none" />);
// const hatch = "url(#asm-hatch)";
// const haz = "url(#asm-haz)";
// const TAU = Math.PI * 2;
// const DEG = 180 / Math.PI;
// const rot = (d, x, y) => `rotate(${d.toFixed(2)} ${x} ${y})`;

// /* A <g> whose transform follows the shared clock.
//    ck.w   loops 0 → 1 every CLOCK_SECONDS
//    ck.run eases 0 → 1 once the machine is built, so every motion starts from the assembled pose */
// function Tf({ ck, fn, children }) {
//   const ref = useRef(null);
//   const v = useTransform([ck.w, ck.run], ([w, r]) => fn(w, r));
//   useLayoutEffect(() => { if (ref.current) ref.current.setAttribute("transform", v.get()); }, [v]);
//   useMotionValueEvent(v, "change", (val) => { if (ref.current) ref.current.setAttribute("transform", val); });
//   return <g ref={ref}>{children}</g>;
// }

// /* working motions */
// const robotAng = (w, r) => [14 * r * Math.sin(TAU * w), 20 * r * Math.sin(TAU * w + 1.2), 26 * r * Math.sin(TAU * w + 2.4)];
// const robotPose = {
//   upper: (w, r) => rot(robotAng(w, r)[0], 300, 500),
//   fore: (w, r) => { const [a, b] = robotAng(w, r); return `${rot(a, 300, 500)} ${rot(b, 230, 290)}`; },
//   wrist: (w, r) => { const [a, b, g] = robotAng(w, r); return `${rot(a, 300, 500)} ${rot(b, 230, 290)} ${rot(g, 400, 170)}`; },
// };
// const jaw = (dir) => (w, r) => `translate(${(dir * 7 * r * (0.5 + 0.5 * Math.sin(TAU * 2 * w))).toFixed(2)} 0)`;

// const sc = (cx, cy, sx, sy = sx) => `translate(${cx} ${cy}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-cx} ${-cy})`;
// const fade = (w, r) => r * (1 - smooth(0.93, 1, w));

// /* ---------- 1. ROBOT ARM ---------- */
// const ROBOT = {
//   code: "RA-01", name: "Robot arm", viewBox: "120 -10 640 690", ground: [120, 760, 646],
//   parts: [
//     {
//       at: [473, 183], from: [230, -50],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.wrist}>
//         <g transform="translate(473 183) rotate(100)">
//           <Tf ck={ck} fn={jaw(-1)}><polygon points="-30,-50 -30,-112 -10,-112 -10,-84 -16,-84 -16,-50" fill={f} /></Tf>
//           <Tf ck={ck} fn={jaw(1)}><polygon points="30,-50 30,-112 10,-112 10,-84 16,-84 16,-50" fill={f} /></Tf>
//           <rect x="-30" y="-52" width="60" height="52" rx="3" fill={f} />
//           <rect x="-30" y="-52" width="60" height="52" rx="3" fill={hatch} stroke="none" />
//           <rect x="-18" y="-30" width="36" height="14" fill={haz} stroke="none" />
//           {bolts([[-21, -42], [21, -42], [-21, -8], [21, -8]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [400, 170], from: [160, -190],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.wrist}>
//         <g transform="translate(400 170) rotate(100)">
//           <rect x="-24" y="-64" width="48" height="64" rx="4" fill={f} />
//           <rect x="-24" y="-64" width="48" height="64" rx="4" fill={hatch} stroke="none" />
//           <rect x="-30" y="-74" width="60" height="10" fill={hub} />
//           <circle r="30" fill={hub} />
//           <circle r="11" fill={f} />
//           {bolts([[-18, -48], [18, -48]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [230, 290], from: [-40, -210],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.fore}>
//         <g transform="translate(230 290) rotate(54.8)">
//           <polygon points="-34,0 34,0 24,-208 -24,-208" fill={f} />
//           <polygon points="-34,0 -12,0 -8,-208 -24,-208" fill={hatch} stroke="none" />
//           <rect x="-26" y="-130" width="52" height="24" fill={haz} stroke="none" />
//           <rect x="-30" y="-216" width="60" height="12" fill={hub} />
//           <circle r="30" fill={hub} />
//           <circle r="10" fill={f} />
//           {bolts([[-14, -190], [14, -190]], s)}
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [300, 500], from: [-210, 40],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={robotPose.upper}>
//         <g transform="translate(300 500) rotate(-18.5)">
//           <polygon points="-40,0 40,0 30,-221 -30,-221" fill={f} />
//           <polygon points="-40,0 -14,0 -10,-221 -30,-221" fill={hatch} stroke="none" />
//           <rect x="-32" y="-150" width="64" height="26" fill={haz} stroke="none" />
//           <circle r="44" fill={hub} />
//           <circle r="16" fill={f} />
//           <circle cy="-221" r="38" fill={hub} />
//           <circle cy="-221" r="13" fill={f} />
//         </g>
//         </Tf>
//       ),
//     },
//     {
//       at: [300, 570], from: [0, 150],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="170" y="604" width="260" height="34" rx="3" fill={f} />
//           <rect x="225" y="520" width="150" height="84" rx="5" fill={f} />
//           <rect x="225" y="520" width="60" height="84" rx="5" fill={hatch} stroke="none" />
//           <rect x="300" y="548" width="60" height="22" fill={haz} stroke="none" />
//           <circle cx="300" cy="500" r="56" fill={hub} />
//           <circle cx="300" cy="500" r="22" fill={f} />
//           {bolts([[190, 621], [410, 621], [243, 590], [357, 590]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 1. PTC DIGITAL THREAD: PLM · ALM · SLM ---------- */
// const NODES = [[160, 250], [300, 250], [440, 250]];
// const threadPose = {
//   hubPulse: (w, r) => sc(300, 130, 1 + 0.07 * r * Math.sin(TAU * 2 * w)),
//   packet: (n, back) => (w, r) => {
//     const p = (w * 2 + n / 3 + (back ? 0.5 : 0)) % 1, q = back ? 1 - p : p;
//     const [nx, ny] = NODES[n];
//     return `translate(${(300 + (nx - 300) * q).toFixed(2)} ${(130 + (ny - 130) * q).toFixed(2)}) scale(${r.toFixed(3)})`;
//   },
//   cube: (w, r) => sc(160, 293, Math.cos(TAU * w * r), 1),
//   brL: (w, r) => `translate(${(-4 * r * Math.sin(TAU * 2 * w)).toFixed(2)} 0)`,
//   brR: (w, r) => `translate(${(4 * r * Math.sin(TAU * 2 * w)).toFixed(2)} 0)`,
//   gear: (w, r) => rot(360 * w * r, 440, 293),
// };
// const nodeBox = (x, label, f, s) => (
//   <g>
//     <rect x={x} y="250" width="100" height="120" rx="6" fill={f} />
//     <rect x={x} y="250" width="34" height="120" rx="6" fill={hatch} stroke="none" />
//     <rect x={x + 14} y="262" width="72" height="62" rx="4" fill="#070B14" stroke="none" />
//     <rect x={x + 10} y="338" width="80" height="22" rx="4" fill="#070B14" stroke="none" />
//     <text x={x + 50} y="354" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="15" fontWeight="700" fill={s} stroke="none">{label}</text>
//   </g>
// );

// const THREAD = {
//   code: "DT-02", name: "Digital thread", viewBox: "50 70 500 350", ground: null,
//   parts: [
//     { /* thread: hub, spokes and data packets */
//       at: [300, 130], from: [0, -200],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           {NODES.map(([nx, ny], n) => (
//             <line key={n} x1="300" y1="130" x2={nx} y2={ny} strokeWidth="2.5" strokeDasharray="5 7" />
//           ))}
//           <Tf ck={ck} fn={threadPose.hubPulse}>
//             <circle cx="300" cy="130" r="34" fill={hub} />
//             <circle cx="300" cy="130" r="20" fill={f} />
//             <circle cx="300" cy="130" r="7" fill={s} stroke="none" />
//           </Tf>
//           {NODES.map((_, n) => [false, true].map((back) => (
//             <Tf key={`${n}${back}`} ck={ck} fn={threadPose.packet(n, back)}>
//               <circle r="6" fill={s} stroke="none" />
//             </Tf>
//           )))}
//         </g>
//       ),
//     },
//     { /* SLM: service, gear icon */
//       at: [440, 250], from: [220, -90],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           {nodeBox(390, "SLM", f, s)}
//           <Tf ck={ck} fn={threadPose.gear}>
//             <circle cx="440" cy="293" r="15" fill="none" strokeWidth="7" strokeDasharray="5.5 3.92" />
//             <circle cx="440" cy="293" r="9" fill={f} />
//             <circle cx="440" cy="293" r="3.5" fill={hub} stroke="none" />
//           </Tf>
//         </g>
//       ),
//     },
//     { /* ALM: software, code brackets */
//       at: [300, 250], from: [0, -190],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           {nodeBox(250, "ALM", f, s)}
//           <Tf ck={ck} fn={threadPose.brL}><path d="M288 281 l-14 12 l14 12" fill="none" strokeWidth="4" /></Tf>
//           <Tf ck={ck} fn={threadPose.brR}><path d="M312 281 l14 12 l-14 12" fill="none" strokeWidth="4" /></Tf>
//           <path d="M306 277 l-12 32" fill="none" strokeWidth="3" />
//         </g>
//       ),
//     },
//     { /* PLM: product, spinning part */
//       at: [160, 250], from: [-220, -90],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           {nodeBox(110, "PLM", f, s)}
//           <Tf ck={ck} fn={threadPose.cube}>
//             <polygon points="160,271 179,282 179,304 160,315 141,304 141,282" fill={f} strokeWidth="3" />
//             <path d="M160 293 L160 315 M160 293 L141 282 M160 293 L179 282" fill="none" strokeWidth="2" />
//           </Tf>
//         </g>
//       ),
//     },
//     { /* base rail */
//       at: [300, 370], from: [0, 150],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="90" y="370" width="420" height="26" rx="4" fill={f} />
//           <rect x="90" y="370" width="120" height="26" rx="4" fill={hatch} stroke="none" />
//           <rect x="240" y="378" width="120" height="10" fill={haz} stroke="none" />
//           {bolts([[104, 383], [496, 383]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 2. CIMATRON: INJECTION MOLD, opens, ejects the part, closes ---------- */
// const moldOpen = (w, r) => r * (smooth(0.15, 0.4, w) - smooth(0.72, 0.95, w));
// const moldEject = (w, r) => (w < 0.8 ? 24 * r * smooth(0.42, 0.5, w) : 0);
// const moldPose = {
//   slide: (w, r) => `translate(${(-80 * moldOpen(w, r)).toFixed(2)} 0)`,
//   stripper: (w, r) => `translate(${moldEject(w, r).toFixed(2)} 0)`,
//   part: (w, r) => {
//     const x = -80 * moldOpen(w, r) + moldEject(w, r);
//     const dy = w < 0.8 ? 70 * r * smooth(0.52, 0.66, w) : 0;
//     const k = 1 - r * (smooth(0.6, 0.68, w) - smooth(0.9, 1, w));
//     return `translate(${x.toFixed(2)} ${dy.toFixed(2)}) ${sc(333, 270, k)}`;
//   },
// };

// const MOLD = {
//   code: "TL-03", name: "Injection mold", viewBox: "50 110 500 320", ground: null,
//   parts: [
//     { /* moulded part */
//       at: [333, 270], from: [0, -200],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={moldPose.part}>
//           <path d="M312 234 h42 v72 h-42 z M322 246 h24 v48 h-24 z" fillRule="evenodd" fill={s} fillOpacity="0.55" />
//         </Tf>
//       ),
//     },
//     { /* core and stripper plate */
//       at: [327, 270], from: [-230, 0],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={moldPose.slide}>
//           <rect x="310" y="244" width="36" height="52" rx="2" fill={f} />
//           <rect x="310" y="244" width="12" height="52" fill={hatch} stroke="none" />
//           <Tf ck={ck} fn={moldPose.stripper}><rect x="306" y="232" width="8" height="76" fill={hub} /></Tf>
//         </Tf>
//       ),
//     },
//     { /* moving half */
//       at: [250, 270], from: [-240, 20],
//       draw: ({ f, s, hub, ck }) => (
//         <Tf ck={ck} fn={moldPose.slide}>
//           <rect x="190" y="160" width="120" height="220" rx="4" fill={f} />
//           <rect x="190" y="160" width="40" height="220" rx="4" fill={hatch} stroke="none" />
//           <rect x="210" y="332" width="80" height="14" fill={haz} stroke="none" />
//           {bolts([[205, 175], [295, 175], [205, 365], [295, 365]], s)}
//         </Tf>
//       ),
//     },
//     { /* fixed half with cavity and sprue */
//       at: [375, 270], from: [220, 40],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="310" y="160" width="130" height="220" rx="4" fill={f} />
//           <rect x="400" y="160" width="40" height="220" rx="4" fill={hatch} stroke="none" />
//           <rect x="310" y="232" width="46" height="76" fill={hub} />
//           <rect x="356" y="262" width="84" height="16" fill={hub} />
//           <rect x="440" y="254" width="36" height="32" rx="3" fill={f} />
//           <rect x="440" y="254" width="12" height="32" fill={haz} stroke="none" />
//           {bolts([[325, 175], [425, 175], [325, 365], [425, 365]], s)}
//         </g>
//       ),
//     },
//     { /* machine bed */
//       at: [300, 380], from: [0, 150],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="70" y="380" width="460" height="26" rx="3" fill={f} />
//           <rect x="70" y="380" width="120" height="26" rx="3" fill={hatch} stroke="none" />
//           <rect x="70" y="372" width="460" height="8" fill={hub} />
//           {bolts([[90, 393], [510, 393]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 3. CAD AUTOMATION: script → engine → finished drawing ---------- */
// const codeW = [100, 70, 120, 60, 90];
// const bomW = [110, 86, 100];
// const autoPose = {
//   hand: (w, r) => rot(720 * w * r, 310, 150),
//   gearA: (w, r) => rot(360 * w * r, 292, 300),
//   gearB: (w, r) => rot(-360 * w * r + 18, 338, 300),
//   code: (i) => (w, r) => sc(84, 0, fade(w, r) * smooth(0.05 + i * 0.15, 0.2 + i * 0.15, w), 1),
//   outline: (w, r) => sc(445, 239, fade(w, r) * smooth(0.05, 0.25, w)),
//   hole: (w, r) => sc(445, 239, fade(w, r) * smooth(0.2, 0.35, w)),
//   dimH: (w, r) => sc(410, 0, fade(w, r) * smooth(0.3, 0.45, w), 1),
//   dimV: (w, r) => sc(0, 214, 1, fade(w, r) * smooth(0.4, 0.55, w)),
//   bom: (i) => (w, r) => sc(410, 0, fade(w, r) * smooth(0.5 + i * 0.12, 0.62 + i * 0.12, w), 1),
//   pk: (x0) => (w, r) => `translate(${(x0 + 26 * ((w * 3) % 1)).toFixed(2)} 355) scale(${r.toFixed(3)})`,
// };

// const AUTOMATION = {
//   code: "AU-04", name: "CAD automation", viewBox: "40 90 520 340", ground: null,
//   parts: [
//     { /* stopwatch: hours into minutes */
//       at: [310, 150], from: [0, -200],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="302" y="108" width="16" height="9" rx="2" fill={hub} />
//           <circle cx="310" cy="150" r="34" fill={hub} />
//           <circle cx="310" cy="150" r="28" fill="none" strokeWidth="5" strokeDasharray="2 12.66" />
//           <circle cx="310" cy="150" r="21" fill={f} />
//           <Tf ck={ck} fn={autoPose.hand}><line x1="310" y1="150" x2="310" y2="131" strokeWidth="4" /></Tf>
//           <circle cx="310" cy="150" r="4" fill={s} stroke="none" />
//         </g>
//       ),
//     },
//     { /* drawing sheet that draws itself */
//       at: [465, 285], from: [230, -120],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="390" y="190" width="150" height="190" rx="4" fill={f} />
//           <rect x="396" y="196" width="138" height="178" fill="#070B14" stroke="none" />
//           <Tf ck={ck} fn={autoPose.outline}><rect x="410" y="214" width="70" height="50" rx="2" fill="none" strokeWidth="2.5" /></Tf>
//           <Tf ck={ck} fn={autoPose.hole}><circle cx="445" cy="239" r="10" fill="none" strokeWidth="2.5" /></Tf>
//           <Tf ck={ck} fn={autoPose.dimH}><line x1="410" y1="282" x2="480" y2="282" strokeWidth="2.5" /></Tf>
//           <Tf ck={ck} fn={autoPose.dimV}><line x1="500" y1="214" x2="500" y2="264" strokeWidth="2.5" /></Tf>
//           {bomW.map((bw, i) => (
//             <Tf key={i} ck={ck} fn={autoPose.bom(i)}><rect x="410" y={300 + i * 18} width={bw} height="8" rx="4" fill={s} stroke="none" /></Tf>
//           ))}
//         </g>
//       ),
//     },
//     { /* automation engine: meshing gears and belts */
//       at: [310, 330], from: [-120, -190],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <line x1="230" y1="355" x2="268" y2="355" strokeWidth="2.5" strokeDasharray="4 6" />
//           <line x1="352" y1="355" x2="390" y2="355" strokeWidth="2.5" strokeDasharray="4 6" />
//           <rect x="268" y="330" width="84" height="50" rx="4" fill={f} />
//           <rect x="268" y="330" width="28" height="50" rx="4" fill={hatch} stroke="none" />
//           <rect x="280" y="346" width="60" height="10" fill={haz} stroke="none" />
//           <Tf ck={ck} fn={autoPose.gearA}>
//             <circle cx="292" cy="300" r="17" fill="none" strokeWidth="7" strokeDasharray="6 4.68" />
//             <circle cx="292" cy="300" r="12" fill={f} />
//             <circle cx="292" cy="300" r="4" fill={hub} stroke="none" />
//           </Tf>
//           <Tf ck={ck} fn={autoPose.gearB}>
//             <circle cx="338" cy="300" r="17" fill="none" strokeWidth="7" strokeDasharray="6 4.68" />
//             <circle cx="338" cy="300" r="12" fill={f} />
//             <circle cx="338" cy="300" r="4" fill={hub} stroke="none" />
//           </Tf>
//           <Tf ck={ck} fn={autoPose.pk(232)}><rect x="-4" y="-4" width="8" height="8" fill={s} stroke="none" /></Tf>
//           <Tf ck={ck} fn={autoPose.pk(354)}><rect x="-4" y="-4" width="8" height="8" fill={s} stroke="none" /></Tf>
//         </g>
//       ),
//     },
//     { /* script window that types itself */
//       at: [150, 285], from: [-230, -100],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="70" y="190" width="160" height="190" rx="6" fill={f} />
//           <rect x="76" y="216" width="148" height="158" fill="#070B14" stroke="none" />
//           <rect x="70" y="190" width="160" height="22" rx="6" fill={hub} />
//           {[82, 94, 106].map((cx) => <circle key={cx} cx={cx} cy="201" r="3" fill={s} stroke="none" />)}
//           {codeW.map((cw, i) => (
//             <Tf key={i} ck={ck} fn={autoPose.code(i)}><rect x="84" y={228 + i * 24} width={cw} height="8" rx="4" fill={s} stroke="none" /></Tf>
//           ))}
//         </g>
//       ),
//     },
//     { /* base */
//       at: [300, 380], from: [0, 150],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="60" y="380" width="480" height="26" rx="3" fill={f} />
//           <rect x="60" y="380" width="140" height="26" rx="3" fill={hatch} stroke="none" />
//           <rect x="230" y="388" width="140" height="10" fill={haz} stroke="none" />
//           {bolts([[76, 393], [524, 393]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// /* ---------- 4. ENGINEER WORKSTATION (Talent slide) ---------- */
// const chipPos = [[380, 192], [406, 192], [380, 216], [406, 216]];
// const wsPose = {
//   gear: (w, r) => rot(360 * w * r, 334, 214),
//   chip: (i) => (w, r) => {
//     const [x, y] = chipPos[i];
//     const sc = r * smooth(0.12 + i * 0.14, 0.26 + i * 0.14, w) * (1 - smooth(0.9, 1, w));
//     return `translate(${x} ${y}) scale(${sc.toFixed(3)}) translate(${-x} ${-y})`;
//   },
//   bar: (w, r) => `translate(306 0) scale(${(r * smooth(0.05, 0.85, w) * (1 - smooth(0.93, 1, w))).toFixed(3)} 1) translate(-306 0)`,
//   type: (w, r) => rot(3 * r * Math.sin(TAU * 6 * w), 150, 314),
//   nod: (w, r) => rot(2.5 * r * Math.sin(TAU * 2 * w), 108, 252),
// };

// const WORKSTATION = {
//   code: "TA-05", name: "Engineer workstation", viewBox: "40 100 460 350", ground: [40, 500, 430],
//   parts: [
//     { /* screen content: CAD part, skill chips, progress bar */
//       at: [365, 220], from: [0, -150],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <Tf ck={ck} fn={wsPose.gear}>
//             <circle cx="334" cy="214" r="24" fill="none" strokeWidth="8" strokeDasharray="9 6.08" />
//             <circle cx="334" cy="214" r="17" fill={f} />
//             <circle cx="334" cy="214" r="6" fill={hub} />
//           </Tf>
//           {chipPos.map(([x, y], i) => (
//             <Tf key={i} ck={ck} fn={wsPose.chip(i)}>
//               <rect x={x - 10} y={y - 10} width="20" height="20" rx="4" fill={f} />
//               <path d={`M${x - 5} ${y} l4 4 l7 -8`} fill="none" strokeWidth="2.5" />
//             </Tf>
//           ))}
//           <rect x="306" y="252" width="118" height="8" rx="4" fill="rgba(255,255,255,0.12)" strokeWidth="1.5" />
//           <Tf ck={ck} fn={wsPose.bar}>
//             <rect x="306" y="252" width="118" height="8" rx="4" fill={s} stroke="none" />
//           </Tf>
//         </g>
//       ),
//     },
//     { /* monitor and keyboard */
//       at: [365, 290], from: [200, -100],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="358" y="270" width="14" height="30" fill={f} />
//           <rect x="332" y="292" width="66" height="8" rx="3" fill={hub} />
//           <rect x="240" y="290" width="76" height="10" rx="3" fill={f} />
//           <rect x="290" y="170" width="150" height="104" rx="6" fill={f} />
//           <rect x="290" y="170" width="40" height="104" rx="6" fill={hatch} stroke="none" />
//           <rect x="298" y="178" width="134" height="88" rx="2" fill={hub} />
//         </g>
//       ),
//     },
//     { /* engineer with hard hat, vest and typing arm */
//       at: [110, 300], from: [-200, -60],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="80" y="262" width="46" height="80" rx="12" fill={f} />
//           <rect x="80" y="262" width="16" height="80" rx="8" fill={hatch} stroke="none" />
//           <rect x="80" y="300" width="46" height="12" fill={haz} stroke="none" />
//           <rect x="100" y="326" width="92" height="16" rx="6" fill={f} />
//           <rect x="178" y="338" width="12" height="74" rx="5" fill={f} />
//           <rect x="168" y="408" width="32" height="10" rx="4" fill={hub} />
//           <rect x="100" y="250" width="16" height="14" fill={f} />
//           <Tf ck={ck} fn={wsPose.nod}>
//             <circle cx="108" cy="232" r="22" fill={f} />
//             <circle cx="120" cy="234" r="2.5" fill={s} stroke="none" />
//             <path d="M82 228 A26 26 0 0 1 134 228 Z" fill={f} />
//             <rect x="104" y="204" width="8" height="22" fill={haz} stroke="none" />
//             <rect x="76" y="226" width="64" height="7" rx="3" fill={hub} />
//           </Tf>
//           <path d="M112 280 L150 314" fill="none" strokeWidth="15" />
//           <path d="M112 280 L150 314" fill="none" stroke={f} strokeWidth="9" />
//           <Tf ck={ck} fn={wsPose.type}>
//             <path d="M150 314 L258 298" fill="none" strokeWidth="14" />
//             <path d="M150 314 L258 298" fill="none" stroke={f} strokeWidth="8" />
//           </Tf>
//         </g>
//       ),
//     },
//     { /* chair */
//       at: [110, 380], from: [-180, 100],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="62" y="240" width="14" height="112" rx="6" fill={f} />
//           <rect x="62" y="240" width="14" height="40" rx="6" fill={haz} stroke="none" />
//           <rect x="70" y="340" width="96" height="12" rx="5" fill={f} />
//           <rect x="112" y="352" width="10" height="50" fill={hub} />
//           <rect x="70" y="402" width="94" height="8" rx="3" fill={f} />
//           <circle cx="80" cy="420" r="8" fill={hub} />
//           <circle cx="154" cy="420" r="8" fill={hub} />
//         </g>
//       ),
//     },
//     { /* desk */
//       at: [300, 330], from: [0, 160],
//       draw: ({ f, s, hub, ck }) => (
//         <g>
//           <rect x="170" y="300" width="300" height="14" rx="2" fill={f} />
//           <rect x="170" y="300" width="100" height="14" rx="2" fill={hatch} stroke="none" />
//           <rect x="206" y="314" width="12" height="116" fill={f} />
//           <rect x="390" y="314" width="74" height="116" fill={f} />
//           <rect x="390" y="314" width="26" height="116" fill={hatch} stroke="none" />
//           <rect x="402" y="346" width="50" height="14" fill={haz} stroke="none" />
//           {bolts([[428, 384], [452, 384]], s)}
//         </g>
//       ),
//     },
//   ],
// };

// const MACHINES = [ROBOT, THREAD, MOLD, AUTOMATION, WORKSTATION];

// const N = 5;
// const clamp01 = (x) => Math.min(1, Math.max(0, x));
// const smooth = (a, b, x) => {
//   const t = clamp01((x - a) / (b - a));
//   return t * t * (3 - 2 * t);
// };

// /*  One clock t runs 0 → 1 every SLIDE_SECONDS, on its own, no scroll.
//     0.04–0.46  parts fly in and lock together, base first
//     0.46–0.56  machine starts up: rotors spin, arm swings, piston fires...
//     0.56–0.95  machine keeps working
//     0.96–1     parts fade, loop restarts                               */
// function MachinePart({ part, i, t, c, ck }) {
//   const k = N - 1 - i;
//   const aS = 0.04 + k * 0.07, aE = aS + 0.14;

//   const x = useTransform(t, (v) => (1 - smooth(aS, aE, v)) * part.from[0]);
//   const y = useTransform(t, (v) => (1 - smooth(aS, aE, v)) * part.from[1]);
//   const opacity = useTransform(t, (v) => Math.min(1, smooth(aS, aE, v) * 3) * (1 - smooth(0.95, 1, v)));
//   const ringR = useTransform(t, (v) => 8 + clamp01((v - aE) / 0.08) * 30);
//   const ringO = useTransform(t, (v) => {
//     const d = (v - aE) / 0.08;
//     return d < 0 || d > 1 ? 0 : 0.9 * (1 - d);
//   });

//   const body = mix(c, "#0D1220", i % 2 ? 0.3 : 0.4);

//   return (
//     <>
//       {i < N - 1 && <motion.circle cx={part.at[0]} cy={part.at[1]} r={ringR} fill="none" stroke={c} strokeWidth="2.5" style={{ opacity: ringO }} />}
//       <motion.g
//         style={{ x, y, opacity }}
//         stroke={c}
//         strokeWidth="3"
//         strokeLinejoin="round"
//         strokeLinecap="round"
//       >
//         {part.draw({ f: body, s: c, hub: "#070B14", ck })}
//       </motion.g>
//     </>
//   );
// }

// function Assembly({ color: c, index, reduce }) {
//   const t = useMotionValue(reduce ? 0.5 : 0);
//   const [phase, setPhase] = useState(reduce ? "Assembled" : "Assembling");
//   const machine = MACHINES[index % MACHINES.length];
//   const w = useMotionValue(0);
//   const run = useTransform(t, (v) => (reduce ? 0 : smooth(0.46, 0.56, v)));
//   const ck = { w, run };

//   useEffect(() => {
//     if (reduce) return;
//     const ctl = animate(t, [0, 1], { duration: SLIDE_SECONDS, ease: "linear", repeat: Infinity });
//     const clock = animate(w, [0, 1], { duration: CLOCK_SECONDS, ease: "linear", repeat: Infinity });
//     return () => { ctl.stop(); clock.stop(); };
//   }, [reduce, t, w]);

//   useMotionValueEvent(t, "change", (v) => {
//     const next = v < 0.46 ? "Assembling" : "Running";
//     setPhase((p) => (p === next ? p : next));
//   });

//   return (
//     <div className="relative h-60 w-full overflow-hidden rounded-lg border border-white/[0.06] bg-[#05080F] sm:h-72">
//       <div
//         className="pointer-events-none absolute inset-0 opacity-60"
//         style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
//       />
//       <svg viewBox={machine.viewBox} className="relative h-full w-full" role="img" aria-label={`${machine.name} assembling and disassembling`}>
//         <defs>
//           <pattern id="asm-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
//             <line x1="0" y1="0" x2="0" y2="8" stroke={c} strokeWidth="1.6" opacity="0.3" />
//           </pattern>
//           <pattern id="asm-haz" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
//             <rect width="6" height="12" fill={c} opacity="0.7" />
//           </pattern>
//         </defs>
//         {machine.ground && (
//           <line x1={machine.ground[0]} x2={machine.ground[1]} y1={machine.ground[2]} y2={machine.ground[2]} stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeDasharray="8 8" />
//         )}
//         <Tf ck={ck} fn={(wv, r) => `translate(0 ${(-(machine.hover || 0) * r * Math.sin(TAU * 2 * wv)).toFixed(2)})`}>
//           {[...machine.parts.keys()].reverse().map((i) => (
//             <MachinePart key={`${machine.code}-${i}`} part={machine.parts[i]} i={i} t={t} c={c} ck={ck} />
//           ))}
//         </Tf>
//       </svg>

//       <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: c }}>
//         <span className="relative flex h-2 w-2">
//           {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: c }} />}
//           <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: c }} />
//         </span>
//         {phase}
//       </div>
//       <div className="pointer-events-none absolute bottom-3 right-3 font-mono text-[11px] uppercase tracking-wider text-slate-400">
//         {machine.code} · {machine.name}
//       </div>
//     </div>
//   );
// }

// const slideMotion = {
//   enter: (d) => ({ opacity: 0, x: d * 40 }),
//   center: { opacity: 1, x: 0 },
//   exit: (d) => ({ opacity: 0, x: d * -40 }),
// };
// const cardMotion = {
//   enter: (d) => ({ opacity: 0, x: d * 60, scale: 0.96, rotateY: d * 8 }),
//   center: { opacity: 1, x: 0, scale: 1, rotateY: 0 },
//   exit: (d) => ({ opacity: 0, x: d * -60, scale: 0.96, rotateY: d * -8 }),
// };

// const control = "flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] text-slate-200 transition hover:bg-white/10 active:scale-90";
// const button = "inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all";

// export default function HeroSection() {
//   const reduce = useReducedMotion();
//   const [index, setIndex] = useState(0);
//   const [hovered, setHovered] = useState(false);
//   const [stopped, setStopped] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const rotateX = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
//   const rotateY = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });

//   const slide = SLIDES[index];
//   const [Icon, , fill, cardTitle, cardText] = CARDS[index];
//   const c = slide.color;
//   const [linkLabel, href] = slide.link;
//   const words = slide.title.split(" ");

//   const [direction, setDirection] = useState(1);
//   const mx = useSpring(0, { stiffness: 40, damping: 18 });
//   const my = useSpring(0, { stiffness: 40, damping: 18 });
//   const glowX2 = useTransform(mx, (v) => -v * 0.75);
//   const glowY2 = useTransform(my, (v) => -v * 0.8);
//   const cx = useMotionValue(-300);
//   const cy = useMotionValue(-300);
//   const spot = useMotionTemplate`radial-gradient(320px circle at ${cx}px ${cy}px, ${c}29, transparent 70%)`;

//   const parallax = (e) => {
//     if (reduce) return;
//     const r = e.currentTarget.getBoundingClientRect();
//     mx.set(((e.clientX - r.left) / r.width - 0.5) * 80);
//     my.set(((e.clientY - r.top) / r.height - 0.5) * 60);
//   };

//   const go = (n) => {
//     setDirection(n < index ? -1 : 1);
//     setIndex((n + SLIDES.length) % SLIDES.length);
//     setProgress(0);
//   };

//   useEffect(() => {
//     if (hovered || stopped || reduce) return;
//     const timer = setInterval(() => setProgress((p) => Math.min(100, p + 5 / SLIDE_SECONDS)), 50);
//     return () => clearInterval(timer);
//   }, [hovered, stopped, reduce, index]);

//   useEffect(() => {
//     if (progress >= 100) go(index + 1);
//   }, [progress]);

//   const scrollTo = (e, target) => {
//     const el = document.getElementById(target.slice(1));
//     if (!el) return;
//     e.preventDefault();
//     el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
//   };

//   const tilt = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     cx.set(e.clientX - r.left);
//     cy.set(e.clientY - r.top);
//     if (reduce) return;
//     rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 12);
//     rotateX.set((0.5 - (e.clientY - r.top) / r.height) * 12);
//   };

//   const secondary = `${button} border border-white/15 bg-white/[0.04] hover:bg-white/10`;

//   return (
//     <section
//       tabIndex={0}
//       onMouseMove={parallax}
//       aria-roledescription="carousel"
//       aria-label="GMMSPL solutions"
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       onKeyDown={(e) => {
//         if (e.key === "ArrowRight") go(index + 1);
//         if (e.key === "ArrowLeft") go(index - 1);
//       }}
//       className="relative overflow-hidden border-b border-white/10 bg-[#090D16] pb-16 pt-10 text-slate-100 outline-none md:pb-24 md:pt-14"
//     >
//       {/* grid, glows and particles */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <motion.div
//           animate={reduce ? undefined : { backgroundPosition: ["0px 0px", "64px 64px"] }}
//           transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
//           className="h-full w-full opacity-[0.14]"
//           style={{
//             backgroundImage: "linear-gradient(to right, rgba(0,210,255,.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,210,255,.22) 1px, transparent 1px)",
//             backgroundSize: "64px 64px",
//             maskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
//             WebkitMaskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
//           }}
//         />
//         <motion.div style={{ x: mx, y: my }} className="absolute -left-24 -top-24">
//           <motion.div animate={reduce ? undefined : { x: [0, 36, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} className="h-96 w-96 rounded-full blur-3xl transition-colors duration-700" style={{ background: `${c}26` }} />
//         </motion.div>
//         <motion.div style={{ x: glowX2, y: glowY2 }} className="absolute bottom-0 right-0">
//           <motion.div animate={reduce ? undefined : { x: [0, -32, 0], y: [0, 28, 0], scale: [1, 1.1, 1] }} transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }} className="h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />
//         </motion.div>
//         {!reduce && [12, 28, 46, 63, 78, 91].map((left, i) => (
//           <motion.span
//             key={left}
//             className="absolute -bottom-2 h-1 w-1 rounded-full bg-[#00D2FF]/60"
//             style={{ left: `${left}%` }}
//             animate={{ y: [0, -620], opacity: [0, 0.8, 0] }}
//             transition={{ duration: 9 + (i % 3) * 3, repeat: Infinity, delay: i * 1.3 }}
//           />
//         ))}
//       </div>

//       <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
//         {/* left: copy */}
//         <div className="lg:col-span-7">
//           <AnimatePresence mode="wait" custom={direction}>
//             <motion.div
//               key={slide.tab}
//               custom={direction}
//               variants={slideMotion}
//               initial="enter"
//               animate="center"
//               exit="exit"
//               transition={{ duration: 0.35 }}
//               onPanEnd={(_, info) => {
//                 if (info.offset.x < -60) go(index + 1);
//                 else if (info.offset.x > 60) go(index - 1);
//               }}
//               style={{ touchAction: "pan-y" }}
//             >
//               <div className="flex flex-wrap items-center gap-3">
//                 <span className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: c }}>// {slide.tag}</span>
//                 <Badge variant="outline" className="font-mono text-[11px]" style={{ color: c, borderColor: `${c}66`, background: `${c}1a` }}>{slide.tab}</Badge>
//               </div>

//               {slide.logos && (
//                 <div className="mt-4 flex flex-wrap gap-3">
//                   {slide.logos.map(([name, src], i) => (
//                     <motion.div
//                       key={name}
//                       initial={{ opacity: 0, y: 14 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ delay: 0.1 + i * 0.08 }}
//                       whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
//                       className="inline-flex h-12 items-center rounded-xl border bg-[#0B1318]/90 px-4"
//                       style={{ borderColor: `${c}66` }}
//                     >
//                       <BrandLogo src={src} alt={`${name} logo`} fallbackText={name} className="h-8 w-auto max-w-[150px]" />
//                     </motion.div>
//                   ))}
//                 </div>
//               )}

//               <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-[56px]">
//                 {words.map((w, i) => (
//                   <span key={i} className="inline-block overflow-hidden pb-1">
//                     <motion.span
//                       initial={{ y: reduce ? 0 : "110%" }}
//                       animate={{ y: 0 }}
//                       transition={{ duration: 0.55, delay: 0.1 + i * 0.045 }}
//                       className={`inline-block ${i >= words.length - 3 ? "bg-clip-text text-transparent" : ""}`}
//                       style={i >= words.length - 3 ? { backgroundImage: `linear-gradient(90deg, ${c}, ${BLEND[c]})` } : undefined}
//                     >
//                       {w}
//                     </motion.span>
//                   </span>
//                 ))}
//               </h1>
//               <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{slide.text}</p>

//               <ul className="mt-6 space-y-2.5">
//                 {slide.points.map((point, i) => (
//                   <motion.li key={point} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 + i * 0.1 }} className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white">
//                     <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: c }} />
//                     {point}
//                   </motion.li>
//                 ))}
//               </ul>

//               <div className="mt-8 flex flex-wrap gap-3.5">
//                 <a href="#contact" onClick={(e) => scrollTo(e, "#contact")} className={`group relative overflow-hidden ${button} bg-[#FF6B00] shadow-[0_0_24px_rgba(255,107,0,0.35)] hover:bg-[#E05E00] hover:shadow-[0_0_36px_rgba(255,107,0,0.6)]`}>
//                   <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
//                   {slide.cta} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//                 </a>
//                 {href.startsWith("#") ? (
//                   <a href={href} onClick={(e) => scrollTo(e, href)} className={secondary}>{linkLabel}</a>
//                 ) : (
//                   <Link to={href} className={secondary}>{linkLabel}</Link>
//                 )}
//               </div>
//             </motion.div>
//           </AnimatePresence>

//           <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
//             <div className="flex items-center gap-2">
//               {SLIDES.map((s, i) => (
//                 <button key={s.tab} type="button" onClick={() => go(i)} aria-label={`Show ${s.tab} slide`} aria-current={i === index} className={`h-2.5 overflow-hidden rounded-full bg-white/20 transition-all ${i === index ? "w-14" : "w-2.5 hover:bg-white/40"}`}>
//                   {i === index && <span className="block h-full rounded-full" style={{ width: `${reduce ? 100 : progress}%`, background: c }} />}
//                 </button>
//               ))}
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="mr-2 font-mono text-xs text-slate-400">0{index + 1} / 0{SLIDES.length}</span>
//               <button type="button" className={control} onClick={() => setStopped((v) => !v)} aria-label={stopped ? "Resume autoplay" : "Pause autoplay"}>
//                 {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
//               </button>
//               <button type="button" className={control} onClick={() => go(index - 1)} aria-label="Previous slide"><ChevronLeft className="h-4 w-4" /></button>
//               <button type="button" className={control} onClick={() => go(index + 1)} aria-label="Next slide"><ChevronRight className="h-4 w-4" /></button>
//             </div>
//           </div>
//         </div>

//         {/* right: assembly card */}
//         <div className="lg:col-span-5" style={{ perspective: 1100 }}>
//           <AnimatePresence mode="wait" custom={direction}>
//           <motion.div key={index} custom={direction} variants={cardMotion} initial="enter" animate="center" exit="exit" transition={{ duration: 0.4 }}>
//           <motion.div
//             animate={reduce ? undefined : { y: [0, -6, 0] }}
//             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//             onMouseMove={tilt}
//             onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }}
//             style={{ rotateX, rotateY }}
//             className="group relative overflow-hidden rounded-2xl p-[1.5px]"
//           >
//             {!reduce && (
//               <motion.div
//                 aria-hidden="true"
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
//                 className="pointer-events-none absolute -inset-[70%] opacity-40 group-hover:opacity-100"
//                 style={{ backgroundImage: `conic-gradient(transparent 0deg, ${c} 70deg, transparent 140deg, ${BLEND[c]} 230deg, transparent 300deg)` }}
//               />
//             )}
//             <div className="relative rounded-[15px] border bg-[#0D1220] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-8" style={{ borderColor: `${c}66` }}>
//               <motion.div aria-hidden="true" style={{ background: spot }} className="pointer-events-none absolute inset-0 rounded-[15px] opacity-0 transition-opacity group-hover:opacity-100" />
//               <div className="flex items-center justify-between border-b border-white/10 pb-4">
//                 <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: c }}>GMMSPL // {slide.tab}</span>
//                 <span className="flex h-10 w-10 items-center justify-center rounded-xl border" style={{ color: c, borderColor: `${c}73`, background: `${c}26` }}>
//                   <Icon className="h-5 w-5" />
//                 </span>
//               </div>

//               <div className="mt-6 rounded-xl border border-white/10 bg-[#070B14] p-5">
//                 <Assembly color={c} index={index} reduce={reduce} />
//                 <div className="mt-4 flex items-center justify-between">
//                   <span className="font-mono text-xs uppercase tracking-widest text-slate-400">{slide.metric[1]}</span>
//                   <motion.span animate={reduce ? undefined : { rotate: [0, 18, -12, 0], scale: [1, 1.2, 1] }} transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.5 }}>
//                     <Sparkles className="h-4 w-4 text-[#FF6B00]" />
//                   </motion.span>
//                 </div>
//                 <div className="mt-2 font-display text-4xl font-bold text-white">{slide.metric[0]}</div>
//                 <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
//                   <motion.div key={index} initial={{ width: 0 }} animate={{ width: `${fill}%` }} transition={{ duration: 1.1 }} className="relative h-full overflow-hidden rounded-full" style={{ background: `linear-gradient(90deg, ${c}, ${BLEND[c]})` }}>
//                     {!reduce && <motion.span animate={{ x: ["-100%", "400%"] }} transition={{ duration: 2, repeat: Infinity, delay: 1.2 }} className="absolute inset-y-0 w-1/4 bg-white/40 blur-[2px]" />}
//                   </motion.div>
//                 </div>
//                 <h2 className="mt-5 font-display text-lg font-bold text-white">{cardTitle}</h2>
//                 <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{cardText}</p>
//               </div>

//               <div className="mt-5 grid grid-cols-3 gap-2.5">
//                 {slide.stats.map(([value, label], i) => (
//                   <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.09 }} whileHover={reduce ? undefined : { y: -3 }} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.06]">
//                     <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{label}</div>
//                     <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{value}</div>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//           </motion.div>
//           </AnimatePresence>
//         </div>
//       </div>
//     </section>
//   );
// }


import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, animate, useMotionTemplate, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Building2, BrainCircuit, CheckCircle2, ChevronLeft, ChevronRight, Cpu, Layers, Pause, Play, Sparkles, Users, Workflow } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BrandLogo } from "@/components/ui/BrandLogo";

import ptcLogo from "@/assets/logo/ptc/ptc.png";
import creoLogo from "@/assets/logo/ptc/creo.png";
import windchillLogo from "@/assets/logo/ptc/windchill.png";
import codebeamerLogo from "@/assets/logo/ptc/codebeamer.png";
import cimatronLogo from "@/assets/logo/common/Cimatron_Logo.png";

const SLIDE_SECONDS = 7;
const CLOCK_SECONDS = 2; /* one working cycle of every machine */

/* SLIDES, CARDS and MACHINES must stay in the same order.
   Order: 0 GMMSPL · 1 PTC · 2 Cimatron · 3 AI (new) · 4 Automation · 5 Talent */
const SLIDES = [
  {
  tab: "GMMSPL", color: "#00D2FF", tag: "ISO certified · Since 2016",
  title: "Your extended engineering arm for design, tooling, AI and talent",
  text: "We help Indian manufacturers design better products, build better tools, deploy AI in engineering, and scale the right talent.",
  points: [
    "Product design: CAD, PLM and design automation",
    "AI engineering: LLM, computer vision and agentic AI",
    "Tool room: molds, dies, electrodes and NC programming",
    "Talent: recruitment, staffing and training"
  ],
  cta: "Talk to our team",
  link: ["Explore our solutions", "#solutions-bento"],
  metric: ["1200+", "customers served"],
  stats: [
    ["350+", "Live installations"],
    ["10+", "Years in operation"],
    ["AI + CAD", "Full stack engineering"]
  ],
},
  
  /* ---------- NEW: AI engineering ---------- */
  {
    tab: "AI", color: "#A855F7", tag: "LLM, agentic AI and computer vision",
    title: "AI engineering that sees, reasons and acts on your data",
    text: "We integrate LLMs into your tools, build agents that finish multi-step work, and deploy computer vision on your shop floor.",
    points: ["LLM integration: copilots, RAG and private deployments on your data", "Agentic AI: agents that plan, call your tools and close the loop", "Computer vision: inspection, defect detection and part recognition"],
    cta: "Plan your AI pilot", link: ["Explore AI engineering", "/service/AIEngineering"],
    metric: ["Up to 60%", "less manual review effort"],
    stats: [["LLM", "Integration and RAG"], ["Agents", "Agentic workflows"], ["Vision", "Inspection and detection"]],
  },
  {
    tab: "PTC", color: "#40AA1D", tag: "PTC digital thread",
    title: "Connect product, software and service in one thread",
    text: "CAD, PLM, ALM and SLM with PTC Creo, Windchill, Mathcad, Arbortext and Codebeamer.",
    logos: [["PTC", ptcLogo], ["Creo", creoLogo], ["Windchill", windchillLogo], ["Codebeamer", codebeamerLogo]],
    points: ["One source of truth for every design and BOM", "Requirements to release, fully traceable", "Field teams see the latest product data"],
    cta: "Book a technical demo", link: ["Explore PTC suite", "#ptc-portfolio"],
    metric: ["Up to 30%", "faster product launches"],
    stats: [["PLM", "Product lifecycle"], ["ALM", "Software lifecycle"], ["SLM", "Service lifecycle"]],
  },
  {
    tab: "Cimatron", color: "#ED8B00", tag: "Tool room transformation",
    title: "From design to first-time-right tooling",
    text: "Unified Cimatron workflows for molds, press tools, electrodes and NC programming.",
    logos: [["Cimatron", cimatronLogo]],
    points: ["Auto core, cavity, sliders and cooling", "Forming CAE, springback compensation and strip layout", "Collision checks before steel is cut"],
    cta: "Request a tooling audit", link: ["View Cimatron", "#cimatron-portfolio"],
    metric: ["Up to 50%", "faster mold design"],
    stats: [["Up to 60%", "Faster die design"], ["Up to 80%", "Less electrode design time"], ["2.5–5", "Axis machining"]],
  },
  
  {
    tab: "Automation", color: "#00D2FF", tag: "CAD automation and customization",
    title: "Turn hours of design work into minutes",
    text: "Automation for all CAD applications, built for your parts, drawings and standards.",
    points: ["Custom drafting, modelling, BOM and symbol templates", "Repetitive design tasks scripted", "Role-based training on your live projects"],
    cta: "Request a free demo", link: ["Explore automation", "/service/EngineeringAutomationPage"],
    metric: ["Up to 70%", "less design and drafting time"],
    stats: [["Up to 40%", "Faster design cycles"], ["Up to 50%", "More RFPs handled"], ["5", "Step delivery method"]],
  },
  {
    tab: "Talent", color: "#FF6B00", tag: "Talent and capability building",
    title: "The right engineers, productive from day one",
    text: "Engineers trained on your tools, ready for contract, project or full-time roles.",
    points: ["Recruitment and staffing", "Expert-led CAD, CAM, CAE and PLM training", "Job-ready engineering graduates"],
    cta: "Discuss your hiring", link: ["Explore talent services", "/service/TalentAcquisition"],
    metric: ["300+", "engineers placed last year"],
    stats: [["100+", "Freshers trained last year"], ["Day 1", "Productivity on your tools"], ["4", "Talent services"]],
  },
];

/* card details, in the same order as SLIDES: [icon, (unused), bar %, heading, description] */
const CARDS = [
  [Building2, 0, 100, "We engineer outcomes, not just software", "We study your products and process first, then engineer the solution around them."],
  [Layers, 0, 30, "Nothing re-keyed between teams", "PLM creates, ALM connects and SLM learns."],
  [Cpu, 1, 50, "Quote to NC on one platform", "One data model across design, electrode and machining."],
  [BrainCircuit, 3, 60, "AI wired into your engineering stack", "Models, agents and vision pipelines connected to your PLM, CAD and shop-floor data."],
  [Workflow, 2, 70, "Our 5-step method", "Study, standardise, automate, enable and sustain."],
  [Users, 2, 100, "Scale your team up or down", "Recruitment, staffing, training and fresher placement."],
];

/* gradient partners for each accent colour */
const BLEND = { "#00D2FF": "#FF6B00", "#40AA1D": "#2DD4BF", "#ED8B00": "#FF9A2E", "#A855F7": "#00D2FF", "#FF6B00": "#FBBF24" };

/* ------------------------------------------------------------------ */
/*  SIX MACHINES, one per slide                                        */
/*    0 Robot arm · 1 Digital thread · 2 Injection mold ·             */
/*    3 AI agent · 4 CAD automation · 5 Engineer workstation          */
/*                                                                     */
/*  Each machine has five parts, listed top-most first, base last.     */
/*  The base is built first and the top part lands last.               */
/*    at   = joint position when assembled (for the lock-in pulse)     */
/*    from = offset the part flies in from                             */
/* ------------------------------------------------------------------ */

const mix = (a, b, t) => {
  const p = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(p(b, i) + (p(a, i) - p(b, i)) * t).toString(16).padStart(2, "0")).join("");
};
const bolts = (pts, color) => pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" fill={color} stroke="none" />);
const hatch = "url(#asm-hatch)";
const haz = "url(#asm-haz)";
const TAU = Math.PI * 2;
const DEG = 180 / Math.PI;
const rot = (d, x, y) => `rotate(${d.toFixed(2)} ${x} ${y})`;

/* A <g> whose transform follows the shared clock.
   ck.w   loops 0 → 1 every CLOCK_SECONDS
   ck.run eases 0 → 1 once the machine is built, so every motion starts from the assembled pose */
function Tf({ ck, fn, children }) {
  const ref = useRef(null);
  const v = useTransform([ck.w, ck.run], ([w, r]) => fn(w, r));
  useLayoutEffect(() => { if (ref.current) ref.current.setAttribute("transform", v.get()); }, [v]);
  useMotionValueEvent(v, "change", (val) => { if (ref.current) ref.current.setAttribute("transform", val); });
  return <g ref={ref}>{children}</g>;
}

/* working motions */
const robotAng = (w, r) => [14 * r * Math.sin(TAU * w), 20 * r * Math.sin(TAU * w + 1.2), 26 * r * Math.sin(TAU * w + 2.4)];
const robotPose = {
  upper: (w, r) => rot(robotAng(w, r)[0], 300, 500),
  fore: (w, r) => { const [a, b] = robotAng(w, r); return `${rot(a, 300, 500)} ${rot(b, 230, 290)}`; },
  wrist: (w, r) => { const [a, b, g] = robotAng(w, r); return `${rot(a, 300, 500)} ${rot(b, 230, 290)} ${rot(g, 400, 170)}`; },
};
const jaw = (dir) => (w, r) => `translate(${(dir * 7 * r * (0.5 + 0.5 * Math.sin(TAU * 2 * w))).toFixed(2)} 0)`;

const sc = (cx, cy, sx, sy = sx) => `translate(${cx} ${cy}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-cx} ${-cy})`;
const fade = (w, r) => r * (1 - smooth(0.93, 1, w));

/* ---------- 1. ROBOT ARM ---------- */
const ROBOT = {
  code: "RA-01", name: "Robot arm", viewBox: "120 -10 640 690", ground: [120, 760, 646],
  parts: [
    {
      at: [473, 183], from: [230, -50],
      draw: ({ f, s, hub, ck }) => (
        <Tf ck={ck} fn={robotPose.wrist}>
        <g transform="translate(473 183) rotate(100)">
          <Tf ck={ck} fn={jaw(-1)}><polygon points="-30,-50 -30,-112 -10,-112 -10,-84 -16,-84 -16,-50" fill={f} /></Tf>
          <Tf ck={ck} fn={jaw(1)}><polygon points="30,-50 30,-112 10,-112 10,-84 16,-84 16,-50" fill={f} /></Tf>
          <rect x="-30" y="-52" width="60" height="52" rx="3" fill={f} />
          <rect x="-30" y="-52" width="60" height="52" rx="3" fill={hatch} stroke="none" />
          <rect x="-18" y="-30" width="36" height="14" fill={haz} stroke="none" />
          {bolts([[-21, -42], [21, -42], [-21, -8], [21, -8]], s)}
        </g>
        </Tf>
      ),
    },
    {
      at: [400, 170], from: [160, -190],
      draw: ({ f, s, hub, ck }) => (
        <Tf ck={ck} fn={robotPose.wrist}>
        <g transform="translate(400 170) rotate(100)">
          <rect x="-24" y="-64" width="48" height="64" rx="4" fill={f} />
          <rect x="-24" y="-64" width="48" height="64" rx="4" fill={hatch} stroke="none" />
          <rect x="-30" y="-74" width="60" height="10" fill={hub} />
          <circle r="30" fill={hub} />
          <circle r="11" fill={f} />
          {bolts([[-18, -48], [18, -48]], s)}
        </g>
        </Tf>
      ),
    },
    {
      at: [230, 290], from: [-40, -210],
      draw: ({ f, s, hub, ck }) => (
        <Tf ck={ck} fn={robotPose.fore}>
        <g transform="translate(230 290) rotate(54.8)">
          <polygon points="-34,0 34,0 24,-208 -24,-208" fill={f} />
          <polygon points="-34,0 -12,0 -8,-208 -24,-208" fill={hatch} stroke="none" />
          <rect x="-26" y="-130" width="52" height="24" fill={haz} stroke="none" />
          <rect x="-30" y="-216" width="60" height="12" fill={hub} />
          <circle r="30" fill={hub} />
          <circle r="10" fill={f} />
          {bolts([[-14, -190], [14, -190]], s)}
        </g>
        </Tf>
      ),
    },
    {
      at: [300, 500], from: [-210, 40],
      draw: ({ f, s, hub, ck }) => (
        <Tf ck={ck} fn={robotPose.upper}>
        <g transform="translate(300 500) rotate(-18.5)">
          <polygon points="-40,0 40,0 30,-221 -30,-221" fill={f} />
          <polygon points="-40,0 -14,0 -10,-221 -30,-221" fill={hatch} stroke="none" />
          <rect x="-32" y="-150" width="64" height="26" fill={haz} stroke="none" />
          <circle r="44" fill={hub} />
          <circle r="16" fill={f} />
          <circle cy="-221" r="38" fill={hub} />
          <circle cy="-221" r="13" fill={f} />
        </g>
        </Tf>
      ),
    },
    {
      at: [300, 570], from: [0, 150],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="170" y="604" width="260" height="34" rx="3" fill={f} />
          <rect x="225" y="520" width="150" height="84" rx="5" fill={f} />
          <rect x="225" y="520" width="60" height="84" rx="5" fill={hatch} stroke="none" />
          <rect x="300" y="548" width="60" height="22" fill={haz} stroke="none" />
          <circle cx="300" cy="500" r="56" fill={hub} />
          <circle cx="300" cy="500" r="22" fill={f} />
          {bolts([[190, 621], [410, 621], [243, 590], [357, 590]], s)}
        </g>
      ),
    },
  ],
};

/* ---------- 1. PTC DIGITAL THREAD: PLM · ALM · SLM ---------- */
const NODES = [[160, 250], [300, 250], [440, 250]];
const threadPose = {
  hubPulse: (w, r) => sc(300, 130, 1 + 0.07 * r * Math.sin(TAU * 2 * w)),
  packet: (n, back) => (w, r) => {
    const p = (w * 2 + n / 3 + (back ? 0.5 : 0)) % 1, q = back ? 1 - p : p;
    const [nx, ny] = NODES[n];
    return `translate(${(300 + (nx - 300) * q).toFixed(2)} ${(130 + (ny - 130) * q).toFixed(2)}) scale(${r.toFixed(3)})`;
  },
  cube: (w, r) => sc(160, 293, Math.cos(TAU * w * r), 1),
  brL: (w, r) => `translate(${(-4 * r * Math.sin(TAU * 2 * w)).toFixed(2)} 0)`,
  brR: (w, r) => `translate(${(4 * r * Math.sin(TAU * 2 * w)).toFixed(2)} 0)`,
  gear: (w, r) => rot(360 * w * r, 440, 293),
};
const nodeBox = (x, label, f, s) => (
  <g>
    <rect x={x} y="250" width="100" height="120" rx="6" fill={f} />
    <rect x={x} y="250" width="34" height="120" rx="6" fill={hatch} stroke="none" />
    <rect x={x + 14} y="262" width="72" height="62" rx="4" fill="#070B14" stroke="none" />
    <rect x={x + 10} y="338" width="80" height="22" rx="4" fill="#070B14" stroke="none" />
    <text x={x + 50} y="354" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="15" fontWeight="700" fill={s} stroke="none">{label}</text>
  </g>
);

const THREAD = {
  code: "DT-02", name: "Digital thread", viewBox: "50 70 500 350", ground: null,
  parts: [
    { /* thread: hub, spokes and data packets */
      at: [300, 130], from: [0, -200],
      draw: ({ f, s, hub, ck }) => (
        <g>
          {NODES.map(([nx, ny], n) => (
            <line key={n} x1="300" y1="130" x2={nx} y2={ny} strokeWidth="2.5" strokeDasharray="5 7" />
          ))}
          <Tf ck={ck} fn={threadPose.hubPulse}>
            <circle cx="300" cy="130" r="34" fill={hub} />
            <circle cx="300" cy="130" r="20" fill={f} />
            <circle cx="300" cy="130" r="7" fill={s} stroke="none" />
          </Tf>
          {NODES.map((_, n) => [false, true].map((back) => (
            <Tf key={`${n}${back}`} ck={ck} fn={threadPose.packet(n, back)}>
              <circle r="6" fill={s} stroke="none" />
            </Tf>
          )))}
        </g>
      ),
    },
    { /* SLM: service, gear icon */
      at: [440, 250], from: [220, -90],
      draw: ({ f, s, hub, ck }) => (
        <g>
          {nodeBox(390, "SLM", f, s)}
          <Tf ck={ck} fn={threadPose.gear}>
            <circle cx="440" cy="293" r="15" fill="none" strokeWidth="7" strokeDasharray="5.5 3.92" />
            <circle cx="440" cy="293" r="9" fill={f} />
            <circle cx="440" cy="293" r="3.5" fill={hub} stroke="none" />
          </Tf>
        </g>
      ),
    },
    { /* ALM: software, code brackets */
      at: [300, 250], from: [0, -190],
      draw: ({ f, s, hub, ck }) => (
        <g>
          {nodeBox(250, "ALM", f, s)}
          <Tf ck={ck} fn={threadPose.brL}><path d="M288 281 l-14 12 l14 12" fill="none" strokeWidth="4" /></Tf>
          <Tf ck={ck} fn={threadPose.brR}><path d="M312 281 l14 12 l-14 12" fill="none" strokeWidth="4" /></Tf>
          <path d="M306 277 l-12 32" fill="none" strokeWidth="3" />
        </g>
      ),
    },
    { /* PLM: product, spinning part */
      at: [160, 250], from: [-220, -90],
      draw: ({ f, s, hub, ck }) => (
        <g>
          {nodeBox(110, "PLM", f, s)}
          <Tf ck={ck} fn={threadPose.cube}>
            <polygon points="160,271 179,282 179,304 160,315 141,304 141,282" fill={f} strokeWidth="3" />
            <path d="M160 293 L160 315 M160 293 L141 282 M160 293 L179 282" fill="none" strokeWidth="2" />
          </Tf>
        </g>
      ),
    },
    { /* base rail */
      at: [300, 370], from: [0, 150],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="90" y="370" width="420" height="26" rx="4" fill={f} />
          <rect x="90" y="370" width="120" height="26" rx="4" fill={hatch} stroke="none" />
          <rect x="240" y="378" width="120" height="10" fill={haz} stroke="none" />
          {bolts([[104, 383], [496, 383]], s)}
        </g>
      ),
    },
  ],
};

/* ---------- 2. CIMATRON: INJECTION MOLD, opens, ejects the part, closes ---------- */
const moldOpen = (w, r) => r * (smooth(0.15, 0.4, w) - smooth(0.72, 0.95, w));
const moldEject = (w, r) => (w < 0.8 ? 24 * r * smooth(0.42, 0.5, w) : 0);
const moldPose = {
  slide: (w, r) => `translate(${(-80 * moldOpen(w, r)).toFixed(2)} 0)`,
  stripper: (w, r) => `translate(${moldEject(w, r).toFixed(2)} 0)`,
  part: (w, r) => {
    const x = -80 * moldOpen(w, r) + moldEject(w, r);
    const dy = w < 0.8 ? 70 * r * smooth(0.52, 0.66, w) : 0;
    const k = 1 - r * (smooth(0.6, 0.68, w) - smooth(0.9, 1, w));
    return `translate(${x.toFixed(2)} ${dy.toFixed(2)}) ${sc(333, 270, k)}`;
  },
};

const MOLD = {
  code: "TL-03", name: "Injection mold", viewBox: "50 110 500 320", ground: null,
  parts: [
    { /* moulded part */
      at: [333, 270], from: [0, -200],
      draw: ({ f, s, hub, ck }) => (
        <Tf ck={ck} fn={moldPose.part}>
          <path d="M312 234 h42 v72 h-42 z M322 246 h24 v48 h-24 z" fillRule="evenodd" fill={s} fillOpacity="0.55" />
        </Tf>
      ),
    },
    { /* core and stripper plate */
      at: [327, 270], from: [-230, 0],
      draw: ({ f, s, hub, ck }) => (
        <Tf ck={ck} fn={moldPose.slide}>
          <rect x="310" y="244" width="36" height="52" rx="2" fill={f} />
          <rect x="310" y="244" width="12" height="52" fill={hatch} stroke="none" />
          <Tf ck={ck} fn={moldPose.stripper}><rect x="306" y="232" width="8" height="76" fill={hub} /></Tf>
        </Tf>
      ),
    },
    { /* moving half */
      at: [250, 270], from: [-240, 20],
      draw: ({ f, s, hub, ck }) => (
        <Tf ck={ck} fn={moldPose.slide}>
          <rect x="190" y="160" width="120" height="220" rx="4" fill={f} />
          <rect x="190" y="160" width="40" height="220" rx="4" fill={hatch} stroke="none" />
          <rect x="210" y="332" width="80" height="14" fill={haz} stroke="none" />
          {bolts([[205, 175], [295, 175], [205, 365], [295, 365]], s)}
        </Tf>
      ),
    },
    { /* fixed half with cavity and sprue */
      at: [375, 270], from: [220, 40],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="310" y="160" width="130" height="220" rx="4" fill={f} />
          <rect x="400" y="160" width="40" height="220" rx="4" fill={hatch} stroke="none" />
          <rect x="310" y="232" width="46" height="76" fill={hub} />
          <rect x="356" y="262" width="84" height="16" fill={hub} />
          <rect x="440" y="254" width="36" height="32" rx="3" fill={f} />
          <rect x="440" y="254" width="12" height="32" fill={haz} stroke="none" />
          {bolts([[325, 175], [425, 175], [325, 365], [425, 365]], s)}
        </g>
      ),
    },
    { /* machine bed */
      at: [300, 380], from: [0, 150],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="70" y="380" width="460" height="26" rx="3" fill={f} />
          <rect x="70" y="380" width="120" height="26" rx="3" fill={hatch} stroke="none" />
          <rect x="70" y="372" width="460" height="8" fill={hub} />
          {bolts([[90, 393], [510, 393]], s)}
        </g>
      ),
    },
  ],
};

/* ---------- 3. AI ENGINEERING: brain · robot · neural network · computer vision ---------- */
/*  Brain       breathes, sparks fire, data rings orbit it
    Robot       blinking eyes scan, antenna pings, voice bars dance, arm waves
    Neural net  nodes light layer by layer, signals travel input → hidden → output
    Vision      scan line sweeps, detection box locks on the part, check mark appears
    Links       data flows from the vision and robot into the brain along the wires    */

/* neural network layout */
const IN = [[245, 265], [245, 299], [245, 333]];
const HID = [[315, 248], [315, 282], [315, 316], [315, 350]];
const OUT = [[385, 282], [385, 316]];
const NN = [IN, HID, OUT];
const LINKS = [];
IN.forEach((a) => HID.forEach((b) => LINKS.push([a, b])));
HID.forEach((a) => OUT.forEach((b) => LINKS.push([a, b])));
const SIGNALS = [[0, 1, 0], [1, 3, 1], [2, 0, 1], [1, 2, 0], [0, 3, 1], [2, 2, 0]];
const SPARKS = [[290, 126], [352, 128], [300, 166], [344, 160], [322, 140]];
const ROUTE_L = [[252, 148], [130, 148], [130, 198]];
const ROUTE_R = [[485, 222], [485, 148], [388, 148]];
const BARS = [112, 124, 136, 148];

/* point at fraction p along a polyline */
const along = (pts, p) => {
  const seg = [];
  let tot = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    seg.push(d);
    tot += d;
  }
  let d = p * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const t = Math.min(1, d / seg[i]);
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t];
    }
    d -= seg[i];
  }
  return pts[0];
};
/* a dot that travels along a polyline, forever */
const flow = (pts, speed, off) => (w, r) => {
  const p = (((w * speed + off) % 1) + 1) % 1;
  const [x, y] = along(pts, p);
  const k = r * (0.35 + 0.65 * Math.sin(Math.PI * p));
  return `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${k.toFixed(3)})`;
};

const aiPose = {
  brain: (w, r) => sc(320, 146, 1 + 0.035 * r * Math.sin(TAU * 2 * w)),
  spark: (i) => (w, r) => {
    const [x, y] = SPARKS[i];
    return sc(x, y, 1.7 * r * Math.max(0, Math.sin(TAU * (w * 2 + i * 0.23))));
  },
  orbitA: (w, r) => rot(360 * w * r, 320, 146),
  orbitB: (w, r) => rot(-180 * w * r + 90, 320, 146),
  node: (layer, i) => (w, r) => {
    const [x, y] = NN[layer][i];
    return sc(x, y, 1 + 0.5 * r * Math.max(0, Math.sin(TAU * (w - layer * 0.2 - i * 0.04))));
  },
  signal: (n) => {
    const [a, b, c] = SIGNALS[n];
    return flow([IN[a], HID[b], OUT[c]], 1, n / SIGNALS.length);
  },
  antenna: (w, r) => sc(130, 202, 1 + 0.8 * r * Math.max(0, Math.sin(TAU * 2 * w))),
  eyes: (w, r) => {
    const dx = 5 * r * Math.sin(TAU * w);
    const blink = 1 - 0.9 * r * (smooth(0.44, 0.48, w) - smooth(0.52, 0.56, w));
    return `translate(${dx.toFixed(2)} 0) ${sc(130, 247, 1, blink)}`;
  },
  bar: (i) => (w, r) => sc(BARS[i] + 4, 324, 1, 0.5 + r * (0.5 * Math.abs(Math.sin(TAU * (w * 2 + i * 0.21))) - 0.3)),
  wave: (w, r) => rot(-32 * r * (0.5 + 0.5 * Math.sin(TAU * 2 * w)), 176, 290),
  scan: (w, r) => `translate(0 ${(r * 126 * (1 - Math.abs(2 * w - 1))).toFixed(2)})`,
  lock: (w, r) => sc(485, 290, 1 + r * (0.06 * Math.sin(TAU * 2 * w) + 0.04)),
  spin: (w, r) => rot(120 * w * r, 485, 290),
  tick: (w, r) => sc(524, 246, fade(w, r) * smooth(0.4, 0.52, w)),
  label: (i) => (w, r) => sc(440, 0, fade(w, r) * smooth(0.25 + i * 0.15, 0.4 + i * 0.15, w), 1),
};

const AIAGENT = {
  code: "AI-04", name: "AI core", viewBox: "40 66 520 350", ground: null,
  parts: [
    { /* brain, orbiting data rings, wires to robot and vision */
      at: [320, 146], from: [0, -200],
      draw: ({ f, s, hub, ck }) => (
        <g>
          {/* wires */}
          <path d="M252 148 H130 V198" fill="none" strokeWidth="2.5" strokeDasharray="4 6" />
          <path d="M388 148 H485 V222" fill="none" strokeWidth="2.5" strokeDasharray="4 6" />
          <line x1="320" y1="200" x2="320" y2="224" strokeWidth="2.5" strokeDasharray="4 6" />
          <Tf ck={ck} fn={flow(ROUTE_L, 1, 0)}><circle r="5" fill={s} stroke="none" /></Tf>
          <Tf ck={ck} fn={flow(ROUTE_L, 1, 0.5)}><circle r="5" fill={s} stroke="none" /></Tf>
          <Tf ck={ck} fn={flow(ROUTE_R, 1, 0.25)}><circle r="5" fill={s} stroke="none" /></Tf>
          <Tf ck={ck} fn={flow(ROUTE_R, 1, 0.75)}><circle r="5" fill={s} stroke="none" /></Tf>
          {/* orbit rings */}
          <circle cx="320" cy="146" r="66" fill="none" strokeWidth="1.5" strokeDasharray="3 7" opacity="0.4" />
          <Tf ck={ck} fn={aiPose.orbitA}>
            <circle cx="320" cy="80" r="5" fill={s} stroke="none" />
            <circle cx="320" cy="212" r="3.5" fill={s} stroke="none" opacity="0.6" />
          </Tf>
          <Tf ck={ck} fn={aiPose.orbitB}>
            <rect x="383" y="142" width="7" height="7" fill={s} stroke="none" />
            <rect x="250" y="142" width="7" height="7" fill={s} stroke="none" opacity="0.6" />
          </Tf>
          {/* brain */}
          <Tf ck={ck} fn={aiPose.brain}>
            <path d="M320 104 C340 94 366 102 370 124 C386 130 388 152 376 162 C380 178 362 192 344 186 C336 194 324 192 320 186 Z" fill={f} />
            <path d="M320 104 C300 94 274 102 270 124 C254 130 252 152 264 162 C260 178 278 192 296 186 C304 194 316 192 320 186 Z" fill={f} />
            <path d="M320 104 C300 94 274 102 270 124 C254 130 252 152 264 162 C260 178 278 192 296 186 C304 194 316 192 320 186 Z" fill={hatch} stroke="none" />
            <path d="M288 130 q12 -10 24 2 M280 156 q14 -12 30 0 M352 130 q-12 -10 -24 2 M360 156 q-14 -12 -30 0 M300 176 q8 -6 16 0 M340 176 q-8 -6 -16 0" fill="none" strokeWidth="2" opacity="0.85" />
            <rect x="312" y="188" width="16" height="12" rx="3" fill={hub} />
          </Tf>
          {SPARKS.map(([x, y], i) => (
            <Tf key={i} ck={ck} fn={aiPose.spark(i)}>
              <circle cx={x} cy={y} r="3.6" fill={s} stroke="none" />
            </Tf>
          ))}
        </g>
      ),
    },
    { /* computer vision: viewfinder, scan line, detection box, check mark */
      at: [485, 298], from: [230, -120],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="425" y="224" width="120" height="148" rx="6" fill={f} />
          <rect x="425" y="224" width="26" height="148" rx="6" fill={hatch} stroke="none" />
          <rect x="432" y="231" width="106" height="134" rx="2" fill="#070B14" stroke="none" />
          <Tf ck={ck} fn={aiPose.spin}>
            <circle cx="485" cy="290" r="24" fill="none" strokeWidth="6" strokeDasharray="7 5.1" opacity="0.7" />
          </Tf>
          <circle cx="485" cy="290" r="15" fill={s} fillOpacity="0.3" strokeWidth="2" />
          <circle cx="485" cy="290" r="5" fill={s} stroke="none" />
          <Tf ck={ck} fn={aiPose.lock}>
            <path d="M452 258 v-14 h14 M504 244 h14 v14 M518 322 v14 h-14 M466 336 h-14 v-14" fill="none" strokeWidth="3" />
          </Tf>
          <Tf ck={ck} fn={aiPose.scan}>
            <rect x="433" y="232" width="104" height="9" fill={s} opacity="0.2" stroke="none" />
            <line x1="433" y1="232" x2="537" y2="232" strokeWidth="2.5" />
          </Tf>
          <Tf ck={ck} fn={aiPose.tick}>
            <circle cx="524" cy="246" r="8" fill={hub} strokeWidth="2" />
            <path d="M519.5 246 l3 3.2 l6 -7" fill="none" strokeWidth="2.4" />
          </Tf>
          {[70, 44].map((bw, i) => (
            <Tf key={i} ck={ck} fn={aiPose.label(i)}><rect x="440" y={342 + i * 12} width={bw} height="6" rx="3" fill={s} stroke="none" /></Tf>
          ))}
        </g>
      ),
    },
    { /* neural network: three layers, glowing nodes, travelling signals */
      at: [315, 298], from: [-120, -190],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="222" y="224" width="186" height="148" rx="8" fill={hub} />
          <rect x="222" y="224" width="20" height="148" rx="8" fill={hatch} stroke="none" />
          {LINKS.map(([a, b], i) => (
            <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth="1.2" opacity="0.32" />
          ))}
          {SIGNALS.map((_, n) => (
            <Tf key={n} ck={ck} fn={aiPose.signal(n)}><circle r="4.2" fill={s} stroke="none" /></Tf>
          ))}
          {NN.map((layer, li) => layer.map(([x, y], i) => (
            <Tf key={`${li}-${i}`} ck={ck} fn={aiPose.node(li, i)}>
              <circle cx={x} cy={y} r="7" fill={f} strokeWidth="2.5" />
              <circle cx={x} cy={y} r="2.8" fill={s} stroke="none" />
            </Tf>
          )))}
        </g>
      ),
    },
    { /* robot: antenna, scanning eyes, voice bars, waving arm */
      at: [130, 300], from: [-230, -80],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <line x1="130" y1="222" x2="130" y2="206" strokeWidth="3" />
          <Tf ck={ck} fn={aiPose.antenna}><circle cx="130" cy="202" r="4.5" fill={s} stroke="none" /></Tf>
          {/* head */}
          <rect x="88" y="240" width="7" height="22" rx="2" fill={hub} />
          <rect x="165" y="240" width="7" height="22" rx="2" fill={hub} />
          <rect x="95" y="222" width="70" height="54" rx="12" fill={f} />
          <rect x="95" y="222" width="24" height="54" rx="12" fill={hatch} stroke="none" />
          <rect x="103" y="234" width="54" height="26" rx="8" fill={hub} />
          <Tf ck={ck} fn={aiPose.eyes}>
            <circle cx="120" cy="247" r="5" fill={s} stroke="none" />
            <circle cx="140" cy="247" r="5" fill={s} stroke="none" />
          </Tf>
          <rect x="122" y="276" width="16" height="8" fill={hub} />
          {/* body */}
          <rect x="90" y="284" width="80" height="70" rx="10" fill={f} />
          <rect x="90" y="284" width="26" height="70" rx="10" fill={hatch} stroke="none" />
          <rect x="106" y="296" width="48" height="34" rx="4" fill={hub} />
          {BARS.map((x, i) => (
            <Tf key={x} ck={ck} fn={aiPose.bar(i)}><rect x={x} y="304" width="8" height="20" rx="2" fill={s} stroke="none" /></Tf>
          ))}
          <rect x="90" y="340" width="80" height="10" fill={haz} stroke="none" />
          {/* legs and feet */}
          <rect x="104" y="354" width="18" height="22" fill={f} />
          <rect x="138" y="354" width="18" height="22" fill={f} />
          <rect x="98" y="372" width="30" height="8" rx="3" fill={hub} />
          <rect x="132" y="372" width="30" height="8" rx="3" fill={hub} />
          {/* arms */}
          <rect x="72" y="290" width="14" height="44" rx="6" fill={f} />
          <Tf ck={ck} fn={aiPose.wave}>
            <rect x="170" y="286" width="14" height="44" rx="6" fill={f} />
            <circle cx="177" cy="334" r="6" fill={s} stroke="none" />
          </Tf>
        </g>
      ),
    },
    { /* base */
      at: [300, 380], from: [0, 150],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="60" y="380" width="480" height="26" rx="3" fill={f} />
          <rect x="60" y="380" width="140" height="26" rx="3" fill={hatch} stroke="none" />
          <rect x="230" y="388" width="140" height="10" fill={haz} stroke="none" />
          {bolts([[76, 393], [524, 393]], s)}
        </g>
      ),
    },
  ],
};

/* ---------- 4. CAD AUTOMATION: script → engine → finished drawing ---------- */
const codeW = [100, 70, 120, 60, 90];
const bomW = [110, 86, 100];
const autoPose = {
  hand: (w, r) => rot(720 * w * r, 310, 150),
  gearA: (w, r) => rot(360 * w * r, 292, 300),
  gearB: (w, r) => rot(-360 * w * r + 18, 338, 300),
  code: (i) => (w, r) => sc(84, 0, fade(w, r) * smooth(0.05 + i * 0.15, 0.2 + i * 0.15, w), 1),
  outline: (w, r) => sc(445, 239, fade(w, r) * smooth(0.05, 0.25, w)),
  hole: (w, r) => sc(445, 239, fade(w, r) * smooth(0.2, 0.35, w)),
  dimH: (w, r) => sc(410, 0, fade(w, r) * smooth(0.3, 0.45, w), 1),
  dimV: (w, r) => sc(0, 214, 1, fade(w, r) * smooth(0.4, 0.55, w)),
  bom: (i) => (w, r) => sc(410, 0, fade(w, r) * smooth(0.5 + i * 0.12, 0.62 + i * 0.12, w), 1),
  pk: (x0) => (w, r) => `translate(${(x0 + 26 * ((w * 3) % 1)).toFixed(2)} 355) scale(${r.toFixed(3)})`,
};

const AUTOMATION = {
  code: "AU-05", name: "CAD automation", viewBox: "40 90 520 340", ground: null,
  parts: [
    { /* stopwatch: hours into minutes */
      at: [310, 150], from: [0, -200],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="302" y="108" width="16" height="9" rx="2" fill={hub} />
          <circle cx="310" cy="150" r="34" fill={hub} />
          <circle cx="310" cy="150" r="28" fill="none" strokeWidth="5" strokeDasharray="2 12.66" />
          <circle cx="310" cy="150" r="21" fill={f} />
          <Tf ck={ck} fn={autoPose.hand}><line x1="310" y1="150" x2="310" y2="131" strokeWidth="4" /></Tf>
          <circle cx="310" cy="150" r="4" fill={s} stroke="none" />
        </g>
      ),
    },
    { /* drawing sheet that draws itself */
      at: [465, 285], from: [230, -120],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="390" y="190" width="150" height="190" rx="4" fill={f} />
          <rect x="396" y="196" width="138" height="178" fill="#070B14" stroke="none" />
          <Tf ck={ck} fn={autoPose.outline}><rect x="410" y="214" width="70" height="50" rx="2" fill="none" strokeWidth="2.5" /></Tf>
          <Tf ck={ck} fn={autoPose.hole}><circle cx="445" cy="239" r="10" fill="none" strokeWidth="2.5" /></Tf>
          <Tf ck={ck} fn={autoPose.dimH}><line x1="410" y1="282" x2="480" y2="282" strokeWidth="2.5" /></Tf>
          <Tf ck={ck} fn={autoPose.dimV}><line x1="500" y1="214" x2="500" y2="264" strokeWidth="2.5" /></Tf>
          {bomW.map((bw, i) => (
            <Tf key={i} ck={ck} fn={autoPose.bom(i)}><rect x="410" y={300 + i * 18} width={bw} height="8" rx="4" fill={s} stroke="none" /></Tf>
          ))}
        </g>
      ),
    },
    { /* automation engine: meshing gears and belts */
      at: [310, 330], from: [-120, -190],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <line x1="230" y1="355" x2="268" y2="355" strokeWidth="2.5" strokeDasharray="4 6" />
          <line x1="352" y1="355" x2="390" y2="355" strokeWidth="2.5" strokeDasharray="4 6" />
          <rect x="268" y="330" width="84" height="50" rx="4" fill={f} />
          <rect x="268" y="330" width="28" height="50" rx="4" fill={hatch} stroke="none" />
          <rect x="280" y="346" width="60" height="10" fill={haz} stroke="none" />
          <Tf ck={ck} fn={autoPose.gearA}>
            <circle cx="292" cy="300" r="17" fill="none" strokeWidth="7" strokeDasharray="6 4.68" />
            <circle cx="292" cy="300" r="12" fill={f} />
            <circle cx="292" cy="300" r="4" fill={hub} stroke="none" />
          </Tf>
          <Tf ck={ck} fn={autoPose.gearB}>
            <circle cx="338" cy="300" r="17" fill="none" strokeWidth="7" strokeDasharray="6 4.68" />
            <circle cx="338" cy="300" r="12" fill={f} />
            <circle cx="338" cy="300" r="4" fill={hub} stroke="none" />
          </Tf>
          <Tf ck={ck} fn={autoPose.pk(232)}><rect x="-4" y="-4" width="8" height="8" fill={s} stroke="none" /></Tf>
          <Tf ck={ck} fn={autoPose.pk(354)}><rect x="-4" y="-4" width="8" height="8" fill={s} stroke="none" /></Tf>
        </g>
      ),
    },
    { /* script window that types itself */
      at: [150, 285], from: [-230, -100],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="70" y="190" width="160" height="190" rx="6" fill={f} />
          <rect x="76" y="216" width="148" height="158" fill="#070B14" stroke="none" />
          <rect x="70" y="190" width="160" height="22" rx="6" fill={hub} />
          {[82, 94, 106].map((cx) => <circle key={cx} cx={cx} cy="201" r="3" fill={s} stroke="none" />)}
          {codeW.map((cw, i) => (
            <Tf key={i} ck={ck} fn={autoPose.code(i)}><rect x="84" y={228 + i * 24} width={cw} height="8" rx="4" fill={s} stroke="none" /></Tf>
          ))}
        </g>
      ),
    },
    { /* base */
      at: [300, 380], from: [0, 150],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="60" y="380" width="480" height="26" rx="3" fill={f} />
          <rect x="60" y="380" width="140" height="26" rx="3" fill={hatch} stroke="none" />
          <rect x="230" y="388" width="140" height="10" fill={haz} stroke="none" />
          {bolts([[76, 393], [524, 393]], s)}
        </g>
      ),
    },
  ],
};

/* ---------- 5. ENGINEER WORKSTATION (Talent slide) ---------- */
const chipPos = [[380, 192], [406, 192], [380, 216], [406, 216]];
const wsPose = {
  gear: (w, r) => rot(360 * w * r, 334, 214),
  chip: (i) => (w, r) => {
    const [x, y] = chipPos[i];
    const sc = r * smooth(0.12 + i * 0.14, 0.26 + i * 0.14, w) * (1 - smooth(0.9, 1, w));
    return `translate(${x} ${y}) scale(${sc.toFixed(3)}) translate(${-x} ${-y})`;
  },
  bar: (w, r) => `translate(306 0) scale(${(r * smooth(0.05, 0.85, w) * (1 - smooth(0.93, 1, w))).toFixed(3)} 1) translate(-306 0)`,
  type: (w, r) => rot(3 * r * Math.sin(TAU * 6 * w), 150, 314),
  nod: (w, r) => rot(2.5 * r * Math.sin(TAU * 2 * w), 108, 252),
};

const WORKSTATION = {
  code: "TA-06", name: "Engineer workstation", viewBox: "40 100 460 350", ground: [40, 500, 430],
  parts: [
    { /* screen content: CAD part, skill chips, progress bar */
      at: [365, 220], from: [0, -150],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <Tf ck={ck} fn={wsPose.gear}>
            <circle cx="334" cy="214" r="24" fill="none" strokeWidth="8" strokeDasharray="9 6.08" />
            <circle cx="334" cy="214" r="17" fill={f} />
            <circle cx="334" cy="214" r="6" fill={hub} />
          </Tf>
          {chipPos.map(([x, y], i) => (
            <Tf key={i} ck={ck} fn={wsPose.chip(i)}>
              <rect x={x - 10} y={y - 10} width="20" height="20" rx="4" fill={f} />
              <path d={`M${x - 5} ${y} l4 4 l7 -8`} fill="none" strokeWidth="2.5" />
            </Tf>
          ))}
          <rect x="306" y="252" width="118" height="8" rx="4" fill="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <Tf ck={ck} fn={wsPose.bar}>
            <rect x="306" y="252" width="118" height="8" rx="4" fill={s} stroke="none" />
          </Tf>
        </g>
      ),
    },
    { /* monitor and keyboard */
      at: [365, 290], from: [200, -100],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="358" y="270" width="14" height="30" fill={f} />
          <rect x="332" y="292" width="66" height="8" rx="3" fill={hub} />
          <rect x="240" y="290" width="76" height="10" rx="3" fill={f} />
          <rect x="290" y="170" width="150" height="104" rx="6" fill={f} />
          <rect x="290" y="170" width="40" height="104" rx="6" fill={hatch} stroke="none" />
          <rect x="298" y="178" width="134" height="88" rx="2" fill={hub} />
        </g>
      ),
    },
    { /* engineer with hard hat, vest and typing arm */
      at: [110, 300], from: [-200, -60],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="80" y="262" width="46" height="80" rx="12" fill={f} />
          <rect x="80" y="262" width="16" height="80" rx="8" fill={hatch} stroke="none" />
          <rect x="80" y="300" width="46" height="12" fill={haz} stroke="none" />
          <rect x="100" y="326" width="92" height="16" rx="6" fill={f} />
          <rect x="178" y="338" width="12" height="74" rx="5" fill={f} />
          <rect x="168" y="408" width="32" height="10" rx="4" fill={hub} />
          <rect x="100" y="250" width="16" height="14" fill={f} />
          <Tf ck={ck} fn={wsPose.nod}>
            <circle cx="108" cy="232" r="22" fill={f} />
            <circle cx="120" cy="234" r="2.5" fill={s} stroke="none" />
            <path d="M82 228 A26 26 0 0 1 134 228 Z" fill={f} />
            <rect x="104" y="204" width="8" height="22" fill={haz} stroke="none" />
            <rect x="76" y="226" width="64" height="7" rx="3" fill={hub} />
          </Tf>
          <path d="M112 280 L150 314" fill="none" strokeWidth="15" />
          <path d="M112 280 L150 314" fill="none" stroke={f} strokeWidth="9" />
          <Tf ck={ck} fn={wsPose.type}>
            <path d="M150 314 L258 298" fill="none" strokeWidth="14" />
            <path d="M150 314 L258 298" fill="none" stroke={f} strokeWidth="8" />
          </Tf>
        </g>
      ),
    },
    { /* chair */
      at: [110, 380], from: [-180, 100],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="62" y="240" width="14" height="112" rx="6" fill={f} />
          <rect x="62" y="240" width="14" height="40" rx="6" fill={haz} stroke="none" />
          <rect x="70" y="340" width="96" height="12" rx="5" fill={f} />
          <rect x="112" y="352" width="10" height="50" fill={hub} />
          <rect x="70" y="402" width="94" height="8" rx="3" fill={f} />
          <circle cx="80" cy="420" r="8" fill={hub} />
          <circle cx="154" cy="420" r="8" fill={hub} />
        </g>
      ),
    },
    { /* desk */
      at: [300, 330], from: [0, 160],
      draw: ({ f, s, hub, ck }) => (
        <g>
          <rect x="170" y="300" width="300" height="14" rx="2" fill={f} />
          <rect x="170" y="300" width="100" height="14" rx="2" fill={hatch} stroke="none" />
          <rect x="206" y="314" width="12" height="116" fill={f} />
          <rect x="390" y="314" width="74" height="116" fill={f} />
          <rect x="390" y="314" width="26" height="116" fill={hatch} stroke="none" />
          <rect x="402" y="346" width="50" height="14" fill={haz} stroke="none" />
          {bolts([[428, 384], [452, 384]], s)}
        </g>
      ),
    },
  ],
};

/* same order as SLIDES */
const MACHINES = [ROBOT,AIAGENT, THREAD, MOLD,  AUTOMATION, WORKSTATION];

const N = 5;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/*  One clock t runs 0 → 1 every SLIDE_SECONDS, on its own, no scroll.
    0.04–0.46  parts fly in and lock together, base first
    0.46–0.56  machine starts up: rotors spin, arm swings, piston fires...
    0.56–0.95  machine keeps working
    0.96–1     parts fade, loop restarts                               */
function MachinePart({ part, i, t, c, ck }) {
  const k = N - 1 - i;
  const aS = 0.04 + k * 0.07, aE = aS + 0.14;

  const x = useTransform(t, (v) => (1 - smooth(aS, aE, v)) * part.from[0]);
  const y = useTransform(t, (v) => (1 - smooth(aS, aE, v)) * part.from[1]);
  const opacity = useTransform(t, (v) => Math.min(1, smooth(aS, aE, v) * 3) * (1 - smooth(0.95, 1, v)));
  const ringR = useTransform(t, (v) => 8 + clamp01((v - aE) / 0.08) * 30);
  const ringO = useTransform(t, (v) => {
    const d = (v - aE) / 0.08;
    return d < 0 || d > 1 ? 0 : 0.9 * (1 - d);
  });

  const body = mix(c, "#0D1220", i % 2 ? 0.3 : 0.4);

  return (
    <>
      {i < N - 1 && <motion.circle cx={part.at[0]} cy={part.at[1]} r={ringR} fill="none" stroke={c} strokeWidth="2.5" style={{ opacity: ringO }} />}
      <motion.g
        style={{ x, y, opacity }}
        stroke={c}
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {part.draw({ f: body, s: c, hub: "#070B14", ck })}
      </motion.g>
    </>
  );
}

function Assembly({ color: c, index, reduce }) {
  const t = useMotionValue(reduce ? 0.5 : 0);
  const [phase, setPhase] = useState(reduce ? "Assembled" : "Assembling");
  const machine = MACHINES[index % MACHINES.length];
  const w = useMotionValue(0);
  const run = useTransform(t, (v) => (reduce ? 0 : smooth(0.46, 0.56, v)));
  const ck = { w, run };

  useEffect(() => {
    if (reduce) return;
    const ctl = animate(t, [0, 1], { duration: SLIDE_SECONDS, ease: "linear", repeat: Infinity });
    const clock = animate(w, [0, 1], { duration: CLOCK_SECONDS, ease: "linear", repeat: Infinity });
    return () => { ctl.stop(); clock.stop(); };
  }, [reduce, t, w]);

  useMotionValueEvent(t, "change", (v) => {
    const next = v < 0.46 ? "Assembling" : "Running";
    setPhase((p) => (p === next ? p : next));
  });

  return (
    <div className="relative h-60 w-full overflow-hidden rounded-lg border border-white/[0.06] bg-[#05080F] sm:h-72">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
      />
      <svg viewBox={machine.viewBox} className="relative h-full w-full" role="img" aria-label={`${machine.name} assembling and disassembling`}>
        <defs>
          <pattern id="asm-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke={c} strokeWidth="1.6" opacity="0.3" />
          </pattern>
          <pattern id="asm-haz" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="12" fill={c} opacity="0.7" />
          </pattern>
        </defs>
        {machine.ground && (
          <line x1={machine.ground[0]} x2={machine.ground[1]} y1={machine.ground[2]} y2={machine.ground[2]} stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeDasharray="8 8" />
        )}
        <Tf ck={ck} fn={(wv, r) => `translate(0 ${(-(machine.hover || 0) * r * Math.sin(TAU * 2 * wv)).toFixed(2)})`}>
          {[...machine.parts.keys()].reverse().map((i) => (
            <MachinePart key={`${machine.code}-${i}`} part={machine.parts[i]} i={i} t={t} c={c} ck={ck} />
          ))}
        </Tf>
      </svg>

      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: c }}>
        <span className="relative flex h-2 w-2">
          {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: c }} />}
          <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: c }} />
        </span>
        {phase}
      </div>
      <div className="pointer-events-none absolute bottom-3 right-3 font-mono text-[11px] uppercase tracking-wider text-slate-400">
        {machine.code} · {machine.name}
      </div>
    </div>
  );
}

const slideMotion = {
  enter: (d) => ({ opacity: 0, x: d * 40 }),
  center: { opacity: 1, x: 0 },
  exit: (d) => ({ opacity: 0, x: d * -40 }),
};
const cardMotion = {
  enter: (d) => ({ opacity: 0, x: d * 60, scale: 0.96, rotateY: d * 8 }),
  center: { opacity: 1, x: 0, scale: 1, rotateY: 0 },
  exit: (d) => ({ opacity: 0, x: d * -60, scale: 0.96, rotateY: d * -8 }),
};

const control = "flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] text-slate-200 transition hover:bg-white/10 active:scale-90";
const button = "inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all";

export default function HeroSection() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [progress, setProgress] = useState(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });

  const slide = SLIDES[index];
  const [Icon, , fill, cardTitle, cardText] = CARDS[index];
  const c = slide.color;
  const [linkLabel, href] = slide.link;
  const words = slide.title.split(" ");

  const [direction, setDirection] = useState(1);
  const mx = useSpring(0, { stiffness: 40, damping: 18 });
  const my = useSpring(0, { stiffness: 40, damping: 18 });
  const glowX2 = useTransform(mx, (v) => -v * 0.75);
  const glowY2 = useTransform(my, (v) => -v * 0.8);
  const cx = useMotionValue(-300);
  const cy = useMotionValue(-300);
  const spot = useMotionTemplate`radial-gradient(320px circle at ${cx}px ${cy}px, ${c}29, transparent 70%)`;

  const parallax = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 80);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 60);
  };

  const go = (n) => {
    setDirection(n < index ? -1 : 1);
    setIndex((n + SLIDES.length) % SLIDES.length);
    setProgress(0);
  };

  useEffect(() => {
    if (hovered || stopped || reduce) return;
    const timer = setInterval(() => setProgress((p) => Math.min(100, p + 5 / SLIDE_SECONDS)), 50);
    return () => clearInterval(timer);
  }, [hovered, stopped, reduce, index]);

  useEffect(() => {
    if (progress >= 100) go(index + 1);
  }, [progress]);

  const scrollTo = (e, target) => {
    const el = document.getElementById(target.slice(1));
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    cx.set(e.clientX - r.left);
    cy.set(e.clientY - r.top);
    if (reduce) return;
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 12);
    rotateX.set((0.5 - (e.clientY - r.top) / r.height) * 12);
  };

  const secondary = `${button} border border-white/15 bg-white/[0.04] hover:bg-white/10`;

  return (
    <section
      tabIndex={0}
      onMouseMove={parallax}
      aria-roledescription="carousel"
      aria-label="GMMSPL solutions"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      className="relative overflow-hidden border-b border-white/10 bg-[#090D16] pb-16 pt-10 text-slate-100 outline-none md:pb-24 md:pt-14"
    >
      {/* grid, glows and particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={reduce ? undefined : { backgroundPosition: ["0px 0px", "64px 64px"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="h-full w-full opacity-[0.14]"
          style={{
            backgroundImage: "linear-gradient(to right, rgba(0,210,255,.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,210,255,.22) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
            WebkitMaskImage: "radial-gradient(ellipse at 40% 40%, black 25%, transparent 78%)",
          }}
        />
        <motion.div style={{ x: mx, y: my }} className="absolute -left-24 -top-24">
          <motion.div animate={reduce ? undefined : { x: [0, 36, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} className="h-96 w-96 rounded-full blur-3xl transition-colors duration-700" style={{ background: `${c}26` }} />
        </motion.div>
        <motion.div style={{ x: glowX2, y: glowY2 }} className="absolute bottom-0 right-0">
          <motion.div animate={reduce ? undefined : { x: [0, -32, 0], y: [0, 28, 0], scale: [1, 1.1, 1] }} transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }} className="h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />
        </motion.div>
        {!reduce && [12, 28, 46, 63, 78, 91].map((left, i) => (
          <motion.span
            key={left}
            className="absolute -bottom-2 h-1 w-1 rounded-full bg-[#00D2FF]/60"
            style={{ left: `${left}%` }}
            animate={{ y: [0, -620], opacity: [0, 0.8, 0] }}
            transition={{ duration: 9 + (i % 3) * 3, repeat: Infinity, delay: i * 1.3 }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* left: copy */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={slide.tab}
              custom={direction}
              variants={slideMotion}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35 }}
              onPanEnd={(_, info) => {
                if (info.offset.x < -60) go(index + 1);
                else if (info.offset.x > 60) go(index - 1);
              }}
              style={{ touchAction: "pan-y" }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: c }}>// {slide.tag}</span>
                <Badge variant="outline" className="font-mono text-[11px]" style={{ color: c, borderColor: `${c}66`, background: `${c}1a` }}>{slide.tab}</Badge>
              </div>

              {slide.logos && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {slide.logos.map(([name, src], i) => (
                    <motion.div
                      key={name}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.08 }}
                      whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
                      className="inline-flex h-12 items-center rounded-xl border bg-[#0B1318]/90 px-4"
                      style={{ borderColor: `${c}66` }}
                    >
                      <BrandLogo src={src} alt={`${name} logo`} fallbackText={name} className="h-8 w-auto max-w-[150px]" />
                    </motion.div>
                  ))}
                </div>
              )}

              <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-[56px]">
                {words.map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: reduce ? 0 : "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.55, delay: 0.1 + i * 0.045 }}
                      className={`inline-block ${i >= words.length - 3 ? "bg-clip-text text-transparent" : ""}`}
                      style={i >= words.length - 3 ? { backgroundImage: `linear-gradient(90deg, ${c}, ${BLEND[c]})` } : undefined}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{slide.text}</p>

              <ul className="mt-6 space-y-2.5">
                {slide.points.map((point, i) => (
                  <motion.li key={point} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 + i * 0.1 }} className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white">
                    <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: c }} />
                    {point}
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a href="#contact" onClick={(e) => scrollTo(e, "#contact")} className={`group relative overflow-hidden ${button} bg-[#FF6B00] shadow-[0_0_24px_rgba(255,107,0,0.35)] hover:bg-[#E05E00] hover:shadow-[0_0_36px_rgba(255,107,0,0.6)]`}>
                  <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
                  {slide.cta} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                {href.startsWith("#") ? (
                  <a href={href} onClick={(e) => scrollTo(e, href)} className={secondary}>{linkLabel}</a>
                ) : (
                  <Link to={href} className={secondary}>{linkLabel}</Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-2">
              {SLIDES.map((s, i) => (
                <button key={s.tab} type="button" onClick={() => go(i)} aria-label={`Show ${s.tab} slide`} aria-current={i === index} className={`h-2.5 overflow-hidden rounded-full bg-white/20 transition-all ${i === index ? "w-14" : "w-2.5 hover:bg-white/40"}`}>
                  {i === index && <span className="block h-full rounded-full" style={{ width: `${reduce ? 100 : progress}%`, background: c }} />}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="mr-2 font-mono text-xs text-slate-400">0{index + 1} / 0{SLIDES.length}</span>
              <button type="button" className={control} onClick={() => setStopped((v) => !v)} aria-label={stopped ? "Resume autoplay" : "Pause autoplay"}>
                {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
              <button type="button" className={control} onClick={() => go(index - 1)} aria-label="Previous slide"><ChevronLeft className="h-4 w-4" /></button>
              <button type="button" className={control} onClick={() => go(index + 1)} aria-label="Next slide"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>

        {/* right: assembly card */}
        <div className="lg:col-span-5" style={{ perspective: 1100 }}>
          <AnimatePresence mode="wait" custom={direction}>
          <motion.div key={index} custom={direction} variants={cardMotion} initial="enter" animate="center" exit="exit" transition={{ duration: 0.4 }}>
          <motion.div
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            onMouseMove={tilt}
            onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }}
            style={{ rotateX, rotateY }}
            className="group relative overflow-hidden rounded-2xl p-[1.5px]"
          >
            {!reduce && (
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-[70%] opacity-40 group-hover:opacity-100"
                style={{ backgroundImage: `conic-gradient(transparent 0deg, ${c} 70deg, transparent 140deg, ${BLEND[c]} 230deg, transparent 300deg)` }}
              />
            )}
            <div className="relative rounded-[15px] border bg-[#0D1220] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-8" style={{ borderColor: `${c}66` }}>
              <motion.div aria-hidden="true" style={{ background: spot }} className="pointer-events-none absolute inset-0 rounded-[15px] opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: c }}>GMMSPL // {slide.tab}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border" style={{ color: c, borderColor: `${c}73`, background: `${c}26` }}>
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-[#070B14] p-5">
                <Assembly color={c} index={index} reduce={reduce} />
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-slate-400">{slide.metric[1]}</span>
                  <motion.span animate={reduce ? undefined : { rotate: [0, 18, -12, 0], scale: [1, 1.2, 1] }} transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.5 }}>
                    <Sparkles className="h-4 w-4 text-[#FF6B00]" />
                  </motion.span>
                </div>
                <div className="mt-2 font-display text-4xl font-bold text-white">{slide.metric[0]}</div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div key={index} initial={{ width: 0 }} animate={{ width: `${fill}%` }} transition={{ duration: 1.1 }} className="relative h-full overflow-hidden rounded-full" style={{ background: `linear-gradient(90deg, ${c}, ${BLEND[c]})` }}>
                    {!reduce && <motion.span animate={{ x: ["-100%", "400%"] }} transition={{ duration: 2, repeat: Infinity, delay: 1.2 }} className="absolute inset-y-0 w-1/4 bg-white/40 blur-[2px]" />}
                  </motion.div>
                </div>
                <h2 className="mt-5 font-display text-lg font-bold text-white">{cardTitle}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{cardText}</p>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {slide.stats.map(([value, label], i) => (
                  <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.09 }} whileHover={reduce ? undefined : { y: -3 }} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.06]">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{label}</div>
                    <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">{value}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
          </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}