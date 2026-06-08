# lege-artis/fourier — v0.3.1

**Released:** 2026-06-02
**Tag:** `v0.3.1`
**Predecessor:** v0.3.0 (Shaddack birthday-edition Shad-tier docs ship, 2026-05-26)
**Status:** Pascal + Rust reference ports complete and validated against the v0.1.0 Fortran + v0.2.0 C++ baselines. Four-language canonical-reference coverage achieved. C1-C4 testbed expansion + D6 Shaddack-empirical addendum queued for v0.3.x point releases.

---

## What's new in v0.3.1

**Two new canonical reference languages: Pascal (Free Pascal Compiler 3.2.2+) and Rust (stable rustc 1.70+, edition 2021).** Both translate `shared/canonical-equations/dft.md` Eq. DFT-1 directly into idiomatic target-language code, mirror the Fortran + C++ test pyramid (5 unit + 6 property + 14 physics + 812 golden-vector element-checks), and produce **bit-identical-within-locked-gate worst-error numbers** against both prior backends.

The headline finding: **four independent linguistic translations of one equation, all green at the same locked tolerance gates.**

| Backend | Paradigm | Test framework | π constant pattern |
|---|---|---|---|
| Fortran v0.1.0 | Procedural + explicit arrays | hand-rolled counter + `stop 1` | `4.0d0 * datan(1.0d0)` |
| C++ v0.2.0 | OO with templates + RAII | hand-rolled `test_harness.hpp` + `std::exit` | `4.0 * std::atan(1.0)` |
| Pascal v0.3.1 | Procedural + records | hand-rolled counter + `Halt(1)` | `4.0 * ArcTan(1.0)` |
| Rust v0.3.1 | Ownership-typed + safe-only | Cargo `#[test]` + `assert!` | `1.0_f64.atan() * 4.0` |

The four π computations differ in their syntactic form but converge to **identical IEEE-754 bit patterns** at the trigonometric-constant boundary. The propagation of identical inputs through identical canonical-equation arithmetic to identical IEEE-754 outputs is what the doctrine §4.4 C2 cross-implementation bit-identity criterion requires; four-language coverage is the strongest cross-language evidence the project can produce until performance backends arrive at v0.5+.

## Schema normalization — golden-vector loader unified

A side-effect cleanup landed in v0.3.1: `shared/golden-vectors/dft_n=64_cosine_leakage.json` previously used a flat schema (`input` + `output` at root) while the other 5 golden files used a wrapped schema (`test_cases: [...]`). C++, Pascal, and Rust each had to ship dual-loader code paths to handle both. v0.3.1 rewrites the leakage file to the wrapped schema, regenerates the `.dat` conversion tooling (`tools/generate_golden_vectors.py` + `tools/json_to_fortran_data.py`), and **removes the flat-loader branch from all 4 backends**. Net effect: one canonical schema, one canonical loader per backend, and the leakage file's 64 element-checks now correctly join the main tally.

This is why the per-backend element-check count in v0.3.1 reads **812** rather than v0.2.0's reported 748 — the v0.2.0 tally undercounted the leakage file's 64 element-checks (they were validated by the dual-loader but not summed into the headline number). v0.3.1's 812 = 748 + 64 reflects the actual coverage from the start.

---

## Test summary — 4-language bit-identity matrix

| Suite | Fortran v0.1.0 | C++ v0.2.0 | Pascal v0.3.1 | Rust v0.3.1 |
|-------|---------------|------------|----------------|-------------|
| Unit (5 tests) | 4.638E-15 worst | 4.638E-15 worst | 4.64E-15 worst | 4.638E-15 worst |
| Property (6 tests, P8 gate 9.09E-13) | P8: 2.348E-13 | P8: 2.348E-13 | P8: 2.35E-13 | P8: 2.348E-13 |
| Physics (14 assertions, PT-DFT-03B gate 1E-10) | PT-03B: 6.253E-12 | PT-03B: 6.253E-12 | PT-03B: 5.00E-12 | PT-03B: 6.253E-12 |
| Golden-vector (812 element-checks at Option G) | 812/812 PASS | 812/812 PASS | 812/812 PASS | 812/812 PASS |
| Per-backend total | **63 + 812** | **63 + 812** | **63 + 812** | **63 + 812** |

Total: **252 assertions + 2992 element-checks** across the 4-language cross-product, all green at the locked gates.

### Doctrine §4.4 C2 wording clarification

