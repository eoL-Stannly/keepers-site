"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ["PROJECT", "THE KEEP", "FACTIONS", "THE WORLD"];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.1 }}
      className="absolute top-0 left-0 right-0 flex items-center justify-between px-12 py-7 z-20"
    >
      {/* Hamburger Menu */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex flex-col gap-[5px] p-2 z-30 cursor-pointer group"
        aria-label="Menu"
      >
        <span
          className={`block w-6 h-[1.5px] bg-white transition-all duration-300 group-hover:bg-purple-300 ${
            menuOpen ? "rotate-45 translate-y-[6.5px]" : ""
          }`}
        />
        <span
          className={`block w-6 h-[1.5px] bg-white transition-all duration-300 group-hover:bg-purple-300 ${
            menuOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block w-6 h-[1.5px] bg-white transition-all duration-300 group-hover:bg-purple-300 ${
            menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""
          }`}
        />
      </button>

      {/* Center Nav Links */}
      <ul className="hidden lg:flex gap-10 absolute left-1/2 -translate-x-1/2 list-none">
        {navItems.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
          >
            <a
              href="#"
              className="text-white text-[11px] font-medium tracking-[2.5px] hover:text-purple-300 transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-purple-300 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </a>
          </motion.li>
        ))}
      </ul>

      {/* Sign In Button */}
      <motion.a
        href="#"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="text-white text-[11px] font-medium tracking-[2.5px] px-7 py-2.5 border border-white/35 hover:border-purple-300 hover:text-purple-300 hover:bg-purple-300/5 transition-all duration-300"
      >
        SIGN IN
      </motion.a>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-20 flex items-center justify-center lg:hidden"
        >
          <ul className="flex flex-col items-center gap-8 list-none">
            {navItems.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <a
                  href="#"
                  className="text-white text-lg font-medium tracking-[3px] hover:text-purple-300 transition-colors"
                >
                  {item}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
}
