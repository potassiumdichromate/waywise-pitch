"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const messages = [
  { from: "them", text: "Omg did you see the Ubud rice terraces? 🌾", time: "2:14 PM" },
  { from: "me", text: "YES adding it to our Day 3 itinerary rn!", time: "2:15 PM" },
  { from: "them", text: "WayWise already added it 😭✨ this app is unreal", time: "2:15 PM" },
];

export default function ChatSocial() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[500px] h-[400px] bg-blue-600/8 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex justify-center order-2 lg:order-1"
        >
          <div className="relative w-60 md:w-72">
            <div className="absolute -inset-4 bg-blue-500/15 blur-3xl rounded-full" />
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="relative float-slow"
            >
              <div className="rounded-[44px] overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/assets/chat.png"
                  alt="Chat feature"
                  width={300}
                  height={640}
                  className="w-full object-cover"
                />
              </div>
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
            <span className="inline-block px-4 py-1.5 rounded-full glass border border-blue-500/30 text-sm text-blue-300 mb-5">
              💬 Social Planning
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Plan together,{" "}
              <span className="gradient-text">not alone</span>
            </h2>
            <p className="mt-4 text-white/55 text-lg leading-relaxed">
              Invite friends, chat with your travel buddy matches, and
              co-build itineraries in real time. Because the best trips are shared.
            </p>
          </motion.div>

          {/* Simulated chat preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="glass border border-white/[0.07] rounded-2xl p-4 flex flex-col gap-3"
          >
            <div className="flex items-center gap-2.5 mb-1 pb-3 border-b border-white/[0.07]">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-sm">
                🌴
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Bali Trip · Group Chat</p>
                <p className="text-xs text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  3 travelers online
                </p>
              </div>
            </div>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: msg.from === "me" ? 20 : -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.15 }}
                className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm ${
                    msg.from === "me"
                      ? "bg-gradient-to-br from-violet-500 to-pink-500 text-white rounded-br-sm"
                      : "glass border border-white/10 text-white/80 rounded-bl-sm"
                  }`}
                >
                  <p>{msg.text}</p>
                  <p className="text-[10px] opacity-60 mt-1 text-right">{msg.time}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap gap-2"
          >
            {["Group trips", "Shared itineraries", "Live reactions", "Photo sharing"].map(
              (tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full glass border border-white/[0.08] text-sm text-white/60"
                >
                  {tag}
                </span>
              )
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
