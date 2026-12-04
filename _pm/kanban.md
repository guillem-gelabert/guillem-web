# Kanban

A lightweight, human-scannable task board — seeded from `.planning/ROADMAP.md`'s phase list.
`.planning/` (STATE.md, ROADMAP.md, REQUIREMENTS.md) remains the single source of truth for
detailed execution state; this file exists only to honour the working agreement in `AGENTS.md`
("Update `_pm/kanban.md` when completing tasks") with something simple and obvious, not to
duplicate `.planning/`'s detail. Update the three lists below when a phase or plan completes.

## Done

- **Embeddings thumbnail** — the resting and colour states use the same football radar screenshot. The grayscale asset has a new URL to bypass cached copies of the old artwork.

- **Hempton credit-spread update** — added the TLDR update and CDS definition, with dotted glossary links in the article body and a simplified weekly chart with seven date ticks.

- **Article URLs** — English, German, and Catalan articles now use their own
  root-level slugs. The old whataboutisms URL redirects permanently, and
  missing articles use the global 404.

- **Whataboutisms article** — added card copy and tags, and inset the article
  header below the iPhone safe area. The glyph test now allows the back
  arrow without requiring a forward arrow.

- **Article card links** — one link per article wraps the circle and square.
  Both shapes are clickable, with the gap left inert and an accent outline
  on keyboard focus.

- **Article thumbnails** — all use a linear-light grayscale base and a
  Floyd–Steinberg dithered reveal with four levels per RGB channel. The PAD
  thumbnail keeps its existing crop and uses a larger reveal to match its zoom.

- **Article list on phones** (2026-12-04) — landscape alternates a light circle-square
  row and a dark square-circle row. Portrait stacks each circle above its square and
  alternates light and dark pairs. The title, body, and tags share a flex column
  that can grow to fit longer descriptions. The embeddings article uses the
  supplied football radar thumbnail, with the colour version revealed on interaction.

- **Embeddings article, interactive 5 as a PES 6 comparison screen** (2026-11-11) — the player
  radar compares exactly two players in the style of PES 6's Player Comparison, built from the
  PES-style sprites in `public/figures/what-are-embeddings/pes-ui/`: blue title bar, floodlit
  stadium (`stadium.jpg`), a large hexagon radar in the middle, the two avatars at the edges and a
  small card under the radar for each (position, number, name picker, flag, country). Exact
  numbers in axis tooltips and a screen-reader table. The players turn slowly and cycle sway → an
  extra (hand gesture, overhead warm-up, side stretch, quick footwork) → sway, crossfaded; each
  has a three.js contact shadow, and a depth-only pitch plane 4.5 cm above the stud tips sinks
  the studs into the grass. On phones the screen gets taller and stacks. Live.

