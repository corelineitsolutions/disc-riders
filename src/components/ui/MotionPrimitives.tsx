"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const offset =
    direction === "up"
      ? { y: 24, x: 0 }
      : direction === "down"
      ? { y: -24, x: 0 }
      : direction === "left"
      ? { x: 28, y: 0 }
      : direction === "right"
      ? { x: -28, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accent?: "blue" | "orange" | "dual";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  accent = "dual",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  const pillColor =
    accent === "orange"
      ? "border-[#FF6B00]/35 bg-[#FF6B00]/10 text-[#FF6B00]"
      : accent === "blue"
      ? "border-[#00D4FF]/35 bg-[#00D4FF]/10 text-[#00D4FF]"
      : "border-[#00D4FF]/30 bg-gradient-to-r from-[#00D4FF]/10 to-[#FF6B00]/10 text-[#00D4FF]";

  return (
    <Reveal className={`flex flex-col max-w-3xl ${alignClass}`}>
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-heading font-semibold uppercase tracking-[0.22em] ${pillColor}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}
