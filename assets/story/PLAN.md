# story.html plan: Shot, Sightline & Continuity Plan

Fourth view of the portfolio. Built with the `nano-banana-parallax` workflow
(Google demolab, Apache-2.0): five scenes, three image planes each, one scroll
progress value `p` drives every transform. All copy facts come from
`data/content.json` and `data/repos.json`. No people, faces, hands, logos,
brand marks, readable text, or recognisable commercial instrument designs in
any image.

## Style Anchor

> cinematic photograph moving from night to sunrise, cool teal and slate-blue
> ambient light with warm amber practical lamps, brushed steel, frosted glass
> and matte concrete, deep indigo shadows, fine 35mm film grain

The light arc follows the career arc: night lab (research) to an artificially
lit server aisle (field work) to blue-hour dawn (AI engineering) to sunrise
(contact).

Every prompt ends with the shared guard sentence:

> No people, no faces, no hands, no human figures, no logos, no brand names,
> no readable text, letters or numbers, no recognisable commercial instrument
> design.

## Timeline (scroll progress p)

| Window | Range | What happens |
|---|---|---|
| Cover rest | 0.00 - 0.16 | Giant title, top chrome hidden at p < 0.015, title fades 0.05 - 0.14 |
| T1 cover to research | 0.16 - 0.24 | Vertical tilt down, steel bench slab band hides the seam |
| Research rest | 0.24 - 0.40 | |
| T2 research to field | 0.40 - 0.48 | Lateral track right to left past a steel structural column |
| Field rest | 0.48 - 0.64 | |
| T3 field to AI | 0.64 - 0.72 | Vertical tilt down, brushed steel crossbeam band |
| AI rest | 0.72 - 0.86 | |
| T4 AI to finale | 0.86 - 0.92 | Vertical tilt up into the sky, concrete lintel band |
| Finale rest | 0.92 - 1.00 | |

QA stops: chapters `0.00,0.08,0.32,0.56,0.79,0.97`, transitions
`0.16:0.24,0.40:0.48,0.64:0.72,0.86:0.92`.

Both plates stay at `opacity: 1` during every transition. Scenes abut exactly
(outgoing moves by `-t * 100%`, incoming by `(1 - t) * 100%` on the same axis),
so there is no overlap and no double exposure. The wipe band travels slightly
faster than the seam (near-lens speed) and always covers it: it starts fully
offscreen at `t = 0` and leaves fully offscreen at `t = 1`.

## Scenes

### S1 Cover: night genomics lab

- Framing: centred headline over open space.
- z-scene: wide night-time molecular biology lab, long empty benches receding
  toward a tall dark window in the centre, cool blue-teal light, one warm amber
  task lamp pool far right. Centre 55% of the frame (vertical 25% - 75%) is a
  calm dark window wall for the title.
- z-mid: bottom-left bench corner with a rack of sample tubes and a glass beaker,
  bled off the bottom and left edges, top silhouette below 55% height, rising
  into the lower-left of the title (title sandwiched between z-scene and z-mid).
- z-near: top-right overhanging steel shelf with amber glass reagent bottles,
  bled off the top and right edges, empty below 30% height.
- Copy: title `Woongjae Jung`, line under it from `profile.tagline`.

### S2 Research: chromatin, macro study

- Framing: right-hand hero, copy pocket left.
- z-scene: macro photograph of a translucent glass sculpture of a DNA double
  helix wrapped around round histone spools (a chromatin model), standing on a
  dark lab bench in the right 45% of the frame, cool rim light on glass. Left
  50% is a soft out-of-focus dark lab wall.
- z-mid: bottom-left: blue-capped microtube rack on the bench edge, bled off the
  bottom edge, below 30% height.
- z-near: top-left: a few out-of-focus clear pipette tips hanging into frame
  from the top-left corner, bokeh, empty below 25% height and right of 30%.
- Copy (from `experience[1]`, `education[0]`, `publications[2]`): Yonsei
  epigenetics lab team lead 2017 to 2022, Python/R/Bash pipelines, Ph.D. 2022,
  first-author CTCF paper. Button opens the papers dialog.

### S3 Field: server aisle

