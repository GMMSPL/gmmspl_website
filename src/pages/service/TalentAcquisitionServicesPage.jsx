import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Users,
  UserPlus,
  UserCheck,
  GraduationCap,
  Award,
  CheckCircle2,
  ArrowUpRight,
  Mail,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/* ---------- IMAGES ---------- */
/* Put the 8 files in src/assets/talent/ (or adjust the path) */
import recruitment1 from "@/assets/New folder/recruitment_1.jpg";
import recruitment2 from "@/assets/New folder/recruitment_2.jpg";
import contract1 from "@/assets/New folder/Contract Staffing_1.jpg";
import contract2 from "@/assets/New folder/Contract Staffing_2.jpg";
import training1 from "@/assets/New folder/Training & Placement_1.jpg";
import training2 from "@/assets/New folder/Training & Placement_2.jpg";
import corporate1 from "@/assets/New folder/Corporate Training_1.jpg";
import corporate2 from "@/assets/New folder/Corporate Training_2.jpg";

/* ========================================================================== */
/*  DATA                                                                      */
/* ========================================================================== */
const SERVICES = [
  {
    id: "services-recruitment",
    name: "Recruitment",
    short: "Recruitment",
    icon: UserPlus,
    tagline: "Permanent hiring of vetted engineering talent",
    overview:
      "At GMMSPL, we help companies find the right engineering talent without the hassle. Our recruitment services are tailored to connect you with skilled professionals who align with your technical requirements and company culture. We understand the criticality of hiring in engineering roles and ensure a streamlined, time-saving process. With our domain knowledge and access to a qualified talent pool, we help you avoid lengthy hiring cycles and focus on your core business.",
    about:
      "At GMMSPL, we specialize in engineering recruitment solutions that simplify your hiring process. With a strong focus on technical talent acquisition, we partner with companies to deliver highly skilled professionals who are not just technically proficient but also a great cultural fit. Our goal is to take the stress out of hiring by offering customized, efficient, and reliable recruitment services. Backed by deep industry insights and a robust talent network, we ensure that your team grows with the right people—quickly and seamlessly.",
    advantages: [
      "Industry-Specific Expertise",
      "Time-Efficient Hiring",
      "Qualified Talent Pool",
      "Customized Solutions",
      "Focus on Core Business",
      "End-to-End Support",
    ],
    images: [recruitment1, recruitment2],
    stats: [
      { label: "Focus", value: "Engineering roles" },
      { label: "Type", value: "Permanent hire" },
      { label: "Model", value: "End-to-end" },
    ],
  },
  {
    id: "services-contract-staffing",
    name: "Contract Staffing",
    short: "Contract Staffing",
    icon: UserCheck,
    tagline: "Flexible on-site & remote engineering bandwidth",
    overview:
      "We offer flexible staffing solutions to meet your short-term project needs or long-term resourcing goals. Whether you’re looking for contract-based engineers, project-specific experts, or full-time additions, GMMSPL provides industry-ready professionals who can hit the ground running. Our staffing services ensure that you have the right people, with the right skills, at the right time—without the overhead of traditional hiring.",
    about:
      "At GMMSPL, we specialize in providing agile and scalable contract staffing solutions tailored to meet the unique demands of modern businesses. With a strong foundation in engineering and domain expertise, we deliver top-tier professionals for short-term projects, long-term engagements, or specific resourcing needs. Our flexible staffing model eliminates the burdens of traditional hiring, helping you respond swiftly to project demands, market shifts, and growth opportunities.",
    advantages: [
      "Flexible Hiring Models",
      "Faster Onboarding",
      "Cost Efficiency",
      "Expert Talent Pool",
      "Focus on Core Business",
      "Scalable Solutions",
      "Reduced Risk",
    ],
    images: [contract1, contract2],
    stats: [
      { label: "Focus", value: "Project & contract" },
      { label: "Type", value: "Flexible term" },
      { label: "Model", value: "On-demand" },
    ],
  },
  {
    id: "services-training-placement",
    name: "Training & Placement",
    short: "Training & Placement",
    icon: GraduationCap,
    tagline: "Industry-ready engineering bootcamps with placement",
    overview:
      "We run focused training and placement programs for engineering graduates, equipping them with practical skills that make them job-ready from day one. Our curriculum emphasizes hands-on learning in design tools like CAD/CAM/CAE, and includes industry insights to bridge the gap between academics and real-world expectations. Partnering with manufacturing companies, we ensure a smooth transition from classroom to career.",
    about:
      "We specialize in providing focused training and placement programs for engineering graduates, with the goal of transforming fresh talent into skilled professionals who are ready to meet industry demands from day one. Our training emphasizes practical, hands-on learning in advanced design tools such as CAD, CAM, and CAE, while also integrating real-world insights. By partnering with leading manufacturing and engineering firms, we offer a seamless transition from academics to professional careers.",
    advantages: [
      "Industry-Focused Training",
      "Job Readiness from Day One",
      "Placement Support",
      "Confidence Building",
      "Mentorship and Guidance",
    ],
    images: [training1, training2],
    stats: [
      { label: "Focus", value: "Fresh graduates" },
      { label: "Tools", value: "CAD · CAM · CAE" },
      { label: "Outcome", value: "Placement ready" },
    ],
  },
  {
    id: "services-corporate-training",
    name: "Corporate Training",
    short: "Corporate Training",
    icon: Award,
    tagline: "Customized upskilling for enterprise design teams",
    overview:
      "GMMSPL’s corporate training programs are designed to upgrade your team’s capabilities in CAD, CAM, CAE, and related technologies. Delivered by experienced professionals, our training modules are practical, industry-aligned, and customizable to suit your business needs. Whether it’s onboarding fresh engineers or upskilling existing staff, we help organizations stay current with evolving tools and methodologies.",
    about:
      "At GMMSPL, we specialize in delivering advanced corporate training solutions in CAD, CAM, CAE, and other emerging engineering technologies. Our training programs are tailored to meet the unique needs of your organization. With a team of experienced industry professionals, we bring hands-on, real-world expertise into every training module, ensuring your teams stay competitive and productive in a rapidly evolving technological landscape.",
    advantages: [
      "Industry-Aligned Curriculum",
      "Experienced Trainers",
      "Customizable Training Solutions",
      "Increased Productivity",
      "Scalable Programs",
      "Future-Ready Workforce",
    ],
    images: [corporate1, corporate2],
    stats: [
      { label: "Focus", value: "Team upskilling" },
      { label: "Tools", value: "CAD · CAM · CAE" },
      { label: "Format", value: "Custom modules" },
    ],
  },
];

