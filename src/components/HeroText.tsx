"use client";

import { motion } from "framer-motion";

const lines = [
  { num: "01", letter: "K", word: "KEEP.", indent: "ml-0" },
  { num: "02", letter: "P", word: "PROTECT.", indent: "ml-[12%]" },
  { num: "03", letter: "R", word: "REIMAGINE.", indent: "ml-[24%]" },
];

export default function HeroText() {
  return (
    <div className="absolute bottom-[12%] left-1/2 -translate-x-1/2 z-10 w-[80%] max-w-[1000px]">
      {/* Subtle glow behind text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[200%] bg-[radial-gradient(ellipse,rgba(80,50,120,0.15)_0%,transparent_70%)] pointer-events-none -z-10" />

      {lines.map((line, i) => (
        <motion.div
          key={line.word}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.4 + i * 0.25,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className={`flex items-baseline gap-5 ${line.indent}`}
        >
          <span className="text-[11px] font-normal tracking-[1px] text-white/40 flex items-baseline gap-[2px] min-w-[30px] shrink-0">
            {line.num}
            <span className="text-white/70 font-semibold">{line.letter}</span>
          </span>
          <h1 className="text-[clamp(72px,10vw,130px)] font-extrabold tracking-[-2px] leading-[1.05] uppercase text-white">
            {line.word}
          </h1>
        </motion.div>
      ))}
    </div>
  );
}
