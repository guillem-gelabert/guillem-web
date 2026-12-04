import assert from "node:assert/strict";
import { statSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { NOTES } from "../../lib/notes.ts";
import { projectCard, WORK } from "../../lib/work.ts";

const publicDir = path.join(import.meta.dirname, "..", "..", "public");

test("every homepage article has a thumbnail, title, 100–310 characters of body copy, and two tags", () => {
  const entries = [
    ...WORK.map((entry) => ({ ...entry, ...projectCard(entry) })),
    ...NOTES.map(({ href, title, subtitle, shot, tags }) => ({
      href, title, body: subtitle, shot, tags,
    })),
  ];
  const failures: string[] = [];

  for (const { href, title, body, shot, tags } of entries) {
    const problems: string[] = [];
    if (!title.trim()) problems.push("missing title");
    const length = Array.from(body.trim()).length;
    if (length < 100 || length > 310) problems.push(`body has ${length} characters (expected 100–310)`);
    const tagCount = new Set(tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean)).size;
    if (tagCount < 2) problems.push(`has ${tagCount} distinct tags (expected at least 2)`);

    if (!shot) {
      problems.push("missing thumbnail");
    } else {
      const file = path.resolve(publicDir, `.${shot.src}`);
      if (
        !shot.src.startsWith("/") ||
        !file.startsWith(publicDir + path.sep) ||
        !/\.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(file) ||
        !statSync(file, { throwIfNoEntry: false })?.isFile()
      ) {
        problems.push(`thumbnail does not point to an image in public (${shot.src})`);
      }
    }

    if (problems.length) failures.push(`${title || href}: ${problems.join(", ")}`);
  }

  assert.equal(failures.length, 0, failures.join("\n"));
});
