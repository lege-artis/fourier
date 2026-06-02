# SS-A — Pascal full-scoped port (refreshed 2026-05-28)

**Status:** Ready to delegate.
**Predecessor brief:** `_handoffs/macbook-v0.2.x-weekend/JOB-2-FOURIER-V0.2-PASCAL.md` (2026-05-11; 414 lines; comprehensive). **§1–§8 of that brief are CANONICAL.** This refresh adds post-Track-C state, locks the gates to current empirical numbers, and folds in the D6 Shaddack-empirical addendum as a tier the Sonnet executor extends to Pascal at the end of the port.
**Estimated effort:** 4–6 h (same as 2026-05-11 estimate; v0.2.0 C++ + JWST-L2 + Učijama Track C closes don't change the Pascal scope).
**Anchor textbook:** Numerical Recipes 1986 Pascal ed. — Press, Teukolsky, Vetterling, Flannery, ch.12 (FFT) — direct historical anchor for the Pascal idiom.

---

## §0. Read these first (in order)

1. **`_handoffs/macbook-v0.2.x-weekend/JOB-2-FOURIER-V0.2-PASCAL.md`** — the canonical brief; §1–§8 apply unchanged. **Read it end-to-end before starting.** Everything below is delta on top of that brief.
2. `_handoffs/v0.2.x-multi-language-ports/MASTER-BRIEF.md` — the parent orchestration brief; explains how SS-A coordinates with SS-B (Rust) and SS-C (D6 Shaddack-empirical).
3. `_specs/SONNET-HANDOFF-v0.2.0-CPP-PORT.md` — the proven port template; structurally Pascal mirrors C++ (header-equivalent `interface` block + implementation block + 4 test programs).
4. `shared/canonical-equations/dft.md` — Eq. DFT-1; the **only** authoritative source for what the algorithm computes.
5. `backends/fortran/src/dft_kernel.f90` + `backends/cpp/src/dft_kernel.cpp` — the validated Fortran + C++ references producing bit-identical worst-error numbers. Read the math-to-code mapping; do **NOT** translate Fortran or C++ syntactically into Pascal. Translate Eq. DFT-1 directly into idiomatic FPC.
6. `backends/fortran/tests/test_dft_*.f90` + `backends/cpp/tests/test_dft_*.cpp` — your 4 test programs mirror this layout.
7. `_config/KB-LESSONS-LEARNED.yaml` KB-037..041 — the five build-chain / numerical / process traps already eaten.

---

## §1. Delta vs the 2026-05-11 brief

### §1.1 Tolerance gates — empirically locked to v0.2.0 PUBLIC numbers

The 2026-05-11 brief specified `≤ 9.1e-13` for property test P8 (large N) and `≤ 1e-10` for physics test PT-DFT-03B. **Both numbers are now empirically locked** by the v0.2.0 PUBLIC release: Fortran v0.1.0 and C++ v0.2.0 produce **bit-identical worst-error numbers** across all 63 assertions + 748 golden-vector element-checks. The Pascal port's success criterion is therefore strengthened from "passes the gate" to "**produces bit-identical worst-error numbers vs the Fortran + C++ reference at IEEE-754 precision**." See `RELEASE-NOTES-v0.2.0.md` for the worst-error number tables.

This is the doctrine §4.4 C2 cross-implementation bit-identity criterion applied at three-language scope. Any drift between Pascal and the Fortran/C++ reference fails the gate and demands root-cause analysis before tag — even if the drift is within absolute tolerance.

### §1.2 D6 Shaddack-empirical addendum extension

After the four standard test programs (unit + property + physics + golden) pass at bit-identity, **extend with a fifth test program** `test_dft_shaddack_empirical.pas` that consumes the SS-C addendum fixtures from `shared/shaddack-empirical/`. Same Pascal idiom, same test-harness structure. See `D6-SHADDACK-EMPIRICAL-ADDENDUM-FOR-C1-C4-BRIEF.md` for the SS-C fixture format and per-backend extension pattern.

This is **optional** for SS-A close: if SS-C lands its addendum first, SS-A picks it up at the end. If SS-A runs in parallel with SS-C and finishes earlier, SS-A may tag at `v0.0.X-pascal-port-green` without D6, and D6 lands in a follow-up commit when SS-C produces the fixtures.

### §1.3 Cross-track coordination

- **SS-A writes only under `backends/pascal/`.** No collisions with SS-B (Rust, writes under `backends/rust/`) or SS-C (D6, writes under `shared/shaddack-empirical/` + `backends/<lang>/tests/test_shaddack_empirical.*`).
- **Independent fire-ready.** Can run before, after, or in parallel with SS-B and SS-C. The Pascal port is mathematically and structurally independent of the Rust port; both share the same Fortran + C++ reference.

---

## §2. What stays unchanged from the 2026-05-11 brief

- §1 Pascal-specific implementation discipline (FPC 3.2.2+; no Delphi extensions; `Double` type; `TComplex` record type; no third-party FFT libraries; module layout `src/dft_kernel.pas` + `tests/test_dft_*.pas`)
- §2 Tolerance gates (LOCKED — see §1.1 above for the empirical strengthening)
- §3 Bit-identity cross-language baseline match (the Pascal-Fortran-C++ 3-way pattern)
- §4 Build profile (`fpc -O0 -Sa -CR -gl` for clarity; release `-O1 -Sa -CR` if needed for golden-vector test memory)
- §5 Test-program structure (program/main/total/failed counters + assert helpers + banner)
- §6 Golden-vector loader (fpjson + jsonparser; same JSON schema as Fortran + C++)
- §7 Done criteria (4 test programs green at locked gates + bit-identical worst-error numbers vs Fortran + C++)
- §8 If a gate fails (escalation playbook)

---

## §3. Done criteria for SS-A (refreshed)

Pascal port closes green when:

1. **Compilation clean** — `fpc -O0 -Sa -CR -gl` on FPC 3.2.2+ produces zero warnings on `src/dft_kernel.pas` and all 4 (or 5 with D6) `tests/test_dft_*.pas` programs.
2. **All 4 standard test suites green** — unit (5 assertions) + property (6 assertions, P8 at ≤9.1e-13) + physics (14 assertions, PT-DFT-03B at ≤1e-10) + golden-vector (748 element-checks across 6 golden JSONs at Option G 1e-13×√N).
3. **Bit-identical worst-error numbers** vs Fortran + C++ across all 63 assertions + 748 element-checks. Worst-error table in `STATUS-REPORT-FILLED.md` compares the three backends column-by-column. Any drift fails the gate.
4. **(If D6 fixtures available)** test_dft_shaddack_empirical.pas green at the D6-specified tolerances per `D6-SHADDACK-EMPIRICAL-ADDENDUM-FOR-C1-C4-BRIEF.md` §4.
5. **Makefile + CI workflow** — `backends/pascal/Makefile` mirrors `backends/fortran/Makefile` / `backends/cpp/Makefile` structure (OS-aware per KB-038); `.github/workflows/pascal.yml` mirrors `fortran.yml` + `cpp.yml`.
6. **Tag at green** — `v0.0.X-pascal-port-green` (X = next sequential).

---

## §4. Out of scope for SS-A

- Performance optimization beyond clarity-build flags (Stage 5 gated v0.5+; ADR-001 informs sequencing but doesn't change v0.2.x).
- Multidim (2D/3D) DFT ports (v0.3+ scope per ADR-001 sequencing).
- FFT (Cooley-Tukey) implementation — the canonical reference is direct DFT only. FFT is a v0.5+ Stage-5 / performance backend concern.
- Shad-tier docs — separate workstreams (B4 Electronic in `_handoffs/macbook-v0.2.x-weekend/JOB-1-SHAD-B4-ELECTRONIC.md`).
- ADR-001 performance/noisy/multidim scoping spike — separate workstream in `_handoffs/macbook-v0.2.x-weekend/JOB-3-PERF-NOISY-MULTIDIM-SCOPING.md`.

---

**End JOB-2-FOURIER-V0.2-PASCAL-REFRESHED.md.**