- Framing: left asymmetry, copy pocket right.
- z-scene: long data-centre aisle seen off-axis, unbranded server racks with
  small cool blue status lights receding along the left 45%; the right half is
  a calm dark matte wall with a soft gradient of light.
- z-mid: bottom-right: coiled network cable spools and a closed plain steel case
  on a raised-floor tile, bled off the bottom and right edges, below 30% height.
- z-near: left edge: a thick bundle of cables hanging from the top-left corner,
  bled off top and left, out of focus, left 18% only.
- Copy (from `experience[0]`, `profile.award`): Illumina Korea since 2022, single
  technical bridge to HQ, DRAGEN, cloud, infrastructure, NGS pipelines, 2024 MVP
  Asia Middle East Region. Company name appears only as text, never as a logo.

### S4 AI engineering: desk at blue-hour dawn

- Framing: bottom-third cinema framing, copy pocket upper left.
- z-scene: an engineer's desk in front of a large window at blue-hour dawn, an
  out-of-focus generic city skyline low on the horizon (no landmarks), dark
  monitors with only a faint glow. The upper-left 55% is calm dawn sky.
- z-mid: bottom-left: a short stack of plain hardcover books with a small
  potted succulent, standing on the desk (the plate already holds the keyboard,
  notebook and mug on the right, so the mid layer moved to the open left side).
- z-near: top-right: trailing leaves of a hanging plant, bled off the top and
  right edges, out of focus.
- Copy: four featured repos from `data/repos.json` (opspilot-enterprise-agent,
  fieldrag-v3, claudex5-engineering-harness, serviceflow) with short factual
  paraphrases of their descriptions, plus a link to all projects.

### S5 Finale: rooftop at sunrise

- Framing: wide horizon, centred copy over open sky.
- z-scene: wide rooftop terrace above a low generic city at sunrise, warm haze
  on the horizon in the lower 30%, vast pale open sky across the upper 65%.
- z-mid: bottom-left: a wooden bench and concrete planter, bled off the bottom
  and left edges, below 28% height.
- z-near: right edge: a dark steel railing post with a potted olive branch,
  bled off the right and bottom edges, right 20% only.
- Copy (from `profile.intro`, `contact`): email, LinkedIn, GitHub, résumé dialog
  (rendered at runtime from `data/content.json`), links to the other three views.

## Transition wipe layers (RGBA bands, cropped to their alpha bounds)

| Id | Between | Shape | Prompt subject |
|---|---|---|---|
| w1 | S1 to S2 | full-width horizontal band, middle 30% height | dark steel lab bench slab edge |
| w2 | S2 to S3 | full-height vertical column, centre 30% width | brushed steel structural column |
| w3 | S3 to S4 | full-width horizontal band | brushed steel crossbeam / cable tray |
| w4 | S4 to S5 | full-width horizontal band | concrete window lintel |

## Image prompts

All generated at 4K 16:9 with `gemini-nano-banana-3`. Scene plates use
`--background opaque`; mid, near and wipe layers use
`--background transparent --ref work/sN_scene_raw.png`.

### S1

- scene: Full-frame edge-to-edge 16:9 cinematic night photograph of a modern molecular biology lab: long empty lab benches recede toward a tall dark window in the centre of the frame, cool teal and slate-blue ambient light, one warm amber task lamp pool at the far right, brushed steel and frosted glass, deep indigo shadows, fine film grain. Keep the centre of the frame from 25% to 75% height a calm, dark, low-detail window wall so a giant title reads cleanly, and keep the bottom-left corner and the top-right corner simple so separate foreground elements can frame the view. {guard}
- mid: Matching the exact camera elevation angle, real-world scale, directional light and palette of the reference image: a close-up foreground lab bench corner with a plastic rack of sample tubes and a glass beaker, resting believably off the bottom-left edge of the 16:9 frame, occupying only the left 35% and keeping its top silhouette below 55% height so the rest stays completely empty and transparent. Realistic contact shadows, no white rim light, isolated on a completely transparent background, RGBA PNG. {guard}
- near: Matching the exact lighting, colour temperature and haze of the reference image: a close-up overhanging steel shelf holding amber glass reagent bottles, anchored strictly along the top-right corner and bleeding off the top and right edges of the 16:9 frame, leaving everything below 30% height and left of 60% width completely empty and transparent. Slight out-of-focus softness, dark ambient shadows, no white rim light, isolated on a completely transparent background, RGBA PNG. {guard}

