'use client';

import { useEffect } from 'react';

/** A link to a question (e.g. #hora-de-nacimiento) opens its answer. */
export default function OpenFromHash() {
  useEffect(() => {
    const openFromHash = () => {
      const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      if (target instanceof HTMLDetailsElement) target.open = true;
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  return null;
}
