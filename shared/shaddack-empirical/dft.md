# Shaddack Empirical FFT Regression Fixtures

**Schema version:** shaddack-empirical-fft-v1
**Status:** Fixture definition spec — JSON files generated at D6 execution time by the SS-C Sonnet executor
**Author:** Opus (orchestrator) — 2026-06-02
**License:** Apache-2.0 (fixtures + test programs); CC-BY-SA-4.0 (this narrative doc)

---

## §1 Purpose

These fixtures are the empirical-anchor complement to the textbook-verbatim tier (D1).
Where D1 anchors on idealised textbook inputs from Numerical Recipes 1986 + 2007,
D6 anchors on **real-world signals with non-ideal characteristics** — windowing, leakage,
noise floor, narrow-band features — validated against Python NumPy/SciPy reference FFT
output as a by-product of Shaddack birthday-edition production.

Each fixture is a production-quality `(signal, fft_output)` pair: the input was generated
or read from a file by a Shaddack pipeline; the output is the Python NumPy/SciPy reference
that the canonical Fortran + C++ + Pascal + Rust kernels must reproduce within Option G
tolerance (1e-13 * sqrt(N)).

Together D1 + D6 span both the idealised and the operational end of the canonical
reference's domain of application.

---

## §2 Fixture inventory

| Fixture ID | Band | Domain | Signal characteristic | Physical anchor |
|---|---|---|---|---|
| SE-B1-S2 | B1 | Oscilloscope — square wave | 1 kHz square at 50 kHz fs, N=5000; odd-harmonic series | A_n = 4/(pi*n); f_n = (2n-1)*1 kHz |
| SE-B1-S3 | B1 | Oscilloscope — triangle wave | 1 kHz triangle at 50 kHz fs, N=5000; odd-harmonic series, faster decay | A_n = 8/(pi*n)^2 |
| SE-B1-S4 | B1 | Oscilloscope — RLC | Series RLC step response at 50 kHz; damped sinusoid | omega_0 = 1/sqrt(LC); alpha = R/(2L) |
| SE-B3 | B3 | Vibration — bearing fault | BPFO signal at rotor-rpm * cage-ratio; sideband structure | Ball-pass frequency outer-race formula |
| SE-B4 | B4 | Electronic — RC filter | RC low-pass step response; first-order roll-off | f_c = 1/(2*pi*R*C) |
| SE-B6 | B6 | Radio-astronomy — pulsar | Pulsar timing surrogate (B1913+16); narrow lines at f_spin + harmonics | Lyne & Graham-Smith 2012 §2 |
| SE-B7 | B7 | Reactor — neutron count | Reactor neutron-count flicker; 1/f power spectrum of count-rate fluctuations | Williams 1974 reactor noise |

Note on B5 (radar): excluded from the v0.2.1 primary set because the Doppler-shift
feature is strongly geometry-parameter-dependent, making physical-anchor tolerances
harder to lock without a fixed scene geometry. The SE-B6 pulsar fixture provides
the narrow-line precision test that B5 was also intended to supply. B5 can be added
in a v0.2.2 extension if desired (using a fixed synthetic scene: carrier=10 GHz,
target_velocity=100 m/s, rng_seed=42).

---

## §3 Fixture JSON schema

All D6 fixtures use schema `shaddack-empirical-fft-v1`, which extends the existing
`shared/golden-vectors/dft_n=*.json` pattern with provenance metadata and
physical-anchor feature assertions.

