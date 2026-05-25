# shaddack-fourier-galaxy/ — canonical Shad-edition cross-project asset set

**Landed:** 2026-05-25 PM (Track C close, parallel-multi-agent kickoff).
**Source:** Učijama v12 design-session bundle (`OPUS-CATALOGUE-V12--EXECUTE.md` rows 30 / 31 / 32 — `[SHADDACK]` cross-project tag).
**Provenance:** the editor-supplied hand-illustration `source-art/hobit-and-dragon--editor-original.jpg` processed through the Učijama design session into the canonical H1 scene (`hobbit-dragon-scene.png`) + crops (`hobbit-only.png` / `dragon-only.png`) + the H1..H8 illustrator brief bundle. Per editor direction 2026-05-25: *"Use the graphics independently of Učijama parent project — it's shared."*

---

## §1 Why these assets live in `fourier/` not in `ucijama/`

The Učijama (Uchiyama Kōshō, Sōtō Zen) book project lives at a separate location (`C:\Users\vitez\Documents\preklady\Ucijama` on this device; on MacBook at the equivalent macOS path). The Učijama v12 design session produced these hobbit-and-dragon assets as a **cross-project deliverable** intended for the Shaddack-Fourier-Galaxy birthday-edition stream — *not* for the Učijama book itself. The Učijama catalogue rows 30/31/32 are catalogued there only as cross-project references with `[SHADDACK]` tag, never to be migrated into the Učijama edition.

These files therefore land in `fourier/_deliverables/birthday-edition/shaddack-fourier-galaxy/` where the Shaddack-edition stream owns them as canonical assets.

## §2 Asset map

### §2.1 Canonical Shad-edition identity assets (Row 30 + Row 31)

| File | Size | Purpose | Catalogue row |
|---|---|---|---|
| `dragon-icon.png` | 1024×1024 | Chapter mark / identity (anime sumi-ink dragon + small barefoot girl offering ring) | Row 30 — `STABLE · [SHADDACK]` |
| `dragon-cover.png` | cover crop 0.55·tw | Cover variant (Row 30 alternative) | Row 30 alternatives |
| `dragon-thumbnail.png` | 128px raster | Thumbnail-scale (Row 30 alternative) | Row 30 alternatives |
| `dragon-only.png` | 800×1200 | Standalone dragon crop, for §06 grammar specimen / dragon-tier appearances | Row 31 alternative |
| `hobbit-only.png` | 656×1000 | Standalone hobbit crop, §06 grammar specimen | Row 31 alternative |
| `hobbit-dragon-scene.png` | 1600×1200 (4:3) | **Canonical H1 scene** — hobbit-traveler offering ring to coiled dragon (hand-illustration + watercolour register); used in §06 (variants), §07 (resolution), cover candidate | Row 31 — `STABLE · [SHADDACK] · H1 canonical` |
| `washi-paper-texture.png` | reference | Material-grammar texture (washi paper) — used across Shad-edition pages | n/a (material grammar) |

### §2.2 Illustrator brief bundle (Row 32) — `illustrator-briefs-H1-H8/`

Per-variant illustrator brief sheets for the H1..H8 family of hobbit-and-dragon scenes. Each sheet (1900×1200, both SVG and PNG) carries composition area + annotation overlays + scene cue + change-from-H1 notes + use-case grammar.

| Variant | Scene cue | Tier | Use case |
|---|---|---|---|
| **H1** | Hobbit offers ring to coiled dragon (canonical port) | A-tier (ship priority) | Cover candidate, §06 grammar specimen, §07 resolution |
| H2 | Ring on cupped palm | B-tier (chapter dividers) | §-level chapter dividers |
| H3 | Ring on staff-tip | B-tier | Chapter dividers |
| H4 | Ring on ground | B-tier | Chapter dividers |
| H5 | Kneeling | C-tier (dramatic / wild-card) | Dramatic moments only |
| H6 | Ring held back | C-tier | Dramatic moments |
| **H7** | Dragon accepts — resolution | A-tier (ship priority) | §07 resolution book-end; **recommend commission next** |
| H8 | On dragon, ring on horn | C-tier | Wild-card |

`index.html` — downloadable browser for the brief bundle (HTML index of all 8 sheets with click-through to SVG/PNG).

### §2.3 Source art

| File | Purpose |
|---|---|
| `source-art/hobit-and-dragon--editor-original.jpg` | Editor's original hand-illustration + watercolour, processed into the canonical H1 scene |

### §2.4 Shaddack review tooling

| File | Purpose |
|---|---|
| `shaddack-fourier-galaxy--review.html` | Visual review tool (browser-renderable) wired with the canonical H1 in §06 |
| `shaddack-fourier-galaxy--review.app.jsx` | Companion JSX source for the review tool |

## §3 Style notes

**Register:** Hand-illustration + watercolour (NOT washi-paper fill — that was the v0.2 placeholder direction, superseded). Three amber accents in canonical H1: cloak clasp · held ring · cigarette ember + dragon's eye.

**Reading order:** dragon → ring → hobbit's face.

**Locked grammar:** `shaddack-fourier-galaxy--review.html` §06 (open in browser).

**DO NOT** migrate these into Učijama. They are Shad-edition-owned cross-project references only.

## §4 Next actions (potential, none required immediately)

- Commission H7 as the §07 resolution book-end (A-tier; recommended next per Row 31 design action).
- Integrate canonical H1 into `fourier/docs/shad/` build pipeline as the §06/§07 figure source.
- Consider H1 as Shaddack birthday-edition front-cover candidate (cover decision queued separately).

## §5 Cross-references

- **Učijama v12 design-session bundle** — `_handoffs/THINKPAD-PARALLEL-KICKOFF-2026-05-24-PM/UCIJAMA-V12-HANDOVER-TO-MACBOOK.md` (in this monorepo); the bundle's `OPUS-CATALOGUE-V12--EXECUTE.md` rows 30 / 31 / 32 are the source provenance for these assets.
- **MANIFEST.yaml** — Učijama entry under `external-sibling-projects:` carries the cross-project deliverable note.
- **Existing fourier birthday-edition deliverables** — `fourier/_deliverables/birthday-edition/` (Shaddack v1 + v2 ship); these v3 hobbit-and-dragon assets extend the design language toward the v3 Shaddack edition.

---

**End README.md.**
