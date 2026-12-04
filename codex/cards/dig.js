/* ===== Digital hardware (dig): reveal cards staged against b140 =====
   1. All 58 cards of the 9 Digital hardware lessons as reveal cards (rc98, format in v98.js; style catalogue in
      docs/LEARNING_DESIGN.md). Cards only: `cards`, `qs`, lesson ids and question order are unchanged.
      Guess on 19 cards, Fill on 19, 20 with neither. See dig.md for the card indices. */

/* ---------- adc-what · What an ADC does ---------- */
/* 0 · Process chain, no interaction. */
rc98("adc-what",0,{p:[
 {t:"p",x:"An **analog-to-digital converter** (ADC) measures a voltage and sends a number a computer can read."},
 {t:"chain",items:["Input voltage","ADC","Digital number"],hl:1},
 {t:"p",x:"The voltage can change smoothly. The number can take only the values the converter supports."}]});

/* 1 · Plain text, Fill "within". */
rc98("adc-what",1,{p:[
 {t:"p",x:"An ADC takes a **sample** by measuring the voltage at a particular instant."},
 {t:"p",x:"Voltages [[within]] the same range between code boundaries map to the same whole number, called a **code**."},
 {t:"take",x:"Cross a code boundary and the reported number changes."}]});

/* 2 · Legend → formula, Guess (codes double). One bit has 2 states, so 2^(N+1)/2^N = 2; 2^12 = 4096 and 4096 − 1 = 4095. */
rc98("adc-what",2,{p:[
 {t:"p",x:"An ADC's **resolution** is its number of bits, $N$. Each bit can be off or on, represented by $0$ or $1$."},
 {t:"eq",lab:"Number of codes",eq:"2^N",cap:"each bit can take either value"},
 {t:"pc",l:"12-bit ADC",c:"codes run from 0 to 4095",v:"4096 codes"}],
 g:{at:1,q:"Add one bit. How does the number of possible codes change?",o:[
  ["It doubles",1,"Each old bit pattern now has two versions, one for each state of the new bit."],
  ["It rises by one",0,"That treats a bit as a code. The new bit has two states for every old code."]]}});

/* 3 · Formula → worked steps, no interaction. 2^12 = 4096; 3.3 V / 4096 = 0.8057 mV. */
rc98("adc-what",3,{p:[
 {t:"p",x:"The **reference voltage** $V_{ref}$ sets the upper end, or **full scale**, in this example."},
 {t:"vars",vars:[["Δ","one step in voltage, called one LSB"],["N","resolution in bits"]]},
 {t:"eq",lab:"Step size",eq:"Δ = V_{ref} / 2^N",cap:"ideal ADC spanning 0 V to the reference"},
 [{t:"p",x:"A 12-bit ADC on a 3.3 V reference has 4096 equal steps."},
  {t:"step",f:"Δ = 3.3 V / 4096",v:"0.806",u:"mV",fin:1}]]});

/* 4 · Plain text, Guess (nearby voltages can straddle a boundary). Ideal uniform bins have width Δ. */
rc98("adc-what",4,{p:[
 {t:"p",x:"An ADC divides a continuous range of voltages into codes. Each code covers an interval one LSB wide in the ideal model."},
 {t:"p",x:"Even a change smaller than one LSB **can** change the code if the voltages straddle a boundary."},
 {t:"take",x:"A code tells you the interval the voltage landed in. You need more information to tell where inside it."}],
 g:{at:1,q:"Two voltages differ by less than one LSB. What can the ADC report?",o:[
  ["They can give different codes",1,"One voltage can be just below a code boundary and the other just above it."],
  ["They must give the same code",0,"They give the same code if they land in the same interval. They can also straddle its edge."]]}});

/* 5 · Workplace terms, Fill "at the top". 2^12 − 1 = 4095. */
rc98("adc-what",5,{p:[
 {t:"p",x:"“What's the LSB?” asks how much voltage one code step represents. LSB stands for **least significant bit**."},
 {t:"p",x:"“We're railed at full scale” means readings are stuck [[at the top]] of the range."},
 {t:"take",x:"For a 12-bit ADC that's code 4095. Check for an input near full scale or beyond it."}]});
