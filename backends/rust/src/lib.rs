// SPDX-License-Identifier: Apache-2.0
// Copyright 2024 Petr Yamyang and contributors.
// See NOTICE for trademark notices.

//! Canonical reference implementation of the Discrete Fourier Transform (DFT).
//!
//! This crate provides a pure-Rust, safe, f64-precision implementation of the
//! DFT and inverse DFT as defined in the canonical equations:
//!   shared/canonical-equations/dft.md
//!
//! The implementation is bit-identical to the Fortran reference backend
//! (backends/fortran/src/dft_kernel.f90) and the C++ backend
//! (backends/cpp/src/dft_kernel.cpp) at IEEE-754 double precision.
//!
//! # Usage
//!
//! ```
//! use lege_artis_fourier::{dft, idft, Complex64};
//!
//! let x: Vec<Complex64> = vec![
//!     Complex64::new(1.0, 0.0),
//!     Complex64::new(0.0, 0.0),
//!     Complex64::new(0.0, 0.0),
//!     Complex64::new(0.0, 0.0),
//! ];
//! let big_x = dft(&x);
//! let x_rec = idft(&big_x);
//! ```

pub mod kernel;

pub use kernel::{dft, idft, Complex64, ComplexVec};
