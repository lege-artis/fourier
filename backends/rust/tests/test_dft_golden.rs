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

// Run all cases in one JSON file; assert per element; return worst metric.
fn run_golden_file(path: &str, n_len: usize) -> f64 {
    let gate = 1.0e-13_f64 * (n_len as f64).sqrt();
    let cases = load_golden_file(path);
    let mut worst_all = 0.0_f64;

    for (name, input, oracle) in &cases {
        let got = dft(input);
        let mut case_worst = 0.0_f64;

        for k in 0..n_len {
            let (pass, metric) = assert_golden_elem(got[k], oracle[k], gate);
            if metric > case_worst { case_worst = metric; }
            assert!(pass,
                "N={} {} k={}: metric={:.3E} exceeds gate={:.2E}",
                n_len, name, k, metric, gate);
        }
        if case_worst > worst_all { worst_all = case_worst; }
        println!("  N={:2}  {:40}  {}/{} PASS  gate={:.2E}  worst={:.3E}",
                 n_len, name, n_len, n_len, gate, case_worst);
    }
    worst_all
}

// Load a flat JSON file (single case at root level, no test_cases wrapper).
// Used for dft_n=64_cosine_leakage.json which has the schema:
//   { "input": [[re,im],...], "output": [[re,im],...], ... }
fn load_golden_file_flat(path: &str) -> (String, Vec<Complex64>, Vec<Complex64>) {
    let raw = fs::read_to_string(path)
        .unwrap_or_else(|e| panic!("Cannot open golden file {}: {}", path, e));
    let root: Value = serde_json::from_str(&raw)
        .unwrap_or_else(|e| panic!("JSON parse error in {}: {}", path, e));

    let parse_array = |key: &str| -> Vec<Complex64> {
        root[key].as_array()
            .unwrap_or_else(|| panic!("'{}' not found in {}", key, path))
            .iter()
            .map(|pair| {
                let arr = pair.as_array().unwrap();
                Complex64::new(arr[0].as_f64().unwrap(), arr[1].as_f64().unwrap())
            })
            .collect()
    };

    let desc = root["description"].as_str().unwrap_or("flat_case").to_string();
    (desc, parse_array("input"), parse_array("output"))
}

// Path from crate root (backends/rust/) to shared/golden-vectors/
const GOLDEN_BASE: &str = "../../shared/golden-vectors";

#[test]
fn test_golden_dft_n2() {
    let path = format!("{}/dft_n=2.json", GOLDEN_BASE);
    let worst = run_golden_file(&path, 2);
    println!("Golden N=2  worst_err={:.3E}", worst);
}

#[test]
fn test_golden_dft_n4() {
    let path = format!("{}/dft_n=4.json", GOLDEN_BASE);
    let worst = run_golden_file(&path, 4);
    println!("Golden N=4  worst_err={:.3E}", worst);
}

#[test]
fn test_golden_dft_n8() {
    let path = format!("{}/dft_n=8.json", GOLDEN_BASE);
    let worst = run_golden_file(&path, 8);
    println!("Golden N=8  worst_err={:.3E}", worst);
}

#[test]
fn test_golden_dft_n16() {
    let path = format!("{}/dft_n=16.json", GOLDEN_BASE);
    let worst = run_golden_file(&path, 16);
    println!("Golden N=16  worst_err={:.3E}", worst);
}

#[test]
fn test_golden_dft_n64() {
    let path = format!("{}/dft_n=64.json", GOLDEN_BASE);
    let worst = run_golden_file(&path, 64);
    println!("Golden N=64  worst_err={:.3E}", worst);
}

#[test]
fn test_golden_dft_n64_cosine_leakage() {
    let path = format!("{}/dft_n=64_cosine_leakage.json", GOLDEN_BASE);
    let n_len = 64usize;
    let gate = 1.0e-13_f64 * (n_len as f64).sqrt();
    let (name, input, oracle) = load_golden_file_flat(&path);
    let got = dft(&input);
    let mut worst = 0.0_f64;
    for k in 0..n_len {
        let (pass, metric) = assert_golden_elem(got[k], oracle[k], gate);
        if metric > worst { worst = metric; }
        assert!(pass,
            "N={} {} k={}: metric={:.3E} exceeds gate={:.2E}",
            n_len, name, k, metric, gate);
    }
    println!("  N={:2}  {:40}  {}/{} PASS  gate={:.2E}  worst={:.3E}",
             n_len, name, n_len, n_len, gate, worst);
    println!("Golden N=64 cosine_leakage  worst_err={:.3E}", worst);
}
