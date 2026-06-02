# SS-B — Rust full-scoped port of the canonical DFT kernel

**Status:** Ready to delegate.
**Author:** Opus orchestration (ThinkPad-side Cowork session 2026-05-28 PM).
**Target executor:** Sonnet session, runnable independently or in parallel with SS-A (Pascal) and SS-C (D6 Shaddack-empirical).
**Locks-in version:** lege-artis/fourier v0.2.0 PUBLIC (Fortran v0.1.0 + C++ v0.2.0 both green at bit-identical worst-error numbers).
**Goal:** drive lege-artis/fourier from v0.2.0 → +Rust backend green at bit-identical worst-error numbers vs Fortran + C++ (and Pascal once SS-A lands).
**Estimated effort:** 4–6 h (kernel ~45 min; 4 test programs ~3–4 h; cross-language verify ~1 h; Cargo + `num_complex` idiom adaptations add ~30 min over what C++ took).
**License:** Apache-2.0 (this brief; same as the project).
**Anchor textbook:** Numerical Recipes 2007 3rd ed. (C++ idiom) — transposed to safe-Rust idioms (no raw-pointer arithmetic, explicit slicing, `num_complex::Complex<f64>` instead of `std::complex<double>`).

---

## §0. Read these first (in order)

1. **`_specs/SONNET-HANDOFF-v0.2.0-CPP-PORT.md`** — the proven port-brief template. **§0 (read-first list), §1 (implementation discipline — ASCII-only, equation-to-code mapping, build-flag conformance), §1.1 (port-specific constraints — translate canonical equation directly, NOT Fortran-syntax-to-target-syntax), §3 (tolerance gates) ALL APPLY IDENTICALLY to Rust** with the language-specific adaptations listed in §1.1 below.
2. `_handoffs/v0.2.x-multi-language-ports/MASTER-BRIEF.md` — parent orchestration brief; explains how SS-B coordinates with SS-A and SS-C.
3. `_handoffs/v0.2.x-multi-language-ports/JOB-2-FOURIER-V0.2-PASCAL-REFRESHED.md` — sibling brief; same canonical-equation source, different target language. Read for the "third independent linguistic translation" framing — Rust is the fourth.
4. `_specs/SONNET-HANDOFF-v0.1-FOURIER-STAGE-4-FOLLOWON.md` — original Stage-4 handoff; sections §5 (out of scope), §6 (cross-job context), §7 (failure-mode escalation) apply unchanged.
5. `_specs/WORKING-SPEC-v0.3-EN.md` — implementation philosophy. Stage 5 (performance) is **gated v0.5+** and out of scope here.
6. `shared/canonical-equations/dft.md` — Eq. DFT-1; the **only** authoritative source for what the algorithm computes.
7. `backends/cpp/include/lege_artis_fourier/dft_kernel.hpp` + `backends/cpp/src/dft_kernel.cpp` + `backends/cpp/tests/*` — proven C++ port. Your Rust port mirrors this layout idiomatically. **Do NOT translate C++ to Rust syntactically; translate the canonical equation directly into idiomatic Rust.**
8. `backends/fortran/src/dft_kernel.f90` + `backends/fortran/tests/test_dft_*.f90` — the empirical anchor for bit-identity. Your Rust kernel must produce values matching the Fortran reference within IEEE-754 tolerance.
9. `_config/KB-LESSONS-LEARNED.yaml` KB-037..041 — five build-chain / numerical / process traps already eaten in this codebase.

---

## §1. The brief

Port the canonical DFT kernel — `X[k] = sum_{n=0}^{N-1} x[n] * exp(-2j*pi*k*n/N)` — to safe Rust (no `unsafe` blocks), mirroring the proven C++ port structure under `backends/cpp/`. Produce 4 test programs (unit, property, physics, golden) that pass at the same tolerance gates as Fortran + C++ AND produce bit-identical worst-error numbers vs both.