```json
{
  "name": "<fixture-id>",
  "version": "0.1.0",
  "schema": "shaddack-empirical-fft-v1",
  "provenance": {
    "source_pipeline": "<path to Python pipeline relative to fourier/ root, OR 'synthetic-from-shad-narrative'>",
    "source_data_csv": "<path to input CSV if applicable; null otherwise>",
    "shad_chapter": "<fourier/docs/shad/XX-domain.md §SN>",
    "generator": "Python 3.11 + numpy 1.26 + scipy 1.11",
    "generated_at": "YYYY-MM-DD",
    "rng_seed": "<integer or null>",
    "physical_anchor": "<human-readable statement of the analytical reference>"
  },
  "input": {
    "N": "<integer>",
    "sample_rate_hz": "<float or null>",
    "samples": [["<re>", "<im>"], "..."]
  },
  "expected_output": {
    "N": "<integer>",
    "samples": [["<re>", "<im>"], "..."]
  },
  "verification": {
    "tolerance_strategy": "OptionG_1e-13_sqrt_N",
    "worst_relative_error_vs_python_reference": "<float — populated at generation time>",
    "narrow_band_features": [
      {
        "freq_hz": "<float or null>",
        "bin_index": "<integer>",
        "expected_amplitude": "<float>",
        "tolerance_rel": "<float>",
        "description": "<human-readable feature label>"
      }
    ]
  },
  "license": "Apache-2.0",
  "citations": ["<citation 1>", "<citation 2>"]
}
```

**Field notes:**
- `input.samples` — N [re, im] pairs. Real-valued signals have im = 0.0 for every element.
- `expected_output.samples` — N [re, im] pairs from `numpy.fft.fft(input_complex)`.
- `verification.narrow_band_features` — optional physical-anchor assertions. Each entry
  specifies a spectral bin by `bin_index` (the integer index into the kernel output array)
  and `freq_hz` (informational). The test checks: `2 * abs(X[bin_index]) / N` against
  `expected_amplitude` within `tolerance_rel`.
- `verification.worst_relative_error_vs_python_reference` — populated at generation time
  by the Python generator. Used as documentation; test programs recompute and assert
  against `1e-13 * sqrt(N)`.

---

## §4 Per-fixture spec

### SE-B1-S2 — 1 kHz square wave (50 kHz fs, N=5000)

**Source pipeline:** `examples/shad/b1-scope/probe_b1_squarewave.py`
**Source CSV:** `examples/shad/b1-scope/data/b1_s2_squarewave.csv`
**Physical anchor:** Ideal square wave odd-harmonic series. At 50 kHz / 5000 samples,
frequency resolution is 10 Hz/bin. Bin k=100 (1 kHz) carries amplitude 4/pi approx 1.2732.

narrow_band_features:
- bin_index=100, expected_amplitude=1.27323954... (=4/pi), tolerance_rel=1e-12,
  description="fundamental 1 kHz"
- bin_index=300, expected_amplitude=0.42441318... (=4/(3*pi)), tolerance_rel=1e-12,
  description="3rd harmonic 3 kHz"
- bin_index=500, expected_amplitude=0.25464790... (=4/(5*pi)), tolerance_rel=1e-12,
  description="5th harmonic 5 kHz"

If probe_b1_squarewave.py is not present, generate analytically:
```python
import numpy as np
N, fs, f0 = 5000, 50000.0, 1000.0
t = np.arange(N) / fs
x = np.sign(np.sin(2 * np.pi * f0 * t))
```

### SE-B1-S3 — 1 kHz triangle wave (50 kHz fs, N=5000)

**Source pipeline:** `examples/shad/b1-scope/probe_b1_triangle.py`
**Physical anchor:** Triangle wave A_n = 8/(pi*n)^2 for odd n; even harmonics are zero.

narrow_band_features:
- bin_index=100, expected_amplitude=0.81056946... (=8/pi^2), tolerance_rel=1e-12,
  description="fundamental 1 kHz"
- bin_index=300, expected_amplitude=0.09006327... (=8/(9*pi^2)), tolerance_rel=1e-12,
  description="3rd harmonic"

If probe_b1_triangle.py is not present, generate analytically:
```python
from scipy.signal import sawtooth
x = sawtooth(2 * np.pi * f0 * t, width=0.5)  # triangle = sawtooth(width=0.5)
```

### SE-B1-S4 — Series RLC step response (50 kHz fs)

**Source pipeline:** `examples/shad/b1-scope/probe_b1_rlc.py`
**Physical anchor:** Damped sinusoid; omega_0 = 1/sqrt(LC), alpha = R/(2L).
Physical-anchor tolerance is broader (1e-10) because of spectral leakage from the
finite window applied to a damped sinusoid.