- **Embeddings article, screen switch** (2026-11-11) — the Game Boy post changes screen as the
  reader goes: `<ScreenSwitch to="crt" />` before "A map in 3 dimensions" (NES colour TV:
  crt-perfect's scanlines and aperture grille, peach paper, Georgia body, Game Boy pixel
  headings) and `to="tft"` before "A map in all dimensions" (lcd-perfect's mesh and subpixels,
  tft-demo's panel, Georgia). Hard cut on the pattern and faces, 600ms fade on paper and ink
  (registered with `@property`); back again on the way up. Patterns ported from sinedied's
  perfect-retroshaders (MIT) in `components/screen-masks.ts`. The radar's avatars go full colour
  on the TFT.

- **Embeddings article, interactive 5: player radar** (2026-11-11) — `<PlayerRadar />` replaces
  placeholder 5. EA FC26 ratings on a 0–99 radar (6 headline or 29 search attributes, up to five
  overlays, full table), with each player standing above it as a PES 6 avatar from
  `~/Developer/personal/pes-avatars`, dithered into the page's four shades by its own shader.
  24 curated players baked by `scripts/bake-pes-players.py` (9.2 MB under
  `public/figures/what-are-embeddings/pes/`). CSP gains `blob:` in img-src/connect-src for the
  glTF textures.

- **Catalan locale + "El pitjor negoci del món"** (2026-11-10) — third locale `ca` at `/escrits`
  (`app/(ca)`, 404 at `/escrits/no-trobat`), language links and hreflang now list every twin
  instead of assuming one. The Hempton post shipped in Catalan, English and German under
  `translationKey: ai-worst-business`. No Catalan OG card yet: `/escrits` uses the English one.
- **`theme: mazzucato`** (2026-11-10) — `components/value-screen.tsx` renders a post in the design
  system of the Value of Everything reader's summary (`~/Developer/personal/value-mazzucato`):
  navy page, dashed vermilion stripes, globe hero in Archivo, cream panel in Source Serif 4.
  Static (no parallax). Used by the three Hempton posts.

- **Embeddings article, Game Boy screen** (2026-10-14) — `theme: gameboy` renders a post through
  `components/gameboy-screen.tsx`: dmg-perfect's four-shade quantise and dot shadow as an SVG
  filter per block, the dot matrix as a fixed canvas, scrolling snapped to whole dots, Yore in
  Peril for headings, every length in dots. Theme CSS lives in its own file so globals.css's type
  budget stays the site's. The scroll-velocity ghosting was removed on 2026-10-19: mutating three
  `feOffset` `dy` values per block per frame re-ran every block's filter graph and made phones
  unusable.
- **Embeddings article palette** (2026-10-14) — the post now carries a `palette` front-matter
  field (paper #adc44f, ink #162d16), the colour Pau picked on gameboy.guillem.ch: 44% of the
  way from the DMG palette to the Pocket one. Validated as hex in `lib/content.ts`, applied by
  `components/post-palette.tsx` as a `:root` override on that route only.

- **Embeddings article** (2026-10-13) — finished in Guillem's voice, with six interactive
  placeholders, checked examples and primary sources; added a pixel-art thumbnail,
  social image and homepage link. Production build and focused browser checks pass.
  The full suite still includes older homepage/contact assertions that need updating.

- **Phase 1: Deploy Foundation & Design System** (2026-08-29) — live Next.js on Railway, the
  typographic design system, the scroll-driven heading trail.
- **Phase 2: Content Pipeline** (2026-08-31) — MDX/Markdown loader, `/writing` + `/texte` routes
  and indexes, the prose layer, i18n (hreflang/canonical/hreflang), draft visibility proven on
  both sides of the `NODE_ENV` boundary, full production-build test gate green. Live deploy
  confirmation is **pending** a push of the merged phase to `origin/master` — this plan's
  executor ran in an isolated worktree and did not push directly; see `02-07-SUMMARY.md`
  "Checkpoint decisions taken autonomously" for why.
- **Phase 3: Work List & Landing Skeleton** (2026-08-31) — landing view navigation and vertical
  work list, the featured slot's interim state, the backlog and contact stubs, `/cv` stub route.
- **Phase 4: The Case Study** (2026-08-31) — the ib-gdp-evolution case study shipped in both
  locales (`draft: false`), three committed figures, the featured slot now resolves to the real
  post with zero production code change, `/writing`'s `n = 0` launch gate closed. D-19 accuracy
  gate run on both languages (`fact-check.md`: 83 claims audited, 0 unsourced, all twelve named
  traps checked and passed). Live deployment confirmed directly against the Railway URL
  (`launch-gate.md`). Carried forward, unresolved: `HOME-01`'s positioning sentence and the
  user's editorial pass over both case studies — both block Phase 6's `FIND-02`.
- **Phase 5: Backlog** (2026-08-31) — curated backlog of three in-motion, range-widening items
  ("A data portrait of the Swiss commodity trade", "The house names of Zürich", "The Pudding,
  read as a corpus") shipped via `lib/backlog.tsx`, rendered by `BacklogList` in the work list's
  row grammar minus its affordances (no ordinal, no host line, no link), with a section-level
  `LAST_TOUCHED` date guarded two ways (build-time validator + repo-tier git/mtime freshness
  check). Phase 3's backlog stub is deleted, not kept as a dead fallback (D-13), proven absent
  from production HTML. Full suite green from a clean build: 102 unit / 22 build-tier / 127
  Playwright, `npx tsc --noEmit` clean, lint at its one known deferred error. Live deployment
  confirmed directly against the Railway URL — three item names, the date, and the absence of
  both stub strings all verified in the fetched production HTML (`launch-gate.md`). Carried
  forward, unresolved: the backlog item copy is drafted, not reviewed (`COPY_REVIEWED = false`,
  D-14's third tripwire, with a one-edit veto flag on item 3) — joins `HOME-01` and the
  case-study editorial pass as a blocker on Phase 6's `FIND-02`. Two interim surfaces remain
  (contact stub, `/cv`), both Phase 6's.

- **Phase 6: CV, Contact, Photo & Discoverability** (2026-09-01) — the milestone's last phase, and
  the one that closes v1.0. Shipped: localised server-rendered 404s (`CR-01`, closed), six real
  security headers whose delivered CSP is byte-identical to the unit-tested string, `/cv` with a
  portrait slot and three CV sections, a three-channel contact block with an entity-encoded email
  rendered from one component on two surfaces, `sitemap.xml` and `robots.txt`, per-route metadata on
  the `guillemgelabert.com` canonical, committed OG cards including one per post, and the replaced
  favicon.

  Then, by the owner's instruction, **every outstanding user-supplied value was filled with lorem
  ipsum** and a generated tone panel (never a face) so the whole site renders at full length before
  the copy exists. That required a fourteenth launch-gate row: `PLACEHOLDER_CONTENT` in
  `lib/placeholder.ts`. Without it the gate's biconditional — which had been testing whether values
  are *filled* as a proxy for whether they are *real* — would have started **demanding** an indexable
  site over a lorem-ipsum CV.

  Three defects were found by curling the live deploy during the phase's own audit rather than by any
  test: the per-post OG cards were built, committed and never served; both localised 404s rendered
  the site name twice in their `<title>`; and the test suite had been silently adopting another
  project's dev server on port 3000. All three fixed, with the assertions that missed them
  strengthened.

  **The site is deliberately not indexed.** Everything still blocking is copy and all of it is the
  user's: five placeholder values and three copy reviews. There is no engineering work left between
  here and an indexed site. One page finishes it —
  `.planning/phases/06-cv-contact-photo-discoverability/HANDOFF-user-supplied.md`.

## In Progress

- (none)

## Done since v1.0

- **Readable article card typography** (2026-12-04) — removed copy-length font fitting, increased mobile card padding, and set mobile body text to `1.2rem`. Cards grow when the copy needs more height. Tags reverse the square's colours.

- **Article copy minimum** (2026-12-04) — lowered the minimum card body length to 100 characters.

- **Article list copy and tags** (2026-12-04) — added Guillem's copy and tags to the Mallorca, PAD, Hempton, and embeddings cards and removed “COMMENT” from the Hempton card title.

- **Article terminology** (2026-12-04) — recorded that projects and posts are articles and the homepage grid is the article list. The filter labels remain All, Projects, and Posts.

- **Homepage post order** (2026-12-04) — sorted the post cards newest first by their publication dates in both All and Posts.

- **Homepage card hit areas** (2026-12-04) — limited pointer interaction to the square and circle, made the square the keyboard link and removed its arrow, centred and enlarged the mood cube thumbnail, and added a white shadow to the filter rule.

- **Homepage card type caps** (2026-12-04) — capped titles at 36 px and body copy at 19 px at the default root size. Card text still shrinks to fit.

- **Post thumbnails** (2026-12-04) — added the shrug emoji for “What about whataboutisms?” and Guillem's mood cube image for “How are you doing?”.

- **Homepage entry requirements** (2026-12-04) — consolidated agent instructions in `AGENTS.md`, recorded Guillem's design approval rule, and added a unit test for entry thumbnails, titles, body length, and tags.

- **Landing: the story replaces the case study** (2026-09-09) — the landing slot showed
  `components/landing/featured-slot.tsx`'s interim copy ("The case study is being written"), a
  promise rather than a piece of work. It now shows what is published.

  The bottom-right corner is one object: a **disc** that is the story's own thumbnail, masked to a
  circle (`object-fit: cover` + `border-radius: 50%`), sized `min(100cqw, 100cqh)` of the box's
  content box so it crosses none of the padding edges. The **headline rings it from outside** on an
  SVG `textPath` — the only `<svg>` the site ships, and the one sanctioned exception to the
  zero-icons rule, because there is no CSS for type on a curve and a picture of the words would
  stop being text. **The whole disc is the link**, via a stretched `::after` on the headline's own
  anchor, so the accessible tree still holds one link named by its headline. The **disc carries the
  scroll trail** — the shared driver in `smear-heading-provider.tsx` now writes either
  `text-shadow` or `box-shadow`, and because `box-shadow` respects `border-radius` a round element
  smears as a trail of circles. The headline itself stays flat.

  `lib/work.ts` gained a `shot` field (`WorkShot | null`) and is the one source for the disc and
  for *Watch People Die Live*, which sits under it as a second title link. **The case studies are
  deferred, not dropped**: `featured-slot.tsx`, `CASE_STUDY_SLUG` and both case-study MDX files all
  stay put, and `/writing/the-chart-therefore-changes` still ships — only the landing stopped
  resolving them, so the route is no longer async and reads nothing from `content/`.

  Three things found by measuring rather than by looking. The second link was a **14px-tall target**
  (under WCAG 2.5.8's 24px floor), now a block anchor whose 3px padding does that job and the
  visual separation in one declaration. The picture was **swallowing every click** on the disc —
  it is a positioned element after the headline in DOM order, so it painted over the hit area;
  `pointer-events: none` on it and on the arc's own box, with only the disc's `::after` and the
  glyphs' own fill opting back in. And the trail was **clipped flat at the fold**: the scene's
  `overflow: hidden` became `overflow-x: clip` + `overflow-y: visible` (the one legal pairing, and
  the pattern `#scroll-root` already uses), plus a `z-index` so the mirrored scene below cannot
  paint over what escapes. That lift then leaked the thing the scene's clip was really holding:
  `.seam-grain-field` is `250vmax` square — 4868px tall at 1440x900 — and its box started counting
  toward the scroller, growing the page from 1800px to 3478px, i.e. 1678px of empty scroll under
  the composition. The clip belongs on `.grain` (which is `inset: 0`, so its box IS the scene's),
  where it holds the field without closing the scene to the trail. `tests/landing-trail.spec.ts`
  now asserts the page is exactly as tall as its two scenes; "taller than one viewport" was green
  throughout.

  **Test debt paid down as a side effect**, not by choice: six Playwright tests were **failing on
  HEAD** before any of this, all describing the pre-seam landing — a work list, an obfuscated
  email, `zero <section>/<img>` in `<main>`, an `h1.text-display` the nameplate no longer carries,
  a `h2.section-head`/`#work` sweep resolving to `null`. Retargeted at what the seam actually
  ships. 23 Playwright failures down to 17, no regressions in any tier.

  **Two things still open.** The copy over the disc is white on a light chart and unreadable — the
  thumbnail is being remade (square, 1600x1600, important content inside the inscribed circle,
  since the mask hides the corners). And the copy overhangs the disc onto the seam's light paper
  side on phones, where white type disappears; it predates this change and this change shrank it at
  every narrow viewport measured, but it is not fixed.

### Landing: the story over the tagline — 2026-09-12

The featured story's curved title printed through the tagline on a 402x874 iPhone. The story's cap
divides the room it has by **`(--arc-scale + 1) / 2`, not `--arc-scale`** — the ring of type is
centred on the box, so only half its excess hangs above — and the box's own padding supplies the
gap, since cq units resolve against the content box. `tests/landing-phone-portrait.spec.ts` holds it.

### Landing: the featured story loses its standfirst — 2026-09-12

The story's annotation printed between the arc and the disc; it is gone. The corner is the picture
and its headline now. The data is untouched — `lib/work.ts` still carries `annotation` and the
"More work" pairs still print it below the fold; only this slot stopped rendering it.

Three things depended on it, and the interesting one is that **the component's own comment
predicted it**: that `<p>` was the landing's last `.max-w-prose`, kept partly so
`tests/landing-viewport.spec.ts`'s "the measure holds" sweep had something to read. That check
moved to `/cv` rather than being relaxed to tolerate zero matches — a sweep that passes on a page
with nothing to sweep is the failure mode `03-VALIDATION.md`'s rule 1 exists to prevent, and the
measure is a site-wide contract, not a landing one.

`tests/landing-trail.spec.ts`'s "the body face does not trail" went red on `null` rather than
quietly passing, because its `read()` helper returns null instead of throwing — the same property
that caught three stale selectors when the seam first shipped, earning its keep a second time. The
standfirst was swapped for the badge there rather than deleted: that list proves everything in the
box except the disc stays flat, and dropping a line shrinks what it proves.

Geometry unchanged, measured: disc 163px, 27px clear of the tagline, arc type 17.4px on a 17 Pro —
everything in that corner is absolutely positioned, so removing an in-flow sibling moved nothing.
Suite back at its baseline 185/15 after the two fixes (one run showed a third failure at 393x852; 16/16 on repeat, a
flake).

### Landing: safe areas on iOS Safari — 2026-10-02

Background full-bleed, content safe: the grain paints to the physical edges, only the two corner
stacks read `env(safe-area-inset-*)`, and the story corner adds Safari's toolbar band
(`--chrome-bottom`) so it stops above the URL bar. Unscrolled, iOS Safari shows the body colour
in the strip behind the status bar, not the page, so on a phone running iOS WebKit
(`@supports (-webkit-touch-callout: none)`) the body is white, the first scene's grain fades to
white over its top 2rem, and the nameplate drops by 1rem (the fade's fainter half already reads
as plain grain) so plain grain sits between fade and name. Chrome, Firefox and Edge on iOS paint their own bar, so a head script in
`app/(en)/layout.tsx` flags them (`data-ios-browser`) out of that; they get 0.04em above the name
instead of 0.019em, because the hard edge against their dark bar reads tighter. Checked in the
iPhone 17 Pro simulator (iOS 26.5); Chrome on iOS needs a phone check.

The toolbar band is `100lvh` minus the **measured** visible height
(`components/seam/use-visible-height.ts`, the smallest `visualViewport.height` seen) rather than
`100svh`: some iOS loads report svh taller than the visible area, which put the "New story" badge
under Chrome's toolbar. The story corner shrinks to fit, with the disc held above 110px. Checked on
the 17 Pro and 12 mini simulators and Chrome on a 17 Pro.

### Landing: lorem writing entries removed — 2026-10-02

The seven lorem pairs (three posts, three TILs, one book review) are gone from the projects grid;
`lib/notes.ts` keeps the `NoteEntry` type and an empty `NOTES` so real pieces drop straight in. The
grid holds one real project now, so the checkerboard test stands up five copies of it to have rows,
and the type-scaling test compares one column against two rather than the shipped count. A pair's side is now capped at 24rem (`--pair-max-side`,
or the scene's height in a short window), so the lone real project no longer fills a whole column.

### Landing: towards the poster mockup — 2026-10-02

The landing moves toward the owner's mockup. Tagline `DATA / VISUALISATION / JOURNALISM` (slashes
are generated content, so the element's text is still the constant the meta description compares
to). The standfirst is back under the disc, right-aligned caps with a
short rule, in a 6rem band the disc gives up (`--standfirst-room`, `--disc-center-y`); hidden on
phones, where the disc keeps the height. PROJECTS has the short rule above it. Project squares are
title + outlined chips + an arrow that is the link; the two body paragraphs are gone. The backlog
is a red wedge (`components/landing/backlog-wedge.tsx`) in the mirrored scene's bottom-left, its
hypotenuse parallel to the seam (`aspect-ratio: tan(--seam-angle)`), listing the names from
`lib/backlog-store.ts` (DB when there is one, the three seeds otherwise) with square/circle CSS
bullets; a straight band on phones. The mockup's five backlog items were not added: `lib/backlog.tsx`
is held to exactly three two-field items by `tests/unit/backlog.test.ts`, and they need descriptions.
No thumbnails generated; circles without a shot stay a flat fill. The sphere shading over both circles is no longer the 150/280px PNGs
(1.4–2.6 CSS px per dot on a desktop): `components/landing/sphere-shading.tsx` computes the shadow
(Lambert, light at 230°/65°) and the highlight (elliptical blob) — both fitted to the old maps — and
Floyd–Steinberg dithers them on a canvas at the circle's own width, one dot per CSS pixel. The seam background does the same
(`components/landing/grain-ink.tsx`): the PNG is still the first paint, then a canvas redraws the
ramp (measured off the PNG: ink density by angle only) at one dot per CSS pixel, reading the pivot
and rotation off `.grainField`'s box and transform — so the seam still turns with the aspect ratio
and the mirrored scene's flip comes for free. Both dithers jitter the threshold slightly (seeded)
to break Floyd–Steinberg's lattice.


- **Landing writing** (2026-09-25) — three posts, three TILs and one book review as pairs in the
  PROJECTS grid, after the projects (`lib/notes.ts`, rendered by `more-work.tsx`). Lorem ipsum,
  empty circles, no links; TILs and the review carry one tag each (TIL, Book), posts none. Every
  other grid row lays its pairs square-first (`pair-rows.tsx` reads rows off the layout, since the
  column count is auto-fill). Pair type is now pure cqw with no pixel floors and the square is a
  fixed 1:1 (`height`, `overflow: hidden`), so ~11px body / ~8px chips at two columns. Project copy
  trimmed to two short lines and its stack tags dropped. The gap inside a pair is the grid gap
  (`--pair-shape-gap: var(--pair-gap)`), so the checkerboard has one spacing throughout.
  Then a second checkerboard: even rows square-first, odd rows circle-first, and pairs alternate
  black/white by (row + column) — `pair-rows.tsx` sets `data-flipped` and `data-tone`.
  Hover repaints the whole pair in its own hue at the featured badge's saturation/lightness
  (#EE0000 = hsl(0 100% 46.7%)), hues stepped evenly from the badge's red, black or white type by
  contrast — `hoverStyle()` in `more-work.tsx` writes them inline. The gutters are
  `--edge` (with `--pair-ideal` cut to 32rem to keep 2/3/4 columns at 1440/1920/2560).

- **Writing: "What Are Embeddings" is published** (2026-09-27) — `/writing/what-are-embeddings` is
  live as prose only. The six interactives (port map, subpixel colour chooser, RGB cube, NES palette
  quantiser, Wave Race riders, player radar + search) are still `{/* TODO */}` comments in
  `content/what-are-embeddings.mdx`, and the Wirtz shortlist ships as a static table. Everything from
  Wave Race on was rewritten against `voice.md` and `content/what-are-embeddings.skeleton.markdown`;
  lines 1–54 got typo and compile fixes only. `tests/writing-index.spec.ts` now expects three entries
  on `/writing`, newest first.

- **Writing: colour-depth explorer in "What Are Embeddings"** (2026-11-05) — placeholder 2 is now
  `<ColourDepth>` (`components/mdx/colour-depth/`): a depth slider snapping to 1, 2, 3, 4, 8 and 16 bits drives a three.js RGB cube
  (one point per colour the picture uses at that depth, selected colour reached by an R → G → B path in
  the channel colours), a hover loupe on the picture, the Nintendo World Cup cover quantised live (click to pick a colour), stats, and R/G/B sliders
  snapped to the depth. Styled as an NES screen (black backdrop, white-framed windows, NES palette,
  framed meter sliders) in Departure Mono at 11px
  (`app/fonts/departure-mono.ts`, OFL, 22 KB woff2). Exempt from the Game Boy quantiser via `.colour-depth`; the dot grid still covers it.
  `three` is a new dependency, loaded only on this route. Tests: `tests/unit/colour-depth.test.ts`,
  `tests/colour-depth.spec.ts`.

- **Writing: indexes removed** (2026-11-11) — `/writing`, `/texte` and `/escrits` are gone (they
  now 404 via the global boundary); posts and the per-locale 404 pages stay. Post and 404 back
  links now go to `/` (`← Guillem Gelabert`), the sitemap and the unused `ContentsNav` dropped the
  index entries, and `indexPath`/`indexAlternates` plus the index-only UI copy left `lib/locales.ts`.
  `tests/writing-index.spec.ts` deleted; the build tests that read the indexes now read the posts.
- **Sphere shading lit from the mouse** (2026-11-11) — every shaded circle (grid and hero disc)
  takes a point light at the pointer, 3 radii above the page, eased over ~50 ms; rest light (no
  pointer, touch, reduced motion) is the old upper-left one. Floyd–Steinberg replaced by a 64×64
  void-and-cluster blue-noise threshold tile (`scripts/make-blue-noise.mjs` →
  `components/landing/blue-noise.ts`) so the grain holds still while the light moves. Maps are
  now black/white on transparent, so the darken/lighten blend modes are gone.
  Then made physical: shadow is hemisphere ambient + Lambert (`AMBIENT` 0.3, falling to 0 opposite the light, so the dark side keeps a gradient) under an exposure of 1.3, and
  the highlight is Blinn–Phong (N·H)^12 at peak 0.22 (toned down from 0.6) instead of the fitted ellipse. Hover colour
  fade slowed from 220 ms to 500 ms (grid and hero disc).
- **Hempton post: DeepDream background** (2026-11-11) — seamless 1024px DeepDream tile (TF
  tutorial: InceptionV3 mixed3+mixed5, octaves) grown from the mazzucato stripes, made tileable
  by wrap-padding inside the gradient tape (`scripts/deepdream-tile.py` →
  `public/backgrounds/hempton-dream.webp`, 447 KB). Repeated under the stripes at 22% opacity;
  body text contrast stays ≥ 8.3:1.
- **Hempton post: mazzucato theme removed** (2026-11-11) — the post (EN/DE/CA) now renders
  through the plain post layout; only the DeepDream tile stays, via a new `backdrop` front-matter
  field (`components/post-backdrop.tsx`, fixed, 30% over white, ink ≥ 10:1). Deleted
  value-screen/value-background/value-screen.css, the Archivo and Source Serif 4 fonts, and
  `tests/value-screen.spec.ts` (replaced by `tests/post-backdrop.spec.ts`).
- **watchpeopledie thumbnail: daylight globe** (2026-11-11) — re-rendered offline with a numpy
  port of the piece's globe shader and textures (`scripts/render-globe-thumbnail.py`): same
  camera as the old capture (44E 35N, fitted on the static cloud texture), sun moved to 50E 15N
  so Europe, Africa and Asia are lit; the three flashes kept in place. Alt text updated.
- **Hempton post: full-strength dream, white panel, no lead** (2026-11-11) — the DeepDream
  backdrop now runs at 100%; header and text sit on white panels one reading measure wide
  (`.backdrop-panel`, `.backdrop-text` in app/globals.css). A three-column desktop layout was
  tried and reverted the same day. New `hideStandfirst` front-matter keeps the lead off the
  page; it still feeds the meta description.
- **Hempton grid circle: DeepDream portrait** (2026-11-11) — his portrait (square crop) dreamed
  with the same script in photo mode (`--start`, `--edges reflect`; strengthened the same day to
  `mixed4,mixed5`, 100 steps × 4 octaves at 448px, for bigger dogs and eyes), saved as 640px WebP colour + linear-light greyscale (`public/work/hempton-dream*.webp`).
  The grid has no empty circle now.
- **Hempton post: pink-paper theme** (2026-11-11) — set like a business paper's article
  (`theme: pink-paper`, components/pink-paper.tsx + .css): salmon paper, centred 44rem column,
  blue kicker (new `kicker` front-matter, localised), Source Serif 4 display headline, thin
  rule, Georgia 20px body with teal links, grey sans meta. No masthead/logo/name. Replaces the
  DeepDream backdrop: `backdrop` field, post-backdrop component/CSS/spec and the tile removed
  (the dream stays as the grid thumbnail). Tests: `tests/pink-paper.spec.ts`.
  Then reworked into a newspaper front page (no masthead, no invented content): small-caps top
  bar + double rules, bold display headline, text in two justified hyphenated columns beside the
  DeepDream portrait as lead photo (new `leadImage`/`leadImageAlt`/`leadCaption`) and a pull
  quote from the post's own text (`pullQuote`), a bold "Guillem Gelabert, <date> —" byline opening the first paragraph (MDX `p`
  override), and A.I. for AI in the English post and its grid entry. (An "Inside" column of
  other posts was tried and removed the same day.)
  Then a boxed aside under the story (front-matter `aside: "worst-business"`, copy in
  `lib/asides.ts`, EN/DE/CA): the eight steps of the spiral (the owner's Catalan list,
  spellchecked and translated) beside ATC = AFC + AVC with every term defined, capex placed
  in average fixed cost and marginal cost in average variable cost. No headings, notes or
  examples beyond what was asked (an over-written first version was cut back). Moved the same
  day into a 22rem right-hand sidebar (steps over formula), with the list's numbers restored
  (preflight).
- **Language switch: flags** (2026-11-11) — `components/language-switch.tsx` shows an inline
  SVG flag (`components/flag.tsx`: Union Jack, German tricolour, senyera) instead of the words;
  the words stay as aria-label and title. Tests: `tests/language-flags.spec.ts`.

## Next

- **Complete homepage entry metadata.** Several existing entries need longer card copy or tags. The homepage entry test lists the gaps.

- **v1.0 is complete.** The next action is the user's, not an executor's: fill the five values, do
  the three copy reviews, set `PLACEHOLDER_CONTENT = false`, then follow the `FIND-02` flip
  procedure in `.planning/phases/06-cv-contact-photo-discoverability/launch-gate.md`.
  `npm run test:unit` names the outstanding rows at any point.

---
Seeded from `.planning/ROADMAP.md` on 2026-08-31 (Phase 2 Plan 7, `02-07-PLAN.md` Task 3).
