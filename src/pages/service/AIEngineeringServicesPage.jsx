import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import {
  MessagesSquare, Cpu, Eye, Bot, CheckCircle2, ArrowUpRight, Mail, ChevronDown, RotateCcw,
  Sparkles, ArrowUp, FileText, Check, Database, FlaskConical, Rocket, Activity,
  ArrowRight, AlertTriangle, Wrench,
} from "lucide-react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=JetBrains+Mono:wght@400;600&display=swap');
.f-d{font-family:'Bricolage Grotesque',system-ui,sans-serif}
.f-m{font-family:'JetBrains Mono',ui-monospace,monospace}
.an-att{animation:anAtt 3s ease-in-out infinite}
@keyframes anAtt{0%,100%{opacity:.1}50%{opacity:.95}}
.rb-blink{transform-box:fill-box;transform-origin:center;animation:rbBlink 5s infinite}
@keyframes rbBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
.rb-glow{animation:rbGlow 2.4s ease-in-out infinite}
@keyframes rbGlow{50%{opacity:.45}}
.rb-float{animation:rbFloat 5s ease-in-out infinite}
@keyframes rbFloat{50%{transform:translateY(-6px)}}
.cr-blink{animation:crBlink 1s steps(1) infinite}
@keyframes crBlink{50%{opacity:0}}
`;

const OR = "#FF6B00";
const GREEN = "#34D399";
/* darker tones used on the LIGHT animation panels so text is easy to read */
const L_GREEN = "#059669";
const L_OR = "#EA580C";
const REPLAY_PAUSE = 2500; // ms to wait after an animation ends, then it restarts
const Brand = () => (<><b className="text-[#00D2FF]">GMM</b><b className="text-[#FF6B00]">SPL</b></>);
const CARD = "rounded-2xl border border-white/10 bg-[#0B1220]";
const LIGHT_CARD = "rounded-2xl border border-white/10 bg-white text-slate-800 shadow-xl shadow-black/20";

/* ========================================================================== */
/*  ROBOT HEAD (unchanged): glowing eyes, head follows the cursor             */
/* ========================================================================== */
function RobotHead({ reduce }) {
  const ref = useRef(null);
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const cfg = { stiffness: 110, damping: 15, mass: 0.7 };
  const sx = useSpring(tx, cfg);
  const sy = useSpring(ty, cfg);
  const rotateY = useTransform(sx, (v) => v * 26);
  const rotateX = useTransform(sy, (v) => v * -18);
  const rotateZ = useTransform(sx, (v) => v * 3);
  const faceX = useTransform(sx, (v) => v * 10);
  const faceY = useTransform(sy, (v) => v * 6);
  const eyeX = useTransform(sx, (v) => v * 14);
  const eyeY = useTransform(sy, (v) => v * 8);

  useEffect(() => {
    if (reduce) return;
    let last = 0;
    const clamp = (v) => Math.max(-1, Math.min(1, v));
    const move = (e) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      tx.set(clamp((e.clientX - (r.left + r.width / 2)) / 420));
      ty.set(clamp((e.clientY - (r.top + r.height / 2)) / 320));
      last = Date.now();
    };
    const idle = setInterval(() => {
      if (Date.now() - last > 3500) { tx.set(Math.random() * 1.6 - 0.8); ty.set(Math.random() * 0.8 - 0.4); }
    }, 2200);
    window.addEventListener("pointermove", move);
    return () => { window.removeEventListener("pointermove", move); clearInterval(idle); };
  }, [reduce, tx, ty]);

  return (
    <div ref={ref} className="relative mx-auto aspect-[320/340] w-full max-w-[340px] select-none" aria-hidden="true">
      <div className="absolute inset-x-4 top-8 h-52 rounded-full bg-[#00D2FF]/20 blur-3xl" />
      <svg viewBox="0 0 320 340" className="absolute inset-0 h-full w-full">
        <ellipse cx="160" cy="322" rx="100" ry="10" fill="#00D2FF" opacity="0.15" />
        <rect x="136" y="250" width="48" height="50" rx="8" fill="#121A2E" stroke="#00D2FF" strokeOpacity="0.4" strokeWidth="1.5" />
        {[262, 274, 286].map((y) => <line key={y} x1="142" y1={y} x2="178" y2={y} stroke="#00D2FF" strokeOpacity="0.25" strokeWidth="2" />)}
        <path d="M60 340Q66 296 130 290H190Q254 296 260 340Z" fill="#0F172A" stroke="#00D2FF" strokeOpacity="0.45" strokeWidth="1.8" />
        <circle cx="160" cy="318" r="9" fill="none" stroke="#00D2FF" strokeWidth="2" opacity="0.8" />
        <circle className="rb-glow" cx="160" cy="318" r="4" fill="#00D2FF" />
      </svg>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { rotateX, rotateY, rotateZ, transformPerspective: 900, transformOrigin: "50% 88%" }}>
        <div className={`h-full w-full ${reduce ? "" : "rb-float"}`}>
          <svg viewBox="0 0 320 340" className="h-full w-full overflow-visible">
            <defs>
              <linearGradient id="rbShell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#233152" /><stop offset="1" stopColor="#0C1220" /></linearGradient>
              <filter id="rbBlur" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="7" /></filter>
            </defs>
            <line x1="160" y1="44" x2="160" y2="66" stroke="#00D2FF" strokeOpacity="0.7" strokeWidth="3" />
            <circle className="rb-glow" cx="160" cy="36" r="12" fill={OR} filter="url(#rbBlur)" />
            <circle cx="160" cy="36" r="6" fill={OR} />
            {[56, 248].map((x) => (
              <g key={x}>
                <rect x={x} y="128" width="16" height="62" rx="7" fill="#121A2E" stroke="#00D2FF" strokeOpacity="0.5" strokeWidth="1.8" />
                <rect className="rb-glow" x={x + 6} y="140" width="4" height="38" rx="2" fill="#00D2FF" />
              </g>
            ))}
            <rect x="72" y="64" width="176" height="190" rx="46" fill="url(#rbShell)" stroke="#00D2FF" strokeOpacity="0.55" strokeWidth="2" />
            <path d="M92 100Q160 70 228 100" fill="none" stroke="#fff" strokeOpacity="0.08" strokeWidth="6" strokeLinecap="round" />
            <rect x="132" y="80" width="56" height="5" rx="2.5" fill={OR} opacity="0.85" />
            <motion.g style={reduce ? undefined : { x: faceX, y: faceY }}>
              <rect x="92" y="108" width="136" height="90" rx="32" fill="#05080F" stroke="#00D2FF" strokeOpacity="0.7" strokeWidth="1.6" />
              <motion.g style={reduce ? undefined : { x: eyeX, y: eyeY }}>
                <g className="rb-blink">
                  {[128, 192].map((cx) => (
                    <g key={cx}>
                      <circle className="rb-glow" cx={cx} cy="153" r="22" fill="#00D2FF" filter="url(#rbBlur)" />
                      <circle cx={cx} cy="153" r="14" fill="#00D2FF" style={{ filter: "drop-shadow(0 0 8px #00D2FF)" }} />
                      <circle cx={cx} cy="153" r="6" fill="#fff" opacity="0.95" />
                    </g>
                  ))}
                </g>
              </motion.g>
              {[0, 1, 2, 3, 4].map((i) => <rect key={i} className="an-att" style={{ animationDelay: `${i * 0.25}s` }} x={134 + i * 11} y="214" width="6" height="14" rx="3" fill="#00D2FF" />)}
            </motion.g>
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

/* ========================================================================== */
/*  SERVICE VISUALS (light theme).                                            */
/*  Every visual calls onDone() when it has fully finished playing.           */
/*  Chapter then waits REPLAY_PAUSE ms and restarts it.                       */
/* ========================================================================== */
const tm = (reduce) => (d, dur = 0.4) => (reduce ? { duration: 0 } : { delay: d, duration: dur });

/* 1. LLM: ChatGPT / Claude style chat (user asks, bot thinks, bot types reply) */
const LLM_QUESTION = "Why did refunds go up in March?";
const LLM_REPLY = "Refunds rose 18% after the March pricing change, mostly on annual plans in Europe. The change was approved in the 12 March pricing memo.";
const LLM_SOURCES = ["Finance · Q1 report", "Support tickets · March", "Pricing memo 12 Mar"];

function VLLM({ c, reduce, onDone }) {
  const t = tm(reduce);
  const [phase, setPhase] = useState(reduce ? 4 : 0); // 0 empty, 1 user msg, 2 thinking, 3 reading sources, 4 replying
  const [n, setN] = useState(reduce ? LLM_REPLY.length : 0);

  useEffect(() => {
    if (reduce) return;
    const ids = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 2000),
      setTimeout(() => setPhase(3), 4000),
      setTimeout(() => setPhase(4), 5600),
    ];
    return () => ids.forEach(clearTimeout);
  }, [reduce]);

  useEffect(() => {
    if (reduce || phase !== 4) return;
    const id = setInterval(() => setN((v) => Math.min(v + 2, LLM_REPLY.length)), 45);
    return () => clearInterval(id);
  }, [phase, reduce]);

  const done = n >= LLM_REPLY.length;

  /* tell the page we are finished (after the source tags have shown for a moment) */
  useEffect(() => {
    if (reduce || !done) return;
    const id = setTimeout(() => onDone && onDone(), 1200);
    return () => clearTimeout(id);
  }, [done, reduce, onDone]);

  return (
    <div className="flex min-h-[340px] flex-col bg-white">
      <div className="flex-1 space-y-5 p-5 sm:p-6">
        {phase >= 1 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={t(0, 0.45)} className="ml-auto w-fit max-w-[85%] rounded-3xl bg-slate-100 px-4 py-2.5 text-sm text-slate-800">
            {LLM_QUESTION}
          </motion.div>
        )}

        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={t(0, 0.45)} className="flex gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#041018]" style={{ background: c }}>
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              {phase < 4 && (
                <div className="flex items-center gap-2.5 text-sm text-slate-500">
                  <span className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} className="h-2 w-2 rounded-full bg-slate-400" animate={reduce ? undefined : { y: [0, -5, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />
                    ))}
                  </span>
                  <span>{phase === 2 ? "Thinking…" : "Reading your documents…"}</span>
                </div>
              )}

              {phase >= 3 && (
                <div className="f-m mt-3 flex flex-wrap gap-2 text-[11px]">
                  {LLM_SOURCES.map((s, i) => (
                    <motion.span key={s} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={t(i * 0.4, 0.35)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-slate-700">
                      <FileText className="h-3 w-3" style={{ color: L_OR }} />{s}
                    </motion.span>
                  ))}
                </div>
              )}

              {phase >= 4 && (
                <p className="mt-3 text-sm leading-relaxed text-slate-800">
                  {LLM_REPLY.slice(0, n)}
                  {!done && <span className="cr-blink ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-slate-800" />}
                </p>
              )}
              {done && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={t(0, 0.4)} className="mt-3 flex items-center gap-2">
                  <span className="text-xs text-slate-500">Sources:</span>
                  {[1, 2, 3].map((k) => (
                    <span key={k} className="f-m rounded px-1.5 py-0.5 text-[11px] font-semibold" style={{ background: "#FFEDD5", color: L_OR }}>[{k}]</span>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </div>

      <div className="border-t border-slate-200 p-3 sm:p-4">
        <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 py-1.5 pl-4 pr-1.5">
          <span className="flex-1 truncate text-sm text-slate-400">Ask anything about your business…</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white"><ArrowUp className="h-4 w-4" /></span>
        </div>
      </div>
    </div>
  );
}

/* 2. AI Engineering: a simple 4-step story in plain words.
      Idea: AI engineering = BUILD the AI + KEEP it working every day.        */
const ENG_STEPS = [
  [Database, "Collect data"],
  [FlaskConical, "Build & test"],
  [Rocket, "Go live"],
  [Activity, "Keep watching"],
];
const ENG_CAPTION = [
  "",
  "We gather your data: documents, databases, images and spreadsheets.",
  "We teach the AI with examples, then test it on cases it has never seen.",
  "We connect it to the tools your team already uses, so it works every day.",
  "We keep watching. If quality slips, we fix it and retrain the AI.",
  "AI engineering = building the AI + keeping it working, every single day.",
];
const ENG_WRONG = [7, 23, 41, 66]; // the 4 dots that are wrong out of 100

function VEng({ c, reduce, onDone }) {
  const [step, setStep] = useState(reduce ? 5 : 0); // 0 intro, 1..4 steps, 5 summary
  const [h, setH] = useState(reduce ? 2 : 0);       // health: 0 good, 1 dropped, 2 fixed

  useEffect(() => {
    if (reduce) return;
    const plan = [
      [500, () => setStep(1)],
      [3600, () => setStep(2)],
      [7200, () => setStep(3)],
      [10200, () => setStep(4)],
      [11400, () => setH(1)],
      [13200, () => setH(2)],
      [15600, () => setStep(5)],
      [19000, () => onDone && onDone()],
    ];
    const ids = plan.map(([ms, fn]) => setTimeout(fn, ms));
    return () => ids.forEach(clearTimeout);
  }, [reduce, onDone]);

  const healthVal = h === 1 ? 81 : 96;
  const healthCol = h === 1 ? L_OR : L_GREEN;
  const healthMsg = h === 0 ? "Quality is good" : h === 1 ? "Quality dropped: a new kind of input appeared" : "Fixed: AI retrained, quality is back";

  return (
    <div className="bg-white p-5 sm:p-6">
      {/* progress: which step are we on */}
      <ol className="flex items-center">
        {ENG_STEPS.map(([Icon, label], i) => {
          const state = step > i + 1 || step === 5 ? "done" : step === i + 1 ? "active" : "wait";
          return (
            <React.Fragment key={label}>
              <li className="flex flex-col items-center gap-1.5">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-500" style={{ background: state === "done" ? "#10B981" : state === "active" ? c : "#F1F5F9", color: state === "wait" ? "#94A3B8" : "#fff" }}>
                  {state === "done" ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                  {state === "active" && !reduce && <span className="absolute inset-0 animate-ping rounded-full opacity-30" style={{ background: c }} />}
                </span>
                <span className="text-center text-[11px] font-semibold leading-tight" style={{ color: state === "wait" ? "#94A3B8" : "#0F172A" }}>{label}</span>
              </li>
              {i < 3 && <span className="mx-1 mb-5 h-0.5 flex-1 rounded bg-slate-200"><span className="block h-full rounded transition-all duration-700" style={{ width: step > i + 1 ? "100%" : "0%", background: "#10B981" }} /></span>}
            </React.Fragment>
          );
        })}
      </ol>

      {/* what is happening now */}
      <div className="mt-5 flex min-h-[190px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-4">
        {step === 0 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-sm text-slate-500">Let's see how AI goes from an idea to daily use…</motion.p>
        )}

        {/* 1: data flows into the AI */}
        {step === 1 && (
          <div key="s1" className="flex w-full items-center justify-center gap-3 sm:gap-6">
            <ul className="space-y-2">
              {[[FileText, "Documents"], [Database, "Databases"], [Eye, "Images"], [Activity, "Spreadsheets"]].map(([Ic, l], i) => (
                <motion.li key={l} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={reduce ? { duration: 0 } : { delay: 0.2 + i * 0.5, duration: 0.6 }} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
                  <Ic className="h-3.5 w-3.5" style={{ color: c }} />{l}
                </motion.li>
              ))}
            </ul>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={reduce ? { duration: 0 } : { delay: 1.2, duration: 0.6 }}><ArrowRight className="h-6 w-6 text-slate-400" /></motion.span>
            <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={reduce ? { duration: 0 } : { delay: 1.6, duration: 0.7 }} className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl text-white shadow-lg" style={{ background: c }}>
              <Cpu className="h-8 w-8" /><span className="mt-1 text-xs font-bold">Your AI</span>
            </motion.div>
          </div>
        )}

        {/* 2: test on 100 new cases */}
        {step === 2 && (
          <div key="s2" className="w-full text-center">
            <p className="text-sm font-semibold text-slate-800">Test on 100 cases the AI has never seen</p>
            <div className="mx-auto mt-3 grid max-w-[260px] grid-cols-10 gap-1.5">
              {Array.from({ length: 100 }).map((_, i) => (
                <motion.span key={i} initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={reduce ? { duration: 0 } : { delay: 0.3 + i * 0.018, duration: 0.25 }} className="h-3.5 rounded-full" style={{ background: ENG_WRONG.includes(i) ? L_OR : "#10B981" }} />
              ))}
            </div>
            <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={reduce ? { duration: 0 } : { delay: 2.4, duration: 0.5 }} className="mt-3 text-sm text-slate-700">
              <b style={{ color: L_GREEN }}>96 correct</b> · <b style={{ color: L_OR }}>4 wrong</b> → good enough to go live
            </motion.p>
          </div>
        )}

        {/* 3: connected to your tools, live */}
        {step === 3 && (
          <div key="s3" className="flex w-full items-center justify-center gap-3 sm:gap-6">
            <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={reduce ? { duration: 0 } : { duration: 0.6 }} className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl text-white shadow-lg" style={{ background: c }}>
              <Cpu className="h-7 w-7" /><span className="mt-1 text-[11px] font-bold">Your AI</span>
            </motion.div>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={reduce ? { duration: 0 } : { delay: 0.6, duration: 0.6 }}><ArrowRight className="h-6 w-6 text-slate-400" /></motion.span>
            <ul className="space-y-2">
              {["CRM", "ERP", "Helpdesk"].map((l, i) => (
                <motion.li key={l} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={reduce ? { duration: 0 } : { delay: 1 + i * 0.5, duration: 0.5 }} className="rounded-lg border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">{l}</motion.li>
              ))}
            </ul>
            <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={reduce ? { duration: 0 } : { delay: 2.4, duration: 0.5 }} className="f-m inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />LIVE
            </motion.span>
          </div>
        )}

        {/* 4: health monitor with a problem and a fix */}
        {step === 4 && (
          <div key="s4" className="w-full max-w-sm">
            <div className="flex items-end justify-between">
              <span className="text-sm font-semibold text-slate-800">AI quality today</span>
              <span className="f-d text-3xl font-extrabold" style={{ color: healthCol }}>{healthVal}%</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${healthVal}%`, background: healthCol }} />
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-500" style={{ background: h === 1 ? "#FFEDD5" : "#D1FAE5", color: h === 1 ? "#9A3412" : "#065F46" }}>
              {h === 1 ? <AlertTriangle className="h-4 w-4 shrink-0" /> : h === 2 ? <Wrench className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
              {healthMsg}
            </div>
          </div>
        )}

        {/* summary */}
        {step === 5 && (
          <motion.div key="s5" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={reduce ? { duration: 0 } : { duration: 0.7 }} className="text-center">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <span className="rounded-xl px-4 py-2 text-sm font-bold text-white" style={{ background: c }}>Build the AI</span>
              <span className="text-xl font-bold text-slate-400">+</span>
              <span className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-bold text-white">Keep it working</span>
            </div>
            <p className="f-d mt-3 text-lg font-bold text-slate-900">= AI Engineering</p>
          </motion.div>
        )}
      </div>

      {/* plain-words caption */}
      <p className="mt-3 min-h-[40px] text-center text-sm leading-relaxed text-slate-600">{ENG_CAPTION[step]}</p>
    </div>
  );
}

