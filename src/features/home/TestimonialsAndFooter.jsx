import React, { useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useInView,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Quote, ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

/* -------------------------------------------------------------------------- */
/*  THEMES (cycled across cards)                                              */
/* -------------------------------------------------------------------------- */
const THEMES = {
  cyan: {
    border: "hover:border-[#00D2FF]/60 hover:shadow-[0_16px_44px_rgba(0,210,255,0.16)]",
    conic:
      "conic-gradient(from 0deg, transparent 0deg, #00D2FF 70deg, transparent 140deg, #FF6B00 230deg, transparent 300deg)",
    quote: "text-[#00D2FF]/70 group-hover:text-[#00D2FF]",
    avatar: "border-[#00D2FF]/40 bg-[#00D2FF]/10 text-[#00D2FF]",
    line: "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00]",
    spot: "rgba(0,210,255,0.14)",
    role: "group-hover:text-cyan-200",
  },
  emerald: {
    border: "hover:border-emerald-400/60 hover:shadow-[0_16px_44px_rgba(16,185,129,0.16)]",
    conic:
      "conic-gradient(from 0deg, transparent 0deg, #10B981 70deg, transparent 140deg, #00D2FF 230deg, transparent 300deg)",
    quote: "text-emerald-400/70 group-hover:text-emerald-400",
    avatar: "border-emerald-400/40 bg-emerald-500/10 text-emerald-400",
    line: "bg-gradient-to-r from-emerald-400 via-teal-300 to-[#00D2FF]",
    spot: "rgba(16,185,129,0.14)",
    role: "group-hover:text-emerald-200",
  },
  orange: {
    border: "hover:border-[#FF6B00]/60 hover:shadow-[0_16px_44px_rgba(255,107,0,0.16)]",
    conic:
      "conic-gradient(from 0deg, transparent 0deg, #FF6B00 70deg, transparent 140deg, #00D2FF 230deg, transparent 300deg)",
    quote: "text-[#FF6B00]/70 group-hover:text-[#FF6B00]",
    avatar: "border-[#FF6B00]/40 bg-[#FF6B00]/10 text-[#FF6B00]",
    line: "bg-gradient-to-r from-[#FF6B00] via-amber-400 to-[#00D2FF]",
    spot: "rgba(255,107,0,0.14)",
    role: "group-hover:text-orange-200",
  },
};
const THEME_CYCLE = ["cyan", "emerald", "orange"];

/* -------------------------------------------------------------------------- */
/*  DATA                                                                      */
/*  First three are yours. The last three are shortened from client letters   */
/*  on gmmspl.com – edit or remove as you like.                               */
/* -------------------------------------------------------------------------- */
const TESTIMONIALS = [
  {
    company: "Dran Classic Automation Systems",
    role: "Top-Down Design & Concurrent Engineering",
    quote:
      "Consultative discussions helped us adopt a true top-down design and concurrent engineering approach with PTC Creo Essentials aligned to our design goals.",
  },
  {
    company: "Zeal Tech Automation",
    role: "Software Delivery & Technical Support",
    quote:
      "Timely software delivery and responsive support made GMMSPL a reliable technical partner across our engineering operations.",
  },
  {
    company: "WIBRO / Engineering Design Team",
    role: "Modeling, Schematics & BOM Outputs",
    quote:
      "Dedicated application engineers resolved complex modeling and piping schematic queries with practical methodologies and clean BOM outputs.",
  },
  {
    company: "Manoj Naik",
    role: "Continuous Technical Support",
    quote:
      "Your team stayed supportive and responsive through the lockdown, and we would gladly recommend your services to our business contacts.",
  },
  {
    company: "Deepak D Bisure",
    role: "Support, Training & Pricing Guidance",
    quote:
      "The technical team was available whenever we needed them, and the sales team answered pricing questions quickly so we could plan our budgets.",
  },
  {
    company: "Harish Shenoy",
    role: "Creo Modeling & Piping Schematics",
    quote:
      "The application team handled our serious queries with good alternatives, and Creo made piping schematics and BOM quantity outputs easy.",
  },
];

const HEADING = "Trusted by Engineering Teams".split(" ");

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
/*  TESTIMONIAL CARD                                                          */
/* -------------------------------------------------------------------------- */
function TestimonialCard({ item, idx, reduce }) {
  const t = THEMES[THEME_CYCLE[idx % THEME_CYCLE.length]];
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const spot = useMotionTemplate`radial-gradient(300px circle at ${mx}px ${my}px, ${t.spot}, transparent 70%)`;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const fromX = idx % 3 === 0 ? -40 : idx % 3 === 2 ? 40 : 0;

  return (
    <motion.article
      onMouseMove={onMove}
      initial={{ opacity: 0, x: reduce ? 0 : fromX, y: 28 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease: "easeOut" }}
      whileHover={reduce ? undefined : { y: -7 }}
      className="group relative flex rounded-2xl p-[1.5px]"
    >
      {/* rotating border glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
        {!reduce && (
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-[80%] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ backgroundImage: t.conic }}
          />
        )}
      </div>

      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[15px] border border-white/10 bg-[#111827]/90 p-6 transition-all duration-300 group-hover:bg-[#111827] ${t.border}`}
      >
        {/* spotlight */}
        <motion.div
          aria-hidden="true"
          style={{ background: spot }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${t.line}`} />
        {/* oversized watermark quote */}
        <Quote className="pointer-events-none absolute -right-3 -top-3 h-24 w-24 rotate-12 text-white/[0.03] transition-all duration-500 group-hover:rotate-6 group-hover:text-white/[0.06]" />

        <div className="relative">
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.2 }}
            className="inline-block"
          >
            <Quote className={`h-6 w-6 transition-transform duration-300 group-hover:scale-125 ${t.quote}`} />
          </motion.div>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 transition-colors group-hover:text-slate-100">
            “{item.quote}”
          </p>
        </div>

        <div className="relative mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-display text-xs font-bold transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${t.avatar}`}
          >
            {initials(item.company)}
          </div>
          <div className="min-w-0">
            <div className="truncate font-display text-sm font-bold text-white">{item.company}</div>
            <div className={`mt-0.5 font-mono text-[11px] text-slate-400 transition-colors ${t.role}`}>{item.role}</div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* -------------------------------------------------------------------------- */
/*  SECTION                                                                   */
/* -------------------------------------------------------------------------- */
export default function TestimonialsAndFooter() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);

  // heading words start clipped, so trigger on the <h2> itself (a clipped child never "enters view")
  const headingRef = useRef(null);
  const headingIn = useInView(headingRef, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const orbY = useTransform(scrollYProgress, [0, 1], [-70, 110]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [90, -90]);

  const ctaMx = useMotionValue(-300);
  const ctaMy = useMotionValue(-300);
  const ctaSpot = useMotionTemplate`radial-gradient(420px circle at ${ctaMx}px ${ctaMy}px, rgba(0,210,255,0.12), transparent 70%)`;
  const onCtaMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ctaMx.set(e.clientX - r.left);
    ctaMy.set(e.clientY - r.top);
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#090D16] py-20 text-slate-100 md:py-24"
    >
      {/* background: grid + parallax orbs */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 10%, black 10%, transparent 60%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 10%, black 10%, transparent 60%)",
        }}
      />
      <motion.div style={{ y: reduce ? 0 : orbY }} className="pointer-events-none absolute -left-20 top-10">
        <div className="h-80 w-80 rounded-full bg-[#00D2FF]/10 blur-3xl" />
      </motion.div>
      <motion.div style={{ y: reduce ? 0 : orbY2 }} className="pointer-events-none absolute -right-20 bottom-10">
        <div className="h-80 w-80 rounded-full bg-[#FF6B00]/10 blur-3xl" />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45 }}
              className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]"
            >
              // CLIENT OUTCOMES
            </motion.span>
            <h2
              ref={headingRef}
              className="mt-2 flex flex-wrap gap-x-[0.3em] font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {HEADING.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: reduce ? 0 : "110%" }}
                    animate={{ y: headingIn || reduce ? 0 : "110%" }}
                    transition={{ duration: 0.55, delay: 0.05 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    className={`inline-block ${
                      i >= HEADING.length - 2
                        ? "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent"
                        : ""
                    }`}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-md text-sm text-slate-400"
          >
            Long-term partnerships built on responsive application support, workflow clarity, and measurable
            engineering value.
          </motion.p>
        </div>

        {/* cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <TestimonialCard key={item.company} item={item} idx={idx} reduce={reduce} />
          ))}
        </div>

        {/* bottom CTA banner – "Book Technical Demo" scrolls here; scroll-mt keeps it clear of the sticky navbar */}
        <motion.div
          id="contact"
          onMouseMove={onCtaMove}
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="group relative mt-16 scroll-mt-32 overflow-hidden rounded-2xl p-[1.5px]"
        >
          {/* animated gradient border */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
            {!reduce && (
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-[120%] opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  backgroundImage:
                    "conic-gradient(from 0deg, transparent 0deg, #00D2FF 60deg, transparent 130deg, #FF6B00 220deg, transparent 300deg)",
                }}
              />
            )}
            {reduce && <div className="absolute inset-0 bg-gradient-to-r from-[#00D2FF]/40 to-[#FF6B00]/40" />}
          </div>

          <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[15px] bg-gradient-to-r from-[#111827] via-[#0E1629] to-[#111827] p-7 sm:p-10 lg:flex-row lg:items-center">
            <motion.div
              aria-hidden="true"
              style={{ background: ctaSpot }}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            {!reduce && (
              <motion.div
                aria-hidden="true"
                animate={{ x: ["-100%", "300%"] }}
                transition={{ duration: 6, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
              />
            )}
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FF6B00]/10 blur-3xl" />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#FF6B00]">
                <Sparkles className="h-3.5 w-3.5" />
                // START A CONVERSATION
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Ready to modernize your CAD, CAM, or PLM workflow?
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Connect with our engineering team for software evaluation, custom automation, or training programs.
              </p>
            </div>

            <div className="relative shrink-0">
              {/* pulsing halo behind the button */}
              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-0 rounded-xl bg-[#FF6B00]/40"
                />
              )}
              <Button
                asChild
                size="lg"
                className="group/btn relative overflow-hidden rounded-xl bg-[#FF6B00] px-6 font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all duration-300 hover:bg-[#E05E00] hover:shadow-[0_0_36px_rgba(255,107,0,0.6)]"
              >
                <Link to="/contact" className="flex items-center gap-2">
                  <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover/btn:left-[120%] group-hover/btn:opacity-100" />
                  <Mail className="relative h-4 w-4" />
                  <span className="relative">Talk to GMMSPL</span>
                  <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}