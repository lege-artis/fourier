{ SPDX-License-Identifier: Apache-2.0 }
{ test_dft_unit.pas - Unit tests for the DFT kernel (Pascal port)              }
{ Source: ASCII-only (KB-039). Mirrors Fortran test_dft_unit.f90.              }
{ Tests: U1 pure cosine N=4, U2 DC input N=4, U3 impulse N=4,                 }
{        U4 pure cosine N=8, U5 idft(dft(x))=x N=8.                          }
{ @license Apache 2.0                                                          }

{$mode objfpc}{$H+}

program test_dft_unit;

uses
  SysUtils, Math, dft_kernel;

const
  GATE_UNIT = 1.0e-13;

var
  g_total:     Integer = 0;
  g_failed:    Integer = 0;
  g_worst_err: Double  = 0.0;

procedure AssertComplexArrayClose(const tname: string;
                                  const actual, expected: TComplexArray;
                                  tol: Double);
var
  i: Integer;
  diff: TComplex;
  err, max_err: Double;
begin
  Inc(g_total);
  if Length(actual) <> Length(expected) then
  begin
    WriteLn(Format(' [FAIL] %s - size mismatch', [tname]));
    Inc(g_failed);
    Exit;
  end;
  max_err := 0.0;
  for i := 0 to Length(actual) - 1 do
  begin
    diff.re := actual[i].re - expected[i].re;
    diff.im := actual[i].im - expected[i].im;
    err := ComplexAbs(diff);
    if err > max_err then max_err := err;
  end;
  if max_err > g_worst_err then g_worst_err := max_err;
  if max_err > tol then
  begin
    WriteLn(Format(' [FAIL] %s - max-err = %.3e > tol = %.3e',
                   [tname, max_err, tol]));
    Inc(g_failed);
  end
  else
    WriteLn(Format(' [PASS] %s - max-err = %.3e  (gate %.3e)',
                   [tname, max_err, tol]));
end;

{ U1: [1,0,-1,0] -> [0,2,0,2] }
procedure U1_PureCosineN4;
var
  x, big_x, expected: TComplexArray;
begin
  SetLength(x, 4); SetLength(expected, 4);
  x[0].re :=  1.0; x[0].im := 0.0;
  x[1].re :=  0.0; x[1].im := 0.0;
  x[2].re := -1.0; x[2].im := 0.0;
  x[3].re :=  0.0; x[3].im := 0.0;
  expected[0].re := 0.0; expected[0].im := 0.0;
  expected[1].re := 2.0; expected[1].im := 0.0;
  expected[2].re := 0.0; expected[2].im := 0.0;
  expected[3].re := 2.0; expected[3].im := 0.0;
  Dft(x, big_x);
  AssertComplexArrayClose('U1 pure cosine N=4', big_x, expected, GATE_UNIT);
end;

{ U2: [1,1,1,1] -> [4,0,0,0] }
procedure U2_DcInputN4;
var
  x, big_x, expected: TComplexArray;
begin
  SetLength(x, 4); SetLength(expected, 4);
  x[0].re := 1.0; x[0].im := 0.0;
  x[1].re := 1.0; x[1].im := 0.0;
  x[2].re := 1.0; x[2].im := 0.0;
  x[3].re := 1.0; x[3].im := 0.0;
  expected[0].re := 4.0; expected[0].im := 0.0;
  expected[1].re := 0.0; expected[1].im := 0.0;
  expected[2].re := 0.0; expected[2].im := 0.0;
  expected[3].re := 0.0; expected[3].im := 0.0;
  Dft(x, big_x);
  AssertComplexArrayClose('U2 DC input N=4', big_x, expected, GATE_UNIT);
end;

{ U3: [0,0,1,0] -> X[k]=(-1)^k for N=4 }
procedure U3_ImpulseAtCentreN4;
var
  x, big_x, expected: TComplexArray;
begin
  SetLength(x, 4); SetLength(expected, 4);
  x[0].re := 0.0; x[0].im := 0.0;
  x[1].re := 0.0; x[1].im := 0.0;
  x[2].re := 1.0; x[2].im := 0.0;
  x[3].re := 0.0; x[3].im := 0.0;
  expected[0].re :=  1.0; expected[0].im := 0.0;
  expected[1].re := -1.0; expected[1].im := 0.0;
  expected[2].re :=  1.0; expected[2].im := 0.0;
  expected[3].re := -1.0; expected[3].im := 0.0;
  Dft(x, big_x);
  AssertComplexArrayClose('U3 impulse at centre N=4', big_x, expected, GATE_UNIT);
end;

{ U4: x[n]=cos(2*pi*n/8) -> X[1]=X[7]=4, others 0 }
procedure U4_PureCosineN8;
var
  x, big_x, expected: TComplexArray;
  i: Integer;
  pi_val: Double;
begin
  pi_val := 4.0 * ArcTan(1.0);
  SetLength(x, 8); SetLength(expected, 8);
  for i := 0 to 7 do
  begin
    x[i].re := Cos(2.0 * pi_val * Double(i) / 8.0);
    x[i].im := 0.0;
    expected[i].re := 0.0;
    expected[i].im := 0.0;
  end;
  expected[1].re := 4.0;
  expected[7].re := 4.0;
  Dft(x, big_x);
  AssertComplexArrayClose('U4 pure cosine N=8', big_x, expected, GATE_UNIT);
end;

{ U5: idft(dft(x)) == x }
procedure U5_IdftRoundtripN8;
var
  x, big_x, x_back: TComplexArray;
  i: Integer;
begin
  SetLength(x, 8);
  for i := 0 to 7 do
  begin
    x[i].re := Double(i + 1) * 0.3;
    x[i].im := Double(i + 1) * 0.5 - 1.0;
  end;
  Dft(x, big_x);
  Idft(big_x, x_back);
  AssertComplexArrayClose('U5 idft(dft(x))=x N=8', x_back, x, GATE_UNIT);
end;

begin
  WriteLn('=========================================================');
  WriteLn(' lege-artis/fourier - DFT unit tests (v0.2.1 Pascal ref)');
  WriteLn('=========================================================');
  U1_PureCosineN4;
  U2_DcInputN4;
  U3_ImpulseAtCentreN4;
  U4_PureCosineN8;
  U5_IdftRoundtripN8;
  WriteLn('=========================================================');
  WriteLn(Format(' Result: %d/%d passed', [g_total - g_failed, g_total]));
  WriteLn(Format(' total=%d  failed=%d  worst-err=%.3e',
                 [g_total, g_failed, g_worst_err]));
  WriteLn('=========================================================');
  if g_failed > 0 then Halt(1) else Halt(0);
end.
