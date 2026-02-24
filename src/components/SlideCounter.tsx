"use client";

import { motion } from "framer-motion";

export default function SlideCounter() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.5 }}
      className="absolute bottom-12 left-12 text-xs font-light tracking-[2px] text-white/40 z-10"
    >
      <span className="text-white/80 font-medium">01</span>/04
    </motion.div>
  );
}