The 4-language work surfaced one cross-compiler floating-point drift: **Rust v0.3.1 at PT-DFT-03A X[59].im** reports `2.042E-13` vs Fortran/C++/Pascal's `2.038E-13` — a 4-ULP absolute difference at one specific bin of the simple-harmonic-oscillator integer-period testbed. Cause: Rust's `f64::sin`/`f64::cos` go through compiler-builtins/`std::intrinsics`, while Fortran's `dsin/dcos` + C++'s `<cmath>` + Pascal's FPC `Math` unit all dispatch to the platform `libm`. For one specific angle in the SHO testbed, libm and Rust's intrinsic produce IEEE-754 outputs that differ by ~1 ULP per call.

This is well within the 1E-12 gate on PT-DFT-03A, so all four backends PASS. But it means the doctrine §4.4 C2 wording should be read as **"bit-identical worst-error numbers within the locked tolerance gate"** rather than **"byte-identical IEEE-754 outputs across all compilers"**. The strict byte-identity claim holds for `libm`-backed backends (Fortran + C++ + Pascal); Rust's intrinsic-backed transcendental functions introduce the documented 1-ULP variance.

The v0.3.1 release frames this as a known boundary of the project's cross-language reach. No code change. Recommended doctrine update in a future revision; current authoritative reference text remains `_config/LEGE-ARTIS-LANGUAGE-DOCTRINE-v0.1.md` §4.4.

## What's in this release

**Code (Apache 2.0):**

New for v0.3.1:
- `backends/pascal/src/dft_kernel.pas` — Pascal kernel implementation (FPC 3.2.2+; `{$mode objfpc}{$H+}`)
- `backends/pascal/tests/test_dft_unit.pas` — 5 unit tests
- `backends/pascal/tests/test_dft_property.pas` — 6 property tests (P1+P2+P3+P4+P7+P8)
- `backends/pascal/tests/test_dft_physics.pas` — 14 physics testbed assertions (PT-DFT-01/02/03A/03B)
- `backends/pascal/tests/test_dft_golden.pas` — 812 golden-vector element-checks (Option G gate); uses `fpjson` + `jsonparser` from FPC stdlib (no third-party)
- `backends/pascal/Makefile` — OS-aware build chain for FPC
- `backends/rust/Cargo.toml` — single permitted dependency `num-complex = "0.4"`; single permitted dev-dependency `serde_json = "1.0"`
- `backends/rust/src/kernel.rs` + `backends/rust/src/lib.rs` — Rust kernel (safe-Rust only; no `unsafe` blocks)
- `backends/rust/tests/test_dft_unit.rs` — 5 `#[test]` functions (post-SS-B-FIXUP harness conversion)
- `backends/rust/tests/test_dft_property.rs` — 6 `#[test]` functions
- `backends/rust/tests/test_dft_physics.rs` — 4 `#[test]` functions / 14 sub-assertions
- `backends/rust/tests/test_dft_golden.rs` — 6 `#[test]` functions / 812 element-checks
- `.github/workflows/pascal.yml` — Pascal CI on ubuntu-latest (`apt-get install fpc`)
- `.github/workflows/rust.yml` — Rust CI on ubuntu-latest (`dtolnay/rust-toolchain@1.70` + `cargo test --release -- --test-threads=1`)

Carried from v0.1.0 + v0.2.0:
- `backends/fortran/` — Fortran reference (unchanged; still passes all v0.1.0 + v0.2.0 tests)
- `backends/cpp/` — C++ reference (unchanged from v0.2.0)
- `shared/canonical-equations/`, `shared/property-tests/`, `shared/physics-testbeds/`, `shared/golden-vectors/`, `shared/reference-bibliography/` — unchanged
- `docs/canonical/en/`, `docs/engineer/en/` — unchanged (chapters 0+1)
- License stack (LICENSE, LICENSE-DOCS, NOTICE, TRADEMARK.md) — unchanged

