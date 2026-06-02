// test_dft_property.rs — Property tests for the DFT kernel
// lege-artis/fourier · Rust backend
// Mirrors C++ test_dft_property.cpp and Fortran test_dft_property.f90 exactly.
//
// PI = 4.0_f64.atan() * 4.0  (critical for bit-identity across backends)
// Gate: 1e-13 absolute for P1/P3/P4/P7/P8-scaled; P2 scaled; P8 wider gate 9.095e-13

use lege_artis_fourier::{dft, Complex64};

fn complex_abs(z: Complex64) -> f64 {
    (z.re * z.re + z.im * z.im).sqrt()
}

fn main() {
    let pi = 1.0_f64.atan() * 4.0;  // atan(1.0) = pi/4; *4 = pi — matches C++ 4.0*atan(1.0)
    let tol = 1e-13_f64;

    let mut passed = 0usize;
    let mut total = 0usize;
    let mut worst_err = 0.0_f64;

    // ------------------------------------------------------------------
    // P1 — Linearity (N=8)
    // ------------------------------------------------------------------
    total += 1;
    {
        let n = 8usize;
        let alpha = Complex64::new(2.5, -0.3);
        let beta  = Complex64::new(-1.0, 1.2);

        let x: Vec<Complex64> = (0..n)
            .map(|i| Complex64::new(i as f64 + 1.0, 2.0 * (i as f64 + 1.0)))
            .collect();
        let y: Vec<Complex64> = (0..n)
            .map(|i| Complex64::new(3.0 * (i as f64 + 1.0) - 1.0, -(i as f64 + 1.0)))
            .collect();
        let z: Vec<Complex64> = (0..n)
            .map(|i| alpha * x[i] + beta * y[i])
            .collect();

        let xf = dft(&x);
        let yf = dft(&y);
        let zf = dft(&z);

        let mut max_err = 0.0_f64;
        for k in 0..n {
            let expected = alpha * xf[k] + beta * yf[k];
            let err = complex_abs(zf[k] - expected);
            if err > max_err { max_err = err; }
        }
        if max_err > worst_err { worst_err = max_err; }

        if max_err <= tol {
            println!("P1 Linearity          PASS  max_err = {:.3E}", max_err);
            passed += 1;
        } else {
            println!("P1 Linearity          FAIL  max_err = {:.3E}  (tol={:.3E})", max_err, tol);
        }
    }

    // ------------------------------------------------------------------
    // P2 — Plancherel / Parseval (N=16)
    // ------------------------------------------------------------------
    total += 1;
    {
        let n = 16usize;
        let x: Vec<Complex64> = (0..n)
            .map(|i| Complex64::new(0.7 * (i as f64 + 1.0), 0.5 * (i as f64 + 1.0) - 2.0))
            .collect();

        let xf = dft(&x);

        let lhs: f64 = x.iter().map(|v| v.re * v.re + v.im * v.im).sum();
        let rhs: f64 = xf.iter().map(|v| (v.re * v.re + v.im * v.im) / n as f64).sum();

        let err = (lhs - rhs).abs();
        let scaled_tol = tol * lhs;
        if err > worst_err { worst_err = err; }

        if err <= scaled_tol {
            println!("P2 Plancherel         PASS  err = {:.3E}  tol_scaled = {:.3E}", err, scaled_tol);
            passed += 1;
        } else {
            println!("P2 Plancherel         FAIL  err = {:.3E}  tol_scaled = {:.3E}", err, scaled_tol);
        }
    }

    // ------------------------------------------------------------------
    // P3 — DC bin (N=8)
    // ------------------------------------------------------------------
    total += 1;
    {
        let n = 8usize;
        let x: Vec<Complex64> = (0..n)
            .map(|i| Complex64::new(i as f64 + 1.0, 0.3 * (i as f64 + 1.0)))
            .collect();

        let xf = dft(&x);

        let expected_dc: Complex64 = x.iter().copied().fold(Complex64::new(0.0, 0.0), |acc, v| acc + v);
        let err = complex_abs(xf[0] - expected_dc);
        if err > worst_err { worst_err = err; }

        if err <= tol {
            println!("P3 DC bin             PASS  err = {:.3E}", err);
            passed += 1;
        } else {
            println!("P3 DC bin             FAIL  err = {:.3E}  (tol={:.3E})", err, tol);
        }
    }

    // ------------------------------------------------------------------
    // P4 — Hermitian symmetry for real input (N=8)
    // ------------------------------------------------------------------
    total += 1;
    {
        let n = 8usize;
        let x: Vec<Complex64> = (0..n)
            .map(|i| Complex64::new(0.5 * (i as f64 + 1.0) - 1.5, 0.0))
            .collect();

        let xf = dft(&x);

        // mirror[0] = conj(X[0]); mirror[k] = conj(X[N-k]) for k=1..N-1
        let mut mirror = vec![Complex64::new(0.0, 0.0); n];
        mirror[0] = Complex64::new(xf[0].re, -xf[0].im);
        for k in 1..n {
            mirror[k] = Complex64::new(xf[n - k].re, -xf[n - k].im);
        }

        let mut max_err = 0.0_f64;
        for k in 0..n {
            let err = complex_abs(xf[k] - mirror[k]);
            if err > max_err { max_err = err; }
        }
        if max_err > worst_err { worst_err = max_err; }

        if max_err <= tol {
            println!("P4 Hermitian          PASS  max_err = {:.3E}", max_err);
            passed += 1;
        } else {
            println!("P4 Hermitian          FAIL  max_err = {:.3E}  (tol={:.3E})", max_err, tol);
        }
    }

    // ------------------------------------------------------------------
    // P7 — Time-shift (N=8, m=3)
    // ------------------------------------------------------------------
    total += 1;
    {
        let n = 8usize;
        let m = 3i64;
        let x: Vec<Complex64> = (0..n)
            .map(|i| Complex64::new(0.4 * (i as f64 + 1.0), 0.7 * (i as f64 + 1.0) - 1.0))
            .collect();

        // x_shifted[n] = x[(n - m) mod N]
        let x_shifted: Vec<Complex64> = (0..n as i64)
            .map(|i| x[(i - m).rem_euclid(n as i64) as usize])
            .collect();

        let xf       = dft(&x);
        let xf_shift = dft(&x_shifted);

        // expected[k] = X[k] * exp(-2*pi*j*k*m / N)
        let mut max_err = 0.0_f64;
        for k in 0..n {
            let angle = -2.0 * pi * (k as f64) * (m as f64) / (n as f64);
            let twiddle = Complex64::new(angle.cos(), angle.sin());
            let expected = xf[k] * twiddle;
            let err = complex_abs(xf_shift[k] - expected);
            if err > max_err { max_err = err; }
        }
        if max_err > worst_err { worst_err = max_err; }

        if max_err <= tol {
            println!("P7 Time-shift         PASS  max_err = {:.3E}", max_err);
            passed += 1;
        } else {
            println!("P7 Time-shift         FAIL  max_err = {:.3E}  (tol={:.3E})", max_err, tol);
        }
    }

    // ------------------------------------------------------------------
    // P8 — Convolution theorem (N=8)
    // ------------------------------------------------------------------
    total += 1;
    {
        let n = 8usize;
        let gate = 9.095e-13_f64;   // wider gate per Stage-4 lessons

        let x: Vec<Complex64> = (0..n)
            .map(|i| Complex64::new((i as f64) + 1.0, 0.0))
            .collect();
        let y_vals = [0.5_f64, 1.0, 1.5, 2.0, 1.5, 1.0, 0.5, 0.0];
        let y: Vec<Complex64> = y_vals.iter().map(|&v| Complex64::new(v, 0.0)).collect();

        // Circular convolution: z[n] = sum_m x[m] * y[(n-m) mod N]
        let z: Vec<Complex64> = (0..n)
            .map(|nn| {
                (0..n).fold(Complex64::new(0.0, 0.0), |acc, m| {
                    acc + x[m] * y[(nn as i64 - m as i64).rem_euclid(n as i64) as usize]
                })
            })
            .collect();

        let xf = dft(&x);
        let yf = dft(&y);
        let zf = dft(&z);

        let mut max_err = 0.0_f64;
        for k in 0..n {
            let expected = xf[k] * yf[k];
            let err = complex_abs(zf[k] - expected);
            if err > max_err { max_err = err; }
        }
        if max_err > worst_err { worst_err = max_err; }

        if max_err <= gate {
            println!("P8 Convolution        PASS  max_err = {:.3E}", max_err);
            passed += 1;
        } else {
            println!("P8 Convolution        FAIL  max_err = {:.3E}  (gate={:.3E})", max_err, gate);
        }
    }

    // ------------------------------------------------------------------
    // Summary
    // ------------------------------------------------------------------
    println!("Property suite: {}/{} passed  worst_err = {:.3E}", passed, total, worst_err);

    if passed < total {
        std::process::exit(1);
    }
}
