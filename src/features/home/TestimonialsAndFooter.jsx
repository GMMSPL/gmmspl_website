// // import React, { useRef } from "react";
// // import { Link } from "react-router-dom";
// // import {
// //   motion,
// //   useInView,
// //   useMotionValue,
// //   useMotionTemplate,
// //   useReducedMotion,
// //   useScroll,
// //   useTransform,
// // } from "framer-motion";
// // import { Quote, ArrowUpRight, Mail, Sparkles } from "lucide-react";
// // import { Button } from "@/components/ui/button";

// // /* -------------------------------------------------------------------------- */
// // /*  THEMES (cycled across cards)                                              */
// // /* -------------------------------------------------------------------------- */
// // const THEMES = {
// //   cyan: {
// //     border: "hover:border-[#00D2FF]/60 hover:shadow-[0_16px_44px_rgba(0,210,255,0.16)]",
// //     conic:
// //       "conic-gradient(from 0deg, transparent 0deg, #00D2FF 70deg, transparent 140deg, #FF6B00 230deg, transparent 300deg)",
// //     quote: "text-[#00D2FF]/70 group-hover:text-[#00D2FF]",
// //     avatar: "border-[#00D2FF]/40 bg-[#00D2FF]/10 text-[#00D2FF]",
// //     line: "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00]",
// //     spot: "rgba(0,210,255,0.14)",
// //     role: "group-hover:text-cyan-200",
// //   },
// //   emerald: {
// //     border: "hover:border-emerald-400/60 hover:shadow-[0_16px_44px_rgba(16,185,129,0.16)]",
// //     conic:
// //       "conic-gradient(from 0deg, transparent 0deg, #10B981 70deg, transparent 140deg, #00D2FF 230deg, transparent 300deg)",
// //     quote: "text-emerald-400/70 group-hover:text-emerald-400",
// //     avatar: "border-emerald-400/40 bg-emerald-500/10 text-emerald-400",
// //     line: "bg-gradient-to-r from-emerald-400 via-teal-300 to-[#00D2FF]",
// //     spot: "rgba(16,185,129,0.14)",
// //     role: "group-hover:text-emerald-200",
// //   },
// //   orange: {
// //     border: "hover:border-[#FF6B00]/60 hover:shadow-[0_16px_44px_rgba(255,107,0,0.16)]",
// //     conic:
// //       "conic-gradient(from 0deg, transparent 0deg, #FF6B00 70deg, transparent 140deg, #00D2FF 230deg, transparent 300deg)",
// //     quote: "text-[#FF6B00]/70 group-hover:text-[#FF6B00]",
// //     avatar: "border-[#FF6B00]/40 bg-[#FF6B00]/10 text-[#FF6B00]",
// //     line: "bg-gradient-to-r from-[#FF6B00] via-amber-400 to-[#00D2FF]",
// //     spot: "rgba(255,107,0,0.14)",
// //     role: "group-hover:text-orange-200",
// //   },
// // };
// // const THEME_CYCLE = ["cyan", "emerald", "orange"];

// // /* -------------------------------------------------------------------------- */
// // /*  DATA                                                                      */
// // /*  First three are yours. The last three are shortened from client letters   */
// // /*  on gmmspl.com – edit or remove as you like.                               */
// // /* -------------------------------------------------------------------------- */
// // const TESTIMONIALS = [
// //   {
// //     company: "Dran Classic Automation Systems",
// //     role: "Top-Down Design & Concurrent Engineering",
// //     quote:
// //       "Consultative discussions helped us adopt a true top-down design and concurrent engineering approach with PTC Creo Essentials aligned to our design goals.",
// //   },
// //   {
// //     company: "Zeal Tech Automation",
// //     role: "Software Delivery & Technical Support",
// //     quote:
// //       "Timely software delivery and responsive support made GMMSPL a reliable technical partner across our engineering operations.",
// //   },
// //   {
// //     company: "WIBRO / Engineering Design Team",
// //     role: "Modeling, Schematics & BOM Outputs",
// //     quote:
// //       "Dedicated application engineers resolved complex modeling and piping schematic queries with practical methodologies and clean BOM outputs.",
// //   },
// //   {
// //     company: "Manoj Naik",
// //     role: "Continuous Technical Support",
// //     quote:
// //       "Your team stayed supportive and responsive through the lockdown, and we would gladly recommend your services to our business contacts.",
// //   },
// //   {
// //     company: "Deepak D Bisure",
// //     role: "Support, Training & Pricing Guidance",
// //     quote:
// //       "The technical team was available whenever we needed them, and the sales team answered pricing questions quickly so we could plan our budgets.",
// //   },
// //   {
// //     company: "Harish Shenoy",
// //     role: "Creo Modeling & Piping Schematics",
// //     quote:
// //       "The application team handled our serious queries with good alternatives, and Creo made piping schematics and BOM quantity outputs easy.",
// //   },
// // ];

