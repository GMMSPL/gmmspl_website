// import React, { useRef, useState, useLayoutEffect } from "react";
// import {
//   motion,
//   useScroll,
//   useTransform,
//   AnimatePresence,
// } from "framer-motion";
// import {
//   Target,
//   Compass,
//   ChevronDown,
//   ChevronUp,
//   Award,
//   Users,
//   Sparkles,
//   ArrowUpRight,
//   Building2,
// } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";

// import manishPic from "@/assets/management pic/Manish-150x150.jpg";
// import girishPic from "@/assets/management pic/Girish-768x768.jpg";
// import akshayPic from "@/assets/management pic/Akshay-150x150.jpg";
// import kamleshPic from "@/assets/management pic/kamlesh-150x150.jpg";

// function LinkedinIcon({ className = "h-4 w-4" }) {
//   return (
//     <svg
//       viewBox="0 0 24 24"
//       fill="currentColor"
//       aria-hidden="true"
//       className={className}
//     >
//       <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
//     </svg>
//   );
// }

// const VISION_DATA = {
//   label: "VISION",
//   tag: "// STRATEGIC HORIZON",
//   title: "Leading Engineering Services in India",
//   body: "To be recognized as the leading engineering services company in India, committed to delivering innovative solutions for cost reduction, increased profitability, sustainable design, and ethical standards.",
//   accent: "cyan",
// };

// const MISSION_DATA = {
//   label: "MISSION",
//   tag: "// MANUFACTURING PARTNERSHIP",
//   title: "Performance, Efficiency & Sustainable Impact",
//   body: "Our mission is to partner with manufacturers to provide cutting-edge engineering design solutions that optimize product performance, enhance efficiency, and minimize environmental impact. We aim to exceed customer expectations by delivering superior value, fostering a culture of collaboration and empowerment among our employees, and making a positive impact on the communities we serve.",
//   accent: "orange",
// };

// const MANAGEMENT_TEAM = [
//   {
//     id: "manish-bhargava",
//     name: "Manish Bhargava",
//     role: "Director",
//     badge: "Founder & Director",
//     initials: "MB",
//     photo: manishPic,
//     theme: "cyan",
//     from: "left",
//     experience: "20+ Yrs Exp",
//     qualification: "B.E. Mechanical · Mumbai University",
//     linkedinUrl: "https://www.linkedin.com/",
//     summary:
//       "Heading the company as founder and director is Mr. Manish Bhargava, who takes it upon himself to provide overall strategic direction, infuse high performance standards, and spearhead the operational success of GMMSPL.",
//     details:
//       "He has done his Bachelor’s in Mechanical Engineering from Mumbai University and has over 20 years of experience in technology sales and consulting services. He has a strong background in developing and implementing strategic plans, leading high performance teams, and upscaling company profitability.",
//   },
//   {
//     id: "girish-kulkarni",
//     name: "Girish Kulkarni",
//     role: "Director",
//     badge: "OEM & SME Strategy",
//     initials: "GK",
//     photo: girishPic,
//     theme: "orange",
//     from: "bottom",
//     experience: "25+ Yrs Exp",
//     qualification: "Qualified Engineer · OEM & SME",
//     linkedinUrl: "https://www.linkedin.com/",
//     summary:
//       "Bringing to the forefront a 25-year experience spanning the OEM and SME segments, Girish Kulkarni has held key positions across different industry verticals, right from Automotive and Industrial Machinery to Tier 1 and 2 suppliers and heavy engineering.",
//     details:
//       "A qualified engineer, he has an in-depth understanding of manufacturing and has worked with numerous customers in the past to setup and implement digital design and manufacturing initiatives.",
//   },
//   {
//     id: "akshay-rathod",
//     name: "Akshay Rathod",
//     role: "Partner – Software Business Unit",
//     badge: "Software Business Partner",
//     initials: "AR",
//     photo: akshayPic,
//     theme: "emerald",
//     from: "bottom",
//     experience: "Software SBU Lead",
//     qualification: "B.E. Mechanical · Pune University",
//     linkedinUrl: "https://www.linkedin.com/",
//     summary:
//       "A Mechanical Engineer from Pune University, Akshay combines strong technical know-how with sharp commercial insight. Starting as a Creo trainer and Application Engineer, he took on the techno-commercial role at GMMSPL and steadily built a high-performing software division.",
//     details:
//       "He has been instrumental in growing a dedicated team from the ground up and driving strong customer success through solution-driven engagement. His leadership and commitment to delivering value earned him a partner role in GMMSPL’s journey.",
//   },
//   {
//     id: "kamlesh-joshi",
//     name: "Kamlesh Joshi",
//     role: "Manager – Technical",
//     badge: "Technical Leadership",
//     initials: "KJ",
//     photo: kamleshPic,
//     theme: "cyan",
//     from: "right",
//     experience: "Since 2018 at GMMSPL",
//     qualification: "Mechanical Engineer · Technical Lead",
//     linkedinUrl: "https://www.linkedin.com/",
//     summary:
//       "A Mechanical Engineer by qualification, Kamlesh began his journey with GMMSPL in 2018 as an Application Support Engineer. Over the years, he has consistently demonstrated deep technical strength and a strong work ethic, steadily growing into the role of Manager – Technical.",
//     details:
//       "Kamlesh is known for his curiosity and hunger to learn, often going beyond his responsibilities to master new tools and domains. His ability to adapt and his commitment to excellence have made him a dependable pillar of the technical team. He continues to play a key role in strengthening delivery and mentoring the next generation of engineers at GMMSPL.",
//   },
// ];

// const LEADER_THEMES = {
//   cyan: {
//     gradientBorder:
//       "linear-gradient(125deg, rgba(0,210,255,0.75), rgba(14,165,233,0.2), rgba(255,107,0,0.65), rgba(0,210,255,0.75))",
//     avatarRing:
//       "from-[#00D2FF]/30 via-[#0EA5E9]/15 to-[#090D16] border-[#00D2FF]/60 text-[#00D2FF]",
//     roleText: "text-[#00D2FF]",
//     badge: "border-[#00D2FF]/35 bg-[#00D2FF]/10 text-cyan-200",
//     glowHover: "hover:shadow-[0_20px_50px_rgba(0,210,255,0.18)]",
//     linkedinBtn:
//       "border-[#00D2FF]/40 bg-[#00D2FF]/10 text-[#00D2FF] hover:border-[#00D2FF] hover:bg-[#00D2FF] hover:text-[#090D16] hover:shadow-[0_0_22px_rgba(0,210,255,0.5)]",
//     topLine: "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00]",
//   },
//   orange: {
//     gradientBorder:
//       "linear-gradient(125deg, rgba(255,107,0,0.8), rgba(251,146,60,0.25), rgba(0,210,255,0.6), rgba(255,107,0,0.8))",
//     avatarRing:
//       "from-[#FF6B00]/30 via-amber-500/15 to-[#090D16] border-[#FF6B00]/60 text-[#FF6B00]",
//     roleText: "text-[#FF6B00]",
//     badge: "border-[#FF6B00]/35 bg-[#FF6B00]/10 text-orange-200",
//     glowHover: "hover:shadow-[0_20px_50px_rgba(255,107,0,0.18)]",
//     linkedinBtn:
//       "border-[#FF6B00]/40 bg-[#FF6B00]/10 text-[#FF6B00] hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-white hover:shadow-[0_0_22px_rgba(255,107,0,0.5)]",
//     topLine: "bg-gradient-to-r from-[#FF6B00] via-amber-400 to-[#00D2FF]",
//   },
//   emerald: {
//     gradientBorder:
//       "linear-gradient(125deg, rgba(16,185,129,0.75), rgba(52,211,153,0.2), rgba(0,210,255,0.65), rgba(16,185,129,0.75))",
//     avatarRing:
//       "from-emerald-500/30 via-teal-500/15 to-[#090D16] border-emerald-400/60 text-emerald-400",
//     roleText: "text-emerald-400",
//     badge: "border-emerald-500/35 bg-emerald-500/10 text-emerald-200",
//     glowHover: "hover:shadow-[0_20px_50px_rgba(16,185,129,0.18)]",
//     linkedinBtn:
//       "border-emerald-400/40 bg-emerald-500/10 text-emerald-400 hover:border-emerald-400 hover:bg-emerald-400 hover:text-[#090D16] hover:shadow-[0_0_22px_rgba(16,185,129,0.5)]",
//     topLine: "bg-gradient-to-r from-emerald-400 via-teal-300 to-[#00D2FF]",
//   },
// };

// function getInitialFromDirection(dir) {
//   if (dir === "left") return { opacity: 0, x: -48, y: 14 };
//   if (dir === "right") return { opacity: 0, x: 48, y: 14 };
//   return { opacity: 0, x: 0, y: 36 };
// }

// function LeaderAvatar({ leader, themeStyle }) {
//   const [imgError, setImgError] = useState(false);

//   return (
//     <motion.div
//       whileHover={{ scale: 1.05 }}
//       transition={{ duration: 0.3 }}
//       className={`relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 bg-gradient-to-br font-display text-2xl font-bold shadow-lg sm:h-28 sm:w-28 ${themeStyle.avatarRing}`}
//     >
//       {leader.photo && !imgError ? (
//         <img
//           src={leader.photo}
//           alt={leader.name}
//           onError={() => setImgError(true)}
//           className="h-full w-full object-cover object-top"
//         />
//       ) : (
//         <span>{leader.initials}</span>
//       )}
//     </motion.div>
//   );
// }

// function LeaderCard({ leader, index, isHorizontalTrack }) {
//   const [expanded, setExpanded] = useState(false);
//   const t = LEADER_THEMES[leader.theme] || LEADER_THEMES.cyan;