### S2

- scene: Full-frame edge-to-edge 16:9 macro photograph in a dark night lab: a translucent glass sculpture of a DNA double helix wound around round histone spools, a chromatin model, stands on a dark lab bench in the right 45% of the frame, cool teal rim light catching the glass, warm amber glow far behind. Keep the left 50% a soft out-of-focus dark lab wall, calm and free of detail from top to bottom so text reads cleanly, and keep the bottom-left and top-left corners simple. {guard}
- mid: Matching the exact camera elevation angle, real-world scale, directional light and palette of the reference image: a close-up rack of small blue-capped microtubes on the bench edge, resting believably off the bottom edge in the left 40% of the 16:9 frame, keeping its top silhouette below 28% height so the upper area stays completely empty and transparent. Realistic contact shadows, no white rim light, RGBA PNG. {guard}
- near: Matching the exact lighting and colour temperature of the reference image: a few out-of-focus clear plastic pipette tips hanging into frame from the top-left corner, bleeding off the top and left edges, with soft bokeh, leaving everything below 25% height and right of 30% width completely empty and transparent. No white rim light, isolated on a completely transparent background, RGBA PNG. {guard}

### S3

- scene: Full-frame edge-to-edge 16:9 cinematic photograph of a long data-centre aisle seen off-axis: plain unbranded server racks with small cool blue status lights recede along the left 45% of the frame toward a soft glow, polished raised-floor tiles, slate-blue ambient light, deep indigo shadows, fine film grain. Keep the right half a calm dark matte wall with a gentle gradient of light, free of detail from top to bottom so text reads cleanly, and keep the bottom-right corner and the left edge simple. {guard}
- mid: Matching the exact camera elevation angle, real-world scale, directional light and palette of the reference image: coiled network cable spools and a closed plain steel equipment case resting on a raised-floor tile, believably off the bottom-right edge of the 16:9 frame, occupying the right 35% and keeping its top silhouette below 28% height so everything above stays completely empty and transparent. Realistic contact shadows, no white rim light, RGBA PNG. {guard}
- near: Matching the exact lighting and haze of the reference image: a thick out-of-focus bundle of black and blue cables hanging from the top-left corner, bleeding off the top and left edges, occupying only the left 18% of the 16:9 frame and leaving the rest completely empty and transparent. Dark ambient shadows, no white rim light, isolated on a completely transparent background, RGBA PNG. {guard}

### S4

- scene: Full-frame edge-to-edge 16:9 photograph at blue-hour dawn: an engineer's wooden desk in front of a large window, an out-of-focus generic city skyline sitting low on the horizon at 70% height, two dark monitors with only a faint cool glow on the right side of the desk, cool slate-blue sky warming to pale amber at the horizon. Keep the upper-left 55% of the frame calm open dawn sky, free of detail so text reads cleanly, and keep the bottom-right corner and top-right corner simple. {guard}
- mid: Matching the exact camera elevation angle, real-world scale, directional light and palette of the reference image: the near corner of the wooden desk with a plain dark keyboard, a closed notebook and a ceramic mug, resting believably off the bottom-right edge of the 16:9 frame, occupying the right 40% and keeping its top silhouette below 30% height so everything above stays completely empty and transparent. Realistic contact shadows, no white rim light, RGBA PNG. {guard}
- near: Matching the exact lighting and colour temperature of the reference image: trailing leaves of a hanging pothos plant, out of focus, anchored along the top-right corner and bleeding off the top and right edges of the 16:9 frame, leaving everything below 35% height and left of 70% width completely empty and transparent. Dark natural silhouette, no white rim light, isolated on a completely transparent background, RGBA PNG. {guard}

### S5

