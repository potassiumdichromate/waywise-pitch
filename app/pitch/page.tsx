"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";

/* ─── helpers ─────────────────────────────────────────── */
function useSection(id: string) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.15"] });
  return { ref, progress: scrollYProgress };
}

function FadeIn({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
}) {
  const map = { up: { y: 30 }, left: { x: -30 }, right: { x: 30 }, none: {} };
  return (
    <motion.div
      initial={{ opacity: 0, ...map[direction] }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Phone({
  src,
  alt,
  className = "",
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, type: "spring", stiffness: 80 }}
      whileHover={{ scale: 1.04, rotate: 1 }}
      className={`relative ${className}`}
    >
      <div className="rounded-[36px] overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
        <Image src={src} alt={alt} width={280} height={600} className="w-full object-cover" />
      </div>
    </motion.div>
  );
}

function SlideTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block px-3 py-1 rounded-full glass border border-white/10 text-xs text-white/50 uppercase tracking-widest mb-4">
      {children}
    </span>
  );
}

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="step-ring w-9 h-9 flex-shrink-0">
        <span className="step-ring-inner w-full h-full text-xs font-bold gradient-text">{n}</span>
      </span>
      <span className="text-xs text-white/40 uppercase tracking-widest">{label}</span>
    </div>
  );
}

/* slide nav dots */
const SLIDES = [
  "Cover", "Problem", "Solution", "Core Loop", "Product", "AI Engine",
  "AI Why", "Market", "Revenue", "GTM", "Opportunity", "Competition",
  "Moat", "Roadmap", "Vision", "CTA",
];

