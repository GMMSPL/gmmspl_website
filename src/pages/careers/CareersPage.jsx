import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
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
  Cog,
  PencilRuler,
  Ruler,
  Briefcase,
  TrendingUp,
  Search,
  X,
  MapPin,
  Clock,
  Phone,
  Mail,
  Upload,
  CheckCircle2,
  ChevronDown,
  ArrowUpRight,
  Sparkles,
  Users,
  GraduationCap,
  Rocket,
  Layers,
  Wrench,
  IndianRupee,
  Send,
  FileText,
  Loader2,
  AlertCircle,
  Building2,
  Lightbulb,
  Plus,
  Minus,
} from "lucide-react";
 
/* ========================================================================== */
/*  SETTINGS – change these                                                   */
/* ========================================================================== */
const HR_PHONE = "7058054831";
const HR_PHONE_HREF = "tel:+917058054831";
const CAREERS_EMAIL = "hr@gmmspl.com"; // ← put your real HR email here
const HR_NAME = "Yojana Sambre";
 
/* If you build a backend that accepts the form (multipart/form-data: name,
   email, phone, experience, linkedin, message, role, cv), put its URL here.
   While this is empty, "Apply" opens the candidate's email app addressed to
   CAREERS_EMAIL with all details filled in (CV is attached by the candidate). */
const APPLY_ENDPOINT = "";
 
/* ========================================================================== */
/*  ACCENTS (static class names so Tailwind can see them)                     */
/* ========================================================================== */
const ACCENT = {
  orange: {
    text: "text-[#FF6B00]",
    chip: "border-[#FF6B00]/35 bg-[#FF6B00]/10 text-orange-200",
    hoverBorder: "hover:border-[#FF6B00]/60",
    iconBox: "border-[#FF6B00]/35 bg-[#FF6B00]/10 text-[#FF6B00]",
    bar: "from-[#FF6B00] to-amber-300",
    glow: "rgba(255,107,0,0.16)",
    shadow: "hover:shadow-[0_18px_44px_rgba(255,107,0,0.18)]",
    dot: "bg-[#FF6B00]",
  },
  cyan: {
    text: "text-[#00D2FF]",
    chip: "border-[#00D2FF]/35 bg-[#00D2FF]/10 text-cyan-200",
    hoverBorder: "hover:border-[#00D2FF]/60",
    iconBox: "border-[#00D2FF]/35 bg-[#00D2FF]/10 text-[#00D2FF]",
    bar: "from-[#00D2FF] to-sky-300",
    glow: "rgba(0,210,255,0.15)",
    shadow: "hover:shadow-[0_18px_44px_rgba(0,210,255,0.16)]",
    dot: "bg-[#00D2FF]",
  },
  emerald: {
    text: "text-emerald-400",
    chip: "border-emerald-400/35 bg-emerald-500/10 text-emerald-200",
    hoverBorder: "hover:border-emerald-400/60",
    iconBox: "border-emerald-400/35 bg-emerald-500/10 text-emerald-400",
    bar: "from-emerald-400 to-teal-300",
    glow: "rgba(16,185,129,0.16)",
    shadow: "hover:shadow-[0_18px_44px_rgba(16,185,129,0.16)]",
    dot: "bg-emerald-400",
  },
};
 
const DEPARTMENTS = {
  "Application Engineering": "orange",
  "Design & Development": "emerald",
  "Digital Manufacturing Solutions": "cyan",
};
 
