"use client";

import {
  SolarReadout,
  SolarScene,
  useSky,
} from "@/components/solar/solar-scene";
import { clockLabel } from "@/lib/solar";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

const moments = [
  {
    title: "Sunrise: the panels wake up",
    text: "As soon as light reaches the roof, the panels start making power. Your home uses it first.",
  },
  {
    title: "Noon: more than you need",
    text: "Around midday a 3 kW system usually makes more than the house is using. The extra goes out to the grid.",
  },
  {
    title: "Evening: the sun drops, the lights come on",
    text: "Output falls away and your home starts drawing from the grid again, as it does today.",
  },
  {
    title: "Night: your meter settles the difference",
    text: "A net meter counts units both ways. What you sent out by day is set against what you use at night, so you pay for less.",
  },
];

/** Scroll positions where each moment fades in, holds and fades out. */
const ranges = [
  [-1, 0, 0.2, 0.26],
  [0.26, 0.32, 0.5, 0.56],
  [0.56, 0.62, 0.76, 0.82],
  [0.82, 0.88, 1, 2],
];

function Moment({
  progress,
  index,
}: {
  progress: MotionValue<number>;
  index: number;
}) {
  const range = ranges[index];
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, range, [24, 0, 0, -24]);
  return (
    <motion.li className="col-start-1 row-start-1" style={{ opacity, y }}>
      <h3 className="text-3xl md:text-5xl font-bold leading-tight">
        {moments[index].title}
      </h3>
      <p className="mt-4 max-w-md text-base md:text-lg text-white/90">
        {moments[index].text}
      </p>
    </motion.li>
  );
}

/** Scrolling through this section takes the house from sunrise to night. */
export function SolarDay() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const t = useTransform(
    scrollYProgress,
    // Keeps the clock in step with the captions: noon, then dusk, then night.
    [0, 0.2, 0.41, 0.62, 0.76, 0.95],
    [0.04, 0.16, 0.5, 0.9, 0.98, 1.12],
  );
  const sky = useSky(t);
  const time = useTransform(t, clockLabel);

  return (
    <section
      ref={ref}
      className="relative h-[420vh]"
      aria-labelledby="solar-day"
    >
      <motion.div
        className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-20 text-white"
        style={{ background: sky }}
      >
        <div className="container relative z-10 mx-auto flex items-baseline justify-between gap-4 px-4">
          <h2 id="solar-day" className="text-lg md:text-xl font-semibold">
            One day with rooftop solar
          </h2>
          <motion.span
            className="font-display text-2xl md:text-3xl font-bold tabular-nums"
            aria-hidden="true"
          >
            {time}
          </motion.span>
        </div>
        <div className="container relative mx-auto grid min-h-0 flex-1 grid-rows-[auto_1fr] px-4 lg:grid-cols-[0.9fr_1.1fr] lg:grid-rows-1 lg:gap-10">
          <ol className="relative z-10 grid pt-6 lg:content-center lg:pt-0">
            {moments.map((m, i) => (
              <Moment key={m.title} progress={scrollYProgress} index={i} />
            ))}
          </ol>
          <div className="flex min-h-0 items-end">
            <SolarScene t={t} className="lg:scale-110 lg:origin-bottom" />
          </div>
        </div>
        <div className="relative z-10 bg-[#163a28]">
          <div className="container mx-auto flex flex-wrap items-center justify-between gap-x-10 gap-y-2 px-4 py-4">
            <SolarReadout t={t} />
            <p className="text-xs text-white/75">
              Illustration: 3 kW system, clear day
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
