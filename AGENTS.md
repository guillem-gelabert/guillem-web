## Project

**Guillem Web**

Created 2026-05-04.

A personal brand website for Guillem, a developer targeting roles in data journalism, data visualization, creative development, and adjacent studio work. It is not a generic portfolio site: the site itself needs to communicate visual taste, technical craft, and curiosity before a visitor reads much copy.

The initial release is intentionally ultra-minimal. It will ship as a single-page React site centered on a variable-font hero and a GitHub link, with later expansions for project showcase, point-of-view/about content, contact, and eventually long-form data-story or technical writing.

**Core Value:** The website must immediately signal that Guillem is a highly creative developer with strong technical ability and broad curiosity about the kinds of subjects that power compelling data stories.

### Constraints

- **Tech stack**: React — already decided for implementation.
- **Structure**: Single page for the first release — expand only after there is a finished data story to support broader content.
- **MVP scope**: Hero plus GitHub link only — the narrowness is intentional to force clarity and strong execution.
- **Hosting**: Railway — deployment target is already chosen.
- **Positioning**: Must feel like Guillem before any text is read — this constrains visual and interaction decisions more than conventional portfolio norms.

## Technology Stack

Technology stack not yet documented. Will populate after codebase mapping or first phase.

## Conventions

### Working agreements

- Get the core behavior working before polishing it.
- Update `_pm/kanban.md` when completing tasks.

### Articles

- Internally, each homepage entry is an **article**. An article can be a **project** or a **post**. The homepage grid of articles is the **article list**. Its visible filter labels are **All**, **Projects**, and **Posts**.
- Every article must have a thumbnail image, a title, 100–310 characters of card body copy, and at least two distinct tags.
- Guillem must explicitly set the design direction for every new article. Record his direction with the article before implementation. If he has yet to choose a direction, ask him before building or publishing the article. Use a shared or existing design only when he explicitly chooses it for that article.

### Test gate

Run `npm run test:all` before committing or deploying changes to content, routing, or draft handling. It runs unit tests, a clean production build, assertions against the generated HTML, and Playwright in that order. Playwright alone runs against the dev server, where drafts are visible. The production HTML checks in `tests/build/prerender.test.ts` verify what the deployed build excludes.

## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.

## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
