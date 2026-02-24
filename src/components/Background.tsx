"use client";

import { useEffect, useRef } from "react";

export default function Background() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!bgRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      bgRef.current.style.transform = `translate(${x * -8}px, ${y * -8}px) scale(1.05)`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Main background with gradient (replace with actual image) */}
      <div
        ref={bgRef}
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{
          background: `
            radial-gradient(ellipse at 55% 45%, rgba(100, 50, 160, 0.5) 0%, transparent 55%),
            radial-gradient(ellipse at 60% 60%, rgba(20, 100, 80, 0.35) 0%, transparent 45%),
            radial-gradient(ellipse at 45% 35%, rgba(80, 30, 130, 0.6) 0%, transparent 60%),
            radial-gradient(ellipse at 65% 55%, rgba(40, 60, 100, 0.3) 0%, transparent 50%),
            linear-gradient(180deg, #0a0a14 0%, #0e0b1a 30%, #0d1218 70%, #0a0a12 100%)
          `,
        }}
      />

      {/* Animated floating orbs for atmosphere */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[120px] pointer-events-none"
        style={{
          top: "20%",
          left: "40%",
          background: "radial-gradient(circle, rgba(120, 60, 180, 0.8) 0%, transparent 70%)",
          animation: "drift 20s ease-in-out infinite",
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full opacity-15 blur-[100px] pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          background: "radial-gradient(circle, rgba(30, 150, 100, 0.6) 0%, transparent 70%)",
          animation: "drift 25s ease-in-out infinite reverse",
        }}
      />

      {/* Dark vignette overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: `
            linear-gradient(to right,
              rgba(8, 8, 16, 0.85) 0%,
              rgba(8, 8, 16, 0.3) 30%,
              rgba(8, 8, 16, 0.05) 50%,
              rgba(8, 8, 16, 0.3) 70%,
              rgba(8, 8, 16, 0.7) 100%
            ),
            linear-gradient(to bottom,
              rgba(8, 8, 16, 0.4) 0%,
              transparent 30%,
              transparent 70%,
              rgba(8, 8, 16, 0.6) 100%
            )
          `,
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 z-[2] opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />
    </>
  );
}
