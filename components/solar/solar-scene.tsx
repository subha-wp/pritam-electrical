"use client";

import { generation, homeUse, netToGrid } from "@/lib/solar";
import { cn } from "@/lib/utils";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { useId } from "react";

/** Corners of the roof array; the six panels are interpolated between them. */
const ARRAY = {
  tl: [192, 122],
  tr: [384, 122],
  br: [358, 188],
  bl: [160, 188],
} as const;

function arrayPoint(u: number, v: number) {
  const left = [0, 1].map((i) => ARRAY.tl[i] + (ARRAY.bl[i] - ARRAY.tl[i]) * v);
  const right = [0, 1].map(
    (i) => ARRAY.tr[i] + (ARRAY.br[i] - ARRAY.tr[i]) * v,
  );
  return [0, 1]
    .map((i) => (left[i] + (right[i] - left[i]) * u).toFixed(1))
    .join(",");
}

const quad = (u0: number, v0: number, u1: number, v1: number) =>
  [
    arrayPoint(u0, v0),
    arrayPoint(u1, v0),
    arrayPoint(u1, v1),
    arrayPoint(u0, v1),
  ].join(" ");

const panels = [0, 1].flatMap((row) =>
  [0, 1, 2].map((col) => ({
    u0: col / 3 + 0.008,
    u1: (col + 1) / 3 - 0.008,
    v0: row / 2 + 0.02,
    v1: (row + 1) / 2 - 0.02,
  })),
);

const PANEL_WIRE = "M350 188 V200 H422 V262";
const GRID_WIRE = "M436 274 C480 270 522 226 560 176";

/** Sky colour behind the scene for a time of day. Dark enough for white text throughout. */
export function useSky(t: MotionValue<number>) {
  return useTransform(
    t,
    [-0.1, 0.04, 0.2, 0.5, 0.8, 0.96, 1.1],
    [
      "linear-gradient(180deg, #081226 0%, #132a4a 100%)",
      "linear-gradient(180deg, #1b2a55 0%, #a94f35 100%)",
      "linear-gradient(180deg, #123f73 0%, #2a6c9e 100%)",
      "linear-gradient(180deg, #0d4f8f 0%, #2373ab 100%)",
      "linear-gradient(180deg, #123f73 0%, #2a6c9e 100%)",
      "linear-gradient(180deg, #2a2350 0%, #a94a2e 100%)",
      "linear-gradient(180deg, #081226 0%, #132a4a 100%)",
    ],
  );
}

/**
 * A flat-roofed Bengal home with a six-panel (3 kW) array.
 * Everything in it follows `t`: 0 is 6 am, 0.5 noon, 1 is 6 pm.
 */
