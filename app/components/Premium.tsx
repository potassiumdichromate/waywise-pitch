"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const perks = [
  "Unlimited AI itineraries",
  "Priority travel buddy matching",
  "Exclusive hotel deals & upgrades",
  "Real-time price alerts",
  "Offline itinerary access",
  "Concierge-style support",
];

export default function Premium() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="premium" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background radial */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-violet-600/15 via-pink-600/15 to-blue-600/15 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex justify-center order-2 lg:order-1"
        >
          <div className="relative w-60 md:w-72">
            <div className="absolute -inset-6 bg-gradient-to-br from-violet-500/20 via-pink-500/15 to-amber-500/10 blur-3xl rounded-full" />
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="relative float-slow"
            >
              <div className="rounded-[44px] overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/assets/premium.png"
                  alt="WayWise Premium"
                  width={300}
                  height={640}
                  className="w-full object-cover"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7, type: "spring" }}
                className="absolute -top-4 -right-8 glass border border-amber-500/30 rounded-2xl px-4 py-2.5"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">👑</span>
                  <div>
                    <p className="text-xs text-amber-400 font-semibold">WayWise Plus</p>
                    <p className="text-sm font-bold text-white">$9.99 / month</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Copy */}
        <div className="flex flex-col gap-7 order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass border border-amber-500/30 text-sm text-amber-300 mb-5">
              👑 WayWise Premium
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Upgrade your{" "}
              <span className="gradient-text-warm">trip experience</span>
            </h2>
            <p className="mt-4 text-white/55 text-lg leading-relaxed">
              WayWise Plus unlocks everything — unlimited AI plans, exclusive deals, and a
              concierge-like experience for the traveler who wants nothing but the best.
            </p>
          </motion.div>

          {/* Perks list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
          >
            {perks.map((perk, i) => (
              <motion.div
                key={perk}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="flex items-center gap-3"
              >
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-sm text-white/75">{perk}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Pricing cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex gap-3"
          >
            <div className="flex-1 glass border border-white/[0.07] rounded-2xl p-4 text-center">
              <p className="text-xs text-white/50 mb-1">Free</p>
              <p className="text-2xl font-black text-white">$0</p>
              <p className="text-xs text-white/40 mt-1">3 AI itineraries / month</p>
            </div>
            <div className="flex-1 rounded-2xl p-4 text-center relative overflow-hidden bg-gradient-to-br from-violet-600/30 to-pink-600/30 border border-violet-500/30 shadow-lg shadow-violet-500/10">
              <div className="absolute top-0 right-0 bg-gradient-to-bl from-amber-400 to-orange-500 text-[10px] font-bold text-black px-2 py-0.5 rounded-bl-xl">
                BEST
              </div>
              <p className="text-xs text-violet-300 mb-1">Plus</p>
              <p className="text-2xl font-black text-white">$9.99</p>
              <p className="text-xs text-white/50 mt-1">Unlimited everything</p>
            </div>
          </motion.div>

          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            href="/coming-soon"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 font-semibold text-black shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105 transition-all duration-300 w-full sm:w-auto"
          >
            👑 Try Premium Free — 14 days
          </motion.a>
        </div>
      </div>
    </section>
  );
}