/* 3. Computer Vision: a photo gets scanned, items get boxed, a problem is flagged
      (a shelf of packages: works for retail, warehouse, logistics, any camera feed) */
function VVision({ c, reduce, onDone }) {
  const t = tm(reduce);
  const box = { transformBox: "fill-box", transformOrigin: "center" };
  const items = [[50, 75, 60, 55], [125, 60, 70, 70], [210, 80, 60, 50]]; // x, y, w, h

  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => onDone && onDone(), 5200);
    return () => clearTimeout(id);
  }, [reduce, onDone]);

  return (
    <div className="bg-white p-5 sm:p-6">
      <div className="relative mx-auto aspect-[16/9] max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
        <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full">
          {/* shelf */}
          <rect x="20" y="130" width="280" height="8" rx="2" fill="#CBD5E1" />
          <rect x="30" y="138" width="6" height="30" fill="#CBD5E1" />
          <rect x="284" y="138" width="6" height="30" fill="#CBD5E1" />
          {/* packages */}
          {items.map(([x, y, w, h], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
              <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + 14} stroke="#CBD5E1" strokeWidth="2" />
              <rect x={x + 8} y={y + h - 20} width={w - 16} height="10" rx="2" fill="#E2E8F0" />
            </g>
          ))}
          {/* dent on the 3rd package */}
          <path d="M228 80l8 12l-7 9l9 14" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {/* detections */}
          {items.slice(0, 2).map(([x, y, w, h], i) => (
            <motion.rect key={`b${i}`} x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx="4" fill="none" stroke="#10B981" strokeWidth="1.8" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={t(1.2 + i * 0.5, 0.5)} style={box} />
          ))}
          <motion.rect x="205" y="75" width="70" height="60" rx="4" fill={`${L_OR}22`} stroke={L_OR} strokeWidth="2" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={t(2.9, 0.5)} style={box} />
          <motion.text x="240" y="68" textAnchor="middle" fontSize="9" fontWeight="700" fill={L_OR} className="f-m" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={t(3.3, 0.4)}>damaged 0.94</motion.text>
        </svg>
        <motion.div className="absolute inset-x-0 h-0.5" style={{ background: c, boxShadow: `0 0 14px ${c}` }} initial={{ top: "0%" }} animate={{ top: "100%" }} transition={t(0.3, 3)} />
      </div>
      <ul className="f-m mx-auto mt-4 flex max-w-xl flex-wrap gap-2 text-xs">
        {[["Items counted 3 of 3", L_GREEN, 2.4], ["Damaged package found", L_OR, 3.4], ["Decision: flag for review", L_OR, 4.2]].map(([l, col, d]) => (
          <motion.li key={l} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={t(d, 0.4)} className="rounded-md border px-2.5 py-1 font-semibold" style={{ borderColor: `${col}66`, color: col, background: `${col}12` }}>{l}</motion.li>
        ))}
      </ul>
    </div>
  );
}

