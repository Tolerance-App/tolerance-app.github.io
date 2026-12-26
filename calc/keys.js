/* calc/keys.js — Field calc keypad as data (b363, b364). 6 columns × 6 rows; ⌫ and = span two columns.
   role: digit | op | fn | second | eq | del. second/secondLabel only on the keys with a 2nd function.
   b364 (Seth, from the phone): every key with a 2nd face sits in the top-left block (rows 1–4, columns 1–2, plus the
   top row and ( ) ); trig 2nd labels are s⁻¹ c⁻¹ t⁻¹ (they still type sin⁻¹( …); ( and ) carry ← and →.
   Ids are the ones CalcCore's press() takes (docs/FIELD_CALC_API.md). */
(function (root) {
"use strict";
const k = (id, label, role, extra) => Object.assign({ id, label, role, span: 1 }, extra || {});
const s2 = (second, secondLabel) => ({ second, secondLabel });

const CalcKeys = {
  rows: [
    [k("second", "2nd", "second"), k("sin", "sin", "fn", s2("asin", "s⁻¹")), k("cos", "cos", "fn", s2("acos", "c⁻¹")),
      k("tan", "tan", "fn", s2("atan", "t⁻¹")), k("del", "⌫", "del", { span: 2 })],
    [k("sq", "x²", "fn", s2("cube", "x³")), k("sqrt", "√", "fn", s2("cbrt", "∛")), k("lp", "(", "fn", s2("left", "←")),
      k("rp", ")", "fn", s2("right", "→")), k("pow", "^", "op"), k("div", "÷", "op")],
    [k("ln", "ln", "fn", s2("exp", "eˣ")), k("log", "log", "fn", s2("p10", "10ˣ")), k("d7", "7", "digit"), k("d8", "8", "digit"),
      k("d9", "9", "digit"), k("mul", "×", "op")],
    [k("ee", "EE", "fn", s2("fact", "x!")), k("pct", "%", "fn", s2("abs", "|x|")), k("d4", "4", "digit"), k("d5", "5", "digit"),
      k("d6", "6", "digit"), k("sub", "−", "op")],
    [k("pi", "π", "fn"), k("e", "e", "fn"), k("d1", "1", "digit"), k("d2", "2", "digit"), k("d3", "3", "digit"), k("add", "+", "op")],
    [k("ans", "Ans", "fn"), k("inv", "x⁻¹", "fn"), k("d0", "0", "digit"), k("dot", ".", "digit"), k("eq", "=", "eq", { span: 2 })]
  ],
  // bottom bar of the Units tab
  unitsBar: [k("clearUnits", "Clear units", "fn"), k("del", "⌫", "del"), k("eq", "=", "eq")],
  // Graph (b364): the Ans key types x instead
  graphSwap: { ans: k("x", "x", "fn") }
};
CalcKeys.all = CalcKeys.rows.flat();
CalcKeys.byId = Object.fromEntries(CalcKeys.all.map(x => [x.id, x]));

if (typeof module !== "undefined") module.exports = CalcKeys;
if (root) root.CalcKeys = CalcKeys;
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : null);
