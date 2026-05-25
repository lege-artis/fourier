# Shaddack's Birthday Edition v3 — Master Brief

> **Status:** Authoring brief, locked 2026-05-25. Project-owner direction:
> *"total content (not incremental, but total, built on existing first version)"*.
> The v3 edition is a **comprehensive single-volume packaging** of the full
> Fourier's-Galaxy band-structure (B0..B7) plus a NEW JWST-L2 orbital-dynamics
> intro band, with the continuing dragon-Pooh-Ring graphical motif as the
> binding visual signature.
>
> **Authoring ownership:** Sonnet for execution of B2-B5 voice-injection +
> B6 + JWST-L2 intro band + Birthday Edition packaging. Opus for B7 capstone
> per existing `_specs/SHAD-TIER-B7-CAPSTONE-OPUS-NOTES-v0.1.md`. This file is
> the Master coordinating contract; per-band briefs land alongside as
> children under `_handoffs/birthday-edition-v3/CHILD-*.md`.
>
> **Predecessors:**
> - `_specs/SHAD-VOICE-GUIDE-v0.2.md` — canonical voice spec (locked 2026-05-22)
> - `_handoffs/SHAD-V0.2-VOICE-ADDENDUM-FOR-BRIEFS.md` — voice addendum
> - `_specs/SHAD-TIER-AUTHORING-ROADMAP-B4-B7-v0.1.md` — band roadmap
> - `_specs/SHAD-TIER-B7-CAPSTONE-OPUS-NOTES-v0.1.md` — B7 Opus scoping
> - `_deliverables/birthday-edition/` — v0.2.x first-cut shipped to recipient
>   2026-05-24 (PDF + EPUB + tarball + cover letter); v3 supersedes v0.2.x.

---

## §1. Central principle (THE BINDING DOCTRINE)

Shad-tier docs are **engineer-narrated, derived from already-published
code**. The v3 Birthday Edition does NOT introduce new code or new physics;
it presents the *existing* published lege-artis stack — Fourier v0.2.0
+ JWST-L2 v0.1.0 — through the engineer-narrated Shad voice as a
single-volume cross-domain guide.

Concretely, every numerical claim in v3 must trace back to:
- `lege-artis/fourier@v0.2.0` golden-vector fixtures + property tests +
  example datasets (B0-B5 already do this; B6 + B7 extend it)
