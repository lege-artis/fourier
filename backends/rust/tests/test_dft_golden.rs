// SPDX-License-Identifier: Apache-2.0
//
// test_dft_golden.rs - Golden-vector verification for the Rust DFT kernel
//
// Reads JSON files from shared/golden-vectors/ and verifies that dft()
// matches the NumPy/SciPy oracle for all N in {2,4,8,16,64} plus the
// cosine-leakage case.
//
// Gate: Option G (per KB-040, Higham section 4.2)
//
//   metric = |got - expected| / max(|expected|, 1.0)
//   gate   = 1.0e-13 * sqrt(N)
//
// Effective gates: N=2 -> 1.41e-13, N=4 -> 2.00e-13, N=8 -> 2.83e-13,
//                  N=16 -> 4.00e-13, N=64 -> 8.00e-13.
//
// JSON format (from shared/golden-vectors/dft_n=<N>.json):
//   {
//     "test_cases": {
//       "<name>": {
//         "input":  [[re, im], ...],   // N pairs
//         "output": [[re, im], ...]    // N pairs — the oracle
//       }, ...
//     }
//   }
//
// Source kept ASCII-only (KB-039).

use lege_artis_fourier::{dft, Complex64};
use serde_json::Value;
use std::fs;

// Option G assertion helper.
// Returns (pass, metric_value).
fn assert_golden_elem(
    got: Complex64,
    expected: Complex64,
    gate: f64,
) -> (bool, f64) {
    let mag_expected = (expected.re * expected.re + expected.im * expected.im).sqrt();
    let denom = if mag_expected > 1.0 { mag_expected } else { 1.0 };
    let diff_re = got.re - expected.re;
    let diff_im = got.im - expected.im;
    let metric = (diff_re * diff_re + diff_im * diff_im).sqrt() / denom;
    (metric <= gate, metric)
}

// Load one JSON file: returns list of (case_name, input_vec, oracle_vec).
fn load_golden_file(path: &str) -> Vec<(String, Vec<Complex64>, Vec<Complex64>)> {
    let raw = fs::read_to_string(path)
        .unwrap_or_else(|e| panic!("Cannot open golden file {}: {}", path, e));
    let root: Value = serde_json::from_str(&raw)
        .unwrap_or_else(|e| panic!("JSON parse error in {}: {}", path, e));

    let cases = root["test_cases"].as_object()
        .unwrap_or_else(|| panic!("'test_cases' not found in {}", path));

    cases.iter().map(|(name, case)| {
        let parse_array = |key: &str| -> Vec<Complex64> {
            case[key].as_array()
                .unwrap_or_else(|| panic!("'{}' not found in case {} of {}", key, name, path))
                .iter()
                .map(|pair| {
                    let arr = pair.as_array().unwrap();
                    Complex64::new(arr[0].as_f64().unwrap(), arr[1].as_f64().unwrap())
                })
                .collect()
        };
        (name.clone(), parse_array("input"), parse_array("output"))
    }).collect()
}

// Run all cases in one JSON file; return (pass_count, total_count, worst_metric).
fn run_golden_file(
    path: &str,
    n_len: usize,
    pass_total: &mut usize,
    fail_total: &mut usize,
) -> f64 {
    let gate = 1.0e-13_f64 * (n_len as f64).sqrt();
    let cases = load_golden_file(path);
    let mut worst = 0.0_f64;

    for (name, input, oracle) in &cases {
        let got = dft(input);
        let mut case_pass = 0usize;
        let mut case_fail = 0usize;
        let mut case_worst = 0.0_f64;

        for k in 0..n_len {
            let (pass, metric) = assert_golden_elem(got[k], oracle[k], gate);
            if metric > case_worst { case_worst = metric; }
            if pass { case_pass += 1; } else {
                case_fail += 1;
                println!("  FAIL  N={} {} k={}  metric={:.3E}  gate={:.2E}",
                         n_len, name, k, metric, gate);
            }
        }
        if case_worst > worst { worst = case_worst; }
        *pass_total += case_pass;
        *fail_total += case_fail;

        if case_fail == 0 {
            println!("  N={:2}  {:40}  {}/{} PASS  gate={:.2E}  worst={:.3E}",
                     n_len, name, case_pass, n_len, gate, case_worst);
        }
    }
    worst
}

fn main() {
    println!("=========================================================");
    println!(" lege-artis/fourier - DFT golden-vector verification (v0.2.1 Rust ref)");
    println!("=========================================================");

    // Path from crate root (backends/rust/) to shared/golden-vectors/
    let golden_base = "../../shared/golden-vectors";

    let sizes: &[(usize, &str)] = &[
        (2,  "dft_n=2.json"),
        (4,  "dft_n=4.json"),
        (8,  "dft_n=8.json"),
        (16, "dft_n=16.json"),
        (64, "dft_n=64.json"),
        (64, "dft_n=64_cosine_leakage.json"),
    ];

    let mut pass_total = 0usize;
    let mut fail_total = 0usize;
    let mut worst_all = 0.0_f64;

    for &(n, fname) in sizes {
        let path = format!("{}/{}", golden_base, fname);
        let worst = run_golden_file(&path, n, &mut pass_total, &mut fail_total);
        if worst > worst_all { worst_all = worst; }
    }

    println!("=========================================================");
    println!(" Golden suite: {}/{} element-checks PASS  worst={:.3E}",
             pass_total, pass_total + fail_total, worst_all);
    println!("=========================================================");
    std::process::exit(if fail_total > 0 { 1 } else { 0 });
}