narrow_band_features:
- bin_index corresponding to omega_0/(2*pi) Hz (SS-C executor computes from locked
  R, L, C parameters): expected_amplitude relative to DC (see pipeline); tolerance_rel=1e-10

If probe_b1_rlc.py is not present, generate analytically with R=100, L=1e-3, C=1e-7:
```python
omega_0 = 1.0 / np.sqrt(L * C)   # ~100 krad/s
alpha   = R / (2 * L)             # ~50000 s^-1
x = np.exp(-alpha * t) * np.cos(omega_0 * t)
```

### SE-B3 — Vibration bearing-fault BPFO (rng_seed=42)

**Source pipeline:** `examples/shad/b3-vibration/main.py` or synthetic
**Physical anchor:** BPFO sideband structure at f_bpfo = N_b/2 * RPM/60 * (1 - d/D * cos(beta)).

If main.py is not present, generate synthetically with locked parameters:
```python
# N_b=8 balls, RPM=1800, d/D=0.33, beta=0 deg
f_bpfo = 8/2 * (1800/60) * (1 - 0.33)  # ~44.9 Hz
np.random.seed(42)
noise = np.random.randn(N) * 0.1
x = np.sin(2 * np.pi * f_bpfo * t) + noise
```

narrow_band_features:
- bin_index for f_bpfo; expected_amplitude >= 0.8 (dominant over noise floor);
  tolerance_rel=1e-8 (broader because noise component)

### SE-B4 — RC low-pass step response (rng_seed=42)

**Source pipeline:** `examples/shad/b4-electronic/main.py` or synthetic
**Physical anchor:** First-order roll-off at f_c = 1/(2*pi*R*C).

If main.py is not present, generate analytically with R=1000, C=1e-7 (f_c ~= 1592 Hz):
```python
f_c = 1.0 / (2 * np.pi * R * C)
# Step response of RC filter via convolution with impulse response h(t)=f_c*exp(-f_c*t)
h = f_c * np.exp(-2 * np.pi * f_c * t)
x = np.convolve(np.ones(N), h, mode='full')[:N]
```

narrow_band_features:
- DC bin (bin_index=0): expected_amplitude near 1.0 (DC pass-through);
  tolerance_rel=1e-8
- bin_index for f_c: expected_amplitude approx 0.707 * DC (-3 dB); tolerance_rel=1e-6

### SE-B6 — Pulsar timing surrogate B1913+16 (rng_seed=42)

**Source pipeline:** `examples/shad/b6-radioastronomy/main.py` or synthetic
**Physical anchor:** Pulsar B1913+16 spin period P0 = 0.059030 s -> f_spin ~= 16.94 Hz.
Per Lyne & Graham-Smith 2012.

If main.py is not present, generate synthetically:
```python
P0 = 0.059030   # s
f_spin = 1.0 / P0   # ~16.94 Hz
np.random.seed(42)
noise = np.random.randn(N) * 0.05
x = np.sin(2 * np.pi * f_spin * t) + noise
```

narrow_band_features:
- bin_index for f_spin (nearest integer to f_spin * N / fs);
  expected_amplitude >= 0.9; tolerance_rel=1e-10

### SE-B7 — Reactor neutron-count flicker (rng_seed=42)

**Source pipeline:** `examples/shad/b7-nuclear-reactor/main.py` or synthetic
**Physical anchor:** 1/f power spectrum of Poisson-shot-noise count-rate fluctuations.
Per Williams 1974. No narrow-line features; element-wise tolerance only.

If main.py is not present, generate synthetically:
```python
np.random.seed(42)
# Poisson shot noise around mean count rate lambda=1000 counts/s
x = np.random.poisson(lam=1000 / fs, size=N).astype(float) - 1000 / fs
```

narrow_band_features: [] (empty — physical-anchor check is on the log-log PSD slope
envelope, which is verified separately by the narrative; test relies on element-wise
bit-identity only for this fixture)

---

## §5 Test program structure (per backend)