//   return (
//     <motion.article
//       initial={getInitialFromDirection(leader.from)}
//       whileInView={{ opacity: 1, x: 0, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
//       whileHover={{ y: -6 }}
//       className={`group relative rounded-2xl p-[1.5px] transition-all duration-300 ${
//         isHorizontalTrack
//           ? "w-[86vw] max-w-[440px] shrink-0 sm:w-[420px] lg:w-[450px]"
//           : "w-full"
//       } ${t.glowHover}`}
//       style={{
//         backgroundImage: t.gradientBorder,
//         backgroundSize: "240% 240%",
//       }}
//     >
//       {/* Animated Gradient Border Shift */}
//       <motion.div
//         aria-hidden="true"
//         animate={{
//           backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="pointer-events-none absolute inset-0 rounded-2xl opacity-75 transition-opacity duration-300 group-hover:opacity-100"
//         style={{
//           backgroundImage: t.gradientBorder,
//           backgroundSize: "240% 240%",
//         }}
//       />

//       {/* Inner Card Surface */}
//       <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#0B101D]/98 p-6 backdrop-blur-xl sm:p-7">
//         {/* Top Accent Line */}
//         <span
//           className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${t.topLine}`}
//         />

//         {/* Subtle Horizontal Shimmer on Hover */}
//         <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-transform duration-700 group-hover:translate-x-full" />

//         <div>
//           {/* Top Row: Large Avatar + Name/Role + Animated LinkedIn Button */}
//           <div className="flex items-start justify-between gap-3">
//             <div className="flex items-center gap-4">
//               <LeaderAvatar leader={leader} themeStyle={t} />

//               <div>
//                 <h3 className="font-display text-xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-white sm:text-2xl">
//                   {leader.name}
//                 </h3>
//                 <p className={`mt-0.5 text-sm font-semibold ${t.roleText}`}>
//                   {leader.role}
//                 </p>
//               </div>
//             </div>

//             {/* Animated LinkedIn Link & Icon */}
//             <motion.a
//               href={leader.linkedinUrl}
//               target="_blank"
//               rel="noreferrer"
//               aria-label={`${leader.name} on LinkedIn`}
//               title={`Connect with ${leader.name} on LinkedIn`}
//               whileHover={{ scale: 1.12, rotate: 4 }}
//               whileTap={{ scale: 0.95 }}
//               className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${t.linkedinBtn}`}
//             >
//               <motion.span
//                 animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0, 0.35] }}
//                 transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
//                 className="pointer-events-none absolute inset-0 rounded-xl border border-current"
//               />
//               <LinkedinIcon className="h-4 w-4" />
//             </motion.a>
//           </div>

//           {/* Metadata Pills */}
//           <div className="mt-4 flex flex-wrap items-center gap-2">
//             <Badge
//               variant="outline"
//               className={`font-mono text-[10px] uppercase tracking-wider ${t.badge}`}
//             >
//               {leader.badge}
//             </Badge>
//             <span className="rounded-md border border-white/10 bg-[#090D16]/90 px-2 py-0.5 font-mono text-[10px] text-slate-300">
//               {leader.experience}
//             </span>
//           </div>

//           {/* Qualification Line */}
//           <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
//             <Award className="h-3.5 w-3.5 shrink-0 text-[#00D2FF]/80" />
//             <span>{leader.qualification}</span>
//           </div>

//           {/* Primary Bio Paragraph */}
//           <p className="mt-4 text-sm leading-relaxed text-slate-300">
//             {leader.summary}
//           </p>

//           {/* Expandable Additional Bio */}
//           <AnimatePresence initial={false}>
//             {expanded && (
//               <motion.div
//                 key="details"
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: "auto" }}
//                 exit={{ opacity: 0, height: 0 }}
//                 transition={{ duration: 0.28, ease: "easeInOut" }}
//                 className="overflow-hidden"
//               >
//                 <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-slate-400">
//                   {leader.details}
//                 </p>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>

//         {/* Footer Actions: Read Less / Read More + Direct LinkedIn Link */}
//         <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
//           <button
//             type="button"
//             onClick={() => setExpanded((prev) => !prev)}
//             className={`inline-flex items-center gap-1 font-mono text-xs font-semibold transition-colors ${t.roleText} hover:underline`}
//           >
//             <span>{expanded ? "Read Less" : "Read More"}</span>
//             {expanded ? (
//               <ChevronUp className="h-3.5 w-3.5" />
//             ) : (
//               <ChevronDown className="h-3.5 w-3.5" />
//             )}
//           </button>

//           <a
//             href={leader.linkedinUrl}
//             target="_blank"
//             rel="noreferrer"
//             className="group/link inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition-colors hover:text-white"
//           >
//             <LinkedinIcon className="h-3.5 w-3.5 text-[#00D2FF] transition-transform duration-200 group-hover/link:scale-110" />
//             <span>LinkedIn</span>
//             <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
//           </a>
//         </div>
//       </div>
//     </motion.article>
//   );
// }

// export default function ManagementPage() {
//   const [scrollMotionEnabled, setScrollMotionEnabled] = useState(true);
//   const [maxHorizontalShift, setMaxHorizontalShift] = useState(0);

//   const pinSectionRef = useRef(null);
//   const viewportBoxRef = useRef(null);
//   const trackRef = useRef(null);

//   useLayoutEffect(() => {
//     const measureTrack = () => {
//       if (!viewportBoxRef.current || !trackRef.current) return;
//       const viewportWidth = viewportBoxRef.current.clientWidth;
//       const trackWidth = trackRef.current.scrollWidth;
//       setMaxHorizontalShift(Math.max(0, trackWidth - viewportWidth + 16));
//     };

//     measureTrack();
//     window.addEventListener("resize", measureTrack);
//     return () => window.removeEventListener("resize", measureTrack);
//   }, [scrollMotionEnabled]);

//   // Tracks vertical scroll through the pinned tall wrapper so horizontal
//   // glide completes before vertical scroll advances past the section (and reverses on scroll up).
//   const { scrollYProgress } = useScroll({
//     target: pinSectionRef,
//     offset: ["start start", "end end"],
//   });

//   const horizontalX = useTransform(
//     scrollYProgress,
//     [0, 1],
//     [0, -maxHorizontalShift]
//   );

//   return (
//     <main
//       id="about-management"
//       className="relative bg-[#090D16] py-20 text-slate-100 md:py-28"
//     >
//       {/* Ambient Background Orbs */}
//       <motion.div
//         animate={{ x: [0, 35, 0], y: [0, -20, 0] }}
//         transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
//         className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#00D2FF]/10 blur-3xl"
//       />
//       <motion.div
//         animate={{ x: [0, -35, 0], y: [0, 25, 0] }}
//         transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//         className="pointer-events-none absolute bottom-12 right-1/5 h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl"
//       />

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {/* Page Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 24 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, ease: "easeOut" }}
//           className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end"
//         >
//           <div>
//             <div className="inline-flex items-center gap-2 rounded-full border border-[#00D2FF]/30 bg-[#00D2FF]/10 px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-[#00D2FF]">
//               <Building2 className="h-3.5 w-3.5" />
//               <span>GMMSPL Leadership &amp; Direction</span>
//             </div>

//             <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
//               GMMSPL{" "}
//               <span className="bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent">
//                 Vision, Mission
//               </span>{" "}
//               &amp; Management
//             </h1>
//           </div>

//           <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
//             Guided by decades of mechanical engineering, OEM/SME manufacturing
//             depth, and software leadership—driving cost optimization, sustainable
//             design, and customer value across India.
//           </p>
//         </motion.div>

//         {/* Vision & Mission Section */}
//         <section aria-label="GMMSPL Vision and Mission" className="mt-12">
//           <div className="mb-5 flex items-center justify-between">
//             <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
//               // GMMSPL VISION STATEMENT
//             </span>
//             <span className="hidden font-mono text-xs text-slate-400 sm:inline">
//               Purpose &amp; Core Commitment
//             </span>
//           </div>

//           <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//             {/* Vision Card (Enters from Left) */}
//             <motion.div
//               initial={{ opacity: 0, x: -42, y: 12 }}
//               whileInView={{ opacity: 1, x: 0, y: 0 }}
//               viewport={{ once: true, amount: 0.25 }}
//               transition={{ duration: 0.5, ease: "easeOut" }}
//               whileHover={{ y: -5 }}
//               className="group relative overflow-hidden rounded-2xl border border-[#00D2FF]/30 bg-gradient-to-br from-[#0E1929] via-[#0B101D] to-[#090D16] p-7 shadow-[0_0_35px_rgba(0,210,255,0.08)] transition-all duration-300 hover:border-[#00D2FF]/75 hover:shadow-[0_18px_45px_rgba(0,210,255,0.16)] sm:p-8"
//             >
//               <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#00D2FF] to-cyan-300 transition-transform duration-300 group-hover:scale-x-100" />
//               <div className="flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D2FF]/40 bg-[#00D2FF]/15 text-[#00D2FF] transition-transform duration-300 group-hover:scale-110">
//                     <Compass className="h-5 w-5" />
//                   </div>
//                   <div>
//                     <span className="font-mono text-[10px] uppercase tracking-widest text-[#00D2FF]">
//                       {VISION_DATA.tag}
//                     </span>
//                     <h2 className="font-display text-2xl font-bold text-white">
//                       {VISION_DATA.label}
//                     </h2>
//                   </div>
//                 </div>
//                 <Sparkles className="h-4 w-4 text-[#00D2FF]/70 transition-transform duration-300 group-hover:rotate-12 group-hover:text-[#00D2FF]" />
//               </div>

//               <h3 className="mt-5 font-display text-base font-semibold text-cyan-200">
//                 {VISION_DATA.title}
//               </h3>
//               <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
//                 {VISION_DATA.body}
//               </p>
//             </motion.div>

