// SPDX-License-Identifier: Apache-2.0
//
// test_dft_physics.rs - Physics testbeds for the Rust DFT kernel
//
// Mirrors backends/cpp/tests/test_dft_physics.cpp and
// backends/fortran/tests/test_dft_physics.f90 — same 4 testbeds,
// same inputs, same gates, same 14 assertions.
//
// Testbeds (per shared/physics-testbeds/dft.md):
//   PT-DFT-01 - Fraunhofer single-slit diffraction
//               N=64, slit a=16, centred at n=24..39
//   PT-DFT-02 - Heat-equation impulse response
//               N=64, impulse at n=32
//   PT-DFT-03A - SHO integer frequency, N=64, f0=5
//               x[n] = cos(2*pi*5*n/64); two-bin concentration
//   PT-DFT-03B - SHO leakage, N=64, f0=5.5
//               x[n] = cos(2*pi*5.5*n/64); vs golden oracle
//               (oracle Re/Im embedded; agreement numpy vs scipy: 1.986e-15)
//
// Source kept ASCII-only (KB-039).

use lege_artis_fourier::{dft, Complex64};

// PI = 4 * atan(1.0) — bit-identical with C++ "4.0 * std::atan(1.0)"
fn pi() -> f64 { 1.0_f64.atan() * 4.0_f64 }

// --------------------------------------------------------------------------
// PT-DFT-01 - Fraunhofer single-slit diffraction  (4 assertions)
// Setup: N=64, slit width a=16 centred at n=24..39, x[n]=1 there, 0 else.
// --------------------------------------------------------------------------
fn test_pt01_fraunhofer(total: &mut usize, failed: &mut usize) {
    let n = 64usize;
    let mut x = vec![Complex64::new(0.0, 0.0); n];
    for i in 24..=39usize { x[i] = Complex64::new(1.0, 0.0); }
    let xf = dft(&x);

    // 1: |X[0]|^2 = 256 (central max), gate 256e-12
    *total += 1;
    let pwr0 = xf[0].re * xf[0].re + xf[0].im * xf[0].im;
    if (pwr0 - 256.0_f64).abs() <= 256.0e-12 {
        println!(" [PASS] PT-DFT-01 central max |X[0]|^2=256.0  got={:.6e}", pwr0);
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-01 central max |X[0]|^2 expected 256.0 got={:.6e}", pwr0);
    }

    // 2: |X[4]|^2 = 0 (first null), gate 1e-12
    *total += 1;
    let pwr4 = xf[4].re * xf[4].re + xf[4].im * xf[4].im;
    if pwr4.abs() <= 1.0e-12 {
        println!(" [PASS] PT-DFT-01 first null |X[4]|^2~0  got={:.3E}", pwr4);
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-01 first null |X[4]|^2 expected ~0 got={:.3E}", pwr4);
    }

    // 3: first sidelobe max power across k=5..7 in [10.0, 14.0]
    *total += 1;
    let sidelobe_max = (5..=7usize)
        .map(|k| xf[k].re * xf[k].re + xf[k].im * xf[k].im)
        .fold(0.0_f64, f64::max);
    if sidelobe_max >= 10.0 && sidelobe_max <= 14.0 {
        println!(" [PASS] PT-DFT-01 first sidelobe max power (k=5..7)={:.4e}", sidelobe_max);
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-01 first sidelobe max power={:.4e} not in [10.0,14.0]", sidelobe_max);
    }

    // 4: max sidelobe/peak ratio (k=5..N/2) in [0.04, 0.05]
    *total += 1;
    let ratio_max = (5..=(n / 2))
        .map(|k| (xf[k].re * xf[k].re + xf[k].im * xf[k].im) / pwr0)
        .fold(0.0_f64, f64::max);
    if ratio_max >= 0.04 && ratio_max <= 0.05 {
        println!(" [PASS] PT-DFT-01 sidelobe/peak ratio={:.4e}", ratio_max);
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-01 sidelobe/peak ratio={:.4e} not in [0.04,0.05]", ratio_max);
    }
}

// --------------------------------------------------------------------------
// PT-DFT-02 - Heat-equation impulse response  (3 assertions)
// Setup: N=64, impulse at n=32. X[k] = exp(-pi*i*k) = (-1)^k
// --------------------------------------------------------------------------
fn test_pt02_heat_impulse(total: &mut usize, failed: &mut usize) {
    let n = 64usize;
    let tol = 1.0e-13_f64;
    let mut x = vec![Complex64::new(0.0, 0.0); n];
    x[32] = Complex64::new(1.0, 0.0);
    let xf = dft(&x);

    // 1: |X[k]| = 1 for all k
    *total += 1;
    let mag_fails = xf.iter().filter(|v| (((v.re * v.re + v.im * v.im).sqrt()) - 1.0).abs() > tol).count();
    if mag_fails == 0 {
        println!(" [PASS] PT-DFT-02 |X[k]|=1 for all 64 bins");
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-02 |X[k]|=1: {} bins failed", mag_fails);
    }

    // 2: Im(X[k]) = 0 for all k
    *total += 1;
    let im_fails = xf.iter().filter(|v| v.im.abs() > tol).count();
    if im_fails == 0 {
        println!(" [PASS] PT-DFT-02 Im(X[k])=0 for all 64 bins");
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-02 Im(X[k])=0: {} bins failed", im_fails);
    }

    // 3: sign pattern (-1)^k
    *total += 1;
    let sign_fails = (0..n).filter(|&k| {
        if k % 2 == 0 { xf[k].re <= 0.0 } else { xf[k].re >= 0.0 }
    }).count();
    if sign_fails == 0 {
        println!(" [PASS] PT-DFT-02 sign pattern (-1)^k correct for all 64 bins");
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-02 sign(-1)^k: {} bins with wrong sign", sign_fails);
    }
}

