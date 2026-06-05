{ SPDX-License-Identifier: Apache-2.0 }
{ test_dft_property.pas - Property tests P1-P4, P7, P8 (Pascal port)          }
{ Source: ASCII-only (KB-039). Mirrors Fortran test_dft_property.f90.          }
{ Gate: 1.0e-13. P2/P3 use scaled gates. P8 scaled ~9.1e-13 empirical.        }
{ @license Apache 2.0                                                           }

{$mode objfpc}{$H+}

program test_dft_property;

uses
  SysUtils, Math, dft_kernel;

const
  EPS = 2.2204460492503131e-16;

var
  g_total:     Integer = 0;
  g_failed:    Integer = 0;
  g_worst_err: Double  = 0.0;

procedure AssertCAC(const tname: string; const actual, expected: TComplexArray; tol: Double);
var i: Integer; diff: TComplex; err, mx: Double;
begin
  Inc(g_total);
  if Length(actual) <> Length(expected) then
  begin WriteLn(Format(' [FAIL] %s - size mismatch',[tname])); Inc(g_failed); Exit; end;
  mx := 0.0;
  for i := 0 to Length(actual)-1 do
  begin
    diff.re := actual[i].re - expected[i].re; diff.im := actual[i].im - expected[i].im;
    err := ComplexAbs(diff); if err > mx then mx := err;
  end;
  if mx > g_worst_err then g_worst_err := mx;
  if mx > tol then
  begin WriteLn(Format(' [FAIL] %s - max-err=%.3e > tol=%.3e',[tname,mx,tol])); Inc(g_failed); end
  else WriteLn(Format(' [PASS] %s - max-err=%.3e  (gate %.3e)',[tname,mx,tol]));
end;

procedure AssertCC(const tname: string; const actual, expected: TComplex; tol: Double);
var diff: TComplex; err: Double;
begin
  Inc(g_total);
  diff.re := actual.re-expected.re; diff.im := actual.im-expected.im;
  err := ComplexAbs(diff); if err > g_worst_err then g_worst_err := err;
  if err > tol then
  begin WriteLn(Format(' [FAIL] %s - err=%.3e > tol=%.3e',[tname,err,tol])); Inc(g_failed); end
  else WriteLn(Format(' [PASS] %s - err=%.3e  (gate %.3e)',[tname,err,tol]));
end;

procedure AssertRC(const tname: string; actual, expected, tol: Double);
var err: Double;
begin
  Inc(g_total); err := Abs(actual-expected);
  if err > g_worst_err then g_worst_err := err;
  if err > tol then
  begin
    WriteLn(Format(' [FAIL] %s - err=%.3e > tol=%.3e',[tname,err,tol]));
    WriteLn(Format('         actual=%.7e  expected=%.7e',[actual,expected]));
    Inc(g_failed);
  end
  else WriteLn(Format(' [PASS] %s - err=%.3e  (gate %.3e)',[tname,err,tol]));
end;

procedure P1_Linearity;
const NLEN=8; TOL=1.0e-13;
var x,y,z,big_x,big_y,big_z,rhs: TComplexArray; alpha,beta: TComplex; i: Integer;
begin
  SetLength(x,NLEN); SetLength(y,NLEN); SetLength(z,NLEN); SetLength(rhs,NLEN);
  alpha.re:=2.5; alpha.im:=-0.3; beta.re:=-1.0; beta.im:=1.2;
  for i:=0 to NLEN-1 do
  begin
    x[i].re:=Double(i+1); x[i].im:=2.0*Double(i+1);
    y[i].re:=3.0*Double(i+1)-1.0; y[i].im:=-Double(i+1);
  end;
  for i:=0 to NLEN-1 do
    z[i]:=ComplexAdd(ComplexMul(alpha,x[i]),ComplexMul(beta,y[i]));
  Dft(z,big_z); Dft(x,big_x); Dft(y,big_y);
  for i:=0 to NLEN-1 do
    rhs[i]:=ComplexAdd(ComplexMul(alpha,big_x[i]),ComplexMul(beta,big_y[i]));
  AssertCAC('test_p1_linearity (N=8)',big_z,rhs,TOL);
end;

procedure P2_Plancherel;
const NLEN=16;
var x,big_x: TComplexArray; e_time,e_freq,tol_s: Double; i: Integer;
begin
  SetLength(x,NLEN);
  for i:=0 to NLEN-1 do begin x[i].re:=0.7*Double(i+1); x[i].im:=0.5*Double(i+1)-2.0; end;
  Dft(x,big_x);
  e_time:=0.0; e_freq:=0.0;
  for i:=0 to NLEN-1 do
  begin
    e_time:=e_time+x[i].re*x[i].re+x[i].im*x[i].im;
    e_freq:=e_freq+big_x[i].re*big_x[i].re+big_x[i].im*big_x[i].im;
  end;
  e_freq:=e_freq/Double(NLEN);
  tol_s:=2.0*Double(NLEN)*EPS*Max(e_time,e_freq);
  AssertRC('test_p2_plancherel (N=16)',e_time,e_freq,tol_s);
end;

