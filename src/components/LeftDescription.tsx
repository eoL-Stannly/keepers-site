"use client";

import { motion } from "framer-motion";

export default function LeftDescription() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1.2 }}
      className="absolute left-12 top-1/2 -translate-y-1/2 max-w-[200px] z-10 hidden lg:block"
    >
      {/* Crosshair Icon */}
      <div className="text-white/50 mb-5">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <line x1="12" y1="0" x2="12" y2="24" />
          <line x1="0" y1="12" x2="24" y2="12" />
          <circle cx="12" cy="12" r="6" />
        </svg>
      </div>

      <p className="text-[11px] leading-[1.8] text-white/55 font-light tracking-[0.3px]">
        KPR is a brand that focuses on collective narrative and empowering
        storytellers. Keepers is a living story, an uncharted world waiting to be
        explored, to be imagined.
      </p>
    </motion.div>
  );
}