**Why Rust** (now that Pascal lands the 3-way pattern via SS-A):
- **Fourth independent linguistic translation.** Rust's syntax and idiom set is far enough from Fortran (no array semantics; ownership-based memory model), C++ (no class-based RAII; trait-based abstraction instead of templates), AND Pascal (no procedural-language assumptions; no `record` types — uses `struct`) that getting bit-identical numerics out of all four backends is the strongest cross-language evidence of equation-fidelity the project can produce until performance backends arrive at v0.5+.
- **Modern-systems audience.** Rust extends the project's reach to the safety-critical-systems and embedded community. The `no_std`-friendly subset (which `num_complex::Complex<f64>` is) makes the kernel portable to no-allocator environments without re-implementation — a property that the canonical Fortran/C++/Pascal reference doesn't claim but Rust will.
- **C2 cross-implementation bit-identity hardening.** Adding Rust to the 4-way matrix means doctrine §4.4 C2 now spans four independent language paradigms (procedural Fortran, OO-with-templates C++, procedural Pascal, ownership-typed Rust). Any future implementation discrepancy across the matrix demands root-cause analysis at the equation level.

**Locked priors:**
- The Fortran reference at `backends/fortran/src/dft_kernel.f90` is the empirical anchor.
- The C++ port at `backends/cpp/src/dft_kernel.cpp` produced bit-identical worst-error numbers to Fortran. Same gates.
- Pascal port (SS-A) targets the same. Rust must do the same. **Bit-identical** in IEEE-754 sense.

### §1.1 Implementation discipline (Rust-specific)

All §1 rules from `_specs/SONNET-HANDOFF-v0.2.0-CPP-PORT.md` apply. Rust-specific adaptations:

- **Rust edition 2021.** Toolchain: stable `rustc` 1.70 or later (universally available; no nightly features). MSRV pinned in `Cargo.toml`.
- **Safe-Rust only — NO `unsafe` blocks.** The reference implementation must be inspectable without invoking unsafe semantics. If a clean expression requires `unsafe`, the test fails the discipline gate and demands brief amendment.
- **`f64` for all real numbers.** This is Rust's IEEE-754 double-precision (binary64). No `f32` anywhere; no fixed-point.
- **`num_complex::Complex<f64>` for complex numbers.** The `num-complex` crate (version pinned at ^0.4 in `Cargo.toml`) is the standard Rust idiom for complex arithmetic. It's pure-Rust, no FFI, no native dependencies. **This is the SINGLE permitted third-party crate dependency.** All other math goes through `std::f64` + crate `num-complex` operators.
- **NO `rustfft`, NO `realfft`, NO `fftw-rs`.** The Rust port is a reference implementation of Eq. DFT-1, same as the Fortran + C++ + Pascal kernels. External FFT-library use is FORBIDDEN per WORKING-SPEC §4. Crate `num-complex` is permitted ONLY because it supplies the type primitive (Complex<f64>) and basic operators — it does NOT compute any DFT or FFT.
- **Module layout:**
  ```
  backends/rust/
  ├── Cargo.toml                                 (workspace single-crate; MSRV 1.70)
  ├── Cargo.lock                                 (committed; reproducibility)
  ├── src/
  │   ├── lib.rs                                 (pub use kernel::*; tests/integration)
  │   └── kernel.rs                              (pub fn dft + pub fn idft + helpers)
  └── tests/
      ├── test_dft_unit.rs                       (Rust integration test program; 5 tests; gate 1e-13)
      ├── test_dft_property.rs                   (6 property tests; gate 1e-13, P8 9.1e-13)
      ├── test_dft_physics.rs                    (14 physics testbed tests; gate 1e-13, PT-DFT-03B 1e-10)
      └── test_dft_golden.rs                     (golden-vector loader + verification; gate Option G 1e-13*sqrt(N))
  ```