- scene: Full-frame edge-to-edge 16:9 photograph of a wide rooftop terrace above a low generic city at sunrise: warm amber haze along the horizon in the lower 30% of the frame, vast pale open sky across the upper 65% shading from soft peach to light blue, concrete terrace floor, fine film grain. Keep the centre and upper sky completely calm and free of birds, clouds with hard edges or detail so dark text reads cleanly, and keep the bottom-left corner and the right edge simple. {guard}
- mid: Matching the exact camera elevation angle, real-world scale, directional light and palette of the reference image: a wooden bench beside a concrete planter with low grasses, resting believably off the bottom-left edge of the 16:9 frame, occupying the left 35% and keeping its top silhouette below 28% height so everything above stays completely empty and transparent. Realistic contact shadows, no white rim light, RGBA PNG. {guard}
- near: Matching the exact directional light and haze of the reference image: a close-up dark steel railing post with a potted olive branch, anchored along the right edge and bleeding off the right and bottom edges of the 16:9 frame, occupying only the right 20% and leaving the rest completely empty and transparent. Dark ambient shadows, no white rim light, isolated on a completely transparent background, RGBA PNG. {guard}

### Wipes

- w1 (ref S1 scene): Matching the exact lighting and material palette of the reference image: a close-up full-width horizontal dark steel lab bench slab edge spanning continuously from the very left edge to the very right edge across the middle 30% height of the 16:9 frame, with completely empty transparent space above and below it and zero vertical supports. Solid opaque material across the full width, crisp top and bottom edges, no white rim light, RGBA PNG. {guard}
- w2 (ref S2 scene): Matching the exact lighting and shadow tones of the reference image: a close-up full-height brushed steel structural column spanning continuously from the very top edge to the very bottom edge across the centre 30% of the 16:9 frame, with completely empty transparent space on both the left 35% and right 35%. Solid opaque centre spine, dark natural shadows, no white rim light, RGBA PNG. {guard}
- w3 (ref S3 scene): Matching the exact lighting and material palette of the reference image: a close-up full-width brushed steel crossbeam carrying a cable tray, spanning continuously from the very left edge to the very right edge across the middle 30% height of the 16:9 frame, with completely empty transparent space above and below it and zero vertical pillars. Solid opaque material across the full width, crisp top and bottom edges, no white rim light, RGBA PNG. {guard}
- w4 (ref S4 scene): Matching the exact lighting and material palette of the reference image: a close-up full-width smooth concrete window lintel spanning continuously from the very left edge to the very right edge across the middle 30% height of the 16:9 frame, with completely empty transparent space above and below it and zero vertical pillars. Solid opaque material across the full width, crisp top and bottom edges, no white rim light, RGBA PNG. {guard}

## What actually shipped (generation log summary)

- 22 generation calls in total: 19 planned layers plus 3 re-rolls of layers that
  failed inspection.
  - s1 mid: the first beaker carried generated graduation numerals. Re-rolled as a
    plain flask with unlabeled tubes.
  - s3 mid: the first prop group carried its own spotlight halo on the wall.
    Re-rolled with "no spotlight, no light spill".
  - s4 mid: the first layer painted its own desk patch, which left a hard seam.
    Re-rolled as books and a succulent with no surface drawn.
- s2 near was mirrored with `clean-rgba --flip-x` to the top-right corner so the
  pipette tips frame the sculpture instead of the copy pocket.
- Final prompts are the ones in `work/prompts.json` at generation time; the
  prompts above are the plan and differ only in those three re-rolled mid layers.
- The S4 copy block has a soft feathered radial veil, and so does the cover line;
  on portrait screens the S2 and S3 copy blocks get the same veil. All 12 desktop
  contrast audits pass in English and Korean.

## Budget

19 planned generation calls (15 layers + 4 wipes) at an estimated $0.113 each,
about $2.15. Hard cap 70 calls in total including re-rolls; only layers that
fail inspection are re-generated; at most 2 concurrent calls. Every call is
logged to `work/gen-log.csv` (not committed).

## Delivery

- `story.html`, `assets/story/story.css`, `assets/story/story.js`,
  `assets/story/copy.json`, `assets/story/layers/*.webp`.
- Each layer ships as `-3840.webp` and a sharp-downscaled `-1920.webp`, chosen
  through `srcset` / `sizes`.
