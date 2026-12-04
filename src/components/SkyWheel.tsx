'use client';

/**
 * "El cielo de hoy": a fine-line zodiac wheel with the Sun and the Moon
 * placed at their real ecliptic longitudes. Rendered at build time, then
 * refreshed in the browser for the visitor's own date.
 */
import { useEffect, useState } from 'react';
import { SIGNS, skyAt, nextLunation } from '@/lib/sky';
import { point, labelArc, moonLitPath, chordBetween } from '@/lib/wheel';
import { describeSky } from '@/lib/sky-copy';
import { site } from '@/config/site';
import styles from './SkyWheel.module.css';

const R = { outer: 280, band: 228, inner: 136, core: 34, sun: 196, moon: 162, labelTop: 246, labelBottom: 262 };
const GLYPH = 13;
const newsletterOpen = Boolean(site.newsletterAction);

const ticks = Array.from({ length: 72 }, (_, i) => {
  const lon = i * 5;
  const [x1, y1] = point(lon, R.band);
  const [x2, y2] = point(lon, R.band - (lon % 10 === 0 ? 10 : 5));
  return { x1, y1, x2, y2 };
});
const dividers = SIGNS.map((_, i) => {
  const [x1, y1] = point(i * 30, R.band);
  const [x2, y2] = point(i * 30, R.outer);
  return { x1, y1, x2, y2 };
});

type Props = {
  /** ISO date of the build; the wheel shows that sky until the browser takes over. */
  builtAt: string;
};

export default function SkyWheel({ builtAt }: Props) {
  // The static HTML carries the build-day sky with a dated caption; once in the
  // browser the wheel moves to the visitor's own date.
  const [moment, setMoment] = useState({ date: builtAt, dated: true });
  useEffect(() => {
    setMoment({ date: new Date().toISOString(), dated: false });
  }, []);

  const now = new Date(moment.date);
  const sky = skyAt(now);
  const copy = describeSky(sky, nextLunation(now, 0), nextLunation(now, 180), moment.dated);
  const sunAt = point(sky.sun.longitude, R.sun);
  const moonAt = point(sky.moon.longitude, R.moon);
  const chord = chordBetween(sunAt, moonAt, GLYPH + 4);

  return (
    <figure className={styles.sky}>
      <svg className={styles.wheel} viewBox="-300 -300 600 600" aria-hidden="true" focusable="false">
        <defs>
          {SIGNS.map((sign, i) => (
            <path key={sign} id={`sky-arc-${i}`} d={labelArc(i * 30, R.labelTop, R.labelBottom)} />
          ))}
        </defs>

        <g className={styles.rings} fill="none" stroke="currentColor">
          <circle r={R.outer} pathLength={1} />
          <circle r={R.band} pathLength={1} />
          <circle r={R.inner} pathLength={1} className={styles.faint} />
          <circle r={R.core} pathLength={1} className={styles.faint} />
        </g>

        <g className={styles.scale} stroke="currentColor">
          {dividers.map((d, i) => (
            <line key={`d${i}`} {...d} />
          ))}
          {ticks.map((t, i) => (
            <line key={`t${i}`} {...t} className={styles.tick} />
          ))}
        </g>

        <g className={styles.labels}>
          {SIGNS.map((sign, i) => (
            <text key={sign} className={styles.label}>
              <textPath href={`#sky-arc-${i}`} startOffset="50%" textAnchor="middle">
                {sign}
              </textPath>
            </text>
          ))}
        </g>

        <g className={styles.planetCore} fill="none" stroke="currentColor" strokeLinecap="round">
          <g transform="rotate(-18)">
            <path d="M-21 0 A21 7 0 0 1 21 0" />
            <circle r="11" className={styles.coreSphere} />
            <path d="M21 0 A21 7 0 0 1 -21 0" />
          </g>
        </g>

        <g className={styles.bodies}>
          <line
            className={styles.chord}
            {...(chord ?? { x1: 0, y1: 0, x2: 0, y2: 0 })}
            visibility={chord ? undefined : 'hidden'}
          />

          <g transform={`translate(${sunAt[0]} ${sunAt[1]})`}>
            <circle r={GLYPH} className={styles.disc} />
            <circle r="2.4" className={styles.sunDot} />
          </g>

          <g transform={`translate(${moonAt[0]} ${moonAt[1]})`}>
            <circle r={GLYPH} className={styles.disc} />
            <path className={styles.moonShadow} d={moonLitPath(sky.elongation + 180, GLYPH)} />
          </g>
        </g>
      </svg>

      <figcaption className={styles.caption}>
        <span className={styles.key} aria-hidden="true">
          <span>
            <svg viewBox="-8 -8 16 16" focusable="false">
              <circle r="6.5" className={styles.disc} />
              <circle r="1.4" className={styles.sunDot} />
            </svg>
            Sol
          </span>
          <span>
            <svg viewBox="-8 -8 16 16" focusable="false">
              <circle r="6.5" className={styles.disc} />
              <path d="M0 -6.5 A6.5 6.5 0 0 1 0 6.5 A3 6.5 0 0 0 0 -6.5 Z" className={styles.moonShadow} />
            </svg>
            Luna
          </span>
        </span>
        <span>{copy.today}</span>
        <span hidden={!copy.next}>{copy.next}</span>
        {newsletterOpen && <a href="#notas">Recibe una nota en cada lunación</a>}
      </figcaption>
    </figure>
  );
}
