import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { NOTES } from "../lib/notes";

export const notesByDate = NOTES.map((note) => {
  const slug = note.href.split("/").at(-1);
  const base = path.join(process.cwd(), "content", slug ?? "");
  const file = existsSync(`${base}.mdx`) ? `${base}.mdx` : `${base}.md`;
  const frontmatter = readFileSync(file, "utf8").split(/^---\s*$/m)[1];
  const date = frontmatter?.match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
  if (!date) throw new Error(`Missing publication date for ${note.href}`);
  return { note, date };
})
  .sort((a, b) => b.date.localeCompare(a.date) || a.note.href.localeCompare(b.note.href))
  .map(({ note }) => note);