- `lege-artis/jwst-l2-coupled-dynamics@v0.1.0` Python first-cut +
  Fortran Phase 1 outputs (the NEW JWST-L2 intro band's source)

The Birthday Edition is **packaging**, not new physics. It ships the
existing engineering toolkit + storytelling layer to a wider audience.

## §2. Deliverable map

| Item | Sub-track | Source-of-truth | Author | Wall-time |
|------|-----------|-----------------|--------|-----------|
| **B0** prologue (already in v0.2 voice) | — | `fourier/docs/shad/00-prologue.md` | unchanged | — |
| **B1** oscilloscope (already in v0.2 voice) | — | `fourier/docs/shad/01-oscilloscope.md` | unchanged | — |
| **B2** audio | E1a | `fourier/docs/shad/02-audio.md` (v0.1 voice) | Sonnet voice-injection | ~1.5h |
| **B3** vibration | E1b | `fourier/docs/shad/03-vibration.md` (v0.1 voice) | Sonnet voice-injection | ~1.5h |
| **B4** electronic | E1c | `fourier/docs/shad/04-electronic.md` (v0.1 voice) | Sonnet voice-injection | ~1.5h |
| **B5** radar | E1d | `fourier/docs/shad/05-radar.md` (v0.1 voice) | Sonnet voice-injection | ~1.5h |
| **B5.5** JWST-L2 intro band (NEW) | E3 | `experiments/jwst-l2-first-cut/SHAD-NARRATIVE.md` (already authored) + canonical Ch 02 + Ch 03 (NOT Ch 04+) | Sonnet authoring | ~3h |
| **B6** radioastronomy (NEW) | E1e | `lege-artis/fourier@v0.2.0` canonical equations + pulsar-timing public data (TBD source — VLA/ATNF/Parkes) | Sonnet authoring | ~3-4h |
| **B7** nuclear-reactor capstone (NEW) | E2 | `lege-artis/fourier@v0.2.0` + Opus B7 notes catalogue | **Opus** authoring | ~3-4h |
| **TeX integration** B2-B7 + B5.5 | E4a | rebuild stub chapters in `shad-guide.tex` lines 1208-1281 + insert new chapters | Sonnet (after content lands) | ~2h |
| **PDF build** (40+ pages → ~80-100 pages) | E4b | `docs/shad/build-pdf.sh` (extend) | Sonnet | ~30min |
| **EPUB build** | E4c | pandoc pipeline w/ sed pre-processing for `\tag{X}` (KB pattern from v0.2.x) | Sonnet | ~30min |
| **Cover redesign** (birthday-edition v3) | E4d | dragon-Pooh-Ring drawing (continuing motif, see §5) | Claude Design or Sonnet w/ asset reuse | ~1h |
| **Birthday-edition packaging** (tarball + cover letter v3) | E4e | mirror `_deliverables/birthday-edition/` v0.2.x pattern | Sonnet | ~30min |

**Total estimated wall time:** ~12-15h Sonnet + ~3-4h Opus, sequential.
With Sonnet-parallelism on independent bands (B2/B3/B4/B5 voice-injection
can run in 4 parallel sessions; B6 + JWST-L2 intro can fork in 2 more),
the wall time compresses to ~6-8h sequential critical-path + ~1-2h Opus
B7 + ~3h Sonnet packaging.

## §3. Voice + style compliance

All authored or rebuilt content MUST conform to:

- **`_specs/SHAD-VOICE-GUIDE-v0.2.md`** — Hitchhiker's-pass voice spec
  (6 principles + A1-A10 acceptance gates, A9 cap is smaller of +100% or
  +1000 words)
- **`_handoffs/SHAD-V0.2-VOICE-ADDENDUM-FOR-BRIEFS.md`** — shared voice
  addendum

The B0 prologue + B1 oscilloscope rewrites from 2026-05-22..23 are the
empirical voice exemplars. Sonnet should read them first to internalise
the voice before touching B2-B7.

**Voice-injection vs full-rebuild distinction (B2-B5):** the v0.1 markdown
content is correct and the figures are already rendered. The
voice-injection task is to *layer the v0.2 voice* over existing prose,
preserving every numerical claim and every figure caption byte-identically
while adjusting cadence, register, and aside-density. This is NOT a
rewrite-from-scratch. Expected diff: +20-50% length per chapter (within
A9 cap), with all numbers grep-verified pre- and post-pass.

## §4. NEW content specs

### §4.1 B5.5 — JWST-L2 intro band

**Bridge position rationale.** Sits between B5 (radar — extracts physical
quantities from spectral measurements) and B6 (radioastronomy — applies
the same maths at >10⁹× the audio scale). The JWST-L2 intro band shows
the Fourier tools applied to a *non-signal-processing* domain: structured
rigid-body rotational dynamics, where FFT becomes a diagnostic of
underlying physics (free precession at the Euler frequency, modulated by
gravity-gradient coupling).

**Source-of-truth.** Already-published `lege-artis/jwst-l2-coupled-dynamics@v0.1.0`:
- `SHAD-NARRATIVE.md` (the engineer-narrated walkthrough; ~14 KB, already in approximate Shad voice)
- `docs/canonical/en/02-kinetic-energy.md` + `docs/canonical/en/03-mutual-gravitational-potential.md` (NOT Ch 04+; the intro band stays at "kinematics + gravitational potential" depth, doesn't reach into Euler-Poincaré)
- `outputs/first_example_trajectory.ndjson` (the trajectory data)
- `fourier/examples/jwst-l2-tumble-spectrum/main.py` (the cross-project FFT diagnostic)

**Pedagogical add.** Reader sees the Fourier toolkit applied at the
boundary where signal processing meets physics — the spectrum is no
longer a passive measurement, it's *the physics talking*. The free
precession Euler frequency `λ = (I_zz − I_xx)/I_xx · ω_z` appears as a
peak in the FFT of the body-frame angular velocity. The reader leaves
with the realisation that DFT-as-diagnostic generalises beyond signals
to dynamical systems.

**Length target.** ~3000-4000 words (similar to B1 v0.2 length 3272 words).

**Acceptance gates.** 
- AG1: every numerical claim grep-traces to `experiments/jwst-l2-first-cut/`
  source files
- AG2: the FFT-peak-vs-Euler-frequency cross-check is the chapter's
  pedagogical climax (the structured-numerical → Fourier-analytical bridge)
- AG3: voice-compliance per A1-A10 of SHAD-VOICE-GUIDE-v0.2
- AG4: continuing-motif placement — dragon-Pooh-Ring drawing as either
  chapter-opening epigraph or §-divider (see §5)

### §4.2 B6 — Radioastronomy

**Status:** queued band per `_specs/SHAD-TIER-AUTHORING-ROADMAP-B4-B7-v0.1.md`
§4. Roadmap §4.B6 specifies:
- Lead with pulsar timing (ATNF Pulsar Catalogue is openly accessible)
- Then visibility data / aperture synthesis as 2D extension
- Faint-signal detection: integration time, dynamic range, noise floor

**Source-of-truth.** Public radio-astronomy data:
- ATNF Pulsar Catalogue (PSRCAT) — pulsar fundamental periods, observable
  on small archives like timing residuals from millisecond pulsars
- NANOGrav 15-year data release (public) — for the binary-pulsar Doppler
  example
- VLA / ALMA archive — for visibility-data 2D example (B6 §2 optional)

**Length target.** ~3000-4000 words.

**Pedagogical add per roadmap §4.B6:** *"Reader sees the same algorithm
applied at >10⁹ × the audio scale, to detect signals buried 20+ dB below
noise. Visibility data + integration time as the unique radioastronomy
moves."*

**Acceptance gates.** Same A1-A10 voice + AG1-3 from §4.1 pattern (modulo
the JWST-L2-specific AG2 +AG4 which don't apply).

### §4.3 B7 — Nuclear-reactor capstone (Opus authoring)

**Owner:** Opus. Authoring contract is `_specs/SHAD-TIER-B7-CAPSTONE-OPUS-NOTES-v0.1.md`
(§1-§6, including §2.6 figure-budget grant and §6 cross-publication scope).

**This Master brief does NOT respec B7.** When Opus session opens to author
B7, it reads those notes + the v3 packaging context from this Master
brief + the children that have landed.

**Sequencing constraint.** B7 must wait for B6 to land (the
"radioastronomy bridge" continues the >10⁹× scale-spanning arc into
nuclear-noise diagnostics, which is the closing capstone arc).

## §5. Continuing motif — the dragon-Pooh-Ring drawing

**Visual continuity request from project owner 2026-05-23:** the existing
v0.2.x birthday-edition shipped with two dragon drawings (dragon alone +
dragon-and-girl). The v3 Birthday Edition introduces a THIRD continuing-
motif drawing where the girl is replaced by a Pooh-the-bear-styled hobbit
offering the One Ring to the smoking dragon — Pooh/Milne-meets-Miyazaki
stylistic blend.

**Existing assets (from v0.2.x):**
- `_deliverables/birthday-edition/shaddack-fourier-galaxy/dragon-cover.png`
- `_deliverables/birthday-edition/shaddack-fourier-galaxy/dragon-only.png`
- `_deliverables/birthday-edition/shaddack-fourier-galaxy/hobbit-dragon-scene.png`
  (this is the dragon-hobbit base; the v3 brief asks for the One Ring as
  the offering object)
- `_deliverables/birthday-edition/shaddack-fourier-galaxy/illustrator-briefs-H1-H8/`
  (the v3 illustrator brief stack; H1-H8 already specified)

**Placement in v3 edition.**
- **Cover:** updated v3 cover composition incorporating the dragon-hobbit-Ring scene
- **B5.5 JWST-L2 chapter:** chapter-opening epigraph (the orbital
  dynamics is the closest match to the Tolkien orbital-quest aesthetic)
- **B7 nuclear-reactor capstone:** closing-figure as the "beyond Fourier"
  pedagogical conclusion (per Opus discretion)

**Asset readiness.** The H1-H8 illustrator brief stack already exists.
For v3, either: (a) Pete re-runs the illustrator brief through whatever
tool produced the H1-H8 set, with the H? brief reading "dragon + Pooh-
hobbit offering One Ring, Pooh/Milne-meets-Miyazaki style", OR (b) reuse
`hobbit-dragon-scene.png` as-is for v3, treating the v0.2.x baseline
hobbit drawing as the v3 placeholder. Project-owner discretion.

## §6. TeX integration plan

Current `shad-guide.tex` structure (lines from grep 2026-05-25):
```
175:  \chapter{Preamble and Dedication}        (v0.2 voice — kept)
253:  \chapter{The canonical equations}        (kept)
332:  \chapter{B0 --- the oscilloscope band, on real data}    (v0.2 voice — kept)
857:  \chapter{B1 --- oscilloscope: four scope captures, four spectral lessons}  (v0.2 voice — kept)
1208: \chapter{B2 --- audio (legacy, queued for rebuild)}     (stub — replace)
1224: \chapter{B3 --- vibration (legacy, queued for rebuild)}  (stub — replace)
1241: \chapter{B4 --- electronic systems (legacy, queued for rebuild)}  (stub — replace)
1259: \chapter{B5 --- radar (legacy, queued for rebuild)}      (stub — replace)
1282: \chapter{Data attribution and licence trail}            (kept; bump line ref after insertions)
1300: \chapter{Build reproducibility}                          (kept)
1323: \chapter{References}                                     (kept)
```

**v3 target structure:**
```
\chapter{Preamble and Dedication}
\chapter{The canonical equations}
\chapter{B0 --- the oscilloscope band, on real data}
\chapter{B1 --- oscilloscope: four scope captures, four spectral lessons}
\chapter{B2 --- audio: polyphony, leakage, windowing}                  (REBUILT)
\chapter{B3 --- vibration: harmonics and fault signatures}             (REBUILT)
\chapter{B4 --- electronic systems: filters, mixers, oscillators}      (REBUILT)
\chapter{B5 --- radar: Doppler, range-Doppler, pulse compression}      (REBUILT)
\chapter{B5.5 --- JWST-L2: structured rotational dynamics as a Fourier diagnostic}  (NEW)
\chapter{B6 --- radioastronomy: pulsars and aperture synthesis}        (NEW)
\chapter{B7 --- nuclear reactor: spectral analysis as dynamic stability window}  (NEW; Opus)
\chapter{Data attribution and licence trail}
\chapter{Build reproducibility}
\chapter{References}
```

**TeX-side authoring rule:** sed pre-processing for `\tag{X}` → `\quad(\textrm{X})`
is required for EPUB pipeline compatibility (KB pattern from v0.2.x).
The TeX source can keep `\tag{X}` for PDF; the EPUB build script does
the sed pass.

## §7. Build pipeline

### §7.1 PDF build
Extend `docs/shad/build-pdf.sh` for the v3 chapter additions. 2 pdflatex
passes; expect ~80-100 pages at v3 (vs ~40 at v0.2.x).

### §7.2 EPUB build
Extend pandoc pipeline. Pre-process via `sed 's/\\tag{\([^}]*\)}/\\quad(\\textrm{\1})/g'`
on a copy of the .tex source, then pandoc LaTeX→EPUB. Expected EPUB
size: ~1-1.5 MB (vs 584 KB at v0.2.x).

### §7.3 Tarball
Mirror `_deliverables/birthday-edition/shad-guide-shipment-2026-05-24.tar.gz`
structure for v3: shad-guide.tex + README + build.sh + data/ +
figures/ — naming `shad-guide-shipment-v3-birthday-edition-<date>.tar.gz`.

### §7.4 Cover letter
Author at `_deliverables/birthday-edition/COVER-LETTER-DRAFT-v3.md`
mirroring the v0.2.x cover letter structure. Acknowledge the v0.2.x
predecessor, state the v3 delta (full B0-B7 + JWST-L2 intro band + new
graphical motif), include the standard sanitisation pre-flight result.

## §8. Acceptance gates (Birthday Edition v3 release-candidate)

- **AG-VOICE** — every B2-B7 + B5.5 chapter passes voice-compliance grep
  per SHAD-VOICE-GUIDE-v0.2 A1-A10
- **AG-NUMS** — every numerical claim grep-traces to a source file in
  the canonical-publish stack (fourier v0.2.0 + jwst-l2 v0.1.0)
- **AG-PDF** — PDF builds cleanly with 2 pdflatex passes, all cross-refs
  resolved, all figures present
- **AG-EPUB** — EPUB builds cleanly with sed pre-processing, opens
  correctly in at least one reader (Calibre / Apple Books)
- **AG-SANITISE** — sanitisation pre-flight CLEAN on the shipment
  tarball (no private-org identifiers, no internal-path leaks)
- **AG-COVER-LETTER** — cover letter v3 authored and reviewed
- **AG-COVER-GRAPHIC** — v3 cover incorporates the dragon-Pooh-Ring
  motif as the continuing visual signature

## §9. Sequencing recommendation

**Sequential critical-path** (assuming 1 Sonnet + 1 Opus, no parallelism):

1. Sonnet voice-injection B2 → B3 → B4 → B5 (~6h)
2. Sonnet author B5.5 JWST-L2 intro (~3h)
3. Sonnet author B6 radioastronomy (~3-4h)
4. **Opus author B7 nuclear-reactor capstone** (~3-4h)
5. Sonnet TeX integration + PDF/EPUB build + packaging (~3h)

Total wall-time: ~18-20h sequential.

**Parallel critical-path** (with N Sonnet sessions):

- Phase A (parallel, ~3-4h wall): 4× Sonnet for B2/B3/B4/B5 voice-injection + 1× Sonnet for B5.5 JWST-L2 + 1× Sonnet for B6 radioastronomy
- Phase B (parallel, ~3-4h wall): Opus B7 (independent of Phase A's completion if running on independent device)
- Phase C (sequential, ~3h): Sonnet TeX integration + builds (waits for ALL content + B7 to land)

Total wall-time: ~7-8h with N=6 parallel Sonnet + 1 Opus.

## §10. What this brief does NOT define

- The exact sourcing of pulsar data for B6 (defer to Sonnet research
  session opening the B6 child brief)
- The exact placement of the dragon-Pooh-Ring drawing (project-owner
  discretion at integration time)
- The line-by-line per-chapter prose structure (Sonnet creative authoring
  scope, bounded by SHAD-VOICE-GUIDE + AG-NUMS)
- The Czech-language translation (parallel CS track, separate brief)
- Per-band illustration assets beyond the dragon-Pooh-Ring continuing
  motif (Pete's discretion + existing H1-H8 brief stack)

## §11. Next-step actions for project owner

After this Master brief lands:

1. Decide whether to fire Phase A immediately (4-6 parallel Sonnet
   sessions) OR sequentially.
2. Decide on dragon-Pooh-Ring asset path: (a) re-run illustrator brief
   for a v3 H? entry, (b) reuse existing `hobbit-dragon-scene.png` as
   v3 placeholder.
3. Decide on B6 data source: ATNF PSRCAT lead vs NANOGrav 15-year vs
   other. Project-owner research preference matters more than scientific
   correctness here (both are correct).
4. After v3 RC lands: project-owner sanitisation review on PDF + EPUB
   before shipment, mirroring the v0.2.x ship workflow.

---

**End MASTER-BRIEF.md.** Children land alongside at
`_handoffs/birthday-edition-v3/CHILD-{b2..b7,jwst-l2-intro}.md` as
per-band Sonnet contracts when each band fires.