Each backend's test program `test_shaddack_empirical.<ext>` follows the same pattern
as the existing golden-vector test programs, with two assertion layers:

**Layer 1 — Element-wise bit-identity** (Option G, 1e-13 * sqrt(N)):
```
read fixture JSON
run backend kernel on input.samples
worst_rel = max(|output - expected_output| / max(|expected_output|, scale_floor=1.0))
assert worst_rel <= 1e-13 * sqrt(N)
```

**Layer 2 — Physical-anchor narrow-band feature checks**:
```
for each feature in verification.narrow_band_features:
    amplitude = 2 * abs(output[feature.bin_index]) / N
    assert |amplitude - feature.expected_amplitude| / feature.expected_amplitude <= feature.tolerance_rel
```

If `narrow_band_features` is empty (e.g. SE-B7), only Layer 1 runs.

The Fortran test program reads JSON via a minimal stdlib I/O routine (same pattern as
`test_golden_vectors.f90`). The C++ test program uses nlohmann/json or equivalent
(same pattern as `test_golden_vectors.cpp`).

---

## §6 Cross-backend bit-identity extension (D6.3)

After SS-C delivers the 7 fixture JSONs, `tests/cross_backend/test_bit_identity.py`
(D5 deliverable) is extended to include them. The combined fixture corpus becomes:

```python
import glob
fixtures = (
    glob.glob('shared/golden-vectors/dft_n=*.json')          # D5 baseline: 6
    + glob.glob('shared/textbook-verbatim/*.json')            # D1: 6+
    + glob.glob('shared/golden-vectors/cooley-tukey-1965-n8.json')  # D2: 1
    + glob.glob('shared/shaddack-empirical/**/*.json', recursive=True)  # D6: 7
)
for backend_a, backend_b in pairs(backends):
    for fixture in fixtures:
        assert worst_error_bit_identical(backend_a, backend_b, fixture)
```

Total at D6.3 close: 20+ fixtures across the (Fortran, C++) pairwise comparison.

---

## §7 Generator script

`shared/shaddack-empirical/generate_fixtures.py` — authored by the SS-C Sonnet
executor at D6.1 delivery time. It:
1. Imports the 7 signal generators (from pipeline or analytical fallback).
2. Runs each with locked parameters / rng_seed.
3. Computes `numpy.fft.fft(x.astype(complex))` as the Python reference.
4. Computes `worst_relative_error_vs_python_reference` against the expected output.
5. Verifies physical-anchor features pass at the stated tolerances.
6. Writes JSON to `shared/shaddack-empirical/<band>/<fixture-id>.json`.

The generator is deterministic: same Python version + same numpy version + same
rng_seed -> byte-identical JSON. Pete can regenerate fixtures at any time by re-running:
```
cd fourier
python3 shared/shaddack-empirical/generate_fixtures.py
```

---

## §8 Citations

- Brigham, E. O. (1988). *The Fast Fourier Transform and Its Applications*.
  Prentice Hall. — square/triangle harmonic-series anchor (SE-B1-S2, SE-B1-S3).
- Shaddack birthday-edition ch.01 Oscilloscope,
  `fourier/docs/shad/01-oscilloscope.md` §S2–§S4.
- Shaddack birthday-edition ch.03 Vibration,
  `fourier/docs/shad/03-vibration.md`.
- Shaddack birthday-edition ch.04 Electronic,
  `fourier/docs/shad/04-electronic.md`.
- Shaddack birthday-edition ch.06 Radioastronomy,
  `fourier/docs/shad/06-radioastronomy.md`.
- Shaddack birthday-edition ch.07 Nuclear-reactor capstone,
  `fourier/docs/shad/07-nuclear-reactor.md`.
- Lyne, A. G., & Graham-Smith, F. (2012). *Pulsar Astronomy*, 4th ed.
  Cambridge University Press. — B1913+16 spin period (SE-B6).
- Williams, M. M. R. (1974). *Random Processes in Nuclear Reactors*.
  Pergamon Press. — reactor neutron-count noise (SE-B7).

---

*End shared/shaddack-empirical/dft.md*