/* ========================================================================== */
/*  JOBS – edit / add roles here (HR can send a new item and it just appears) */
/* ========================================================================== */
const JOBS = [
  {
    id: "application-engineer-cam",
    title: "Application Engineer – CAM",
    dept: "Application Engineering",
    icon: Cog,
    exp: "Relevant experience preferred",
    qual: "Diploma / BE / B.Tech in Mechanical Engineering or related field",
    location: "Pune, Maharashtra",
    summary:
      "We are looking for an experienced and motivated Application Engineer – CAM with strong knowledge of CNC programming, CAM applications and manufacturing processes. You will handle CNC program development, post-processor support, NC program verification and process improvement.",
    responsibilities: [
      {
        items: [
          "Develop CNC programs using fundamental CNC programming knowledge, including geometry creation, toolpath generation and toolpath post-processing.",
          "Work on CNC programming for turning (VTL & HTL), wirecut, 2-, 3- and 5-axis milling, mill-turn machines and CNC / VMC / HMC machines.",
          "Develop and customise 3-axis and 5-axis post processors according to machine and controller requirements.",
          "Verify NC programs against engineering drawings, specifications, manufacturing requirements and quality standards.",
          "Provide CNC process information such as programming hours, part cycle time, toolpath information and process data.",
          "Support process improvement activities to reduce manufacturing cost, improve productivity and enhance part quality.",
          "Assist in the creation, testing, debugging and modification of post processors for different machine and controller configurations.",
          "Support and train new users on CNC fundamentals and manufacturing processes.",
          "Work closely with manufacturing and engineering teams to resolve programming and process-related issues.",
          "Contribute actively to a team-oriented and collaborative work environment.",
        ],
      },
    ],
    skills: [
      "Strong knowledge of CNC programming and CAM",
      "3-axis and 5-axis machining",
      "Toolpath generation and post-processing",
      "CNC machine operations and controllers",
      "VMC / HMC / turning / mill-turn machines",
      "Engineering drawings and manufacturing processes",
      "Post processor development and debugging",
      "Problem-solving, analytical, communication and teamwork skills",
    ],
    tags: ["CNC", "CAM", "Post Processors", "5-Axis"],
  },
  {
    id: "design-engineer-draughtsman",
    title: "Design Engineer / Draughtsman",
    dept: "Design & Development",
    icon: PencilRuler,
    exp: "0–2 years (freshers can apply)",
    qual: "ITI / Diploma in Mechanical / Plastic / Tool Engineering",
    salary: "₹3–4 LPA",
    reportsTo: "Senior Engineer – Design & Development",
    fresher: true,
    summary:
      "Support the Design & Development team in designing and developing new products, molds and tools. You will handle drafting, 3D modelling, BOMs, drawing updates and assist in prototype measurement and validation under the guidance of senior engineers.",
    responsibilities: [
      {
        title: "Product & tool design",
        items: [
          "Provide drafting support and update engineering drawings.",
          "Prepare and maintain the Bill of Materials (BOM).",
          "Assist in 2D drafting and 3D modelling activities.",
          "Ensure proper documentation and drawing accuracy.",
        ],
      },
      {
        title: "New product development & validation",
        items: [
          "Assist in prototype measurement, inspection and validation.",
          "Support New Product Development (NPD) activities under senior engineers.",
          "Assist during product trials and validation processes.",
        ],
      },
      {
        title: "General",
        items: [
          "Support day-to-day activities of the Design & Development department.",
          "Maintain accurate records and documentation.",
          "Follow workplace safety, 5S and quality standards.",
          "Coordinate with production and other departments as required.",
        ],
      },
    ],
    skills: [
      "Basic to working knowledge of CAD and 3D modelling",
      "Engineering drawings and GD&T",
      "BOM preparation and documentation",
      "Basic understanding of mold / tool design",
      "Familiarity with prototyping and validation",
      "DFM/DFA and Moldflow/CAE awareness (added advantage)",
      "Engineering change management (preferred)",
    ],
    kpis: [
      "Accuracy in BOM preparation",
      "Timely completion of drawings and documentation",
      "Adherence to assigned design and development activities",
    ],
    environment:
      "Primarily office / design-studio based, with occasional visits to the shop floor and customer or vendor locations for tool trials and product launches. Shift-based working may be required as per the plant schedule.",
    tags: ["CAD", "3D Modelling", "BOM", "GD&T"],
  },
  {
    id: "senior-design-engineer",
    title: "Senior Design Engineer",
    dept: "Design & Development",
    icon: Ruler,
    exp: "3–5 years",
    qual: "Diploma / B.E. / B.Tech in Mechanical / Plastic / Tool Engineering",
    summary:
      "A senior position in our Design & Development department for an engineer with 3–5 years of experience in mechanical, plastic or tool design.",
    note: "The detailed responsibilities for this role are shared by our HR team during the screening call.",
    responsibilities: [],
    skills: [],
    tags: ["Design", "Tooling", "Plastic"],
  },
  {
    id: "business-manager-ptc-creo",
    title: "Business Manager – PTC Creo",
    dept: "Digital Manufacturing Solutions",
    icon: TrendingUp,
    exp: "3–5 years",
    qual: "Bachelor's degree in Mechanical Engineering, Business Administration or related field",
    type: "Full-time",
    mode: "Office + field visits",
    positions: 1,
    summary:
      "Drive business growth for our PTC Creo software solutions. You will develop new business opportunities, acquire customers, manage client relationships and own the complete PTC Creo business vertical. The role needs strong field sales experience, technical understanding of CAD/CAM/PLM solutions and the ability to manage sales independently and achieve targets.",
    responsibilities: [
      {
        items: [
          "Identify potential customers and generate new business through field visits, cold calling, networking and market research.",
          "Develop and execute business development strategies to expand the PTC Creo customer base.",
          "Conduct face-to-face client meetings to understand requirements and recommend suitable solutions.",
          "Promote and demonstrate PTC Creo software to prospective customers.",
          "Manage the complete sales cycle: lead generation, follow-ups, negotiation and deal closure.",
          "Prepare and deliver sales presentations, proposals and commercial quotations.",
          "Build and maintain long-term relationships with clients and key accounts.",
          "Own the PTC Creo business vertical, including sales planning, pipeline management and revenue targets.",
          "Identify new market opportunities across manufacturing, automotive, product design and engineering industries.",
          "Coordinate with application engineering and technical teams for demonstrations, implementation and customer support.",
          "Monitor market trends, competitor activity and customer feedback to find growth opportunities.",
          "Travel extensively for client meetings, presentations and business development.",
        ],
      },
    ],
    skills: [
      "3–5 years in field sales, business development or technical sales",
      "CAD/CAM/CAE/PLM or engineering software sales (preferred)",
      "Good understanding of PTC Creo and mechanical design / manufacturing workflows",
      "Strong communication, presentation, negotiation and client-handling skills",
      "Ability to manage a sales pipeline independently and close deals",
      "Target-oriented, self-motivated and willing to travel extensively",
    ],
    preferred:
      "Candidates who have sold engineering software, CAD solutions or technical products to manufacturing, automotive and engineering companies.",
    tags: ["PTC Creo", "Field Sales", "CAD", "B2B"],
  },
  {
    id: "business-manager-cimatron",
    title: "Business Manager – Cimatron",
    dept: "Digital Manufacturing Solutions",
    icon: Briefcase,
    exp: "3–5 years",
    qual: "Diploma or Bachelor's degree in Mechanical, Production, Tool & Die or related field",
    type: "Full-time",
    mode: "Office + field visits",
    positions: 1,
    summary:
      "Drive sales and business development for our Cimatron CAD/CAM software solutions. You will identify new opportunities, acquire customers, manage client relationships and own the Cimatron business vertical. Experience in field or technical sales, ideally in CAD/CAM or manufacturing, with an understanding of mould and die design and CNC machining, is expected.",
    responsibilities: [
      {
        items: [
          "Identify potential customers and generate new business through field visits, cold calling, networking and market research.",
          "Develop and execute business development strategies to expand the Cimatron customer base.",
          "Conduct client meetings to understand requirements in mould design, die design, tool rooms and CNC machining.",
          "Promote and demonstrate Cimatron CAD/CAM software to prospective customers.",
          "Manage the complete sales cycle: lead generation, follow-ups, negotiation and deal closure.",
          "Prepare and deliver sales presentations, proposals and commercial quotations.",
          "Build long-term relationships with manufacturing clients and key accounts.",
          "Own the Cimatron business vertical, including sales planning, pipeline management and revenue targets.",
          "Find new opportunities in tool rooms, mould and die manufacturing and precision engineering.",
          "Coordinate with application engineering and technical teams for demonstrations, implementation and support.",
          "Monitor market trends, competitor activity and customer feedback.",
          "Travel extensively for client visits, presentations and business development.",
        ],
      },
    ],
    skills: [
      "3–5 years in field sales, business development or technical sales",
      "CAD/CAM software or manufacturing solutions sales (preferred)",
      "Understanding of Cimatron, CAD/CAM workflows, mould and die design or CNC machining",
      "Strong communication, presentation, negotiation and client-handling skills",
      "Ability to manage a sales pipeline independently and close deals",
      "Target-oriented, self-motivated and willing to travel extensively",
    ],
    preferred:
      "Candidates with experience in CAD/CAM software sales, tool rooms, mould and die manufacturing, CNC machining or precision engineering.",
    tags: ["Cimatron", "CAD/CAM", "Mould & Die", "Field Sales"],
  },
];
 
