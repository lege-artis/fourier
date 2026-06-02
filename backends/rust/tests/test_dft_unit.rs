// lege-artis/fourier — DFT unit tests (Rust reference backend)
// Mirrors C++ test_dft_unit.cpp exactly: same 5 tests, same inputs, same gates.
// Run with: cargo test --test test_dft_unit -- --nocapture
// Or as binary: cargo build --tests && ./target/debug/test_dft_unit

use lege_artis_fourier::{dft, idft, Complex64};

// PI: each test that needs pi computes it locally as 1.0_f64.atan() * 4.0
// (= atan(1.0) * 4 = pi), matching C++ "4.0 * std::atan(1.0)" for bit-identity.

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------

fn assert_complex_close(
    label: &str,
    got: Complex64,
    expected: Complex64,
    tol: f64,
) -> (bool, f64) {
    let err = ((got.re - expected.re).powi(2) + (got.im - expected.im).powi(2)).sqrt();
    let pass = err <= tol;
    if !pass {
        println!(
            "  FAIL  {}  got=({:.6e},{:.6e})  exp=({:.6e},{:.6e})  err={:.3E}",
            label, got.re, got.im, expected.re, expected.im, err
        );
    }
    (pass, err)
}

// ---------------------------------------------------------------------------
// Test 1 — N=4 pure cosine
// ---------------------------------------------------------------------------

fn test_dft_n4_pure_cosine(total: &mut usize, failed: &mut usize) -> f64 {
    println!("--- test_dft_n4_pure_cosine ---");
    let x = vec![
        Complex64::new(1.0, 0.0),
        Complex64::new(0.0, 0.0),
        Complex64::new(-1.0, 0.0),
        Complex64::new(0.0, 0.0),
    ];
    let expected = vec![
        Complex64::new(0.0, 0.0),
        Complex64::new(2.0, 0.0),
        Complex64::new(0.0, 0.0),
        Complex64::new(2.0, 0.0),
    ];
    let tol = 1e-13_f64;
    let big_x = dft(&x);
    let mut worst_err = 0.0_f64;
    let mut local_failed = 0usize;
    for k in 0..4 {
        let label = format!("X[{}]", k);
        let (pass, err) = assert_complex_close(&label, big_x[k], expected[k], tol);
        if err > worst_err {
            worst_err = err;
        }
        *total += 1;
        if !pass {
            *failed += 1;
            local_failed += 1;
        }
    }
    if local_failed == 0 {
        println!("  PASS  worst_err={:.3E}", worst_err);
    }
    worst_err
}

// ---------------------------------------------------------------------------
// Test 2 — N=4 DC input
// ---------------------------------------------------------------------------

fn test_dft_n4_dc_input(total: &mut usize, failed: &mut usize) -> f64 {
    println!("--- test_dft_n4_dc_input ---");
    let x = vec![
        Complex64::new(1.0, 0.0),
        Complex64::new(1.0, 0.0),
        Complex64::new(1.0, 0.0),
        Complex64::new(1.0, 0.0),
    ];
    let expected = vec![
        Complex64::new(4.0, 0.0),
        Complex64::new(0.0, 0.0),
        Complex64::new(0.0, 0.0),
        Complex64::new(0.0, 0.0),
    ];
    let tol = 1e-13_f64;
    let big_x = dft(&x);
    let mut worst_err = 0.0_f64;
    let mut local_failed = 0usize;
    for k in 0..4 {
        let label = format!("X[{}]", k);
        let (pass, err) = assert_complex_close(&label, big_x[k], expected[k], tol);
        if err > worst_err {
            worst_err = err;
        }
        *total += 1;
        if !pass {
            *failed += 1;
            local_failed += 1;
        }
    }
    if local_failed == 0 {
        println!("  PASS  worst_err={:.3E}", worst_err);
    }
    worst_err
}

// ---------------------------------------------------------------------------
// Test 3 — N=4 impulse at centre
// ---------------------------------------------------------------------------

