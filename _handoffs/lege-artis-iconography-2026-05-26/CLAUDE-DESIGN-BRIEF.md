# Claude Design Brief — lege-artis repository hanko-stamp icons

> **Status:** Authoring brief, locked 2026-05-26 PM.
>
> **Owner:** Claude Design session (separate Cowork fire; Mac-side, can run anytime; design-tool dependencies vary by chosen execution path).
>
> **Project-owner direction 2026-05-26 PM:** "Must be visible on GitHub (little things — new icons as agreed, setup Patreon to enable support, update bit public descriptions)."
>
> **This brief covers ONLY the icons.** Patreon + descriptions are separate Pete-input-gated items per CLAUDE.md HANDOFF BLOCK 2026-05-26 PM addendum WORKSTREAM A.
>
> **Predecessors:**
> - Earlier Track C delivery (Učijama v12 stream + Shaddack-Fourier-Galaxy assets); established the hanko-stamp aesthetic for this project family at `fourier/_deliverables/birthday-edition/shaddack-fourier-galaxy/`
> - Project-owner aesthetic ruling 2026-05-24 PM: traditional Japanese hanko (印章) / rakkan-in signature seals, deep vermilion 朱 ~#B5232C primary + deep blue ~#1F3A6B variant, hand-carved chunky tetsugaku-tai aesthetic, Marusankakushikaku ○△□ Universe motif integrated into character graphemes
> - Library locations confirmed 2026-05-24 PM:
>   - `/Users/petryamyang/Documents/VibeCodeProjects/3-fold-path/work/zemla-v1.7.4/zemla-theme-v154/assets/images/sengai-motif-master.svg`
>   - `/Users/petryamyang/Documents/VibeCodeProjects/3-fold-path/work/mim2000-v1.16.1/mim2000-theme-v142/assets/images/HMSW25.svg`
>   - `/Users/petryamyang/Documents/VibeCodeProjects/3-fold-path/work/mim2000-v1.16.1/mim2000-theme-v142/assets/img/anime-dragon.svg` (Miyazaki-dragon used in Shad-tier dual-use per MANIFEST.yaml line 147-148)
> - Shaddack-Fourier-Galaxy bundle (NEW, this session): `fourier/_deliverables/birthday-edition/shaddack-fourier-galaxy/` includes dragon-icon.png, dragon-cover.png, dragon-thumbnail.png + 8 illustrator briefs (H1-H8) demonstrating the v3-style asset production pipeline. This is the visual continuity reference for the lege-artis icon family.

---

## §1. Scope

Two icons. **Single deliverable per repo** unless icon design surfaces additional needed assets:

| Repo | Repo URL | Visual handle |
|------|----------|---------------|
| **lege-artis/fourier** | https://github.com/lege-artis/fourier | DFT / FFT canonical reference. Color palette: vermilion 朱 (#B5232C) primary. Symbol-vocabulary: wave-decomposition, frequency-domain spectrum, harmonic resonance, mathematical canon. |
| **lege-artis/jwst-l2-coupled-dynamics** | https://github.com/lege-artis/jwst-l2-coupled-dynamics | Two-rigid-body coupled rotational dynamics at L2. Color palette: deep blue ~#1F3A6B variant (contrast with fourier's vermilion to signal sibling-but-distinct). Symbol-vocabulary: precession, gravitational coupling, orbital geometry, JWST silhouette anchor. |

Both icons are **per-repo seal icons in the lege-artis family**. They share grammar (hanko-stamp aesthetic, Marusankakushikaku ○△□ integration) but diverge in symbol-content (one signals Fourier, the other signals coupled dynamics).

---

## §2. Design grammar (LOCKED — apply consistently to both icons)

### §2.1 Aesthetic register

