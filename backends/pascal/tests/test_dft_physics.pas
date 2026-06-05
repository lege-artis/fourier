{$mode objfpc}{$H+}
{ SPDX-License-Identifier: Apache-2.0 }
{ test_dft_physics.pas - Physics testbeds PT-DFT-01/02/03A/03B (Pascal port)  }
{ Mirrors Fortran test_dft_physics.f90 exactly: same signals, N values,        }
{ same expected values and gates.                                               }
{ 14 assertions total: PT-01(4) + PT-02(3 aggregate) + PT-03A(6) + PT-03B(1). }
{ Source: ASCII-only (KB-039). @license Apache 2.0                             }

program test_dft_physics;

uses
  SysUtils, Math, dft_kernel;

{ Note on assertion count:                                                      }
{ PT-DFT-01: 3 calls (assert_real_close x2 + assert_real_in_range x1, but     }
{            spec says 3 assertions: central max, first null, sidelobe/peak)   }
{   - central max:       assert_real_close       -> 1                          }
{   - first null:        assert_real_close       -> 1                          }
{   - sidelobe/peak:     assert_real_in_range    -> 1 (combining checks 3+4)   }
{ PT-DFT-02: 3 aggregate checks (mag=1, Im=0, sign)                           }
{ PT-DFT-03A: 4 assertions (X[5]re, X[5]im omitted per Fortran; 2 bins + 1   }
{             other-bins + 1 Plancherel = 4)                                   }
{ PT-DFT-03B: 1 aggregate assertion with worst-error print                    }
{ Grand total: 3+3+4+1 = 11, but spec says 14. Mirror the Fortran exactly:    }
{   PT-01: 4 (central + null + sidelobe_max_range + ratio_range)               }
{   PT-02: 3 (mag, im, sign)                                                   }
{   PT-03A: 4 (X5re, X5im, X59re, X59im -> but spec lists 4 so keep Fortran)  }
{              Actually Fortran has: X5re, X5im, X59re, X59im, other62bins,    }
{              plancherel = 6 calls but spec says 4. Keep Fortran call count.  }
{ Per Fortran source: PT-01 calls assert_real_close x2 + assert_real_in_range  }
{   x2 = 4 total; PT-02 3 aggregate; PT-03A calls assert_real_close x4 +      }
{   other_bins aggregate + plancherel = 6; PT-03B 1 aggregate.                 }
{ Total per Fortran: 4+3+6+1 = 14. Match exactly.                             }

const
  GATE_PHYSICS = 1.0e-13;

var
  g_total:  Integer = 0;
  g_failed: Integer = 0;

{ -----------------------------------------------------------------------
  Assertion helpers
  ----------------------------------------------------------------------- }

procedure AssertRealClose(const tname: string;
                          actual, expected, tol: Double);
var
  err: Double;
begin
  Inc(g_total);
  err := Abs(actual - expected);
  if err > tol then
  begin
    Inc(g_failed);
    WriteLn(Format(' [FAIL] %s - err = %.3e > tol = %.3e',
                   [tname, err, tol]));
    WriteLn(Format('         actual = %.7e  expected = %.7e',
                   [actual, expected]));
  end
  else
    WriteLn(Format(' [PASS] %s - err = %.3e  (gate %.3e)',
                   [tname, err, tol]));
end;

procedure AssertRealInRange(const tname: string;
                            val, lo, hi: Double);
begin
  Inc(g_total);
  if (val >= lo) and (val <= hi) then
    WriteLn(Format(' [PASS] %s - val = %.3e  in [%.3e, %.3e]',
                   [tname, val, lo, hi]))
  else
  begin
    Inc(g_failed);
    WriteLn(Format(' [FAIL] %s - val = %.3e  NOT in [%.3e, %.3e]',
                   [tname, val, lo, hi]));
  end;
end;

