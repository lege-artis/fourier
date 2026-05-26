# Cover letter draft — Shaddack Birthday Edition v3

**Email subject:** `Just Shad's Guide to Fourier's Galaxy — v3-birthday-edition (2026-05-26)`
**Attachment:** `shad-guide-shipment-v3-birthday-edition-2026-05-26.tar.gz`
**Tone:** technical-shipment-formal; birthday acknowledgement as brief opener.
**Status:** DRAFT — review before send. Edit anything that doesn't sound like you.

---

## Email body (English) — draft

Subject: **Just Shad's Guide to Fourier's Galaxy — v3-birthday-edition (2026-05-26)**

---

Shaddack,

Happy birthday. The third shipment is attached.

This is `v3` — a complete edition, covering B0 through B7 plus the
new B5.5 interlude. The arc that started with the oscilloscope scope
traces in May now ends with a neutron detector and a bispectrum plot.
If that sounds like a strange journey, you would not be wrong.

The shipment structure is the same as previous editions:
single-file LaTeX source, `data/` head fixtures, `figures/` directory,
and a `build.sh` that invokes `pdflatex` twice. Rebuild on your
end with `bash build.sh` to reproduce the PDF byte-for-byte.

**What is new in v3 relative to v0.2.x-opus-iter:**

- **B2 — Audio**: rebuilt from stub. C-major triad, spectral leakage,
  Hann windowing. The chapter that should have been there from the start.

- **B3 — Vibration / accelerometer**: rebuilt from stub. 1800 RPM machine,
  BPFO fault signature at 142.4 Hz. Industrial condition-monitoring from
  first principles.

- **B4 — Electronic systems**: rebuilt from stub. AC mains harmonics, the
  Sallen-Key active filter (Butterworth, 300 Hz cutoff), the Armstrong
  superheterodyne mixer. Filter as frequency-domain multiplier — the
  central insight.

- **B5 — Radar**: rebuilt from stub. NEXRAD-analogue Doppler radar: chirp
  transmit, matched-filter pulse compression, Doppler DFT, range-Doppler
  map. Three Fourier operations stacked in 30 lines of Python.

- **B5.5 — JWST-L2 (new)**: a short interlude. A JWST-like composite rigid
  body precesses at 231 s theoretical period; `np.fft.rfft` reports 200 s
  (within 0.13 FFT bins). The chapter exists to demonstrate that
  structured numerical dynamics is a Fourier diagnostic problem — and that
  the same `np.fft.fft` that looks at a 50 Hz mains waveform can locate
  a spacecraft axis in frequency space.

- **B6 — Radio astronomy (new)**: PSR B1937+21 at 641.9 Hz. Signal-to-noise
  starts at --20 dB per sample; the \(\sqrt{T}\) integration law carries it
  to +21 dB after 120 seconds of coherent accumulation. Hulse--Taylor binary
  pulsar, gravitational-wave background, aperture synthesis (EHT). The chapter
  that demonstrates the Fourier transform running at a billion times lower SNR
  than the oscilloscope chapter.

- **B7 — Nuclear reactor (new, capstone)**: point-kinetics noise analysis.
  Honest disclosure up front: this is not a real reactor dataset. The chapter
  is a toolkit demonstration — Welch PSD, Lorentzian fit, STFT, CWT/wavelets,
  Rossi-\(\alpha\), Feynman-\(\alpha\), bispectrum, coherence function.
  Eight analysis methods on one simulated dataset; the climax is a table
  comparing the \(\alpha\) estimates each method returns.

**Total volume:** 77 pages, 3.8 MB PDF, 2.9 MB EPUB.

**Sanitisation pre-flight:** 4/4 CLEAN — no private-org identifiers,
no monorepo paths, no credential patterns, no real-name leaks beyond
`Pete Y.`.

The PDF and EPUB are both inside the tarball. The PDF is
also in `inspection/` at the top of the archive tree.

Feedback welcome on any of it. The B7 capstone is the one I am least
sure about — let me know if the "honest disclosure" framing lands
correctly or reads as an excuse.

Pete

---

## Pre-send checklist

- [ ] Rebuild locally: `cd shad-guide-shipment-v3-birthday-edition-*/`  → `bash build.sh` → verify page count matches this letter (77 pp)
- [ ] Open PDF in reader, spot-check: ToC populated, dragon cover present, figures render in B2/B3/B4/B5/B6/B7
- [ ] Open EPUB in calibre/preferred reader, verify navigation
- [ ] Run sanitisation grep: `grep -r "lege-artis\|VibeCode\|petr-yamyang\|bouracka\|zemla\|mim2000" shad-guide.tex` → should return zero
- [ ] Attach tarball (not the PDF directly — tarball contains rebuild instructions)
- [ ] Update subject line if date has changed

---

## Cover graphic note (AG-COVER-GRAPHIC)

TODO — Dragon-Pooh-Ring epigraph / cover graphic for B5.5 placeholder.
The dragon icon (Row 30, vermilion hanko-stamp register) is used as the
chapter break motif. The B5.5 quote block currently reads:

> *[TODO: insert Ring-verse / dragon-Pooh epigraph here when editorial
> direction confirmed — AG-COVER-GRAPHIC placeholder per MASTER-BRIEF §8.6]*

This placeholder is acceptable per MASTER-BRIEF §8.6 (AG-COVER-GRAPHIC:
"TODO placeholder is acceptable for v3 ship").