const WHY = [
  { icon: Layers, title: "Work with industry-leading software", text: "Hands-on exposure to CAD, CAM and PLM tools used by leading manufacturers.", accent: "cyan" },
  { icon: Wrench, title: "Shop floor to customer site", text: "Our roles mix design-studio work with shop-floor trials and customer visits.", accent: "orange" },
  { icon: Users, title: "Mentored by senior engineers", text: "New joiners work under experienced engineers and help train new users.", accent: "emerald" },
  { icon: GraduationCap, title: "Freshers are welcome", text: "Our entry-level design role is open to ITI and Diploma candidates with 0–2 years.", accent: "cyan" },
  { icon: Lightbulb, title: "Solve real manufacturing problems", text: "Cut cycle times, improve part quality and reduce manufacturing cost for real customers.", accent: "orange" },
  { icon: Rocket, title: "Own a product line", text: "Business Manager roles take full ownership of a software vertical and its revenue.", accent: "emerald" },
];
 
const PROCESS = [
  { title: "Apply", text: "Pick a role and send your details and CV." },
  { title: "HR screening", text: "A short call with our HR team to understand your profile." },
  { title: "Technical / business round", text: "A discussion with the team lead on skills and experience." },
  { title: "Offer & onboarding", text: "We confirm the offer and plan your first weeks." },
];
 
const FAQS = [
  { q: "Can freshers apply?", a: "Yes. The Design Engineer / Draughtsman role accepts freshers with an ITI or Diploma in Mechanical, Plastic or Tool Engineering and CAD knowledge." },
  { q: "My profile does not match any role. What should I do?", a: "Use “Send us your CV”. We keep general applications and contact you when a suitable position opens." },
  { q: "How will I hear back?", a: `Our HR team (${HR_NAME}) contacts shortlisted candidates by phone or email. You can also call ${HR_PHONE} for any query.` },
];
 
