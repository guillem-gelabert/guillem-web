import type { MetadataRoute } from "next";
import { allPosts, isVisible } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { postPath } from "@/lib/locales";

/**
 * Trailing-slash decision (06-RESEARCH.md Pitfall 8 / plan 06-05 interfaces
 * §"Measured trailing-slash mismatch"): Next resolves the landing's own
 * `alternates.canonical: "/"` to the BARE ORIGIN — no trailing slash — while
 * `new URL("/", SITE_URL).toString()` always emits one. That is two spellings
 * of the same page. This sitemap normalises the site-root entry to the
 * canonical's spelling (no trailing slash) so the two surfaces agree. Plan
 * 06-07 keeps every canonical on this same spelling and plan 06-09 asserts
 * both surfaces agree.
 */
const abs = (path: string) => new URL(path, SITE_URL).toString();
const SITE_ROOT = SITE_URL.origin; // no trailing slash — see decision above

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = [
    { url: SITE_ROOT },
    { url: abs("/cv") },
  ];

  const postEntries = (await allPosts()).filter(isVisible).map((post) => ({
    url: abs(postPath(post.slug)),
    lastModified: post.frontmatter.date,
  }));

  return [...staticEntries, ...postEntries];
}
