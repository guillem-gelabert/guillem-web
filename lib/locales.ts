import { LOCALES, type Locale, type PostEntry } from "./content.ts";

export function postPath(slug: string): string {
  return `/${slug}`;
}

export function otherLocales(locale: Locale): Locale[] {
  return LOCALES.filter((other) => other !== locale);
}

/**
 * hreflang alternates for a post and its twins. x-default is the English
 * twin when there is one, otherwise the post's own URL, so it never points
 * at a path that would 404.
 */
export function postAlternates(entry: PostEntry, twins: PostEntry[]): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const post of [entry, ...twins]) {
    languages[post.frontmatter.lang] = postPath(post.slug);
  }
  languages["x-default"] = languages.en ?? postPath(entry.slug);
  return languages;
}

/** PostMeta's language links for a post's twins. */
export function translationLinks(twins: PostEntry[]): { locale: Locale; href: string }[] {
  return twins.map((twin) => ({
    locale: twin.frontmatter.lang,
    href: postPath(twin.slug),
  }));
}

const DATE_LOCALE: Record<Locale, string> = {
  en: "en-GB",
  de: "de-DE",
  ca: "ca-ES",
};

export function formatPostDate(iso: string, locale: Locale): string {
  const formatter = new Intl.DateTimeFormat(DATE_LOCALE[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return formatter.format(new Date(`${iso}T00:00:00Z`));
}

type UiCopy = {
  /** The link to this locale's version, written in this locale. */
  readIn: string;
  notFoundHeading: string;
  notFoundBody: string;
  draftMarker: string;
  /**
   * The site-root back link (`← Guillem Gelabert`), added by Phase 3
   * Amendment A2. Deliberately identical in both locales — unlike every
   * other key here, this is a proper noun, and a translated variant would
   * be a different affordance for no gain. On German and Catalan pages the link carries
   * hrefLang="en", the one declared locale crossing: the landing genuinely
   * only exists in English (UI-SPEC § Localisation).
   */
  homeLink: string;
};

export const UI: Record<Locale, UiCopy> = {
  en: {
    readIn: "Read in English",
    notFoundHeading: "Not found",
    notFoundBody: "That piece doesn't exist here.",
    draftMarker: "Draft",
    homeLink: "← Guillem Gelabert",
  },
  de: {
    readIn: "Auf Deutsch lesen",
    notFoundHeading: "Nicht gefunden",
    notFoundBody: "Diesen Text gibt es hier nicht.",
    draftMarker: "Entwurf",
    homeLink: "← Guillem Gelabert",
  },
  ca: {
    readIn: "Llegeix-ho en català",
    notFoundHeading: "No trobat",
    notFoundBody: "Aquest text no existeix.",
    draftMarker: "Esborrany",
    homeLink: "← Guillem Gelabert",
  },
};