- Traditional Japanese hanko (印章) signature seal
- Square cartouche or near-square (slight aspect variation acceptable for content reasons)
- Hand-carved chunky tetsugaku-tai character aesthetic — NOT thin-stroke calligraphy, NOT modern sans-serif. Think: stamped onto rice paper.
- **NOT** Czech postal stamps. **NOT** modern flat-design corporate icons.
- Deep red 朱 vermilion (~#B5232C) is the dominant ink convention; deep blue (~#1F3A6B) is the variant convention. Per the lege-artis sibling distinction, fourier uses vermilion, jwst-l2 uses deep blue.

### §2.2 Marusankakushikaku integration (CRITICAL — cross-repo continuity anchor)

The Sengai Gibon ○△□ ("Universe") motif must be integrated INTO the icon's grapheme, not added as a separate badge. The integration approach:

- The icon's central character/symbol is *built from* or *incorporates* the ○△□ shapes
- The three shapes need not all be visible at icon-glance distance; partial visibility at 80×80 inline-size is acceptable as long as they're recoverable on close inspection at 512×512
- Reference master at `3-fold-path/work/zemla-v1.7.4/zemla-theme-v154/assets/images/sengai-motif-master.svg` — study how the existing Sengai motif is composed, then derive the integration

### §2.3 Subtle Czech accent (per-2026-05-24-PM ruling)

A small Czech-touch element is permitted but must be subtle accent only — NOT prominent. Suggestions: a tiny accent mark on the character, a single Glagolitic-styled stroke, a colour-flick from the Czech tricolour, or a small composition-level nod to art nouveau (Mucha-tradition) line-work. Project-owner discretion at Design-session time.

### §2.4 Format outputs

For each repo:
- **Master SVG** at the design-tool's native resolution; the source-of-truth artifact
- **PNG renders** at three sizes:
  - 256×256 px — GitHub avatar size (the primary published surface)
  - 512×512 px — high-DPI / Retina rendering (used as up-resolution fallback)
  - 80×80 px — small inline render (must remain legible; this is the constraint that drives the chunky-tetsugaku-tai aesthetic vs thin-stroke alternatives)

All four files per repo: 1 SVG + 3 PNGs = 8 files total across the two repos.

---

## §3. Per-repo design briefs

### §3.1 lege-artis/fourier icon

**Conceptual anchor.** The DFT/FFT decomposes a signal into orthogonal frequency components. The canonical equation is the chapter-2-fourier identity:

$$X[k] = \sum_{n=0}^{N-1} x[n] \cdot e^{-i \cdot 2\pi \cdot kn/N}$$

The icon should evoke "spectrum from signal" — wave-shapes resolved into frequency-domain bins. The Marusankakushikaku integration: the three shapes can represent the three principal Fourier insights — periodicity (○ circle / unit-cycle), harmonics (△ triangle / wave-decomposition), spectrum (□ square / finite bin-set / sampling theorem).

**Color.** Vermilion 朱 (#B5232C) on cream/white paper background. Black or deep-indigo accents for shadow / depth. The Czech accent could be a single deep-red double-stroke on one corner.

**Symbol-content options for the character/grapheme:**
- A stylised wave-form rendered as a Japanese stamp character
- The Fourier equation itself as a glyph — the integral / sum symbol incorporated into the carved-stamp aesthetic
- A spectrum-fan of vertical bars rendered as a stamp character composed within the ○△□ frame
- Pick one; Design discretion to refine.

### §3.2 lege-artis/jwst-l2-coupled-dynamics icon

**Conceptual anchor.** Two rigid bodies coupled by mutual gravitational attraction; one is a JWST-like primary (boom + sunshield + primary mirror), the other a probe-like secondary. The icon should evoke "two precessing bodies in orbital dance." The Marusankakushikaku integration: the three shapes can represent the three principal rigid-body insights — angular momentum (○ circle / rotation), inertia ellipsoid (△ triangle / principal-axis frame), configuration manifold (□ square / SE(3) phase-space cube).

**Color.** Deep blue ~#1F3A6B primary ink on cream/white paper. Vermilion accent for orbital-trajectory line or gravitational-vector arrow. The Czech accent could be a tiny art-nouveau spiral on the orbital trace.

**Symbol-content options for the character/grapheme:**
- Two interlocking rotational glyphs in elliptical orbit
- A simplified JWST-silhouette (sunshield + mirror) carved into stamp aesthetic
- A precession-cone glyph (axis tilted, angular-momentum-vector traced)
- Pick one; Design discretion to refine.

### §3.3 Cross-repo visual relationship

The two icons should be **visibly siblings** — same grammar, same scale of chunkiness, same Marusankakushikaku integration philosophy — but **visibly distinct in content**. A viewer should see both icons side-by-side and read: "these belong to the same family (lege-artis) but represent different projects."

This is the per-repo-dual-use principle from MANIFEST.yaml line 147-148: per-repo seals are visual language across the lege-artis GitHub org (with future kh-sim + math-commons siblings to come).

---

## §4. Workflow

### §4.1 Phase 1 — Inspect existing library + Shaddack-Fourier-Galaxy bundle

Before sketching, the Design session reads:
- `fourier/_deliverables/birthday-edition/shaddack-fourier-galaxy/` (all files; the v3 visual-continuity reference)
- The library masters listed in §1 predecessors above
- `MANIFEST.yaml` lines 147-148 (per-repo seal dual-use note)

This establishes what the existing visual library looks like and what aesthetic precedents must be honored.

### §4.2 Phase 2 — Sketch + concept iteration

For each repo, draft 2-3 design directions (low-fidelity concept sketches OR rough digital sketches), then pick a finalist per repo. The selection criterion: maximises the design grammar §2 compliance × minimises confusion-with-sibling.

### §4.3 Phase 3 — Master SVG authoring

Author the two master SVGs. Use Inkscape, Figma, or any SVG-capable tool. The SVGs must:
- Use absolute coordinates (no percentages); designed for crisp 80×80 rasterization
- Group layers semantically (background, ink, accent, optional details) for future re-coloring or scaling
- Pass an SVG validator (no broken paths, no missing namespace declarations)

### §4.4 Phase 4 — PNG render export

Export each SVG at 256×256, 512×512, and 80×80. Spot-check the 80×80 — that's the legibility constraint. If a render at 80×80 looks muddled, return to §4.2 and chunkify the design.

### §4.5 Phase 5 — Deliverable layout

Place outputs at:
```
fourier/_handoffs/lege-artis-iconography-2026-05-26/output/
├── fourier-icon-master.svg
├── fourier-icon-256.png
├── fourier-icon-512.png
├── fourier-icon-80.png
├── jwst-l2-icon-master.svg
├── jwst-l2-icon-256.png
├── jwst-l2-icon-512.png
├── jwst-l2-icon-80.png
└── DESIGN-NOTES.md  (~500 words: design rationale, color rationale, Marusankakushikaku integration notes, suggested GitHub-avatar upload procedure)
```

### §4.6 Phase 6 — GitHub avatar upload (Pete-side, post-Design-session)

For each repo, Pete uploads the 256.png as the repo avatar via GitHub Settings → Repository details → Update profile picture. (Or, if a 512.png upload is preferred for high-DPI, use that.)

---

## §5. Acceptance gates

| Gate | Criterion |
|------|-----------|
| **AG-GRAMMAR** | Both icons share hanko-stamp aesthetic + chunky tetsugaku-tai weight + Marusankakushikaku integration. Visibly siblings. |
| **AG-DISTINCTION** | Both icons read as distinct projects at-a-glance. Side-by-side comparison: no confusion-of-content. |
| **AG-80PX-LEGIBLE** | The 80×80 render must be readable as the intended subject (Fourier vs coupled-dynamics). This is the hardest gate. |
| **AG-COLOR** | fourier = vermilion 朱 dominant. jwst-l2 = deep-blue dominant with vermilion accent. Both on cream/paper background. |
| **AG-MARUSANKAKUSHIKAKU** | The ○△□ motif is integrated INTO the design, not stuck on as a badge. |
| **AG-CZECH-ACCENT-SUBTLE** | If present, the Czech-accent touch is subtle — would not be noticed by a viewer who doesn't know to look for it. |
| **AG-FORMAT** | 1 master SVG + 3 PNG renders per icon. PNG renders at exact 256×256, 512×512, 80×80. SVGs validate. |
| **AG-DESIGN-NOTES** | Brief design-rationale document captures the choice points and reasoning, so future redesigns can build on the established grammar. |

---

## §6. Wall-time budget

- Phase 1 (library inspection): 30 min
- Phase 2 (sketching): 1-1.5 hours per icon × 2 = 2-3 hours
- Phase 3 (SVG authoring): 1-2 hours per icon × 2 = 2-4 hours
- Phase 4 (PNG export): 15 min
- Phase 5 (deliverable layout + DESIGN-NOTES): 30 min

Total estimate: **5-8 hours wall-time** for a single Design session. May span 2 sittings depending on iteration loops.

---

## §7. What this brief does NOT cover

- GitHub repo description updates (separate WORKSTREAM A2 — Pete confirms wording, applies via `gh repo edit`)
- Patreon FUNDING.yml setup (separate WORKSTREAM A1 — Pete provides handle)
- Future kh-sim / math-commons icons (queued as the lege-artis sibling family grows)
- The shaddack-fourier-galaxy/ asset bundle (already shipped at v3; v3.1 added the Pooh-Ring epigraph but bundle as-a-whole is private gift)
- mim2000.cz + zemla.org cross-publication seed posts (WORKSTREAM B — separate Sonnet brief)
- 3FP-STAGE-C typography/navigation continuation (pre-existing track, separate)

---

**End CLAUDE-DESIGN-BRIEF.md.**