/* ─── page ─────────────────────────────────────────────── */
export default function PitchDeck() {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll("[data-slide]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(Number((e.target as HTMLElement).dataset.slide));
          }
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative bg-[#0B0F1A] text-white">
      {/* ── Slide nav dots (desktop) ── */}
      <div className="fixed right-5 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-2.5">
        {SLIDES.map((label, i) => (
          <button
            key={label}
            onClick={() =>
              document.querySelector(`[data-slide="${i}"]`)?.scrollIntoView({ behavior: "smooth" })
            }
            title={label}
            className="group flex items-center gap-2 justify-end"
          >
            <span className="text-[10px] text-white/0 group-hover:text-white/50 transition-all duration-200 whitespace-nowrap">
              {label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active === i
                  ? "w-2.5 h-2.5 bg-gradient-to-br from-violet-400 to-pink-400 shadow-lg shadow-violet-500/50"
                  : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          </button>
        ))}
      </div>

      {/* ── Back link ── */}
      <div className="fixed top-5 left-5 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/[0.08] text-sm text-white/50 hover:text-white transition-all"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          Home
        </Link>
      </div>

      {/* ════════════════════════════════════════════════════════
          0 · COVER
      ════════════════════════════════════════════════════════ */}
      <section
        data-slide="0"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 text-center"
      >
        {/* bg */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob-animate absolute -top-60 -left-60 w-[700px] h-[700px] rounded-full bg-violet-600/25 blur-[130px]" />
          <div className="blob-animate-delay absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-pink-500/20 blur-[110px]" />
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        </div>

        {/* phone strip */}
        <div className="absolute inset-0 flex items-end justify-center gap-4 pb-0 pointer-events-none overflow-hidden">
          {[
            { src: "/assets/swipe.png", rotate: "-8deg", y: "60px", opacity: 0.25 },
            { src: "/assets/itinerary.png", rotate: "-3deg", y: "40px", opacity: 0.35 },
            { src: "/assets/explore.png", rotate: "0deg", y: "20px", opacity: 0.45 },
            { src: "/assets/travel_buddies.png", rotate: "3deg", y: "40px", opacity: 0.35 },
            { src: "/assets/chat.png", rotate: "8deg", y: "60px", opacity: 0.25 },
          ].map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: p.opacity, y: parseInt(p.y) }}
              transition={{ duration: 1.2, delay: 0.4 + i * 0.1, ease: "easeOut" }}
              style={{ transform: `rotate(${p.rotate})` }}
              className="w-28 md:w-36 flex-shrink-0"
            >
              <div className="rounded-[28px] overflow-hidden border border-white/10">
                <Image src={p.src} alt="" width={160} height={340} className="w-full object-cover" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative z-10">
          <FadeIn delay={0.1}>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="bg-white rounded-2xl p-2 shadow-2xl shadow-violet-500/30">
                <Image
                  src="/assets/logoonlyimage.png"
                  alt="WayWise icon"
                  width={64}
                  height={64}
                  className="w-16 h-16 object-contain"
                  priority
                />
              </div>
              <span className="text-4xl font-black tracking-tight gradient-text">WayWise</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-violet-500/30 text-sm text-violet-300 mb-7 shimmer">
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
              Investor Pitch Deck · 2026
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <h1 className="text-6xl md:text-8xl font-black leading-[1.0] tracking-tight mb-5">
              The Future of<br />
              <span className="gradient-text">Travel Planning</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.45}>
            <p className="text-white/50 text-xl max-w-xl mx-auto mb-10">
              Swipe → AI Itinerary → Travel → Match<br />
              <span className="text-white/30 text-base">Not packages. Playbooks.</span>
            </p>
          </FadeIn>

          <FadeIn delay={0.55} className="flex flex-wrap justify-center gap-4">
            <a href="/coming-soon" className="px-7 py-3.5 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 font-semibold shadow-xl shadow-violet-500/30 hover:scale-105 transition-all duration-300">
              Get Early Access
            </a>
            <button
              onClick={() => document.querySelector('[data-slide="1"]')?.scrollIntoView({ behavior: "smooth" })}
              className="px-7 py-3.5 rounded-full glass border border-white/10 font-medium text-white/80 hover:text-white hover:border-white/20 transition-all"
            >
              View Deck ↓
            </button>
          </FadeIn>
        </div>

        {/* slide counter */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-white/20">
          01 / {SLIDES.length.toString().padStart(2, "0")}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          1 · PROBLEM
      ════════════════════════════════════════════════════════ */}
      <section data-slide="1" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/8 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <SectionLabel n="01" label="The Problem" />
              <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
                Travel planning is{" "}
                <span className="text-red-400">broken</span>
              </h2>
              <p className="text-white/55 text-lg mb-10 leading-relaxed">
                Gen Z doesn't search — they scroll. But every travel tool was built for search.
                The result: paralysis, generic trips, and wasted hours.
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 gap-3">
              {[
                { icon: "🗂️", text: "Too many tabs — Google, blogs, Reels, maps" },
                { icon: "🤖", text: "Generic itineraries that don't match your vibe" },
                { icon: "⏰", text: "Hours of decision fatigue before booking anything" },
                { icon: "🧍", text: "Solo travelers can't find compatible companions" },
                { icon: "📵", text: "Gen Z explores by vibe — not by planning" },
              ].map((item, i) => (
                <FadeIn key={item.text} delay={0.1 + i * 0.08}>
                  <div className="flex items-start gap-4 glass border border-red-500/10 rounded-2xl p-4 hover:border-red-500/25 transition-colors">
                    <span className="text-xl flex-shrink-0">{item.icon}</span>
                    <p className="text-white/70 text-sm leading-relaxed">{item.text}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* phones showing the chaos */}
          <FadeIn direction="right" className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-6 bg-red-500/10 blur-3xl rounded-full" />
              <div className="flex gap-4 items-end">
                <Phone src="/assets/preference.png" alt="Preference" className="w-36 md:w-44" delay={0.2} />
                <Phone src="/assets/onboarding.png" alt="Onboarding" className="w-36 md:w-44 mb-8" delay={0.35} />
              </div>
              {/* stat badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, type: "spring" }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass border border-red-500/30 rounded-2xl px-5 py-3 text-center whitespace-nowrap"
              >
                <p className="text-2xl font-black text-red-400">4+ hours</p>
                <p className="text-xs text-white/40">avg. trip planning time</p>
              </motion.div>
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="02" />
      </section>

      {/* ════════════════════════════════════════════════════════
          2 · SOLUTION
      ════════════════════════════════════════════════════════ */}
      <section data-slide="2" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-violet-600/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full">
          <FadeIn className="text-center mb-16">
            <SectionLabelCenter n="02" label="The Solution" />
            <h2 className="text-5xl md:text-7xl font-black leading-tight">
              Meet <span className="gradient-text">WayWise</span>
            </h2>
            <p className="text-white/50 text-xl mt-4 max-w-2xl mx-auto">
              Swipe-based AI travel planning. React, don't research.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: "👆",
                before: "Instead of searching",
                after: "You react (swipe)",
                accent: "from-violet-500 to-purple-500",
                glow: "shadow-violet-500/20",
              },
              {
                icon: "✨",
                before: "Instead of planning",
                after: "AI builds your trip",
                accent: "from-blue-500 to-cyan-500",
                glow: "shadow-blue-500/20",
              },
              {
                icon: "💞",
                before: "Instead of solo travel",
                after: "Match with travelers",
                accent: "from-pink-500 to-rose-500",
                glow: "shadow-pink-500/20",
              },
            ].map((item, i) => (
              <FadeIn key={item.after} delay={i * 0.12}>
                <div className={`glass border border-white/[0.07] rounded-3xl p-7 hover:shadow-xl ${item.glow} transition-all duration-300 hover:-translate-y-1`}>
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.accent} flex items-center justify-center text-2xl mb-5 shadow-lg`}>
                    {item.icon}
                  </div>
                  <p className="text-sm text-white/35 mb-2 line-through">{item.before}</p>
                  <p className="text-xl font-bold text-white">{item.after}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* 5-phone row */}
          <FadeIn>
            <div className="flex justify-center gap-3 md:gap-5 overflow-x-auto pb-4">
              {[
                { src: "/assets/swipe.png", label: "Swipe" },
                { src: "/assets/preference.png", label: "Preferences" },
                { src: "/assets/itinerary.png", label: "AI Plan" },
                { src: "/assets/booking.png", label: "Book" },
                { src: "/assets/travel_buddies.png", label: "Match" },
              ].map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex flex-col items-center gap-3 flex-shrink-0"
                >
                  <div className="w-28 md:w-36 rounded-[28px] overflow-hidden border border-white/10 shadow-xl">
                    <Image src={p.src} alt={p.label} width={160} height={340} className="w-full object-cover" />
                  </div>
                  <span className="text-xs text-white/40">{p.label}</span>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="03" />
      </section>

      {/* ════════════════════════════════════════════════════════
          3 · CORE LOOP
      ════════════════════════════════════════════════════════ */}
      <section data-slide="3" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full">
          <FadeIn className="mb-16">
            <SectionLabel n="03" label="Core Loop" />
            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              Planning in{" "}
              <span className="gradient-text">60 seconds</span>
            </h2>
            <p className="text-white/50 text-lg mt-3 max-w-xl">
              5 steps. From zero to full itinerary — faster than finding a good Instagram reel.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-5 gap-4 mb-16">
            {[
              { step: "01", icon: "📍", title: "Select Destination", img: "/assets/explore.png" },
              { step: "02", icon: "👆", title: "Swipe Places", img: "/assets/swipe.png" },
              { step: "03", icon: "🧠", title: "AI Learns You", img: "/assets/preference.png" },
              { step: "04", icon: "✨", title: "Get Itinerary", img: "/assets/itinerary.png" },
              { step: "05", icon: "🚀", title: "Book & Travel", img: "/assets/booking.png" },
            ].map((s, i) => (
              <FadeIn key={s.step} delay={i * 0.1}>
                <div className="glass border border-white/[0.07] rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300 group">
                  <div className="p-3 bg-gradient-to-b from-white/[0.04] to-transparent">
                    <div className="w-full rounded-[20px] overflow-hidden">
                      <Image src={s.img} alt={s.title} width={180} height={360} className="w-full object-cover" />
                    </div>
                  </div>
                  <div className="px-4 pb-4">
                    <span className="text-xs text-white/30 font-mono">{s.step}</span>
                    <p className="text-sm font-bold text-white mt-0.5">{s.icon} {s.title}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="glass border border-emerald-500/20 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-2xl flex-shrink-0">⚡</div>
              <div>
                <p className="font-bold text-white">Planning reduced from hours → seconds</p>
                <p className="text-sm text-white/50 mt-0.5">Average itinerary generation time: <span className="text-emerald-400 font-semibold">8 seconds</span></p>
              </div>
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="04" />
      </section>

      {/* ════════════════════════════════════════════════════════
          4 · PRODUCT EXPERIENCE
      ════════════════════════════════════════════════════════ */}
      <section data-slide="4" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-500/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <SectionLabel n="04" label="Product Experience" />
              <h2 className="text-5xl md:text-6xl font-black leading-tight mb-5">
                Built for <span className="gradient-text-warm">Gen Z</span><br />not old travel UX
              </h2>
              <p className="text-white/55 text-lg leading-relaxed mb-8">
                Every interaction is swipe-first, AI-powered, and socially connected.
                No forms. No overwhelm. Just vibes → trips.
              </p>
            </FadeIn>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: "👆", label: "Tinder-style swipe", desc: "Swipe destinations you love" },
                { icon: "🤖", label: "AI itineraries", desc: "Personalized in seconds" },
                { icon: "💰", label: "Budget estimator", desc: "Real-time cost breakdown" },
                { icon: "💞", label: "Buddy matching", desc: "Find your travel twin" },
                { icon: "🏨", label: "In-app booking", desc: "Hotels, tours, transfers" },
                { icon: "💬", label: "Group planning", desc: "Co-build trips together" },
              ].map((f, i) => (
                <FadeIn key={f.label} delay={0.1 + i * 0.07}>
                  <div className="glass border border-white/[0.07] rounded-2xl p-4 hover:border-violet-500/25 transition-all hover:-translate-y-0.5 duration-300">
                    <span className="text-xl mb-2 block">{f.icon}</span>
                    <p className="font-semibold text-white text-sm">{f.label}</p>
                    <p className="text-xs text-white/45 mt-0.5">{f.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* 3-phone showcase */}
          <FadeIn direction="right" className="flex justify-center">
            <div className="relative flex items-end gap-4">
              <div className="absolute -inset-8 bg-gradient-to-br from-violet-500/15 to-pink-500/10 blur-3xl rounded-full pointer-events-none" />
              <Phone src="/assets/swipe.png" alt="Swipe" className="w-32 md:w-36 mb-8" delay={0.2} />
              <Phone src="/assets/all_itinerary.png" alt="All Itinerary" className="w-32 md:w-40" delay={0.35} />
              <Phone src="/assets/travel_buddies.png" alt="Buddies" className="w-32 md:w-36 mb-6" delay={0.5} />
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="05" />
      </section>

      {/* ════════════════════════════════════════════════════════
          5 · AI ENGINE
      ════════════════════════════════════════════════════════ */}
      <section data-slide="5" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-blue-600/12 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full">
          <FadeIn className="mb-14 text-center">
            <SectionLabelCenter n="05" label="AI Engine" />
            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              Not a chatbot.<br />A <span className="gradient-text">travel decision engine</span>
            </h2>
          </FadeIn>

          <div className="grid lg:grid-cols-3 gap-6 mb-10">
            {[
              {
                phase: "Input",
                icon: "📥",
                color: "from-blue-500 to-cyan-500",
                border: "border-blue-500/20",
                items: ["User onboarding preferences", "Swipe behavior (implicit signals)", "Destination dataset"],
              },
              {
                phase: "Processing",
                icon: "⚙️",
                color: "from-violet-500 to-purple-500",
                border: "border-violet-500/20",
                items: ["Preference scoring model", "Place clustering (vibes, activities)", "Route optimization", "Budget estimation"],
              },
              {
                phase: "Output",
                icon: "📤",
                color: "from-pink-500 to-rose-500",
                border: "border-pink-500/20",
                items: ["Day-wise itinerary", "Smart travel routes", "Experience recommendations"],
              },
            ].map((col, i) => (
              <FadeIn key={col.phase} delay={i * 0.15}>
                <div className={`glass border ${col.border} rounded-3xl p-6 h-full`}>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${col.color} flex items-center justify-center text-lg mb-4 shadow-lg`}>
                    {col.icon}
                  </div>
                  <h3 className={`text-lg font-bold mb-4 bg-gradient-to-br ${col.color} bg-clip-text text-transparent`}>
                    {col.phase}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {col.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/30 mt-1.5 flex-shrink-0" />
                        <span className="text-sm text-white/65 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* AI screens */}
          <FadeIn>
            <div className="flex justify-center gap-4 overflow-x-auto pb-4">
              {[
                { src: "/assets/itinerary.png", label: "AI Itinerary" },
                { src: "/assets/detailed_itinerary.png", label: "Detailed Plan" },
                { src: "/assets/trip_details.png", label: "Trip Details" },
                { src: "/assets/my_trips.png", label: "My Trips" },
              ].map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center gap-2 flex-shrink-0"
                >
                  <div className="w-28 md:w-36 rounded-[24px] overflow-hidden border border-white/10 shadow-xl">
                    <Image src={p.src} alt={p.label} width={160} height={340} className="w-full object-cover" />
                  </div>
                  <span className="text-xs text-white/40">{p.label}</span>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="06" />
      </section>

      {/* ════════════════════════════════════════════════════════
          6 · WHY AI IS CRITICAL
      ════════════════════════════════════════════════════════ */}
      <section data-slide="6" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-600/8 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <SectionLabel n="06" label="Why AI is Critical" />
              <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
                AI makes WayWise{" "}
                <span className="gradient-text">defensible</span>
              </h2>
            </FadeIn>

            <div className="flex flex-col gap-4">
              <FadeIn delay={0.1}>
                <div className="glass border border-red-500/20 rounded-2xl p-5">
                  <p className="text-sm text-red-400 font-semibold mb-3">❌ Without AI</p>
                  <div className="flex flex-col gap-2">
                    {["Static itineraries", "No personalization", "No scalability"].map((t) => (
                      <div key={t} className="flex items-center gap-2 text-sm text-white/50">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500/50" />{t}
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="glass border border-emerald-500/20 rounded-2xl p-5">
                  <p className="text-sm text-emerald-400 font-semibold mb-3">✅ With AI</p>
                  <div className="flex flex-col gap-2">
                    {["Infinite itinerary combinations", "Real-time personalization", "Behavior-based recommendations"].map((t) => (
                      <div key={t} className="flex items-center gap-2 text-sm text-white/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />{t}
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="glass border border-violet-500/20 rounded-2xl p-5">
                  <p className="text-sm text-violet-400 font-semibold mb-2">🔮 Future moat</p>
                  <p className="text-sm text-white/60">Every swipe makes WayWise smarter. Behavioral data compounds into a flywheel competitors cannot replicate.</p>
                </div>
              </FadeIn>
            </div>
          </div>

          <FadeIn direction="right" className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-6 bg-violet-500/15 blur-3xl rounded-full" />
              <Phone src="/assets/itinerary.png" alt="AI" className="w-56 md:w-64 float-animate" delay={0.2} />
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, type: "spring" }}
                className="absolute -right-10 top-12 glass border border-violet-500/30 rounded-2xl px-4 py-3"
              >
                <p className="text-xs text-violet-400 font-semibold">AI generated</p>
                <p className="text-sm font-bold text-white">in 8 seconds ✨</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.75, type: "spring" }}
                className="absolute -left-10 bottom-20 glass border border-emerald-500/30 rounded-2xl px-4 py-3"
              >
                <p className="text-xs text-emerald-400 font-semibold">Personalized for you</p>
                <p className="text-sm font-bold text-white">92% match 🎯</p>
              </motion.div>
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="07" />
      </section>

      {/* ════════════════════════════════════════════════════════
          7 · TARGET MARKET
      ════════════════════════════════════════════════════════ */}
      <section data-slide="7" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-amber-600/8 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full">
          <FadeIn className="mb-14 text-center">
            <SectionLabelCenter n="07" label="Target Market" />
            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              Built for the <span className="gradient-text-warm">experience-first</span> generation
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <FadeIn delay={0.1}>
              <div className="glass border border-violet-500/20 rounded-3xl p-7">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center text-xl">🎯</div>
                  <div>
                    <p className="font-bold text-white">Primary Market</p>
                    <p className="text-xs text-white/40">Core audience</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  {[
                    { emoji: "🧑‍🎓", label: "Gen Z travelers", desc: "Age 18–30 | 2.5B globally" },
                    { emoji: "🧍", label: "Solo travelers", desc: "Fastest growing segment" },
                    { emoji: "💸", label: "Budget explorers", desc: "Smart spenders, high intent" },
                    { emoji: "✨", label: "Experience-first users", desc: "Vibe > itinerary" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors">
                      <span className="text-xl">{item.emoji}</span>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.label}</p>
                        <p className="text-xs text-white/40">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="glass border border-pink-500/20 rounded-3xl p-7">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center text-xl">💫</div>
                  <div>
                    <p className="font-bold text-white">Secondary Market</p>
                    <p className="text-xs text-white/40">Growth opportunity</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  {[
                    { emoji: "👥", label: "Group travelers", desc: "Friends, families, couples" },
                    { emoji: "💻", label: "Digital nomads", desc: "Work + travel lifestyle" },
                    { emoji: "🌐", label: "International explorers", desc: "120+ countries covered" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors">
                      <span className="text-xl">{item.emoji}</span>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.label}</p>
                        <p className="text-xs text-white/40">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* user screens */}
          <FadeIn>
            <div className="flex justify-center gap-4 overflow-x-auto pb-4">
              {[
                { src: "/assets/login.png", label: "Login" },
                { src: "/assets/onboarding.png", label: "Onboarding" },
                { src: "/assets/preference.png", label: "Preferences" },
                { src: "/assets/profile.png", label: "Profile" },
              ].map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center gap-2 flex-shrink-0"
                >
                  <div className="w-28 md:w-36 rounded-[24px] overflow-hidden border border-white/10 shadow-xl">
                    <Image src={p.src} alt={p.label} width={160} height={340} className="w-full object-cover" />
                  </div>
                  <span className="text-xs text-white/40">{p.label}</span>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="08" />
      </section>

      {/* ════════════════════════════════════════════════════════
          8 · BUSINESS MODEL
      ════════════════════════════════════════════════════════ */}
      <section data-slide="8" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-emerald-600/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <SectionLabel n="08" label="Business Model" />
              <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
                Multiple <span className="gradient-text">revenue streams</span>
              </h2>
              <p className="text-white/50 text-lg mb-8 leading-relaxed">
                Built on a commission + subscription hybrid — high margin, defensible, and scales with user growth.
              </p>
            </FadeIn>

            <div className="flex flex-col gap-4">
              {[
                {
                  tier: "Core Revenue",
                  icon: "💳",
                  color: "from-emerald-500 to-teal-500",
                  border: "border-emerald-500/25",
                  items: ["Hotels · 3–10% commission", "Experiences · 10–25%", "Flights · 1–3%"],
                },
                {
                  tier: "Premium",
                  icon: "👑",
                  color: "from-amber-400 to-orange-500",
                  border: "border-amber-500/25",
                  items: ["Premium itinerary unlock · ₹199–499", "Travel buddy matching", "Insurance partnerships"],
                },
                {
                  tier: "Future",
                  icon: "🚀",
                  color: "from-violet-500 to-pink-500",
                  border: "border-violet-500/25",
                  items: ["Sponsored destinations", "B2B data insights", "White-label AI engine"],
                },
              ].map((tier, i) => (
                <FadeIn key={tier.tier} delay={0.1 + i * 0.12}>
                  <div className={`glass border ${tier.border} rounded-2xl p-5`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${tier.color} flex items-center justify-center text-sm shadow-lg`}>
                        {tier.icon}
                      </div>
                      <p className={`text-sm font-bold bg-gradient-to-br ${tier.color} bg-clip-text text-transparent`}>{tier.tier}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tier.items.map((item) => (
                        <span key={item} className="text-xs text-white/60 px-3 py-1 rounded-full glass border border-white/[0.07]">{item}</span>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <FadeIn direction="right" className="flex justify-center">
            <div className="relative flex gap-4 items-end">
              <div className="absolute -inset-6 bg-emerald-500/10 blur-3xl rounded-full" />
              <Phone src="/assets/premium.png" alt="Premium" className="w-44 md:w-52" delay={0.2} />
              <Phone src="/assets/deals.png" alt="Deals" className="w-36 md:w-44 mb-6" delay={0.35} />
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="09" />
      </section>

      {/* ════════════════════════════════════════════════════════
          9 · GO-TO-MARKET
      ════════════════════════════════════════════════════════ */}
      <section data-slide="9" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[400px] bg-pink-600/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left" className="flex justify-center order-2 lg:order-1">
            <div className="relative flex gap-4 items-center">
              <div className="absolute -inset-6 bg-pink-500/10 blur-3xl rounded-full" />
              <Phone src="/assets/explore.png" alt="Explore" className="w-36 md:w-44 mb-6" delay={0.2} />
              <Phone src="/assets/search.png" alt="Search" className="w-40 md:w-48" delay={0.35} />
            </div>
          </FadeIn>

          <div className="order-1 lg:order-2">
            <FadeIn>
              <SectionLabel n="09" label="Go-To-Market" />
              <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
                Viral-first <span className="gradient-text-warm">distribution</span>
              </h2>
              <p className="text-white/50 text-lg mb-8 leading-relaxed">
                The "plan trip in 60 sec" hook is inherently shareable. We grow through content-led virality, not ads.
              </p>
            </FadeIn>

            <div className="flex flex-col gap-3">
              {[
                { icon: "🎬", channel: "Instagram Reels", desc: "Travel content that hooks Gen Z — aspirational itinerary reveals" },
                { icon: "🌟", channel: "Influencer Itineraries", desc: "Creator-led trip plans that drive downloads" },
                { icon: "🏫", channel: "Campus Ambassadors", desc: "Student-led growth at top colleges" },
                { icon: "🔁", channel: "Viral Itinerary Sharing", desc: "Every shared trip is a free WayWise ad" },
              ].map((item, i) => (
                <FadeIn key={item.channel} delay={0.1 + i * 0.1}>
                  <div className="flex items-start gap-4 glass border border-white/[0.07] rounded-2xl p-4 hover:border-pink-500/20 transition-colors">
                    <span className="text-2xl flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-white text-sm">{item.channel}</p>
                      <p className="text-xs text-white/50 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
        <SlideCounter n="10" />
      </section>

      {/* ════════════════════════════════════════════════════════
          10 · MARKET OPPORTUNITY
      ════════════════════════════════════════════════════════ */}
      <section data-slide="10" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-violet-600/15 to-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full">
          <FadeIn className="text-center mb-14">
            <SectionLabelCenter n="10" label="Market Opportunity" />
            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              A <span className="gradient-text">$9 Trillion</span> industry<br />ripe for disruption
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { stat: "$9T+", label: "Global travel industry", icon: "🌍", color: "from-violet-500 to-blue-500" },
              { stat: "2.5B", label: "Gen Z travelers globally", icon: "👥", color: "from-pink-500 to-rose-500" },
              { stat: "#1", label: "Fastest growing segment", icon: "📈", color: "from-emerald-500 to-teal-500" },
            ].map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.12}>
                <div className="glass border border-white/[0.07] rounded-3xl p-8 text-center hover:-translate-y-1 transition-all duration-300">
                  <span className="text-4xl mb-4 block">{stat.icon}</span>
                  <p className={`text-5xl font-black bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-2`}>{stat.stat}</p>
                  <p className="text-sm text-white/50">{stat.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <div className="glass border border-white/[0.07] rounded-3xl p-8">
              <p className="text-center text-sm text-white/40 mb-6 uppercase tracking-widest">WayWise sits at the intersection of</p>
              <div className="flex flex-wrap justify-center gap-4">
                {[
                  { icon: "🤖", label: "AI", desc: "Personalized intelligence" },
                  { icon: "🌐", label: "Social", desc: "Buddy matching & sharing" },
                  { icon: "✈️", label: "Travel", desc: "$9T global market" },
                ].map((item, i) => (
                  <div key={item.label} className="flex flex-col items-center gap-2 px-8 py-5 rounded-2xl bg-gradient-to-br from-white/[0.04] to-transparent border border-white/[0.06]">
                    <span className="text-3xl">{item.icon}</span>
                    <p className="font-bold text-white">{item.label}</p>
                    <p className="text-xs text-white/40">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="11" />
      </section>

      {/* ════════════════════════════════════════════════════════
          11 · COMPETITION
      ════════════════════════════════════════════════════════ */}
      <section data-slide="11" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-600/8 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <SectionLabel n="11" label="Competition" />
              <h2 className="text-5xl md:text-6xl font-black leading-tight mb-5">
                No one does <span className="gradient-text">all three</span>
              </h2>
              <p className="text-white/50 text-lg mb-8 leading-relaxed">
                WayWise = <span className="text-white font-semibold">Interaction + Intelligence + Utility</span>.
                Competitors solve one piece. We solve the full journey.
              </p>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="overflow-hidden rounded-2xl glass border border-white/[0.07]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.07]">
                      <th className="text-left px-4 py-3 text-white/40 font-medium">Platform</th>
                      <th className="px-3 py-3 text-white/40 font-medium text-center">AI Plan</th>
                      <th className="px-3 py-3 text-white/40 font-medium text-center">Swipe UX</th>
                      <th className="px-3 py-3 text-white/40 font-medium text-center">Social</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "Google / Maps", ai: false, swipe: false, social: false },
                      { name: "Blogs / YouTube", ai: false, swipe: false, social: false },
                      { name: "Booking.com", ai: false, swipe: false, social: false },
                      { name: "ChatGPT travel", ai: true, swipe: false, social: false },
                      { name: "WayWise ✨", ai: true, swipe: true, social: true, us: true },
                    ].map((row) => (
                      <tr
                        key={row.name}
                        className={`border-b border-white/[0.04] last:border-0 ${row.us ? "bg-violet-500/10" : ""}`}
                      >
                        <td className={`px-4 py-3 font-medium ${row.us ? "text-violet-300" : "text-white/70"}`}>{row.name}</td>
                        {[row.ai, row.swipe, row.social].map((val, i) => (
                          <td key={i} className="px-3 py-3 text-center">
                            {val ? (
                              <span className="inline-block w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center">✓</span>
                            ) : (
                              <span className="inline-block w-5 h-5 rounded-full bg-red-500/10 text-red-400 text-xs flex items-center justify-center">✕</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </FadeIn>
          </div>

          <FadeIn direction="right" className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-6 bg-violet-500/15 blur-3xl rounded-full" />
              <Phone src="/assets/swipe.png" alt="Swipe" className="w-52 md:w-64 float-slow" delay={0.2} />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, type: "spring" }}
                className="absolute -top-4 -right-8 glass border border-violet-500/30 rounded-2xl px-4 py-2.5"
              >
                <p className="text-xs text-violet-400 font-semibold">Only app with</p>
                <p className="text-sm font-bold text-white">All 3 pillars 🏆</p>
              </motion.div>
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="12" />
      </section>

      {/* ════════════════════════════════════════════════════════
          12 · MOAT
      ════════════════════════════════════════════════════════ */}
      <section data-slide="12" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-violet-600/12 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full">
          <FadeIn className="text-center mb-14">
            <SectionLabelCenter n="12" label="Competitive Moat" />
            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              Data + UX = <span className="gradient-text">defensibility</span>
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: "👆", title: "Swipe Behavioral Data", desc: "Every swipe is an implicit preference signal competitors can't buy.", color: "from-violet-500 to-purple-500", border: "border-violet-500/20" },
              { icon: "🧠", title: "AI Preference Model", desc: "A taste graph that gets smarter with every user action.", color: "from-blue-500 to-cyan-500", border: "border-blue-500/20" },
              { icon: "✨", title: "Itinerary Engine", desc: "Proprietary generation pipeline trained on real travel patterns.", color: "from-pink-500 to-rose-500", border: "border-pink-500/20" },
              { icon: "🌐", title: "Network Effects", desc: "Travel buddy matching improves as the user base grows.", color: "from-emerald-500 to-teal-500", border: "border-emerald-500/20" },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className={`glass border ${item.border} rounded-3xl p-6 h-full hover:-translate-y-1 transition-all duration-300`}>
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.5} className="mt-10 flex justify-center">
            <div className="glass border border-white/[0.07] rounded-2xl px-8 py-5 text-center max-w-xl">
              <p className="text-white/70 text-sm leading-relaxed">
                "The more users swipe, the smarter WayWise gets. The smarter it gets, the better the product. The better the product, the more users join."
              </p>
              <p className="text-xs text-violet-400 mt-2 font-semibold">— The WayWise flywheel</p>
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="13" />
      </section>

      {/* ════════════════════════════════════════════════════════
          13 · ROADMAP
      ════════════════════════════════════════════════════════ */}
      <section data-slide="13" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <SectionLabel n="13" label="Product Roadmap" />
              <h2 className="text-5xl md:text-6xl font-black leading-tight mb-10">
                Three phases to <span className="gradient-text">ecosystem</span>
              </h2>
            </FadeIn>

            <div className="flex flex-col gap-1">
              {[
                {
                  phase: "Phase 1",
                  status: "Now",
                  label: "Core MVP",
                  color: "from-violet-500 to-purple-500",
                  border: "border-violet-500/30",
                  badge: "bg-violet-500/20 text-violet-300",
                  items: ["Swipe → AI itinerary", "Basic in-app booking", "User profiles"],
                  screens: ["/assets/swipe.png", "/assets/itinerary.png"],
                },
                {
                  phase: "Phase 2",
                  status: "Q3 2026",
                  label: "Social Layer",
                  color: "from-pink-500 to-rose-500",
                  border: "border-pink-500/20",
                  badge: "bg-pink-500/15 text-pink-300",
                  items: ["Travel buddy matching", "In-app chat", "Group trips"],
                  screens: ["/assets/travel_buddies.png", "/assets/chat.png"],
                },
                {
                  phase: "Phase 3",
                  status: "2027",
                  label: "Full Ecosystem",
                  color: "from-emerald-500 to-teal-500",
                  border: "border-emerald-500/15",
                  badge: "bg-emerald-500/10 text-emerald-400",
                  items: ["Dynamic pricing + deals", "AI trip assistant", "B2B data platform"],
                  screens: ["/assets/deals.png", "/assets/my_trips.png"],
                },
              ].map((phase, i) => (
                <FadeIn key={phase.phase} delay={i * 0.15}>
                  <div className={`glass border ${phase.border} rounded-2xl p-5 hover:border-opacity-50 transition-all`}>
                    <div className="flex items-start gap-4">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${phase.color} flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg text-xs font-bold text-white`}>
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1.5">
                          <p className="font-bold text-white">{phase.label}</p>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full ${phase.badge}`}>{phase.status}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {phase.items.map((item) => (
                            <span key={item} className="text-xs text-white/55 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06]">{item}</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-1.5 flex-shrink-0">
                        {phase.screens.map((src, j) => (
                          <div key={j} className="w-10 h-20 rounded-xl overflow-hidden border border-white/10 opacity-60">
                            <Image src={src} alt="" width={50} height={100} className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <FadeIn direction="right" className="flex justify-center">
            <div className="relative flex gap-3 items-end">
              <div className="absolute -inset-6 bg-blue-500/10 blur-3xl rounded-full" />
              <Phone src="/assets/all_itinerary.png" alt="All Itinerary" className="w-36 md:w-44 mb-6" delay={0.2} />
              <Phone src="/assets/my_trips.png" alt="My Trips" className="w-40 md:w-48" delay={0.35} />
              <Phone src="/assets/trip_details.png" alt="Trip Details" className="w-36 md:w-40 mb-8" delay={0.5} />
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="14" />
      </section>

      {/* ════════════════════════════════════════════════════════
          14 · VISION
      ════════════════════════════════════════════════════════ */}
      <section data-slide="14" className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob-animate absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="blob-animate-delay absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-pink-500/15 blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <SectionLabel n="14" label="The Vision" />
              <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
                The operating system<br />
                for <span className="gradient-text">travel decisions</span>
              </h2>
              <p className="text-white/55 text-lg leading-relaxed mb-8">
                WayWise is not just a travel app. It becomes the single platform through which a generation discovers, plans, books, and socializes their travel life.
              </p>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { icon: "🔍", label: "Discovery" },
                  { icon: "📋", label: "Planning" },
                  { icon: "🏨", label: "Booking" },
                  { icon: "💞", label: "Social" },
                ].map((item) => (
                  <div key={item.label} className="glass border border-white/[0.07] rounded-xl p-4 flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-semibold text-white">{item.label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="glass border border-violet-500/25 rounded-2xl p-5">
                <p className="text-white/80 italic text-lg leading-relaxed">
                  "Travel planning shouldn't feel like work. With WayWise, you don't plan trips — you discover them."
                </p>
              </div>
            </FadeIn>
          </div>

          <FadeIn direction="right" className="flex justify-center">
            <div className="relative flex gap-3 items-center">
              <div className="absolute -inset-8 bg-gradient-to-br from-violet-500/20 to-pink-500/15 blur-3xl rounded-full" />
              <Phone src="/assets/explore.png" alt="Explore" className="w-36 md:w-44 mb-8" delay={0.2} />
              <Phone src="/assets/chat.png" alt="Chat" className="w-40 md:w-48" delay={0.35} />
              <Phone src="/assets/booked.png" alt="Booked" className="w-36 md:w-40 mb-4" delay={0.5} />
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="15" />
      </section>

      {/* ════════════════════════════════════════════════════════
          15 · FINAL CTA
      ════════════════════════════════════════════════════════ */}
      <section data-slide="15" className="relative min-h-screen flex flex-col items-center justify-center py-24 px-6 overflow-hidden text-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-to-br from-violet-600/25 via-pink-600/15 to-blue-600/15 blur-[130px] rounded-full" />
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.15) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
        </div>

        {/* all screens strip */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-10">
          <div className="flex gap-3 flex-wrap justify-center scale-150">
            {["/assets/swipe.png","/assets/itinerary.png","/assets/explore.png","/assets/travel_buddies.png","/assets/chat.png","/assets/booking.png","/assets/premium.png","/assets/profile.png","/assets/search.png","/assets/saved.png","/assets/notifications.png","/assets/deals.png"].map((src, i) => (
              <div key={i} className="w-24 rounded-2xl overflow-hidden border border-white/10">
                <Image src={src} alt="" width={100} height={200} className="w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-4xl">
          <FadeIn>
            <div className="flex justify-center gap-3 text-4xl mb-8">
              {["✈️","🗺️","🌴","💞","⚡","🚀"].map((e, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>{e}</motion.span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="text-6xl md:text-8xl font-black leading-[1.0] tracking-tight mb-6">
              Invest in the<br />
              <span className="gradient-text">future of travel</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.25}>
            <p className="text-white/55 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              WayWise is raising to build the AI travel OS for 2B+ Gen Z travelers.
              Join us at the intersection of AI, social, and the world's largest industry.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
              <a href="/coming-soon" className="px-8 py-4 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 font-bold text-lg shadow-2xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105 transition-all duration-300">
                Join Early Access
              </a>
              <a href="mailto:invest@waywise.app" className="px-8 py-4 rounded-full glass border border-white/15 font-semibold text-white/80 hover:text-white hover:border-white/30 transition-all duration-300">
                Partner With Us ↗
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.55}>
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-white/35">
              {[["🌍", "120+ Countries"], ["⚡", "8s itinerary"], ["👥", "50K+ waitlist"], ["💰", "Multiple revenue streams"]].map(([icon, label]) => (
                <span key={label as string} className="flex items-center gap-2">{icon} {label}</span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.7}>
            <div className="mt-12 pt-8 border-t border-white/[0.06] flex items-center justify-center gap-3 text-sm text-white/30">
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <div className="flex items-center gap-2">
                <div className="bg-white rounded-lg p-0.5">
                  <Image src="/assets/logoonlyimage.png" alt="WayWise" width={28} height={28} className="w-7 h-7 object-contain" />
                </div>
                <span className="text-base font-bold gradient-text">WayWise</span>
              </div>
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <span>Not packages. Playbooks.</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
            </div>
          </FadeIn>
        </div>
        <SlideCounter n="16" />
      </section>
    </div>
  );
}

/* ─── shared sub-components ────────────────────────────── */
function SlideCounter({ n }: { n: string }) {
  return (
    <div className="absolute bottom-6 right-6 text-xs text-white/15 font-mono">
      {n} / 16
    </div>
  );
}

function SectionLabelCenter({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-6">
      <span className="step-ring w-9 h-9 flex-shrink-0">
        <span className="step-ring-inner w-full h-full text-xs font-bold gradient-text">{n}</span>
      </span>
      <span className="text-xs text-white/40 uppercase tracking-widest">{label}</span>
    </div>
  );
}
