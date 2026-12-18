import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Building2,
  Sparkles,
  User,
  Loader2,
  ExternalLink,
  MessageSquareText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import gmmsplBanner from "@/assets/common/GMMSPL_Baner.png";
// import gmmsplBanner from "@/assets/common/GMMSPL Futuristic Engineering Banner.png";

/* -------------------------------------------------------------------------- */
/*  CONFIG                                                                    */
/* -------------------------------------------------------------------------- */
const SUPPORT_EMAIL = "support@gmmspl.com";
const MAX_MESSAGE = 1000;

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  topic: "CAD, CAM, CAE & PLM Solutions",
  message: "",
  website: "", // honeypot – real users never fill this
};

const TOPICS = [
  "CAD, CAM, CAE & PLM Solutions",
  "PTC Creo / Windchill / Digital Thread",
  "Cimatron Mold, Die & CAM",
  "Custom CAD Automation & APIs",
  "Corporate Training & Talent",
  "General Inquiry",
];

const ADDRESS =
  "804, Finnswell, Besides Bajaj Finserv, Viman Nagar, Pune – 411014, Maharashtra, India";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f) {
  const e = {};
  if (!f.fullName.trim()) e.fullName = "Please enter your name.";
  if (!f.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(f.email.trim())) e.email = "Enter a valid email, e.g. name@company.com.";
  if (f.phone.trim() && f.phone.replace(/[^\d]/g, "").length < 7)
    e.phone = "Phone number looks too short.";
  if (!f.message.trim()) e.message = "Please tell us a little about your requirement.";
  return e;
}

/* -------------------------------------------------------------------------- */
/*  FIELD                                                                     */
/* -------------------------------------------------------------------------- */
function Field({ id, label, icon: Icon, error, required, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="block font-mono text-xs uppercase tracking-wider text-slate-300">
        {label}
        {required && <span className="text-[#FF6B00]"> *</span>}
      </label>
      <div className="group relative mt-2">
        {/* animated focus glow */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-[1px] rounded-xl opacity-0 blur-[2px] transition-opacity duration-300 group-focus-within:opacity-100 ${
            error
              ? "bg-red-500/50"
              : "bg-gradient-to-r from-[#00D2FF]/70 via-cyan-300/40 to-[#FF6B00]/60"
          }`}
        />
        <div className="relative">
          {Icon && (
            <Icon className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-500 transition-colors duration-200 group-focus-within:text-[#00D2FF]" />
          )}
          {children}
        </div>
      </div>
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            key="err"
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {error}
          </motion.p>
        ) : hint ? (
          <p className="mt-1.5 text-[11px] text-slate-500">{hint}</p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const inputBase =
  "relative w-full rounded-xl border bg-[#070B14] py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none";
const inputOk = "border-white/15 focus:border-[#00D2FF]";
const inputBad = "border-red-500/60 focus:border-red-400";

/* -------------------------------------------------------------------------- */
/*  SPOTLIGHT CARD                                                            */
/* -------------------------------------------------------------------------- */
function SpotCard({ children, className = "", color = "rgba(0,210,255,0.10)" }) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const bg = useMotionTemplate`radial-gradient(360px circle at ${mx}px ${my}px, ${color}, transparent 70%)`;
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      className={`group relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: bg }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative">{children}</div>
    </div>
  );
}

