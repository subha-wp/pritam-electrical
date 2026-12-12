"use client";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Building } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface Project {
  title: string;
  description: string;
  image: string;
  type: string;
}

/**
 * On large screens the section pins and scrolling moves the cards sideways.
 * On small screens, or with reduced motion, it is a plain swipeable row.
 */
export function ProjectRail({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const pinned = distance > 0;

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)",
    );
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDistance(
        media.matches ? Math.max(track.scrollWidth - window.innerWidth, 0) : 0,
      );
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section
      ref={sectionRef}
      className="bg-muted/50"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        className={cn(
          "py-16",
          pinned &&
            "sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-24",
        )}
      >
        <div className="container mx-auto mb-10 flex flex-wrap items-end justify-between gap-4 px-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-3">
              Featured government projects
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Recent work for WBSEDCL, PWD, Kulpi Block and the Sundarban Police
              District
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center font-semibold underline underline-offset-4 hover:decoration-primary hover:decoration-2"
          >
            See all projects <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
        <div
          className={cn(
            !pinned && "overflow-x-auto snap-x snap-mandatory scroll-px-4",
          )}
        >
          <motion.div
            ref={trackRef}
            style={{ x: pinned ? x : 0 }}
            className="flex w-max gap-6 px-4 pb-4 lg:px-[max(1rem,calc((100vw-80rem)/2))]"
          >
            {projects.map((project) => (
              <Card
                key={project.title}
                className="w-[82vw] max-w-[460px] shrink-0 snap-start overflow-hidden p-8"
              >
                <div className="relative h-28 w-28 mb-8">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
                <p className="flex items-center gap-2 mb-2 text-sm font-medium text-muted-foreground">
                  <Building className="h-4 w-4" aria-hidden="true" />
                  {project.type}
                </p>
                <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
                <p className="text-muted-foreground">{project.description}</p>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
