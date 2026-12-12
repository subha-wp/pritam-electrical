"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

interface PageHeroProps {
  title: string;
  description: string;
  image: string;
}

/** Inner-page banner: the photo drifts slower than the page as you scroll. */
export function PageHero({ title, description, image }: PageHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduce ? "0%" : "22%"],
  );
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[400px] flex items-center justify-center overflow-hidden bg-night"
    >
      <motion.div className="absolute inset-0 scale-110" style={{ y: imageY }}>
        <Image
          src={image}
          alt=""
          fill
          className="object-cover brightness-50"
          priority
        />
      </motion.div>
      <motion.div
        className="relative container mx-auto px-4 text-center text-white"
        style={{ y: textY, opacity: textOpacity }}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">{title}</h1>
        <p className="text-xl max-w-2xl mx-auto">{description}</p>
      </motion.div>
    </section>
  );
}
