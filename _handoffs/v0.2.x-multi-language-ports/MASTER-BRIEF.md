# MASTER BRIEF — fourier v0.2.x multi-language ports + testbed expansion (with Shaddack-side-product fold-in)

**Status:** Ready to delegate — three parallel-fireable Sonnet sub-sessions + one extension to the existing C1-C4 brief.
**Author:** Opus orchestration (ThinkPad-side Cowork session 2026-05-28 PM)
**Predecessor state:** lege-artis/fourier v0.2.0 PUBLIC (Fortran v0.1.0 + C++ v0.2.0 both green, bit-identical worst-error numbers across 63 assertions + 748 golden-vector element-checks per backend); monorepo `2735b04` on `thinkpad` branch (post Track-A+B+C close 2026-05-25).
**Goal:** drive lege-artis/fourier from v0.2.0 → v0.2.x (Pascal + Rust ports green + C1-C4 testbed expansion with Shaddack-empirical D6 tier folded in).
**License:** Apache-2.0 (this brief; same as the project).

---

## §0. Why this brief exists

After the Shaddack birthday-edition ship (v3 PDF/EPUB to recipient + the comprehensive bandstructure B0–B7 + JWST-L2 cross-project material), the next priority is **closing the v0.2.x roadmap gap**. Two observable facts:

1. **Pascal + Rust scaffolds exist but are empty.** `backends/pascal/{src,tests}/` and `backends/rust/{src,tests}/` are directories without files. The multi-language port roadmap (per `_specs/WORKING-SPEC-v0.3-EN.md` §4 + `RELEASE-NOTES-v0.2.0.md` §"Next") committed to four-language coverage (Fortran + C++ + Rust + Pascal) at v0.2.x; only the first two ship today.

2. **Shaddack birthday-edition produced empirical FFT datasets as a side-product.** `examples/shad/b1-scope/data/`, `examples/shad/b3-vibration/`, `examples/shad/b4-electronic/`, `examples/shad/b5-radar/`, `examples/shad/b6-radioastronomy/`, `examples/shad/b7-reactor/` carry production-quality signal-and-spectrum data (square waves, triangle, RLC, sine 440, guitar E2, bearing-fault BPFO, filter responses, radar Doppler, pulsar timing, reactor neutron-count flicker). Each is a falsifiable real-world FFT validation candidate that complements the textbook-verbatim D1 tier.

Three sub-sessions land the multi-language ports + extended testbed coverage, all parallel-fireable:

| Sub-session | Brief | Estimated effort | Anchor |
|---|---|---|---|
| **SS-A** Pascal full-scoped port | `JOB-2-FOURIER-V0.2-PASCAL-REFRESHED.md` (this directory) — refresh of the 2026-05-11 brief with v0.2.0 PUBLIC empirical lock + post-Track-C cross-project context | 4–6 h | Numerical Recipes 1986 Pascal ed. historical anchor |
| **SS-B** Rust full-scoped port | `JOB-3-FOURIER-V0.2-RUST.md` (this directory) — NEW; mirrors C++ port structure with Rust idiom adaptations (Cargo + `num_complex` no-third-party-FFT discipline) | 4–6 h | Numerical Recipes 2007 3rd ed. C++ idiom anchor, transposed to safe-Rust idioms |
| **SS-C** D6 Shaddack-empirical addendum | `D6-SHADDACK-EMPIRICAL-ADDENDUM-FOR-C1-C4-BRIEF.md` (this directory) — extends the existing `_handoffs/v0.2.x-testbed-expansion-c1-c4/SONNET-BRIEF.md` with a sixth deliverable D6 (Shaddack birthday-edition empirical datasets as regression fixtures) | 2–3 h | Real-world signals from B1–B7 example pipelines |

**File scope discipline (cross-track):** SS-A writes only under `backends/pascal/`; SS-B writes only under `backends/rust/`; SS-C writes under `shared/shaddack-empirical/` (NEW) + `backends/<lang>/tests/test_shaddack_empirical.*` (extending existing per-backend test layout) + `_handoffs/v0.2.x-testbed-expansion-c1-c4/D6-ADDENDUM.md`. **No collisions; three Sonnet sessions can fire in parallel without coordination.**

