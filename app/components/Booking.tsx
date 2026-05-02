"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const bookingItems = [
  { icon: "🏨", label: "Hotels", desc: "Curated stays for every budget" },
  { icon: "🚗", label: "Transfers", desc: "Airport pickups & day trips" },
  { icon: "🏄", label: "Activities", desc: "Tours, experiences & more" },
  { icon: "🛡️", label: "Insurance", desc: "Travel protection built-in" },
];

export default function Booking() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-emerald-600/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Copy */}
        <div className="flex flex-col gap-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass border border-emerald-500/30 text-sm text-emerald-300 mb-5">
              🏨 Seamless Booking
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Book everything{" "}
              <span className="gradient-text">in one place</span>
            </h2>
            <p className="mt-4 text-white/55 text-lg leading-relaxed">
              No more juggling 10 different apps. WayWise is your all-in-one travel
              command center — from flights to hotels to day activities.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-3">
            {bookingItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="glass border border-white/[0.07] rounded-2xl p-4 hover:border-emerald-500/25 transition-all hover:-translate-y-0.5 duration-300"
              >
                <span className="text-2xl mb-2 block">{item.icon}</span>
                <p className="font-semibold text-white text-sm">{item.label}</p>
                <p className="text-xs text-white/45 mt-0.5">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="glass border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-lg flex-shrink-0">
              ✅
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Instant confirmation</p>
              <p className="text-xs text-white/50">Real-time availability from 500+ partners worldwide</p>
            </div>
          </motion.div>
        </div>

        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative w-60 md:w-72">
            <div className="absolute -inset-4 bg-emerald-500/10 blur-3xl rounded-full" />
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="relative float-animate"
            >
              <div className="rounded-[44px] overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/assets/booking.png"
                  alt="Booking"
                  width={300}
                  height={640}
                  className="w-full object-cover"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute -top-3 -right-10 glass border border-emerald-500/30 rounded-2xl px-3.5 py-2.5"
              >
                <p className="text-xs text-emerald-400 font-semibold">✅ Booked!</p>
                <p className="text-sm font-bold text-white">The Laylow, Bali</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.0, type: "spring" }}
                className="absolute -bottom-3 -left-8 glass border border-white/10 rounded-2xl px-3.5 py-2.5"
              >
                <p className="text-xs text-white/50">Total saved</p>
                <p className="text-sm font-bold text-emerald-400">$340 vs booking solo 💚</p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