- **Public API** in `src/lib.rs` (Rust convention — `pub use` re-exports from the kernel module):
  ```rust
  pub mod kernel;
  pub use kernel::{dft, idft, Complex64, ComplexVec};
  ```
  In `src/kernel.rs`:
  ```rust
  use num_complex::Complex;

  pub type Complex64 = Complex<f64>;
  pub type ComplexVec = Vec<Complex64>;

  /// Direct DFT: X[k] = sum_{n=0..N-1} x[n] * exp(-2*pi*j*k*n/N)
  ///
  /// Implementation reference: shared/canonical-equations/dft.md Eq. DFT-1.
  /// Bit-identical to backends/fortran/src/dft_kernel.f90 and
  /// backends/cpp/src/dft_kernel.cpp at IEEE-754 precision.
  pub fn dft(x: &[Complex64]) -> ComplexVec {
      // ...explicit indexed loop mirroring Eq. DFT-1...
  }

  /// Inverse DFT: x[n] = (1/N) * sum_{k=0..N-1} X[k] * exp(+2*pi*j*k*n/N)
  pub fn idft(big_x: &[Complex64]) -> ComplexVec {
      // ...explicit indexed loop mirroring Eq. iDFT-1...
  }
  ```
- **No iterators-for-style-points.** Rust's iterator/closure style is idiomatic but tempts the reader away from the math. Use explicit `for k in 0..n_len` loops mirroring the math notation; comment with the equation symbols. The C++ port follows this discipline; Rust must too.
- **No `panic!` in the kernel.** Wrong-size inputs are caught by `debug_assert!` in debug builds; release builds trust the caller. Test programs use `panic!` for assertion-fail (Rust idiom; equivalent to Fortran `stop 1` + C++ `std::exit(1)`).
- **JSON golden-vector loading.** Use `serde_json` (pinned at ^1.0) as a **dev-dependency only** (in `[dev-dependencies]` of `Cargo.toml`). This is a second permitted third-party crate, but ONLY for the golden-vector test harness — never reachable from the kernel API. Same scoping pattern as Pascal's `fpjson` dependency.

### §1.2 Build profile

**Clarity-first, not performance** (Stage 5 / v0.5+ scope is performance):

```toml
# Cargo.toml
[package]
name = "lege-artis-fourier"
version = "0.2.1"
edition = "2021"
rust-version = "1.70"
authors = ["Petr Yamyang <pete@yamyang.org>"]
license = "Apache-2.0"
description = "Canonical reference implementation of the Discrete Fourier Transform"
repository = "https://github.com/lege-artis/fourier"

[dependencies]
num-complex = "0.4"

[dev-dependencies]
serde_json = "1.0"

[profile.dev]
opt-level = 0
debug = true
overflow-checks = true

[profile.release]
opt-level = 1            # NOT 3 — release should be debuggable; performance gated v0.5+
debug = true             # keep symbols
overflow-checks = true   # KEEP — catches integer overflow in test loops
lto = false              # NO link-time optimization — clarity over speed
```

