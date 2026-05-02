"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const features = [
  {
    icon: "🗓️",
    title: "Day-wise plans",
    desc: "Fully structured itinerary for every day of your trip.",
  },
  {
    icon: "💰",
    title: "Budget estimation",
    desc: "Real-time cost breakdowns per activity and category.",
  },
  {
    icon: "💎",
    title: "Hidden gems",
    desc: "Off-the-beaten-path spots your friends haven't posted yet.",
  },
  {
    icon: "⏱️",
    title: "Smart scheduling",
    desc: "Optimized timings, travel gaps & local tips included.",
  },
];

export default function AIItinerary() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — phone */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex justify-center order-2 lg:order-1"
        >
          <div className="relative">
            {/* Orbital rings */}
            <div className="absolute -inset-8 rounded-full border border-violet-500/10" />
            <div className="absolute -inset-16 rounded-full border border-pink-500/[0.07]" />

            {/* Glow */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-violet-500/20 to-blue-500/20 blur-3xl" />

            {/* Phone */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="relative w-60 md:w-72 float-animate"
            >
              <div className="rounded-[44px] overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
                <Image
                  src="/assets/itinerary.png"
                  alt="AI Itinerary"
                  width={300}
                  height={640}
                  className="w-full object-cover"
                />
              </div>

              {/* Floating AI badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7, type: "spring" }}
                className="absolute -top-4 -right-10 glass border border-violet-500/30 rounded-2xl px-4 py-2.5 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-xs">
                    ✨
                  </div>
                  <div>
                    <p className="text-xs text-white/50">AI generated</p>
                    <p className="text-sm font-bold text-white">in 8 seconds</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.9, type: "spring" }}
                className="absolute -bottom-2 -left-12 glass border border-blue-500/30 rounded-2xl px-4 py-2.5 shadow-xl"
              >
                <p className="text-xs text-white/50">Budget estimate</p>
                <p className="text-sm font-bold text-white">$1,240 for 5 days 💸</p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right — copy */}
        <div className="flex flex-col gap-7 order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass border border-blue-500/30 text-sm text-blue-300 mb-5">
              ✨ AI-Powered Planning
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Your trip,{" "}
              <span className="gradient-text">intelligently designed</span>
            </h2>
            <p className="mt-4 text-white/55 text-lg leading-relaxed">
              WayWise AI doesn't just suggest places — it crafts a complete, personalized travel
              experience based on your swipes, budget, and travel style.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="glass border border-white/[0.07] rounded-2xl p-5 hover:border-violet-500/25 transition-all hover:-translate-y-0.5 duration-300 group"
              >
                <span className="text-2xl mb-3 block">{f.icon}</span>
                <h4 className="font-bold text-white mb-1">{f.title}</h4>
                <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
          >
            <a
              href="/coming-soon"
              className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300 transition-colors"
            >
              Try AI planning free
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