/* 4. Agentic AI: task board where cards move until a human approves */
const TASKS = ["Read customer email", "Check order in CRM", "Draft refund reply", "Send $240 refund"];
const COLS = ["Queued", "Working", "Done"];
function VAgent({ c, reduce, onDone }) {
  const [step, setStep] = useState(reduce ? 9 : 0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setStep((s) => Math.min(s + 1, 9)), 1100);
    return () => clearInterval(id);
  }, [reduce]);

  /* finished: hold the final message for 1.5s, then tell the page */
  useEffect(() => {
    if (reduce || step < 9) return;
    const id = setTimeout(() => onDone && onDone(), 1500);
    return () => clearTimeout(id);
  }, [step, reduce, onDone]);

  const st = (i) => (i < 3 ? (step >= 2 * i + 2 ? 2 : step >= 2 * i + 1 ? 1 : 0) : step >= 9 ? 2 : step >= 7 ? 1 : 0);
  const wait = step >= 7 && step < 9;
  return (
    <div className="bg-white p-5 sm:p-6">
      <div className="grid grid-cols-3 gap-3">
        {COLS.map((col, ci) => (
          <div key={col} className="min-h-[190px] rounded-xl border border-slate-200 bg-slate-50 p-2.5">
            <div className="f-m mb-2 text-[11px] font-semibold text-slate-500">{col}</div>
            <div className="space-y-2">
              {TASKS.map((tk, i) => st(i) === ci && (
                <motion.div
                  key={tk} layout layoutId={tk}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }}
                  className={`rounded-lg border p-2 text-xs text-slate-800 shadow-sm ${i === 3 && wait ? "animate-pulse" : ""}`}
                  style={{ borderColor: i === 3 && wait ? OR : ci === 2 ? "#6EE7B7" : ci === 1 ? `${c}99` : "#E2E8F0", background: ci === 2 ? "#ECFDF5" : "#FFFFFF" }}
                >
                  {tk}
                  {i === 3 && wait && <div className="f-m mt-1 text-[10px] font-semibold" style={{ color: L_OR }}>needs approval</div>}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="f-m mt-3 h-4 text-xs font-medium" style={{ color: step >= 9 ? L_GREEN : "#64748B" }}>
        {step >= 9 ? "Manager approved, refund sent" : wait ? "Agent paused, waiting for a person" : "Agent is working through the customer request"}
      </p>
    </div>
  );
}

/* ========================================================================== */
/*  CONTENT                                                                   */
/* ========================================================================== */
const INDUSTRIES = ["Healthcare", "Finance", "Retail", "Logistics", "Education", "Manufacturing", "Real estate", "Energy", "Legal", "Telecom"];

const SERVICES = [
  {
    id: "services-llm", name: "LLM Integration", icon: MessagesSquare, accent: "#00D2FF", V: VLLM,
    tagline: "Ask your business anything in plain language",
    overview: "Every team loses hours searching documents, emails, policies, reports and past conversations. We connect language models to that knowledge so people ask a question and get a clear answer with the source attached.",
    why: "A model alone does not know your business. We ground it in your own data with retrieval, so answers are specific, current and traceable.",
    steps: [["Map the knowledge", "Find the documents and questions that cost the most time."], ["Index and ground", "Clean, chunk and embed data with the right access rules."], ["Build the experience", "Add chat, search or a copilot inside your current tools."], ["Evaluate and tune", "Test on real questions, then monitor answer quality."]],
    advantages: ["Search and Q&A over documents, emails and databases", "Answers with source citations", "Copilots inside your CRM, ERP, helpdesk and apps", "Role-based document access", "Private cloud or on-premise models", "Evaluation sets and monitoring"],
    cases: ["Support assistant that answers from your help center", "Draft proposals, reports and replies from past work", "Internal knowledge bot for HR, finance and legal"],
    stack: ["OpenAI", "Claude", "Llama", "Mistral", "LangChain", "LlamaIndex", "pgvector", "Pinecone"],
  },
  {
    id: "services-ai-engineering", name: "AI Engineering", icon: Cpu, accent: "#A855F7", V: VEng,
    tagline: "Build the AI, then keep it working every day",
    overview: "A demo is only the start. AI engineering means building an AI that works on your real data, connecting it to your daily tools, and watching it so it stays accurate month after month.",
    why: "We treat AI like any engineered product: tested before launch, released safely, and monitored after launch, so you can trust it.",
    steps: [["Frame and prove", "Define the metric, check data and run a focused pilot."], ["Build the pipeline", "Ingest, validate and version data, then train repeatably."], ["Ship safely", "Release as an API, app or edge service with canaries and rollbacks."], ["Operate and improve", "Watch drift, accuracy and cost, and retrain when needed."]],
    advantages: ["Data pipelines from databases, apps, files and sensors", "Reproducible training and tracking", "Serving as APIs, web apps or on edge devices", "Automated tests and canary releases", "Drift detection and retraining", "Cost, latency and security reviews"],
    cases: ["Demand, sales and churn forecasting", "Fraud, risk and anomaly detection", "Model registry and release process"],
    stack: ["Python", "PyTorch", "MLflow", "FastAPI", "Docker", "Kubernetes", "Airflow", "ONNX"],
  },
  {
    id: "services-vision", name: "Computer Vision", icon: Eye, accent: GREEN, V: VVision,
    tagline: "Cameras and images that see, count, check and read for you",
    overview: "Reviewing photos, video, scans and documents by eye is slow and tiring. We train vision models on your images and video, from stores and warehouses to clinics and farms, and flag what needs attention in real time.",
    why: "Good vision depends on good data and the right camera setup. We start from your real images, lighting and edge cases, then deploy at the edge or in the cloud.",
    steps: [["Define the task", "Agree what the AI must see, count or flag, and how fast."], ["Capture and label", "Collect images or video, then label good and bad examples."], ["Train and validate", "Train detection, segmentation or OCR and test on unseen images."], ["Deploy and watch", "Run with a human review queue and retrain on new cases."]],
    advantages: ["Object detection, counting and tracking", "Quality, damage and defect checks", "OCR for invoices, IDs, forms and labels", "Medical and satellite image analysis", "Edge deployment on cameras and devices", "Review queue that feeds retraining"],
    cases: ["Shelf and stock checks in retail and warehouses", "Reading invoices, IDs and forms from scans", "Safety, PPE and crowd monitoring on camera feeds"],
    stack: ["PyTorch", "YOLO", "OpenCV", "Segment Anything", "ONNX", "TensorRT", "Jetson", "Tesseract"],
  },
  {
    id: "services-agentic", name: "Agentic AI Engineering", icon: Bot, accent: OR, V: VAgent,
    tagline: "Agents that plan, use your systems and finish multi-step work",
    overview: "An agent does more than answer. It splits a goal into tasks, calls your CRM, ERP, email and other tools, checks its own results and hands back finished work, with a person approving the steps that matter.",
    why: "Autonomy needs engineering. Agents get clear permissions, tool contracts, guardrails and audit trails, and are tested on real scenarios first.",
    steps: [["Pick the workflow", "Choose a repeatable, rules-heavy process like refunds or onboarding."], ["Design the crew", "Define agents, tools and where a human must approve."], ["Build and test", "Connect tools through APIs and run recorded cases."], ["Launch with oversight", "Go live with approvals and logs, then widen autonomy."]],
    advantages: ["Multi-step planning and task splitting", "Tool calling into CRM, ERP, email and calendars", "Multi-agent teams with an orchestrator", "Human approval on key actions", "Permissions, guardrails and audit logs", "Scenario testing before go-live"],
    cases: ["Customer service agent, from email to resolved ticket", "Sales agent that researches leads and drafts outreach", "Back-office agent for invoices, claims and onboarding"],
    stack: ["LangGraph", "Tool calling", "MCP", "REST", "Zapier", "Python", "Playwright", "Postgres"],
  },
];

const PHASES = [
  ["Discover", "A short workshop to find the use case with the clearest payback."],
  ["Pilot", "A working proof on a sample of your own data, judged on your metric."],
  ["Integrate", "Connect it to your systems, security rules and daily tools."],
  ["Scale", "Monitor, improve and extend to more teams and processes."],
];
const FAQ = [
  ["Which industries do you work with?", "Any industry where people work with information, images or repeat processes: healthcare, finance, retail, logistics, education, manufacturing and more. We start from your problem, not your sector."],
  ["Do we need to share all our data to start?", "No. We start with a small, scoped sample under NDA, enough to prove value. Access widens only after the pilot has earned it."],
  ["Can everything run inside our own network?", "Yes. We can deploy open-weight models on your servers or private cloud, so documents, images and prompts never leave your environment."],
  ["How do you keep agents safe?", "Every agent gets least-privilege access, tool contracts, action limits and an audit log. Key actions pause for a person to approve."],
  ["Which models do you use?", "We are model-agnostic. We choose hosted or open-weight models on accuracy, cost, speed and privacy, and keep the design flexible so you can switch later."],
];

/* ========================================================================== */
/*  CHAPTER: bento layout for one service                                     */
/* ========================================================================== */
function Chapter({ s, reduce }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.35 }); // start the first time it is visible
  const [run, setRun] = useState(0);
  const [finished, setFinished] = useState(false);
  const { accent: c, icon: Icon, V } = s;
  const rise = { initial: { opacity: 0, y: reduce ? 0 : 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.7 } };

  /* the animation calls this when it has completely finished */
  const onDone = useCallback(() => setFinished(true), []);

  /* AUTO REPLAY: finished -> pause -> restart */
  useEffect(() => {
    if (!finished || reduce) return;
    const id = setTimeout(() => {
      setFinished(false);
      setRun((r) => r + 1);
    }, REPLAY_PAUSE);
    return () => clearTimeout(id);
  }, [finished, reduce]);

  const replay = () => { setFinished(false); setRun((r) => r + 1); };

  return (
    <article id={s.id} className="scroll-mt-24 py-8 md:py-10">
      <motion.div {...rise} className="mb-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${c}22`, color: c }}><Icon className="h-5 w-5" /></span>
        <h2 className="f-d text-2xl font-bold text-white sm:text-3xl">{s.name}</h2>
        <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${c}66, transparent)` }} />
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* live visual (light theme) */}
        <motion.div {...rise} ref={ref} className={`${LIGHT_CARD} overflow-hidden lg:col-span-7`}>
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5">
            <span className="f-m flex items-center gap-2 text-xs text-slate-500"><span className="h-2 w-2 rounded-full" style={{ background: c }} />{s.name} in action</span>
            <button onClick={replay} className="f-m flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D2FF]">
              <RotateCcw className="h-3 w-3" /> Replay
            </button>
          </div>
          <div className="min-h-[340px]">{seen && <V key={run} c={c} reduce={reduce} onDone={onDone} />}</div>
        </motion.div>

        {/* story */}
        <motion.div {...rise} className={`${CARD} flex flex-col p-6 lg:col-span-5`}>
          <p className="f-d text-xl font-bold leading-snug" style={{ color: c }}>{s.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">{s.overview}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{s.why}</p>
          <Link to="/contact" className="mt-auto inline-flex w-fit items-center gap-2 rounded-xl bg-[#FF6B00] px-5 py-2.5 pt-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E05E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" style={{ marginTop: 24 }}>
            <Mail className="h-4 w-4" /> Discuss this
          </Link>
        </motion.div>

        {/* delivery steps: a real sequence */}
        <motion.ol {...rise} className={`${CARD} grid gap-6 p-6 md:grid-cols-4 lg:col-span-12`}>
          {s.steps.map(([t, d], k) => (
            <li key={t}>
              <div className="flex items-center gap-2">
                <motion.span initial={{ scale: reduce ? 1 : 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: reduce ? 0 : 0.2 + k * 0.3, type: "spring", stiffness: 300 }} className="f-m flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-[#070B14]" style={{ background: c }}>{k + 1}</motion.span>
                {k < 3 && (
                  <span className="relative hidden h-px flex-1 bg-white/10 md:block">
                    <motion.span className="absolute inset-0 origin-left" style={{ background: c }} initial={{ scaleX: reduce ? 1 : 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: reduce ? 0 : 0.4 + k * 0.3, duration: 0.5 }} />
                  </span>
                )}
              </div>
              <div className="mt-3 text-sm font-semibold text-white">{t}</div>
              <div className="mt-1 text-sm leading-relaxed text-slate-400">{d}</div>
            </li>
          ))}
        </motion.ol>

        {/* features */}
        <motion.div {...rise} className={`${CARD} p-6 lg:col-span-5`}>
          <h3 className="f-d text-base font-bold text-white">What you get</h3>
          <ul className="mt-3 space-y-2">
            {s.advantages.map((a) => <li key={a} className="flex items-start gap-2 text-sm text-slate-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: c }} />{a}</li>)}
          </ul>
        </motion.div>

        {/* use cases + stack */}
        <motion.div {...rise} className={`${CARD} p-6 lg:col-span-7`}>
          <h3 className="f-d text-base font-bold text-white">Where it fits</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {s.cases.map((u) => (
              <li key={u} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-300">
                <ArrowUpRight className="mb-2 h-4 w-4" style={{ color: c }} />{u}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {s.stack.map((t) => <span key={t} className="f-m rounded-md border px-2.5 py-1 text-[11px] text-slate-300" style={{ borderColor: `${c}55`, background: `${c}12` }}>{t}</span>)}
          </div>
        </motion.div>
      </div>
    </article>
  );
}

/* ========================================================================== */
/*  PAGE                                                                      */
/* ========================================================================== */
const HEADLINE = "AI that understands your data, talks to your customers and finishes the work.".split(" ");
/* SLOWER hero timing: raise these numbers to slow down more, lower to speed up */
const heroStagger = { hidden: {}, show: { transition: { staggerChildren: 0.2, delayChildren: 0.2 } } };
const heroItem = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } };
const wordStagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const wordItem = { hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } } };
export default function AIEngineeringServicesPage() {
  const reduce = useReducedMotion();
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }), 120);
    return () => clearTimeout(t);
  }, [hash, reduce]);

  const go = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); };

  return (
    <main id="services-ai-engineering" className="relative overflow-x-clip bg-[#070B14] text-slate-100">
      <style>{CSS}</style>

      {/* HERO: slow, calm intro animation when the page opens */}
      <section className="relative overflow-hidden border-b border-white/10 pb-16 pt-14 md:pb-24 md:pt-20">
        <motion.div
          className="pointer-events-none absolute inset-0"
          initial={{ opacity: reduce ? 0.06 : 0 }} animate={{ opacity: 0.06 }} transition={{ duration: 1.8 }}
          style={{ backgroundImage: "linear-gradient(#00D2FF 1px, transparent 1px), linear-gradient(90deg, #00D2FF 1px, transparent 1px)", backgroundSize: "48px 48px", maskImage: "radial-gradient(ellipse at 70% 40%, black 10%, transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, black 10%, transparent 70%)" }}
        />
        {!reduce && (
          <>
            <motion.div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#00D2FF]/15 blur-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, 60, 0], y: [0, 30, 0] }} transition={{ opacity: { duration: 1.5 }, x: { duration: 16, repeat: Infinity, ease: "easeInOut" }, y: { duration: 16, repeat: Infinity, ease: "easeInOut" } }} />
            <motion.div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, -50, 0], y: [0, -30, 0] }} transition={{ opacity: { duration: 2.5 }, x: { duration: 18, repeat: Infinity, ease: "easeInOut" }, y: { duration: 18, repeat: Infinity, ease: "easeInOut" } }} />
          </>
        )}

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div className="lg:col-span-7" variants={heroStagger} initial={reduce ? false : "hidden"} animate="show">
            <motion.p variants={heroItem} className="f-m text-sm text-[#00D2FF]">AI Engineering by <Brand /></motion.p>

            <motion.h1 variants={wordStagger} className="f-d mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl xl:text-6xl">
              {HEADLINE.map((w, i) => (
                <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span variants={wordItem} className={`inline-block ${i >= HEADLINE.length - 3 ? "text-[#00D2FF]" : ""}`}>{w}</motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p variants={heroItem} className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              LLM integration, computer vision, agentic AI and the engineering that keeps them reliable. For any industry and any team: we start with a pilot on your own data and take it to production.
            </motion.p>

            <motion.div variants={heroItem} className="mt-7 flex flex-wrap gap-3">
              <a href="#services-llm" onClick={go("services-llm")} className="inline-flex items-center gap-2 rounded-xl bg-[#00D2FF] px-5 py-2.5 text-sm font-semibold text-[#041018] transition-colors hover:bg-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                See the services <ChevronDown className="h-4 w-4" />
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-[#FF6B00]/60 px-5 py-2.5 text-sm font-semibold text-orange-200 transition-colors hover:bg-[#FF6B00] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <Mail className="h-4 w-4" /> Talk to us
              </Link>
            </motion.div>

            <motion.ul variants={heroItem} aria-label="Industries we serve" className="mt-8 flex max-w-xl flex-wrap gap-2">
              {INDUSTRIES.map((i) => (
                <li key={i} className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs text-slate-300">{i}</li>
              ))}
            </motion.ul>
          </motion.div>

          {/* robot rises in slowly; pulse rings spread out behind it */}
          <div className="relative lg:col-span-5">
            {!reduce && [0, 1].map((i) => (
              <motion.span key={i} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[45%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00D2FF]/40"
                initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: [0, 0.5, 0], scale: [0.6, 1.5] }} transition={{ duration: 6, repeat: Infinity, delay: 2.5 + i * 3, ease: "easeOut" }} />
            ))}
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.7, y: 40, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <RobotHead reduce={reduce} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-b border-white/10 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="f-d max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Four ways we put AI to work in your business</h2>
            <nav aria-label="Jump to a service" className="flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <a key={s.id} href={`#${s.id}`} onClick={go(s.id)} className="rounded-full border px-3.5 py-1.5 text-sm text-slate-200 transition-colors hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D2FF]" style={{ borderColor: `${s.accent}66` }}>{s.name}</a>
              ))}
            </nav>
          </div>
          <div className="mt-6 divide-y divide-white/10">
            {SERVICES.map((s) => <Chapter key={s.id} s={s} reduce={reduce} />)}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT: vertical timeline that draws as you scroll */}
      <section className="border-b border-white/10 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <h2 className="f-d text-3xl font-bold tracking-tight text-white sm:text-4xl">From first conversation to production</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">Four stages, each with a clear result you can judge before the next one starts.</p>
            </div>
          </div>
          <ol className="relative space-y-8 lg:col-span-7">
            <motion.span aria-hidden="true" className="absolute bottom-2 left-[15px] top-2 w-px origin-top bg-gradient-to-b from-[#00D2FF] to-[#FF6B00]" initial={{ scaleY: reduce ? 1 : 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.4, ease: "easeOut" }} />
            {PHASES.map(([t, d], i) => (
              <motion.li key={t} initial={{ opacity: 0, x: reduce ? 0 : 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.45 }} className="relative flex gap-5">
                <span className="f-m relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#00D2FF] bg-[#070B14] text-xs font-semibold text-[#00D2FF]">{i + 1}</span>
                <div className={`${CARD} flex-1 p-5`}>
                  <div className="f-d text-lg font-bold text-white">{t}</div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{d}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-white/10 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <h2 className="f-d text-3xl font-bold tracking-tight text-white sm:text-4xl lg:col-span-5">Before you start</h2>
          <div className="space-y-3 lg:col-span-7">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group rounded-xl border border-white/10 bg-white/[0.02] p-4 open:border-[#00D2FF]/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white sm:text-base">
                  {q}<ChevronDown className="h-4 w-4 shrink-0 text-[#00D2FF] transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <motion.div initial={{ opacity: 0, y: reduce ? 0 : 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.5 }} className="mx-auto max-w-4xl rounded-3xl border border-[#00D2FF]/30 bg-gradient-to-br from-[#0A1620] to-[#160E0A] px-6 py-12 text-center sm:px-12">
          <h2 className="f-d text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to put AI to work in your business?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">Tell us the problem. <Brand /> will scope a pilot, prove it on your own data and take it to production.</p>
          <Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E05E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            <Mail className="h-4 w-4" /> Contact us
          </Link>
        </motion.div>
      </section>
    </main>
  );
}