- QA hooks: `?p=<0..1>`, `?screenshot=1`, `?reducedMotion=1`.

## v2 images (2026-12-10): bioinformatics, servers, AI

Feedback on v1: the plates read as mood (night lab, desk, rooftop) and the
subject did not show. Rule for v2: every scene has a genome / server / AI symbol
as its hero, readable within a second. Copy, scroll structure and code paths are
unchanged; only layer bounds, the s5 copy position and the finale ink changed.

Style Anchor v2:

> cinematic photograph in a dark scientific computing space, deep navy and teal
> ambient light, data rendered as glowing light in four accent colours (emerald
> green, azure blue, amber yellow, coral red), fine film grain

| Scene | Hero symbol (z-scene) | z-mid | z-near |
|---|---|---|---|
| S1 cover | glowing four-colour DNA helix over a wall of sequencing-read bars, server rows below | flow cell chip + barcoded tube rack | fibre-optic bundle, glowing tips |
| S2 research | chromatin fibre on histone spools folded into two cohesin-ringed loops, red Hi-C triangle heatmap behind | 96-well plate + microtubes | pipette tips |
| S3 field | server aisle with four-colour base-sequence light streams pouring into racks, plain grey instrument at the base | cable tray with fibre and transceivers | rack door edge with status LEDs |
| S4 AI engineering | branching glowing node graph over a GPU server board with heatsinks | accelerator board corner | glowing cables and copper wire |
| S5 finale | data-centre hall, DNA helix rising into neural-network nodes, dark open sky on the left | rack-row corner block (v2 finish) | rack door edge reused from S3 |

