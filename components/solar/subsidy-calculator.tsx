"use client";

import { Button } from "@/components/ui/button";
import {
  MAX_SUBSIDY,
  UNITS_PER_KW,
  centralSubsidy,
  rupees,
  suggestedSize,
} from "@/lib/solar";
import { cn } from "@/lib/utils";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { useEffect, useState } from "react";

const sizes = Array.from({ length: 10 }, (_, i) => i + 1);

export function SubsidyCalculator() {
  const [units, setUnits] = useState(300);
  const [chosen, setChosen] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const suggested = suggestedSize(units);
  const size = chosen ?? suggested;
  const subsidy = centralSubsidy(size);
  const made = size * UNITS_PER_KW;
  const covered = Math.min(Math.round((made / units) * 100), 100);

  const shown = useMotionValue(subsidy);
  const shownText = useTransform(shown, (v) =>
    rupees(Math.round(v / 100) * 100),
  );
  useEffect(() => {
    const controls = animate(shown, subsidy, {
      duration: reduce ? 0 : 0.5,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [shown, subsidy, reduce]);

  const subject = encodeURIComponent("Rooftop solar enquiry");
  const body = encodeURIComponent(
    [
      "I would like to know about rooftop solar under PM Surya Ghar.",
      "",
      `Monthly use: ${units} units`,
      `System size: ${size} kW`,
      `Estimated subsidy: ${rupees(subsidy)}`,
      "",
      "My name:",
      "My village/town:",
      "My phone number:",
    ].join("\r\n"),
  );

  return (
    <div className="grid overflow-hidden rounded-2xl border bg-card lg:grid-cols-2">
      <div className="p-6 md:p-10">
        <label
          htmlFor="units"
          className="flex items-baseline justify-between gap-4"
        >
          <span className="font-semibold">Units you use in a month</span>
          <output
            htmlFor="units"
            className="font-display text-4xl font-bold tabular-nums"
          >
            {units}
          </output>
        </label>
        <input
          id="units"
          type="range"
          min={50}
          max={800}
          step={10}
          value={units}
          onChange={(e) => {
            setUnits(Number(e.target.value));
            setChosen(null);
          }}
          className="sun-slider on-card mt-4"
        />
        <p className="mt-2 text-sm text-muted-foreground">
          Look for the units consumed on your electricity bill. If the bill
          covers three months, divide by three.
        </p>

        <fieldset className="mt-10">
          <legend className="font-semibold">System size</legend>
          <p className="mt-1 text-sm text-muted-foreground">
            We suggest {suggested} kW for your use. You can try another size.
          </p>
          <div className="mt-4 grid grid-cols-5 gap-2">
            {sizes.map((kw) => (
              <button
                key={kw}
                type="button"
                aria-pressed={kw === size}
                onClick={() => setChosen(kw)}
                className={cn(
                  "rounded-md border py-2.5 text-sm font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  kw === size
                    ? "border-primary bg-primary text-primary-foreground"
                    : "hover:bg-muted",
                )}
              >
                {kw} kW
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col bg-night p-6 text-white md:p-10">
        <p className="font-semibold">Central government subsidy</p>
        <p className="mt-1 font-display text-6xl md:text-7xl font-bold tabular-nums text-primary">
          <span className="sr-only" aria-live="polite">
            {rupees(subsidy)}
          </span>
          <motion.span aria-hidden="true">{shownText}</motion.span>
        </p>
        <p className="mt-1 min-h-5 text-sm text-white/80">
          {subsidy === MAX_SUBSIDY &&
            (size > 3
              ? "This is the maximum. Sizes above 3 kW get the same amount."
              : "This is the maximum.")}
        </p>

        <div className="mt-8">
          <div className="flex justify-between gap-4 text-sm">
            <span>Share of your use it can make</span>
            <span className="font-semibold tabular-nums">{covered}%</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/15">
            <motion.div
              className="h-full origin-left bg-primary"
              initial={false}
              animate={{ scaleX: covered / 100 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
          <p className="mt-3 text-sm text-white/80">
            About {made.toLocaleString("en-IN")} units a month, at roughly{" "}
            {UNITS_PER_KW} units per kW. Shade, roof direction and monsoon
            months change this.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
          <Button size="lg" asChild>
            <a
              href={`mailto:contact@pritamelectricals.in?subject=${subject}&body=${body}`}
            >
              <Mail className="mr-2 h-4 w-4" aria-hidden="true" /> Email this
              estimate
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-white/50 bg-transparent text-white hover:bg-white hover:text-night"
          >
            <a href="tel:+917501177254">
              <Phone className="mr-2 h-4 w-4" aria-hidden="true" /> Call 75011
              77254
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