const HERO_STATS = [
  { label: "Service lines", value: 4, suffix: "" },
  { label: "Focus", value: "Engineering", suffix: "" },
  { label: "Delivery", value: "PAN India", suffix: "" },
];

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

function useSpotlight(color = "rgba(0,210,255,0.14)") {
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

function SpotLayer({ background }) {
  return (
    <motion.div
      aria-hidden="true"
      style={{ background }}
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />
  );
}

const CONIC =
  "conic-gradient(from 0deg, transparent 0deg, #00D2FF 70deg, transparent 140deg, #FF6B00 230deg, transparent 300deg)";

/* ========================================================================== */
/*  MEDIA – two clearly separated image cards                                 */
/* ========================================================================== */
function DualImagePanel({ images, title, reduce, Icon }) {
  return (
    <div className="space-y-5">
      {/* Image 1 */}
      <div className="relative rounded-2xl p-[1.5px]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          {!reduce && (
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-[100%] opacity-45"
              style={{ backgroundImage: CONIC }}
            />
          )}
        </div>

        <div className="relative overflow-hidden rounded-[15px] border border-[#00D2FF]/30 bg-[#0B1218]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#00D2FF]">
              {Icon && <Icon className="h-3.5 w-3.5" />}
              {title} · 01
            </span>
            <span className="rounded-md bg-[#00D2FF]/15 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
              Primary
            </span>
          </div>

          <div className="group relative">
            <img
              src={images[0]}
              alt={`${title} – image 1`}
              loading="lazy"
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              style={{ maxHeight: "320px", minHeight: "220px" }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050810]/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        </div>
      </div>

      {/* Image 2 – completely separate card */}
      <div className="relative rounded-2xl p-[1.5px]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          {!reduce && (
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-[100%] opacity-40"
              style={{
                backgroundImage:
                  "conic-gradient(from 180deg, transparent 0deg, #FF6B00 70deg, transparent 140deg, #00D2FF 230deg, transparent 300deg)",
              }}
            />
          )}
        </div>

        <div className="relative overflow-hidden rounded-[15px] border border-[#FF6B00]/30 bg-[#0B1218]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#FF6B00]">
              {Icon && <Icon className="h-3.5 w-3.5" />}
              {title} · 02
            </span>
            <span className="rounded-md bg-[#FF6B00]/15 px-2 py-0.5 font-mono text-[10px] text-orange-300">
              Secondary
            </span>
          </div>

          <div className="group relative">
            <img
              src={images[1]}
              alt={`${title} – image 2`}
              loading="lazy"
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              style={{ maxHeight: "280px", minHeight: "200px" }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050810]/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/*  SERVICE SECTION                                                           */
/* ========================================================================== */
function ServiceSection({ service, index, reduce }) {
  const flip = index % 2 === 1;
  const Icon = service.icon;
  const { background, onMove } = useSpotlight();

  return (
    <section
      id={service.id}
      data-ta-section
      className="relative scroll-mt-40 border-b border-white/10 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* ===================== TEXT ===================== */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : flip ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
                // 0{index + 1} · {service.short}
              </span>
              <Badge
                variant="outline"
                className="border-[#00D2FF]/40 bg-[#00D2FF]/10 font-mono text-[11px] text-cyan-300"
              >
                Talent Acquisition
              </Badge>
            </div>

            <div className="mt-4 flex h-14 w-fit items-center gap-3 rounded-xl border border-[#00D2FF]/35 bg-[#0A1620]/90 px-4 shadow-[0_0_24px_rgba(0,210,255,0.15)]">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00D2FF]/15 text-[#00D2FF]">
                <Icon className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-bold text-white">
                {service.name}
              </span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              {service.name}
            </h2>
            <p className="mt-1 font-display text-base font-semibold text-[#00D2FF]">
              {service.tagline}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {service.overview}
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="text-sm leading-relaxed text-slate-400">
                <span className="font-semibold text-white">About: </span>
                {service.about}
              </p>
            </div>

            {/* Advantages */}
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {service.advantages.map((a, i) => (
                <motion.li
                  key={a}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.35 }}
                  className="group/li flex items-start gap-2.5 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D2FF] transition-transform group-hover/li:scale-125" />
                  <span>{a}</span>
                </motion.li>
              ))}
            </ul>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {service.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:border-[#00D2FF]/40 hover:bg-[#00D2FF]/10"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {s.label}
                  </div>
                  <div className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">
                    {s.value}
                  </div>
                </div>
              ))}
            </div>

            {/* GMMSPL callout */}
            <div
              onMouseMove={onMove}
              className="group relative mt-6 overflow-hidden rounded-xl border border-[#00D2FF]/25 bg-gradient-to-br from-[#0A1620] to-[#0B1218] p-4 transition-colors hover:border-[#00D2FF]/60"
            >
              <SpotLayer background={background} />
              <div className="relative flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                <p className="text-sm leading-relaxed text-slate-300">
                  <span className="font-semibold text-white">
                    With{" "}
                    <span className="text-[#00D2FF]">GMM</span>
                    <span className="text-[#FF6B00]">SPL</span>:{" "}
                  </span>
                  Dedicated talent acquisition support, domain-matched candidates,
                  and end-to-end coordination for {service.name.toLowerCase()}.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Button
                asChild
                className="group/btn relative overflow-hidden rounded-xl bg-[#FF6B00] px-5 font-semibold text-white shadow-[0_0_22px_rgba(255,107,0,0.35)] hover:bg-[#E05E00] hover:shadow-[0_0_32px_rgba(255,107,0,0.6)]"
              >
                <Link to="/contact" className="flex items-center gap-2">
                  <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover/btn:left-[120%] group-hover/btn:opacity-100" />
                  <Mail className="relative h-4 w-4" />
                  <span className="relative">Discuss {service.short}</span>
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* ===================== IMAGES ===================== */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : flip ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}
          >
            <DualImagePanel
              images={service.images}
              title={service.name}
              reduce={reduce}
              Icon={Icon}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/*  PAGE                                                                      */
