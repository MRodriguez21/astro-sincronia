import type { Metadata } from 'next';
import { site } from '@/config/site';

export const SITE_URL = 'https://astro-sincronia.vercel.app';
export const HOME_TITLE = `${site.name}: astrología psicológica y evolutiva`;

type PageMeta = {
  /** Page title; the layout appends " | AstroSincronía". Omit for the home page. */
  title?: string;
  description?: string;
  /** Route path with trailing slash, e.g. "/sesiones/". */
  path: string;
  /** Keep this page out of search results. */
  noindex?: boolean;
};

/** Per-page metadata: title, description, canonical URL and Open Graph. */
export function pageMetadata({ title, description = site.description, path, noindex = false }: PageMeta): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : HOME_TITLE;
  return {
    title: title ?? { absolute: HOME_TITLE },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'es_419',
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