Build commands (mirror C++ port's `make` pattern):
```bash
cargo build --release       # produces target/release/...
cargo test --release        # runs all 4 integration tests
cargo test --release -- --nocapture  # show worst-error output for bit-identity comparison
```

### §1.3 D6 Shaddack-empirical addendum extension

Same pattern as SS-A: after the four standard test programs pass at bit-identity, extend with a fifth integration test `tests/test_dft_shaddack_empirical.rs` that consumes the SS-C addendum fixtures from `shared/shaddack-empirical/`. Same fixture format, same per-backend extension pattern. See `D6-SHADDACK-EMPIRICAL-ADDENDUM-FOR-C1-C4-BRIEF.md` §4.

Optional for SS-B close: if SS-C produces fixtures first, SS-B picks them up; if SS-B finishes earlier, tag at `v0.0.X-rust-port-green` and let D6 land as follow-up.

---

## §2. Tolerance gates (LOCKED — identical to Fortran + C++ + Pascal)

See MASTER-BRIEF.md §2 for the locked tolerance table. Repeating here for SS-B reading convenience:

| Test class | Tolerance | Rationale |
|---|---|---|
| Unit tests (5) | ≤ 1e-13 absolute | machine-epsilon scaled by small N |
| Property tests (5 of 6) | ≤ 1e-13 absolute | same |
| Property test P8 (large N) | ≤ 9.1e-13 absolute | error growth as √N from Higham §4.2 Option G |
| Physics tests (13 of 14) | ≤ 1e-13 absolute | same as property |
| Physics test PT-DFT-03B | ≤ 1e-10 absolute | textbook-verbatim coarsest tolerance |
| Golden-vector tests | Option G: ≤ 1e-13 × √N | Higham §4.2 |
| **Bit-identity** vs Fortran + C++ + Pascal | **Worst-error numbers IEEE-754 byte-identical** | doctrine §4.4 C2 |

---

## §3. Bit-identity cross-language baseline match

Add the Rust column to the bit-identity verification table that Fortran + C++ + Pascal already share. After SS-B green:

```
                          Fortran        C++         Pascal       Rust
                          (v0.1.0 ref)   (v0.2.0)    (SS-A)       (SS-B)
Unit U1                   <num1>         <num1>      <num1>       <num1>     ← all 4 identical
Unit U2                   <num2>         <num2>      <num2>       <num2>     ← all 4 identical
...
Property P8 (worst)       <numP8>        <numP8>     <numP8>      <numP8>    ← all 4 identical
...
Golden N=64 (worst-elem)  <numG>         <numG>      <numG>       <numG>     ← all 4 identical
```

All cells in the table must be IEEE-754 byte-identical. Any drift fails the gate and demands root-cause analysis — typically a floating-point-order issue (compiler may reorder a multiply-add that Eq. DFT-1 specifies as `(a*b)+c`; force the parenthesization explicitly in the kernel) or an explicit conversion difference (Pascal uses `Double` literal vs Rust's `f64::from(...)` constructor; make the constants identical at byte level).

---

## §4. Build profile + CI workflow

Mirror C++ port's `.github/workflows/cpp.yml` structure. New file: `.github/workflows/rust.yml`:

```yaml
name: rust

on:
  push:
    paths:
      - 'backends/rust/**'
      - '.github/workflows/rust.yml'
  pull_request:
    paths:
      - 'backends/rust/**'
      - '.github/workflows/rust.yml'

jobs:
  test:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: backends/rust
    steps:
      - uses: actions/checkout@v4
      - name: Install Rust toolchain
        uses: dtolnay/rust-toolchain@1.70
      - name: Build
        run: cargo build --release --verbose
      - name: Run all tests
        run: cargo test --release --verbose -- --test-threads=1
```

Single-threaded test execution (`--test-threads=1`) ensures the worst-error numbers print in deterministic order for bit-identity comparison against Fortran + C++ + Pascal.

---

## §5. Test-program structure

Mirror C++ port pattern. Each integration test program lives in `tests/test_dft_*.rs` (Rust's convention — each `tests/*.rs` file is a separate compiled-and-run integration test crate). Banner format:

```rust
// =========================================================
// lege-artis/fourier - <suite-name> (v0.2.1 Rust ref)
// =========================================================
```

Each test program declares its own `main`-equivalent (Rust uses `#[test]` functions or a single `fn main()`). Counter pattern:

```rust
use lege_artis_fourier::{dft, idft, Complex64};

fn main() {
    let mut total = 0;
    let mut failed = 0;

    // ... call test_u1(&mut total, &mut failed); test_u2(...); ...

    println!("=========================================================");
    println!(" Unit suite: {}/{} passed, worst-error: {}", total - failed, total, worst_err);
    println!("=========================================================");
    if failed > 0 { std::process::exit(1); }
}

fn test_u1(total: &mut usize, failed: &mut usize) {
    // ... compute, assert, update counters ...
}
```

OR use Rust's built-in `#[test]` attribute and let `cargo test` aggregate. Either approach is acceptable; the test-counter pattern with explicit `main` matches C++ and Pascal layout more closely and produces deterministic worst-error printout for bit-identity comparison.

---

## §6. Golden-vector loader

Same 6 golden-vector JSONs as Fortran + C++ + Pascal: `shared/golden-vectors/dft_n=2.json`, `dft_n=4.json`, `dft_n=8.json`, `dft_n=16.json`, `dft_n=64.json`, `dft_n=64_cosine_leakage.json`. Total 748 element-checks across all 6.

Loader pattern:
```rust
use serde_json::Value;
use std::fs;

fn load_golden(path: &str) -> (Vec<Complex64>, Vec<Complex64>) {
    let raw = fs::read_to_string(path).expect("failed to read golden file");
    let v: Value = serde_json::from_str(&raw).expect("failed to parse JSON");
    let input = v["input"].as_array().expect("input missing")
        .iter().map(|c| Complex64::new(
            c[0].as_f64().unwrap(),
            c[1].as_f64().unwrap(),
        )).collect();
    let expected = v["expected_output"].as_array().expect("expected_output missing")
        .iter().map(|c| Complex64::new(
            c[0].as_f64().unwrap(),
            c[1].as_f64().unwrap(),
        )).collect();
    (input, expected)
}
```

Mirror Fortran + C++ + Pascal loaders structurally — same JSON schema, same expected-output element-by-element verification, same Option G tolerance.

---

## §7. Done criteria for SS-B

Rust port closes green when:

1. **`cargo build --release` clean** — zero warnings on stable rustc 1.70+; `Cargo.lock` committed.
2. **`cargo test --release` all green** — 4 standard test suites (unit + property + physics + golden); same assertion counts as Fortran + C++ + Pascal.
3. **Bit-identical worst-error numbers** vs Fortran + C++ + Pascal across all 63 assertions + 748 element-checks. The 4-column comparison table in `STATUS-REPORT-FILLED.md` shows all 4 backends produce identical IEEE-754 values.
4. **(If D6 fixtures available)** `tests/test_dft_shaddack_empirical.rs` green at the D6-specified tolerances.
5. **CI workflow** — `.github/workflows/rust.yml` mirrors `cpp.yml` / `fortran.yml`; green on ubuntu-latest.
6. **Cargo.toml conformance** — single permitted dependency `num-complex = "0.4"`; single permitted dev-dependency `serde_json = "1.0"`; no other third-party crates.
7. **No `unsafe` blocks** anywhere in the codebase (verified by `cargo clippy -- -D unsafe_code`).
8. **Tag at green** — `v0.0.X-rust-port-green` (X = next sequential after SS-A's Pascal tag, or independent if Rust lands first).

---

## §8. If a gate fails

Follow `_specs/SONNET-HANDOFF-v0.1-FOURIER-STAGE-4-FOLLOWON.md` §7 failure-mode escalation playbook:

1. **Numerical drift** (not bit-identical to Fortran + C++ + Pascal) → root-cause: floating-point operation ordering. Likely culprit: `(a * b) + c` vs `a * (b + c)` reordering by compiler optimizer. Force explicit parenthesization in kernel; rebuild; recheck.
2. **Compilation error** → KB-039 ASCII-source discipline. Run `file backends/rust/src/*.rs` to check for UTF-8 BOM or non-ASCII characters; replace if found.
3. **Test panic** with assertion-fail → print the worst-error number; compare to Fortran + C++ + Pascal columns; identify the divergent assertion; root-cause.
4. **`cargo test` runs but assertion counts don't match Fortran + C++** → some test cases were lost in translation; cross-reference the assertion-count tables in `SONNET-CLOSE-v0.1.0-RC-2026-05-10.md`.

If escalation needed beyond the playbook, surface to Opus session with: failing test name + worst-error number + comparison to Fortran/C++ columns + reproducibility command (`cargo test --release --test <name>`).

---

## §9. Out of scope for SS-B

- Stage 5 performance optimization (`-C target-cpu=native`, parallel iterators, SIMD intrinsics) — gated v0.5+; ADR-001 informs sequencing.
- `no_std` build target — even though the kernel is `no_std`-compatible by design, packaging it as a `no_std` crate is v0.3+ scope (requires alloc-trait considerations).
- WASM / WebAssembly target — v0.3+ scope (separate workflow file + serde-wasm-bindings concern).
- FFT (Cooley-Tukey) implementation — canonical reference is direct DFT only; FFT is v0.5+ Stage-5 / performance backend concern.
- Procedural macros / proc-macro crate split — not needed for the reference; v0.3+ if API ergonomics demand.
- Shad-tier docs (B4 Electronic etc.) — separate workstream.
- ADR-001 performance/noisy/multidim scoping spike — separate workstream.

---

**End JOB-3-FOURIER-V0.2-RUST.md.**
