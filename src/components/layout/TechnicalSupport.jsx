// import React, { useEffect, useRef, useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
// import {
//   Phone,
//   Mail,
//   Headphones,
//   X,
//   ArrowUpRight,
//   Copy,
//   Check,
//   Clock,
// } from "lucide-react";
 
// /* -------------------------------------------------------------------------- */
// /*  Dummy data – replace later                                                */
// /* -------------------------------------------------------------------------- */
// const SUPPORT = {
//   phone: "+91 98765 43210",
//   phoneHref: "tel:+919876543210",
//   email: "support@gmmspl.com",
//   emailHref: "mailto:support@gmmspl.com",
//   label: "Technical Support",
//   sub: "For customers & partners",
//   hours: "Mon–Sat, 9:30 AM – 6:30 PM IST",
// };
 
// /* Is the support desk open right now? (Mon–Sat, 9:30–18:30 IST) */
// function useIsOpenNow() {
//   const [isOpen, setIsOpen] = useState(false);
 
//   useEffect(() => {
//     const check = () => {
//       const parts = new Intl.DateTimeFormat("en-GB", {
//         timeZone: "Asia/Kolkata",
//         weekday: "short",
//         hour: "2-digit",
//         minute: "2-digit",
//         hour12: false,
//       }).formatToParts(new Date());
//       const get = (t) => parts.find((p) => p.type === t)?.value;
//       const mins = Number(get("hour")) * 60 + Number(get("minute"));
//       const day = get("weekday");
//       setIsOpen(day !== "Sun" && mins >= 570 && mins < 1110);
//     };
//     check();
//     const id = setInterval(check, 60000);
//     return () => clearInterval(id);
//   }, []);
 
//   return isOpen;
// }
 
// /* Small copy-to-clipboard button */
// function CopyButton({ value, label }) {
//   const [copied, setCopied] = useState(false);
 
//   const handle = async (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     try {
//       await navigator.clipboard.writeText(value);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 1600);
//     } catch {
//       /* clipboard unavailable – fail silently */
//     }
//   };
 
//   return (
//     <button
//       type="button"
//       onClick={handle}
//       aria-label={copied ? `${label} copied` : `Copy ${label}`}
//       className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/60"
//     >
//       <AnimatePresence mode="wait" initial={false}>
//         {copied ? (
//           <motion.span
//             key="done"
//             initial={{ scale: 0.4, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             exit={{ scale: 0.4, opacity: 0 }}
//             transition={{ duration: 0.15 }}
//             className="text-emerald-400"
//           >
//             <Check className="h-3.5 w-3.5" />
//           </motion.span>
//         ) : (
//           <motion.span
//             key="copy"
//             initial={{ scale: 0.4, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             exit={{ scale: 0.4, opacity: 0 }}
//             transition={{ duration: 0.15 }}
//           >
//             <Copy className="h-3.5 w-3.5" />
//           </motion.span>
//         )}
//       </AnimatePresence>
//     </button>
//   );
// }
 
// /* One contact row (phone / email) */
// function ContactRow({ href, icon: Icon, title, value, copyLabel, accent }) {
//   const isCyan = accent === "cyan";
//   const color = isCyan ? "#00D2FF" : "#FF6B00";
 
//   return (
//     <div
//       className="group relative flex items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-2 pr-1.5 transition-all duration-300 hover:bg-white/[0.06]"
//       style={{ "--accent": color }}
//     >
//       {/* hover border glow */}
//       <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-inset ring-[var(--accent)]/50 transition-opacity duration-300 group-hover:opacity-100" />
 
//       <a
//         href={href}
//         className="flex min-w-0 flex-1 items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/60"
//       >
//         <div
//           className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 transition-transform duration-300 group-hover:scale-105"
//           style={{
//             background: `linear-gradient(145deg, ${color}26, #090D16 70%)`,
//             color,
//             boxShadow: `0 0 18px ${color}22`,
//           }}
//         >
//           <Icon className="h-[18px] w-[18px]" />
//         </div>
 
//         <div className="min-w-0 flex-1">
//           <div className="text-[11px] font-medium text-slate-500">{title}</div>
//           <div className="truncate text-[13.5px] font-semibold text-slate-100 transition-colors duration-200 group-hover:text-[var(--accent)]">
//             {value}
//           </div>
//         </div>
//       </a>
 
//       <CopyButton value={value} label={copyLabel} />
//       <ArrowUpRight className="mr-1 h-3.5 w-3.5 shrink-0 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
//     </div>
//   );
// }
 