// // const HEADING = "Trusted by Engineering Teams".split(" ");

// // function initials(name) {
// //   return name
// //     .replace(/[^A-Za-z ]/g, " ")
// //     .split(" ")
// //     .filter(Boolean)
// //     .slice(0, 2)
// //     .map((w) => w[0].toUpperCase())
// //     .join("");
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  TESTIMONIAL CARD                                                          */
// // /* -------------------------------------------------------------------------- */
// // function TestimonialCard({ item, idx, reduce }) {
// //   const t = THEMES[THEME_CYCLE[idx % THEME_CYCLE.length]];
// //   const mx = useMotionValue(-300);
// //   const my = useMotionValue(-300);
// //   const spot = useMotionTemplate`radial-gradient(300px circle at ${mx}px ${my}px, ${t.spot}, transparent 70%)`;

// //   const onMove = (e) => {
// //     const r = e.currentTarget.getBoundingClientRect();
// //     mx.set(e.clientX - r.left);
// //     my.set(e.clientY - r.top);
// //   };

// //   const fromX = idx % 3 === 0 ? -40 : idx % 3 === 2 ? 40 : 0;

// //   return (
// //     <motion.article
// //       onMouseMove={onMove}
// //       initial={{ opacity: 0, x: reduce ? 0 : fromX, y: 28 }}
// //       whileInView={{ opacity: 1, x: 0, y: 0 }}
// //       viewport={{ once: true, amount: 0.2 }}
// //       transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease: "easeOut" }}
// //       whileHover={reduce ? undefined : { y: -7 }}
// //       className="group relative flex rounded-2xl p-[1.5px]"
// //     >
// //       {/* rotating border glow */}
// //       <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
// //         {!reduce && (
// //           <motion.div
// //             aria-hidden="true"
// //             animate={{ rotate: 360 }}
// //             transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
// //             className="absolute -inset-[80%] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
// //             style={{ backgroundImage: t.conic }}
// //           />
// //         )}
// //       </div>

// //       <div
// //         className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[15px] border border-white/10 bg-[#111827]/90 p-6 transition-all duration-300 group-hover:bg-[#111827] ${t.border}`}
// //       >
// //         {/* spotlight */}
// //         <motion.div
// //           aria-hidden="true"
// //           style={{ background: spot }}
// //           className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
// //         />
// //         <span className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${t.line}`} />
// //         {/* oversized watermark quote */}
// //         <Quote className="pointer-events-none absolute -right-3 -top-3 h-24 w-24 rotate-12 text-white/[0.03] transition-all duration-500 group-hover:rotate-6 group-hover:text-white/[0.06]" />

// //         <div className="relative">
// //           <motion.div
// //             initial={{ scale: 0, rotate: -30 }}
// //             whileInView={{ scale: 1, rotate: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.2 }}
// //             className="inline-block"
// //           >
// //             <Quote className={`h-6 w-6 transition-transform duration-300 group-hover:scale-125 ${t.quote}`} />
// //           </motion.div>
// //           <p className="mt-4 text-sm leading-relaxed text-slate-300 transition-colors group-hover:text-slate-100">
// //             “{item.quote}”
// //           </p>
// //         </div>

// //         <div className="relative mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
// //           <div
// //             className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-display text-xs font-bold transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${t.avatar}`}
// //           >
// //             {initials(item.company)}
// //           </div>
// //           <div className="min-w-0">
// //             <div className="truncate font-display text-sm font-bold text-white">{item.company}</div>
// //             <div className={`mt-0.5 font-mono text-[11px] text-slate-400 transition-colors ${t.role}`}>{item.role}</div>
// //           </div>
// //         </div>
// //       </div>
// //     </motion.article>
// //   );
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  SECTION                                                                   */
// // /* -------------------------------------------------------------------------- */
// // export default function TestimonialsAndFooter() {
// //   const reduce = useReducedMotion();
// //   const sectionRef = useRef(null);

// //   // heading words start clipped, so trigger on the <h2> itself (a clipped child never "enters view")
// //   const headingRef = useRef(null);
// //   const headingIn = useInView(headingRef, { once: true, amount: 0.3 });

// //   const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
// //   const orbY = useTransform(scrollYProgress, [0, 1], [-70, 110]);
// //   const orbY2 = useTransform(scrollYProgress, [0, 1], [90, -90]);

// //   const ctaMx = useMotionValue(-300);
// //   const ctaMy = useMotionValue(-300);
// //   const ctaSpot = useMotionTemplate`radial-gradient(420px circle at ${ctaMx}px ${ctaMy}px, rgba(0,210,255,0.12), transparent 70%)`;
// //   const onCtaMove = (e) => {
// //     const r = e.currentTarget.getBoundingClientRect();
// //     ctaMx.set(e.clientX - r.left);
// //     ctaMy.set(e.clientY - r.top);
// //   };