//             {/* Mission Card (Enters from Right) */}
//             <motion.div
//               initial={{ opacity: 0, x: 42, y: 12 }}
//               whileInView={{ opacity: 1, x: 0, y: 0 }}
//               viewport={{ once: true, amount: 0.25 }}
//               transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
//               whileHover={{ y: -5 }}
//               className="group relative overflow-hidden rounded-2xl border border-[#FF6B00]/30 bg-gradient-to-br from-[#1C120E] via-[#0B101D] to-[#090D16] p-7 shadow-[0_0_35px_rgba(255,107,0,0.08)] transition-all duration-300 hover:border-[#FF6B00]/75 hover:shadow-[0_18px_45px_rgba(255,107,0,0.16)] sm:p-8"
//             >
//               <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#FF6B00] via-amber-400 to-[#00D2FF] transition-transform duration-300 group-hover:scale-x-100" />
//               <div className="flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF6B00]/40 bg-[#FF6B00]/15 text-[#FF6B00] transition-transform duration-300 group-hover:scale-110">
//                     <Target className="h-5 w-5" />
//                   </div>
//                   <div>
//                     <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF6B00]">
//                       {MISSION_DATA.tag}
//                     </span>
//                     <h2 className="font-display text-2xl font-bold text-white">
//                       {MISSION_DATA.label}
//                     </h2>
//                   </div>
//                 </div>
//                 <Users className="h-4 w-4 text-[#FF6B00]/70 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#FF6B00]" />
//               </div>

//               <h3 className="mt-5 font-display text-base font-semibold text-orange-200">
//                 {MISSION_DATA.title}
//               </h3>
//               <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
//                 {MISSION_DATA.body}
//               </p>
//             </motion.div>
//           </div>
//         </section>

//         {/* Management Team Section */}
//         <section
//           ref={pinSectionRef}
//           aria-label="Management Team"
//           className={`mt-20 ${scrollMotionEnabled ? "relative h-[240vh]" : ""}`}
//         >
//           <div
//             className={
//               scrollMotionEnabled
//                 ? "sticky top-24 overflow-hidden pt-2 pb-8"
//                 : ""
//             }
//           >
//             <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
//               <div>
//                 <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
//                   // LEADERSHIP COUNCIL
//                 </span>
//                 <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
//                   Management Team
//                 </h2>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Button
//                   type="button"
//                   variant="outline"
//                   size="sm"
//                   onClick={() => setScrollMotionEnabled((prev) => !prev)}
//                   className="border-white/15 bg-white/[0.04] font-mono text-xs text-slate-200 hover:border-[#00D2FF]/50 hover:bg-white/10 hover:text-white"
//                 >
//                   {scrollMotionEnabled
//                     ? "Horizontal Scroll Glide: ON"
//                     : "Grid View: ON"}
//                 </Button>
//               </div>
//             </div>

//             {scrollMotionEnabled ? (
//               <div ref={viewportBoxRef} className="mt-8 overflow-hidden py-3">
//                 <motion.div
//                   ref={trackRef}
//                   style={{ x: horizontalX }}
//                   className="flex w-max gap-6 px-1 will-change-transform"
//                 >
//                   {MANAGEMENT_TEAM.map((leader, idx) => (
//                     <LeaderCard
//                       key={leader.id}
//                       leader={leader}
//                       index={idx}
//                       isHorizontalTrack={true}
//                     />
//                   ))}
//                 </motion.div>
//               </div>
//             ) : (
//               <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
//                 {MANAGEMENT_TEAM.map((leader, idx) => (
//                   <LeaderCard
//                     key={leader.id}
//                     leader={leader}
//                     index={idx}
//                     isHorizontalTrack={false}
//                   />
//                 ))}
//               </div>
//             )}
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }


// import React, { useRef, useState, useLayoutEffect } from "react";
// import {
//   motion,
//   useScroll,
//   useTransform,
//   AnimatePresence,
// } from "framer-motion";
// import {
//   Target,
//   Compass,
//   ChevronDown,
//   ChevronUp,
//   Award,
//   Users,
//   Sparkles,
//   ArrowUpRight,
//   Building2,
// } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";

// import gmmsplBanner from "@/assets/common/GMMSPL Futuristic Engineering Banner.png";
// import manishPic from "@/assets/management pic/Manish-150x150.jpg";
// import girishPic from "@/assets/management pic/Girish-768x768.jpg";
// import akshayPic from "@/assets/management pic/Akshay-150x150.jpg";
// import kamleshPic from "@/assets/management pic/kamlesh-150x150.jpg";

// function LinkedinIcon({ className = "h-4 w-4" }) {
//   return (
//     <svg
//       viewBox="0 0 24 24"
//       fill="currentColor"
//       aria-hidden="true"
//       className={className}
//     >
//       <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
//     </svg>
//   );
// }

// const VISION_DATA = {
//   label: "VISION",
//   tag: "// STRATEGIC HORIZON",
//   title: "Leading Engineering Services in India",
//   body: "To be recognized as the leading engineering services company in India, committed to delivering innovative solutions for cost reduction, increased profitability, sustainable design, and ethical standards.",
//   accent: "cyan",
// };

// const MISSION_DATA = {
//   label: "MISSION",
//   tag: "// MANUFACTURING PARTNERSHIP",
//   title: "Performance, Efficiency & Sustainable Impact",
//   body: "Our mission is to partner with manufacturers to provide cutting-edge engineering design solutions that optimize product performance, enhance efficiency, and minimize environmental impact. We aim to exceed customer expectations by delivering superior value, fostering a culture of collaboration and empowerment among our employees, and making a positive impact on the communities we serve.",
//   accent: "orange",
// };

// const MANAGEMENT_TEAM = [
//   {
//     id: "manish-bhargava",
//     name: "Manish Bhargava",
//     role: "Director",
//     badge: "Founder & Director",
//     initials: "MB",
//     photo: manishPic,
//     theme: "cyan",
//     from: "left",
//     experience: "20+ Yrs Exp",
//     qualification: "B.E. Mechanical · Mumbai University",
//     linkedinUrl: "https://www.linkedin.com/",
//     summary:
//       "Heading the company as founder and director is Mr. Manish Bhargava, who takes it upon himself to provide overall strategic direction, infuse high performance standards, and spearhead the operational success of GMMSPL.",
//     details:
//       "He has done his Bachelor’s in Mechanical Engineering from Mumbai University and has over 20 years of experience in technology sales and consulting services. He has a strong background in developing and implementing strategic plans, leading high performance teams, and upscaling company profitability.",
//   },
//   {
//     id: "girish-kulkarni",
//     name: "Girish Kulkarni",
//     role: "Director",
//     badge: "OEM & SME Strategy",
//     initials: "GK",
//     photo: girishPic,
//     theme: "orange",
//     from: "bottom",
//     experience: "25+ Yrs Exp",
//     qualification: "Qualified Engineer · OEM & SME",
//     linkedinUrl: "https://www.linkedin.com/",
//     summary:
//       "Bringing to the forefront a 25-year experience spanning the OEM and SME segments, Girish Kulkarni has held key positions across different industry verticals, right from Automotive and Industrial Machinery to Tier 1 and 2 suppliers and heavy engineering.",
//     details:
//       "A qualified engineer, he has an in-depth understanding of manufacturing and has worked with numerous customers in the past to setup and implement digital design and manufacturing initiatives.",
//   },
//   {
//     id: "akshay-rathod",
//     name: "Akshay Rathod",
//     role: "Partner – Software Business Unit",
//     badge: "Software Business Partner",
//     initials: "AR",
//     photo: akshayPic,
//     theme: "emerald",
//     from: "bottom",
//     experience: "Software SBU Lead",
//     qualification: "B.E. Mechanical · Pune University",
//     linkedinUrl: "https://www.linkedin.com/",
//     summary:
//       "A Mechanical Engineer from Pune University, Akshay combines strong technical know-how with sharp commercial insight. Starting as a Creo trainer and Application Engineer, he took on the techno-commercial role at GMMSPL and steadily built a high-performing software division.",
//     details:
//       "He has been instrumental in growing a dedicated team from the ground up and driving strong customer success through solution-driven engagement. His leadership and commitment to delivering value earned him a partner role in GMMSPL’s journey.",
//   },
//   {
//     id: "kamlesh-joshi",
//     name: "Kamlesh Joshi",
//     role: "Manager – Technical",
//     badge: "Technical Leadership",
//     initials: "KJ",
//     photo: kamleshPic,
//     theme: "cyan",
//     from: "right",
//     experience: "Since 2018 at GMMSPL",
//     qualification: "Mechanical Engineer · Technical Lead",
//     linkedinUrl: "https://www.linkedin.com/",
//     summary:
//       "A Mechanical Engineer by qualification, Kamlesh began his journey with GMMSPL in 2018 as an Application Support Engineer. Over the years, he has consistently demonstrated deep technical strength and a strong work ethic, steadily growing into the role of Manager – Technical.",
//     details:
//       "Kamlesh is known for his curiosity and hunger to learn, often going beyond his responsibilities to master new tools and domains. His ability to adapt and his commitment to excellence have made him a dependable pillar of the technical team. He continues to play a key role in strengthening delivery and mentoring the next generation of engineers at GMMSPL.",
//   },
// ];