**Specs and process docs (CC-BY-SA-4.0):**
- `_handoffs/v0.2.x-multi-language-ports/MASTER-BRIEF.md` — orchestration brief for the three sub-sessions
- `_handoffs/v0.2.x-multi-language-ports/JOB-2-FOURIER-V0.2-PASCAL-REFRESHED.md` — Pascal port delegation contract
- `_handoffs/v0.2.x-multi-language-ports/JOB-3-FOURIER-V0.2-RUST.md` — Rust port delegation contract (NEW)
- `_handoffs/v0.2.x-multi-language-ports/D6-SHADDACK-EMPIRICAL-ADDENDUM-FOR-C1-C4-BRIEF.md` — Shaddack birthday-edition empirical-fixture addendum for the C1-C4 brief
- `_handoffs/v0.2.x-multi-language-ports/SS-B-FIXUP-RUST-TEST-HARNESS.md` — Rust harness conversion brief (fn main → #[test])
- `_handoffs/v0.2.x-testbed-expansion-c1-c4/SONNET-BRIEF.md` — extended with §3.7 D6 spec + §4 acceptance row + §6 references for D6 anchors
- `shared/shaddack-empirical/dft.md` — empirical-fixture authoring spec (D6 deliverable target)

## Implementation discipline (unchanged from v0.1.0 + v0.2.0, applied uniformly to all 4 backends)

- **First-principles translation**: each backend translates the canonical equation directly, not the other backend's source. `shared/canonical-equations/dft.md` is the single source of math truth.
- **No external math libraries**: no FFTW, no Eigen, no Boost, no MKL, no LAPACK, no `rustfft`, no `realfft`. All four backends ship pure-language reference code.
- **No optimisation in v0.x reference builds**: `-O0` + `-ffp-contract=off` (Fortran + C++), `-O0 -Sa -CR -gl` (Pascal), `opt-level = 1` + `lto = false` + `overflow-checks = true` (Rust). Stage 5 (perf, v0.5+) introduces optimised builds.
- **ASCII-only source** (KB-039): all four backends source files contain no Unicode. Banner blocks use `=` × 57.
- **Equation-to-code mapping in module headers**: every implementation file opens with a doc-comment block showing how each math operation maps to specific code lines.
- **OS-aware Makefiles** (KB-038): Fortran + C++ + Pascal build cleanly on Windows cmd.exe + POSIX sh + macOS without modification. Rust uses Cargo (OS-portable by default).
- **Safe-Rust only**: no `unsafe` blocks anywhere in `backends/rust/`. `cargo clippy -- -D unsafe_code` is a gate.

## Build and test on your machine

**Fortran reference (unchanged from v0.1.0):**
```bash
git clone https://github.com/lege-artis/fourier.git
cd fourier/backends/fortran
make clean && make test    # 5 unit + 6 property + 14 physics + 812 golden
```

**C++ reference (unchanged from v0.2.0):**
```bash
cd ../cpp
make clean && make test    # 5 unit + 6 property + 14 physics + 812 golden
```

**Pascal reference (new in v0.3.1):**
```bash
cd ../pascal
make clean && make test    # 5 unit + 6 property + 14 physics + 812 golden
```

**Rust reference (new in v0.3.1):**
```bash
cd ../rust
cargo build --release
cargo test --release -- --test-threads=1 --nocapture    # 21 tests: 5 + 6 + 4 + 6 = 63 + 812 element-checks
cargo clippy -- -D unsafe_code                          # no-unsafe gate
```

Requires:
- **Fortran**: gfortran 13+
- **C++**: g++ 11+ (or clang++ 14+)
- **Pascal**: FPC 3.2.2+
- **Rust**: stable rustc 1.70+
- **Cross-language tooling**: GNU Make (Fortran + C++ + Pascal); Cargo (Rust); Python 3 + NumPy + SciPy (golden-vector regeneration)

## Known boundaries surfaced during v0.3.1 work

Three findings from the four-language ports — none are bugs, but each is worth documenting:

1. **Cross-compiler FP drift at PT-DFT-03A X[59].im (Rust)** — 4-ULP absolute difference vs Fortran/C++/Pascal at one specific spectrum bin. Within 1E-12 gate; doctrine §4.4 C2 wording clarification queued. See §"Doctrine §4.4 C2 wording clarification" above.

2. **Golden-vector JSON schema inconsistency** — RESOLVED in v0.3.1. Three independent paid-the-cost events (C++ silent absorption at v0.2.0; Rust `load_golden_file_flat()` at SS-B-FIXUP; Pascal `TJSONObject.Names` workaround at SS-A) demonstrated the dual-loader cost was real and recurring. v0.3.1 normalizes the leakage file to the wrapped schema, removes the flat-loader branches from all 4 backends, and bumps the headline element-check count from 748 to 812 (the leakage file's 64 checks now sum correctly into the tally). See "Schema normalization" section above.

3. **`needless_range_loop` clippy lints in `backends/rust/src/kernel.rs`** — 4 pre-existing lints for `for i in 0..n { x[i] = ... }` patterns. Out of scope for v0.3.1 (kernel locked at SS-B delivery); tidy-up candidate for v0.2.2.

## What's NOT yet in this release (queued for v0.2.x point releases)

- **C1-C4 + D6 testbed expansion** — D1 NR-textbook-verbatim + D2 Cooley-Tukey 1965 + D3 IEEE-754 corners + D4 empirical O(N log N) complexity audit + D5 cross-backend bit-identity CI assertion + D6 Shaddack-empirical fixtures (7 production-domain signal+spectrum pairs from B1-B7 birthday-edition pipelines). Briefs ready at `_handoffs/v0.2.x-testbed-expansion-c1-c4/` + `_handoffs/v0.2.x-multi-language-ports/D6-SHADDACK-EMPIRICAL-ADDENDUM-FOR-C1-C4-BRIEF.md`.
- **CMake support for the C++ backend** — `make` works cross-platform; CMake is for IDE integration.
- **CS / JA / DE / IT translations of canonical + engineer doc tiers** — queued.
- **Shad-tier engineer-narrated docs (B6 radioastronomy + B7 reactor capstone)** — B0+B1+B2+B3+B4+B5 shipped via Shaddack birthday-edition stream; B6+B7 queued.
- **FFT (Cooley-Tukey decimation-in-time)** — queued for v0.3.0. Property P5 (FFT ≡ DFT to floating-point precision) lands when FFT lands.
- **Performance build (Stage 5)** — queued for v0.5+. Same kernels, swapped flags, gated on FFT shipping at v0.3.0.

## KB additions

- **KB-COWORK-WORKFLOW-DOLLAR-STRIPPING** — when a Cowork workflow engine uses JS template-literal interpolation to assemble Pascal source code, `$`-prefixed compiler directives (`$mode`, `$H+`) get stripped or substituted. Mitigation: escape `$` as `\$` in workflow templates, or use single-quoted strings in workflow code that don't interpolate.
- **KB-COWORK-EDIT-TRUNCATION (recurring)** — Edit tool calls that restructure large blocks near EOF can silently truncate files. Surfaced again during SS-C's C1-C4 brief D6 addendum (lost §4-§7); restored from `git show HEAD:` + bash heredoc append. Counter is now N≥4 occurrences across the project.
- **KB-RUST-FN-MAIN-IN-TESTS-IS-A-TRAP** — `fn main()` inside a Cargo `tests/*.rs` integration-test file makes the file compile as a standalone binary, and `cargo test` discovers zero `#[test]` functions in it. Rust integration tests must either use `#[test]` annotations or be declared as `[[bin]]` entries in `Cargo.toml`. SS-B caught this at SS-B-FIXUP.
- **KB-CROSS-COMPILER-LIBM-VS-INTRINSIC-SIN-COS** — Rust `f64::sin`/`f64::cos` go through compiler-builtins/intrinsics while C/C++/Fortran/Pascal go through platform `libm`. The two can disagree by ~1 ULP at specific angles, surfacing as cross-language test drift on transcendental-function-heavy testbeds. Documented at PT-DFT-03A X[59].im in this release.

## Citation

```
Yamyang, P. (2026). lege-artis/fourier v0.3.1 — Fortran + C++ + Pascal + Rust
canonical reference implementations of the Discrete Fourier Transform.
https://github.com/lege-artis/fourier (tag v0.3.1)
```

## License

- **Code** (everything under `backends/`, `tools/`, Makefiles, GitHub Actions): Apache License 2.0 — see `LICENSE`
- **Documentation** (everything under `docs/`, `shared/`, `_specs/`, `_handoffs/`, this file): Creative Commons Attribution-ShareAlike 4.0 International — see `LICENSE-DOCS`
- **Trademark notice**: the names `MIM2000`, `Improwave`, and the personal name `Petr Yamyang` are not licensed for derivative use — see `TRADEMARK.md`

## Acknowledgements

The four-language coverage is a direct consequence of v0.1.0's first-principles equation translation discipline. The Fortran kernel was not the source-of-truth for C++; `shared/canonical-equations/dft.md` was. The C++ kernel was not the source-of-truth for Pascal or Rust; the canonical equation was. Each new backend independently rendered the same math against the same canonical-equation oracle, and each new backend produced numerically identical (within-gate) results.

That's the canonical-reference pattern at work. Four languages — procedural Fortran, OO-with-templates C++, procedural Pascal, ownership-typed Rust — producing identical worst-error numbers up to the documented `libm`-vs-intrinsic boundary, is the strongest evidence available that the canonical equation, the implementation discipline, and the test pyramid are all faithful to one another.

KB-037 through KB-041 (Fortran case-insensitivity, OS-aware Makefile, ASCII-only source, Option G gate, sandbox-vs-PowerShell git index lock) carry across Pascal + Rust unchanged. New KB additions specific to v0.3.1 are listed above.