// //   return (
// //     <section
// //       ref={sectionRef}
// //       className="relative overflow-hidden bg-[#090D16] py-20 text-slate-100 md:py-24"
// //     >
// //       {/* background: grid + parallax orbs */}
// //       <div
// //         className="pointer-events-none absolute inset-0 opacity-[0.05]"
// //         style={{
// //           backgroundImage:
// //             "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
// //           backgroundSize: "56px 56px",
// //           maskImage: "radial-gradient(ellipse at 50% 10%, black 10%, transparent 60%)",
// //           WebkitMaskImage: "radial-gradient(ellipse at 50% 10%, black 10%, transparent 60%)",
// //         }}
// //       />
// //       <motion.div style={{ y: reduce ? 0 : orbY }} className="pointer-events-none absolute -left-20 top-10">
// //         <div className="h-80 w-80 rounded-full bg-[#00D2FF]/10 blur-3xl" />
// //       </motion.div>
// //       <motion.div style={{ y: reduce ? 0 : orbY2 }} className="pointer-events-none absolute -right-20 bottom-10">
// //         <div className="h-80 w-80 rounded-full bg-[#FF6B00]/10 blur-3xl" />
// //       </motion.div>

// //       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
// //         {/* heading */}
// //         <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
// //           <div>
// //             <motion.span
// //               initial={{ opacity: 0, x: -16 }}
// //               whileInView={{ opacity: 1, x: 0 }}
// //               viewport={{ once: true, amount: 0.5 }}
// //               transition={{ duration: 0.45 }}
// //               className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]"
// //             >
// //               // CLIENT OUTCOMES
// //             </motion.span>
// //             <h2
// //               ref={headingRef}
// //               className="mt-2 flex flex-wrap gap-x-[0.3em] font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
// //             >
// //               {HEADING.map((w, i) => (
// //                 <span key={i} className="inline-block overflow-hidden pb-1">
// //                   <motion.span
// //                     initial={{ y: reduce ? 0 : "110%" }}
// //                     animate={{ y: headingIn || reduce ? 0 : "110%" }}
// //                     transition={{ duration: 0.55, delay: 0.05 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
// //                     className={`inline-block ${
// //                       i >= HEADING.length - 2
// //                         ? "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent"
// //                         : ""
// //                     }`}
// //                   >
// //                     {w}
// //                   </motion.span>
// //                 </span>
// //               ))}
// //             </h2>
// //           </div>
// //           <motion.p
// //             initial={{ opacity: 0, y: 16 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true, amount: 0.5 }}
// //             transition={{ duration: 0.5, delay: 0.2 }}
// //             className="max-w-md text-sm text-slate-400"
// //           >
// //             Long-term partnerships built on responsive application support, workflow clarity, and measurable
// //             engineering value.
// //           </motion.p>
// //         </div>

// //         {/* cards */}
// //         <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
// //           {TESTIMONIALS.map((item, idx) => (
// //             <TestimonialCard key={item.company} item={item} idx={idx} reduce={reduce} />
// //           ))}
// //         </div>

// //         {/* bottom CTA banner – "Book Technical Demo" scrolls here; scroll-mt keeps it clear of the sticky navbar */}
// //         <motion.div
// //           id="contact"
// //           onMouseMove={onCtaMove}
// //           initial={{ opacity: 0, y: 36, scale: 0.98 }}
// //           whileInView={{ opacity: 1, y: 0, scale: 1 }}
// //           viewport={{ once: true, amount: 0.3 }}
// //           transition={{ duration: 0.6, ease: "easeOut" }}
// //           className="group relative mt-16 scroll-mt-32 overflow-hidden rounded-2xl p-[1.5px]"
// //         >
// //           {/* animated gradient border */}
// //           <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
// //             {!reduce && (
// //               <motion.div
// //                 aria-hidden="true"
// //                 animate={{ rotate: 360 }}
// //                 transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
// //                 className="absolute -inset-[120%] opacity-60 transition-opacity duration-500 group-hover:opacity-100"
// //                 style={{
// //                   backgroundImage:
// //                     "conic-gradient(from 0deg, transparent 0deg, #00D2FF 60deg, transparent 130deg, #FF6B00 220deg, transparent 300deg)",
// //                 }}
// //               />
// //             )}
// //             {reduce && <div className="absolute inset-0 bg-gradient-to-r from-[#00D2FF]/40 to-[#FF6B00]/40" />}
// //           </div>

// //           <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[15px] bg-gradient-to-r from-[#111827] via-[#0E1629] to-[#111827] p-7 sm:p-10 lg:flex-row lg:items-center">
// //             <motion.div
// //               aria-hidden="true"
// //               style={{ background: ctaSpot }}
// //               className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
// //             />
// //             {!reduce && (
// //               <motion.div
// //                 aria-hidden="true"
// //                 animate={{ x: ["-100%", "300%"] }}
// //                 transition={{ duration: 6, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
// //                 className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
// //               />
// //             )}
// //             <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FF6B00]/10 blur-3xl" />

