/**
 * Low-precision ephemeris for the Sun and the Moon (after Meeus,
 * "Astronomical Algorithms", ch. 25 and 47, main periodic terms only).
 * Accuracy is well under half a degree, plenty for placing both bodies
 * on a zodiac wheel and naming the lunar phase. Runs at build time and
 * in the browser.
 */

export const SIGNS = [
  'Aries',
  'Tauro',
  'Géminis',
  'Cáncer',
  'Leo',
  'Virgo',
  'Libra',
  'Escorpio',
  'Sagitario',
  'Capricornio',
  'Acuario',
  'Piscis',
] as const;

export type Sign = (typeof SIGNS)[number];

const RAD = Math.PI / 180;
const norm = (deg: number) => ((deg % 360) + 360) % 360;
const sin = (deg: number) => Math.sin(deg * RAD);

function julianCenturies(date: Date): number {
  const jd = date.getTime() / 86_400_000 + 2_440_587.5;
  return (jd - 2_451_545.0) / 36_525;
}

/** Apparent ecliptic longitude of the Sun, in degrees. */
export function sunLongitude(date: Date): number {
  const T = julianCenturies(date);
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M) +
    (0.019993 - 0.000101 * T) * sin(2 * M) +
    0.000289 * sin(3 * M);
  const omega = 125.04 - 1934.136 * T;
  return norm(L0 + C - 0.00569 - 0.00478 * sin(omega));
}

// [D, M, M', F, coefficient in degrees]
const MOON_TERMS: ReadonlyArray<readonly [number, number, number, number, number]> = [
  [0, 0, 1, 0, 6.288774],
  [2, 0, -1, 0, 1.274027],
  [2, 0, 0, 0, 0.658314],
  [0, 0, 2, 0, 0.213618],
  [0, 1, 0, 0, -0.185116],
  [0, 0, 0, 2, -0.114332],
  [2, 0, -2, 0, 0.058793],
  [2, -1, -1, 0, 0.057066],
  [2, 0, 1, 0, 0.053322],
  [2, -1, 0, 0, 0.045758],
  [0, 1, -1, 0, -0.040923],
  [1, 0, 0, 0, -0.03472],
  [0, 1, 1, 0, -0.030383],
  [2, 0, 0, -2, 0.015327],
  [0, 0, 1, 2, -0.012528],
  [0, 0, 1, -2, 0.01098],
  [4, 0, -1, 0, 0.010675],
  [0, 0, 3, 0, 0.010034],
  [4, 0, -2, 0, 0.008548],
  [2, 1, -1, 0, -0.007888],
  [2, 1, 0, 0, -0.006766],
  [1, 0, -1, 0, -0.005163],
  [1, 1, 0, 0, 0.004987],
  [2, -1, 1, 0, 0.004036],
];

/** Geocentric ecliptic longitude of the Moon, in degrees. */
export function moonLongitude(date: Date): number {
  const T = julianCenturies(date);
  const Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T;
  const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T;
  const F = 93.272095 + 483202.0175233 * T - 0.0036539 * T * T;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;

  let sum = 0;
  for (const [d, m, mp, f, coef] of MOON_TERMS) {
    const eccentricity = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
    sum += coef * eccentricity * sin(d * D + m * M + mp * Mp + f * F);
  }
  return norm(Lp + sum);
}

export const PHASES = [
  'luna nueva',
  'luna creciente',
  'cuarto creciente',
  'gibosa creciente',
  'luna llena',
  'gibosa menguante',
  'cuarto menguante',
  'luna balsámica',
] as const;

export type Phase = (typeof PHASES)[number];

export interface SkySnapshot {
  date: Date;
  sun: { longitude: number; sign: Sign; degree: number };
  moon: { longitude: number; sign: Sign; degree: number };
  /** Moon minus Sun, 0–360. 0 = new, 180 = full. */
  elongation: number;
  /** Illuminated fraction of the lunar disc, 0–1. */
  illumination: number;
  phase: Phase;
}

const placeOf = (longitude: number) => ({
  longitude,
  sign: SIGNS[Math.floor(longitude / 30)],
  degree: Math.floor(longitude % 30),
});

export function skyAt(date: Date): SkySnapshot {
  const sun = sunLongitude(date);
  const moon = moonLongitude(date);
  const elongation = norm(moon - sun);
  return {
    date,
    sun: placeOf(sun),
    moon: placeOf(moon),
    elongation,
    illumination: (1 - Math.cos(elongation * RAD)) / 2,
    phase: PHASES[Math.floor(norm(elongation + 22.5) / 45)],
  };
}

/**
 * Next exact new moon (target 0) or full moon (target 180) after `from`.
 * Steps in 6-hour increments, then bisects to the minute.
 */
export function nextLunation(from: Date, target: 0 | 180): { date: Date; sign: Sign } {
  const offset = (t: number) => {
    const e = norm(moonLongitude(new Date(t)) - sunLongitude(new Date(t)) - target);
    return e > 180 ? e - 360 : e;
  };
  const step = 6 * 3_600_000;
  let a = from.getTime();
  let fa = offset(a);
  for (let i = 0; i < 4 * 32; i++) {
    const b = a + step;
    const fb = offset(b);
    if (fa < 0 && fb >= 0) {
      let lo = a;
      let hi = b;
      while (hi - lo > 60_000) {
        const mid = (lo + hi) / 2;
        if (offset(mid) < 0) lo = mid;
        else hi = mid;
      }
      const date = new Date(hi);
      return { date, sign: placeOf(moonLongitude(date)).sign };
    }
    a = b;
    fa = fb;
  }
  throw new Error('No lunation found within 32 days');
}
