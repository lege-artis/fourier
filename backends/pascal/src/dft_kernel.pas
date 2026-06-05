{ SPDX-License-Identifier: Apache-2.0 }
{ dft_kernel.pas - Canonical DFT reference for lege-artis/fourier (Pascal)   }
{ Faithful translation of shared/canonical-equations/dft.md Eq. DFT-1:       }
{   X[k] = SUM_n x[n] * exp(-2*pi*i*k*n/N),  k = 0..N-1                     }
{ Convention: asymmetric forward; matches OppenheimSchafer3rd ss8.2.          }
{ DFT_PI := 4.0 * ArcTan(1.0); DFT_TWO_PI := 2.0 * DFT_PI (mirrors Fortran) }
{ Source: ASCII-only (KB-039). Build: -O1 -CR -Sa -gl (clarity, not speed).  }
{ Note: unit name "dft_kernel" matches filename per FPC filename=unit rule.  }
{ @license Apache 2.0 (see LICENSE)                                           }

{$mode objfpc}{$H+}

unit dft_kernel;

interface

type
  TComplex = record
    re: Double;
    im: Double;
  end;
  TComplexArray = array of TComplex;

{ Direct DFT: X[k] = sum[n=0..N-1] x[n] * exp(-2*pi*j*k*n/N) }
procedure Dft(const x: TComplexArray; out big_x: TComplexArray);

{ Inverse DFT: x[n] = (1/N) * sum[k=0..N-1] X[k] * exp(+2*pi*j*k*n/N) }
procedure Idft(const big_x: TComplexArray; out x: TComplexArray);

{ Complex arithmetic helpers used pervasively in tests }
function ComplexAdd(const a, b: TComplex): TComplex;
function ComplexMul(const a, b: TComplex): TComplex;
function ComplexFromPolar(r, theta: Double): TComplex;
function ComplexAbs(const a: TComplex): Double;

implementation

uses Math;

var
  DFT_PI:     Double;
  DFT_TWO_PI: Double;

(* Equation -> code mapping (per dft.md ss2):
   Math (Eq. DFT-1)           | Code
   ---------------------------|-------------------------------------------
   Outer sum over k           | for k := 0 to big_n - 1 do
   X[k] = 0 initial           | acc.re := 0.0; acc.im := 0.0
   Inner sum over n           | for n := 0 to big_n - 1 do
   Argument -2*pi*k*n/N       | phase := -DFT_TWO_PI * Double(k*n) / ...
   exp(i*phase) = cos+i*sin   | twiddle.re := Cos(phase); .im := Sin(phase)
   Multiply x[n] by kernel    | ComplexMul(x[n], twiddle)
   Accumulate                 | acc := ComplexAdd(acc, ...)
*)

procedure Dft(const x: TComplexArray; out big_x: TComplexArray);
var
  big_n, k, n: Integer;
  acc, twiddle: TComplex;
  phase: Double;
begin
  Assert(Length(x) > 0);
  big_n := Length(x);
  SetLength(big_x, big_n);
  for k := 0 to big_n - 1 do
  begin
    acc.re := 0.0;
    acc.im := 0.0;
    for n := 0 to big_n - 1 do
    begin
      { k*n computed as Integer then Double, mirrors Fortran real(k*n,dp) }
      phase := -DFT_TWO_PI * Double(k * n) / Double(big_n);
      twiddle.re := Cos(phase);
      twiddle.im := Sin(phase);
      acc := ComplexAdd(acc, ComplexMul(x[n], twiddle));
    end;
    big_x[k] := acc;
  end;
end;

procedure Idft(const big_x: TComplexArray; out x: TComplexArray);
var
  big_n, k, n: Integer;
  acc, twiddle: TComplex;
  phase: Double;
begin
  Assert(Length(big_x) > 0);
  big_n := Length(big_x);
  SetLength(x, big_n);
  for n := 0 to big_n - 1 do
  begin
    acc.re := 0.0;
    acc.im := 0.0;
    for k := 0 to big_n - 1 do
    begin
      { Inverse kernel: +2*pi*k*n/N (sign flipped vs forward) }
      phase := +DFT_TWO_PI * Double(k * n) / Double(big_n);
      twiddle.re := Cos(phase);
      twiddle.im := Sin(phase);
      acc := ComplexAdd(acc, ComplexMul(big_x[k], twiddle));
    end;
    { Asymmetric inverse normalisation: factor 1/N }
    x[n].re := acc.re / Double(big_n);
    x[n].im := acc.im / Double(big_n);
  end;
end;

function ComplexAdd(const a, b: TComplex): TComplex;
begin
  Result.re := a.re + b.re;
  Result.im := a.im + b.im;
end;

function ComplexMul(const a, b: TComplex): TComplex;
begin
  { Evaluation order matches Fortran real(z1)*real(z2)-aimag(z1)*aimag(z2) }
  { and C++ std::complex ISO/IEC 14882 ss29.5.7. }
  Result.re := a.re * b.re - a.im * b.im;
  Result.im := a.re * b.im + a.im * b.re;
end;

function ComplexFromPolar(r, theta: Double): TComplex;
begin
  Result.re := r * Cos(theta);
  Result.im := r * Sin(theta);
end;

function ComplexAbs(const a: TComplex): Double;
begin
  Result := Sqrt(a.re * a.re + a.im * a.im);
end;

initialization
  { Mirror Fortran: PI = 4.0_dp*atan(1.0_dp); TWO_PI = 2.0_dp*PI }
  DFT_PI     := 4.0 * ArcTan(1.0);
  DFT_TWO_PI := 2.0 * DFT_PI;

end.
