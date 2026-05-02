"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useEffect } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number], delay: i * 0.12 },
  }),
};

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const rotateX = useTransform(springY, [-300, 300], [6, -6]);
  const rotateY = useTransform(springX, [-300, 300], [-6, 6]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set(e.clientX - rect.left - rect.width / 2);
      mouseY.set(e.clientY - rect.top - rect.height / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="blob-animate absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-violet-600/20 blur-[100px]" />
        <div className="blob-animate-delay absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full bg-pink-500/15 blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-[80px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 w-full grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left — copy */}
        <div className="flex flex-col gap-6 z-10">
          {/* Badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="inline-flex w-fit items-center gap-2 px-4 py-1.5 rounded-full glass border border-violet-500/30 text-sm text-violet-300 shimmer"
          >
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            Now in Early Access · 50,000+ travelers
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight"
          >
            Plan your next{" "}
            <span className="gradient-text">trip in 60 seconds</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-lg md:text-xl text-white/55 leading-relaxed max-w-xl"
          >
            Swipe places you love. Let AI build your perfect itinerary — with
            day plans, budgets, hidden gems & travel buddies.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-4 mt-2"
          >
            <a
              href="/coming-soon"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 font-semibold text-white shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105 transition-all duration-300"
            >
              Start Exploring
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-px">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full glass border border-white/10 font-medium text-white/80 hover:text-white hover:border-white/20 transition-all duration-300"
            >
              <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                  <path d="M2 1.5L8.5 6L2 10.5V1.5Z" fill="white" />
                </svg>
              </div>
              Watch Demo
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex items-center gap-5 mt-2"
          >
            <div className="flex -space-x-2">
              {["🧑‍🦱", "👩", "🧔", "👩‍🦰", "🧑"].map((emoji, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full glass border border-white/15 flex items-center justify-center text-sm"
                >
                  {emoji}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-400 text-sm">
                {"★★★★★".split("").map((s, i) => (
                  <span key={i}>{s}</span>
                ))}
                <span className="text-white/60 ml-1">4.8</span>
              </div>
              <p className="text-xs text-white/40 mt-0.5">50k+ happy travelers</p>
            </div>
          </motion.div>
        </div>

        {/* Right — phone mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
          className="relative flex justify-center items-center z-10"
        >
          {/* Glow behind phone */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-72 h-72 rounded-full bg-violet-500/30 blur-[80px]" />
          </div>

          <motion.div
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className="relative float-animate"
          >
            {/* Phone shell */}
            <div className="relative w-[260px] md:w-[300px] lg:w-[320px]">
              {/* Outer glow ring */}
              <div className="absolute -inset-3 rounded-[52px] bg-gradient-to-br from-violet-500/30 via-pink-500/20 to-blue-500/20 blur-xl" />

              {/* Phone frame */}
              <div className="relative rounded-[44px] overflow-hidden border border-white/10 shadow-2xl shadow-black/60 phone-shine">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-2xl z-10 flex items-center justify-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                </div>

                <Image
                  src="/assets/swipe.png"
                  alt="WayWise swipe interface"
                  width={320}
                  height={680}
                  className="w-full object-cover"
                  priority
                />
              </div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -left-12 top-20 glass border border-white/10 rounded-2xl px-3.5 py-2.5 shadow-xl"
              >
                <p className="text-xs text-white/50">AI planned</p>
                <p className="text-sm font-bold text-white mt-0.5">Bali in 3 days ✨</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute -right-10 bottom-32 glass border border-white/10 rounded-2xl px-3.5 py-2.5 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">🗺️</span>
                  <div>
                    <p className="text-xs text-white/50">Perfect match</p>
                    <p className="text-sm font-bold text-white">92% vibe ⚡</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.5 }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass border border-white/10 rounded-full px-5 py-2 shadow-xl whitespace-nowrap"
              >
                <p className="text-sm font-semibold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Built your itinerary in 8s
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 rounded-full bg-white/50"
          />
        </div>
      </motion.div>
    </section>
  );
}
