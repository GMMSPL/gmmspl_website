import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BrandLogo } from "@/components/ui/BrandLogo";

import altra from "@/assets/customer/Altra.png";
import bharatGears from "@/assets/customer/Bharat_Gears_Ltd.png";
import bhtc from "@/assets/customer/BHTC.png";
import danfoss from "@/assets/customer/Danfoss.png";
import dhoot from "@/assets/customer/Dhoot_Transmissions.png";
import dran from "@/assets/customer/Dran Classic.png";
import eaton from "@/assets/customer/Eaton.png";
import electraEv from "@/assets/customer/ElectraEv.png";
import forbes from "@/assets/customer/Forbes_Marshall.png";
import forceMtu from "@/assets/customer/Force_mtu.png";
import godrej from "@/assets/customer/Godrej.png";
import indianOil from "@/assets/customer/Indian_Oil.png";
import jbt from "@/assets/customer/JBT.png";
import johnson from "@/assets/customer/JohnsonControls.png";
import lear from "@/assets/customer/LEAR.png";
import lumax from "@/assets/customer/Lumax.png";
import mia from "@/assets/customer/MIA.png";
import sfs from "@/assets/customer/SFS.png";
import unoMinda from "@/assets/customer/UNO_Minda.png";
import zentech from "@/assets/customer/Zentech_Incorporated.png";

/* -------------------------------------------------------------------------- */
/*  DATA                                                                      */
/* -------------------------------------------------------------------------- */
const CUSTOMERS = [
  { name: "Altra", src: altra },
  { name: "Bharat Gears Ltd", src: bharatGears },
  { name: "BHTC", src: bhtc },
  { name: "Danfoss", src: danfoss },
  { name: "Dhoot Transmissions", src: dhoot },
  { name: "Dran Classic", src: dran },
  { name: "Eaton", src: eaton },
  { name: "Electra EV", src: electraEv },
  { name: "Forbes Marshall", src: forbes },
  { name: "Force MTU", src: forceMtu },
  { name: "Godrej", src: godrej },
  { name: "Indian Oil", src: indianOil },
  { name: "JBT", src: jbt },
  { name: "Johnson Controls", src: johnson },
  { name: "LEAR", src: lear },
  { name: "Lumax", src: lumax },
  { name: "MIA", src: mia },
  { name: "SFS", src: sfs },
  { name: "UNO Minda", src: unoMinda },
  { name: "Zentech Incorporated", src: zentech },
];

/* Per-column speed (seconds for one full loop) and direction */
const COLUMN_SETTINGS = [
  { duration: 34, reverse: false },
  { duration: 42, reverse: true },
  { duration: 38, reverse: false },
];

/* -------------------------------------------------------------------------- */
/*  LOGO TILE                                                                 */
/*  Logos are small PNGs, so they are NEVER stretched: width/height are       */
/*  capped (max-h / max-w) and object-contain keeps them sharp.               */
/* -------------------------------------------------------------------------- */
function LogoTile({ item }) {
  return (
    <div className="gal-cust-item pb-3 sm:pb-4">
      <div className="group/tile flex h-16 items-center justify-center rounded-xl border border-white/10 bg-white px-3 shadow-[0_6px_20px_rgba(0,0,0,0.25)] transition-all duration-300 hover:scale-[1.05] hover:border-[#00D2FF]/70 hover:shadow-[0_0_28px_rgba(0,210,255,0.35)] sm:h-20 sm:px-4">
        <BrandLogo
          src={item.src}
          alt={`${item.name} logo`}
          fallbackText={item.name}
          className="max-h-8 w-auto max-w-[85%] object-contain sm:max-h-10"
        />
      </div>
    </div>
  );
}

/* One vertically scrolling column (content is doubled for a seamless loop) */
function Column({ items, duration, reverse, reduce }) {
  const loop = useMemo(() => [...items, ...items], [items]);
  return (
    <div className="cust-col h-full overflow-hidden">
      <div
        className="cust-track"
        style={{
          "--cust-dur": `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
          animation: reduce ? "none" : undefined,
        }}
      >
        {loop.map((item, i) => (
          <LogoTile key={`${item.name}-${i}`} item={item} />
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SECTION                                                                   */
/* -------------------------------------------------------------------------- */
export default function CustomersSection() {
  const reduce = useReducedMotion();

  // mix logos across 3 columns: 0,3,6.. | 1,4,7.. | 2,5,8..
  const columns = useMemo(() => {
    const cols = [[], [], []];
    CUSTOMERS.forEach((c, i) => cols[i % 3].push(c));
    return cols;
  }, []);

  return (
    <section
      id="customers"
      className="relative overflow-hidden border-b border-white/10 bg-[#0B101D] py-20 text-slate-100 md:py-28"
    >
      <style>{`
        @keyframes cust-scroll-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        .cust-track { display: flex; flex-direction: column; animation: cust-scroll-up var(--cust-dur, 36s) linear infinite; will-change: transform; }
        .cust-panel:hover .cust-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .cust-track { animation: none !important; } }
      `}</style>

      {/* background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 70% 40%, black 10%, transparent 65%)",
          WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, black 10%, transparent 65%)",
        }}
      />
      <div className="pointer-events-none absolute -left-20 top-1/3 h-80 w-80 rounded-full bg-[#00D2FF]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-[#FF6B00]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* LEFT: text */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D2FF]">
              // OUR CUSTOMERS
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
              Trusted by{" "}
              <span className="bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#FF6B00] bg-clip-text text-transparent">
                leading manufacturers
              </span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
              From automotive and power transmission to energy and industrial automation, engineering teams across
              India rely on GMMSPL for CAD, PLM, simulation and talent.
            </p>

            <div className="mt-7 flex flex-wrap gap-6">
              <div>
                <div className="font-display text-3xl font-bold text-[#00D2FF]">650+</div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Satisfied customers
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-[#FF6B00]">80%+</div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Repeat business
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: vertical sliding columns */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-2xl p-[1.5px]">
              {/* rotating border glow */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                {!reduce && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-[100%] opacity-35"
                    style={{
                      backgroundImage:
                        "conic-gradient(from 0deg, transparent 0deg, #00D2FF 70deg, transparent 140deg, #FF6B00 230deg, transparent 300deg)",
                    }}
                  />
                )}
              </div>

              <div className="cust-panel relative overflow-hidden rounded-[15px] border border-white/10 bg-[#090D16] p-3 sm:p-4">
                <div
                  className="grid h-[420px] grid-cols-3 gap-3 sm:h-[480px] sm:gap-4 lg:h-[520px]"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
                  }}
                >
                  {columns.map((items, i) => (
                    <Column
                      key={i}
                      items={items}
                      duration={COLUMN_SETTINGS[i].duration}
                      reverse={COLUMN_SETTINGS[i].reverse}
                      reduce={reduce}
                    />
                  ))}
                </div>
                <p className="mt-3 text-center font-mono text-[11px] text-slate-500">
                  Hover to pause
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}