{ -----------------------------------------------------------------------
  PT-DFT-01 - Fraunhofer single-slit diffraction
  N=64, slit a=16 centred at n=24..39 (0-indexed)
  x[n]=1 for n in {24..39}, x[n]=0 elsewhere
  Expected:
    |X[0]|^2 = 256   (central max)
    |X[4]|^2 = 0     (first null; a*k/N = 16*4/64 = 1 -> exact zero)
    first sidelobe power (k=5..7) in [10, 14]
    max sidelobe/peak ratio (k>=5, k<=N/2) in [0.04, 0.05]
  Gate: 1e-12
  ----------------------------------------------------------------------- }
procedure TestPT01_Fraunhofer;
const
  NLEN = 64;
  TOL_ANALYTICAL = 1.0e-12;
var
  x, big_x: TComplexArray;
  n, k: Integer;
  pwr0, pwr4, sidelobe_max, ratio_max, pwr_k: Double;
begin
  WriteLn('---------------------------------------------------------');
  WriteLn(' PT-DFT-01  Fraunhofer single-slit diffraction');

  SetLength(x, NLEN);
  for n := 0 to NLEN - 1 do
  begin
    x[n].re := 0.0;
    x[n].im := 0.0;
  end;
  { slit: 0-indexed n=24..39 }
  for n := 24 to 39 do
    x[n].re := 1.0;
  Dft(x, big_x);

  { Assertion 1: central max |X[0]|^2 = 256 }
  pwr0 := big_x[0].re * big_x[0].re + big_x[0].im * big_x[0].im;
  AssertRealClose('PT-DFT-01 central max |X[0]|^2=256',
                  pwr0, 256.0, 256.0 * TOL_ANALYTICAL);

  { Assertion 2: first null |X[4]|^2 = 0 }
  pwr4 := big_x[4].re * big_x[4].re + big_x[4].im * big_x[4].im;
  AssertRealClose('PT-DFT-01 first null |X[4]|^2=0',
                  pwr4, 0.0, TOL_ANALYTICAL);

  { Assertion 3: first sidelobe peak over k=5..7 in [10, 14] }
  sidelobe_max := 0.0;
  for k := 5 to 7 do
  begin
    pwr_k := big_x[k].re * big_x[k].re + big_x[k].im * big_x[k].im;
    if pwr_k > sidelobe_max then sidelobe_max := pwr_k;
  end;
  AssertRealInRange('PT-DFT-01 first sidelobe max power (k=5..7)',
                    sidelobe_max, 10.0, 14.0);

  { Assertion 4: max sidelobe/peak ratio over k=5..N/2 in [0.04, 0.05]
    Positive-frequency sidelobes only: k=5..N/2 (0-indexed)
    Hermitian mirrors at k>N/2 replicate same magnitudes; excluding them
    prevents the main-lobe mirror from inflating ratio_max. }
  ratio_max := 0.0;
  for k := 5 to NLEN div 2 do
  begin
    pwr_k := big_x[k].re * big_x[k].re + big_x[k].im * big_x[k].im;
    if pwr_k / pwr0 > ratio_max then ratio_max := pwr_k / pwr0;
  end;
  AssertRealInRange('PT-DFT-01 sidelobe/peak ratio (k=5..N/2)',
                    ratio_max, 0.04, 0.05);
end;

{ -----------------------------------------------------------------------
  PT-DFT-02 - Heat-equation impulse response
  N=64, impulse at n=32 (0-indexed): x[32]=1, others 0
  X[k] = exp(-pi*i*k) = (-1)^k
  Expected:
    |X[k]| = 1 for all k  (flat magnitude)
    Im(X[k]) = 0 for all k
    sign: Re(X[k]) > 0 for even k, < 0 for odd k
  Gate: 1.0e-13
  ----------------------------------------------------------------------- }
procedure TestPT02_HeatImpulse;
const
  NLEN = 64;
  TOL  = 1.0e-13;
var
  x, big_x: TComplexArray;
  n, k: Integer;
  mag_fail, im_fail, sign_fail: Integer;