// //             <div className="relative">
// //               <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#FF6B00]">
// //                 <Sparkles className="h-3.5 w-3.5" />
// //                 // START A CONVERSATION
// //               </span>
// //               <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
// //                 Ready to modernize your CAD, CAM, or PLM workflow?
// //               </h3>
// //               <p className="mt-1.5 text-sm text-slate-400">
// //                 Connect with our engineering team for software evaluation, custom automation, or training programs.
// //               </p>
// //             </div>

// //             <div className="relative shrink-0">
// //               {/* pulsing halo behind the button */}
// //               {!reduce && (
// //                 <motion.span
// //                   aria-hidden="true"
// //                   animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0, 0.5] }}
// //                   transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
// //                   className="pointer-events-none absolute inset-0 rounded-xl bg-[#FF6B00]/40"
// //                 />
// //               )}
// //               <Button
// //                 asChild
// //                 size="lg"
// //                 className="group/btn relative overflow-hidden rounded-xl bg-[#FF6B00] px-6 font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all duration-300 hover:bg-[#E05E00] hover:shadow-[0_0_36px_rgba(255,107,0,0.6)]"
// //               >
// //                 <Link to="/contact" className="flex items-center gap-2">
// //                   <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover/btn:left-[120%] group-hover/btn:opacity-100" />
// //                   <Mail className="relative h-4 w-4" />
// //                   <span className="relative">Talk to GMMSPL</span>
// //                   <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
// //                 </Link>
// //               </Button>
// //             </div>
// //           </div>
// //         </motion.div>
// //       </div>
// //     </section>
// //   );
// // }

// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
// import { ArrowUpRight, ChevronLeft, ChevronRight, Mail, Quote } from "lucide-react";

// /* [name, topic, letter] */
// const TESTIMONIALS = [
//   ["Dran Classic Automation Systems", "Top-down design",
//     "We connected with GM Manufacturing Services and had consultative discussions around inculcating a top down design methodology which supports our goals. After having invested in few CAD packages like AutoCAD, SolidWorks and Catia, we decided to adopt a technology which could support our goal of true Top Down design - Concurrent engineering approach. After considering numerous evaluation criteria, we found the right fit with PTC Creo Essentials. We are pleased to forge a relationship with GM Manufacturing Services and PTC and hope to succeed in achieving our goals."],
//   ["Zeal Tech Automation", "Delivery and online support",
//     "I would like to take an opportunity to first of all thank you for your 2 years of services to our company. Also during this pandemic situation, your online support was beyond expectation. We have always appreciated the timely deliveries of the computer software from your end. We acknowledge and appreciate your services and we look forward to have such excellence in near future as well. As a token of appreciation, we would like to certify your agency as “The best IT Vendor”. Wish you all the best for your works."],
//   ["Divya", "Customized solutions",
//     "What sets GMMSPL apart is their deep understanding of engineering challenges. Their customized solutions helped us optimize workflows, reduce errors, and improve efficiency across our projects. We consider them a true partner in innovation."],
//   ["Rahul M", "CAD automation",
//     "GMMSPL has been a game-changer for our design team. Their CAD automation significantly reduced our design cycle time and helped us bring products to market faster. The support team is responsive, knowledgeable, and always ready to help."],
//   ["Anita K", "CAD support",
//     "GMMSPL delivered tailored CAD support exactly when we needed it. Their quick turnaround and attention to detail ensured our timelines were met without compromising quality."],
//   ["Vikram", "CAD and PLM",
//     "We’ve been working with GMMSPL for over three years now, and the relationship only gets stronger. Their team is proactive, reliable, and always goes the extra mile. From CAD support to PLM solutions, they consistently deliver excellence."],
//   ["Manoj Naik", "Continuous support",
//     "This letter conferred to you for your continuous technical support. We appreciate you and your whole team for domain sales service and supportive nature. We have experienced it, during the adverse financial conditions due to lockdown. We wish to remain connected with you throughout our business and recommend your services to our business contacts."],
//   ["Deepak D Bisure", "Support and training",
//     "I appreciate you all for the excellent support overall we get from your team and especially during the lockdown, all of you ever in contact and motivated us to upgrade ourselves and guided us getting access to training libraries on PTC University. We had handled a few complex structures during the lockdown and had also delivered the same, during all this lockdown your technical support team of Abhinav and Kamlesh were in contact at any given time to resolve our queries. Your sales team Sayali and Akshay gave immediate responses for any pricing related queries which helped us to gauge the budgets and for further planning as required. Overall we are very satisfied and are confident about the continued support in future."],
//   ["Harish Shenoy", "Creo and application support",
//     "We are very fortunate to be associated with GM Manufacturing Services Pvt Ltd. It all started from a technical presentation & interaction, when it was a tough choice to pick one software from the available options that fulfilled our requirement. Then the backbone of your organization, the application team satisfied our requisite who are really devoted. We hurled them with lot of serious queries but they were all reverted back with good alternatives & methodologies. The Creo software provided relief in terms of modelling, like good piping schematics with easy BOM quantity outputs. I appreciate everyone's efforts so far & look forward to your support with the same spirit moving ahead."],
//   ["Team WIBRO", "Support in a tough period",
//     "We must have to appreciate your efforts, and we are really very thankful to your team for the support they have given in a very tough period & it really means to us. We are glad that we are associated with the team like you. Be with us all the time, thank you very much."],
// ];

