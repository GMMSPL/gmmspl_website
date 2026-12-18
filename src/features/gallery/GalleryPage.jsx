import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  ArrowUpRight,
  Images,
  Maximize2,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  LOCAL OFFICE IMAGES                                                       */
/* -------------------------------------------------------------------------- */
import office1 from "@/assets/img/office/office1.jpeg";
import office2 from "@/assets/img/office/office2.jpeg";
import office3 from "@/assets/img/office/office3.jpeg";
import office4 from "@/assets/img/office/office4.jpeg";
import office5 from "@/assets/img/office/office5.png";
import office6 from "@/assets/img/office/office6.png";
import office7 from "@/assets/img/office/office7.png";
import finswell from "@/assets/img/office/finswell.png";

/* -------------------------------------------------------------------------- */
/*  LOCAL EVENT IMAGES                                                        */
/* -------------------------------------------------------------------------- */
import e1 from "@/assets/img/events/e1.jpg";
import e2 from "@/assets/img/events/e2.jpg";
import e3 from "@/assets/img/events/e3.jpg";
import e4 from "@/assets/img/events/e4.jpg";
import e5 from "@/assets/img/events/e5.jpg";
import e6 from "@/assets/img/events/e6.jpg";
import e7 from "@/assets/img/events/e7.jpg";
import e8 from "@/assets/img/events/e8.jpg";
import e9 from "@/assets/img/events/e9.jpg";
import e10 from "@/assets/img/events/e10.jpg";
import e11 from "@/assets/img/events/e11.jpg";
import e12 from "@/assets/img/events/e12.jpg";
import e13 from "@/assets/img/events/e13.jpg";
import e14 from "@/assets/img/events/e14.jpg";
import e15 from "@/assets/img/events/e15.jpg";
import e16 from "@/assets/img/events/e16.jpg";
import e17 from "@/assets/img/events/e17.jpg";
import e18 from "@/assets/img/events/e18.jpg";
import e19 from "@/assets/img/events/e19.jpg";
import e20 from "@/assets/img/events/e20.jpg";
import e21 from "@/assets/img/events/e21.jpg";
import e22 from "@/assets/img/events/e22.jpg";
import e23 from "@/assets/img/events/e23.jpg";
import e24 from "@/assets/img/events/e24.jpg";
import e25 from "@/assets/img/events/e25.jpg";
import e27 from "@/assets/img/events/e27.jpg";
import e28 from "@/assets/img/events/e28.jpg";
import e29 from "@/assets/img/events/e29.jpg";
import e30 from "@/assets/img/events/e30.jpg";

/* -------------------------------------------------------------------------- */
/*  LOCAL TEAM IMAGES                                                         */
/* -------------------------------------------------------------------------- */
import team01 from "@/assets/img/team/team01.jpg";
import team02 from "@/assets/img/team/team02.jpg";
import team03 from "@/assets/img/team/team03.jpg";
import team04 from "@/assets/img/team/team04.jpg";
import team05 from "@/assets/img/team/team05.jpg";
import team06 from "@/assets/img/team/team06.jpg";
import team07 from "@/assets/img/team/team07.jpg";
import team08 from "@/assets/img/team/team08.jpg";
import team09 from "@/assets/img/team/team09.jpg";
import team10 from "@/assets/img/team/team10.jpg";
import team11 from "@/assets/img/team/team11.jpg";
import team12 from "@/assets/img/team/team12.jpg";
import team13 from "@/assets/img/team/team13.jpg";
import team14 from "@/assets/img/team/team14.jpg";
import team15 from "@/assets/img/team/team15.jpg";
import team16 from "@/assets/img/team/team16.jpg";
import team17 from "@/assets/img/team/team17.jpg";
import team18 from "@/assets/img/team/team18.jpg";
import team19 from "@/assets/img/team/team19.jpg";
import team20 from "@/assets/img/team/team20.jpg";
import team21 from "@/assets/img/team/team21.jpg";
import team22 from "@/assets/img/team/team22.jpg";
import team23 from "@/assets/img/team/team23.jpg";
import team24 from "@/assets/img/team/team24.jpg";
import team25 from "@/assets/img/team/team25.jpg";
import team26 from "@/assets/img/team/team26.jpg";