---

## §1. Suggested fire order (if not parallel)

If sequential, recommended order:

1. **SS-C first** (~2–3 h) — D6 Shaddack-empirical addendum. Adds the new test infrastructure to existing v0.2.0-shipped backends (Fortran + C++); produces Shaddack-derived golden vectors that SS-A and SS-B then inherit as part of their cross-language bit-identity verification. Earliest demonstrable value (new tests green on existing backends).
2. **SS-A second** (~4–6 h) — Pascal port. The "third independent linguistic translation" (Fortran + C++ + Pascal) hardens the canonical-equation-to-code fidelity claim; doctrine §4.4 C2 cross-implementation bit-identity now spans three independent paradigms.
3. **SS-B third** (~4–6 h) — Rust port. Fourth language; closes the v0.2.x multi-language gate. Once Rust lands, the 4-way bit-identity matrix (Fortran ⟷ C++ ⟷ Pascal ⟷ Rust) is the strongest evidence of equation-fidelity the project can produce until performance backends arrive at v0.5+.

If parallel: fire all three; they don't touch each other's files.

---

## §2. Cross-cutting locked priors (apply to all three sub-sessions)

All three Sonnet sessions inherit the implementation discipline already validated by v0.1.0 + v0.2.0 cuts. See:

- `_specs/SONNET-HANDOFF-v0.2.0-CPP-PORT.md` §1 — implementation discipline (ASCII-only source, equation-to-code mapping in module header, build-flag conformance — clarity not performance).
- `_specs/SONNET-HANDOFF-v0.1-FOURIER-STAGE-4-FOLLOWON.md` §5 (out of scope) + §6 (cross-job context) + §7 (failure-mode escalation).
- `_specs/WORKING-SPEC-v0.3-EN.md` §4 (implementation philosophy — canonical equation → code, NOT Fortran → target syntactically).
- `_config/KB-LESSONS-LEARNED.yaml` KB-037..041 (build-chain + numerical + process traps already eaten).

**Tolerance gates (LOCKED, identical across all four backends):**

| Test class | Tolerance | Rationale |
|---|---|---|
| Unit tests (5) | ≤ 1e-13 absolute | machine-epsilon scaled by small N |
| Property tests (5 of 6) | ≤ 1e-13 absolute | same |
| Property test P8 (large N) | ≤ 9.1e-13 absolute | error growth as √N from Higham §4.2 Option G |
| Physics tests (13 of 14) | ≤ 1e-13 absolute | same as property |
| Physics test PT-DFT-03B | ≤ 1e-10 absolute | textbook-verbatim coarsest tolerance |
| Golden-vector tests | Option G: ≤ 1e-13 × √N | Higham §4.2 |

**Bit-identity requirement (doctrine §4.4 C2):** All four backends produce **byte-identical** worst-error numbers across all 63 assertions + 748 golden-vector element-checks. Any drift between backends fails the gate and demands root-cause analysis before tag.

---

## §3. Output channels

**Same pattern as v0.2.0:**
- All commits to monorepo `petr-yamyang/VibeCodeProjects` branch `thinkpad`
- Public flip to `lege-artis/fourier` via subtree-push from monorepo at version boundaries — NOT during sub-session work
- Tag-at-green per sub-session:
  - **SS-A green** → tag `v0.0.X-pascal-port-green`; once SS-A + SS-B + SS-C all green → tag `v0.2.1-rc1` then `v0.2.1` PUBLIC
  - **SS-B green** → tag `v0.0.X-rust-port-green`
  - **SS-C green** → tag `v0.0.X-d6-shaddack-empirical-green`
- Rollup at green: `v0.2.1` (or `v0.2.x` for whichever lands first) with RELEASE-NOTES-v0.2.1.md authored mirroring v0.2.0.

---

## §4. Cross-references