// const COLORS = ["#00D2FF", "#40AA1D", "#FF6B00"];
// const initials = (name) => name.split(" ").slice(0, 2).map((w) => w[0]).join("");
// const control = "flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition hover:bg-white/10 active:scale-90";

// export default function TestimonialsAndFooter() {
//   const reduce = useReducedMotion();
//   const [index, setIndex] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const [name, topic, letter] = TESTIMONIALS[index];
//   const color = COLORS[index % COLORS.length];
//   const seconds = Math.max(8, Math.round(letter.split(" ").length / 3)); // longer letters stay longer
//   const go = (n) => setIndex((n + TESTIMONIALS.length) % TESTIMONIALS.length);
//   const rise = { initial: { opacity: 0, y: reduce ? 0 : 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

//   return (
//     <section className="relative overflow-hidden bg-[#090D16] py-20 text-slate-100 md:py-24">
//       <style>{`@keyframes letter-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <motion.div {...rise}>
//           <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">Trusted by engineering teams</h2>
//           <p className="mt-3 max-w-xl text-slate-400">In our customers’ own words.</p>
//         </motion.div>

//         <motion.div
//           {...rise}
//           onMouseEnter={() => setPaused(true)}
//           onMouseLeave={() => setPaused(false)}
//           onFocus={() => setPaused(true)}
//           onBlur={() => setPaused(false)}
//           className="mt-10 grid gap-5 lg:grid-cols-12"
//         >
//           {/* client list */}
//           <div className="flex min-w-0 gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:max-h-[480px] lg:flex-col lg:overflow-y-auto lg:pb-0 lg:pr-2">
//             {TESTIMONIALS.map(([client, label], i) => (
//               <button
//                 key={client}
//                 type="button"
//                 onClick={() => go(i)}
//                 aria-pressed={i === index}
//                 className="relative flex shrink-0 items-center gap-3 rounded-xl border border-white/10 p-3 text-left transition hover:border-white/30"
//               >
//                 {i === index && (
//                   <motion.span layoutId="client-highlight" className="absolute inset-0 rounded-xl border" style={{ borderColor: color, background: `${color}1f` }} />
//                 )}
//                 <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-xs font-bold" style={{ color: COLORS[i % 3] }}>
//                   {initials(client)}
//                 </span>
//                 <span className="relative">
//                   <span className="block whitespace-nowrap text-sm font-semibold text-white lg:whitespace-normal">{client}</span>
//                   <span className="block text-xs text-slate-400">{label}</span>
//                 </span>
//               </button>
//             ))}
//           </div>

//           {/* letter */}
//           <div className="relative flex min-h-[440px] min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111827] p-6 sm:p-10 lg:col-span-8 lg:h-[480px]">
//             <span
//               key={index}
//               onAnimationEnd={() => go(index + 1)}
//               className="absolute inset-x-0 top-0 h-[3px] origin-left"
//               style={{
//                 background: color,
//                 animation: reduce ? "none" : `letter-progress ${seconds}s linear forwards`,
//                 animationPlayState: paused ? "paused" : "running",
//               }}
//             />
//             <Quote className="pointer-events-none absolute -right-4 -top-4 h-40 w-40 text-white/[0.04]" />

//             <AnimatePresence mode="wait">
//               <motion.figure
//                 key={index}
//                 initial={{ opacity: 0, x: reduce ? 0 : 40 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: reduce ? 0 : -40 }}
//                 transition={{ duration: 0.35 }}
//                 className="relative flex min-h-0 flex-1 flex-col"
//               >
//                 <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", delay: 0.15 }} className="w-fit">
//                   <Quote className="h-8 w-8" style={{ color }} />
//                 </motion.div>
//                 <motion.blockquote
//                   initial={{ opacity: 0, y: reduce ? 0 : 16 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.2 }}
//                   className={`mt-5 min-h-0 flex-1 overflow-y-auto leading-relaxed text-slate-200 ${letter.length < 300 ? "text-xl sm:text-2xl" : "text-base"}`}
//                 >
//                   {letter}
//                 </motion.blockquote>
//                 <figcaption className="mt-6 border-t border-white/10 pt-4">
//                   <span className="block font-display text-lg font-bold text-white">{name}</span>
//                   <span className="text-sm" style={{ color }}>{topic}</span>
//                 </figcaption>
//               </motion.figure>
//             </AnimatePresence>

