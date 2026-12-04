/* ===== Reveal cards for Programming · staged against b140 =====
   1. All 65 cards of the 16 Programming lessons (code-python-1…4, code-matlab-1…4, code-c-1…4,
      code-functions-1…4) as reveal cards (rc98, format in v98.js; code block in v138.js).
      Guess and Fill placements are indexed by lesson and card in code.md. */

/* ---------- code-python-1 · Values, types and arithmetic ---------- */
/* 0 · Terms → code, no interaction. 250.0 is an example float literal. */
rc98("code-python-1",0,{p:[
 {t:"p",x:"A **variable** is a name bound to an object. Python gets the type from the object the name refers to."},
 {t:"code",l:["F = 250.0","type(F)   # float"]},
 {t:"p",x:"An int is a whole number. A float represents a number with floating-point precision."},
 {t:"p",x:"A str holds text. A bool holds True or False."}]});

/* 1 · Rule in words → code, Fill "keeps". 7 ÷ 2 = 3.5; 2³ + 3² = 8 + 9 = 17. */
rc98("code-python-1",1,{p:[
 {t:"p",x:"In Python 3, dividing integers with a single slash [[keeps]] the fractional part and gives a float."},
 {t:"code",l:["7 / 2  # 3.5"]},
 {t:"p",x:"Use +, − and * to add, subtract and multiply. Two asterisks in a row raise a number to a power."},
 {t:"code",l:["2 ** 3 + 3 ** 2  # 17"]}]});

/* 2 · Compare pair + Guess. 7 = 2·3 + 1; floor(−7/2) = −4 and −7 = 2·(−4) + 1. */
rc98("code-python-1",2,{p:[
 {t:"p",x:"Floor division (//) rounds the quotient down to the next integer if it lies between integers. With a positive divisor, % gives the remainder left over."},
 {t:"code",l:["7 // 2  # 3","7 % 2   # 1"]},
 {t:"code",l:["-7 // 2  # -4","-7 % 2   # 1"]},
 {t:"take",x:"Use // when you need a floor, such as counting full groups of a positive size. Python rounds negative quotients down too."}],
 g:{at:2,q:"What does −7 // 2 give?",o:[
  ["−3",0,"Dropping the fractional part would move toward zero. Python floors the quotient."],
  ["−4",1,"The quotient is −3.5. Its floor is −4."]]}});

/* 3 · Worked formatting, no interaction. sigma is an example in MPa; rounding 12.34 to tenths gives 12.3. */
rc98("code-python-1",3,{p:[
 {t:"p",x:"An **f-string** inserts a value into text where the braces appear."},
 {t:"code",l:["sigma = 12.34","print(f\"σ = {sigma:.1f} MPa\")"]},
 {t:"code",lab:"Printed",l:["σ = 12.3 MPa"]},
 {t:"take",x:"The format .1f rounds the display to one digit after the decimal point. The stored value stays the same."}]});
