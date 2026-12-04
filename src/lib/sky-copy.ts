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

export function describeSky(sky: SkySnapshot, newMoon: Lunation, fullMoon: Lunation) {
  const today =
    `Hoy, ${dayMonth.format(sky.date)}, el Sol está en ${sky.sun.sign} y la Luna en ${sky.moon.sign}. ` +
    `${capitalize(sky.phase)}: ${PHASE_MEANING[sky.phase]}.`;

  const upcoming = newMoon.date < fullMoon.date ? { name: 'luna nueva', ...newMoon } : { name: 'luna llena', ...fullMoon };
  const next = `Próxima ${upcoming.name}: ${dayMonth.format(upcoming.date)}, en ${upcoming.sign}.`;

  return { today, next };
}