// const LEADER_THEMES = {
//   cyan: {
//     gradientBorder:
//       "linear-gradient(125deg, rgba(0,210,255,0.75), rgba(14,165,233,0.2), rgba(255,107,0,0.65), rgba(0,210,255,0.75))",
//     avatarRing:
//       "from-[#00D2FF]/30 via-[#0EA5E9]/15 to-[#090D16] border-[#00D2FF]/60 text-[#00D2FF]",
//     roleText: "text-[#00D2FF]",
//     badge: "border-[#00D2FF]/35 bg-[#00D2FF]/10 text-cyan-200",
//     glowHover: "hover:shadow-[0_20px_50px_rgba(0,210,255,0.18)]",
//     linkedinBtn:
//       "border-[#00D2FF]/40 bg-[#00D2FF]/10 text-[#00D2FF] hover:border-[#00D2FF] hover:bg-[#00D2FF] hover:text-[#090D16] hover:shadow-[0_0_22px_rgba(0,210,255,0.5)]",
//     topLine: "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00]",
//   },
//   orange: {
//     gradientBorder:
//       "linear-gradient(125deg, rgba(255,107,0,0.8), rgba(251,146,60,0.25), rgba(0,210,255,0.6), rgba(255,107,0,0.8))",
//     avatarRing:
//       "from-[#FF6B00]/30 via-amber-500/15 to-[#090D16] border-[#FF6B00]/60 text-[#FF6B00]",
//     roleText: "text-[#FF6B00]",
//     badge: "border-[#FF6B00]/35 bg-[#FF6B00]/10 text-orange-200",
//     glowHover: "hover:shadow-[0_20px_50px_rgba(255,107,0,0.18)]",
//     linkedinBtn:
//       "border-[#FF6B00]/40 bg-[#FF6B00]/10 text-[#FF6B00] hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-white hover:shadow-[0_0_22px_rgba(255,107,0,0.5)]",
//     topLine: "bg-gradient-to-r from-[#FF6B00] via-amber-400 to-[#00D2FF]",
//   },
//   emerald: {
//     gradientBorder:
//       "linear-gradient(125deg, rgba(16,185,129,0.75), rgba(52,211,153,0.2), rgba(0,210,255,0.65), rgba(16,185,129,0.75))",
//     avatarRing:
//       "from-emerald-500/30 via-teal-500/15 to-[#090D16] border-emerald-400/60 text-emerald-400",
//     roleText: "text-emerald-400",
//     badge: "border-emerald-500/35 bg-emerald-500/10 text-emerald-200",
//     glowHover: "hover:shadow-[0_20px_50px_rgba(16,185,129,0.18)]",
//     linkedinBtn:
//       "border-emerald-400/40 bg-emerald-500/10 text-emerald-400 hover:border-emerald-400 hover:bg-emerald-400 hover:text-[#090D16] hover:shadow-[0_0_22px_rgba(16,185,129,0.5)]",
//     topLine: "bg-gradient-to-r from-emerald-400 via-teal-300 to-[#00D2FF]",
//   },
// };

// function getInitialFromDirection(dir) {
//   if (dir === "left") return { opacity: 0, x: -48, y: 14 };
//   if (dir === "right") return { opacity: 0, x: 48, y: 14 };
//   return { opacity: 0, x: 0, y: 36 };
// }

// function LeaderAvatar({ leader, themeStyle }) {
//   const [imgError, setImgError] = useState(false);

//   return (
//     <motion.div
//       whileHover={{ scale: 1.05 }}
//       transition={{ duration: 0.3 }}
//       className={`relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 bg-gradient-to-br font-display text-2xl font-bold shadow-lg sm:h-28 sm:w-28 ${themeStyle.avatarRing}`}
//     >
//       {leader.photo && !imgError ? (
//         <img
//           src={leader.photo}
//           alt={leader.name}
//           onError={() => setImgError(true)}
//           className="h-full w-full object-cover object-top"
//         />
//       ) : (
//         <span>{leader.initials}</span>
//       )}
//     </motion.div>
//   );
// }

// function LeaderCard({ leader, index, isHorizontalTrack }) {
//   const [expanded, setExpanded] = useState(false);
//   const t = LEADER_THEMES[leader.theme] || LEADER_THEMES.cyan;

//   return (
//     <motion.article
//       initial={getInitialFromDirection(leader.from)}
//       whileInView={{ opacity: 1, x: 0, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
//       whileHover={{ y: -6 }}
//       className={`group relative rounded-2xl p-[1.5px] transition-all duration-300 ${
//         isHorizontalTrack
//           ? "w-[86vw] max-w-[440px] shrink-0 sm:w-[420px] lg:w-[450px]"
//           : "w-full"
//       } ${t.glowHover}`}
//       style={{
//         backgroundImage: t.gradientBorder,
//         backgroundSize: "240% 240%",
//       }}
//     >
//       {/* Animated Gradient Border Shift */}
//       <motion.div
//         aria-hidden="true"
//         animate={{
//           backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="pointer-events-none absolute inset-0 rounded-2xl opacity-75 transition-opacity duration-300 group-hover:opacity-100"
//         style={{
//           backgroundImage: t.gradientBorder,
//           backgroundSize: "240% 240%",
//         }}
//       />

//       {/* Inner Card Surface */}
//       <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#0B101D]/98 p-6 backdrop-blur-xl sm:p-7">
//         {/* Top Accent Line */}
//         <span
//           className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${t.topLine}`}
//         />

//         {/* Subtle Horizontal Shimmer on Hover */}
//         <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-transform duration-700 group-hover:translate-x-full" />

//         <div>
//           {/* Top Row: Large Avatar + Name/Role + Animated LinkedIn Button */}
//           <div className="flex items-start justify-between gap-3">
//             <div className="flex items-center gap-4">
//               <LeaderAvatar leader={leader} themeStyle={t} />

//               <div>
//                 <h3 className="font-display text-xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-white sm:text-2xl">
//                   {leader.name}
//                 </h3>
//                 <p className={`mt-0.5 text-sm font-semibold ${t.roleText}`}>
//                   {leader.role}
//                 </p>
//               </div>
//             </div>

//             {/* Animated LinkedIn Link & Icon */}
//             <motion.a
//               href={leader.linkedinUrl}
//               target="_blank"
//               rel="noreferrer"
//               aria-label={`${leader.name} on LinkedIn`}
//               title={`Connect with ${leader.name} on LinkedIn`}
//               whileHover={{ scale: 1.12, rotate: 4 }}
//               whileTap={{ scale: 0.95 }}
//               className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${t.linkedinBtn}`}
//             >
//               <motion.span
//                 animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0, 0.35] }}
//                 transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
//                 className="pointer-events-none absolute inset-0 rounded-xl border border-current"
//               />
//               <LinkedinIcon className="h-4 w-4" />
//             </motion.a>
//           </div>

//           {/* Metadata Pills */}
//           <div className="mt-4 flex flex-wrap items-center gap-2">
//             <Badge
//               variant="outline"
//               className={`font-mono text-[10px] uppercase tracking-wider ${t.badge}`}
//             >
//               {leader.badge}
//             </Badge>
//             <span className="rounded-md border border-white/10 bg-[#090D16]/90 px-2 py-0.5 font-mono text-[10px] text-slate-300">
//               {leader.experience}
//             </span>
//           </div>

//           {/* Qualification Line */}
//           <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
//             <Award className="h-3.5 w-3.5 shrink-0 text-[#00D2FF]/80" />
//             <span>{leader.qualification}</span>
//           </div>

//           {/* Primary Bio Paragraph */}
//           <p className="mt-4 text-sm leading-relaxed text-slate-300">
//             {leader.summary}
//           </p>

//           {/* Expandable Additional Bio */}
//           <AnimatePresence initial={false}>
//             {expanded && (
//               <motion.div
//                 key="details"
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: "auto" }}
//                 exit={{ opacity: 0, height: 0 }}
//                 transition={{ duration: 0.28, ease: "easeInOut" }}
//                 className="overflow-hidden"
//               >
//                 <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-slate-400">
//                   {leader.details}
//                 </p>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>

//         {/* Footer Actions: Read Less / Read More + Direct LinkedIn Link */}
//         <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
//           <button
//             type="button"
//             onClick={() => setExpanded((prev) => !prev)}
//             className={`inline-flex items-center gap-1 font-mono text-xs font-semibold transition-colors ${t.roleText} hover:underline`}
//           >
//             <span>{expanded ? "Read Less" : "Read More"}</span>
//             {expanded ? (
//               <ChevronUp className="h-3.5 w-3.5" />
//             ) : (
//               <ChevronDown className="h-3.5 w-3.5" />
//             )}
//           </button>

//           <a
//             href={leader.linkedinUrl}
//             target="_blank"
//             rel="noreferrer"
//             className="group/link inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition-colors hover:text-white"
//           >
//             <LinkedinIcon className="h-3.5 w-3.5 text-[#00D2FF] transition-transform duration-200 group-hover/link:scale-110" />
//             <span>LinkedIn</span>
//             <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
//           </a>
//         </div>
//       </div>
//     </motion.article>
//   );
// }

// export default function ManagementPage() {
//   const [scrollMotionEnabled, setScrollMotionEnabled] = useState(true);
//   const [maxHorizontalShift, setMaxHorizontalShift] = useState(0);

//   const pinSectionRef = useRef(null);
//   const viewportBoxRef = useRef(null);
//   const trackRef = useRef(null);

//   useLayoutEffect(() => {
//     const measureTrack = () => {
//       if (!viewportBoxRef.current || !trackRef.current) return;
//       const viewportWidth = viewportBoxRef.current.clientWidth;
//       const trackWidth = trackRef.current.scrollWidth;
//       setMaxHorizontalShift(Math.max(0, trackWidth - viewportWidth + 16));
//     };

//     measureTrack();
//     window.addEventListener("resize", measureTrack);
//     return () => window.removeEventListener("resize", measureTrack);
//   }, [scrollMotionEnabled]);

//   const { scrollYProgress } = useScroll({
//     target: pinSectionRef,
//     offset: ["start start", "end end"],
//   });

//   const horizontalX = useTransform(
//     scrollYProgress,
//     [0, 1],
//     [0, -maxHorizontalShift]
//   );

