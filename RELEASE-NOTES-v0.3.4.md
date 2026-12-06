# lege-artis/fourier — v0.3.4

**Tag:** `v0.3.4`
**Status:** The Rust workflow installs clippy with the toolchain, so its lint step can run. Nothing else changes.

---

## What changed

- `.github/workflows/rust.yml`: the toolchain step (`dtolnay/rust-toolchain@1.70`) installs the minimal profile, which
  has no clippy, so the step "Clippy -- no unsafe blocks" could not run (exit code 1 on v0.3.3, after the build and the
  25 tests with Rust 1.70 had passed). The step now asks for the `clippy` component.
- `CITATION.cff`: version 0.3.4.

The kernels, the tests, the golden vectors, `Cargo.lock` and the documentation are as in v0.3.3.

## Citation

Zemla, P. (2026). lege-artis/fourier v0.3.4. https://doi.org/10.5281/zenodo.24831335 (all versions; the version DOI
follows from the Zenodo record of this release).