fn test_dft_n4_impulse_at_centre(total: &mut usize, failed: &mut usize) -> f64 {
    println!("--- test_dft_n4_impulse_at_centre ---");
    let x = vec![
        Complex64::new(0.0, 0.0),
        Complex64::new(0.0, 0.0),
        Complex64::new(1.0, 0.0),
        Complex64::new(0.0, 0.0),
    ];
    let expected = vec![
        Complex64::new(1.0, 0.0),
        Complex64::new(-1.0, 0.0),
        Complex64::new(1.0, 0.0),
        Complex64::new(-1.0, 0.0),
    ];
    let tol = 1e-13_f64;
    let big_x = dft(&x);
    let mut worst_err = 0.0_f64;
    let mut local_failed = 0usize;
    for k in 0..4 {
        let label = format!("X[{}]", k);
        let (pass, err) = assert_complex_close(&label, big_x[k], expected[k], tol);
        if err > worst_err {
            worst_err = err;
        }
        *total += 1;
        if !pass {
            *failed += 1;
            local_failed += 1;
        }
    }
    if local_failed == 0 {
        println!("  PASS  worst_err={:.3E}", worst_err);
    }
    worst_err
}

// ---------------------------------------------------------------------------
// Test 4 — N=8 pure cosine
// ---------------------------------------------------------------------------

fn test_dft_n8_pure_cosine(total: &mut usize, failed: &mut usize) -> f64 {
    println!("--- test_dft_n8_pure_cosine ---");
    let n = 8usize;
    // PI bit-identical with C++: 4.0 * atan(1.0)
    let pi = 1.0_f64.atan() * 4.0_f64;  // atan(1.0) = pi/4; *4 = pi
    let x: Vec<Complex64> = (0..n)
        .map(|i| Complex64::new((2.0 * pi * i as f64 / n as f64).cos(), 0.0))
        .collect();
    // expected: X[1]=X[7]=(4,0), all others=(0,0)
    let mut expected = vec![Complex64::new(0.0, 0.0); n];
    expected[1] = Complex64::new(4.0, 0.0);
    expected[7] = Complex64::new(4.0, 0.0);
    let tol = 1e-13_f64;
    let big_x = dft(&x);
    let mut worst_err = 0.0_f64;
    let mut local_failed = 0usize;
    for k in 0..n {
        let label = format!("X[{}]", k);
        let (pass, err) = assert_complex_close(&label, big_x[k], expected[k], tol);
        if err > worst_err {
            worst_err = err;
        }
        *total += 1;
        if !pass {
            *failed += 1;
            local_failed += 1;
        }
    }
    if local_failed == 0 {
        println!("  PASS  worst_err={:.3E}", worst_err);
    }
    worst_err
}

// ---------------------------------------------------------------------------
// Test 5 — N=8 IDFT round-trip
// ---------------------------------------------------------------------------

fn test_dft_idft_roundtrip_n8(total: &mut usize, failed: &mut usize) -> f64 {
    println!("--- test_dft_idft_roundtrip_n8 ---");
    let n = 8usize;
    let x: Vec<Complex64> = (0..n)
        .map(|i| {
            Complex64::new(
                (i + 1) as f64 * 0.3,
                (i + 1) as f64 * 0.5 - 1.0,
            )
        })
        .collect();
    let tol = 1e-13_f64;
    let recovered = idft(&dft(&x));
    let mut worst_err = 0.0_f64;
    let mut local_failed = 0usize;
    for i in 0..n {
        let label = format!("x[{}]", i);
        let (pass, err) = assert_complex_close(&label, recovered[i], x[i], tol);
        if err > worst_err {
            worst_err = err;
        }
        *total += 1;
        if !pass {
            *failed += 1;
            local_failed += 1;
        }
    }
    if local_failed == 0 {
        println!("  PASS  worst_err={:.3E}", worst_err);
    }
    worst_err
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

fn main() {
    println!("=========================================================");
    println!(" lege-artis/fourier - DFT unit tests (v0.2.1 Rust ref)");
    println!("=========================================================");

    let mut total = 0usize;
    let mut failed = 0usize;
    let mut worst_err = 0.0_f64;

    let w = test_dft_n4_pure_cosine(&mut total, &mut failed);
    if w > worst_err { worst_err = w; }

    let w = test_dft_n4_dc_input(&mut total, &mut failed);
    if w > worst_err { worst_err = w; }

    let w = test_dft_n4_impulse_at_centre(&mut total, &mut failed);
    if w > worst_err { worst_err = w; }

    let w = test_dft_n8_pure_cosine(&mut total, &mut failed);
    if w > worst_err { worst_err = w; }

    let w = test_dft_idft_roundtrip_n8(&mut total, &mut failed);
    if w > worst_err { worst_err = w; }

    println!("=========================================================");
    println!(
        " Unit suite: {}/{} passed  worst_err = {:.3E}",
        total - failed,
        total,
        worst_err
    );
    println!("=========================================================");
    std::process::exit(if failed > 0 { 1 } else { 0 });
}
