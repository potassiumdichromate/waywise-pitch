"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Swipe destinations",
    description:
      "Browse curated travel cards. Swipe right on places that spark joy. WayWise learns your travel style in real time.",
    image: "/assets/swipe.png",
    accent: "from-violet-500 to-purple-500",
    glow: "shadow-violet-500/20",
    tag: "Tinder-style",
  },
  {
    number: "02",
    title: "AI builds your trip",
    description:
      "Our AI crafts a full itinerary — day-wise plans, budget breakdowns, hidden gems, and the best times to visit.",
    image: "/assets/itinerary.png",
    accent: "from-blue-500 to-cyan-500",
    glow: "shadow-blue-500/20",
    tag: "Powered by AI",
  },
  {
    number: "03",
    title: "Book & experience",
    description:
      "Book hotels, transfers, and activities in one place. Then go live your best life — no stress, all vibe.",
    image: "/assets/explore.png",
    accent: "from-pink-500 to-rose-500",
    glow: "shadow-pink-500/20",
    tag: "Seamless booking",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-violet-500/30 text-sm text-violet-300 mb-5">
            The WayWise Core Loop
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Three steps to your{" "}
            <span className="gradient-text">dream trip</span>
          </h2>
          <p className="mt-4 text-white/50 text-lg max-w-xl mx-auto">
            From discovery to booking — all in one flow, designed for the way you actually travel.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="flex flex-col gap-12 lg:gap-24">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.15 }}
              className={`flex flex-col ${
                i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-10 lg:gap-20`}
            >
              {/* Text side */}
              <div className="flex-1 flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <div className="step-ring w-12 h-12 flex-shrink-0">
                    <div className="step-ring-inner w-full h-full">
                      <span className="text-sm font-bold gradient-text">{step.number}</span>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${step.accent} bg-opacity-20 text-white/70 glass border border-white/10`}
                  >
                    {step.tag}
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-extrabold leading-tight">
                  {step.title}
                </h3>
                <p className="text-white/55 text-lg leading-relaxed">{step.description}</p>

                <div className="flex items-center gap-2 mt-2">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${step.accent} flex items-center justify-center shadow-lg ${step.glow}`}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2.5 7.5L5.5 10.5L11.5 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-sm text-white/50">Takes less than 60 seconds</span>
                </div>
              </div>

              {/* Phone side */}
              <div className="flex-1 flex justify-center">
                <motion.div
                  whileHover={{ scale: 1.03, rotate: i % 2 === 0 ? 2 : -2 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="relative w-56 md:w-64 float-slow"
                >
                  {/* Glow */}
                  <div
                    className={`absolute -inset-6 rounded-full bg-gradient-to-br ${step.accent} opacity-20 blur-3xl`}
                  />
                  {/* Phone */}
                  <div className="relative rounded-[40px] overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
                    <Image
                      src={step.image}
                      alt={step.title}
                      width={280}
                      height={600}
                      className="w-full object-cover"
                    />
                  </div>
                  {/* Step number watermark */}
                  <div
                    className={`absolute -bottom-4 -right-4 w-14 h-14 rounded-2xl bg-gradient-to-br ${step.accent} shadow-lg flex items-center justify-center`}
                  >
                    <span className="text-2xl font-black text-white/90">{parseInt(step.number)}</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
