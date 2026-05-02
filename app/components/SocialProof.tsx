"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "50K+", label: "Happy Travelers", icon: "✈️" },
  { value: "4.8★", label: "App Store Rating", icon: "⭐" },
  { value: "120+", label: "Countries Covered", icon: "🌍" },
  { value: "8sec", label: "Avg. Itinerary Build", icon: "⚡" },
];

const testimonials = [
  {
    text: "Planned my entire Bali trip in minutes. The AI suggestions were actually insane.",
    name: "Sofia R.",
    tag: "Solo traveler",
    emoji: "👩",
  },
  {
    text: "I matched with two travel buddies and we did Japan together. Life-changing app.",
    name: "Mia K.",
    tag: "Adventure seeker",
    emoji: "🧑‍🦱",
  },
  {
    text: "Finally a travel app that gets my aesthetic. The itinerary was chef's kiss 💅",
    name: "Zara N.",
    tag: "Lifestyle traveler",
    emoji: "👩‍🦰",
  },
];

export default function SocialProof() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-20 overflow-hidden">
      {/* Subtle separator glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-violet-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass border border-white/[0.07] rounded-2xl p-5 text-center hover:border-violet-500/30 transition-colors group"
            >
              <span className="text-2xl mb-2 block">{stat.icon}</span>
              <p className="text-3xl font-extrabold gradient-text">{stat.value}</p>
              <p className="text-sm text-white/50 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-sm text-white/40 uppercase tracking-widest mb-8"
        >
          Loved by travelers worldwide
        </motion.p>

        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="glass border border-white/[0.07] rounded-2xl p-6 hover:border-violet-500/20 transition-all hover:-translate-y-1 duration-300"
            >
              <div className="flex items-center gap-1 text-amber-400 text-sm mb-4">
                {"★★★★★"}
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-5">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center text-lg">
                  {t.emoji}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-white/40">{t.tag}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Press logos (as pill badges) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-3"
        >
          <p className="text-sm text-white/30 mr-2">Featured in</p>
          {["TechCrunch", "Product Hunt", "Forbes Travel", "Condé Nast"].map(
            (press) => (
              <span
                key={press}
                className="px-4 py-1.5 rounded-full glass border border-white/[0.07] text-sm text-white/50"
              >
                {press}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