procedure P3_DcBin;
const NLEN=8;
var x,big_x: TComplexArray; dc_sum: TComplex; tol: Double; i: Integer;
begin
  SetLength(x,NLEN);
  for i:=0 to NLEN-1 do begin x[i].re:=Double(i+1); x[i].im:=0.3*Double(i+1); end;
  Dft(x,big_x);
  dc_sum.re:=0.0; dc_sum.im:=0.0;
  for i:=0 to NLEN-1 do begin dc_sum.re:=dc_sum.re+x[i].re; dc_sum.im:=dc_sum.im+x[i].im; end;
  tol:=Max(Double(NLEN)*EPS*Max(ComplexAbs(dc_sum),1.0),1.0e-13);
  AssertCC('test_p3_dc_bin (N=8)',big_x[0],dc_sum,tol);
end;

procedure P4_Hermitian;
const NLEN=8; TOL=1.0e-13;
var x,big_x,actual_s,exp_s: TComplexArray; i: Integer;
begin
  SetLength(x,NLEN);
  for i:=0 to NLEN-1 do begin x[i].re:=0.5*Double(i+1)-1.5; x[i].im:=0.0; end;
  Dft(x,big_x);
  SetLength(actual_s,NLEN-1); SetLength(exp_s,NLEN-1);
  for i:=1 to NLEN-1 do
  begin
    actual_s[i-1]:=big_x[i];
    exp_s[i-1].re:=big_x[NLEN-i].re; exp_s[i-1].im:=-big_x[NLEN-i].im;
  end;
  AssertCAC('test_p4_hermitian (N=8,k=1..7)',actual_s,exp_s,TOL);
end;

procedure P7_TimeShift;
const NLEN=8; M_SHIFT=3; TOL=1.0e-13;
var x,y,big_x,big_y,y_exp: TComplexArray; pi_val,omega_k: Double; i,k: Integer;
begin
  pi_val:=4.0*ArcTan(1.0);
  SetLength(x,NLEN); SetLength(y,NLEN); SetLength(y_exp,NLEN);
  for i:=0 to NLEN-1 do begin x[i].re:=0.4*Double(i+1); x[i].im:=0.7*Double(i+1)-1.0; end;
  for i:=0 to NLEN-1 do y[i]:=x[(i-M_SHIFT+NLEN) mod NLEN];
  Dft(x,big_x); Dft(y,big_y);
  for k:=0 to NLEN-1 do
  begin
    omega_k:=-2.0*pi_val*Double(k*M_SHIFT)/Double(NLEN);
    y_exp[k]:=ComplexMul(big_x[k],ComplexFromPolar(1.0,omega_k));
  end;
  AssertCAC('test_p7_time_shift (N=8,m=3)',big_y,y_exp,TOL);
end;

procedure P8_Convolution;
const NLEN=8;
var x,h,z,big_x,big_h,big_z,rhs: TComplexArray;
    x_norm,h_norm,tol_s: Double; i,mm: Integer;
begin
  SetLength(x,NLEN); SetLength(h,NLEN); SetLength(z,NLEN); SetLength(rhs,NLEN);
  for i:=0 to NLEN-1 do begin x[i].re:=Double(i+1); x[i].im:=0.0; end;
  h[0].re:=0.5; h[1].re:=1.0; h[2].re:=1.5; h[3].re:=2.0;
  h[4].re:=1.5; h[5].re:=1.0; h[6].re:=0.5; h[7].re:=0.0;
  for i:=0 to NLEN-1 do h[i].im:=0.0;
  for i:=0 to NLEN-1 do
  begin
    z[i].re:=0.0; z[i].im:=0.0;
    for mm:=0 to NLEN-1 do
      z[i]:=ComplexAdd(z[i],ComplexMul(x[mm],h[(i-mm+NLEN) mod NLEN]));
  end;
  Dft(z,big_z); Dft(x,big_x); Dft(h,big_h);
  for i:=0 to NLEN-1 do rhs[i]:=ComplexMul(big_x[i],big_h[i]);
  x_norm:=0.0; h_norm:=0.0;
  for i:=0 to NLEN-1 do
  begin
    if ComplexAbs(x[i])>x_norm then x_norm:=ComplexAbs(x[i]);
    if ComplexAbs(h[i])>h_norm then h_norm:=ComplexAbs(h[i]);
  end;
  tol_s:=4.0*Double(NLEN)*Double(NLEN)*EPS*x_norm*h_norm;
  tol_s:=Max(tol_s,1.0e-13);
  AssertCAC('test_p8_convolution (N=8)',big_z,rhs,tol_s);
end;

begin
  WriteLn('=========================================================');
  WriteLn(' lege-artis/fourier - DFT property tests (v0.2.1 Pascal)');
  WriteLn('=========================================================');
  P1_Linearity; P2_Plancherel; P3_DcBin;
  P4_Hermitian; P7_TimeShift; P8_Convolution;
  WriteLn('=========================================================');
  WriteLn(Format(' Result: %d/%d passed',[g_total-g_failed,g_total]));
  WriteLn(Format(' total=%d  failed=%d  worst-err=%.3e',
                 [g_total,g_failed,g_worst_err]));
  WriteLn('=========================================================');
  if g_failed > 0 then Halt(1) else Halt(0);
end.
