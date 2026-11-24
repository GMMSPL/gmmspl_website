import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
  ArrowUp,
  Share2,
  PlayCircle,
  Globe,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  DATA (unchanged)                                                          */
/* -------------------------------------------------------------------------- */
const FOOTER_COLUMNS = [
  {
    heading: "Company & Sectors",
    links: [
      { label: "Home", to: "/" },
      { label: "Management", to: "/about/management" },
      { label: "Milestone Journey", to: "/about/milestones" },
      { label: "E-Governance & Smart Cities", to: "/#gov-egovernance" },
      { label: "Careers", to: "/#careers" },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "PTC (Creo, Windchill, Mathcad)", to: "/products/ptc" },
      { label: "Cimatron (Mold, Die & CAM)", to: "/products/cimatron" },
      { label: "Altair & MESYS", to: "/#products-altair" },
      { label: "BricsCad", to: "/products/BricsCad" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "PTC Digital Thread (SLM/ALM/PLM)", to: "/#services-digital-thread" },
      { label: "CAD Customization & APIs", to: "/#services-cad-customization" },
      { label: "Talent Acquisition & Training", to: "/service/TalentAcquisition" },
      { label: "Augmented Reality (AR)", to: "/#services-ar" },
    ],
  },
];

const SOCIALS = [
  { label: "Official Website", href: "https://gmmspl.com/", icon: Globe, hover: "hover:border-[#00D2FF]/60 hover:text-[#00D2FF] hover:shadow-[0_0_18px_rgba(0,210,255,0.35)]" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Share2, hover: "hover:border-[#00D2FF]/60 hover:text-[#00D2FF] hover:shadow-[0_0_18px_rgba(0,210,255,0.35)]" },
  { label: "YouTube", href: "https://www.youtube.com/", icon: PlayCircle, hover: "hover:border-[#FF6B00]/60 hover:text-[#FF6B00] hover:shadow-[0_0_18px_rgba(255,107,0,0.35)]" },
];

