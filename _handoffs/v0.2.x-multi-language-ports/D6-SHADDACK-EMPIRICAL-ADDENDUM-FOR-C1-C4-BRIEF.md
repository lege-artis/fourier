# D6 — Shaddack-empirical addendum to the C1-C4 testbed-expansion brief

**Status:** Ready to delegate (SS-C).
**Author:** Opus orchestration (ThinkPad-side Cowork session 2026-05-28 PM).
**Parent brief:** `_handoffs/v0.2.x-testbed-expansion-c1-c4/SONNET-BRIEF.md` (D1-D5; doctrine §4.4 C1+C2+C3+C4 criteria). **D6 EXTENDS the parent brief**; the parent's §0 read-first + §2 implementation discipline + §3.5 D5 cross-backend bit-identity discipline apply unchanged.
**Goal:** add a sixth deliverable tier D6 to the C1-C4 testbed-expansion brief, folding Shaddack birthday-edition empirical datasets (`examples/shad/b1-scope/data/*`, plus B3 vibration + B4 electronic + B5 radar + B6 radioastronomy + B7 reactor outputs) into the canonical Fourier reference as **regression test fixtures**.
**Estimated effort:** 2–3 h.
**License:** Apache-2.0 (this brief; same as the project).

---

## §0. Why D6 exists

The Shaddack birthday-edition production produced **operational FFT analyses across 7 engineering domains**: oscilloscope/scope (B1), audio (B2), vibration (B3), electronic-systems (B4), radar (B5), radio-astronomy (B6), and nuclear-reactor (B7). Each domain shipped Shad-tier narrative chapters PLUS the Python pipeline (`examples/shad/b<n>-<domain>/main.py` or `probe_b1_*.py`) producing falsifiable signal-and-spectrum analyses against canonical mathematical and physical anchors.

The pipelines used the **Python first-cut** as the FFT engine (`numpy.fft.rfft`, `scipy.fft.fft`). Each FFT output is therefore a Python-NumPy/SciPy worst-error reference number that the canonical Fortran + C++ + Pascal + Rust reference implementations should reproduce within IEEE-754 tolerance — they're **production-quality test fixtures hiding in plain sight**, generated as a by-product of the Shaddack ship.

This is the **engineering complement to the textbook-verbatim tier (D1)**: D1 anchors on Press/Cooley-Tukey idealized inputs; D6 anchors on real-world signals with non-ideal characteristics (windowing, leakage, noise floor, narrow-band features), validated against the Python reference at empirical worst-error bounds. **Together D1 + D6 span both the idealized and the operational end** of the canonical reference's domain of application.

This is also the **doctrine §4.4 C1 criterion (textbook-verbatim test coverage ≥3 cases per published anchor) extended empirically**: where D1 supplies textbook-anchored fixtures from 2 sources (NR 1986 + NR 2007), D6 supplies empirical-anchored fixtures from 7 Shaddack-edition domain sources. The combined C1+D6 coverage across canonical-reference tiers becomes one of the strongest such coverage claims in any v0.2 FFT reference implementation.

---

## §1. The brief

Author a sixth deliverable D6 = **Shaddack empirical FFT-regression fixtures** as an extension to the existing `_handoffs/v0.2.x-testbed-expansion-c1-c4/SONNET-BRIEF.md`. The addendum modifies the parent brief's §1 (scope table), §3 (per-deliverable specs), and §4 (acceptance gates) as specified below, then defines D6 itself in §4 of THIS file.

### §1.1 Modification to parent brief §1 scope table

Append one row to the parent brief's §1 deliverable table:

| # | Deliverable | C-criterion | Where it lands | Estimated effort |
|---|---|---|---|---|
| **D6** | Shaddack empirical FFT-regression fixtures — ≥7 production-quality signal+spectrum pairs from B1–B7 Shaddack pipelines | **C1 extension (empirical anchor)** + complements **C2** (cross-backend bit-identity) | `shared/shaddack-empirical/dft.md` + `shared/shaddack-empirical/<domain>/*.json` + `backends/<lang>/tests/test_shaddack_empirical.*` | ~2–3 h |

### §1.2 Modification to parent brief §3 per-deliverable specs

Append a new section §3.7 to the parent brief specifying D6 contents. See §4 below for the verbatim section to append.

### §1.3 Modification to parent brief §4 acceptance gates

Append one row to the parent brief's §4 acceptance gates table:

| Gate | Pass condition | Tag at green |
|---|---|---|
| D6 | 7 Shaddack-empirical fixtures green per backend (Fortran + C++ at SS-C close; Pascal + Rust extend trivially when SS-A + SS-B land) | `v0.0.X-d6-shaddack-empirical-green` |

Modify the rollup row:

| **Rollup** | All 6 gates green for Fortran + C++ (D1-D5 + D6); Pascal + Rust extend trivially when SS-A + SS-B land | **`v0.2.1`** with RELEASE-NOTES-v0.2.1.md authored mirroring v0.2.0 |

---

## §2. Source datasets — what's available in the monorepo

Inventory of Shaddack-edition empirical sources, current state at HEAD `2735b04` (post Track-A+B+C close 2026-05-25):

### §2.1 B1 — Oscilloscope (rich source; SS-C primary anchor)

`examples/shad/b1-scope/data/`:

| Fixture | Provenance | Sampling | Signal characteristic |
|---|---|---|---|
| `b1_s2_squarewave.csv` | `probe_b1_squarewave.py` — analytical 1 kHz square at 50 kHz fs, 5000 samples | 50 kHz, 100 ms | Odd-harmonic series with theoretical $A_n = 4/(\pi n)$ at $f_n = (2n-1)\cdot 1$ kHz |
| `b1_s3_triangle.csv` | `probe_b1_triangle.py` — analytical triangle wave | 50 kHz | Odd-harmonic series with $A_n = 8/(\pi n)^2$ |
| `b1_s4_rlc.csv` | `probe_b1_rlc.py` — series RLC step response | 50 kHz | Damped sinusoid; ringdown frequency at $\omega_0 = 1/\sqrt{LC}$, decay $\alpha = R/(2L)$ |
| `s2a_sine440.ogg` | Audio Hz tone | 44.1 kHz | Single-tone reference at 440 Hz (A4) |
| `s2b_tone440.ogg` | Audio Hz tone variant | 44.1 kHz | Single-tone (alternative source) |
| `s2c_example.ogg` | Audio waveform | 44.1 kHz | Multi-tone audio (e.g. piano chord — to confirm via probe_b1_muon.py provenance) |
| `s4_guitar_e2.ogg` | Guitar E2 string pluck | 44.1 kHz | Plucked-string spectrum: fundamental at 82.4 Hz + harmonic series with decaying envelope |

Each is paired with a `*_head.txt` file containing the first 30 rows of time-series + first 10 one-sided spectrum bins (for chapter embed). These spectrum bins are the **falsifiable target** that the Fortran/C++/Pascal/Rust kernel must reproduce within Option G tolerance.

### §2.2 B3 / B4 / B5 / B6 / B7 — pipeline-generated fixtures

The other Shaddack bands have `main.py` pipelines that produce in-memory signal + FFT outputs. To turn these into regression fixtures, the Sonnet executor runs each pipeline once with a fixed RNG seed and snapshots the input+output as JSON. See §4 D6.2 for the snapshot procedure.

Candidate seeds + signal characteristics:

| Band | Domain | Signal | Expected FFT feature |
|---|---|---|---|
| **B3** | Vibration — bearing fault | BPFO (ball-pass frequency outer-race) at rotor-rpm × cage-ratio | Sideband structure around fault frequency |
| **B4** | Electronic | RC low-pass step response | First-order roll-off at $f_c = 1/(2\pi RC)$ |
| **B5** | Radar | Pulsed CW return with Doppler shift | Doppler line offset from carrier by $2v_r/\lambda$ |
| **B6** | Radio-astronomy | Pulsar timing (B1913+16 surrogate) | Narrow lines at $f_{\text{spin}}$ + harmonics |
| **B7** | Reactor | Reactor neutron-count flicker | Power spectrum of count-rate fluctuations |

---

## §3. Fixture JSON schema

All D6 fixtures share the schema mirroring the existing `shared/golden-vectors/dft_n=*.json` pattern, extended with provenance metadata:

```json
{
  "name": "b1-squarewave-1kHz-50kHz-N=5000",
  "version": "0.1.0",
  "schema": "shaddack-empirical-fft-v1",
  "provenance": {
    "source_pipeline": "examples/shad/b1-scope/probe_b1_squarewave.py",
    "source_data_csv": "examples/shad/b1-scope/data/b1_s2_squarewave.csv",
    "shad_chapter": "fourier/docs/shad/01-oscilloscope.md §S2",
    "generator": "Python 3.11 + numpy 1.26 + scipy 1.11",
    "generated_at": "2026-05-28",
    "rng_seed": null,
    "physical_anchor": "ideal 1 kHz square wave; analytical odd-harmonic series A_n = 4/(pi*n)"
  },
  "input": {
    "N": 5000,
    "sample_rate_hz": 50000.0,
    "samples": [/* 5000 [re, im] complex pairs; real-valued signals have im = 0.0 */]
  },
  "expected_output": {
    "N": 5000,
    "samples": [/* 5000 [re, im] complex pairs — the NumPy/SciPy reference FFT output */]
  },
  "verification": {
    "tolerance_strategy": "OptionG_1e-13_sqrt_N",
    "worst_relative_error_vs_python_reference": 7.2e-14,
    "narrow_band_features": [
      {"freq_hz": 1000.0, "expected_amplitude": 1.2732, "tolerance_rel": 1e-12},
      {"freq_hz": 3000.0, "expected_amplitude": 0.4244, "tolerance_rel": 1e-12}
    ]
  },
  "license": "Apache-2.0",
  "citations": [
    "Shaddack birthday-edition ch.01 Oscilloscope, examples/shad/b1-scope/01-oscilloscope.md §S2",
    "Analytical anchor: Brigham 1988 §6.3 (square-wave Fourier series)"
  ]
}
```

The `verification.narrow_band_features` list (D6-specific extension to the golden-vector schema) allows the test programs to **assert on physically-meaningful features** of the spectrum (e.g., "the fundamental at 1000 Hz must have amplitude $4/\pi \approx 1.2732$ within 1e-12 relative tolerance"). This is the empirical complement to Option G's element-wise bit-identity discipline: D6 tests verify the *shape* of the spectrum is physically correct, not just that it matches Python byte-by-byte.

---

## §4. Per-deliverable spec — D6 contents

Authoring at `shared/shaddack-empirical/dft.md` (new file). Structure:

- **§1 Purpose** — empirical-anchor complement to D1 textbook-verbatim tier; production-domain FFT regression fixtures from B1–B7 Shaddack pipelines
- **§2 Fixture inventory** — table of 7 fixtures by Shaddack band (B1.S2 square / B1.S3 triangle / B1.S4 RLC / B3 vibration / B4 electronic / B5 radar / B6 radioastronomy / B7 reactor — pick 7 of the candidates per §2 above; B1 has 3 strong candidates so the SS-C executor may prefer to land all 3 B1 fixtures + B3 + B4 + B5 + B7 = 7, OR land B1.S2 + B1.S3 + B1.S4 + B3 + B4 + B6 + B7 if pulsar timing fits better than radar for v0.2.1; project-owner discretion at SS-C close)
- **§3 Fixture JSON schema** — verbatim from §3 of THIS file
- **§4 Per-fixture spec** — name + provenance + physical anchor + expected narrow-band features + worst-relative-error vs Python reference
- **§5 Citations** — Shaddack chapter references + analytical/physical anchors (Brigham 1988 for B1.S2/S3; Tukey & Welch 1967 for B3 windowing; Skolnik 1980 for B5 Doppler; Lyne & Graham-Smith 2012 for B6 pulsar; Williams 1974 for B7 reactor noise)

### §4.1 D6.1 — Stage 1 (fixture generation)

Sonnet executor runs each Shaddack pipeline with locked RNG seed (or analytical generator with locked parameters), captures input + Python FFT output + worst-error vs analytical anchor, writes JSON to `shared/shaddack-empirical/<domain>/<name>.json` per the schema.

**Procedure per fixture:**
1. Run the pipeline (`probe_b1_squarewave.py` etc.) or analytical generator with locked seed + parameters
2. Capture in-memory `(input_array, fft_output)` pair
3. Compute physical-anchor worst-error (e.g., for B1.S2, verify $A_1 = 4/\pi$ within 1e-12)
4. Serialize to JSON per §3 schema
5. Write to `shared/shaddack-empirical/<band>/<fixture-name>.json`
6. Append fixture entry to `shared/shaddack-empirical/dft.md` §4 table

**Acceptance gate D6.1:** 7 JSON fixtures committed; `shared/shaddack-empirical/dft.md` § Inventory complete; Python pipeline reproducibility verified (re-running the pipeline produces byte-identical JSON output via diff).