/* -------------------------------------------------------------------------- */
/*  DEMO DATA                                                                 */
/* -------------------------------------------------------------------------- */
const unsplash = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

const CATEGORY_DATA = [
  // {
  //   id: "engineering",
  //   label: "Engineering",
  //   accent: "#10B981",
  //   ids: [
  //     "1581092160562-40aa08e78837", "1581092918056-0c4c3acd3789", "1565043589221-1a6fd9ae45c7",
  //     "1513828583688-c52646db42da", "1504917595217-d4dc5ebe6122", "1581094794329-c8112a89af12",
  //     "1537462715879-360eeb61a0ad", "1581092335397-9583eb92d232", "1485827404703-89b55fcc595e",
  //     "1535378917042-10a22c95931a", "1581091226825-a6a2a5aee158", "1518770660439-4636190af475",
  //   ],
  // },
  // {
  //   id: "technology",
  //   label: "Technology",
  //   accent: "#00D2FF",
  //   ids: [
  //     "1531297484001-80022131f5a1", "1486312338219-ce68d2c6f44d", "1460925895917-afdab827c52f",
  //     "1551288049-bebda4e38f71", "1517694712202-14dd9538aa97", "1498050108023-c5249f4df085",
  //     "1461749280684-dccba630e2f6", "1555066931-4365d14bab8c", "1550751827-4bd374c3f58b",
  //     "1526374965328-7f61d4dc18c5", "1558494949-ef010cbdcc31", "1451187580459-43490279c0fa",
  //   ],
  // },
    {
    id: "office",
    label: "Office",
    accent: "#38BDF8",
    localImages: [
      { src: finswell, title: "Finswell" },
      { src: office5, title: "Office · 01" },
      { src: office6, title: "Office · 02" },
      { src: office7, title: "Office · 03" },
      { src: office4, title: "Office · 04" },
      { src: office1, title: "Office · 05" },
      { src: office2, title: "Office · 06" },
      { src: office3, title: "Office · 07" },
    ],
  },
    {

    id: "team",
    label: "Team",
    accent: "#FF6B00",
    localImages: [
      { src: team11, title: "Team · 01" },
      { src: team02, title: "Team · 02" },
      { src: team03, title: "Team · 03" },
      { src: team04, title: "Team · 04" },
      { src: team05, title: "Team · 05" },
      { src: team06, title: "Team · 06" },
      { src: team07, title: "Team · 07" },
      { src: team08, title: "Team · 08" },
      { src: team09, title: "Team · 09" },
      // { src: team10, title: "Team · 10" },
      // { src: team12, title: "Team · 12" },
      { src: team13, title: "Team · 13" },
      { src: team14, title: "Team · 14" },
      // { src: team15, title: "Team · 15" },
      { src: team16, title: "Team · 16" },
      { src: team17, title: "Team · 17" },
      { src: team18, title: "Team · 18" },
      { src: team19, title: "Team · 19" },
      // { src: team20, title: "Team · 20" },
      { src: team21, title: "Team · 21" },
      // { src: team22, title: "Team · 22" },
      { src: team23, title: "Team · 23" },
      { src: team24, title: "Team · 24" },
      { src: team25, title: "Team · 25" },
      { src: team26, title: "Team · 26" },
    ],
  },
   {
    id: "events",
    label: "Events",
    accent: "#E31E24",
    localImages: [
      { src: e1, title: "Event · 01" },
      { src: e2, title: "Event · 02" },
      { src: e3, title: "Event · 03" },
      { src: e4, title: "Event · 04" },
      { src: e5, title: "Event · 05" },
      { src: e6, title: "Event · 06" },
      { src: e7, title: "Event · 07" },
      { src: e8, title: "Event · 08" },
      { src: e9, title: "Event · 09" },
      { src: e10, title: "Event · 10" },
      { src: e11, title: "Event · 11" },
      { src: e12, title: "Event · 12" },
      { src: e13, title: "Event · 13" },
      { src: e14, title: "Event · 14" },
      { src: e15, title: "Event · 15" },
      { src: e16, title: "Event · 16" },
      { src: e17, title: "Event · 17" },
      { src: e18, title: "Event · 18" },
      { src: e19, title: "Event · 19" },
      { src: e20, title: "Event · 20" },
      { src: e21, title: "Event · 21" },
      { src: e22, title: "Event · 22" },
      { src: e23, title: "Event · 23" },
      { src: e24, title: "Event · 24" },
      { src: e25, title: "Event · 25" },
      { src: e27, title: "Event · 26" },
      { src: e28, title: "Event · 27" },
      { src: e29, title: "Event · 28" },
      { src: e30, title: "Event · 29" },
    ],
  },


 
];