//             <div className="relative mt-4 flex items-center justify-end gap-2">
//               <span className="mr-auto text-sm text-slate-500">{index + 1} of {TESTIMONIALS.length}</span>
//               <button type="button" className={control} onClick={() => go(index - 1)} aria-label="Previous testimonial"><ChevronLeft className="h-4 w-4" /></button>
//               <button type="button" className={control} onClick={() => go(index + 1)} aria-label="Next testimonial"><ChevronRight className="h-4 w-4" /></button>
//             </div>
//           </div>
//         </motion.div>

//         {/* contact banner: the hero buttons scroll here */}
//         <motion.div {...rise} id="contact" className="relative mt-16 scroll-mt-32 overflow-hidden rounded-2xl p-[1.5px]">
//           <motion.div
//             aria-hidden="true"
//             animate={reduce ? undefined : { rotate: 360 }}
//             transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
//             className="absolute -inset-[120%]"
//             style={{ backgroundImage: "conic-gradient(transparent 0deg, #00D2FF 60deg, transparent 130deg, #FF6B00 220deg, transparent 300deg)" }}
//           />
//           <div className="relative flex flex-col items-start justify-between gap-6 rounded-[15px] bg-[#111827] p-7 sm:p-10 lg:flex-row lg:items-center">
//             <div>
//               <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">Ready to modernize your CAD, CAM or PLM workflow?</h3>
//               <p className="mt-2 text-sm text-slate-400">Connect with our engineering team for software evaluation, custom automation or training.</p>
//             </div>
//             <Link to="/contact" className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#E05E00] hover:shadow-[0_0_36px_rgba(255,107,0,0.6)]">
//               <Mail className="h-4 w-4" /> Talk to GMMSPL
//               <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </Link>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  GalleryHorizontal,
  LayoutGrid,
  Mail,
  Pause,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";

/* -------------------------------------------------------------------------- */
/*  DATA – edit freely                                                        */
/* -------------------------------------------------------------------------- */
const TESTIMONIALS = [
    {
    client: "Manoj Naik",
    area: "Technical & sales support",
    quote:
      "Thank you for your continuous technical support. Through the lockdown you stayed connected, and we will happily recommend your services to our business contacts.",
  },
   {
    client: "Harish Shenoy",
    area: "Creo modeling & piping",
    quote:
      "Your application team answered all our serious queries with good alternatives and methods. Creo made piping schematics and BOM quantity outputs easy for us.",
  },
    {
    client: "Deepak D Bisure",
    area: "Support, training & pricing",
    quote:
      "During the lockdown your team pointed us to training on PTC University, your support engineers were reachable at any time, and your sales team answered pricing questions immediately so we could plan our budgets.",
  },
  {
    client: "Dran Classic Automation Systems",
    area: "Top-down design",
    quote:
      "After investing in AutoCAD, SolidWorks and Catia, we wanted a tool built for true top-down, concurrent engineering. After weighing many criteria, PTC Creo Essentials was the right fit.",
  },
  {
    client: "Rahul M",
    area: "CAD automation",
    quote:
      "GMMSPL has been a game-changer for our design team. CAD automation cut our design cycle time and got products to market faster.",
  },
  
  {
    client: "Divya",
    area: "Custom engineering solutions",
    quote:
      "What sets GMMSPL apart is how well they understand engineering challenges. Their customized solutions helped us optimize workflows, reduce errors and work more efficiently. A true partner in innovation.",
  },
  {
    client: "Anita K",
    area: "Tailored CAD support",
    quote:
      "Tailored CAD support exactly when we needed it. The quick turnaround and attention to detail kept our timelines intact without compromising quality.",
  },

  {
    client: "Vikram",
    area: "CAD & PLM, 3+ years",
    quote:
      "We have worked together for over three years and the relationship only gets stronger. Proactive, reliable and always going the extra mile, from CAD support to PLM solutions.",
  },
 
  {
    client: "Team WIBRO",
    area: "Support in a tough period",
    quote:
      "We are very thankful for the support your team gave us in a very tough period. It really means a lot, and we are glad to be associated with a team like yours.",
  },
];

const HEADING = "Trusted by engineering teams".split(" ");
const TOTAL = TESTIMONIALS.length;
const GAP = 20; // px, matches gap-5
const AUTOPLAY_MS = 5000;

const VIEWS = [
  { id: "slider", label: "Slide view", Icon: GalleryHorizontal },
  { id: "grid", label: "Grid view", Icon: LayoutGrid },
];