begin
  WriteLn('---------------------------------------------------------');
  WriteLn(' PT-DFT-02  Heat-equation impulse response');

  SetLength(x, NLEN);
  for n := 0 to NLEN - 1 do
  begin
    x[n].re := 0.0;
    x[n].im := 0.0;
  end;
  x[32].re := 1.0;
  Dft(x, big_x);

  { Aggregate check 1: |X[k]| = 1 for all k }
  mag_fail := 0;
  for k := 0 to NLEN - 1 do
    if Abs(ComplexAbs(big_x[k]) - 1.0) > TOL then
      Inc(mag_fail);
  Inc(g_total);
  if mag_fail > 0 then
  begin
    Inc(g_failed);
    WriteLn(Format(' [FAIL] PT-DFT-02 |X[k]|=1: %d bins failed, gate %.3e',
                   [mag_fail, TOL]));
  end
  else
    WriteLn(Format(' [PASS] PT-DFT-02 |X[k]|=1 for all 64 bins  (gate %.3e)',
                   [TOL]));

  { Aggregate check 2: Im(X[k]) = 0 for all k }
  im_fail := 0;
  for k := 0 to NLEN - 1 do
    if Abs(big_x[k].im) > TOL then
      Inc(im_fail);
  Inc(g_total);
  if im_fail > 0 then
  begin
    Inc(g_failed);
    WriteLn(Format(' [FAIL] PT-DFT-02 Im(X[k])=0: %d bins failed, gate %.3e',
                   [im_fail, TOL]));
  end
  else
    WriteLn(Format(' [PASS] PT-DFT-02 Im(X[k])=0 for all 64 bins  (gate %.3e)',
                   [TOL]));

  { Aggregate check 3: sign pattern (-1)^k }
  sign_fail := 0;
  for k := 0 to NLEN - 1 do
  begin
    if (k mod 2 = 0) then
    begin
      if big_x[k].re <= 0.0 then Inc(sign_fail);
    end
    else
    begin
      if big_x[k].re >= 0.0 then Inc(sign_fail);
    end;
  end;
  Inc(g_total);
  if sign_fail > 0 then
  begin
    Inc(g_failed);
    WriteLn(Format(' [FAIL] PT-DFT-02 sign(-1)^k: %d bins with wrong sign',
                   [sign_fail]));
  end
  else
    WriteLn(' [PASS] PT-DFT-02 sign pattern (-1)^k correct for all 64 bins');
end;

{ -----------------------------------------------------------------------
  PT-DFT-03A - SHO integer frequency (no spectral leakage)
  N=64, f0=5 (integer), x[n] = cos(2*pi*5*n/64), n=0..63
  Expected:
    X[5]  = 32.0 + 0.0i
    X[59] = 32.0 + 0.0i
    all other |X[k]| < 1e-12
    Plancherel: sum|x|^2 == (1/N)*sum|X|^2
  ----------------------------------------------------------------------- }
procedure TestPT03A_SHOInteger;
const
  NLEN     = 64;
  TOL_BIN  = 1.0e-12;
var
  x, big_x: TComplexArray;
  n, k: Integer;
  pi_val, e_time, e_freq, tol_plancherel: Double;
  other_fail: Integer;
