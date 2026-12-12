/** PM Surya Ghar figures. Central subsidy rates checked against wb.gov.in, December 2026. */

/** Typical units (kWh) one kW of panels makes in a month. */
export const UNITS_PER_KW = 110;

export const MAX_SUBSIDY = 78000;

/** Central subsidy for a home: ₹30,000/kW for the first 2 kW, ₹18,000 for the third. */
export function centralSubsidy(kw: number) {
  const firstTwo = Math.min(kw, 2) * 30000;
  const third = Math.min(Math.max(kw - 2, 0), 1) * 18000;
  return firstTwo + third;
}

export function suggestedSize(monthlyUnits: number) {
  return Math.min(Math.max(Math.ceil(monthlyUnits / UNITS_PER_KW), 1), 10);
}

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Time of day: 0 is 6 am, 0.5 is noon, 1 is 6 pm. */
export function clockLabel(t: number) {
  const minutes = Math.round(((6 + 12 * t) * 60) / 10) * 10;
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

/** Output of a 3 kW system on a clear day, in kW. Illustrative. */
export const generation = (t: number) =>
  t <= 0 || t >= 1 ? 0 : 2.6 * Math.pow(Math.sin(Math.PI * t), 1.3);

/** What the house is using, in kW. Rises in the evening. Illustrative. */
export const homeUse = (t: number) =>
  t > 0.85 ? Math.min(0.5 + (t - 0.85) * 5, 1.2) : 0.5;

export const netToGrid = (t: number) => generation(t) - homeUse(t);