// export default function TechnicalSupport() {
//   const reduce = useReducedMotion();
//   const isOpenNow = useIsOpenNow();
//   const [open, setOpen] = useState(false);
//   const [hovered, setHovered] = useState(false);
//   const rootRef = useRef(null);
 
//   /* Close on outside click / Escape */
//   useEffect(() => {
//     if (!open) return;
//     const onDown = (e) => {
//       if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
//     };
//     const onKey = (e) => e.key === "Escape" && setOpen(false);
//     document.addEventListener("mousedown", onDown);
//     document.addEventListener("keydown", onKey);
//     return () => {
//       document.removeEventListener("mousedown", onDown);
//       document.removeEventListener("keydown", onKey);
//     };
//   }, [open]);
 
//   const statusColor = isOpenNow ? "bg-emerald-400" : "bg-slate-500";
 
//   return (
//     <div
//       ref={rootRef}
//       className="fixed right-0 top-1/2 z-40 -translate-y-1/2"
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//     >
//       {/* ---------- COLLAPSED TAB ---------- */}
//       <div className="relative">
//         {/* Tooltip */}
//         <AnimatePresence>
//           {!open && hovered && (
//             <motion.div
//               initial={{ opacity: 0, x: 10 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: 10 }}
//               transition={{ duration: 0.2 }}
//               className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-xl border border-white/10 bg-[#0B101D]/95 px-3.5 py-2 text-xs font-medium text-slate-200 shadow-xl backdrop-blur-md sm:block"
//             >
//               <span className="flex items-center gap-2">
//                 <span className={`h-1.5 w-1.5 rounded-full ${statusColor}`} />
//                 {isOpenNow ? "We’re online – ask us anything" : "Leave us a message"}
//               </span>
//               <span className="absolute -right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-r border-t border-white/10 bg-[#0B101D]" />
//             </motion.div>
//           )}
//         </AnimatePresence>
 
//         {/* Animated gradient frame around the tab */}
//         <div className="relative rounded-l-[22px] p-[1.5px]">
//           <span
//             aria-hidden="true"
//             className="absolute inset-0 rounded-l-[22px] opacity-70 transition-opacity duration-300"
//             style={{
//               background:
//                 "linear-gradient(180deg, #00D2FF 0%, rgba(52,211,153,0.6) 50%, #FF6B00 100%)",
//               opacity: hovered || open ? 1 : 0.55,
//             }}
//           />
 
//           <motion.button
//             type="button"
//             aria-label={open ? "Close Technical Support" : "Open Technical Support"}
//             aria-expanded={open}
//             onClick={() => setOpen((v) => !v)}
//             whileHover={reduce ? undefined : { x: -4 }}
//             whileTap={{ scale: 0.97 }}
//             className="group relative flex items-center gap-3 overflow-hidden rounded-l-[21px] bg-gradient-to-br from-[#101A2E] via-[#0B101D] to-[#080C15] py-3 pl-3.5 pr-4 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/70"
//           >
//             {/* soft ambient glow */}
//             <span
//               aria-hidden="true"
//               className="pointer-events-none absolute -left-4 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full bg-[#00D2FF]/20 blur-2xl transition-all duration-500 group-hover:bg-[#00D2FF]/35"
//             />
 
//             {/* Icon */}
//             <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#00D2FF]/30 bg-gradient-to-br from-[#0F2A3F] to-[#0A0F1B] text-[#00D2FF] shadow-[0_0_22px_rgba(0,210,255,0.3)] transition-all duration-300 group-hover:border-[#00D2FF]/60 group-hover:shadow-[0_0_30px_rgba(0,210,255,0.5)]">
//               <AnimatePresence mode="wait" initial={false}>
//                 {open ? (
//                   <motion.span
//                     key="close"
//                     initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
//                     animate={{ opacity: 1, rotate: 0, scale: 1 }}
//                     exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
//                     transition={{ duration: 0.18 }}
//                   >
//                     <X className="h-5 w-5" />
//                   </motion.span>
//                 ) : (
//                   <motion.span
//                     key="icon"
//                     initial={{ opacity: 0, scale: 0.5 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0, scale: 0.5 }}
//                     transition={{ duration: 0.18 }}
//                   >
//                     <Headphones className="h-5 w-5" />
//                   </motion.span>
//                 )}
//               </AnimatePresence>
 