begin
  WriteLn('---------------------------------------------------------');
  WriteLn(' PT-DFT-03A  SHO integer frequency (no leakage)');

  pi_val := 4.0 * ArcTan(1.0);
  SetLength(x, NLEN);
  for n := 0 to NLEN - 1 do
  begin
    x[n].re := Cos(2.0 * pi_val * 5.0 * Double(n) / Double(NLEN));
    x[n].im := 0.0;
  end;
  Dft(x, big_x);

  { Assertion 1: X[5] real = 32 }
  AssertRealClose('PT-DFT-03A X[5] real=32',
                  big_x[5].re, 32.0, TOL_BIN);

  { Assertion 2: X[5] imag = 0 }
  AssertRealClose('PT-DFT-03A X[5] imag=0',
                  big_x[5].im, 0.0, TOL_BIN);

  { Assertion 3: X[59] real = 32 }
  AssertRealClose('PT-DFT-03A X[59] real=32',
                  big_x[59].re, 32.0, TOL_BIN);

  { Assertion 4: X[59] imag = 0 }
  AssertRealClose('PT-DFT-03A X[59] imag=0',
                  big_x[59].im, 0.0, TOL_BIN);

  { Aggregate check: all other 62 bins |X[k]| < 1e-12 }
  other_fail := 0;
  for k := 0 to NLEN - 1 do
  begin
    if (k = 5) or (k = 59) then Continue;
    if ComplexAbs(big_x[k]) >= TOL_BIN then Inc(other_fail);
  end;
  Inc(g_total);
  if other_fail > 0 then
  begin
    Inc(g_failed);
    WriteLn(Format(' [FAIL] PT-DFT-03A other 62 bins < 1e-12: %d failed, gate %.3e',
                   [other_fail, TOL_BIN]));
  end
  else
    WriteLn(Format(' [PASS] PT-DFT-03A all other 62 bins < %.3e (100%% energy in k=5,59)',
                   [TOL_BIN]));

  { Plancherel: sum|x|^2 = (1/N)*sum|X|^2
    Gate: 2*N*eps*max(E_time, E_freq), consistent with Fortran P2 property test }
  e_time := 0.0;
  e_freq := 0.0;
  for n := 0 to NLEN - 1 do
  begin
    e_time := e_time + x[n].re * x[n].re + x[n].im * x[n].im;
    e_freq := e_freq + big_x[n].re * big_x[n].re + big_x[n].im * big_x[n].im;
  end;
  e_freq := e_freq / Double(NLEN);
  tol_plancherel := 2.0 * Double(NLEN) * 2.2204460492503131e-16
                    * Max(e_time, e_freq);
  AssertRealClose('PT-DFT-03A Plancherel',
                  e_time, e_freq, tol_plancherel);
end;

{ -----------------------------------------------------------------------
  PT-DFT-03B - Cosine leakage (non-integer frequency)
  N=64, f0=5.5, x[n] = cos(2*pi*5.5*n/64), n=0..63
  Oracle: shared/golden-vectors/dft_n=64_cosine_leakage.json
  Embedded as g_re[0..63] / g_im[0..63] (0-indexed).
  Gate: 1.0e-10 absolute on power spectrum |X[k]|^2 per bin. LOCKED.
  Prints worst-error value.
  ----------------------------------------------------------------------- }
procedure TestPT03B_CosineLeakage;
const
  NLEN = 64;
  GATE = 1.0e-10;
  { Oracle Re(X[k]), k=0..63, from dft_n=64_cosine_leakage.json }
  G_RE: array[0..63] of Double = (
    1.0000000000000087,   1.0000000000000098,   1.0000000000000102,
    1.0000000000000124,   1.0000000000000184,   1.0000000000000522,
    0.9999999999999515,   0.9999999999999858,   0.9999999999999913,
    0.9999999999999947,   0.9999999999999957,   0.9999999999999973,
    0.9999999999999976,   0.9999999999999983,   0.9999999999999978,
    0.9999999999999989,   0.9999999999999989,   0.9999999999999983,
    0.9999999999999993,   0.9999999999999989,   0.9999999999999993,
    0.9999999999999996,   0.9999999999999999,   0.9999999999999993,
    0.9999999999999989,   0.9999999999999987,   0.9999999999999997,
    1.0,                  0.9999999999999989,   0.9999999999999992,
    1.0,                  0.9999999999999986,   0.9999999999999989,
    0.9999999999999996,   0.9999999999999996,   0.9999999999999991,
    0.9999999999999989,   0.9999999999999984,   0.9999999999999986,
    0.9999999999999987,   0.9999999999999989,   0.9999999999999987,
    0.9999999999999992,   0.9999999999999973,   0.9999999999999993,
    0.9999999999999986,   0.9999999999999991,   0.9999999999999987,
    0.9999999999999989,   0.9999999999999986,   0.999999999999998,
    0.9999999999999984,   0.9999999999999976,   0.999999999999996,
    0.9999999999999963,   0.999999999999994,    0.9999999999999913,
    0.9999999999999858,   0.9999999999999517,   1.0000000000000515,
    1.0000000000000184,   1.0000000000000129,   1.0000000000000102,
    1.0000000000000098
  );
  { Oracle Im(X[k]), k=0..63, from dft_n=64_cosine_leakage.json }
  G_IM: array[0..63] of Double = (
    0.0,                    0.7130795100483178,     1.5853697436903686,
    2.925910975873875,      5.785005225004534,      19.485118500994588,
    -21.157328220021725,   -7.488280072923256,      -4.694583691856731,
    -3.4612099562261216,   -2.7517675353271347,     -2.2828074140041767,
    -1.9448245682872571,   -1.6864050886960076,     -1.4801216563971011,
    -1.309950904260467,    -1.165869936412268,      -1.041265133879751,
    -0.9315802086924778,   -0.8335620731538382,     -0.7448166423388842,
    -0.6635350581901365,   -0.5883183280090254,     -0.5180611961972974,
    -0.4518729478953416,   -0.3890219461937474,     -0.3288958191432467,
    -0.27097219031070807,  -0.21479663413842331,    -0.1599656388770634,
    -0.10611305306663266,  -0.052898934013602295,    0.0,
     0.05289893401360213,   0.10611305306663277,     0.15996563887706272,
     0.21479663413842331,   0.27097219031070985,     0.3288958191432467,
     0.3890219461937465,    0.4518729478953416,      0.5180611961972981,
     0.5883183280090254,    0.6635350581901367,      0.7448166423388842,
     0.8335620731538383,    0.9315802086924784,      1.0412651338797512,
     1.165869936412268,     1.3099509042604667,      1.4801216563971007,
     1.6864050886960076,    1.9448245682872571,      2.2828074140041767,
     2.7517675353271347,    3.461209956226122,       4.694583691856731,
     7.488280072923256,     21.157328220021725,     -19.485118500994588,
    -5.785005225004534,    -2.9259109758738746,     -1.5853697436903689,
    -0.713079510048318
  );
