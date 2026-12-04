import { cache } from "react";
import { allPosts, findBySlug, isVisible } from "@/lib/content";

export const articleForSlug = cache(async (slug: string) =>
  findBySlug((await allPosts()).filter(isVisible), slug),
);