// --------------------------------------------------------------------------
// PT-DFT-03A - SHO integer frequency (no spectral leakage)  (6 assertions)
// Setup: N=64, x[n] = cos(2*pi*5*n/64)
// --------------------------------------------------------------------------
fn test_pt03a_sho_integer(total: &mut usize, failed: &mut usize) {
    let n = 64usize;
    let pi = pi();
    let tol_bin = 1.0e-12_f64;

    let x: Vec<Complex64> = (0..n)
        .map(|k| Complex64::new((2.0 * pi * 5.0 * k as f64 / n as f64).cos(), 0.0))
        .collect();
    let xf = dft(&x);

    // X[5] = 32 + 0i
    *total += 1;
    if (xf[5].re - 32.0).abs() <= tol_bin {
        println!(" [PASS] PT-DFT-03A X[5].re=32.0  got={:.6e}", xf[5].re);
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-03A X[5].re expected 32.0 got={:.6e}", xf[5].re);
    }
    *total += 1;
    if xf[5].im.abs() <= tol_bin {
        println!(" [PASS] PT-DFT-03A X[5].im=0.0  got={:.3E}", xf[5].im);
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-03A X[5].im expected 0.0 got={:.3E}", xf[5].im);
    }

    // X[59] = 32 + 0i (Hermitian mirror)
    *total += 1;
    if (xf[59].re - 32.0).abs() <= tol_bin {
        println!(" [PASS] PT-DFT-03A X[59].re=32.0  got={:.6e}", xf[59].re);
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-03A X[59].re expected 32.0 got={:.6e}", xf[59].re);
    }
    *total += 1;
    if xf[59].im.abs() <= tol_bin {
        println!(" [PASS] PT-DFT-03A X[59].im=0.0  got={:.3E}", xf[59].im);
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-03A X[59].im expected 0.0 got={:.3E}", xf[59].im);
    }

    // All other 62 bins |X[k]| < 1e-12
    *total += 1;
    let other_fails = (0..n)
        .filter(|&k| k != 5 && k != 59)
        .filter(|&k| (xf[k].re * xf[k].re + xf[k].im * xf[k].im).sqrt() >= tol_bin)
        .count();
    if other_fails == 0 {
        println!(" [PASS] PT-DFT-03A all other 62 bins <1e-12 (energy concentrated in k=5,59)");
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-03A {} of 62 other bins exceed 1e-12", other_fails);
    }

    // Plancherel
    *total += 1;
    let e_time: f64 = x.iter().map(|v| v.re * v.re + v.im * v.im).sum();
    let e_freq: f64 = xf.iter().map(|v| (v.re * v.re + v.im * v.im) / n as f64).sum();
    let tol_planck = 2.0 * n as f64 * f64::EPSILON * e_time.max(e_freq);
    if (e_time - e_freq).abs() <= tol_planck {
        println!(" [PASS] PT-DFT-03A Plancherel  err={:.3E}", (e_time - e_freq).abs());
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-03A Plancherel  err={:.3E}  tol={:.3E}", (e_time - e_freq).abs(), tol_planck);
    }
}

