/* ===== Machine learning · reveal cards staged against b140 =====
   All 49 cards of the 12 Machine learning lessons as reveal cards (rc98, format in v98.js).
   Guess on 16 cards, Fill on 16, 17 with neither. Card indices follow LS, including the plain-English card. */

/* ---------- ml-learning-1 · Fitting a line ---------- */
/* 0 · Legend → formula, no interaction. */
rc98("ml-learning-1",0,{p:[
 {t:"p",x:"**Supervised learning** fits a model to examples with known answers. The model takes an input feature, or measurement, and predicts the target, or known answer."},
 {t:"vars",vars:[["x","input measurement"],["ŷ","predicted target"],["w","weight, the slope of the line"],["b","bias, the prediction at x = 0"]]},
 {t:"eq",lab:"Linear model",eq:"ŷ = w·x + b",cap:"One input feature in this model."},
 {t:"p",x:"Training adjusts the **parameters** $w$ and $b$. Settings chosen for training, such as the learning rate that controls update size, are **hyperparameters**."}]});

/* 1 · Rule in words → formula, Fill "average". */
rc98("ml-learning-1",1,{p:[
 {t:"p",x:"A **loss** measures prediction mistakes. Let $e$ be the error on one example, $ŷ$ its prediction and $y$ its known target."},
 {t:"eq",lab:"Signed error",eq:"e = ŷ − y",cap:"Compare prediction and target for the same example."},
 {t:"p",x:"For **mean squared error**, square each error first, then take the [[average]] of those squares."},
 {t:"p",x:"Add the squared errors and divide by the number of examples. Training chooses the line with the smallest mean squared error on the training data."}]});

/* 2 · Compare pair, Guess. (−1)² = 1, (−10)² = 100 and 100/1 = 100. */
rc98("ml-learning-1",2,{p:[
 {t:"p",x:"Squaring turns any nonzero error into a positive contribution, so misses above and below the target cannot cancel."},
 [{t:"pc",l:"Small miss",c:"Signed error of −1",v:"1"},
  {t:"pc",l:"Large miss",c:"Signed error of −10",v:"100",warn:1}],
 {t:"take",x:"A tenfold increase in error size gives a hundredfold increase in its squared contribution. An outlier, or unusually distant point, can pull the fitted line toward itself."}],
 g:{at:1,q:"How much does the squared contribution grow if the error goes from −1 to −10?",o:[
  ["10 times",0,"That is the growth in the error's size. The loss squares that factor."],
  ["100 times",1,"The original square is 1 and the new square is 100."],
  ["1,000 times",0,"That would cube the growth factor. The loss squares it."]]}});

/* 3 · Worked example, no interaction. 2·3 + 1 = 7; 7 − 8 = −1; (−1)² = 1. */
rc98("ml-learning-1",3,{p:[
 {t:"giv",rows:[["w","2","weight"],["b","1","bias"],["x","3","input"],["y","8","target"]]},
 {t:"step",f:"ŷ = 2·3 + 1",v:"7",u:""},
 {t:"step",f:"e = 7 − 8",v:"−1",u:""},
 {t:"step",f:"e^2 = (−1)^2",v:"1",u:"",fin:1}]});

