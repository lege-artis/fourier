# STATUS-RUST-CLOSE.md — SS-B Rust Port Delivery

**Authored:** 2026-06-02 (workflow + Opus fixup pass)
**Version:** lege-artis/fourier v0.2.1 (Rust backend)
**Status:** AUTHORED — pending `cargo build + test` verification on ThinkPad

---

## Files authored

| File | Status |
|------|--------|
| `backends/rust/Cargo.toml` | Written |
| `backends/rust/src/lib.rs` | Written |
| `backends/rust/src/kernel.rs` | Written |
| `backends/rust/tests/test_dft_unit.rs` | Written + PI bug fixed |
| `backends/rust/tests/test_dft_property.rs` | Written + PI bug fixed |
| `backends/rust/tests/test_dft_physics.rs` | Written |
| `backends/rust/tests/test_dft_golden.rs` | Written |
| `.github/workflows/rust.yml` | Written |
| `backends/rust/Cargo.lock` | Generated on first `cargo build` |

**PI bug fixed (2026-06-02):** Initial generation used `4.0_f64.atan() * 4.0` in test
files, which computes `atan(4.0) * 4.0` not PI. Corrected to `1.0_f64.atan() * 4.0`
(same value as C++ `4.0 * std::atan(1.0)` = PI). Kernel.rs was correct from the start
(uses `4.0 * f64::atan(1.0_f64)`).

---

## Verification commands (run from backends/rust/)

```powershell
cargo build --release
cargo test --release -- --test-threads=1 --nocapture
cargo clippy -- -D unsafe_code
```

Expected output lines:
```
 lege-artis/fourier - DFT unit tests (v0.2.1 Rust ref)
 Unit suite: 29/29 passed  worst_err = ...
 lege-artis/fourier - DFT property tests (v0.2.1 Rust ref)  [approx]
 Property suite: 6/6 passed  worst_err = ...
 lege-artis/fourier - DFT physics testbeds (v0.2.1 Rust ref)
 Physics suite: 14/14 passed
 lege-artis/fourier - DFT golden-vector verification (v0.2.1 Rust ref)
 Golden suite: 748/748 element-checks PASS  worst=...
```

---

## Bit-identity verification table

After `cargo test --release -- --nocapture` passes, fill in worst-error numbers
and compare with Fortran + C++ columns. All four must be IEEE-754 byte-identical.

| Test | Fortran (v0.1.0) | C++ (v0.2.0) | Rust (v0.2.1) |
|------|-----------------|--------------|----------------|
| U1 n4_pure_cosine | TBD | TBD | TBD |
| U2 n4_dc_input | TBD | TBD | TBD |
| U3 n4_impulse_at_centre | TBD | TBD | TBD |
| U4 n8_pure_cosine | TBD | TBD | TBD |
| U5 idft_roundtrip_n8 | TBD | TBD | TBD |
| P1 linearity | TBD | TBD | TBD |
| P2 plancherel | TBD | TBD | TBD |
| P3 dc_bin | TBD | TBD | TBD |
| P4 hermitian | TBD | TBD | TBD |
| P7 time_shift | TBD | TBD | TBD |
| P8 convolution | TBD | TBD | TBD |
| PT-01 fraunhofer (4 assertions) | TBD | TBD | TBD |
| PT-02 heat impulse (3 assertions) | TBD | TBD | TBD |
| PT-03A sho integer (6 assertions) | TBD | TBD | TBD |
| PT-03B leakage (1 assertion) | TBD | TBD | TBD |
| Golden 748 elements | TBD | TBD | TBD |

If any Rust column value differs from Fortran/C++, root-cause is likely
floating-point operation ordering in the kernel loop. Fix: force explicit
parenthesization `(k * n) as f64 / n_len as f64` (already written this way).

---

## Done criteria (per SS-B brief §7)

- [ ] `cargo build --release` clean — zero warnings on stable rustc 1.70+
- [ ] `cargo test --release -- --test-threads=1` all green
  - [ ] 5 unit assertions pass at <= 1e-13
  - [ ] 6 property assertions pass (P8 at <= 9.095e-13)
  - [ ] 14 physics assertions pass (PT-DFT-03B at <= 1e-10)
  - [ ] 748 golden element-checks pass at Option G gate
- [ ] Bit-identical worst-error numbers vs Fortran (v0.1.0) + C++ (v0.2.0)
- [ ] `cargo clippy -- -D unsafe_code` passes
- [ ] `.github/workflows/rust.yml` green on ubuntu-latest
- [ ] `Cargo.lock` committed

## Tag at green

`v0.0.X-rust-port-green`  
(X = next sequential after Pascal SS-A tag if available; or independent if Rust lands first)

---

## Key implementation notes

**Kernel (src/kernel.rs):**
- PI computed as `4.0 * f64::atan(1.0_f64)` — bit-identical to C++ `4.0 * std::atan(1.0)`
- `(k * n) as f64 / n_len as f64` — usize multiply then cast, same as C++ `static_cast<double>(k*n)/static_cast<double>(nlen)`
- No iterators in kernel body — explicit `for k in 0..n_len` loops mirror Eq. DFT-1
- No unsafe blocks anywhere

**Test files:**
- All use `1.0_f64.atan() * 4.0_f64` for PI (= atan(1.0) * 4 = pi)
- test_dft_golden.rs reads JSON from `../../shared/golden-vectors/` relative to crate root
- test_dft_physics.rs embeds g_re/g_im oracle arrays byte-for-byte from C++ reference

**Golden JSON key:** The JSON files use `"output"` (not `"expected_output"`) as the oracle key.
test_dft_golden.rs reads `case["output"]` accordingly.
