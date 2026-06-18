"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Rocket,
  Code,
  Database,
} from "lucide-react";

const icons: any = {
  BookOpen,
  Rocket,
  Code,
  Database,
};

export default function CourseCard({
  title,
  progress,
  icon_name,
  index = 0,
}: {
  title: string;
  progress: number;
  icon_name: string;
  index?: number;
}) {
  const Icon = icons[icon_name] || BookOpen;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: index * 0.1,
      }}
      whileHover={{
        scale: 1.02,
        y: -4,
      }}
      className="
      group
      relative
      overflow-hidden
      rounded-[28px]
      border border-white/10
      bg-white/5
      backdrop-blur-xl
      p-6
      "
    >
      <div
        className="
        absolute inset-0
        opacity-0
        group-hover:opacity-100
        transition-all
        duration-500

        bg-gradient-to-r
        from-cyan-500/10
        via-purple-500/10
        to-pink-500/10

        blur-2xl
        "
      />

      <div className="relative z-10">
        <Icon size={32} />

        <h3 className="mt-5 font-semibold">
          {title}
        </h3>

        <div className="mt-6">
          <div className="flex justify-between mb-2">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>

          <div className="h-2 rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 1.2,
              }}
              className="
              h-full
              rounded-full

              bg-gradient-to-r
              from-cyan-400
              via-purple-500
              to-pink-500
              "
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}