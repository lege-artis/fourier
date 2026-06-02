// SPDX-License-Identifier: Apache-2.0
// Copyright 2024 Petr Yamyang and contributors.
// See NOTICE for trademark notices.

use num_complex::Complex;

/// Complex<f64> alias used throughout this crate.
pub type Complex64 = Complex<f64>;

/// Owned vector of Complex64 values.
pub type ComplexVec = Vec<Complex64>;

/// Direct DFT: X[k] = sum_{n=0..N-1} x[n] * exp(-2*pi*j*k*n/N)
///
/// Implementation reference: shared/canonical-equations/dft.md Eq. DFT-1.
/// Bit-identical to backends/fortran/src/dft_kernel.f90 and
/// backends/cpp/src/dft_kernel.cpp at IEEE-754 precision.
///
/// # Arguments
/// * `x` - Input signal of length N (time domain).
///
/// # Returns
/// Frequency-domain vector X of length N.
pub fn dft(x: &[Complex64]) -> ComplexVec {
    let n_len = x.len();
    // PI computed as 4.0 * atan(1.0) to match Fortran and C++ reference backends.
    let pi: f64 = 4.0 * f64::atan(1.0_f64);
    let two_pi: f64 = 2.0 * pi;
    let mut x_out = vec![Complex64::new(0.0, 0.0); n_len];
    for k in 0..n_len {
        let mut sum = Complex64::new(0.0, 0.0);
        for n in 0..n_len {
            let omega = -two_pi * (k * n) as f64 / n_len as f64;
            sum += x[n] * Complex64::new(omega.cos(), omega.sin());
        }
        x_out[k] = sum;
    }
    x_out
}

/// Inverse DFT: x[n] = (1/N) * sum_{k=0..N-1} X[k] * exp(+2*pi*j*k*n/N)
///
/// Implementation reference: shared/canonical-equations/dft.md Eq. DFT-2.
/// Bit-identical to backends/fortran/src/dft_kernel.f90 and
/// backends/cpp/src/dft_kernel.cpp at IEEE-754 precision.
///
/// # Arguments
/// * `big_x` - Frequency-domain vector of length N.
///
/// # Returns
/// Time-domain signal x of length N.
pub fn idft(big_x: &[Complex64]) -> ComplexVec {
    let n_len = big_x.len();
    // PI computed as 4.0 * atan(1.0) to match Fortran and C++ reference backends.
    let pi: f64 = 4.0 * f64::atan(1.0_f64);
    let two_pi: f64 = 2.0 * pi;
    let mut x_out = vec![Complex64::new(0.0, 0.0); n_len];
    for n in 0..n_len {
        let mut sum = Complex64::new(0.0, 0.0);
        for k in 0..n_len {
            let omega = two_pi * (k * n) as f64 / n_len as f64;
            sum += big_x[k] * Complex64::new(omega.cos(), omega.sin());
        }
        x_out[n] = sum * Complex64::new(1.0 / n_len as f64, 0.0);
    }
    x_out
}

#[cfg(test)]
mod tests {
    use super::*;

    fn nearly_equal(a: f64, b: f64, tol: f64) -> bool {
        (a - b).abs() < tol
    }

    #[test]
    fn test_dft_single_impulse() {
        // DFT of [1, 0, 0, 0] should be [1, 1, 1, 1]
        let x = vec![
            Complex64::new(1.0, 0.0),
            Complex64::new(0.0, 0.0),
            Complex64::new(0.0, 0.0),
            Complex64::new(0.0, 0.0),
        ];
        let big_x = dft(&x);
        let tol = 1e-13;
        for bin in &big_x {
            assert!(nearly_equal(bin.re, 1.0, tol));
            assert!(nearly_equal(bin.im, 0.0, tol));
        }
    }

    #[test]
    fn test_roundtrip() {
        // idft(dft(x)) == x for arbitrary input
        let x = vec![
            Complex64::new(1.0, 0.0),
            Complex64::new(2.0, 0.0),
            Complex64::new(3.0, 0.0),
            Complex64::new(4.0, 0.0),
        ];
        let big_x = dft(&x);
        let x_rec = idft(&big_x);
        let tol = 1e-13;
        for i in 0..x.len() {
            assert!(nearly_equal(x_rec[i].re, x[i].re, tol));
            assert!(nearly_equal(x_rec[i].im, x[i].im, tol));
        }
    }

    #[test]
    fn test_dft_empty() {
        let x: &[Complex64] = &[];
        let big_x = dft(x);
        assert!(big_x.is_empty());
    }
}
