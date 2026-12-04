/**
 * Content values that still need confirmation start with "[PENDIENTE]".
 * Strip the marker for display and flag the value so it can be styled
 * (dashed underline) and found before launch.
 */
export function pending(value: string): { text: string; pending: boolean } {
  const match = value.match(/^\s*\[PENDIENTE\]\s*/);
  return match ? { text: value.slice(match[0].length), pending: true } : { text: value, pending: false };
}

export const PENDING_TITLE = 'Dato pendiente de confirmar';
