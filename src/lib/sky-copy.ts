import type { Phase, Sign, SkySnapshot } from './sky';

const PHASE_MEANING: Record<Phase, string> = {
  'luna nueva': 'momento de sembrar intenciones',
  'luna creciente': 'tiempo de dar los primeros pasos',
  'cuarto creciente': 'tiempo de decidir y actuar',
  'gibosa creciente': 'tiempo de ajustar y perfeccionar',
  'luna llena': 'momento de ver con claridad lo que creció',
  'gibosa menguante': 'tiempo de compartir lo aprendido',
  'cuarto menguante': 'tiempo de soltar lo que ya no sirve',
  'luna balsámica': 'descanso antes de empezar de nuevo',
};

const dayMonth = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long' });

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

type Lunation = { date: Date; sign: Sign };

/**
 * Caption for the sky wheel. `dated` is the build-time text: it names its
 * own date instead of saying "hoy", so it stays true if the page is served
 * days later without JavaScript; the browser replaces it with today's sky.
 */
export function describeSky(sky: SkySnapshot, newMoon: Lunation, fullMoon: Lunation, dated = false) {
  const date = dayMonth.format(sky.date);
  const meaning = `${capitalize(sky.phase)}: ${PHASE_MEANING[sky.phase]}.`;
  if (dated) {
    return { today: `Cielo del ${date}: el Sol en ${sky.sun.sign} y la Luna en ${sky.moon.sign}. ${meaning}`, next: '' };
  }

  const today = `Hoy, ${date}, el Sol está en ${sky.sun.sign} y la Luna en ${sky.moon.sign}. ${meaning}`;

  const upcoming = newMoon.date < fullMoon.date ? { name: 'luna nueva', ...newMoon } : { name: 'luna llena', ...fullMoon };
  const next = `Próxima ${upcoming.name}: ${dayMonth.format(upcoming.date)}, en ${upcoming.sign}.`;

  return { today, next };
}