// --------------------------------------------------------------------------
// PT-DFT-03B - Cosine leakage (non-integer frequency)  (1 assertion)
// Setup: N=64, x[n] = cos(2*pi*5.5*n/64)
// Oracle: embedded g_re/g_im arrays — byte-for-byte copy from C++ reference.
// Gate: 1e-10 on power spectrum |X[k]|^2 per bin.
// --------------------------------------------------------------------------
fn test_pt03b_cosine_leakage(total: &mut usize, failed: &mut usize) {
    let n = 64usize;
    let gate = 1.0e-10_f64;
    let pi = pi();

    // Oracle Re(X[k]), k=0..63 — IDENTICAL values to C++ test_dft_physics.cpp
    let g_re: [f64; 64] = [
        1.0000000000000087, 1.0000000000000098, 1.0000000000000102,
        1.0000000000000124, 1.0000000000000184, 1.0000000000000522,
        0.9999999999999515, 0.9999999999999858, 0.9999999999999913,
        0.9999999999999947, 0.9999999999999957, 0.9999999999999973,
        0.9999999999999976, 0.9999999999999983, 0.9999999999999978,
        0.9999999999999989, 0.9999999999999989, 0.9999999999999983,
        0.9999999999999993, 0.9999999999999989, 0.9999999999999993,
        0.9999999999999996, 0.9999999999999999, 0.9999999999999993,
        0.9999999999999989, 0.9999999999999987, 0.9999999999999997,
        1.0,                0.9999999999999989, 0.9999999999999992,
        1.0,                0.9999999999999986, 0.9999999999999989,
        0.9999999999999996, 0.9999999999999996, 0.9999999999999991,
        0.9999999999999989, 0.9999999999999984, 0.9999999999999986,
        0.9999999999999987, 0.9999999999999989, 0.9999999999999987,
        0.9999999999999992, 0.9999999999999973, 0.9999999999999993,
        0.9999999999999986, 0.9999999999999991, 0.9999999999999987,
        0.9999999999999989, 0.9999999999999986, 0.999999999999998,
        0.9999999999999984, 0.9999999999999976, 0.999999999999996,
        0.9999999999999963, 0.999999999999994,  0.9999999999999913,
        0.9999999999999858, 0.9999999999999517, 1.0000000000000515,
        1.0000000000000184, 1.0000000000000129, 1.0000000000000102,
        1.0000000000000098,
    ];

    // Oracle Im(X[k]), k=0..63 — IDENTICAL values to C++ test_dft_physics.cpp
    let g_im: [f64; 64] = [
        0.0,                  0.7130795100483178,   1.5853697436903686,
        2.925910975873875,    5.785005225004534,    19.485118500994588,
       -21.157328220021725,  -7.488280072923256,   -4.694583691856731,
       -3.4612099562261216,  -2.7517675353271347,  -2.2828074140041767,
       -1.9448245682872571,  -1.6864050886960076,  -1.4801216563971011,
       -1.309950904260467,   -1.165869936412268,   -1.041265133879751,
       -0.9315802086924778,  -0.8335620731538382,  -0.7448166423388842,
       -0.6635350581901365,  -0.5883183280090254,  -0.5180611961972974,
       -0.4518729478953416,  -0.3890219461937474,  -0.3288958191432467,
       -0.27097219031070807, -0.21479663413842331, -0.1599656388770634,
       -0.10611305306663266, -0.052898934013602295, 0.0,
        0.05289893401360213,  0.10611305306663277,  0.15996563887706272,
        0.21479663413842331,  0.27097219031070985,  0.3288958191432467,
        0.3890219461937465,   0.4518729478953416,   0.5180611961972981,
        0.5883183280090254,   0.6635350581901367,   0.7448166423388842,
        0.8335620731538383,   0.9315802086924784,   1.0412651338797512,
        1.165869936412268,    1.3099509042604667,   1.4801216563971007,
        1.6864050886960076,   1.9448245682872571,   2.2828074140041767,
        2.7517675353271347,   3.461209956226122,    4.694583691856731,
        7.488280072923256,    21.157328220021725, -19.485118500994588,
       -5.785005225004534,   -2.9259109758738746, -1.5853697436903689,
       -0.713079510048318,
    ];

    let x: Vec<Complex64> = (0..n)
        .map(|k| Complex64::new((2.0 * pi * 5.5 * k as f64 / n as f64).cos(), 0.0))
        .collect();
    let xf = dft(&x);

    let mut max_pwr_err = 0.0_f64;
    let mut pwr_fails = 0usize;
    for k in 0..n {
        let oracle_pwr = g_re[k] * g_re[k] + g_im[k] * g_im[k];
        let actual_pwr = xf[k].re * xf[k].re + xf[k].im * xf[k].im;
        let err = (actual_pwr - oracle_pwr).abs();
        if err > gate { pwr_fails += 1; }
        if err > max_pwr_err { max_pwr_err = err; }
    }

    *total += 1;
    if pwr_fails == 0 {
        println!(" [PASS] PT-DFT-03B leakage profile 64 bins  max_pwr_err={:.3E}  (gate {:.3E})",
                 max_pwr_err, gate);
    } else {
        *failed += 1;
        println!(" [FAIL] PT-DFT-03B leakage: {} bins failed, max_pwr_err={:.3E} > gate {:.3E}",
                 pwr_fails, max_pwr_err, gate);
    }
}

// --------------------------------------------------------------------------
// Entry point
// --------------------------------------------------------------------------
fn main() {
    println!("=========================================================");
    println!(" lege-artis/fourier - DFT physics testbeds (v0.2.1 Rust ref)");
    println!("=========================================================");

    let mut total = 0usize;
    let mut failed = 0usize;

    test_pt01_fraunhofer(&mut total, &mut failed);
    test_pt02_heat_impulse(&mut total, &mut failed);
    test_pt03a_sho_integer(&mut total, &mut failed);
    test_pt03b_cosine_leakage(&mut total, &mut failed);

    println!("=========================================================");
    println!(" Physics suite: {}/{} passed", total - failed, total);
    println!("=========================================================");
    std::process::exit(if failed > 0 { 1 } else { 0 });
}
