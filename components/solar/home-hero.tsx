"use client";

import {
  SolarReadout,
  SolarScene,
  useSky,
} from "@/components/solar/solar-scene";
import { SunSlider } from "@/components/solar/sun-slider";
import { Button } from "@/components/ui/button";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const t = useMotionValue(0.06);
  const sky = useSky(t);
  const sunrise = useRef<ReturnType<typeof animate>>();

  useEffect(() => {
    if (reduce) {
      t.set(0.38);
      return;
    }
    sunrise.current = animate(t, 0.38, {
      duration: 2.6,
      delay: 0.3,
      ease: [0.3, 0, 0.2, 1],
    });
    return () => sunrise.current?.stop();
  }, [reduce, t]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 110]);

  return (
    <motion.section
      ref={ref}
      className="relative isolate overflow-hidden"
      style={{ background: sky }}
    >
      <div className="container mx-auto grid px-4 pt-12 lg:min-h-[min(700px,calc(100svh-12.5rem))] lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pt-8">
        <motion.div
          className="relative z-10 self-center text-white lg:pb-10"
          style={{ y: textY }}
        >
          <h1 className="text-5xl md:text-6xl font-bold leading-[0.95]">
            Government approved contractor
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl text-white/90">
            Licensed electrical, civil and mechanical work for government
            departments and private clients across South 24 Parganas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href="/contact">Get a free quote</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white/60 bg-transparent text-white hover:bg-white hover:text-night"
            >
              <Link href="/services">Our services</Link>
            </Button>
          </div>

          <Link
            href="/pm-surya-ghar"
            className="group mt-8 flex max-w-xl items-center gap-5 rounded-xl bg-primary p-5 text-primary-foreground transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            <span className="flex-1">
              <span className="block font-display text-2xl md:text-3xl font-bold leading-tight">
                PM Surya Ghar: up to ₹78,000 subsidy on rooftop solar
              </span>
              <span lang="bn" className="mt-1 block font-display text-lg">
                ছাদে সোলার বসান, বিদ্যুতের বিল কমান
              </span>
            </span>
            <ArrowRight
              className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        <div className="relative mt-16 self-end lg:mt-0">
          <SolarScene t={t} className="lg:scale-110 lg:origin-bottom" />
        </div>
      </div>

      <div className="relative z-10 bg-[#163a28]">
        <div className="container mx-auto grid items-end gap-6 px-4 py-5 md:grid-cols-[auto_1fr] md:gap-12">
          <SolarReadout t={t} />
          <SunSlider t={t} onGrab={() => sunrise.current?.stop()} />
        </div>
        <p className="container mx-auto px-4 pb-4 text-xs text-white/75">
          Illustration of a 3 kW rooftop system on a clear day. Real output
          depends on weather, roof and shade.
        </p>
      </div>
    </motion.section>
  );
}