export function SolarScene({
  t,
  className,
}: {
  t: MotionValue<number>;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const sunX = useTransform(t, (v) => 320 - 285 * Math.cos(Math.PI * v));
  const sunY = useTransform(t, (v) => 340 - 285 * Math.sin(Math.PI * v));
  const sunColour = useTransform(
    t,
    [0, 0.2, 0.5, 0.8, 1],
    ["#ff8a4c", "#ffd84d", "#fff0a3", "#ffd84d", "#ff7a45"],
  );
  const sunOpacity = useTransform(t, [-0.06, 0.02, 0.98, 1.06], [0, 1, 1, 0]);
  const light = useTransform(
    t,
    [-0.05, 0.2, 0.8, 1.05],
    ["brightness(0.42)", "brightness(1)", "brightness(1)", "brightness(0.42)"],
  );
  const lamps = useTransform(t, [-0.05, 0.1, 0.88, 1], [1, 0, 0, 1]);
  const glintX = useTransform(t, [0, 1], [60, 420]);
  const glintOpacity = useTransform(
    t,
    (v) => Math.min(generation(v) / 2.6, 1) * 0.75,
  );
  const making = useTransform(t, (v) => Math.min(generation(v) / 1.2, 1));
  const exporting = useTransform(t, (v) => (netToGrid(v) > 0.05 ? 1 : 0));
  const importing = useTransform(t, (v) =>
    homeUse(v) - generation(v) > 0.05 ? 1 : 0,
  );
  const layer = "absolute inset-0 h-full w-full overflow-visible";

  return (
    <div
      className={cn("relative aspect-[640/460] w-full", className)}
      aria-hidden="true"
    >
      {/* Sun */}
      <svg viewBox="0 0 640 460" className={layer}>
        <motion.g style={{ x: sunX, y: sunY, opacity: sunOpacity }}>
          <motion.circle r={92} fill={sunColour} opacity={0.12} />
          <motion.circle r={62} fill={sunColour} opacity={0.22} />
          <motion.circle r={36} fill={sunColour} />
        </motion.g>
      </svg>

      {/* Ground, house, trees, pole */}
      <motion.svg
        viewBox="0 0 640 460"
        className={layer}
        style={{ filter: light }}
      >
        <defs>
          <clipPath id={`${id}-array`}>
            <polygon points={quad(0, 0, 1, 1)} />
          </clipPath>
          <linearGradient id={`${id}-glint`} x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x="-3000" y="398" width="7000" height="600" fill="#1d4a33" />
        <path d="M-3000 398 H4000" stroke="#3b7a50" strokeWidth="4" />

        {/* Coconut palm */}
        <g fill="none" strokeLinecap="round">
          <path
            d="M74 400 C66 330 70 270 92 206"
            stroke="#7a5a3c"
            strokeWidth="9"
          />
          <g stroke="#3f8f52" strokeWidth="9">
            <path d="M92 206 C70 176 40 178 20 204" />
            <path d="M92 206 C62 196 38 214 32 244" />
            <path d="M92 206 C88 170 66 150 40 152" />
          </g>
          <g stroke="#57a866" strokeWidth="9">
            <path d="M92 206 C104 170 128 158 152 168" />
            <path d="M92 206 C118 188 142 198 154 226" />
            <path d="M92 206 C114 206 126 226 126 250" />
          </g>
        </g>
        <g fill="#8a6134">
          <circle cx="88" cy="214" r="7" />
          <circle cx="99" cy="216" r="7" />
        </g>

        {/* House */}
        <rect x="150" y="214" width="286" height="186" fill="#dfe9c4" />
        <rect x="400" y="214" width="36" height="186" fill="#c5d3a4" />
        <rect x="140" y="204" width="306" height="13" fill="#f5f1e3" />
        <rect x="144" y="300" width="298" height="9" fill="#f5f1e3" />
        <rect x="142" y="390" width="302" height="12" fill="#b0563b" />

        {/* Water tank */}
        <rect x="398" y="152" width="36" height="48" rx="5" fill="#22262c" />
        <path
          d="M398 166 H434 M398 178 H434 M398 190 H434"
          stroke="#3b424c"
          strokeWidth="2"
        />
        <rect x="408" y="146" width="16" height="8" rx="2" fill="#22262c" />

        {/* Windows with shades */}
        {[
          [176, 236],
          [318, 236],
          [176, 328],
          [318, 328],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <rect x={x - 6} y={y - 9} width="66" height="7" fill="#f5f1e3" />
            <rect x={x} y={y} width="54" height="40" fill="#2c5266" />
            <path
              d={`M${x + 27} ${y} v40 M${x} ${y + 20} h54`}
              stroke="#f5f1e3"
              strokeWidth="3"
            />
          </g>
        ))}

        {/* Balcony door and railing */}
        <rect x="252" y="236" width="42" height="64" fill="#8c4a30" />
        <path
          d="M242 274 H304 M242 300 V274 M254 300 V274 M266 300 V274 M278 300 V274 M290 300 V274 M304 300 V274"
          stroke="#1e6b74"
          strokeWidth="3"
        />
        {/* Front door */}
        <rect x="250" y="328" width="46" height="64" fill="#8c4a30" />
        <path d="M273 328 V392" stroke="#6d3722" strokeWidth="2" />
        <circle cx="279" cy="361" r="2.5" fill="#facc15" />

        {/* Array frame and panels */}
        <path
          d="M172 188 V206 M262 188 V206 M346 188 V206 M214 160 V206 M366 160 V206"
          stroke="#9aa5b1"
          strokeWidth="4"
        />
        <polygon points={quad(-0.012, -0.03, 1.012, 1.03)} fill="#c9d2db" />
        {panels.map((p) => (
          <g key={`${p.u0}-${p.v0}`}>
            <polygon points={quad(p.u0, p.v0, p.u1, p.v1)} fill="#14306b" />
            {[1, 2, 3].map((n) => {
              const u = p.u0 + ((p.u1 - p.u0) * n) / 4;
              return (
                <polyline
                  key={n}
                  points={`${arrayPoint(u, p.v0)} ${arrayPoint(u, p.v1)}`}
                  stroke="#4668ad"
                  strokeWidth="1"
                />
              );
            })}
            <polyline
              points={`${arrayPoint(p.u0, (p.v0 + p.v1) / 2)} ${arrayPoint(p.u1, (p.v0 + p.v1) / 2)}`}
              stroke="#4668ad"
              strokeWidth="1"
            />
          </g>
        ))}
        <g clipPath={`url(#${id}-array)`}>
          <motion.rect
            y="110"
            width="110"
            height="90"
            fill={`url(#${id}-glint)`}
            style={{ x: glintX, opacity: glintOpacity, skewX: -22 }}
          />
        </g>

        {/* Pole and lines */}
        <path d="M560 400 V146" stroke="#8b929b" strokeWidth="9" />
        <path d="M532 164 H588" stroke="#8b929b" strokeWidth="6" />
        <path
          d="M536 160 C800 200 1100 190 1500 130 M584 160 C840 190 1120 180 1500 110"
          fill="none"
          stroke="#1c2733"
          strokeWidth="2"
        />
        <g fill="#e8edf2">
          <rect x="533" y="154" width="7" height="10" rx="2" />
          <rect x="580" y="154" width="7" height="10" rx="2" />
        </g>
        <path d={PANEL_WIRE} fill="none" stroke="#4d5560" strokeWidth="4" />
        <path d={GRID_WIRE} fill="none" stroke="#1c2733" strokeWidth="3" />
        <rect
          x="408"
          y="258"
          width="28"
          height="34"
          rx="3"
          fill="#f7f7f5"
          stroke="#59626d"
          strokeWidth="2"
        />
        <circle cx="422" cy="271" r="7" fill="#22262c" />
      </motion.svg>

      {/* Lamps and live current, above the night shading */}
      <svg viewBox="0 0 640 460" className={layer}>
        <motion.g style={{ opacity: lamps }} fill="#ffd166">
          {[
            [176, 236],
            [318, 236],
            [176, 328],
            [318, 328],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <rect x={x} y={y} width="25" height="18" />
              <rect x={x + 29} y={y} width="25" height="18" />
              <rect x={x} y={y + 22} width="25" height="18" />
              <rect x={x + 29} y={y + 22} width="25" height="18" />
            </g>
          ))}
        </motion.g>
        <g fill="none" strokeWidth="5" strokeLinecap="round">
          <motion.path
            d={PANEL_WIRE}
            className="current"
            stroke="#facc15"
            style={{ opacity: making }}
          />
          <motion.path
            d={GRID_WIRE}
            className="current"
            stroke="#facc15"
            style={{ opacity: exporting }}
          />
          <motion.path
            d={GRID_WIRE}
            className="current current-in"
            stroke="#7cc4ff"
            style={{ opacity: importing }}
          />
        </g>
      </svg>
    </div>
  );
}

/** Live figures that go with the scene. */
export function SolarReadout({
  t,
  className,
}: {
  t: MotionValue<number>;
  className?: string;
}) {
  const made = useTransform(t, (v) => `${generation(v).toFixed(1)} kW`);
  const flowLabel = useTransform(t, (v): string =>
    netToGrid(v) > 0.05 ? "Sent to the grid" : "Taken from the grid",
  );
  const flow = useTransform(
    t,
    (v) => `${Math.abs(netToGrid(v)).toFixed(1)} kW`,
  );
  return (
    <dl className={cn("flex gap-8 text-white", className)} aria-hidden="true">
      <div>
        <dt className="text-sm text-white/80">Panels making</dt>
        <dd className="font-display text-3xl font-bold tabular-nums">
          <motion.span>{made}</motion.span>
        </dd>
      </div>
      <div className="min-w-[10rem]">
        <dt className="text-sm text-white/80">
          <motion.span>{flowLabel}</motion.span>
        </dt>
        <dd className="font-display text-3xl font-bold tabular-nums">
          <motion.span>{flow}</motion.span>
        </dd>
      </div>
    </dl>
  );
}