/* ========================================================================== */
export default function TalentAcquisitionPage() {
  const reduce = useReducedMotion();
  const location = useLocation();
  const [activeId, setActiveId] = useState(SERVICES[0].id);

  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const heroRef = useRef(null);
  const { scrollYProgress: heroP } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const orbY = useTransform(heroP, [0, 1], [0, 120]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const id = location.hash.slice(1);
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
      });
    }, 120);
    return () => clearTimeout(t);
  }, [location.hash, reduce]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-ta-section]"));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <main
      id="services-talent"
      className="relative overflow-x-clip bg-[#090D16] text-slate-100"
    >
      {/* Progress bar */}
      <motion.div
        style={{ scaleX: reduce ? 0 : bar }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#00D2FF] via-cyan-400 to-[#FF6B00]"
      />

      {/* ============================== HERO ============================== */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/10 pb-16 pt-14 md:pb-24 md:pt-20"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,210,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(0,210,255,.7) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 40% 30%, black 20%, transparent 70%)",
          }}
        />
        <motion.div
          style={{ y: reduce ? 0 : orbY }}
          className="pointer-events-none absolute -left-24 -top-24"
        >
          <motion.div
            animate={
              reduce ? undefined : { x: [0, 40, 0], scale: [1, 1.08, 1] }
            }
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="h-96 w-96 rounded-full bg-[#00D2FF]/15 blur-3xl"
          />
        </motion.div>
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
                  // SERVICES · TALENT ACQUISITION
                </span>
                <Badge
                  variant="outline"
                  className="border-[#00D2FF]/45 bg-[#00D2FF]/15 font-mono text-[11px] text-cyan-300"
                >
                  Engineering Focused
                </Badge>
              </motion.div>

              <h1 className="mt-5 flex flex-wrap gap-x-[0.28em] font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-6xl">
                {[
                  "Talent",
                  "Acquisition",
                  "Services",
                  "for",
                  "Engineering",
                  "Teams",
                ].map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: reduce ? 0 : "110%" }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.15 + i * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`inline-block ${
                        i >= 4
                          ? "bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent"
                          : ""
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
                Specialized engineering staffing, contract resources, training &
                placement, and corporate upskilling — powered by{" "}
                <span className="text-[#00D2FF]">GMM</span>
                <span className="text-[#FF6B00]">SPL</span>.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85 }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <a
                  href="#services-recruitment"
                  onClick={goTo("services-recruitment")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#00D2FF] px-5 py-2.5 text-sm font-semibold text-[#041018] transition-all hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(0,210,255,0.5)]"
                >
                  Explore services <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF6B00]/50 bg-[#FF6B00]/10 px-5 py-2.5 text-sm font-semibold text-orange-200 transition-all hover:bg-[#FF6B00] hover:text-white hover:shadow-[0_0_28px_rgba(255,107,0,0.5)]"
                >
                  <Mail className="h-4 w-4" /> Talk to GMMSPL
                </Link>
              </motion.div>
            </div>

            {/* Hero mosaic */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {SERVICES.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.a
                      key={s.id}
                      href={`#${s.id}`}
                      onClick={goTo(s.id)}
                      initial={{ opacity: 0, y: 28, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                      whileHover={reduce ? undefined : { y: -6, scale: 1.03 }}
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#00D2FF]/25 bg-gradient-to-br from-[#0A1620] via-[#111827] to-[#0B1218] p-4 transition-all duration-300 hover:border-[#00D2FF]/70 hover:shadow-[0_16px_40px_rgba(0,210,255,0.2)] ${
                        i === 0 ? "col-span-2" : ""
                      }`}
                    >
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#00D2FF] to-[#FF6B00] transition-transform duration-300 group-hover:scale-x-100" />
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#00D2FF]">
                          0{i + 1}
                        </span>
                        <Icon className="h-5 w-5 text-[#00D2FF] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125" />
                      </div>
                      <div className="mt-3">
                        <div className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#00D2FF]">
                          {s.name}
                        </div>
                        <div className="mt-0.5 line-clamp-2 text-xs text-slate-400">
                          {s.tagline}
                        </div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]/90">
            {HERO_STATS.map((s, i) => (
              <div
                key={s.label}
                className="group relative border-r border-white/10 p-5 transition-colors last:border-r-0 hover:bg-white/[0.04] sm:p-7"
              >
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#00D2FF] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
                <div
                  className={`font-display text-2xl font-bold sm:text-4xl ${
                    i === 1 ? "text-[#FF6B00]" : "text-[#00D2FF]"
                  }`}
                >
                  {typeof s.value === "number" ? (
                    <Counter to={s.value} suffix={s.suffix} />
                  ) : (
                    s.value
                  )}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:text-xs">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== STICKY TABS ======================== */}
      <div className="sticky top-[76px] z-30 border-b border-white/10 bg-[#090D16]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="flex min-w-max items-center gap-1 py-2.5"
            aria-label="Talent acquisition services"
          >
            {SERVICES.map((s) => {
              const Icon = s.icon;
              const isActive = activeId === s.id;
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={goTo(s.id)}
                  className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="ta-tab-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-[#00D2FF]/50 bg-[#00D2FF]/15 shadow-[0_0_20px_rgba(0,210,255,0.25)]"
                    />
                  )}
                  <Icon
                    className={`relative h-4 w-4 ${
                      isActive ? "text-[#00D2FF]" : ""
                    }`}
                  />
                  <span className="relative">{s.short}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ======================== SECTIONS ======================== */}
      {SERVICES.map((s, i) => (
        <ServiceSection key={s.id} service={s} index={i} reduce={reduce} />
      ))}

      {/* ======================== CTA ======================== */}
      <section className="relative py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-3xl border border-[#00D2FF]/30 bg-gradient-to-br from-[#0A1620] via-[#111827] to-[#160E0A] p-8 text-center transition-all duration-300 hover:border-[#00D2FF]/60 hover:shadow-[0_0_60px_rgba(0,210,255,0.18)] sm:p-12"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00D2FF] via-cyan-400 to-[#FF6B00]" />
            <Users className="mx-auto h-8 w-8 text-[#00D2FF]" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">
              Ready to strengthen your engineering team?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
              Tell us about your hiring, staffing or training needs and{" "}
              <span className="text-[#00D2FF]">GMM</span>
              <span className="text-[#FF6B00]">SPL</span> will recommend the
              right talent acquisition approach.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all hover:bg-[#E05E00] hover:shadow-[0_0_34px_rgba(255,107,0,0.6)]"
              >
                <Mail className="h-4 w-4" /> Contact Us
              </Link>
              <a
                href="#services-recruitment"
                onClick={goTo("services-recruitment")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#00D2FF]/60 hover:text-[#00D2FF]"
              >
                View all services <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}