const STATS = [
  { label: "Open positions", value: JOBS.length, suffix: "" },
  { label: "Teams hiring", value: 3, suffix: "" },
  { label: "Years in business", value: 9, suffix: "+" },
  { label: "Customers served", value: 650, suffix: "+" },
];
 
const GENERAL_JOB = {
  id: "general",
  title: "General application",
  dept: "Any team",
  general: true,
};
 
/* ========================================================================== */
/*  HELPERS                                                                   */
/* ========================================================================== */
function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const dur = 1400;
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
 
function useSpotlight(color) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const background = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, ${color}, transparent 70%)`;
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  return { background, onMove };
}
 
const accentOf = (job) => ACCENT[DEPARTMENTS[job.dept] || "cyan"];
 
/* ========================================================================== */
/*  JOB CARD                                                                  */
/* ========================================================================== */
function JobCard({ job, onOpen, index }) {
  const a = accentOf(job);
  const Icon = job.icon;
  const { background, onMove } = useSpotlight(a.glow);
 
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.3) }}
      onMouseMove={onMove}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D1220]/80 transition-all duration-300 hover:-translate-y-1.5 ${a.hoverBorder} ${a.shadow}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r ${a.bar} transition-transform duration-500 group-hover:scale-x-100`}
      />
 
      <button
        type="button"
        onClick={() => onOpen(job)}
        className="relative flex flex-1 flex-col p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/60"
      >
        <div className="flex items-start justify-between gap-3">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${a.iconBox}`}
          >
            <Icon className="h-6 w-6" />
          </span>
          <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${a.chip}`}>{job.dept}</span>
        </div>
 
        <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#00D2FF]">
          {job.title}
        </h3>
 
        <ul className="mt-3 space-y-1.5 text-sm text-slate-400">
          <li className="flex items-center gap-2">
            <Clock className={`h-4 w-4 shrink-0 ${a.text}`} />
            {job.exp}
          </li>
          {job.location && (
            <li className="flex items-center gap-2">
              <MapPin className={`h-4 w-4 shrink-0 ${a.text}`} />
              {job.location}
            </li>
          )}
          {job.mode && (
            <li className="flex items-center gap-2">
              <Building2 className={`h-4 w-4 shrink-0 ${a.text}`} />
              {job.mode}
            </li>
          )}
          {job.salary && (
            <li className="flex items-center gap-2">
              <IndianRupee className={`h-4 w-4 shrink-0 ${a.text}`} />
              {job.salary}
            </li>
          )}
        </ul>
 
        <div className="mt-4 flex flex-wrap gap-1.5">
          {job.tags.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-slate-300"
            >
              {t}
            </span>
          ))}
          {job.fresher && (
            <span className="rounded-md border border-emerald-400/40 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
              Freshers welcome
            </span>
          )}
        </div>
 
        <span className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${a.text}`}>
          View details
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
        </span>
      </button>
    </motion.article>
  );
}
 
/* ========================================================================== */
/*  MODAL – details → apply → done                                            */
/* ========================================================================== */
const EMPTY_FORM = { name: "", email: "", phone: "", experience: "", linkedin: "", message: "", consent: false };
 
function Section({ title, children }) {
  return (
    <div className="mt-7">
      <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-300">{title}</h4>
      <div className="mt-3">{children}</div>
    </div>
  );
}
 
function Bullets({ items, accent }) {
  return (
    <ul className="space-y-2">
      {items.map((it) => (
        <li key={it} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
          <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`} />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
 
function Field({ label, error, required, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-slate-300">
        {label} {required && <span className="text-[#FF6B00]">*</span>}
      </span>
      {children}
      {error && (
        <span className="mt-1 flex items-center gap-1 text-xs text-red-400">
          <AlertCircle className="h-3.5 w-3.5" />
          {error}
        </span>
      )}
    </label>
  );
}
 
const inputCls =
  "w-full rounded-xl border border-white/10 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-[#00D2FF]/60 focus:outline-none focus:ring-2 focus:ring-[#00D2FF]/20";
 