// Different shapes make the grid feel like a real masonry wall
const SHAPES = [
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[16/10]",
  "aspect-[3/4]",
  "aspect-[5/4]",
];

const ALL_IMAGES = CATEGORY_DATA.flatMap((c) => {
  // Local images (Office / Team / Events)
  if (c.localImages) {
    return c.localImages.map((item, i) => ({
      key: `${c.id}-local-${i}`,
      id: `local-${c.id}-${i}`,
      src: item.src,
      category: c.id,
      categoryLabel: c.label,
      accent: c.accent,
      title: item.title || `${c.label} · ${String(i + 1).padStart(2, "0")}`,
    }));
  }

  // Unsplash images (Engineering & Technology)
  return c.ids.map((id, i) => ({
    key: `${c.id}-${id}`,
    id,
    category: c.id,
    categoryLabel: c.label,
    accent: c.accent,
    title: `${c.label} · ${String(i + 1).padStart(2, "0")}`,
  }));
}).map((img, i) => ({ ...img, shape: SHAPES[(i * 3) % SHAPES.length] }));

const FILTERS = [
  { id: "all", label: "All", accent: "#00D2FF" },
  ...CATEGORY_DATA.map(({ id, label, accent }) => ({ id, label, accent })),
];

const PAGE_SIZE = 16;

