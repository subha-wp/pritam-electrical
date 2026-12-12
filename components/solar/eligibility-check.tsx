"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { useState } from "react";

const conditions = [
  "I am an Indian citizen",
  "I own a house with open roof space",
  "The house has a working domestic electricity connection",
  "I have not taken a solar subsidy for this roof before",
];

export function EligibilityCheck() {
  const [ticked, setTicked] = useState<boolean[]>(() =>
    conditions.map(() => false),
  );
  const count = ticked.filter(Boolean).length;
  const ready = count === conditions.length;

  return (
    <div>
      <ul className="space-y-3">
        {conditions.map((condition, i) => (
          <li key={condition}>
            <label
              className={cn(
                "relative flex cursor-pointer items-center gap-4 rounded-xl border p-5 text-lg transition-colors focus-within:ring-2 focus-within:ring-ring",
                ticked[i]
                  ? "border-primary bg-primary/15"
                  : "bg-card hover:bg-muted",
              )}
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={ticked[i]}
                onChange={() =>
                  setTicked((all) => all.map((v, n) => (n === i ? !v : v)))
                }
              />
              <span
                aria-hidden="true"
                className={cn(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-md border-2 transition-colors",
                  ticked[i]
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-muted-foreground/50",
                )}
              >
                {ticked[i] && <Check className="h-5 w-5" strokeWidth={3} />}
              </span>
              {condition}
            </label>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-lg font-semibold" aria-live="polite">
        {ready
          ? "You meet the main conditions. You can apply on the national portal."
          : `${count} of ${conditions.length} ticked. You need all four.`}
      </p>
    </div>
  );
}