//               {/* Live status dot */}
//               <span className="absolute -right-1 -top-1 flex h-3 w-3">
//                 {isOpenNow && !reduce && (
//                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
//                 )}
//                 <span
//                   className={`relative inline-flex h-3 w-3 rounded-full border-2 border-[#0B101D] ${statusColor}`}
//                 />
//               </span>
//             </div>
 
//             {/* Text */}
//             <div className="relative flex flex-col items-start leading-tight">
//               <span className="text-[15px] font-bold tracking-tight text-white">
//                 Tech Support
//               </span>
//               <span className="mt-0.5 text-[11.5px] font-medium text-slate-400 transition-colors group-hover:text-slate-300">
//                 {isOpenNow ? "Online now" : "Offline – leave a note"}
//               </span>
//             </div>
 
//             {/* Shine sweep */}
//             {!reduce && (
//               <motion.span
//                 aria-hidden="true"
//                 initial={{ x: "-120%" }}
//                 whileHover={{ x: "380%" }}
//                 transition={{ duration: 0.8, ease: "easeInOut" }}
//                 className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
//               />
//             )}
//           </motion.button>
//         </div>
//       </div>
 
//       {/* ---------- EXPANDED PANEL ---------- */}
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             role="dialog"
//             aria-label="Technical support contact"
//             initial={{ opacity: 0, y: -10, scale: 0.96 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -6, scale: 0.97 }}
//             transition={{ type: "spring", stiffness: 380, damping: 30 }}
//             style={{ width: "min(310px, calc(100vw - 16px))" }}
//             className="absolute right-2 top-[calc(100%+12px)] origin-top-right overflow-hidden rounded-3xl border border-white/10 bg-[#0B101D]/95 shadow-[0_24px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
//           >
//             {/* Header with gradient wash */}
//             <div className="relative overflow-hidden px-5 pb-4 pt-5">
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_0%_0%,rgba(0,210,255,0.18),transparent_60%),radial-gradient(90%_90%_at_100%_0%,rgba(255,107,0,0.14),transparent_60%)]"
//               />
//               <div className="relative flex items-center gap-3.5">
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF] shadow-[0_0_24px_rgba(0,210,255,0.25)]">
//                   <Headphones className="h-6 w-6" />
//                 </div>
//                 <div className="min-w-0">
//                   <div className="text-[15px] font-bold leading-tight text-white">
//                     {SUPPORT.label}
//                   </div>
//                   <div className="mt-1 text-xs text-slate-400">{SUPPORT.sub}</div>
//                 </div>
//               </div>
 
//               {/* Status pill */}
//               <div className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300">
//                 <span className="relative flex h-2 w-2">
//                   {isOpenNow && !reduce && (
//                     <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
//                   )}
//                   <span className={`relative inline-flex h-2 w-2 rounded-full ${statusColor}`} />
//                 </span>
//                 {isOpenNow ? "We’re online – typically reply fast" : "Currently closed"}
//               </div>
//             </div>
 
//             {/* Divider */}
//             <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
 
//             {/* Contacts */}
//             <div className="space-y-2.5 p-4">
//               <ContactRow
//                 href={SUPPORT.phoneHref}
//                 icon={Phone}
//                 title="Call us"
//                 value={SUPPORT.phone}
//                 copyLabel="phone number"
//                 accent="cyan"
//               />
//               <ContactRow
//                 href={SUPPORT.emailHref}
//                 icon={Mail}
//                 title="Email us"
//                 value={SUPPORT.email}
//                 copyLabel="email address"
//                 accent="orange"
//               />
//             </div>
 
//             {/* Footer */}
//             <div className="flex items-center justify-center gap-2 border-t border-white/[0.06] bg-black/20 px-4 py-3 text-[11px] text-slate-500">
//               <Clock className="h-3.5 w-3.5" />
//               {SUPPORT.hours}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
 

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Phone,
  Mail,
  Headphones,
  X,
  ArrowUpRight,
  Copy,
  Check,
  Clock,
} from "lucide-react";
 
/* -------------------------------------------------------------------------- */
/*  Dummy data – replace later                                                */
/* -------------------------------------------------------------------------- */
const SUPPORT = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  email: "support@gmmspl.com",
  emailHref: "mailto:support@gmmspl.com",
  label: "Technical Support",
  sub: "For customers & partners",
  hours: "Mon–Sat, 9:30 AM – 6:30 PM IST",
};
 
