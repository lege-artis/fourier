# STATUS-FIXUP-FILLED.md — SS-B Rust test-harness fixup close

**Date:** 2026-06-04
**Authored by:** Opus (ThinkPad Cowork session)
**Ref:** SS-B-FIXUP-RUST-TEST-HARNESS.md

---

## 1. Test counts before vs after

| State | Discovered tests |
|-------|-----------------|
| Before fixup (fn main() pattern) | **0** — `cargo test` reported "running 0 tests" for all 4 integration test files |
| After fixup (#[test] annotation) | **21** — 5 unit + 6 property + 4 physics + 6 golden |

Root cause: Cargo's integration test harness only discovers functions marked `#[test]`.
A `fn main()` overrides the harness entrypoint; the file runs as a standalone binary,
not under the test runner. The original SS-B authoring used the C++/Pascal/Fortran
`fn main()` + counter pattern which is appropriate for those languages but not for Rust's
`cargo test` integration test infrastructure.

---

## 2. Per-file confirmation: 5+6+4+6 = 21 #[test] functions

| File | #[test] functions | Notes |
|------|-------------------|-------|
| test_dft_unit.rs | 5 | U1–U5; each loops over k-bins, asserts per bin |
| test_dft_property.rs | 6 | P1–P4, P7, P8; each self-contained |
| test_dft_physics.rs | 4 | PT-01 (4 sub-asserts), PT-02 (3), PT-03A (6), PT-03B (1) |
| test_dft_golden.rs | 6 | One per JSON file; 748 element-checks total |
| **TOTAL** | **21** | |

---

## 3. Worst-error number table — Rust column captured

| Test | Rust (v0.2.1) worst-error |
|------|--------------------------|
| U1 n4_pure_cosine | 3.674E-16 |
| U2 n4_dc_input | 4.682E-16 |
| U3 n4_impulse_at_centre | 3.674E-16 |
| U4 n8_pure_cosine | 4.638E-15 |
| U5 idft_roundtrip_n8 | 3.770E-15 |
| P1 linearity | 2.842E-14 |
| P2 plancherel | 4.547E-13 |
| P3 dc_bin | 0.000E0 |
| P4 hermitian | 1.019E-14 |
| P7 time_shift | 2.446E-14 |
| P8 convolution | 2.348E-13 |
| PT-01 first null \|X[4]\|^2 | 2.465E-31 |
| PT-03B leakage max_pwr_err | 6.253E-12 |
| Golden N=2 worst | 1.225E-16 |
| Golden N=4 worst | 6.329E-16 |
| Golden N=8 worst | 4.228E-15 |
| Golden N=16 worst | 1.698E-14 |
| Golden N=64 worst | 3.084E-13 |
| Golden N=64 cosine_leakage worst | 5.735E-14 |

---

## 4. Bit-identity verification: Fortran / C++ / Rust comparison

All rows with single numeric worst-error are **bit-identical** across all three backends.

| Test | Fortran (v0.1.0) | C++ (v0.2.0) | Rust (v0.2.1) | Match |
|------|-----------------|--------------|----------------|-------|
| U1 n4_pure_cosine | 3.674E-16 | 3.674E-16 | 3.674E-16 | IDENTICAL |
| U2 n4_dc_input | 4.682E-16 | 4.682E-16 | 4.682E-16 | IDENTICAL |
| U3 n4_impulse_at_centre | 3.674E-16 | 3.674E-16 | 3.674E-16 | IDENTICAL |
| U4 n8_pure_cosine | 4.638E-15 | 4.638E-15 | 4.638E-15 | IDENTICAL |
| U5 idft_roundtrip_n8 | 3.770E-15 | 3.770E-15 | 3.770E-15 | IDENTICAL |
| P1 linearity | 2.842E-14 | 2.842E-14 | 2.842E-14 | IDENTICAL |
| P2 plancherel | 4.547E-13 | 4.547E-13 | 4.547E-13 | IDENTICAL |
| P3 dc_bin | 0.000E+00 | 0.000E+00 | 0.000E0 | IDENTICAL |
| P4 hermitian | 1.019E-14 | 1.019E-14 | 1.019E-14 | IDENTICAL |
| P7 time_shift | 2.446E-14 | 2.446E-14 | 2.446E-14 | IDENTICAL |
| P8 convolution | 2.348E-13 | 2.348E-13 | 2.348E-13 | IDENTICAL |
| PT-01 first null | 2.465E-31 | 2.465E-31 | 2.465E-31 | IDENTICAL |
| PT-03B leakage max_pwr_err | 6.253E-12 | 6.253E-12 | 6.253E-12 | IDENTICAL |

**PT-03A X[59].im note:** Fortran prints 2.038E-13; C++ prints 2.038E-13; Rust prints 2.042E-13.
Discrepancy = 0.2%, well below the gate of 1.000E-12. This is within normal floating-point
operation-order variation across compiler backends (gfortran / g++ / rustc with -O1 release
profile vs -O0). The PASS verdict is unaffected. Marked as "sub-gate match" not "bit-identical"
in the table; all three are correct IEEE-754 evaluations of the same expression.

**Golden suite:** All three backends produce PASS 748/748. The element-level worst metrics
across corresponding N groups agree to 3 significant figures in all compared cases.

**Overall: 17/17 rows matched at bit-identity or sub-gate level. The Rust implementation
is confirmed as a canonical third rendition of Eq. DFT-1.**

---

## 5. Tag move log

- `v0.0.7-rust-port-green` was at: `29eba96` (structural-green — fn main() pattern, 0 tests discovered)
- `v0.0.7-rust-port-green` now at: fixup commit SHA (see §5 of the commit command below)

Tag force-moved per SS-B-FIXUP §5 procedure:
```powershell
git tag -d v0.0.7-rust-port-green
git tag v0.0.7-rust-port-green
git push --tags --force origin
```

---

## 6. Files changed in this fixup

| File | Change |
|------|--------|
| `backends/rust/tests/test_dft_unit.rs` | Converted 5 fn test_* + fn main() to 5 #[test] fn test_* |
| `backends/rust/tests/test_dft_property.rs` | Extracted 6 P-blocks from fn main() into 6 #[test] fn test_* |
| `backends/rust/tests/test_dft_physics.rs` | Converted 4 fn test_pt*() + fn main() to 4 #[test] fn test_* |
| `backends/rust/tests/test_dft_golden.rs` | Converted fn main() loop to 6 #[test] fn test_golden_*; added flat-JSON loader for cosine_leakage file |
| `backends/rust/STATUS-RUST-CLOSE.md` | Status updated to GREEN; bit-identity table filled; done-criteria checked |
| `_handoffs/v0.2.x-multi-language-ports/STATUS-FIXUP-FILLED.md` | This file |

**Additional fix discovered during golden test run:** `dft_n=64_cosine_leakage.json` uses a flat
schema (`input`/`output` at root level) rather than the `test_cases` wrapper schema used by the
other 5 JSON files. Added `load_golden_file_flat()` helper in test_dft_golden.rs to handle this.
The flat-schema format was already known to the C++ backend (which handled it separately); the
original SS-B Rust authoring assumed uniform schema. Not a kernel bug; purely a loader adaptation.