**This directory** (`_handoffs/v0.2.x-multi-language-ports/`):
- `MASTER-BRIEF.md` — this file
- `JOB-2-FOURIER-V0.2-PASCAL-REFRESHED.md` — SS-A Pascal port brief (mostly inherits from 2026-05-11 macbook-v0.2.x-weekend bundle, refreshed with post-Track-C state)
- `JOB-3-FOURIER-V0.2-RUST.md` — SS-B Rust port brief (NEW)
- `D6-SHADDACK-EMPIRICAL-ADDENDUM-FOR-C1-C4-BRIEF.md` — SS-C Shaddack-empirical addendum to C1-C4

**Existing sibling brief:**
- `_handoffs/v0.2.x-testbed-expansion-c1-c4/SONNET-BRIEF.md` — D1-D5 testbed expansion (doctrine §4.4 C1+C2+C3+C4 criteria). D6 addendum extends this brief.

**Predecessor briefs (read for context, not action):**
- `_handoffs/macbook-v0.2.x-weekend/MASTER-BRIEF.md` — 2026-05-11 weekend briefcase (Pascal JOB-2 lives here in original form; SS-A refreshes it)
- `_handoffs/macbook-v0.2.x-weekend/JOB-2-FOURIER-V0.2-PASCAL.md` — the original Pascal brief; still mostly accurate; SS-A's refreshed version inherits all §1–§8 and adds a post-Track-C scope addendum
- `_handoffs/macbook-v0.2.x-weekend/JOB-3-PERF-NOISY-MULTIDIM-SCOPING.md` — performance/noisy/multidim scoping spike (separate concern; v0.3+ direction-setting; out of scope for this v0.2.x multi-language brief)
- `_handoffs/SHAD-V0.2-VOICE-ADDENDUM-FOR-BRIEFS.md` — shared voice addendum (applies to Shad-tier authoring, NOT to backend ports; SS-A and SS-B may safely skip)
- `_specs/SONNET-HANDOFF-v0.2.0-CPP-PORT.md` — the proven port-brief template (SS-A and SS-B both mirror its structure)

---

## §5. Acceptance gate for the MASTER (all three sub-sessions complete)

All three sub-sessions green + cross-language bit-identity matrix passes:

| Pair | Forward DFT bit-identity | Inverse DFT bit-identity |
|---|---|---|
| Fortran ⟷ C++ | Already green at v0.2.0 | Already green at v0.2.0 |
| Fortran ⟷ Pascal | SS-A acceptance gate | SS-A acceptance gate |
| Fortran ⟷ Rust | SS-B acceptance gate | SS-B acceptance gate |
| C++ ⟷ Pascal | Implicit (transitive via Fortran) | Implicit |
| C++ ⟷ Rust | Implicit | Implicit |
| Pascal ⟷ Rust | Implicit | Implicit |

Plus D6 Shaddack-empirical tests green on Fortran + C++ (SS-C) and on Pascal + Rust once those land.

When all six pair-cells in the 4×4 bit-identity matrix are green AND D6 Shaddack-empirical is green across all four backends AND D1-D5 from the C1-C4 brief are green: tag `v0.2.1` PUBLIC, subtree-push to `lege-artis/fourier`, GitHub Release authored.

---

## §6. STATUS report template (per sub-session)

Each sub-session writes a `STATUS-REPORT-FILLED.md` at its `_handoffs/v0.2.x-multi-language-ports/` slot at close, following the existing pattern from `_handoffs/macbook-v0.2.x-weekend/STATUS-REPORT-TEMPLATE.md`. Required fields:

- Session window (start / end / wall time)
- Brief consumed (which sub-brief this fills)
- Deliverables landed (per acceptance-gate checklist of the sub-brief)
- Cross-language bit-identity matrix update (per §5 above; which cells flipped green)
- Tag at green (the `v0.0.X-*-green` tag this session leaves)
- Open items handed back to project owner / next session
- KB-LESSONS-LEARNED additions (any new build-chain / numerical / process trap eaten)

---

**End MASTER-BRIEF.md.**