function JobModal({ job, startView, onClose }) {
  const reduce = useReducedMotion();
  const a = job.general ? ACCENT.cyan : accentOf(job);
  const Icon = job.icon || Sparkles;
  const [view, setView] = useState(startView);
  const [form, setForm] = useState(EMPTY_FORM);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const closeRef = useRef(null);
  const scrollRef = useRef(null);
 
  // lock page scroll + Escape + focus
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
 
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [view]);
 
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
 
  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = "Enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 10) er.phone = "Enter a 10-digit phone number.";
    if (!form.experience.trim()) er.experience = "Tell us your experience (e.g. Fresher, 2 years).";
    if (APPLY_ENDPOINT && !file) er.cv = "Please attach your CV (PDF or Word, up to 5 MB).";
    if (!form.consent) er.consent = "Please accept so we can contact you.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };
 
  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const okType = /\.(pdf|doc|docx)$/i.test(f.name);
    if (!okType) return setErrors((er) => ({ ...er, cv: "Upload a PDF or Word file." })), setFile(null);
    if (f.size > 5 * 1024 * 1024) return setErrors((er) => ({ ...er, cv: "File is larger than 5 MB." })), setFile(null);
    setErrors((er) => ({ ...er, cv: undefined }));
    setFile(f);
  };
 
  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
 
    if (APPLY_ENDPOINT) {
      try {
        const fd = new FormData();
        Object.entries({ ...form, role: job.title }).forEach(([k, v]) => fd.append(k, String(v)));
        fd.append("cv", file);
        const res = await fetch(APPLY_ENDPOINT, { method: "POST", body: fd });
        if (!res.ok) throw new Error("Request failed");
        setView("done");
      } catch {
        setErrors({ form: "We couldn’t send your application. Please try again or email us directly." });
      } finally {
        setSubmitting(false);
      }
      return;
    }
 
    // No backend yet: open the candidate's email app with everything filled in
    const subject = `Application: ${job.title} – ${form.name.trim()}`;
    const body = [
      `Role: ${job.title}`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Experience: ${form.experience.trim()}`,
      form.linkedin.trim() ? `LinkedIn / Portfolio: ${form.linkedin.trim()}` : "",
      form.message.trim() ? `\r\nMessage:\r\n${form.message.trim()}` : "",
      "\r\n(Please attach your CV to this email.)",
    ]
      .filter(Boolean)
      .join("\r\n");
    window.location.href = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitting(false);
    setView("done");
  };
 
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={job.title}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
      />
 
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: reduce ? 0 : 30, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 340, damping: 32 }}
        className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#0B101D] shadow-[0_30px_80px_rgba(0,0,0,0.7)] sm:rounded-3xl"
      >
        <span className={`h-[3px] w-full bg-gradient-to-r ${a.bar}`} />
 
        {/* header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="flex min-w-0 items-center gap-3.5">
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${a.iconBox}`}>
              <Icon className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <h3 className="truncate font-display text-lg font-bold text-white sm:text-xl">
                {view === "apply" && !job.general ? `Apply: ${job.title}` : job.title}
              </h3>
              <p className="text-xs text-slate-400">{job.dept}</p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/60"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
 
        {/* body */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          <AnimatePresence mode="wait" initial={false}>
            {view === "details" && (
              <motion.div key="details" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2 }}>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {[
                    ["Experience", job.exp],
                    ["Qualification", job.qual],
                    job.location && ["Location", job.location],
                    job.type && ["Job type", job.type],
                    job.mode && ["Work mode", job.mode],
                    job.positions && ["Openings", String(job.positions)],
                    job.salary && ["Salary", job.salary],
                    job.reportsTo && ["Reports to", job.reportsTo],
                  ]
                    .filter(Boolean)
                    .map(([k, v]) => (
                      <div key={k} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
                        <div className="text-[11px] font-medium text-slate-500">{k}</div>
                        <div className="mt-0.5 text-[13px] font-semibold leading-snug text-slate-100">{v}</div>
                      </div>
                    ))}
                </div>
 
                <Section title="About the role">
                  <p className="text-sm leading-relaxed text-slate-300">{job.summary}</p>
                  {job.note && (
                    <p className="mt-3 rounded-xl border border-[#FF6B00]/30 bg-[#FF6B00]/[0.07] p-3 text-sm text-orange-100">{job.note}</p>
                  )}
                </Section>
 
                {job.responsibilities.length > 0 && (
                  <Section title="Key responsibilities">
                    <div className="space-y-5">
                      {job.responsibilities.map((g, i) => (
                        <div key={i}>
                          {g.title && <div className={`mb-2 text-sm font-semibold ${a.text}`}>{g.title}</div>}
                          <Bullets items={g.items} accent={a} />
                        </div>
                      ))}
                    </div>
                  </Section>
                )}
 
                {job.skills.length > 0 && (
                  <Section title="Skills & requirements">
                    <Bullets items={job.skills} accent={a} />
                  </Section>
                )}
 
                {job.preferred && (
                  <Section title="Preferred background">
                    <p className="text-sm leading-relaxed text-slate-300">{job.preferred}</p>
                  </Section>
                )}
 
                {job.kpis && (
                  <Section title="How your work is measured">
                    <Bullets items={job.kpis} accent={a} />
                  </Section>
                )}
 
                {job.environment && (
                  <Section title="Work environment">
                    <p className="text-sm leading-relaxed text-slate-300">{job.environment}</p>
                  </Section>
                )}
              </motion.div>
            )}
 
            {view === "apply" && (
              <motion.form
                key="apply"
                onSubmit={submit}
                noValidate
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <p className="text-sm text-slate-400">
                  {job.general
                    ? "Tell us about yourself and we’ll contact you when a suitable position opens."
                    : "Fill in your details. Fields marked * are required."}
                </p>
 
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" required error={errors.name}>
                    <input className={inputCls} value={form.name} onChange={set("name")} placeholder="Your full name" autoComplete="name" />
                  </Field>
                  <Field label="Phone" required error={errors.phone}>
                    <input className={inputCls} value={form.phone} onChange={set("phone")} placeholder="10-digit mobile number" inputMode="tel" autoComplete="tel" />
                  </Field>
                  <Field label="Email" required error={errors.email}>
                    <input className={inputCls} type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" />
                  </Field>
                  <Field label="Total experience" required error={errors.experience}>
                    <input className={inputCls} value={form.experience} onChange={set("experience")} placeholder="e.g. Fresher, 2 years" />
                  </Field>
                </div>
 
                <Field label="LinkedIn / portfolio (optional)">
                  <input className={inputCls} value={form.linkedin} onChange={set("linkedin")} placeholder="https://" />
                </Field>
 
                {APPLY_ENDPOINT ? (
                  <Field label="Upload CV (PDF or Word, max 5 MB)" required error={errors.cv}>
                    <label className="group flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-white/20 bg-[#090D16] px-4 py-3.5 text-sm text-slate-300 transition-colors hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/[0.05]">
                      <Upload className="h-5 w-5 text-[#00D2FF] transition-transform group-hover:-translate-y-0.5" />
                      <span className="truncate">{file ? file.name : "Choose a file"}</span>
                      <input type="file" accept=".pdf,.doc,.docx" onChange={onFile} className="sr-only" />
                    </label>
                  </Field>
                ) : (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#00D2FF]/25 bg-[#00D2FF]/[0.06] p-3.5 text-sm text-cyan-100">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#00D2FF]" />
                    When you press Send, your email app opens with these details filled in. Attach your CV there and send it.
                  </div>
                )}
 
                <Field label="Message (optional)">
                  <textarea className={`${inputCls} min-h-[96px] resize-y`} value={form.message} onChange={set("message")} placeholder="Anything you’d like us to know" />
                </Field>
 
                <div>
                  <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-300">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={set("consent")}
                      className="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#090D16] accent-[#FF6B00]"
                    />
                    <span>I agree that GMMSPL may store my details and contact me about this application.</span>
                  </label>
                  {errors.consent && (
                    <span className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.consent}
                    </span>
                  )}
                </div>
 
                {errors.form && (
                  <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {errors.form}
                  </div>
                )}
 
                <button
                  type="submit"
                  disabled={submitting}
                  className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 disabled:opacity-70"
                >
                  <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
                  {submitting ? <Loader2 className="relative h-4 w-4 animate-spin" /> : <Send className="relative h-4 w-4" />}
                  <span className="relative">{submitting ? "Sending…" : APPLY_ENDPOINT ? "Submit application" : "Send application by email"}</span>
                </button>
              </motion.form>
            )}
 
            {view === "done" && (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.1 }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.3)]"
                >
                  <CheckCircle2 className="h-8 w-8" />
                </motion.span>
                <h4 className="mt-5 font-display text-xl font-bold text-white">
                  {APPLY_ENDPOINT ? "Application received" : "Almost done"}
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                  {APPLY_ENDPOINT
                    ? `Thank you, ${form.name.split(" ")[0] || "there"}. Our HR team will review your profile and contact you if it matches.`
                    : `Your email app should be open. Attach your CV and press send to ${CAREERS_EMAIL}. If it did not open, email us directly.`}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-[#00D2FF]/60 hover:text-[#00D2FF]"
                >
                  Close
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
 
        {/* footer (details view only) */}
        {view === "details" && (
          <div className="flex flex-col gap-3 border-t border-white/10 bg-black/20 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <a href={HR_PHONE_HREF} className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-[#00D2FF]">
              <Phone className="h-4 w-4" /> Questions? Call HR · {HR_PHONE}
            </a>
            <button
              type="button"
              onClick={() => setView("apply")}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#FF6B00] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_22px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_32px_rgba(255,107,0,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
              <span className="relative">Apply for this role</span>
              <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
        )}
        {view === "apply" && !job.general && (
          <div className="border-t border-white/10 bg-black/20 px-5 py-3 sm:px-7">
            <button type="button" onClick={() => setView("details")} className="text-sm text-slate-400 transition-colors hover:text-white">
              ← Back to job details
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
 
/* ========================================================================== */
/*  PAGE                                                                      */
/* ========================================================================== */
export default function CareersPage() {
  const reduce = useReducedMotion();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [modal, setModal] = useState(null); // { job, view }
  const [openFaq, setOpenFaq] = useState(0);
 
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
 
  const heroRef = useRef(null);
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const orbY = useTransform(heroP, [0, 1], [0, 120]);
 
  // /careers#open-positions  or  /careers#role-<job id>
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const hash = location.hash.slice(1);
    if (hash.startsWith("role-")) {
      const job = JOBS.find((j) => `role-${j.id}` === hash);
      if (job) setModal({ job, view: "details" });
      return;
    }
    const t = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }, 120);
    return () => clearTimeout(t);
  }, [location.hash, reduce]);
 
  const departments = useMemo(() => {
    const names = Object.keys(DEPARTMENTS).filter((d) => JOBS.some((j) => j.dept === d));
    return ["All", ...names];
  }, []);
 
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOBS.filter((j) => {
      const inDept = dept === "All" || j.dept === dept;
      const hay = `${j.title} ${j.dept} ${j.tags.join(" ")} ${j.location || ""}`.toLowerCase();
      return inDept && (!q || hay.includes(q));
    });
  }, [query, dept]);
 
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };
 
  const openJob = (job) => setModal({ job, view: "details" });
  const closeModal = () => setModal(null);
 
  return (
    <main className="relative overflow-x-clip bg-[#090D16] text-slate-100">
      <motion.div
        style={{ scaleX: reduce ? 0 : bar }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#00D2FF] via-emerald-400 to-[#FF6B00]"
      />
 
      {/* ------------------------------ HERO ------------------------------ */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-white/10 pb-16 pt-14 md:pb-24 md:pt-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,210,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(0,210,255,.7) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
          }}
        />
        <motion.div style={{ y: reduce ? 0 : orbY }} className="pointer-events-none absolute -left-24 -top-24">
          <motion.div
            animate={reduce ? undefined : { x: [0, 40, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="h-96 w-96 rounded-full bg-[#00D2FF]/15 blur-3xl"
          />
        </motion.div>
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FF6B00]/12 blur-3xl" />
 
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-[#00D2FF]/30 bg-[#00D2FF]/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200">
                <span className="relative flex h-2 w-2">
                  {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                We’re hiring · {JOBS.length} open positions
              </motion.div>
 
              <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-6xl">
                {["Build", "the", "future", "of", "Manufacturing", "Engineering", "with", "GMMSPL"].map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: reduce ? 0 : "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className={`inline-block ${i >= 6 ? "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent" : ""}`}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </h1>
 
              <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Join the team that helps manufacturers design, program and make better parts with CAD, CAM and PLM
                software from PTC, Cimatron, Altair and more.
              </motion.p>
 
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#open-positions"
                  onClick={scrollTo("open-positions")}
                  className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)]"
                >
                  <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
                  <span className="relative">View open positions</span>
                  <ChevronDown className="relative h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setModal({ job: GENERAL_JOB, view: "apply" })}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#00D2FF]/60 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]"
                >
                  <Send className="h-4 w-4" /> Send us your CV
                </button>
              </motion.div>
            </div>
 
            {/* floating role cards */}
            <div className="relative hidden h-[400px] lg:col-span-5 lg:block">
              {JOBS.slice(0, 3).map((j, i) => {
                const a = accentOf(j);
                const Icon = j.icon;
                const pos = [
                  { top: 0, left: 24, rotate: -4 },
                  { top: 120, left: 96, rotate: 3 },
                  { top: 250, left: 8, rotate: -2 },
                ][i];
                return (
                  <motion.button
                    key={j.id}
                    type="button"
                    onClick={() => openJob(j)}
                    initial={{ opacity: 0, y: 40, rotate: pos.rotate }}
                    animate={reduce ? { opacity: 1, y: 0, rotate: pos.rotate } : { opacity: 1, y: [0, -10, 0], rotate: pos.rotate }}
                    transition={{
                      opacity: { delay: 0.4 + i * 0.15, duration: 0.5 },
                      y: reduce ? { delay: 0.4 + i * 0.15 } : { duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 },
                    }}
                    whileHover={{ scale: 1.04, rotate: 0, zIndex: 20 }}
                    style={{ top: pos.top, left: pos.left }}
                    className={`absolute flex w-[320px] items-center gap-4 rounded-2xl border border-white/10 bg-[#0D1220]/90 p-4 text-left shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors ${a.hoverBorder}`}
                  >
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${a.iconBox}`}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-display text-sm font-bold text-white">{j.title}</span>
                      <span className="mt-0.5 block text-xs text-slate-400">{j.dept}</span>
                      <span className={`mt-1 block text-xs font-medium ${a.text}`}>{j.exp}</span>
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
 
          {/* stats */}
          <div className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90 sm:grid-cols-4">
            {STATS.map((s, i) => (
              <div key={s.label} className="group relative border-b border-r border-white/10 p-5 transition-colors hover:bg-white/[0.04] sm:border-b-0 sm:p-7 [&:nth-child(2n)]:border-r-0 sm:[&:nth-child(2n)]:border-r sm:last:border-r-0">
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#00D2FF] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
                <div className={`font-display text-3xl font-bold sm:text-4xl ${i % 2 === 1 ? "text-[#FF6B00]" : "text-[#00D2FF]"}`}>
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* ------------------------------ WHY JOIN ------------------------------ */}
      <section className="relative border-b border-white/10 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">Why work at GMMSPL</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Practical engineering work, good software and people who help each other learn.
            </p>
          </motion.div>
 
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w, i) => {
              const a = ACCENT[w.accent];
              const Icon = w.icon;
              return (
                <motion.div
                  key={w.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 ${a.hoverBorder} ${a.shadow}`}
                >
                  <span className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${a.dot}/20`} style={{ background: a.glow }} />
                  <span className={`relative flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${a.iconBox}`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="relative mt-5 font-display text-base font-bold text-white">{w.title}</h3>
                  <p className="relative mt-1.5 text-sm leading-relaxed text-slate-400">{w.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
 
      {/* --------------------------- OPEN POSITIONS --------------------------- */}
      <section id="open-positions" className="relative scroll-mt-28 border-b border-white/10 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">Open positions</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                Pick a role to read the full description and apply.
              </p>
            </div>
 
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search role, skill or location"
                aria-label="Search jobs"
                className={`${inputCls} pl-10`}
              />
            </div>
          </div>
 
          {/* filters */}
          <div className="mt-7 flex flex-wrap gap-2">
            {departments.map((d) => {
              const active = dept === d;
              const count = d === "All" ? JOBS.length : JOBS.filter((j) => j.dept === d).length;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDept(d)}
                  className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/60 ${
                    active ? "border-transparent text-white" : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="career-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#00D2FF]/50 bg-[#00D2FF]/15 shadow-[0_0_20px_rgba(0,210,255,0.2)]"
                    />
                  )}
                  <span className="relative">
                    {d} <span className="ml-1 text-xs text-slate-500">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
 
          {/* grid */}
          <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((job, i) => (
                <JobCard key={job.id} job={job} index={i} onOpen={openJob} />
              ))}
            </AnimatePresence>
          </motion.div>
 
          {filtered.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 rounded-2xl border border-dashed border-white/15 p-10 text-center">
              <p className="font-display text-lg font-semibold text-white">No roles match your search</p>
              <p className="mt-1 text-sm text-slate-400">Try a different keyword, or send us your CV for future openings.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setDept("All");
                }}
                className="mt-5 rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-[#00D2FF]/60 hover:text-[#00D2FF]"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
 
      {/* ------------------------------ PROCESS ------------------------------ */}
      <section className="relative border-b border-white/10 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">How hiring works</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">Four simple steps from application to offer.</p>
 
          <div className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-7 hidden h-[2px] bg-white/10 lg:block" />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="absolute left-[12%] right-[12%] top-7 hidden h-[2px] origin-left bg-gradient-to-r from-[#00D2FF] via-emerald-400 to-[#FF6B00] lg:block"
            />
            {PROCESS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group relative text-center"
              >
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00D2FF]/40 bg-[#0B1626] font-display text-xl font-bold text-[#00D2FF] shadow-[0_0_24px_rgba(0,210,255,0.2)] transition-all duration-300 group-hover:border-[#FF6B00]/60 group-hover:text-[#FF6B00] group-hover:shadow-[0_0_30px_rgba(255,107,0,0.35)]">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-white">{p.title}</h3>
                <p className="mx-auto mt-1.5 max-w-[220px] text-sm leading-relaxed text-slate-400">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
 
      {/* -------------------------------- FAQ -------------------------------- */}
      <section className="relative border-b border-white/10 py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">Good to know</h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={f.q} className={`overflow-hidden rounded-xl border transition-colors ${isOpen ? "border-[#00D2FF]/45 bg-[#00D2FF]/[0.05]" : "border-white/10 bg-white/[0.02] hover:border-white/20"}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]/60"
                  >
                    <span className="font-display text-sm font-semibold text-white sm:text-base">{f.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#00D2FF]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                        <p className="px-5 pb-5 text-sm leading-relaxed text-slate-300">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
 
      {/* ------------------------------- CTA ------------------------------- */}
      <section className="relative py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-3xl border border-[#00D2FF]/25 bg-gradient-to-br from-[#0B1A26] via-[#111827] to-[#1A0F08] p-8 text-center transition-all duration-300 hover:border-[#00D2FF]/50 hover:shadow-[0_0_60px_rgba(0,210,255,0.15)] sm:p-12"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00D2FF] via-emerald-400 to-[#FF6B00]" />
            <Sparkles className="mx-auto h-8 w-8 text-[#FF6B00]" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">Don’t see the right role?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Send us your CV. We keep it on file and contact you when a position that suits you opens.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setModal({ job: GENERAL_JOB, view: "apply" })}
                className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)]"
              >
                <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover/btn:left-[120%] group-hover/btn:opacity-100" />
                <Send className="relative h-4 w-4" />
                <span className="relative">Send us your CV</span>
              </button>
              <a
                href={HR_PHONE_HREF}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#00D2FF]/60 hover:text-[#00D2FF]"
              >
                <Phone className="h-4 w-4" /> {HR_NAME} · {HR_PHONE}
              </a>
              <a
                href={`mailto:${CAREERS_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#00D2FF]/60 hover:text-[#00D2FF]"
              >
                <Mail className="h-4 w-4" /> {CAREERS_EMAIL}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
 
      {/* ------------------------------ MODAL ------------------------------ */}
      <AnimatePresence>
        {modal && <JobModal key={modal.job.id} job={modal.job} startView={modal.view} onClose={closeModal} />}
      </AnimatePresence>
    </main>
  );
}
 