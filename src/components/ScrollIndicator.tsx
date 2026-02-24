"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.5 }}
      className="absolute bottom-12 right-12 flex flex-col items-center gap-3 z-10"
    >
      <span className="text-[10px] font-medium tracking-[3px] text-white/50">
        SCROLL
      </span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="text-white/50"
      >
        <svg
          width="16"
          height="24"
          viewBox="0 0 16 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <line x1="8" y1="0" x2="8" y2="22" />
          <polyline points="2,16 8,22 14,16" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