Generation: 19 calls this round (#23-#41 in `work/gen-log.csv`). #23-#27 were
wasted on the v1 prompts (the prompt file had not been updated); #41 failed with
HTTP 402, image API prepaid credit depleted, so s5-mid and the four new wipe bands
were never generated. Stopgaps, all without generation calls:

- `s5-mid` ships as a fully transparent placeholder (empty box, always culled).
  S5 runs as a 2-plane scene.
- `s5-near` is a copy of the new `s3-near` rack-door edge.
- Wipes w1-w3 (steel slab, steel column, beam with cable tray) are kept from v1;
  `w4` is the v1 concrete lintel regraded dark and cool (`work/fill-v2.mjs`).

The finale plate is now dark, so the finale copy, the "Other views" label and the
wordmark use light ink; the copy block moved to the open left sky
(`left: 21vw`), and on portrait screens the S5 pan centres the helix and the copy
gets the same feathered veil as S2/S3.

### v2 finish (2026-12-10)

Credit was topped up, and the stopgaps were replaced with 5 generation calls (#42-#46, all ok;
cumulative 46/70):

- `s5-mid`: a corner block of rack rows (bottom-left, 0-45% x, 77-100% y). The generated block
  ended in a hard vertical crop, so its right ~10% is alpha-feathered into the hall haze
  (`work/fix-finish.mjs`). S5 is a 3-plane scene again.
- `w1`: horizontal bundle of black fibre cables with tie straps and teal glints (replaces v1 steel slab).
- `w2`: full-height front-on server rack with status LEDs (replaces v1 steel column).
- `w3`: ladder cable tray with cables and four-colour light strands (replaces v1 beam tray).
  The tray is an open lattice, so the gaps inside the band rows are filled with a dark
  navy back plate to keep the scene seam hidden.
- `w4`: circuit-board strip with heatsinks and teal traces (replaces the regraded concrete lintel).
- `s5-near` stays the S3 rack-door edge (it matches the hall racks; no call spent).
- `band` values in `TRANSITIONS` were re-measured with `inspect-alpha` (solid >85% span).

## v3 six scenes (2026-12-11)

Six scenes, five transitions. The new S4 tells the FieldRAG v3 story (an answer that
carries its sources and declines when the documents do not support one). Copy facts for
S4 come only from `data/content.json` `repo_overrides.fieldrag-v3.evidence` (README,
checked 2026-12-11) and `data/repos.json`; the button address is read from
`repos.json` at runtime and the button hides if the repo is not listed.

| Scene | Copy key | z-scene | z-mid | z-near |
|---|---|---|---|---|
| S1 cover | `cover` | s1 (kept) | s1 (kept) | s1 (kept) |
| S2 research | `research` | s2 (kept) | s2 (kept) | s2 (kept) |
| S3 field | `field` | s3 (kept) | s3 (kept) | **new: flow cell, bottom centre over the grey box on the plate** |
| S4 RAG (new) | `rag` | **new: document archive dissolving into a point cloud** | **new: retrieval beams into an answer panel with source tabs** | **new: paper fragments framing the edges** |
| S5 AI engineering (was s4) | `ai` | s5 (was s4) | **new: four GPU cards, bottom right** | s5 (was s4) |
| S6 finale (was s5) | `finale` | s6 (was s5) | **new: helix over rooftops, bottom left** | s6 (was s5, the S3 v2 rack door edge) |

Files were renamed with `git mv` (s5 to s6 first, then s4 to s5). Replaced v2 originals
(s3-near, old s4-mid, old s5-mid, w1-w4) are kept in `work/v2-replaced/` (not committed).

### Timeline (scroll progress p)

Track 1080vh (v2 900vh x 6/5), so a scene keeps the same scroll length as in v2.
Rests are 0.13 to 0.14 of p (v2: 0.14 to 0.16 of a track 5/6 as long, so ~0.16 x 900 = 144vh
then vs 0.13 to 0.14 x 1080 = 140 to 151vh now). Transitions are 0.07 (76vh, v2 72vh); the last one is 0.05 like v2's 0.06.

| Window | Range | What happens |
|---|---|---|
| S1 cover rest | 0.00 - 0.13 | title readable until 0.075, fades out 0.075 - 0.125; chrome appears at p > 0.0125 |
| T1 S1 to S2 | 0.13 - 0.20 | axis **down**, band w1 |
| S2 research rest | 0.20 - 0.33 | |
| T2 S2 to S3 | 0.33 - 0.40 | axis **left**, band w2 (vertical strip) |
| S3 field rest | 0.40 - 0.53 | |
| T3 S3 to S4 | 0.53 - 0.60 | axis **down**, band w3 |
| S4 RAG rest | 0.60 - 0.71 | |
| T4 S4 to S5 | 0.71 - 0.77 | axis **left**, band w4 (vertical strip) |
| S5 AI rest | 0.77 - 0.88 | |
| T5 S5 to S6 | 0.88 - 0.93 | axis **up**, band w5; `data-ink` flips at 0.8925 (a quarter into T5, the same relative point as v2's 0.875) |
| S6 finale rest | 0.93 - 1.00 | |

Axis order down, left, down, left, up: no axis three times in a row.

QA stops (`work/qa.sh`): chapters `0.00,0.06,0.265,0.465,0.655,0.825,0.97`,
transitions `0.13:0.20,0.33:0.40,0.53:0.60,0.71:0.77,0.88:0.93`,
reduced motion `0.00,0.265,0.465,0.655,0.825,0.97`.

### Wipe bands (stage B prompts fill the draft's brackets with these key colours)

| Band | Between | Axis | Strip | From colour | To colour |
|---|---|---|---|---|---|
| w1 | S1 to S2 | down | horizontal, top to bottom | deep navy with an emerald and azure helix glow | deep navy with teal and magenta fluorescence |
| w2 | S2 to S3 | left | vertical, left to right | deep navy with teal and magenta fluorescence | slate-blue data-centre navy with cool white light |
| w3 | S3 to S4 | down | horizontal, top to bottom | slate-blue data-centre navy with cool white light | dark navy with a soft teal point-cloud glow |
| w4 | S4 to S5 | left | vertical, left to right | dark navy with a soft teal point-cloud glow | deep navy with teal and amber circuit glow |
| w5 | S5 to S6 | up | horizontal, top to bottom, flipped after generation | deep navy with teal and amber circuit glow | dusky sky blue fading into deep navy |

T5 travels up (S6 enters from the top), so w5 is flipped vertically after generation
to put the S6 colour on top.

### Stage A placeholders (no generation calls; all replaced in stage B)

- `s4-scene`: the AI plate (now `s5-scene`) blurred 14px, brightness 0.5, saturation 0.85 (`work/fill-v3a.mjs`, sharp).
- `s3-near`, `s4-mid`, `s4-near`, `s5-mid`, `s6-mid`: fully transparent empty layers.
- `w1`-`w3`: v2 bands kept. `w4`: v2 `w2` (vertical rack column, because T4 runs on the
  horizontal axis). `w5`: v2 `w4` (circuit strip) colour-graded (hue -12, saturation 0.6, brightness 0.8).
- `box` values of the new layers in `SCENES` are planned positions, re-measured with
  `inspect-alpha` when the stage B layers land.

### Stage B prompts

`work/prompts.json` (not committed) holds the 곰박 draft subjects and the shared tail
verbatim; each layer adds a position and empty-area lead and the existing guard sentence.
Final prompt = lead + guard + subject + tail, assembled by `work/prompt-build.mjs`;
`work/gen-v3.mjs` runs them (2 concurrent, stage B cap 20 calls, cumulative 66,
stops on the first 4xx with no retry). Transparent layers and bands use
`--background transparent --ref work/<scene>_scene_raw.png`; `s4_scene` is opaque.
Generate `s4_scene` first, because `s4_mid`, `s4_near` and `w4` use it as their reference.

### Stage B: what shipped (2026-12-11)

15 generation calls (#47-#61 in `work/gen-log.csv`), all ok; cumulative 61/66 (overall cap 70).
11 planned layers, 3 re-rolls and 1 plate edit:

| Layer | Shipped | Calls | Note |
|---|---|---|---|
| s4-scene | document shelves on the left dissolving into a bright point cloud on the right; left third dark | #47 | |
| s3-near | glass flow cell, bottom centre (x 23-52%, y 51-100%), eight four-colour lanes | #48 | |
| s4-mid | blank glass answer panel with three tabs, beams fanning into the point cloud (x 47-100%) | #49, #58 | #49 tabs carried text-like line marks; re-rolled with "blank glass shapes, nothing drawn inside" |
| s4-near | paper fragments and node mesh on the top, right and bottom edges (x 27-100%) | #50 | |
| s5-mid | four accelerator cards in one row, bottom right, graph rising above (x 50-100%) | #51, #60 | #51 showed 8-10 merged cards with pseudo-label strips; re-rolled with "exactly four cards, plain unmarked shrouds" |
| s6-mid | small helix over rooftops, bottom left (x 0-36%, y 57-100%), opposite the plate's helix | #52, #59 | #52 came back as a hard-edged rectangular photo with its own sky; re-rolled as cut-out elements only |
| w1-w5 | four-colour base-pair mist bands (horizontal w1, w3, w5; vertical w2, w4) | #53-#57 | w5 flipped vertically (`work/flip-w5.mjs`) so the S6 colour is on top |
| s3-scene (edit) | the plate with the grey box at the rack foot removed | #61 | The flow cell hid most of the box, but a sliver showed right of the glass (x 48-51%); one edit call as the brief allows |

- All `box` values and `band` values in `story.js` were re-measured with `inspect-alpha`.
  The mist bands have a narrower solid spine than the v2 bands (w1 47-57%, w2 38-62%,
  w3 48-57%, w4 37-63%, w5 39-59%); every transition capture still shows no bare seam.
- `clean-rgba` writes alpha at quality 100, which made the new transparent layers 2-3x
  heavier than v2. They were re-encoded at the v2-finish settings (quality 86, alpha 92,
  `work/recompress-v3b.mjs`); `assets/story/` is 16.5 MB (v2 finish 7.4 MB) because S4 adds a
  full scene and the mist bands carry far more soft alpha than the v2 solid bands.
- The draft tail says "illustration". The new layers read as glossy 3D illustration next to
  the photographic v2 layers (S1, S2, S3 plate); kept as drafted, for 곰박 to judge.
- Replaced v2 files: `work/v2-replaced/` (s3-scene before the edit included). Rejected first
  takes: `work/v3-rejected/`. Neither is committed.
