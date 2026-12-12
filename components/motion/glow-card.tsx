"use client";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { PointerEvent, ReactNode } from "react";

/** A card with a soft light that follows the pointer. */
export function GlowCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const track = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--glow-x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--glow-y", `${e.clientY - box.top}px`);
  };
  return (
    <Card onPointerMove={track} className={cn("glow-card h-full", className)}>
      {children}
    </Card>
  );
}