/* -------------------------------------------------------------------------- */
/*  VARIANTS                                                                  */
/* -------------------------------------------------------------------------- */
const colVariants = {
  hidden: { opacity: 0, y: 28 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" } }),
};
const liVariants = {
  hidden: { opacity: 0, x: -12 },
  show: (i) => ({ opacity: 1, x: 0, transition: { duration: 0.3, delay: 0.25 + i * 0.05 } }),
};

/* -------------------------------------------------------------------------- */
/*  BACK TO TOP (with scroll progress ring)                                   */
/* -------------------------------------------------------------------------- */
function BackToTop({ reduce }) {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={reduce ? undefined : { scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          className="group fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#0B101D]/90 text-[#00D2FF] shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors hover:border-[#00D2FF]/60 hover:text-white"
        >
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
            <motion.circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="url(#btt-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: progress }}
            />
            <defs>
              <linearGradient id="btt-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00D2FF" />
                <stop offset="100%" stopColor="#FF6B00" />
              </linearGradient>
            </defs>
          </svg>
          <ArrowUp className="relative h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/*  FOOTER                                                                    */
/* -------------------------------------------------------------------------- */
export default function Footer() {
  const reduce = useReducedMotion();
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const location = useLocation();

  // Make "/#section" links actually scroll (React Router's <Link> does not by itself)
  const handleLink = (e, to) => {
    if (!to.includes("#")) return; // normal route → let <Link> handle it
    e.preventDefault();
    const id = to.split("#")[1];
    const scroll = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    };
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(scroll, 120);
    } else {
      scroll();
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#060911] text-slate-400">
      {/* animated top accent line */}
      <div className="relative h-[2px] w-full overflow-hidden bg-white/5">
        <motion.div
          initial={{ x: "-100%" }}
          whileInView={{ x: "0%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="h-full w-full bg-gradient-to-r from-[#00D2FF]/70 via-emerald-400/60 to-[#FF6B00]/70"
        />
        {!reduce && (
          <motion.div
            aria-hidden="true"
            animate={{ x: ["-100%", "400%"] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
            className="absolute inset-y-0 w-1/5 bg-white/50 blur-[2px]"
          />
        )}
      </div>

      {/* background: grid + glows */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 0%, black 10%, transparent 65%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 0%, black 10%, transparent 65%)",
        }}
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, 30, 0], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[#00D2FF]/15 blur-3xl"
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, -30, 0], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-[#FF6B00]/10 blur-3xl"
      />

      {/* ghost watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center font-display text-[22vw] font-extrabold leading-none tracking-tighter text-transparent"
        style={{
          WebkitTextStroke: "1px rgba(255,255,255,0.045)",
          transform: "translateY(32%)",
        }}
      >
        GMMSPL
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Contact */}
          <motion.div
            variants={colVariants}
            custom={0}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5"
          >
            <Link to="/" className="group inline-flex items-center gap-3.5">
              <div className="relative h-14 w-14 shrink-0">
                {!reduce && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-[2px] rounded-2xl opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      backgroundImage:
                        "conic-gradient(from 0deg, transparent 0deg, #00D2FF 90deg, transparent 180deg, #FF6B00 270deg, transparent 360deg)",
                    }}
                  />
                )}
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[#00D2FF]/40 bg-gradient-to-br from-[#0E2233] to-[#0A0F1B] font-display text-2xl font-extrabold tracking-tighter text-[#00D2FF] shadow-[0_0_24px_rgba(0,210,255,0.2)] transition-shadow duration-300 group-hover:shadow-[0_0_34px_rgba(0,210,255,0.5)]">
                  GM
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
              <div className="leading-none">
                <div className="font-display text-[28px] font-extrabold tracking-tight">
                  <span className="text-[#00D2FF] transition-colors group-hover:text-cyan-300">GMM</span>
                  <span className="text-[#FF6B00] transition-colors group-hover:text-orange-400">SPL</span>
                </div>
                <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500 transition-colors group-hover:text-slate-300">
                  Your Innovations, Our Solutions
                </div>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Partnering with OEMs, Tier 1/2 suppliers, and SMEs across CAD/CAM platforms, PLM &amp; digital thread
              workflows, custom CAD automation, CAE/machine-element tools, and engineering talent.
            </p>

            <div className="mt-6 space-y-2.5 text-xs text-slate-300">
              <div className="group flex items-start gap-2.5 transition-colors hover:text-white">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00D2FF] transition-transform duration-200 group-hover:scale-125" />
                <span>GM Manufacturing Services Pvt. Ltd., Viman Nagar, Pune, Maharashtra, India</span>
              </div>
              <a
                href="mailto:info@gmmspl.com"
                className="group flex items-center gap-2.5 transition-colors hover:text-[#00D2FF]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#00D2FF] transition-transform duration-200 group-hover:scale-125 group-hover:-rotate-6" />
                <span>info@gmmspl.com</span>
              </a>
              <Link
                to="/#contact"
                onClick={(e) => handleLink(e, "/#contact")}
                className="group flex items-center gap-2.5 transition-colors hover:text-[#FF6B00]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#FF6B00] transition-transform duration-200 group-hover:scale-125 group-hover:rotate-6" />
                <span>Connect with Engineering Desk</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* Navigation columns */}
          {FOOTER_COLUMNS.map((col, ci) => (
            <motion.div
              key={col.heading}
              variants={colVariants}
              custom={ci + 1}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-2 lg:last:col-span-3"
            >
              <h3 className="relative inline-block font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
                {col.heading}
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + ci * 0.1 }}
                  className="absolute -bottom-1.5 left-0 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-[#00D2FF] to-[#FF6B00]"
                />
              </h3>
              <ul className="mt-6 space-y-2.5 text-sm">
                {col.links.map((item, li) => (
                  <motion.li key={item.label} variants={liVariants} custom={li}>
                    <Link
                      to={item.to}
                      onClick={(e) => handleLink(e, item.to)}
                      className="group inline-flex items-center gap-1 text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-[#00D2FF]"
                    >
                      <span className="h-[1px] w-0 bg-[#00D2FF] transition-all duration-200 group-hover:w-3" />
                      <span>{item.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom legal & social bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row"
        >
          <div>
            © Copyright {currentYear} <span className="font-semibold text-slate-300">GMMSPL</span>. All rights
            reserved.
          </div>

          <div className="flex items-center gap-3">
            {SOCIALS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.3 + i * 0.1 }}
                  whileHover={reduce ? undefined : { y: -4, rotate: 4 }}
                  whileTap={{ scale: 0.92 }}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111827]/70 text-slate-400 transition-all ${s.hover}`}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>

      <BackToTop reduce={reduce} />
    </footer>
  );
}