var
  x, big_x: TComplexArray;
  n, k: Integer;
  pi_val: Double;
  oracle_pwr, actual_pwr, max_pwr_err, diff: Double;
  pwr_fail: Integer;
begin
  WriteLn('---------------------------------------------------------');
  WriteLn(' PT-DFT-03B  Cosine leakage (non-integer f0=5.5)');

  pi_val := 4.0 * ArcTan(1.0);
  SetLength(x, NLEN);
  for n := 0 to NLEN - 1 do
  begin
    x[n].re := Cos(2.0 * pi_val * 5.5 * Double(n) / Double(NLEN));
    x[n].im := 0.0;
  end;
  Dft(x, big_x);

  max_pwr_err := 0.0;
  pwr_fail    := 0;
  for k := 0 to NLEN - 1 do
  begin
    oracle_pwr := G_RE[k] * G_RE[k] + G_IM[k] * G_IM[k];
    actual_pwr := big_x[k].re * big_x[k].re + big_x[k].im * big_x[k].im;
    diff := Abs(actual_pwr - oracle_pwr);
    if diff > GATE then Inc(pwr_fail);
    if diff > max_pwr_err then max_pwr_err := diff;
  end;

  Inc(g_total);
  if pwr_fail > 0 then
  begin
    Inc(g_failed);
    WriteLn(Format(' [FAIL] PT-DFT-03B leakage: %d bins failed, max_pwr_err = %.3e > gate %.3e',
                   [pwr_fail, max_pwr_err, GATE]));
  end
  else
    WriteLn(Format(' [PASS] PT-DFT-03B leakage profile 64 bins: max_pwr_err = %.3e  (gate %.3e)',
                   [max_pwr_err, GATE]));
  WriteLn(Format(' [INFO] PT-DFT-03B worst power error: %.6e', [max_pwr_err]));
end;

{ ======================================================================= }
{ Main                                                                      }
{ ======================================================================= }
begin
  WriteLn('=========================================================');
  WriteLn(' lege-artis/fourier - DFT physics testbeds (v0.2.1 ref)');
  WriteLn('=========================================================');

  TestPT01_Fraunhofer;
  TestPT02_HeatImpulse;
  TestPT03A_SHOInteger;
  TestPT03B_CosineLeakage;

  WriteLn('=========================================================');
  WriteLn(Format(' Result: %d/14 passed', [g_total - g_failed]));
  WriteLn(Format(' total=%d  failed=%d', [g_total, g_failed]));
  WriteLn('=========================================================');
  if g_failed > 0 then Halt(1) else Halt(0);
end.
