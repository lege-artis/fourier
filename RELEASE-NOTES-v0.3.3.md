# lege-artis/fourier — v0.3.3

**Tag:** `v0.3.3`
**Status:** The continuous-integration builds of the Fortran and Rust backends pass again; the Rust golden-vector test
reads the cosine-leakage case in the schema the other backends use since v0.3.1. The DFT kernels are unchanged.

---

## What changed

- **Fortran CI.** `make test` failed under the POSIX shell of the CI runner: the progress lines of the `test` target
  carried unquoted parentheses, which `/bin/sh` reads as syntax, and the golden-data step called `python`, which the
  runner does not provide. The progress lines no longer contain parentheses, and the interpreter is the make variable
  `PYTHON` (default `python`; the workflow passes `PYTHON=python3`). The four suites pass: 5 unit, 6 property and
  14 physics tests, 812 golden-vector element checks.
- **Rust CI.** The workflow builds with Rust 1.70, the `rust-version` of `Cargo.toml`. Without a lock file the
  resolver picked current releases of the test dependencies (serde_json and its dependencies), which need Rust 1.71.
  `backends/rust/Cargo.lock` is now part of the tree, resolved to versions that build with Rust 1.70, and the
  workflow builds, tests and lints with `--locked`.
- **Rust golden-vector test.** v0.3.1 moved `shared/golden-vectors/dft_n=64_cosine_leakage.json` to the wrapped
  schema of the other golden files and removed the flat-file loader from the Fortran, C++ and Pascal tests; the Rust
  test kept it and could not read the case. It now uses the same loader as the other cases. All 25 Rust tests pass,
  so the statement of v0.3.1 that every backend passes the 812 golden-vector element checks holds for Rust from this
  release on.
- **Citation.** `CITATION.cff` (version 0.3.3) and `README.md` carry the concept DOI 10.5281/zenodo.24831335, which
  resolves to the latest version and cites all of them.

No file under `backends/*/src/` changes; the golden vectors and the documentation chapters are as in v0.3.2.

## Citation

Zemla, P. (2026). lege-artis/fourier v0.3.3. https://doi.org/10.5281/zenodo.24831335 (all versions; the version DOI
follows from the Zenodo record of this release).