function initials(name) {
  return name
    .replace(/[^A-Za-z ]/g, " ")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

/* -------------------------------------------------------------------------- */
/*  CARD (same card in both views)                                            */
/* -------------------------------------------------------------------------- */
function TestimonialCard({ item, idx, reduce, className = "" }) {
  const warm = idx % 2 === 1;
  const accent = warm ? "#FF6B00" : "#00D2FF";

  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const edge = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, ${accent}99, transparent 70%)`;
  const glow = useMotionTemplate`radial-gradient(340px circle at ${mx}px ${my}px, ${accent}1f, transparent 70%)`;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <motion.article
      onMouseMove={onMove}
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: Math.min(idx, 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -6 }}
      className={`group relative rounded-3xl bg-white/[0.08] p-px ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: edge }}
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[23px] bg-[#0D1424] p-7">
        <motion.div
          aria-hidden="true"
          style={{ background: glow }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <span aria-hidden="true" className="relative block font-serif text-6xl leading-none" style={{ color: accent }}>
          “
        </span>

        <blockquote className="relative -mt-2 text-[15px] leading-7 text-slate-300 transition-colors duration-300 group-hover:text-white">
          {item.quote}
        </blockquote>

        <div className="relative mt-auto flex items-center gap-3.5 pt-7">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-[#0D1424]"
            style={{
              background: warm
                ? "linear-gradient(135deg,#FFB067,#FF6B00)"
                : "linear-gradient(135deg,#8CEBFF,#00D2FF)",
            }}
          >
            {initials(item.client)}
          </div>
          <div className="min-w-0">
            <div className="truncate font-display text-sm font-semibold text-white">{item.client}</div>
            <div className="mt-0.5 truncate text-xs text-slate-400">{item.area}</div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* -------------------------------------------------------------------------- */
/*  VIEW SWITCH – clearly labelled, with icons                                */
/* -------------------------------------------------------------------------- */
function ViewSwitch({ view, setView, reduce }) {
  return (
    <div className="flex flex-col gap-2 md:items-end">
      <div
        role="group"
        aria-label="Choose how to view testimonials"
        className="inline-flex self-start rounded-2xl border border-white/15 bg-white/[0.06] p-1 md:self-auto"
      >
        {VIEWS.map(({ id, label, Icon }) => {
          const on = view === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => setView(id)}
              className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white ${
                on ? "text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {on && (
                <motion.span
                  layoutId="viewPill"
                  aria-hidden="true"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-xl bg-[#FF6B00] shadow-[0_0_24px_rgba(255,107,0,0.4)]"
                />
              )}
              <Icon className="relative h-4 w-4" />
              <span className="relative">{label}</span>
            </button>
          );
        })}
      </div>
      <p className="max-w-xs text-xs text-slate-400 md:text-right" aria-live="polite">
        {view === "slider"
          ? `Swipe, drag or use the arrows. Switch to Grid view to see all ${TOTAL} at once.`
          : `Showing all ${TOTAL} testimonials. Switch to Slide view to browse them one by one.`}
      </p>
    </div>
  );
}

const roundBtn =
  "flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white outline-none transition-all hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:bg-white/[0.06]";

const edgeMask =
  "[mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]";

/* -------------------------------------------------------------------------- */
/*  HORIZONTAL SLIDER                                                         */
/*  Normal page scrolling. Slides on its own every few seconds (pausable),    */
/*  and also supports swipe, mouse drag, arrows and ← → keys.                 */
/* -------------------------------------------------------------------------- */
function Slider({ reduce }) {
  const trackRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });
  const inView = useInView(trackRef, { amount: 0.3 });

  const [progress, setProgress] = useState(0);
  const [shown, setShown] = useState(1);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [playing, setPlaying] = useState(!reduce);
  const [hover, setHover] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const card = el.querySelector("article");
    const step = (card ? card.offsetWidth : 400) + GAP;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setShown(Math.min(TOTAL, Math.max(1, Math.floor((el.scrollLeft + el.clientWidth + GAP) / step))));
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const by = useCallback(
    (dir) => {
      const el = trackRef.current;
      if (!el) return;
      const card = el.querySelector("article");
      const step = card ? card.offsetWidth + GAP : el.clientWidth * 0.8;
      el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
    },
    [reduce]
  );

  /* autoplay: only while visible, not hovered/focused, not paused */
  useEffect(() => {
    if (reduce || !playing || hover || !inView) return undefined;
    const id = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else by(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [reduce, playing, hover, inView, by]);

  const manual = (dir) => {
    setPlaying(false);
    by(dir);
  };

  /* mouse drag (touch uses native swipe) */
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      setDragging(true);
      setPlaying(false);
    }
    if (d.moved) trackRef.current.scrollLeft = d.startLeft - dx;
  };
  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setDragging(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      manual(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      manual(-1);
    }
  };

  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div
        ref={trackRef}
        onScroll={update}
        onKeyDown={onKeyDown}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onTouchStart={() => setPlaying(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
        className={`flex items-stretch gap-5 overflow-x-auto px-6 py-6 outline-none [-ms-overflow-style:none] [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-[#00D2FF]/50 [&::-webkit-scrollbar]:hidden ${edgeMask} ${
          dragging ? "cursor-grabbing select-none snap-none" : "cursor-grab snap-x snap-mandatory"
        }`}
      >
        {TESTIMONIALS.map((item, idx) => (
          <TestimonialCard
            key={item.client}
            item={item}
            idx={idx}
            reduce={reduce}
            className="w-[82%] shrink-0 snap-start scroll-ml-6 sm:w-[24rem] lg:w-[26rem]"
          />
        ))}
      </div>

      <div className="mt-4 flex items-center gap-5">
        <span className="w-16 text-sm tabular-nums text-slate-300">
          <span className="font-semibold text-white">{shown}</span> of {TOTAL}
        </span>
        <div
          className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-label="Slider position"
          aria-valuemin={1}
          aria-valuemax={TOTAL}
          aria-valuenow={shown}
        >
          <motion.div
            className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-gradient-to-r from-[#00D2FF] to-[#FF6B00]"
            animate={{ scaleX: Math.max(progress, 0.06) }}
            transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
          />
        </div>
        <div className="flex gap-3">
          {!reduce && (
            <button
              type="button"
              aria-label={playing ? "Pause auto-sliding" : "Start auto-sliding"}
              aria-pressed={playing}
              onClick={() => setPlaying((p) => !p)}
              className={roundBtn}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          )}
          <button type="button" aria-label="Previous testimonials" disabled={!canPrev} onClick={() => manual(-1)} className={roundBtn}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next testimonials" disabled={!canNext} onClick={() => manual(1)} className={roundBtn}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  VERTICAL GRID – equal-height cards, easy to scan                          */
/* -------------------------------------------------------------------------- */
function Grid({ reduce }) {
  return (
    <div className="grid grid-cols-1 gap-5 py-4 md:grid-cols-2 lg:grid-cols-3">
      {TESTIMONIALS.map((item, idx) => (
        <TestimonialCard key={item.client} item={item} idx={idx} reduce={reduce} />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SECTION                                                                   */
/* -------------------------------------------------------------------------- */
export default function TestimonialsAndFooter() {
  const reduce = useReducedMotion();
  const [view, setView] = useState("slider");
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const headingIn = useInView(headingRef, { once: true, amount: 0.4 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const orbA = useTransform(scrollYProgress, [0, 1], [-60, 120]);
  const orbB = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#080C16] py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00D2FF]/40 to-transparent" />
      <motion.div
        aria-hidden="true"
        style={{ y: reduce ? 0 : orbA }}
        className="pointer-events-none absolute -left-24 top-0 h-[26rem] w-[26rem] rounded-full bg-[#00D2FF]/10 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: reduce ? 0 : orbB }}
        className="pointer-events-none absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#FF6B00]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* heading + view switch */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              ref={headingRef}
              className="flex flex-wrap gap-x-[0.3em] font-display text-4xl font-bold tracking-tight sm:text-5xl"
            >
              {HEADING.map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pb-1.5">
                  <motion.span
                    initial={{ y: reduce ? 0 : "110%" }}
                    animate={{ y: headingIn || reduce ? 0 : "110%" }}
                    transition={{ duration: 0.65, delay: 0.05 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Long-term partners on Creo, CAD automation and PLM, in their own words.
            </p>
          </div>

          <ViewSwitch view={view} setView={setView} reduce={reduce} />
        </div>

        {/* testimonials */}
        <div className="mt-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={view}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {view === "slider" ? <Slider reduce={reduce} /> : <Grid reduce={reduce} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          id="contact"
          initial={{ opacity: 0, y: reduce ? 0 : 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16 scroll-mt-32 rounded-3xl bg-gradient-to-r from-[#00D2FF]/50 via-white/10 to-[#FF6B00]/50 p-px"
        >
          <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[23px] bg-[#0D1424] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#FF6B00]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#00D2FF]/10 blur-3xl" />

            <div className="relative max-w-2xl">
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                Ready to modernize your CAD, CAM or PLM workflow?
              </h3>
              <p className="mt-2 text-slate-400">
                Talk to our engineers about software evaluation, custom automation or training.
              </p>
            </div>

            <div className="relative shrink-0">
              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-0 rounded-xl bg-[#FF6B00]/50"
                />
              )}
              <Button
                asChild
                size="lg"
                className="group/btn relative rounded-xl bg-[#FF6B00] px-7 font-semibold text-white shadow-[0_0_30px_rgba(255,107,0,0.35)] transition-all duration-300 hover:bg-[#E05E00] hover:shadow-[0_0_44px_rgba(255,107,0,0.55)] focus-visible:ring-2 focus-visible:ring-white"
              >
                <Link to="/contact" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>Talk to GMMSPL</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}