/* animated success tick */
function SuccessTick() {
  return (
    <svg viewBox="0 0 52 52" className="h-14 w-14" aria-hidden="true">
      <motion.circle
        cx="26" cy="26" r="23" fill="none" stroke="#34D399" strokeWidth="3"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }}
      />
      <motion.path
        d="M15 27 L23 35 L38 18" fill="none" stroke="#34D399" strokeWidth="4"
        strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.5 }}
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  PAGE                                                                      */
/* -------------------------------------------------------------------------- */
export default function ContactPage() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "message" ? value.slice(0, MAX_MESSAGE) : value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
    if (status.type === "error") setStatus({ type: "idle", text: "" });
  };

  const handleCopySummary = async () => {
    const summary = [
      `Name: ${form.fullName || "-"}`,
      `Email: ${form.email || "-"}`,
      `Phone: ${form.phone || "-"}`,
      `Company: ${form.company || "-"}`,
      `Topic: ${form.topic}`,
      `Message: ${form.message || "-"}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // bots fill the hidden field – pretend success, send nothing
    if (form.website) {
      setStatus({ type: "success", text: "Thank you." });
      setForm(INITIAL_FORM);
      return;
    }

    const found = validate(form);
    setErrors(found);
    const firstKey = Object.keys(found)[0];
    if (firstKey) {
      setStatus({ type: "error", text: "Please fix the highlighted fields and try again." });
      formRef.current?.querySelector(`[name="${firstKey}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    const { website, ...payload } = form;
    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Failed to send message");

        setStatus({
          type: "success",
          text: "Your inquiry has been submitted. Our engineering team will get back to you shortly.",
        });
        setForm(INITIAL_FORM);
      } else {
        // No backend configured → open the visitor's email app with everything pre-filled,
        // instead of pretending the message was sent.
        const subject = `Website inquiry: ${payload.topic}`;
        const body = [
          `Name: ${payload.fullName}`,
          `Email: ${payload.email}`,
          `Phone: ${payload.phone || "-"}`,
          `Company: ${payload.company || "-"}`,
          `Topic: ${payload.topic}`,
          "",
          payload.message,
        ].join("\n");
        window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setStatus({
          type: "info",
          text: `Your email app should open with the message ready. If it doesn't, write to ${SUPPORT_EMAIL} directly.`,
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: `Could not send your message right now. Please email ${SUPPORT_EMAIL} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const msgLeft = MAX_MESSAGE - form.message.length;

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#090D16] py-16 text-slate-100 md:py-24">
      {/* background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 15%, black 10%, transparent 65%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 15%, black 10%, transparent 65%)",
        }}
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, 35, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#00D2FF]/12 blur-3xl"
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, -35, 0], y: [0, 25, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-12 right-[20%] h-96 w-96 rounded-full bg-[#FF6B00]/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-white/10 pb-8">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">// CONTACT GMMSPL</span>
            <Badge variant="outline" className="relative overflow-hidden border-[#FF6B00]/45 bg-[#FF6B00]/10 font-mono text-[11px] text-orange-300">
              Engineering &amp; Software Desk
              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ["-120%", "320%"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
              )}
            </Badge>
          </motion.div>

          <h1 className="mt-4 flex flex-wrap gap-x-[0.3em] font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {["Get", "in", "Touch", "with"].map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: reduce ? 0 : "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {w}
                </motion.span>
              </span>
            ))}
            <span className="inline-block overflow-hidden pb-1">
              <motion.span
                initial={{ y: reduce ? 0 : "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent"
              >
                GMMSPL
              </motion.span>
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base"
          >
            Share your project scope, CAD/CAM/PLM requirements, custom automation goals, or training inquiries—our
            team will route your request and respond by email.
          </motion.p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* ---------------- FORM ---------------- */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : -40, y: 18 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="relative rounded-2xl p-[1.5px] lg:col-span-7"
          >
            {/* soft animated border */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
              {!reduce && (
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-[100%] opacity-40"
                  style={{
                    backgroundImage:
                      "conic-gradient(from 0deg, transparent 0deg, #00D2FF 60deg, transparent 130deg, #FF6B00 220deg, transparent 300deg)",
                  }}
                />
              )}
              {reduce && <div className="absolute inset-0 bg-gradient-to-br from-[#00D2FF]/25 to-[#FF6B00]/25" />}
            </div>

            <div className="relative overflow-hidden rounded-[15px] bg-[#0B101D] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-white">
                  <MessageSquareText className="h-5 w-5 text-[#00D2FF]" />
                  Send an Inquiry
                </h2>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-300 transition-all hover:border-[#00D2FF]/50 hover:text-white active:scale-95"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span key="c" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                      </motion.span>
                    ) : (
                      <motion.span key="n" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-1.5">
                        <Copy className="h-3.5 w-3.5 text-[#00D2FF]" /> Copy Details
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              {/* SUCCESS STATE replaces the form */}
              <AnimatePresence mode="wait">
                {status.type === "success" ? (
                  <motion.div
                    key="success"
                    role="status"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center py-14 text-center"
                  >
                    <SuccessTick />
                    <h3 className="mt-5 font-display text-2xl font-bold text-white">Inquiry submitted</h3>
                    <p className="mt-2 max-w-md text-sm text-slate-400">{status.text}</p>
                    <button
                      type="button"
                      onClick={() => setStatus({ type: "idle", text: "" })}
                      className="mt-6 rounded-lg border border-white/15 px-4 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-[#00D2FF]/60 hover:text-[#00D2FF]"
                    >
                      Send another inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field id="fullName" label="Full Name" icon={User} required error={errors.fullName}>
                        <input
                          id="fullName" name="fullName" type="text" autoComplete="name"
                          value={form.fullName} onChange={handleChange} placeholder="Your name"
                          aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined}
                          className={`${inputBase} pl-10 pr-4 ${errors.fullName ? inputBad : inputOk}`}
                        />
                      </Field>

                      <Field id="email" label="Work Email" icon={Mail} required error={errors.email}>
                        <input
                          id="email" name="email" type="email" autoComplete="email"
                          value={form.email} onChange={handleChange} placeholder="name@company.com"
                          aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
                          className={`${inputBase} pl-10 pr-4 ${errors.email ? inputBad : inputOk}`}
                        />
                      </Field>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field id="phone" label="Phone Number" icon={Phone} error={errors.phone}>
                        <input
                          id="phone" name="phone" type="tel" autoComplete="tel"
                          value={form.phone} onChange={handleChange} placeholder="+91 ..."
                          aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined}
                          className={`${inputBase} pl-10 pr-4 ${errors.phone ? inputBad : inputOk}`}
                        />
                      </Field>

                      <Field id="company" label="Company / Organization" icon={Building2}>
                        <input
                          id="company" name="company" type="text" autoComplete="organization"
                          value={form.company} onChange={handleChange} placeholder="Company name"
                          className={`${inputBase} pl-10 pr-4 ${inputOk}`}
                        />
                      </Field>
                    </div>

                    {/* Topic chips */}
                    <div>
                      <span id="topic-label" className="block font-mono text-xs uppercase tracking-wider text-slate-300">
                        Requirement Area
                      </span>
                      <div role="radiogroup" aria-labelledby="topic-label" className="mt-2 flex flex-wrap gap-2">
                        {TOPICS.map((t) => {
                          const active = form.topic === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => setForm((p) => ({ ...p, topic: t }))}
                              className={`relative rounded-full border px-3.5 py-1.5 text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] ${
                                active
                                  ? "border-[#00D2FF]/70 text-[#00D2FF]"
                                  : "border-white/12 text-slate-400 hover:border-white/30 hover:text-slate-200"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="topic-pill"
                                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                                  className="absolute inset-0 rounded-full bg-[#00D2FF]/10 shadow-[0_0_16px_rgba(0,210,255,0.25)]"
                                />
                              )}
                              <span className="relative">{t}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <Field id="message" label="Message / Project Details" required error={errors.message}>
                      <textarea
                        id="message" name="message" rows={5}
                        value={form.message} onChange={handleChange}
                        placeholder="Tell us about your CAD/CAM/PLM tools, automation needs, or timeline..."
                        aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}
                        className={`${inputBase} px-4 ${errors.message ? inputBad : inputOk}`}
                      />
                      <span className={`absolute bottom-2 right-3 font-mono text-[10px] ${msgLeft < 100 ? "text-[#FF6B00]" : "text-slate-600"}`}>
                        {msgLeft}
                      </span>
                    </Field>

                    {/* honeypot (hidden from people and screen readers) */}
                    <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
                    </div>

                    <div aria-live="polite">
                      <AnimatePresence>
                        {status.type === "error" && (
                          <motion.div
                            key="err"
                            initial={{ opacity: 0, y: -6, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-start gap-2.5 overflow-hidden rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-sm text-red-300"
                          >
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                            <span>{status.text}</span>
                          </motion.div>
                        )}
                        {status.type === "info" && (
                          <motion.div
                            key="info"
                            initial={{ opacity: 0, y: -6, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-start gap-2.5 overflow-hidden rounded-xl border border-[#00D2FF]/40 bg-[#00D2FF]/10 p-3.5 text-sm text-cyan-200"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                            <span>{status.text}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={submitting}
                      className="group/btn relative w-full overflow-hidden rounded-xl bg-[#FF6B00] px-6 font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)] disabled:opacity-80 sm:w-auto"
                    >
                      <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover/btn:left-[120%] group-hover/btn:opacity-100" />
                      {submitting ? (
                        <Loader2 className="relative mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="relative mr-2 h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-1" />
                      )}
                      <span className="relative">{submitting ? "Sending..." : "Send Inquiry"}</span>
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ---------------- RIGHT COLUMN ---------------- */}
          <div className="space-y-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: reduce ? 0 : 40, y: 18 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
              whileHover={reduce ? undefined : { y: -4 }}
              className="group overflow-hidden rounded-2xl border border-[#00D2FF]/25 bg-[#0B101D]/95 p-3 transition-all duration-300 hover:border-[#00D2FF]/60 hover:shadow-[0_16px_44px_rgba(0,210,255,0.16)]"
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={gmmsplBanner}
                  alt="GMMSPL - Your Innovations, Our Solutions"
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {!reduce && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ x: ["-120%", "320%"] }}
                    transition={{ duration: 5, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
                    className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  />
                )}
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1 font-mono text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF6B00]" />
                  CAD · CAM · PLM · Automation
                </span>
                <span>Pune</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: reduce ? 0 : 40, y: 18 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: "easeOut" }}
            >
              <SpotCard className="rounded-2xl border border-white/10 bg-[#0B101D]/95 p-6 transition-colors duration-300 hover:border-[#00D2FF]/40">
                <div className="flex items-center gap-2.5">
                  <Building2 className="h-5 w-5 text-[#00D2FF]" />
                  <h2 className="font-display text-lg font-bold text-white">Direct Contact Channels</h2>
                </div>

                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } } }}
                  className="mt-5 space-y-3 text-sm text-slate-300"
                >
                  <motion.a
                    variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group/row flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-[#00D2FF]/30 hover:bg-[#00D2FF]/[0.05]"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00D2FF] transition-transform duration-200 group-hover/row:scale-125" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between font-semibold text-white">
                        Pune Office
                        <ExternalLink className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover/row:text-[#00D2FF]" />
                      </div>
                      <div className="text-xs leading-relaxed text-slate-400">{ADDRESS}</div>
                    </div>
                  </motion.a>

                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                    className="group/row flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-[#00D2FF]/30 hover:bg-[#00D2FF]/[0.05]"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00D2FF] transition-transform duration-200 group-hover/row:scale-125 group-hover/row:-rotate-6" />
                    <div className="space-y-1 text-xs">
                      <div>
                        <span className="text-slate-400">Support &amp; Sales: </span>
                        <a href="mailto:support@gmmspl.com" className="font-medium text-cyan-300 hover:underline">support@gmmspl.com</a>
                      </div>
                      <div>
                        <span className="text-slate-400">HR &amp; Careers: </span>
                        <a href="mailto:hr@gmmspl.com" className="font-medium text-cyan-300 hover:underline">hr@gmmspl.com</a>
                      </div>
                    </div>
                  </motion.div>

                  <motion.a
                    variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                    href="tel:+918983028028"
                    className="group/row flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-[#FF6B00]/30 hover:bg-[#FF6B00]/[0.05]"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00] transition-transform duration-200 group-hover/row:scale-125 group-hover/row:rotate-6" />
                    <div className="text-xs">
                      <div className="font-semibold text-white">Phone</div>
                      <span className="text-slate-300 group-hover/row:text-[#FF6B00]">+91 8983028028</span>
                    </div>
                  </motion.a>
                </motion.div>
              </SpotCard>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}