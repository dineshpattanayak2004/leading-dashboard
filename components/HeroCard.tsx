"use client";

import { motion } from "framer-motion";

export default function HeroCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="
      lg:col-span-2
      row-span-2
      relative
      overflow-hidden
      rounded-[32px]
      border border-white/10
      bg-white/5
      backdrop-blur-xl
      p-8
      "
    >
      <div
        className="
        absolute inset-0
        bg-gradient-to-br
        from-cyan-500/10
        via-purple-500/10
        to-pink-500/10
        "
      />

      <div className="relative z-10">
        <h1 className="text-5xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="text-slate-400 mt-4">
          Continue your learning journey today.
        </p>

        <div
          className="
          mt-8
          inline-flex
          items-center
          gap-2
          px-5
          py-2
          rounded-full
          bg-cyan-500/20
          border border-cyan-500/20
          "
        >
          🔥 24 Day Streak
        </div>
      </div>
    </motion.section>
  );
}