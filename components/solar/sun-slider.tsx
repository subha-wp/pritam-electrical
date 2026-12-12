"use client";

import { clockLabel, generation } from "@/lib/solar";
import {
  motion,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

/** Lets the visitor move the sun. Follows `t` when something else moves it. */
export function SunSlider({
  t,
  onGrab,
}: {
  t: MotionValue<number>;
  onGrab?: () => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const time = useTransform(t, clockLabel);

  const describe = (v: number) =>
    `${clockLabel(v)}, panels making ${generation(v).toFixed(1)} kilowatts`;

  useMotionValueEvent(t, "change", (v) => {
    if (!ref.current) return;
    ref.current.value = String(v);
    ref.current.setAttribute("aria-valuetext", describe(v));
  });

  return (
    <label className="block text-white">
      <span className="mb-2 flex items-baseline justify-between text-sm font-medium">
        <span>Drag to move the sun</span>
        <motion.span className="tabular-nums">{time}</motion.span>
      </span>
      <input
        ref={ref}
        type="range"
        min={0}
        max={1}
        step={0.005}
        defaultValue={t.get()}
        aria-label="Time of day"
        aria-valuetext={describe(t.get())}
        className="sun-slider"
        onPointerDown={onGrab}
        onKeyDown={onGrab}
        onChange={(e) => {
          onGrab?.();
          t.set(Number(e.target.value));
        }}
      />
    </label>
  );
}
