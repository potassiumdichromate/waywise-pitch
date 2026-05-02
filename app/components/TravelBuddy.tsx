"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const profiles = [
  { emoji: "👩", name: "Aisha", match: 94, vibe: "Adventure" },
  { emoji: "🧑", name: "Marco", match: 89, vibe: "Culture" },
  { emoji: "👩‍🦰", name: "Priya", match: 97, vibe: "Aesthetic" },
];

export default function TravelBuddy() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-pink-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — copy */}
        <div className="flex flex-col gap-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass border border-pink-500/30 text-sm text-pink-300 mb-5">
              💞 Travel Buddy Matching
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Find people traveling{" "}
              <span className="gradient-text-warm">your vibe</span>
            </h2>
            <p className="mt-4 text-white/55 text-lg leading-relaxed">
              WayWise connects you with like-minded travelers headed to the same places.
              Match by travel style, destination, and dates — not just photos.
            </p>
          </motion.div>

          {/* Feature points */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-3"
          >
            {[
              { icon: "🎯", text: "Match % based on travel DNA" },
              { icon: "👥", text: "Solo or group trip options" },
              { icon: "🔒", text: "Verified traveler profiles" },
              { icon: "💬", text: "Chat before you commit" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full glass border border-white/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">{item.icon}</span>
                </div>
                <span className="text-white/70 text-sm">{item.text}</span>
              </div>
            ))}
          </motion.div>

          {/* Match preview cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex gap-3 flex-wrap"
          >
            {profiles.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
                className="glass border border-white/[0.08] rounded-2xl px-4 py-3 flex items-center gap-3 hover:border-pink-500/30 transition-all hover:-translate-y-0.5 duration-300"
              >
                <div className="w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center text-lg">
                  {p.emoji}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{p.name}</p>
                  <div className="flex items-center gap-1">
                    <div className="w-16 h-1 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-pink-500 to-violet-500"
                        style={{ width: `${p.match}%` }}
                      />
                    </div>
                    <span className="text-xs text-pink-400 font-bold">{p.match}%</span>
                  </div>
                  <p className="text-xs text-white/40">{p.vibe}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right — phone */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative w-60 md:w-72">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-pink-500/20 to-violet-500/20 blur-3xl" />
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="relative float-slow"
            >
              <div className="rounded-[44px] overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
                <Image
                  src="/assets/travel_buddies.png"
                  alt="Travel Buddies"
                  width={300}
                  height={640}
                  className="w-full object-cover"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8 }}
                className="absolute -top-3 -right-8 glass border border-pink-500/30 rounded-2xl px-3.5 py-2.5 shadow-xl"
              >
                <p className="text-xs text-pink-400 font-semibold">Top match 🔥</p>
                <p className="text-sm font-bold text-white">97% travel twin</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.0 }}
                className="absolute -bottom-3 -left-8 glass border border-violet-500/30 rounded-2xl px-3.5 py-2.5 shadow-xl"
              >
                <p className="text-xs text-white/50">Traveling to</p>
                <p className="text-sm font-bold text-white">Tokyo · May 12–18 🗾</p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
