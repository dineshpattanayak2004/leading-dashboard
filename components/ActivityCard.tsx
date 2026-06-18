"use client";

import { motion } from "framer-motion";

export default function ActivityCard() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="
      rounded-[28px]
      border border-white/10
      bg-white/5
      backdrop-blur-xl
      p-6
      "
    >
      <h2 className="font-semibold text-xl">
        Activity
      </h2>

      <div
        className="
        grid
        grid-cols-12
        gap-1
        mt-6
        "
      >
        {Array.from({ length: 84 }).map(
          (_, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: i * 0.01,
              }}
              className="
              h-4
              rounded-sm
              bg-cyan-400/40
              "
            />
          )
        )}
      </div>
    </motion.section>
  );
}