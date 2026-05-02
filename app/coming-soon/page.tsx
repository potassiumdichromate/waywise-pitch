"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <main className="relative min-h-screen bg-[#0B0F1A] text-white flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="blob-animate absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="blob-animate-delay absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-pink-500/15 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-[80px]" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Back to home */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute top-6 left-6"
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors group"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="group-hover:-translate-x-0.5 transition-transform"
          >
            <path
              d="M10 3L5 8L10 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to home
        </Link>
      </motion.div>

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute top-5 left-1/2 -translate-x-1/2"
      >
        <Link href="/" className="flex items-center gap-2.5">
          <div className="bg-white rounded-xl p-1 shadow-lg shadow-violet-500/20">
            <Image
              src="/assets/logoonlyimage.png"
              alt="WayWise icon"
              width={36}
              height={36}
              className="w-9 h-9 object-contain"
            />
          </div>
          <span className="text-lg font-extrabold tracking-tight gradient-text">WayWise</span>
        </Link>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-violet-500/30 text-sm text-violet-300 mb-8 shimmer"
        >
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          Launching soon — be first to know
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold leading-[1.06] tracking-tight mb-5"
        >
          Something{" "}
          <span className="gradient-text">exciting</span>
          <br />
          is coming
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-white/55 text-lg md:text-xl leading-relaxed mb-10 max-w-lg"
        >
          WayWise is putting the finishing touches on something that'll change
          how you travel forever. Drop your email and be the first to experience it.
        </motion.p>

        {/* Email form */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="w-full max-w-md"
        >
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div
                className={`flex-1 relative rounded-full transition-all duration-300 ${
                  focused
                    ? "shadow-lg shadow-violet-500/25"
                    : ""
                }`}
              >
                <div
                  className={`absolute inset-0 rounded-full transition-opacity duration-300 ${
                    focused ? "opacity-100" : "opacity-0"
                  } bg-gradient-to-r from-violet-500/20 to-pink-500/20 blur-sm`}
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder="your@email.com"
                  className="relative w-full px-5 py-3.5 rounded-full glass border border-white/[0.1] focus:border-violet-500/50 bg-transparent text-white placeholder-white/30 text-sm outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 font-semibold text-sm text-white shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-105 transition-all duration-300 whitespace-nowrap"
              >
                Notify Me ✈️
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="glass border border-emerald-500/30 rounded-2xl px-6 py-4 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 text-xl">
                🎉
              </div>
              <div className="text-left">
                <p className="font-semibold text-white text-sm">You're on the list!</p>
                <p className="text-xs text-white/50 mt-0.5">
                  We'll email <span className="text-violet-400">{email}</span> the moment we launch.
                </p>
              </div>
            </motion.div>
          )}

          <p className="text-xs text-white/25 mt-3">
            No spam. Unsubscribe anytime. We respect your inbox.
          </p>
        </motion.div>

        {/* Feature teasers */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-14 flex flex-wrap justify-center gap-3"
        >
          {[
            { icon: "✨", label: "AI Itineraries" },
            { icon: "💞", label: "Travel Buddies" },
            { icon: "🗺️", label: "Smart Booking" },
            { icon: "💬", label: "Social Planning" },
            { icon: "💎", label: "Hidden Gems" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + i * 0.07, type: "spring" }}
              className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/[0.07] text-sm text-white/60"
            >
              <span>{item.icon}</span>
              {item.label}
            </motion.div>
          ))}
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex flex-col items-center gap-3"
        >
          <div className="flex -space-x-2">
            {["🧑‍🦱", "👩", "🧔", "👩‍🦰", "🧑", "👩‍🦳"].map((emoji, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full glass border border-white/15 flex items-center justify-center text-sm"
              >
                {emoji}
              </div>
            ))}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white border border-white/20">
              +k
            </div>
          </div>
          <p className="text-xs text-white/35">
            Join <span className="text-violet-400 font-semibold">50,000+</span> travelers already on the waitlist
          </p>
        </motion.div>
      </div>

      {/* Bottom floating phone hint */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-12 rounded-t-3xl glass border border-white/[0.07] border-b-0 flex items-center justify-center gap-2"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
        <span className="text-xs text-white/40">App in development</span>
      </motion.div>
    </main>
  );
}