/* -------------------------------------------------------------------------- */
/*  SAFE IMAGE (supports both local + Unsplash)                               */
/* -------------------------------------------------------------------------- */
function Img({ image, w = 800, className = "", ...rest }) {
  const [failed, setFailed] = useState(false);

  const src = image.src
    ? image.src
    : failed
    ? `https://picsum.photos/seed/${image.id}/${w}/${Math.round(w * 0.75)}`
    : unsplash(image.id, w);

  return (
    <img
      src={src}
      alt={image.title}
      onError={() => setFailed(true)}
      draggable={false}
      className={className}
      {...rest}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  HERO                                                                      */
/* -------------------------------------------------------------------------- */
function Hero({ reduce }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0B101D] pt-28 pb-12 md:pt-36 md:pb-16">
      <motion.div
        animate={reduce ? undefined : { x: [0, 50, 0], y: [0, 24, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-10 left-1/3 h-96 w-96 rounded-full bg-[#00D2FF]/10 blur-3xl"
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, -40, 0], y: [0, -18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-20 right-10 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
            // GALLERY
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Moments from our{" "}
            <span className="bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent">
              Engineering World
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Our team, events, offices and the technology we work with. Tap any
            photo to open it in full view.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-xs text-slate-300">
            <Images className="h-3.5 w-3.5 text-[#00D2FF]" />
            {ALL_IMAGES.length} photos
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  AUTO-RUN SCROLLER (marquee)                                               */
/* -------------------------------------------------------------------------- */
function MarqueeRow({ images, reverse = false, duration = 60, onOpen, reduce }) {
  // Duplicated once so translateX(-50%) loops seamlessly
  const loop = useMemo(() => [...images, ...images], [images]);
  return (
    <div className={`gal-row group/row relative ${reduce ? "overflow-x-auto" : "overflow-hidden"}`}>
      <div
        className="gal-track"
        style={{
          "--dur": `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
          animation: reduce ? "none" : undefined,
        }}
      >
        {loop.map((img, i) => (
          <button
            key={`${img.key}-${i}`}
            type="button"
            onClick={() => onOpen(img)}
            aria-label={`Open ${img.title}`}
            className="group/card relative mr-3 block h-36 w-56 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#111827] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] sm:mr-4 sm:h-48 sm:w-72 lg:h-56 lg:w-80"
          >
            <Img
              image={img}
              w={640}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-110"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06101C]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
            <span className="pointer-events-none absolute bottom-2 left-3 font-mono text-[11px] text-white opacity-0 transition-opacity duration-300 group-hover/card:opacity-100">
              {img.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Showreel({ onOpen, reduce }) {
  const rows = useMemo(() => {
    const a = ALL_IMAGES.filter((_, i) => i % 3 === 0);
    const b = ALL_IMAGES.filter((_, i) => i % 3 === 1);
    const c = ALL_IMAGES.filter((_, i) => i % 3 === 2);
    return [a, b, c];
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#090D16] py-10 md:py-14">
      <style>{`
        @keyframes gal-run { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .gal-track { display: flex; width: max-content; animation: gal-run var(--dur, 60s) linear infinite; will-change: transform; }
        .gal-row:hover .gal-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .gal-track { animation: none !important; } }
      `}</style>

      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#090D16] to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#090D16] to-transparent sm:w-32" />

      <div className="space-y-3 sm:space-y-4">
        <MarqueeRow images={rows[0]} duration={70} onOpen={onOpen} reduce={reduce} />
        <MarqueeRow images={rows[1]} duration={85} reverse onOpen={onOpen} reduce={reduce} />
        <MarqueeRow images={rows[2]} duration={65} onOpen={onOpen} reduce={reduce} />
      </div>
      <p className="mt-5 text-center font-mono text-[11px] text-slate-500">
        Hover to pause · click to open
      </p>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  FILTER + MASONRY GRID                                                     */
/* -------------------------------------------------------------------------- */
function FilterBar({ active, onChange }) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {FILTERS.map((f) => {
        const isActive = active === f.id;
        return (
          <button
            key={f.id}
            type="button"
            onClick={() => onChange(f.id)}
            style={
              isActive
                ? { borderColor: `${f.accent}B3`, color: f.accent, backgroundColor: `${f.accent}1A` }
                : undefined
            }
            className={`shrink-0 rounded-full border px-4 py-1.5 font-mono text-xs transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] ${
              isActive
                ? "shadow-[0_0_18px_rgba(0,210,255,0.2)]"
                : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/30 hover:text-slate-200"
            }`}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}

function GridItem({ img, onOpen, reduce }) {
  return (
    <motion.button
      layout={!reduce}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      type="button"
      onClick={() => onOpen(img)}
      aria-label={`Open ${img.title}`}
      className={`group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-[#111827] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] sm:mb-4`}
    >
      <div className={`${img.shape} w-full overflow-hidden`}>
        <Img
          image={img}
          w={700}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: img.accent }}
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06101C]/90 via-[#06101C]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-3 opacity-0 transition-all duration-300 group-hover:opacity-100 sm:p-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: img.accent }}>
            {img.categoryLabel}
          </div>
          <div className="mt-0.5 font-display text-sm font-semibold text-white">{img.title}</div>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white backdrop-blur">
          <Maximize2 className="h-4 w-4" />
        </span>
      </div>
    </motion.button>
  );
}

function GallerySection({ onOpen, reduce }) {
  const [filter, setFilter] = useState("all");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const items = useMemo(
    () => ALL_IMAGES.filter((i) => filter === "all" || i.category === filter),
    [filter]
  );
  const shown = items.slice(0, visible);

  const change = (id) => {
    setFilter(id);
    setVisible(PAGE_SIZE);
  };

  return (
    <section id="gallery" className="relative overflow-hidden border-b border-white/10 bg-[#0B101D] py-16 md:py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
              // BROWSE
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
              The Full Collection
            </h2>
          </div>
          <FilterBar active={filter} onChange={change} />
        </div>

        <div className="mt-10 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
          <AnimatePresence mode="popLayout">
            {shown.map((img) => (
              <GridItem
                key={img.key}
                img={img}
                reduce={reduce}
                onOpen={(i) => onOpen(i, items)}
              />
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <p className="font-mono text-xs text-slate-500">
            Showing {shown.length} of {items.length}
          </p>
          {visible < items.length && (
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-xl border border-white/15 bg-white/[0.03] px-6 py-2.5 text-sm font-semibold text-slate-200 transition-all hover:border-[#00D2FF]/70 hover:text-[#00D2FF] hover:shadow-[0_0_24px_rgba(0,210,255,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
            >
              Load more photos
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  LIGHTBOX ("light room")                                                   */
/*  Keys: ← → navigate · Esc close · Space play/pause · Z zoom                */
/*  Touch: swipe left/right                                                   */
/* -------------------------------------------------------------------------- */
function Lightbox({ list, startIndex, onClose, reduce }) {
  const [index, setIndex] = useState(startIndex);
  const [dir, setDir] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [zoom, setZoom] = useState(false);
  const stripRef = useRef(null);
  const total = list.length;
  const img = list[index];

  const go = useCallback(
    (step) => {
      setDir(step);
      setZoom(false);
      setIndex((i) => (i + step + total) % total);
    },
    [total]
  );

  // lock body scroll
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key.toLowerCase() === "z") setZoom((z) => !z);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // slideshow
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => go(1), 3200);
    return () => clearInterval(t);
  }, [playing, go]);

  // keep active thumbnail centred
  useEffect(() => {
    const el = stripRef.current?.querySelector(`[data-i="${index}"]`);
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [index, reduce]);

  // preload neighbours
  useEffect(() => {
    [1, -1].forEach((s) => {
      const n = list[(index + s + total) % total];
      const im = new Image();
      im.src = unsplash(n.id, 1600);
    });
  }, [index, list, total]);

  const variants = {
    enter: (d) => ({ opacity: 0, x: reduce ? 0 : d > 0 ? 120 : -120, scale: 0.96 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (d) => ({ opacity: 0, x: reduce ? 0 : d > 0 ? -120 : 120, scale: 0.96 }),
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex flex-col bg-[#04070D]/95 backdrop-blur-xl"
    >
      {/* ambient light from current photo */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30 blur-3xl"
        style={{ background: `radial-gradient(circle at 50% 45%, ${img.accent}55, transparent 60%)` }}
      />

      {/* top bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: img.accent }}>
            {img.categoryLabel}
          </div>
          <div className="truncate font-display text-sm font-semibold text-white sm:text-base">
            {img.title}
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="mr-1 font-mono text-xs text-slate-400">
            {index + 1} / {total}
          </span>
          <ToolBtn label={zoom ? "Zoom out" : "Zoom in"} onClick={() => setZoom((z) => !z)}>
            {zoom ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
          </ToolBtn>
          <ToolBtn label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </ToolBtn>
          <ToolBtn label="Close" onClick={onClose}>
            <X className="h-4 w-4" />
          </ToolBtn>
        </div>
      </div>

      {/* stage */}
      <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16">
        <NavBtn side="left" onClick={() => go(-1)} />
        <div className="relative h-full w-full overflow-hidden" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.div
              key={img.key}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeOut" }}
              drag={zoom ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) go(1);
                else if (info.offset.x > 70) go(-1);
              }}
              className={`absolute inset-0 flex items-center justify-center ${
                zoom ? "cursor-zoom-out overflow-auto" : "cursor-grab active:cursor-grabbing"
              }`}
              onClick={(e) => {
                if (zoom) setZoom(false);
                else if (e.target === e.currentTarget) onClose();
              }}
            >
              <Img
                image={img}
                w={1600}
                onDoubleClick={() => setZoom((z) => !z)}
                className={`select-none rounded-lg shadow-[0_20px_80px_rgba(0,0,0,0.6)] transition-all duration-300 ${
                  zoom ? "max-h-none max-w-none scale-[1.8] sm:scale-[1.6]" : "max-h-full max-w-full object-contain"
                }`}
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <NavBtn side="right" onClick={() => go(1)} />
      </div>

      {/* thumbnails */}
      <div
        ref={stripRef}
        className="relative z-10 flex gap-2 overflow-x-auto px-4 py-3 sm:px-6 sm:py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {list.map((t, i) => (
          <button
            key={t.key}
            data-i={i}
            type="button"
            aria-label={`Go to ${t.title}`}
            onClick={() => {
              setDir(i > index ? 1 : -1);
              setZoom(false);
              setIndex(i);
            }}
            className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 sm:h-14 sm:w-20 ${
              i === index
                ? "scale-105 border-[#00D2FF] opacity-100 shadow-[0_0_16px_rgba(0,210,255,0.5)]"
                : "border-transparent opacity-50 hover:opacity-90"
            }`}
          >
            <Img image={t} w={200} loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* slideshow progress */}
      {playing && (
        <motion.div
          key={`bar-${index}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 3.2, ease: "linear" }}
          className="absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-gradient-to-r from-[#00D2FF] to-[#FF6B00]"
        />
      )}
    </motion.div>
  );
}

function ToolBtn({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-slate-200 transition-all hover:border-[#00D2FF]/60 hover:text-[#00D2FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
    >
      {children}
    </button>
  );
}

function NavBtn({ side, onClick }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Previous photo" : "Next photo"}
      onClick={onClick}
      className={`absolute top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur transition-all hover:border-[#00D2FF]/60 hover:text-[#00D2FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] sm:flex ${
        side === "left" ? "left-3" : "right-3"
      }`}
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  CTA                                                                       */
/* -------------------------------------------------------------------------- */
function Cta() {
  return (
    <section className="relative overflow-hidden bg-[#0B101D] py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-4xl px-4 sm:px-6"
      >
        <div className="group relative overflow-hidden rounded-3xl border border-[#00D2FF]/25 bg-gradient-to-br from-[#0B1724] via-[#111827] to-[#160E0A] p-8 text-center transition-all duration-300 hover:border-[#00D2FF]/60 hover:shadow-[0_0_60px_rgba(0,210,255,0.2)] sm:p-12">
          <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00]" />
          <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">
            Want to see more of what we do?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            Talk to our engineering team about CAD, PLM, simulation or talent
            for your next project.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00D2FF] to-[#0088CE] px-6 py-3 text-sm font-semibold text-[#06101C] transition-all hover:shadow-[0_0_30px_rgba(0,210,255,0.45)]"
            >
              Contact Us <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/about/milestones"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#FF6B00]/70 hover:text-[#FF6B00]"
            >
              Our Milestones
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  PAGE                                                                      */
/* -------------------------------------------------------------------------- */
export default function GalleryPage() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const barScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // lightbox = { list, index } | null
  const [box, setBox] = useState(null);

  const open = useCallback((img, list = ALL_IMAGES) => {
    const index = Math.max(0, list.findIndex((i) => i.key === img.key));
    setBox({ list, index });
  }, []);

  return (
    <div className="relative">
      <motion.div
        style={{ scaleX: reduce ? 0 : barScale }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#00D2FF] via-emerald-400 to-[#FF6B00]"
      />
      <Hero reduce={reduce} />
      <Showreel onOpen={(img) => open(img, ALL_IMAGES)} reduce={reduce} />
      <GallerySection onOpen={open} reduce={reduce} />
      <Cta />

      <AnimatePresence>
        {box && (
          <Lightbox
            key="lightbox"
            list={box.list}
            startIndex={box.index}
            reduce={reduce}
            onClose={() => setBox(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}