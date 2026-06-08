{$mode objfpc}{$H+}
{ SPDX-License-Identifier: Apache-2.0 }
{ test_dft_golden.pas - Golden-vector verification for lege-artis/fourier     }
{ Reads 6 JSON files from shared/golden-vectors/ and verifies Dft() output.  }
{ Gate: Option G (Higham s4.2): |got-exp|/max(|exp|,1) <= 1e-13*sqrt(N).    }
{ 812 total element checks. Source: ASCII-only (KB-039). @license Apache 2.0 }

program test_dft_golden;

uses
  SysUtils, Math, Classes, fpjson, jsonparser, dft_kernel;

var
  g_pass_total: Integer = 0;
  g_fail_total: Integer = 0;

{ Build path to shared/golden-vectors/<fname>. Exe runs from build/. }
function GoldenPath(const fname: string): string;
begin
  Result := ExtractFilePath(ParamStr(0))
          + '..' + PathDelim + '..' + PathDelim + '..' + PathDelim
          + 'shared' + PathDelim + 'golden-vectors' + PathDelim
          + fname;
end;

{ Option G assertion: metric = |got-exp| / max(|exp|, 1.0) }
procedure CheckElement(const lname: string;
                       got_re, got_im, exp_re, exp_im, gate: Double;
                       var pass_c, fail_c: Integer;
                       var worst: Double);
var
  diff, exp_abs, metric: Double;
begin
  diff    := Sqrt(Sqr(got_re - exp_re) + Sqr(got_im - exp_im));
  exp_abs := Sqrt(Sqr(exp_re) + Sqr(exp_im));
  metric  := diff / Max(exp_abs, 1.0);
  if metric > worst then worst := metric;
  if metric <= gate then
    Inc(pass_c)
  else
  begin
    Inc(fail_c);
    WriteLn(Format('  FAIL  %s  metric=%.3e  gate=%.3e', [lname, metric, gate]));
  end;
end;

{ Run all test cases from one golden JSON file. }
procedure RunGoldenFile(const fname: string);
var
  path:           string;
  fs:             TFileStream;
  jd:             TJSONData;
  jo:             TJSONObject;
  jtc:            TJSONObject;
  jcase:          TJSONObject;
  jin, jout:      TJSONArray;
  jpair:          TJSONArray;
  ci, k:          Integer;
  nlen:           Integer;
  x, big_x:       TComplexArray;
  gate:           Double;
  pass_f, fail_f: Integer;
  worst:          Double;
  case_name:      string;
begin
  path := GoldenPath(fname);
  WriteLn;
  WriteLn(Format('  File: %s', [fname]));

  if not FileExists(path) then
  begin
    WriteLn(Format('  FATAL: file not found: %s', [path]));
    Inc(g_fail_total);
    Exit;
  end;

  fs := TFileStream.Create(path, fmOpenRead or fmShareDenyWrite);
  try
    jd := GetJSON(fs);
  finally
    fs.Free;
  end;

  pass_f := 0;
  fail_f := 0;
  worst  := 0.0;

  try
    jo   := TJSONObject(jd);
    nlen := jo.Integers['N'];
    gate := 1.0e-13 * Sqrt(Double(nlen));

    { test_cases: object where each key is a case name }
    jtc := TJSONObject(jo.Elements['test_cases']);
    SetLength(x,     nlen);
    SetLength(big_x, nlen);

    for ci := 0 to jtc.Count - 1 do
    begin
      case_name := jtc.Names[ci];
      jcase     := TJSONObject(jtc.Items[ci]);

      { input: array of [re, im] pairs }
      jin := TJSONArray(jcase.Elements['input']);
      for k := 0 to nlen - 1 do
      begin
        jpair   := TJSONArray(jin.Items[k]);
        x[k].re := jpair.Floats[0];
        x[k].im := jpair.Floats[1];
      end;

      { run DFT }
      Dft(x, big_x);

      { compare against output: array of [re, im] pairs }
      jout := TJSONArray(jcase.Elements['output']);
      for k := 0 to nlen - 1 do
      begin
        jpair := TJSONArray(jout.Items[k]);
        CheckElement(
          Format('%s[%d]', [case_name, k]),
          big_x[k].re, big_x[k].im,
          jpair.Floats[0], jpair.Floats[1],
          gate, pass_f, fail_f, worst);
      end;
    end;

    WriteLn(Format('  N=%-3d  cases=%d  checks=%d  pass=%d  fail=%d  worst=%.3e  gate=%.3e',
      [nlen, jtc.Count, pass_f + fail_f, pass_f, fail_f, worst, gate]));

  finally
    jd.Free;
  end;

  Inc(g_pass_total, pass_f);
  Inc(g_fail_total, fail_f);
end;

begin
  WriteLn('=========================================================');
  WriteLn(' lege-artis/fourier - DFT golden-vector tests (Pascal)  ');
  WriteLn('=========================================================');

  RunGoldenFile('dft_n=2.json');
  RunGoldenFile('dft_n=4.json');
  RunGoldenFile('dft_n=8.json');
  RunGoldenFile('dft_n=16.json');
  RunGoldenFile('dft_n=64.json');
  RunGoldenFile('dft_n=64_cosine_leakage.json');

  WriteLn;
  WriteLn('=========================================================');
  WriteLn(Format(' Golden total: pass=%d  fail=%d  total=%d',
    [g_pass_total, g_fail_total, g_pass_total + g_fail_total]));
  if g_fail_total = 0 then
    WriteLn(' All golden checks PASSED.')
  else
    WriteLn(' FAILED.');
  WriteLn('=========================================================');

  if g_fail_total > 0 then
    Halt(1);
end.
