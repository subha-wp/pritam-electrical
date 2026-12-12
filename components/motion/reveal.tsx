"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "below" | "left" | "right";
}

const offsets = {
  below: { y: 36 },
  left: { x: -36 },
  right: { x: 36 },
};

/** Brings its children in once, as they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "below",
}: RevealProps) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
