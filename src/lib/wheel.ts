/**
 * Geometry for the zodiac wheel. Astrological convention: 0° Aries sits
 * at nine o'clock and longitude increases counter-clockwise, so Cancer is
 * at the bottom and Capricorn at the top. Coordinates are centred on 0,0.
 */

const RAD = Math.PI / 180;
const r2 = (n: number) => Math.round(n * 100) / 100;

export function point(longitude: number, radius: number): [number, number] {
  const theta = (180 + longitude) * RAD;
  return [r2(radius * Math.cos(theta)), r2(-radius * Math.sin(theta))];
}

/**
 * Arc for lettering a sign's name so it always reads left to right:
 * clockwise across the top half, counter-clockwise across the bottom half.
 */
export function labelArc(start: number, radiusTop: number, radiusBottom: number): string {
  const end = start + 30;
  const onTop = start >= 180;
  if (onTop) {
    const [x1, y1] = point(end, radiusTop);
    const [x2, y2] = point(start, radiusTop);
    return `M${x1} ${y1} A${radiusTop} ${radiusTop} 0 0 1 ${x2} ${y2}`;
  }
  const [x1, y1] = point(start, radiusBottom);
  const [x2, y2] = point(end, radiusBottom);
  return `M${x1} ${y1} A${radiusBottom} ${radiusBottom} 0 0 0 ${x2} ${y2}`;
}

/**
 * Lit part of the lunar disc for a given Sun–Moon elongation, as seen from
 * the northern hemisphere (waxing light on the right). The shadow is the
 * same shape for elongation + 180°.
 */
export function moonLitPath(elongation: number, r: number): string {
  const e = ((elongation % 360) + 360) % 360;
  const illumination = (1 - Math.cos(e * RAD)) / 2;
  const waxing = e < 180;
  const rx = r2(Math.abs(1 - 2 * illumination) * r);
  const gibbous = illumination > 0.5;
  // Outer limb: top to bottom along the lit side.
  const limbSweep = waxing ? 1 : 0;
  // Terminator: bottom back to top, bulging toward the lit side when crescent.
  const termSweep = waxing === gibbous ? 1 : 0;
  return `M0 ${-r} A${r} ${r} 0 0 ${limbSweep} 0 ${r} A${rx} ${r} 0 0 ${termSweep} 0 ${-r} Z`;
}
