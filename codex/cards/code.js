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

/* ---------- code-python-2 · Lists and loops ---------- */
/* 0 · Definition → code, no interaction. Loads are sample values; position 0 is 120 N, positions −1 and −2 hold 95 and 340 N. */
rc98("code-python-2",0,{p:[
 {t:"p",x:"A **list** keeps its items in order. An **index** selects one position, starting at zero."},
 {t:"code",l:["loads = [120, 340, 95]  # N","loads[0]   # 120","loads[-1]  # 95","loads[-2]  # 340"]},
 {t:"take",x:"Negative indices count from the end. Start with −1 for the last item."}]});

/* 1 · Process chain → code, no interaction. range(3) yields 0, 1, 2. */
rc98("code-python-2",1,{p:[
 {t:"p",x:"A for loop visits items in order. The indented lines run once for each item."},
 {t:"code",l:["for load in loads:","    print(load)"]},
 {t:"p",x:"To run a loop a set number of times, range(n) supplies n indices in order, starting at zero."},
 {t:"code",l:["for i in range(3):","    print(i)  # 0, 1, then 2"]}]});

/* 2 · Rule in words → code, Fill "stops before". range(1,5) ends at 4; indices 0 and 1 give [120, 340]. */
rc98("code-python-2",2,{p:[
 {t:"p",x:"A **slice** selects a section of a list. As with a range, selection starts at the first bound and [[stops before]] the second."},
 {t:"code",l:["list(range(1, 5))  # [1, 2, 3, 4]","loads[0:2]         # [120, 340]"]},
 {t:"take",x:"An off-by-one bug is a mistake in where you start or stop. Check the last index you actually want to include."}]});

/* 3 · Worked example + Guess. 0 + 120 + 340 + 95 = 555 N. */
rc98("code-python-2",3,{p:[
 {t:"p",x:"To sum the loads, start from zero and add one load on each pass. Keep the same running total across passes."},
 {t:"code",l:["total = 0","for load in loads:","    total += load","print(total)  # 555 N"]},
 {t:"take",x:"Print after the loop for one final total. The built-in sum(loads) gives the same result."}],
 g:{at:1,q:"When should you print to see only the final total?",o:[
  ["After the loop",1,"Then every load has been added, and the print runs once."],
  ["Inside the loop",0,"That prints a running total each time a load is added."]]}});