//   return (
//     <main
//       id="about-management"
//       className="relative bg-[#090D16] py-20 text-slate-100 md:py-28"
//     >
//       {/* Ambient Background Orbs */}
//       <motion.div
//         animate={{ x: [0, 35, 0], y: [0, -20, 0] }}
//         transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
//         className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#00D2FF]/10 blur-3xl"
//       />
//       <motion.div
//         animate={{ x: [0, -35, 0], y: [0, 25, 0] }}
//         transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//         className="pointer-events-none absolute bottom-12 right-1/5 h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl"
//       />

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {/* Page Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 24 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, ease: "easeOut" }}
//           className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end"
//         >
//           <div>
//             <div className="inline-flex items-center gap-2 rounded-full border border-[#00D2FF]/30 bg-[#00D2FF]/10 px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-[#00D2FF]">
//               <Building2 className="h-3.5 w-3.5" />
//               <span>GMMSPL Leadership &amp; Direction</span>
//             </div>

//             <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
//               GMMSPL{" "}
//               <span className="bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent">
//                 Vision, Mission
//               </span>{" "}
//               &amp; Management
//             </h1>
//           </div>

//           <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
//             Guided by decades of mechanical engineering, OEM/SME manufacturing
//             depth, and software leadership—driving cost optimization, sustainable
//             design, and customer value across India.
//           </p>
//         </motion.div>

//         {/* GMMSPL Banner Strip */}
//         <motion.div
//           initial={{ opacity: 0, y: 18 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
//           className="mt-8 overflow-hidden rounded-2xl border border-[#00D2FF]/25 bg-[#0B1120]/90 p-2.5 shadow-[0_16px_45px_rgba(0,0,0,0.45)] sm:p-3"
//         >
//           <div className="overflow-hidden rounded-xl border border-white/10 bg-[#060A13]">
//             <img
//               src={gmmsplBanner}
//               alt="GMMSPL - Your Innovations, Our Solutions - CAD, CAM, PLM, Automation, Digital Engineering"
//               className="max-h-64 w-full object-cover object-center sm:max-h-72"
//             />
//           </div>
//         </motion.div>

//         {/* Vision & Mission Section */}
//         <section aria-label="GMMSPL Vision and Mission" className="mt-12">
//           <div className="mb-5 flex items-center justify-between">
//             <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
//               // GMMSPL VISION STATEMENT
//             </span>
//             <span className="hidden font-mono text-xs text-slate-400 sm:inline">
//               Purpose &amp; Core Commitment
//             </span>
//           </div>

//           <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//             {/* Vision Card (Enters from Left) */}
//             <motion.div
//               initial={{ opacity: 0, x: -42, y: 12 }}
//               whileInView={{ opacity: 1, x: 0, y: 0 }}
//               viewport={{ once: true, amount: 0.25 }}
//               transition={{ duration: 0.5, ease: "easeOut" }}
//               whileHover={{ y: -5 }}
//               className="group relative overflow-hidden rounded-2xl border border-[#00D2FF]/30 bg-gradient-to-br from-[#0E1929] via-[#0B101D] to-[#090D16] p-7 shadow-[0_0_35px_rgba(0,210,255,0.08)] transition-all duration-300 hover:border-[#00D2FF]/75 hover:shadow-[0_18px_45px_rgba(0,210,255,0.16)] sm:p-8"
//             >
//               <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#00D2FF] to-cyan-300 transition-transform duration-300 group-hover:scale-x-100" />
//               <div className="flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D2FF]/40 bg-[#00D2FF]/15 text-[#00D2FF] transition-transform duration-300 group-hover:scale-110">
//                     <Compass className="h-5 w-5" />
//                   </div>
//                   <div>
//                     <span className="font-mono text-[10px] uppercase tracking-widest text-[#00D2FF]">
//                       {VISION_DATA.tag}
//                     </span>
//                     <h2 className="font-display text-2xl font-bold text-white">
//                       {VISION_DATA.label}
//                     </h2>
//                   </div>
//                 </div>
//                 <Sparkles className="h-4 w-4 text-[#00D2FF]/70 transition-transform duration-300 group-hover:rotate-12 group-hover:text-[#00D2FF]" />
//               </div>

//               <h3 className="mt-5 font-display text-base font-semibold text-cyan-200">
//                 {VISION_DATA.title}
//               </h3>
//               <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
//                 {VISION_DATA.body}
//               </p>
//             </motion.div>

//             {/* Mission Card (Enters from Right) */}
//             <motion.div
//               initial={{ opacity: 0, x: 42, y: 12 }}
//               whileInView={{ opacity: 1, x: 0, y: 0 }}
//               viewport={{ once: true, amount: 0.25 }}
//               transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
//               whileHover={{ y: -5 }}
//               className="group relative overflow-hidden rounded-2xl border border-[#FF6B00]/30 bg-gradient-to-br from-[#1C120E] via-[#0B101D] to-[#090D16] p-7 shadow-[0_0_35px_rgba(255,107,0,0.08)] transition-all duration-300 hover:border-[#FF6B00]/75 hover:shadow-[0_18px_45px_rgba(255,107,0,0.16)] sm:p-8"
//             >
//               <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#FF6B00] via-amber-400 to-[#00D2FF] transition-transform duration-300 group-hover:scale-x-100" />
//               <div className="flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF6B00]/40 bg-[#FF6B00]/15 text-[#FF6B00] transition-transform duration-300 group-hover:scale-110">
//                     <Target className="h-5 w-5" />
//                   </div>
//                   <div>
//                     <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF6B00]">
//                       {MISSION_DATA.tag}
//                     </span>
//                     <h2 className="font-display text-2xl font-bold text-white">
//                       {MISSION_DATA.label}
//                     </h2>
//                   </div>
//                 </div>
//                 <Users className="h-4 w-4 text-[#FF6B00]/70 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#FF6B00]" />
//               </div>

//               <h3 className="mt-5 font-display text-base font-semibold text-orange-200">
//                 {MISSION_DATA.title}
//               </h3>
//               <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
//                 {MISSION_DATA.body}
//               </p>
//             </motion.div>
//           </div>
//         </section>

//         {/* Management Team Section */}
//         <section
//           ref={pinSectionRef}
//           aria-label="Management Team"
//           className={`mt-20 ${scrollMotionEnabled ? "relative h-[240vh]" : ""}`}
//         >
//           <div
//             className={
//               scrollMotionEnabled
//                 ? "sticky top-24 overflow-hidden pt-2 pb-8"
//                 : ""
//             }
//           >
//             <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
//               <div>
//                 <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
//                   // LEADERSHIP COUNCIL
//                 </span>
//                 <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
//                   Management Team
//                 </h2>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Button
//                   type="button"
//                   variant="outline"
//                   size="sm"
//                   onClick={() => setScrollMotionEnabled((prev) => !prev)}
//                   className="border-white/15 bg-white/[0.04] font-mono text-xs text-slate-200 hover:border-[#00D2FF]/50 hover:bg-white/10 hover:text-white"
//                 >
//                   {scrollMotionEnabled
//                     ? "Horizontal Scroll Glide: ON"
//                     : "Grid View: ON"}
//                 </Button>
//               </div>
//             </div>

//             {scrollMotionEnabled ? (
//               <div ref={viewportBoxRef} className="mt-8 overflow-hidden py-3">
//                 <motion.div
//                   ref={trackRef}
//                   style={{ x: horizontalX }}
//                   className="flex w-max gap-6 px-1 will-change-transform"
//                 >
//                   {MANAGEMENT_TEAM.map((leader, idx) => (
//                     <LeaderCard
//                       key={leader.id}
//                       leader={leader}
//                       index={idx}
//                       isHorizontalTrack={true}
//                     />
//                   ))}
//                 </motion.div>
//               </div>
//             ) : (
//               <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
//                 {MANAGEMENT_TEAM.map((leader, idx) => (
//                   <LeaderCard
//                     key={leader.id}
//                     leader={leader}
//                     index={idx}
//                     isHorizontalTrack={false}
//                   />
//                 ))}
//               </div>
//             )}
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }



import React, { useEffect, useRef, useState, useLayoutEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useMotionTemplate,
  useReducedMotion,
  animate,
  AnimatePresence,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  Target,
  Compass,
  ChevronDown,
  ChevronUp,
  Award,
  Users,
  Sparkles,
  ArrowUpRight,
  Building2,
  Lightbulb,
  ShieldCheck,
  Handshake,
  Leaf,
  MousePointer2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import gmmsplBanner from "@/assets/common/GMMSPL Futuristic Engineering Banner.png";
import manishPic from "@/assets/management pic/Manish-150x150.jpg";
import girishPic from "@/assets/management pic/Girish-768x768.jpg";
import akshayPic from "@/assets/management pic/Akshay-150x150.jpg";
import kamleshPic from "@/assets/management pic/kamlesh-150x150.jpg";

/* -------------------------------------------------------------------------- */
/*  ICONS                                                                     */
/* -------------------------------------------------------------------------- */
function LinkedinIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  DATA                                                                      */
/* -------------------------------------------------------------------------- */
const VISION_DATA = {
  label: "VISION",
  tag: "// STRATEGIC HORIZON",
  title: "Leading Engineering Services in India",
  body: "To be recognized as the leading engineering services company in India, committed to delivering innovative solutions for cost reduction, increased profitability, sustainable design, and ethical standards.",
  chips: ["Innovation", "Cost Reduction", "Sustainable Design", "Ethics"],
};

const MISSION_DATA = {
  label: "MISSION",
  tag: "// MANUFACTURING PARTNERSHIP",
  title: "Performance, Efficiency & Sustainable Impact",
  body: "Our mission is to partner with manufacturers to provide cutting-edge engineering design solutions that optimize product performance, enhance efficiency, and minimize environmental impact. We aim to exceed customer expectations by delivering superior value, fostering a culture of collaboration and empowerment among our employees, and making a positive impact on the communities we serve.",
  chips: ["Performance", "Efficiency", "Collaboration", "Community"],
};

const STATS = [
  { label: "Years Leadership Experience", value: 25, suffix: "+" },
  { label: "Satisfied Customers", value: 650, suffix: "+" },
  { label: "Engineering & Growth Team", value: 40, suffix: "+" },
  { label: "Years of Operation", value: 9, suffix: "+" },
];

const CORE_VALUES = [
  { title: "Innovation", text: "Engineering ideas that cut cost and lift product performance.", icon: Lightbulb, theme: "cyan" },
  { title: "Integrity", text: "Ethical standards in every quote, project and support call.", icon: ShieldCheck, theme: "emerald" },
  { title: "Collaboration", text: "We work as an extended arm of our customers' teams.", icon: Handshake, theme: "orange" },
  { title: "Sustainability", text: "Design choices that minimise environmental impact.", icon: Leaf, theme: "emerald" },
];

const MANAGEMENT_TEAM = [
  {
    id: "manish-bhargava",
    name: "Manish Bhargava",
    role: "Director",
    badge: "Founder & Director",
    initials: "MB",
    photo: manishPic,
    theme: "cyan",
    from: "left",
    experience: "20+ Yrs Exp",
    qualification: "B.E. Mechanical · Mumbai University",
    linkedinUrl: "https://www.linkedin.com/in/manish-bhargava-b92755b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    summary:
      "Heading the company as founder and director is Mr. Manish Bhargava, who takes it upon himself to provide overall strategic direction, infuse high performance standards, and spearhead the operational success of GMMSPL.",
    details:
      "He has done his Bachelor’s in Mechanical Engineering from Mumbai University and has over 20 years of experience in technology sales and consulting services. He has a strong background in developing and implementing strategic plans, leading high performance teams, and upscaling company profitability.",
  },
  {
    id: "girish-kulkarni",
    name: "Girish Kulkarni",
    role: "Director",
    badge: "OEM & SME Strategy",
    initials: "GK",
    photo: girishPic,
    theme: "orange",
    from: "bottom",
    experience: "25+ Yrs Exp",
    qualification: "Qualified Engineer · OEM & SME",
    linkedinUrl: "https://www.linkedin.com/in/girishpkulkarni?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    summary:
      "Bringing to the forefront a 25-year experience spanning the OEM and SME segments, Girish Kulkarni has held key positions across different industry verticals, right from Automotive and Industrial Machinery to Tier 1 and 2 suppliers and heavy engineering.",
    details:
      "A qualified engineer, he has an in-depth understanding of manufacturing and has worked with numerous customers in the past to setup and implement digital design and manufacturing initiatives.",
  },
  {
    id: "akshay-rathod",
    name: "Akshay Rathod",
    role: "Partner – Software Business Unit",
    badge: "Software Business Partner",
    initials: "AR",
    photo: akshayPic,
    theme: "emerald",
    from: "bottom",
    experience: "Software SBU Lead",
    qualification: "B.E. Mechanical · Pune University",
    linkedinUrl: "https://www.linkedin.com/in/akshay-rathod-bab652b1?utm_source=share_via&utm_content=profile&utm_medium=member_android ",
    summary:
      "A Mechanical Engineer from Pune University, Akshay combines strong technical know-how with sharp commercial insight. Starting as a Creo trainer and Application Engineer, he took on the techno-commercial role at GMMSPL and steadily built a high-performing software division.",
    details:
      "He has been instrumental in growing a dedicated team from the ground up and driving strong customer success through solution-driven engagement. His leadership and commitment to delivering value earned him a partner role in GMMSPL’s journey.",
  },
  {
    id: "kamlesh-joshi",
    name: "Kamlesh Joshi",
    role: "Manager – Technical",
    badge: "Technical Leadership",
    initials: "KJ",
    photo: kamleshPic,
    theme: "cyan",
    from: "right",
    experience: "Since 2018 at GMMSPL",
    qualification: "Mechanical Engineer · Technical Lead",
    linkedinUrl: "https://www.linkedin.com/in/kamlesh-kailas-joshi-a35a78113?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    summary:
      "A Mechanical Engineer by qualification, Kamlesh began his journey with GMMSPL in 2018 as an Application Support Engineer. Over the years, he has consistently demonstrated deep technical strength and a strong work ethic, steadily growing into the role of Manager – Technical.",
    details:
      "Kamlesh is known for his curiosity and hunger to learn, often going beyond his responsibilities to master new tools and domains. His ability to adapt and his commitment to excellence have made him a dependable pillar of the technical team. He continues to play a key role in strengthening delivery and mentoring the next generation of engineers at GMMSPL.",
  },
];

/* -------------------------------------------------------------------------- */
/*  THEMES                                                                    */
/* -------------------------------------------------------------------------- */
const LEADER_THEMES = {
  cyan: {
    gradientBorder:
      "linear-gradient(125deg, rgba(0,210,255,0.75), rgba(14,165,233,0.2), rgba(255,107,0,0.65), rgba(0,210,255,0.75))",
    avatarRing: "from-[#00D2FF]/30 via-[#0EA5E9]/15 to-[#090D16] border-[#00D2FF]/60 text-[#00D2FF]",
    roleText: "text-[#00D2FF]",
    badge: "border-[#00D2FF]/35 bg-[#00D2FF]/10 text-cyan-200",
    glowHover: "hover:shadow-[0_20px_50px_rgba(0,210,255,0.2)]",
    linkedinBtn:
      "border-[#00D2FF]/40 bg-[#00D2FF]/10 text-[#00D2FF] hover:border-[#00D2FF] hover:bg-[#00D2FF] hover:text-[#090D16] hover:shadow-[0_0_22px_rgba(0,210,255,0.5)]",
    topLine: "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00]",
    spot: "rgba(0,210,255,0.16)",
    dot: "bg-[#00D2FF]",
  },
  orange: {
    gradientBorder:
      "linear-gradient(125deg, rgba(255,107,0,0.8), rgba(251,146,60,0.25), rgba(0,210,255,0.6), rgba(255,107,0,0.8))",
    avatarRing: "from-[#FF6B00]/30 via-amber-500/15 to-[#090D16] border-[#FF6B00]/60 text-[#FF6B00]",
    roleText: "text-[#FF6B00]",
    badge: "border-[#FF6B00]/35 bg-[#FF6B00]/10 text-orange-200",
    glowHover: "hover:shadow-[0_20px_50px_rgba(255,107,0,0.2)]",
    linkedinBtn:
      "border-[#FF6B00]/40 bg-[#FF6B00]/10 text-[#FF6B00] hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-white hover:shadow-[0_0_22px_rgba(255,107,0,0.5)]",
    topLine: "bg-gradient-to-r from-[#FF6B00] via-amber-400 to-[#00D2FF]",
    spot: "rgba(255,107,0,0.16)",
    dot: "bg-[#FF6B00]",
  },
  emerald: {
    gradientBorder:
      "linear-gradient(125deg, rgba(16,185,129,0.75), rgba(52,211,153,0.2), rgba(0,210,255,0.65), rgba(16,185,129,0.75))",
    avatarRing: "from-emerald-500/30 via-teal-500/15 to-[#090D16] border-emerald-400/60 text-emerald-400",
    roleText: "text-emerald-400",
    badge: "border-emerald-500/35 bg-emerald-500/10 text-emerald-200",
    glowHover: "hover:shadow-[0_20px_50px_rgba(16,185,129,0.2)]",
    linkedinBtn:
      "border-emerald-400/40 bg-emerald-500/10 text-emerald-400 hover:border-emerald-400 hover:bg-emerald-400 hover:text-[#090D16] hover:shadow-[0_0_22px_rgba(16,185,129,0.5)]",
    topLine: "bg-gradient-to-r from-emerald-400 via-teal-300 to-[#00D2FF]",
    spot: "rgba(16,185,129,0.16)",
    dot: "bg-emerald-400",
  },
};

const VM_THEMES = {
  cyan: {
    card: "border-[#00D2FF]/30 bg-gradient-to-br from-[#0E1929] via-[#0B101D] to-[#090D16] shadow-[0_0_35px_rgba(0,210,255,0.08)] hover:shadow-[0_18px_45px_rgba(0,210,255,0.18)]",
    conic: "conic-gradient(from 0deg, transparent 0deg, #00D2FF 70deg, transparent 140deg, #FF6B00 230deg, transparent 300deg)",
    icon: "border-[#00D2FF]/40 bg-[#00D2FF]/15 text-[#00D2FF]",
    tag: "text-[#00D2FF]",
    sub: "text-cyan-200",
    chip: "border-[#00D2FF]/30 bg-[#00D2FF]/10 text-cyan-200",
    spot: "rgba(0,210,255,0.14)",
    bar: "bg-gradient-to-r from-[#00D2FF] to-cyan-300",
  },
  orange: {
    card: "border-[#FF6B00]/30 bg-gradient-to-br from-[#1C120E] via-[#0B101D] to-[#090D16] shadow-[0_0_35px_rgba(255,107,0,0.08)] hover:shadow-[0_18px_45px_rgba(255,107,0,0.18)]",
    conic: "conic-gradient(from 0deg, transparent 0deg, #FF6B00 70deg, transparent 140deg, #00D2FF 230deg, transparent 300deg)",
    icon: "border-[#FF6B00]/40 bg-[#FF6B00]/15 text-[#FF6B00]",
    tag: "text-[#FF6B00]",
    sub: "text-orange-200",
    chip: "border-[#FF6B00]/30 bg-[#FF6B00]/10 text-orange-200",
    spot: "rgba(255,107,0,0.14)",
    bar: "bg-gradient-to-r from-[#FF6B00] via-amber-400 to-[#00D2FF]",
  },
};

const VALUE_THEMES = {
  cyan: {
    card: "hover:border-[#00D2FF]/70 hover:shadow-[0_16px_45px_rgba(0,210,255,0.18)]",
    icon: "text-[#00D2FF] group-hover:border-[#00D2FF]/60 group-hover:bg-[#00D2FF]/15",
    line: "bg-gradient-to-r from-[#00D2FF] to-cyan-300",
    glow: "bg-[#00D2FF]/20",
  },
  emerald: {
    card: "hover:border-emerald-400/70 hover:shadow-[0_16px_45px_rgba(16,185,129,0.18)]",
    icon: "text-emerald-400 group-hover:border-emerald-400/60 group-hover:bg-emerald-500/15",
    line: "bg-gradient-to-r from-emerald-400 to-teal-300",
    glow: "bg-emerald-500/20",
  },
  orange: {
    card: "hover:border-[#FF6B00]/70 hover:shadow-[0_16px_45px_rgba(255,107,0,0.18)]",
    icon: "text-[#FF6B00] group-hover:border-[#FF6B00]/60 group-hover:bg-[#FF6B00]/15",
    line: "bg-gradient-to-r from-[#FF6B00] to-amber-400",
    glow: "bg-[#FF6B00]/20",
  },
};

/* -------------------------------------------------------------------------- */
/*  HELPERS                                                                   */
/* -------------------------------------------------------------------------- */
function getInitialFromDirection(dir) {
  if (dir === "left") return { opacity: 0, x: -48, y: 14 };
  if (dir === "right") return { opacity: 0, x: 48, y: 14 };
  return { opacity: 0, x: 0, y: 36 };
}

function Counter({ to, suffix = "", duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: "easeOut", onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/** Mouse-follow spotlight: returns motion values + handlers + background template */
function useSpotlight(color) {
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

/** 3D tilt wrapper */
function Tilt({ children, className = "", max = 7, disabled = false }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sy = useSpring(ry, { stiffness: 180, damping: 18 });

  if (disabled) return <div className={className}>{children}</div>;

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      onMouseMove={move}
      onMouseLeave={leave}
      style={{ rotateX: sx, rotateY: sy, transformPerspective: 1000, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const HEADING_WORDS = [
  { t: "GMMSPL", grad: false },
  { t: "Vision,", grad: true },
  { t: "Mission", grad: true },
  { t: "&", grad: false },
  { t: "Management", grad: false },
];

/* -------------------------------------------------------------------------- */
/*  HERO                                                                      */
/* -------------------------------------------------------------------------- */
function PageHeader({ reduce }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end"
    >
      <div>
        <motion.div
          initial={{ opacity: 0, y: -14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#00D2FF]/30 bg-[#00D2FF]/10 px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-[#00D2FF]"
        >
          <Building2 className="h-3.5 w-3.5" />
          <span>GMMSPL Leadership &amp; Direction</span>
          {!reduce && (
            <motion.span
              aria-hidden="true"
              animate={{ x: ["-120%", "320%"] }}
              transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          )}
        </motion.div>

        <h1 className="mt-4 flex flex-wrap gap-x-3 font-display text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
          {HEADING_WORDS.map((w, i) => (
            <span key={w.t} className="inline-block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className={`inline-block ${
                  w.grad
                    ? "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent"
                    : ""
                }`}
              >
                {w.t}
              </motion.span>
            </span>
          ))}
        </h1>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.5 }}
        className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
      >
        Guided by decades of mechanical engineering, OEM/SME manufacturing depth,
        and software leadership—driving cost optimization, sustainable design, and
        customer value across India.
      </motion.p>
    </motion.div>
  );
}

function ParallaxBanner({ reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
      className="group relative mt-8 overflow-hidden rounded-2xl border border-[#00D2FF]/25 bg-[#0B1120]/90 p-2.5 shadow-[0_16px_45px_rgba(0,0,0,0.45)] transition-all duration-500 hover:border-[#00D2FF]/60 hover:shadow-[0_20px_60px_rgba(0,210,255,0.2)] sm:p-3"
    >
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#060A13]">
        <div className="h-52 overflow-hidden sm:h-64 md:h-72">
          <motion.img
            src={gmmsplBanner}
            alt="GMMSPL - Your Innovations, Our Solutions - CAD, CAM, PLM, Automation, Digital Engineering"
            style={reduce ? undefined : { y, scale: 1.18 }}
            className="h-full w-full object-cover object-center transition-[filter] duration-500 group-hover:brightness-110"
          />
        </div>
        {/* edge fade + light sweep */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A13]/60 via-transparent to-transparent" />
        {!reduce && (
          <motion.div
            aria-hidden="true"
            animate={{ x: ["-120%", "320%"] }}
            transition={{ duration: 5, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.10] to-transparent"
          />
        )}
        {/* corner brackets */}
        {["left-2 top-2 border-l-2 border-t-2", "right-2 top-2 border-r-2 border-t-2", "left-2 bottom-2 border-l-2 border-b-2", "right-2 bottom-2 border-r-2 border-b-2"].map((c) => (
          <span
            key={c}
            className={`pointer-events-none absolute h-5 w-5 border-[#00D2FF]/70 transition-all duration-300 group-hover:h-8 group-hover:w-8 ${c}`}
          />
        ))}
      </div>
    </motion.div>
  );
}

function StatsStrip() {
  return (
    <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90 lg:grid-cols-4">
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
          className="group relative border-b border-white/10 p-6 transition-colors duration-300 hover:bg-white/[0.04] sm:p-7 lg:border-b-0 lg:border-r last:border-r-0"
        >
          <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#00D2FF] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
          <div
            className={`font-display text-3xl font-bold transition-transform duration-300 group-hover:origin-left group-hover:scale-105 sm:text-4xl ${
              i % 2 === 0 ? "text-[#00D2FF]" : "text-[#FF6B00]"
            }`}
          >
            <Counter to={s.value} suffix={s.suffix} />
          </div>
          <div className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400 group-hover:text-slate-200">
            {s.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  VISION / MISSION CARD                                                     */
/* -------------------------------------------------------------------------- */
function VisionMissionCard({ data, variant, icon: Icon, accentIcon: AccentIcon, from, reduce }) {
  const t = VM_THEMES[variant];
  const { background, onMove } = useSpotlight(t.spot);

  return (
    <motion.div
      initial={{ opacity: 0, x: from === "left" ? -50 : 50, y: 14 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: from === "left" ? 0 : 0.1, ease: "easeOut" }}
      whileHover={reduce ? undefined : { y: -6 }}
      onMouseMove={onMove}
      className="group relative overflow-hidden rounded-2xl p-[1.5px] transition-all duration-300"
    >
      {/* rotating glow border (visible on hover) */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -inset-[60%] opacity-40 transition-opacity duration-500 group-hover:opacity-100"
          style={{ backgroundImage: t.conic }}
        />
      )}

      <div
        className={`relative h-full overflow-hidden rounded-[15px] border p-7 transition-all duration-300 sm:p-8 ${t.card}`}
      >
        <motion.div
          aria-hidden="true"
          style={{ background }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${t.bar}`} />

        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`relative flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${t.icon}`}>
              {!reduce && (
                <motion.span
                  animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-0 rounded-xl border border-current"
                />
              )}
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <span className={`font-mono text-[10px] uppercase tracking-widest ${t.tag}`}>{data.tag}</span>
              <h2 className="font-display text-2xl font-bold text-white">{data.label}</h2>
            </div>
          </div>
          <AccentIcon className={`h-4 w-4 opacity-70 transition-all duration-300 group-hover:rotate-12 group-hover:scale-125 group-hover:opacity-100 ${t.tag}`} />
        </div>

        <h3 className={`relative mt-5 font-display text-base font-semibold ${t.sub}`}>{data.title}</h3>
        <p className="relative mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">{data.body}</p>

        <div className="relative mt-5 flex flex-wrap gap-2">
          {data.chips.map((c, i) => (
            <motion.span
              key={c}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.07, type: "spring", stiffness: 260, damping: 18 }}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] ${t.chip}`}
            >
              {c}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  CORE VALUES                                                               */
/* -------------------------------------------------------------------------- */
function CoreValues({ reduce }) {
  return (
    <section aria-label="Core values" className="mt-16">
      <div className="mb-6">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">// WHAT WE STAND FOR</span>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
          Core Values
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CORE_VALUES.map((v, i) => {
          const t = VALUE_THEMES[v.theme];
          const Icon = v.icon;
          return (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              whileHover={reduce ? undefined : { y: -8 }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111827]/75 p-6 transition-all duration-300 ${t.card}`}
            >
              <span className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${t.line}`} />
              <span className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${t.glow}`} />
              <div className={`relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#090D16] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 ${t.icon}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="relative mt-4 font-display text-lg font-bold text-white">{v.title}</h3>
              <p className="relative mt-1.5 text-sm leading-relaxed text-slate-400 transition-colors group-hover:text-slate-300">
                {v.text}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  LEADERS                                                                   */
/* -------------------------------------------------------------------------- */
function LeaderAvatar({ leader, themeStyle, reduce }) {
  const [imgError, setImgError] = useState(false);
  return (
    <motion.div whileHover={{ scale: 1.06 }} transition={{ duration: 0.3 }} className="relative shrink-0">
      {!reduce && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className={`pointer-events-none absolute inset-0 rounded-2xl border-2 ${themeStyle.avatarRing.split(" ").find((c) => c.startsWith("border-"))}`}
        />
      )}
      <div
        className={`relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-2 bg-gradient-to-br font-display text-2xl font-bold shadow-lg sm:h-28 sm:w-28 ${themeStyle.avatarRing}`}
      >
        {leader.photo && !imgError ? (
          <img
            src={leader.photo}
            alt={leader.name}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-110"
          />
        ) : (
          <span>{leader.initials}</span>
        )}
      </div>
    </motion.div>
  );
}

function LeaderCard({ leader, index, isHorizontalTrack, active, reduce }) {
  const [expanded, setExpanded] = useState(false);
  const t = LEADER_THEMES[leader.theme] || LEADER_THEMES.cyan;
  const { background, onMove } = useSpotlight(t.spot);

  return (
    <motion.article
      initial={getInitialFromDirection(leader.from)}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      className={isHorizontalTrack ? "w-[86vw] max-w-[440px] shrink-0 sm:w-[420px] lg:w-[450px]" : "w-full"}
    >
      <Tilt disabled={reduce} className="h-full">
        <div
          onMouseMove={onMove}
          className={`group relative h-full rounded-2xl p-[1.5px] transition-all duration-300 ${t.glowHover} ${
            active ? "shadow-[0_0_0_1px_rgba(255,255,255,0.08)]" : ""
          }`}
          style={{ backgroundImage: t.gradientBorder, backgroundSize: "240% 240%" }}
        >
          {/* animated gradient border */}
          <motion.div
            aria-hidden="true"
            animate={reduce ? undefined : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-75 transition-opacity duration-300 group-hover:opacity-100"
            style={{ backgroundImage: t.gradientBorder, backgroundSize: "240% 240%" }}
          />

          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#0B101D]/98 p-6 backdrop-blur-xl sm:p-7">
            {/* mouse spotlight */}
            <motion.div
              aria-hidden="true"
              style={{ background }}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${t.topLine}`} />
            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-transform duration-700 group-hover:translate-x-full" />

            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-4">
                  <LeaderAvatar leader={leader} themeStyle={t} reduce={reduce} />
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {leader.name}
                    </h3>
                    <p className={`mt-0.5 text-sm font-semibold ${t.roleText}`}>{leader.role}</p>
                  </div>
                </div>

                <motion.a
                  href={leader.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${leader.name} on LinkedIn`}
                  title={`Connect with ${leader.name} on LinkedIn`}
                  whileHover={{ scale: 1.12, rotate: 4 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${t.linkedinBtn}`}
                >
                  {!reduce && (
                    <motion.span
                      animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0, 0.35] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                      className="pointer-events-none absolute inset-0 rounded-xl border border-current"
                    />
                  )}
                  <LinkedinIcon className="h-4 w-4" />
                </motion.a>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Badge variant="outline" className={`font-mono text-[10px] uppercase tracking-wider ${t.badge}`}>
                  {leader.badge}
                </Badge>
                <span className="rounded-md border border-white/10 bg-[#090D16]/90 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                  {leader.experience}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                <Award className="h-3.5 w-3.5 shrink-0 text-[#00D2FF]/80" />
                <span>{leader.qualification}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{leader.summary}</p>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-slate-400">
                      {leader.details}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative mt-6 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={() => setExpanded((p) => !p)}
                aria-expanded={expanded}
                className={`inline-flex items-center gap-1 font-mono text-xs font-semibold transition-colors ${t.roleText} hover:underline`}
              >
                <span>{expanded ? "Read Less" : "Read More"}</span>
                {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>

              <a
                href={leader.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition-colors hover:text-white"
              >
                <LinkedinIcon className="h-3.5 w-3.5 text-[#00D2FF] transition-transform duration-200 group-hover/link:scale-110" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}

/* -------------------------------------------------------------------------- */
/*  CTA                                                                       */
/* -------------------------------------------------------------------------- */
function LeadershipCta({ reduce }) {
  return (
    <motion.section
      aria-label="Work with us"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="mt-10"
    >
      <div className="group relative overflow-hidden rounded-3xl border border-[#00D2FF]/25 bg-gradient-to-br from-[#0B1724] via-[#111827] to-[#160E0A] p-8 text-center transition-all duration-300 hover:border-[#00D2FF]/60 hover:shadow-[0_0_60px_rgba(0,210,255,0.2)] sm:p-12">
        <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00]" />
        {!reduce && (
          <motion.span
            aria-hidden="true"
            animate={{ x: ["-100%", "300%"] }}
            transition={{ duration: 6, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
          />
        )}
        <h2 className="relative font-display text-2xl font-bold text-white sm:text-4xl">
          Let&apos;s engineer your next success together
        </h2>
        <p className="relative mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
          Talk to our leadership and technical team about CAD, PLM, simulation or talent for your next project.
        </p>
        <div className="relative mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00D2FF] to-[#0088CE] px-6 py-3 text-sm font-semibold text-[#06101C] transition-all hover:shadow-[0_0_30px_rgba(0,210,255,0.45)]"
          >
            Contact Us <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/about/milestones"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#FF6B00]/70 hover:text-[#FF6B00] hover:shadow-[0_0_24px_rgba(255,107,0,0.25)]"
          >
            Our Milestone Journey
          </Link>
        </div>
      </div>
    </motion.section>
  );
}

/* -------------------------------------------------------------------------- */
/*  PAGE                                                                      */
/* -------------------------------------------------------------------------- */
export default function ManagementPage() {
  const reduce = useReducedMotion();
  const [scrollMotionEnabled, setScrollMotionEnabled] = useState(true);
  const [maxHorizontalShift, setMaxHorizontalShift] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);

  const pinSectionRef = useRef(null);
  const viewportBoxRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const measureTrack = () => {
      if (!viewportBoxRef.current || !trackRef.current) return;
      const viewportWidth = viewportBoxRef.current.clientWidth;
      const trackWidth = trackRef.current.scrollWidth;
      setMaxHorizontalShift(Math.max(0, trackWidth - viewportWidth + 16));
    };
    measureTrack();
    window.addEventListener("resize", measureTrack);
    return () => window.removeEventListener("resize", measureTrack);
  }, [scrollMotionEnabled]);

  // page progress bar
  const { scrollYProgress: pageProgress } = useScroll();
  const pageBar = useSpring(pageProgress, { stiffness: 120, damping: 30 });

  // pinned horizontal glide progress
  const { scrollYProgress } = useScroll({
    target: pinSectionRef,
    offset: ["start start", "end end"],
  });
  const horizontalX = useTransform(scrollYProgress, [0, 1], [0, -maxHorizontalShift]);
  const teamBar = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      MANAGEMENT_TEAM.length - 1,
      Math.max(0, Math.round(v * (MANAGEMENT_TEAM.length - 1)))
    );
    setActiveIdx(idx);
  });

  return (
    <main id="about-management" className="relative overflow-x-clip bg-[#090D16] py-20 text-slate-100 md:py-28">
      {/* top scroll progress bar */}
      <motion.div
        style={{ scaleX: reduce ? 0 : pageBar }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#00D2FF] via-emerald-400 to-[#FF6B00]"
      />

      {/* ambient background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(ellipse at 50% 20%, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 20%, black 20%, transparent 70%)",
        }}
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, 35, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#00D2FF]/10 blur-3xl"
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, -35, 0], y: [0, 25, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-12 right-[20%] h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageHeader reduce={reduce} />
        <ParallaxBanner reduce={reduce} />
        <StatsStrip />

        {/* Vision & Mission */}
        <section aria-label="GMMSPL Vision and Mission" className="mt-14">
          <div className="mb-5 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
              // GMMSPL VISION STATEMENT
            </span>
            <span className="hidden font-mono text-xs text-slate-400 sm:inline">Purpose &amp; Core Commitment</span>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <VisionMissionCard data={VISION_DATA} variant="cyan" icon={Compass} accentIcon={Sparkles} from="left" reduce={reduce} />
            <VisionMissionCard data={MISSION_DATA} variant="orange" icon={Target} accentIcon={Users} from="right" reduce={reduce} />
          </div>
        </section>

        <CoreValues reduce={reduce} />

        {/* Management Team */}
        <section
          ref={pinSectionRef}
          aria-label="Management Team"
          className={`mt-20 ${scrollMotionEnabled ? "relative h-[240vh]" : ""}`}
        >
          <div className={scrollMotionEnabled ? "sticky top-24 overflow-hidden pb-8 pt-2" : ""}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
                  // LEADERSHIP COUNCIL
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
                  Management Team
                </h2>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setScrollMotionEnabled((p) => !p)}
                className="border-white/15 bg-white/[0.04] font-mono text-xs text-slate-200 hover:border-[#00D2FF]/50 hover:bg-white/10 hover:text-white"
              >
                {scrollMotionEnabled ? "Horizontal Scroll Glide: ON" : "Grid View: ON"}
              </Button>
            </div>

            {scrollMotionEnabled && (
              <div className="mt-5 flex items-center gap-4">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    style={{ scaleX: reduce ? 1 : teamBar }}
                    className="h-full origin-left rounded-full bg-gradient-to-r from-[#00D2FF] via-emerald-400 to-[#FF6B00] shadow-[0_0_12px_rgba(0,210,255,0.6)]"
                  />
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {MANAGEMENT_TEAM.map((l, i) => (
                    <span
                      key={l.id}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === activeIdx
                          ? `w-6 ${LEADER_THEMES[l.theme].dot}`
                          : "w-2 bg-white/20"
                      }`}
                    />
                  ))}
                </div>
                <span className="hidden items-center gap-1 font-mono text-[11px] text-slate-400 sm:inline-flex">
                  <MousePointer2 className="h-3 w-3" /> Scroll to glide
                </span>
              </div>
            )}

            {scrollMotionEnabled ? (
              <div ref={viewportBoxRef} className="mt-6 overflow-hidden py-3">
                <motion.div ref={trackRef} style={{ x: horizontalX }} className="flex w-max gap-6 px-1 will-change-transform">
                  {MANAGEMENT_TEAM.map((leader, idx) => (
                    <LeaderCard
                      key={leader.id}
                      leader={leader}
                      index={idx}
                      isHorizontalTrack
                      active={idx === activeIdx}
                      reduce={reduce}
                    />
                  ))}
                </motion.div>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {MANAGEMENT_TEAM.map((leader, idx) => (
                  <LeaderCard
                    key={leader.id}
                    leader={leader}
                    index={idx}
                    isHorizontalTrack={false}
                    active={false}
                    reduce={reduce}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <LeadershipCta reduce={reduce} />
      </div>
    </main>
  );
}