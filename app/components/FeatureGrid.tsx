"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const features = [
  {
    image: "/assets/search.png",
    title: "Smart Search",
    desc: "Find destinations, hotels & experiences with AI-powered search.",
    accent: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/20",
  },
  {
    image: "/assets/saved.png",
    title: "Save & Collect",
    desc: "Build your bucket list of dream destinations and activities.",
    accent: "from-pink-500/20 to-rose-500/20",
    border: "border-pink-500/20",
  },
  {
    image: "/assets/notifications.png",
    title: "Smart Alerts",
    desc: "Price drops, availability changes & travel tips — delivered instantly.",
    accent: "from-violet-500/20 to-purple-500/20",
    border: "border-violet-500/20",
  },
  {
    image: "/assets/deals.png",
    title: "Exclusive Deals",
    desc: "Member-only discounts on flights, stays and experiences worldwide.",
    accent: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/20",
  },
  {
    image: "/assets/profile.png",
    title: "Travel Profile",
    desc: "Your travel DNA — style, preferences, and all your trips in one place.",
    accent: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/20",
  },
  {
    image: "/assets/settings.png",
    title: "Full Control",
    desc: "Customize your experience exactly how you like it.",
    accent: "from-slate-500/20 to-gray-500/20",
    border: "border-slate-500/20",
  },
];

export default function FeatureGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-white/10 text-sm text-white/60 mb-5">
            Everything you need
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            All the tools for the{" "}
            <span className="gradient-text">modern traveler</span>
          </h2>
          <p className="mt-4 text-white/50 text-lg max-w-xl mx-auto">
            WayWise packs a full travel ecosystem into a single, beautiful app.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group glass border ${feat.border} rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-300 hover:shadow-xl`}
            >
              {/* Mini phone preview */}
              <div className={`bg-gradient-to-br ${feat.accent} p-6 flex justify-center`}>
                <div className="relative w-28 h-56 rounded-[28px] overflow-hidden border border-white/10 shadow-xl">
                  <Image
                    src={feat.image}
                    alt={feat.title}
                    width={120}
                    height={260}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="p-5">
                <h3 className="font-bold text-white text-base mb-1.5">{feat.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{feat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