### §4.2 D6.2 — Stage 2 (per-backend test programs)

Per-backend test program `test_dft_shaddack_empirical.<ext>` reading all 7 JSON fixtures, running the canonical kernel on each input, asserting:

1. **Element-wise bit-identity vs Python `expected_output`** at Option G tolerance (`1e-13 × √N`) — same discipline as existing golden-vector tests.
2. **Physical-anchor checks per `verification.narrow_band_features`** — for each feature: locate the spectrum bin, compute amplitude (= 2·|X[k]|/N for real-valued single-sided), assert against expected within stated relative tolerance. The physical-anchor check is the **empirical complement to bit-identity** — it answers "is the spectrum physically correct?" not just "does it match Python byte-by-byte?"

**Acceptance gate D6.2:** Per-backend test program green on Fortran + C++ (at SS-C close) at Option G tolerance for element-wise + at fixture-specified tolerances for narrow-band features. Pascal + Rust test programs follow automatically once SS-A + SS-B land — the test-program structure mirrors the existing 4 standard test suites per backend.

### §4.3 D6.3 — Cross-backend bit-identity extension

Modify `tests/cross_backend/test_bit_identity.py` (the D5 deliverable from the parent brief) to include the 7 Shaddack-empirical fixtures in its pairwise comparison loop. After SS-C close, the bit-identity matrix becomes:

```
fixtures = (
    'shared/golden-vectors/dft_n=*.json'  # D5 baseline: 6 textbook-anchored
    + 'shared/textbook-verbatim/*.json'    # D1 textbook-verbatim: 6+ examples
    + 'shared/cooley-tukey-1965/*.json'    # D2 historical reproduction: 1 example
    + 'shared/shaddack-empirical/**/*.json' # D6 Shaddack empirical: 7 fixtures
)
for backend_a, backend_b in pairs(backends):
    for fixture in fixtures:
        assert worst_error_bit_identical(backend_a, backend_b, fixture)
```

**Acceptance gate D6.3:** Cross-backend bit-identity CI workflow green on Fortran + C++ + (post-SS-A) Pascal + (post-SS-B) Rust across all D5+D1+D2+D6 fixtures.

---

## §5. Tag at green

After D6.1 + D6.2 + D6.3 all green on Fortran + C++:

**Tag** `v0.0.X-d6-shaddack-empirical-green` (X = next sequential).

After SS-A + SS-B + SS-C all green (full v0.2.1 rollup): tag `v0.2.1` PUBLIC + subtree-push to `lege-artis/fourier` + GitHub Release authored.

---

## §6. Out of scope for D6

- Generating NEW Shaddack-edition pipelines beyond what's already in `examples/shad/` (separate workstream).
- Reproducing the audio `.ogg` decoding inside the Pascal/Rust test programs — fixtures are pre-rendered to JSON; backends don't need libsndfile / hound. (B1 audio fixtures derive from `.ogg` source files at pre-generation time, not at test-runtime.)
- Multi-dimensional DFT (2D / 3D) fixtures — v0.3+ scope per ADR-001.
- Window-function pre-processing as a kernel concern — D6 fixtures may use Hann/Hamming windowing at generation time, but the kernel itself remains unwindowed (windowing is application-domain, not kernel concern).
- Shad-tier narrative updates referencing the new fixtures — separate workstream (queueable for B1+B3+B5 chapter minor revisions when desired).

---

## §7. Coordination with SS-A and SS-B

- **D6.1 fixtures (JSON in `shared/shaddack-empirical/`) are produced ONCE by SS-C.** SS-A and SS-B consume them as input to their respective `test_dft_shaddack_empirical.{pas,rs}` test programs.
- **If SS-C completes before SS-A / SS-B:** the Pascal + Rust ports include the D6 test program at port-completion time; tag-at-green for SS-A / SS-B includes D6 verification.
- **If SS-A / SS-B complete before SS-C:** Pascal / Rust ports tag at green without D6; D6 lands as a follow-up commit per backend when SS-C produces fixtures.

This is the same fixture-share pattern used between D5 (cross-backend bit-identity CI from the parent brief) and the per-backend test programs: SS-C produces canonical fixtures; per-backend test programs consume them; no cross-track collisions.

---

**End D6-SHADDACK-EMPIRICAL-ADDENDUM-FOR-C1-C4-BRIEF.md.**
