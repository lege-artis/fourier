# Cover letter draft — Shaddack Birthday Edition v3.1 (figure-corrected)

**Email subject:** `Just Shad's Guide to Fourier's Galaxy — v3.1-birthday-edition-figure-corrected (2026-05-26)`
**Attachment:** `shad-guide-shipment-v3.1-birthday-edition-figure-corrected-2026-05-26.tar.gz`
**Tone:** short, matter-of-fact correction acknowledgment.
**Status:** DRAFT — review before send.

---

## Email body — draft

Subject: **Just Shad's Guide to Fourier's Galaxy — v3.1-birthday-edition-figure-corrected (2026-05-26)**

---

Shaddack,

Quick correction follow-up. The dragon-and-hobbit-with-Ring continuing
motif graphic I'd intended for the B5.5 epigraph didn't make it into
yesterday's v3 build — caught it after sending. Same tarball structure
as v3, drop-in replacement. The PDF + EPUB now have the figure at the
B5.5 chapter opening; everything else is byte-identical to v3.

If you've already started reading v3, no need to re-read — the only
change is the B5.5 epigraph figure. If you haven't, use v3.1 from
the start.

Pete

---

## Pre-send checklist

- [ ] Rebuild locally: `cd shad-guide-shipment-v3.1-birthday-edition-figure-corrected-*/` → `bash build.sh` → verify figure renders at B5.5 chapter opening
- [ ] Open PDF, confirm dragon-hobbit-Ring figure appears between B5.5 chapter heading and "The premise" section
- [ ] Open EPUB in reader, confirm figure present at B5.5
- [ ] Run sanitisation grep: `grep -r "lege-artis\|VibeCode\|petr-yamyang\|bouracka\|zemla\|mim2000\|SUPIN\|3-fold-path\|monorepo" shad-guide.tex` → should return zero
- [ ] Attach v3.1 tarball (not v3 — this is the corrected version)
- [ ] Subject line includes "figure-corrected" to distinguish from v3

---

## Cover graphic note (AG-COVER-GRAPHIC — now SHIP-BLOCKING, resolved)

The dragon-hobbit-Ring epigraph figure is now embedded at the B5.5 chapter
opening in both the PDF and EPUB.

- Figure source: `shaddack-fourier-galaxy/hobbit-dragon-scene.png` (1600×1200 px, 3.3 MB)
- Placed as: `figures/fig-b55-epigraph-hobbit-dragon-ring.png`
- Caption: *— continuing motif: the dragon, the hobbit, the Ring*
- Placement: between `\chapter{B5.5 ---...}` and `\section{The premise}` in shad-guide.tex

Per KB-055 (2026-05-26): ship-defining graphical motifs should be ship-blocking, not
TODO-tolerated. This v3.1 addendum was created to correct the v3 oversight.