/* Is the support desk open right now? (Mon–Sat, 9:30–18:30 IST) */
function useIsOpenNow() {
  const [isOpen, setIsOpen] = useState(false);
 
  useEffect(() => {
    const check = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t)?.value;
      const mins = Number(get("hour")) * 60 + Number(get("minute"));
      const day = get("weekday");
      setIsOpen(day !== "Sun" && mins >= 570 && mins < 1110);
    };
    check();
    const id = setInterval(check, 60000);
    return () => clearInterval(id);
  }, []);
 
  return isOpen;
}
 
/* Small copy-to-clipboard button */
function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false);
 
  const handle = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable – fail silently */
    }
  };
 
  return (
    <button
      type="button"
      onClick={handle}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/60"
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="done"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="text-emerald-400"
          >
            <Check className="h-3.5 w-3.5" />
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <Copy className="h-3.5 w-3.5" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
 
/* One contact row (phone / email) */
function ContactRow({ href, icon: Icon, title, value, copyLabel, accent }) {
  const isCyan = accent === "cyan";
  const color = isCyan ? "#00D2FF" : "#FF6B00";
 
  return (
    <div
      className="group relative flex items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-2 pr-1.5 transition-all duration-300 hover:bg-white/[0.06]"
      style={{ "--accent": color }}
    >
      {/* hover border glow */}
      <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-inset ring-[var(--accent)]/50 transition-opacity duration-300 group-hover:opacity-100" />
 
      <a
        href={href}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/60"
      >
        <div
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 transition-transform duration-300 group-hover:scale-105"
          style={{
            background: `linear-gradient(145deg, ${color}26, #090D16 70%)`,
            color,
            boxShadow: `0 0 18px ${color}22`,
          }}
        >
          <Icon className="h-[18px] w-[18px]" />
        </div>
 
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-medium text-slate-500">{title}</div>
          <div className="truncate text-[13.5px] font-semibold text-slate-100 transition-colors duration-200 group-hover:text-[var(--accent)]">
            {value}
          </div>
        </div>
      </a>
 
      <CopyButton value={value} label={copyLabel} />
      <ArrowUpRight className="mr-1 h-3.5 w-3.5 shrink-0 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
    </div>
  );
}
 
export default function TechnicalSupport() {
  const reduce = useReducedMotion();
  const isOpenNow = useIsOpenNow();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [panelRight, setPanelRight] = useState(220); // px gap from screen edge (desktop)
  const rootRef = useRef(null);
  const tabRef = useRef(null);
 
  /* Place the panel right next to the tab, whatever the tab's width is */
  const toggle = () => {
    if (!open && tabRef.current) {
      setPanelRight(Math.round(tabRef.current.getBoundingClientRect().width) + 12);
    }
    setOpen((v) => !v);
  };
 
  /* Close on outside click / Escape */
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
 
  const statusColor = isOpenNow ? "bg-emerald-400" : "bg-slate-500";
 
  return (
    <div ref={rootRef}>
      {/* ---------- COLLAPSED TAB ---------- */}
      <div
        className="fixed right-0 top-1/2 z-40 -translate-y-1/2"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="relative">
          {/* Tooltip */}
          <AnimatePresence>
            {!open && hovered && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-xl border border-white/10 bg-[#0B101D]/95 px-3.5 py-2 text-xs font-medium text-slate-200 shadow-xl backdrop-blur-md sm:block"
              >
                <span className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${statusColor}`} />
                  {isOpenNow ? "We’re online – ask us anything" : "Leave us a message"}
                </span>
                <span className="absolute -right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-r border-t border-white/10 bg-[#0B101D]" />
              </motion.div>
            )}
          </AnimatePresence>
 
          {/* Animated gradient frame around the tab */}
          <div ref={tabRef} className="relative rounded-l-[22px] p-[1.5px]">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-l-[22px] transition-opacity duration-300"
              style={{
                background:
                  "linear-gradient(180deg, #00D2FF 0%, rgba(52,211,153,0.6) 50%, #FF6B00 100%)",
                opacity: hovered || open ? 1 : 0.55,
              }}
            />
 
            <motion.button
              type="button"
              aria-label={open ? "Close Technical Support" : "Open Technical Support"}
              aria-expanded={open}
              onClick={toggle}
              whileHover={reduce ? undefined : { x: -4 }}
              whileTap={{ scale: 0.97 }}
              className="group relative flex items-center gap-3 overflow-hidden rounded-l-[21px] bg-gradient-to-br from-[#101A2E] via-[#0B101D] to-[#080C15] py-3 pl-3.5 pr-4 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/70"
            >
              {/* soft ambient glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-4 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full bg-[#00D2FF]/20 blur-2xl transition-all duration-500 group-hover:bg-[#00D2FF]/35"
              />
 
              {/* Icon */}
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#00D2FF]/30 bg-gradient-to-br from-[#0F2A3F] to-[#0A0F1B] text-[#00D2FF] shadow-[0_0_22px_rgba(0,210,255,0.3)] transition-all duration-300 group-hover:border-[#00D2FF]/60 group-hover:shadow-[0_0_30px_rgba(0,210,255,0.5)]">
                <AnimatePresence mode="wait" initial={false}>
                  {open ? (
                    <motion.span
                      key="close"
                      initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="icon"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Headphones className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
 
                {/* Live status dot */}
                <span className="absolute -right-1 -top-1 flex h-3 w-3">
                  {isOpenNow && !reduce && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                  )}
                  <span
                    className={`relative inline-flex h-3 w-3 rounded-full border-2 border-[#0B101D] ${statusColor}`}
                  />
                </span>
              </div>
 
              {/* Text */}
              <div className="relative flex flex-col items-start leading-tight">
                <span className="text-[15px] font-bold tracking-tight text-white">
                  Tech Support
                </span>
                <span className="mt-0.5 text-[11.5px] font-medium text-slate-400 transition-colors group-hover:text-slate-300">
                  {isOpenNow ? "Online now" : "Offline – leave a note"}
                </span>
              </div>
 
              {/* Shine sweep */}
              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: "-120%" }}
                  whileHover={{ x: "380%" }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                />
              )}
            </motion.button>
          </div>
        </div>
      </div>
 
      {/* ---------- EXPANDED PANEL ----------
          Fixed to the viewport (outside the transformed tab wrapper), so it
          always stays on screen:
          • Desktop: opens to the LEFT of the tab, vertically centred
          • Mobile : sits at the bottom of the screen                        */}
      <AnimatePresence>
        {open && (
          <div
            className="pointer-events-none fixed inset-y-0 right-2 z-50 flex items-end pb-3 sm:right-[var(--panel-right)] sm:items-center sm:pb-0"
            style={{ "--panel-right": `${panelRight}px` }}
          >
            <motion.div
              role="dialog"
              aria-label="Technical support contact"
              initial={{ opacity: 0, x: reduce ? 0 : 16, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: reduce ? 0 : 10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              style={{ width: "min(310px, calc(100vw - 16px))" }}
              className="pointer-events-auto max-h-[calc(100dvh-24px)] origin-right overflow-y-auto overflow-x-hidden rounded-3xl border border-white/10 bg-[#0B101D]/95 shadow-[0_24px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {/* Header with gradient wash */}
              <div className="relative overflow-hidden px-5 pb-4 pt-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_0%_0%,rgba(0,210,255,0.18),transparent_60%),radial-gradient(90%_90%_at_100%_0%,rgba(255,107,0,0.14),transparent_60%)]"
                />
                <div className="relative flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF] shadow-[0_0_24px_rgba(0,210,255,0.25)]">
                    <Headphones className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[15px] font-bold leading-tight text-white">
                      {SUPPORT.label}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">{SUPPORT.sub}</div>
                  </div>
                </div>
 
                {/* Status pill */}
                <div className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300">
                  <span className="relative flex h-2 w-2">
                    {isOpenNow && !reduce && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                    )}
                    <span className={`relative inline-flex h-2 w-2 rounded-full ${statusColor}`} />
                  </span>
                  {isOpenNow ? "We’re online – typically reply fast" : "Currently closed"}
                </div>
              </div>
 
              {/* Divider */}
              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
 
              {/* Contacts */}
              <div className="space-y-2.5 p-4">
                <ContactRow
                  href={SUPPORT.phoneHref}
                  icon={Phone}
                  title="Call us"
                  value={SUPPORT.phone}
                  copyLabel="phone number"
                  accent="cyan"
                />
                <ContactRow
                  href={SUPPORT.emailHref}
                  icon={Mail}
                  title="Email us"
                  value={SUPPORT.email}
                  copyLabel="email address"
                  accent="orange"
                />
              </div>
 
              {/* Footer */}
              <div className="flex items-center justify-center gap-2 border-t border-white/[0.06] bg-black/20 px-4 py-3 text-[11px] text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                {SUPPORT.hours}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
 