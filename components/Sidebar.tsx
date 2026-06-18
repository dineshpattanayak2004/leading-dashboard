"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import {
  Home,
  BookOpen,
  BarChart3,
  Settings,
} from "lucide-react";

const items = [
  {
    id: 1,
    label: "Home",
    icon: Home,
    href: "/",
  },
  {
    id: 2,
    label: "Courses",
    icon: BookOpen,
    href: "/courses",
  },
  {
    id: 3,
    label: "Analytics",
    icon: BarChart3,
    href: "/analytics",
  },
  {
    id: 4,
    label: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

function SidebarContent({
  hoveredId,
  setHoveredId,
  onItemClick,
}: {
  hoveredId: number | null;
  setHoveredId: (id: number | null) => void;
  onItemClick?: () => void;
}) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-10">
        LearnX
      </h1>

      <nav className="space-y-3">
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.id}
              href={item.href}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={onItemClick}
              className="
              relative

              flex
              items-center
              gap-3

              w-full
              p-3

              rounded-xl

              transition-all
              duration-300
              "
            >
              {(active || hoveredId === item.id) && (
                <motion.div
                  layoutId="active-tab"
                  className="
                  absolute
                  inset-0

                  rounded-xl

                  bg-cyan-500/20
                  border
                  border-cyan-500/20
                  "
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}

              <Icon
                size={20}
                className="relative z-10 transition-colors duration-300"
                style={{
                  color: active ? "#22d3ee" : hoveredId === item.id ? "#94a3b8" : "#cbd5e1",
                }}
              />

              <span
                className="relative z-10 transition-colors duration-300 whitespace-nowrap"
                style={{
                  color: active ? "#22d3ee" : hoveredId === item.id ? "#94a3b8" : "#cbd5e1",
                  fontWeight: active ? 600 : 400,
                }}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="
        fixed
        top-4
        left-4
        z-50
        md:hidden
        p-3
        rounded-xl
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        text-white
        "
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="
            fixed
            inset-0
            bg-black/50
            backdrop-blur-sm
            z-40
            md:hidden
            "
          />
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside
        className="
        hidden
        md:flex

        flex-col

        w-72
        min-h-screen

        border-r
        border-white/10

        bg-black/20
        backdrop-blur-xl

        p-5

        transition-all
        duration-300
        "
      >
        <SidebarContent
          hoveredId={hoveredId}
          setHoveredId={setHoveredId}
        />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="
            fixed
            left-0
            top-0
            bottom-0

            w-72

            border-r
            border-white/10

            bg-black/20
            backdrop-blur-xl

            p-5
            z-50
            md:hidden
            "
          >
            <SidebarContent
              hoveredId={hoveredId}
              setHoveredId={setHoveredId}
              onItemClick={() => setIsMobileOpen(false)}
            />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
