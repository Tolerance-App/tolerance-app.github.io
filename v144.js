/* ===== v144 (2026-12-04): Codex content: Machine learning, fixes for Machine learning =====
   Staged by Codex (codex/README.md), reviewed by a second Codex pass, shipped by Claude with tools/ship_codex.py.
   Cards only add rc98 entries; fixes edit questions in place (ids and question order unchanged).
   Reports: origin/codex-cards-ml:codex/cards/ml.md */
try{FB.ver="b144"}catch(e){}

/* ======== cards · ml (from origin/codex-cards-ml, d2070aa) ======== */
/* ===== Machine learning · reveal cards staged against b140 =====
   All 49 cards of the 12 Machine learning lessons as reveal cards (rc98, format in v98.js).
   Guess on 16 cards, Fill on 16, 17 with neither. Card indices follow LS, including the plain-English card. */

/* ---------- ml-learning-1 · Fitting a line ---------- */
/* 0 · Legend → formula, no interaction. */
rc98("ml-learning-1",0,{p:[
 {t:"p",x:"In **supervised learning**, a model learns from examples with known answers. It uses an input feature, such as a measurement, to predict the target, or answer."},
 {t:"vars",vars:[["x","input measurement"],["ŷ","predicted target"],["w","weight, the slope of the line"],["b","bias, the prediction at x = 0"]]},
 {t:"eq",lab:"Linear model",eq:"ŷ = w·x + b",cap:"One input feature. Keep the weight and bias fixed for a prediction."},
 {t:"p",x:"Training adjusts the **parameters** $w$ and $b$. Settings chosen separately, such as the learning rate that scales each update, are **hyperparameters**."}]});

/* 1 · Rule in words → formula, Fill "average". */
rc98("ml-learning-1",1,{p:[
 {t:"p",x:"A **loss** measures prediction mistakes. Let $e$ be the error on one example, $ŷ$ its prediction and $y$ its known target."},
 {t:"eq",lab:"Signed error",eq:"e = ŷ − y",cap:"Compare prediction and target for the same example."},
 {t:"p",x:"Square each error first, then take the [[average]] of those squares."},
 {t:"p",x:"Add the squared errors and divide by the number of examples. This is **mean squared error**. Least-squares training minimizes it on the training data."}]});

/* 2 · Compare pair, Guess. (−1)² = 1, (−10)² = 100 and 100/1 = 100. */
rc98("ml-learning-1",2,{p:[
 {t:"p",x:"Squaring turns any nonzero error into a positive contribution, so misses above and below the target cannot cancel."},
 [{t:"pc",l:"Small miss",c:"Signed error of −1",v:"1"},
  {t:"pc",l:"Large miss",c:"Signed error of −10",v:"100",warn:1}],
 {t:"take",x:"With the same number of examples, a tenfold larger miss contributes a hundred times as much to the mean squared error. An unusually large miss can pull the fitted line toward that point."}],
 g:{at:1,q:"How many times as large is the squared contribution when the error goes from −1 to −10?",o:[
  ["10 times",0,"That is the growth in the error's size. The loss squares that factor."],
  ["100 times",1,"The original square is 1 and the new square is 100."],
  ["1,000 times",0,"That would cube the growth factor. The loss squares it."]]}});

/* 3 · Worked example, no interaction. 2·3 + 1 = 7; 7 − 8 = −1; (−1)² = 1. */
rc98("ml-learning-1",3,{p:[
 {t:"giv",rows:[["w","2","weight"],["b","1","bias"],["x","3","input"],["y","8","target"]]},
 {t:"step",f:"ŷ = 2·3 + 1",v:"7",u:""},
 {t:"step",f:"e = 7 − 8",v:"−1",u:""},
 {t:"step",f:"e^2 = (−1)^2",v:"1",u:"",fin:1}]});

/* ---------- ml-learning-2 · Gradient descent ---------- */
/* 0 · Legend → formula, no interaction. */
rc98("ml-learning-2",0,{p:[
 {t:"p",x:"**Gradient descent** adjusts a model parameter by following the local downhill direction of its loss."},
 {t:"vars",vars:[["w","weight being adjusted"],["L","loss being minimized"],["dL/dw","slope of loss at the current weight"],["η","positive learning rate, which scales each step"]]},
 {t:"eq",lab:"Update the weight",eq:"w ← w − η·dL/dw",cap:"One weight and a differentiable loss. The arrow replaces the old weight."}]});

/* 1 · Rule in words, Fill "smaller". */
rc98("ml-learning-2",1,{p:[
 {t:"p",x:"The gradient points uphill. Subtracting the slope sends the step in the local downhill direction."},
 {t:"p",x:"With the learning rate fixed, flatter parts of the loss give [[smaller]] steps."},
 {t:"p",x:"The slope approaches zero near a smooth minimum. On a plateau, a nearly flat region farther away, the small slope can also slow training."}]});

/* 2 · Rule in words → formula, Guess. For L = (w − a)², e′ = (w − 2η(w − a)) − a = (1 − 2η)e. For η = 0.5, 1 and 1.2 the factors are 0, −1 and −1.4. */
rc98("ml-learning-2",2,{p:[
 {t:"p",x:"Start away from the bottom of a squared-distance loss. Hold the learning rate fixed."},
 {t:"take",x:"The overshoots get bigger. Moving farther from the minimum each step is called **diverging**."},
 {t:"p",x:"Let $e$ and $e_{new}$ be signed distances from the minimum before and after a step."},
 {t:"eq",eq:"e_{new} = (1 − 2η)e",cap:"Squared distance with coefficient one. Fixed $η$."},
 {t:"p",x:"A negative factor flips sides. Its absolute value sets whether distance shrinks (below 1), stays fixed (1) or grows (above 1)."}],
 g:{at:1,q:"One step crosses the bottom and ends farther away. At the same rate, what happens to the next overshoots on this bowl?",o:[
  ["Overshoots get smaller",0,"The rate and bowl set the same factor for every step. Shrinking would require that factor to have size below one."],
  ["Overshoots get bigger",1,"The first step increased the distance. The same growth factor applies to the next step."]]}});

/* 3 · Worked example, no interaction. d(w − 3)²/dw = 2(w − 3); g₀ = −6; w₁ = 0.600; g₁ = −4.8; w₂ = 1.080. */
rc98("ml-learning-2",3,{p:[
 [{t:"eq",eq:"L = (w − 3)^2",cap:"Start at $w = 0$ and hold $η = 0.1$."},
  {t:"eq",eq:"dL/dw = 2(w − 3)",cap:"Slope at the current $w$."}],
 {t:"step",f:"2(0 − 3)",v:"−6",u:""},
 {t:"step",f:"0 − 0.1·(−6)",v:"0.600",u:""},
 {t:"step",f:"2(0.600 − 3)",v:"−4.80",u:""},
 {t:"step",f:"0.600 + 0.480",v:"1.080",u:"",fin:1}]});

/* ---------- ml-learning-3 · Overfitting and validation ---------- */
/* 0 · Definition → compare pair, no interaction. */
rc98("ml-learning-3",0,{p:[
 {t:"p",x:"**Generalization** means predicting well on new examples from the intended use setting."},
 {t:"p",x:"A model can learn accidental details of its training examples, such as random noise in the measurements."},
 {t:"take",x:"Fitting those accidental details is **overfitting**. One sign is low training error and high error on new examples from the same setting."}]});

/* 1 · Rule in words → process chain, Fill "lowest". Five equal folds give 1000/5 = 200 validation examples and 1000 − 200 = 800 training examples per fit. */
rc98("ml-learning-3",1,{p:[
 {t:"p",x:"Fit model parameters on the training data. Set aside **validation data** to estimate how candidates do on unseen examples."},
 {t:"p",x:"When comparing the same error measure, favor the candidate with the [[lowest]] validation error."},
 {t:"p",x:"In **cross-validation**, take turns holding out each group, or fold. With five folds, fit on four, score on the fifth, then average the five scores."},
 {t:"p",x:"With 1,000 examples in equal folds, each fit uses 800 examples and validates on 200."},
 {t:"p",x:"When the score measures error, choose the smallest average across folds."}]});

/* 2 · Compare pair, Fill "more flexible". */
rc98("ml-learning-3",2,{p:[
 {t:"p",x:"A model that is too rigid to capture the pattern has **high bias**. It can **underfit**, giving high error on both training and validation data."},
 {t:"p",x:"If the model is too rigid, try a [[more flexible]] model or more informative inputs."},
 {t:"p",x:"Flexible models can chase noise. **High variance** means predictions change a lot with the training sample. **Regularization** limits how freely a model can fit."},
 {t:"p",x:"A **polynomial** combines powers of the input. Allowing a higher power, or degree, keeps all simpler fits available. The best training error can fall or stay flat."},
 {t:"p",x:"Validation error can rise when added flexibility mainly fits noise."}]});

/* 3 · Process chain, Guess. */
rc98("ml-learning-3",3,{p:[
 {t:"p",x:"**Data leakage** occurs when the fitting process sees information meant to be held out. Preprocessing prepares inputs before training. One example is centering a feature, or input measurement, using a learned mean."},
 {t:"take",x:"Learn the mean from the training rows alone. To center a feature, subtract that mean from both training and validation values."},
 {t:"p",x:"Keep duplicates together when splitting. Reserve a final test set for evaluation after all model choices are fixed."}],
 g:{at:1,q:"Which rows should determine the mean used to center a feature?",o:[
  ["Training rows only",1,"The mean is part of the fitted transformation. Validation rows must stay out of that fit."],
  ["Validation rows only",0,"This would tune the transformation to the held-out examples."],
  ["Training and validation rows",0,"The held-out values would influence the model through the shared mean."]]}});

/* ---------- ml-learning-4 · Metrics for rare events ---------- */
/* 0 · Definition → compare pair, Guess. Accuracy = 100% − 1% = 99%; caught = 0 by the always-good rule. */
rc98("ml-learning-4",0,{p:[
 {t:"p",x:"**Accuracy** is the share of all predictions that are correct. Suppose 1% of parts are defective, and a model marks every part as good."},
 {t:"take",x:"The model is 99% accurate and catches zero defects."},
 {t:"p",x:"Both caught defects and unflagged good parts count as correct. When defects are rare, accuracy mostly reflects what happens to good parts."}],
 g:{at:1,q:"What accuracy does the always-good model report?",o:[
  ["1%",0,"That's the share of defects. Every one of those predictions is wrong."],
  ["99%",1,"The model correctly calls every good part good, and good parts make up 99% of the batch."],
  ["100%",0,"The model gives every part the same answer. That answer is wrong on the defective parts."]]}});

/* 1 · Legend → formulas, Fill "among flagged parts". */
rc98("ml-learning-4",1,{p:[
 {t:"vars",vars:[["TP","true positives, defects flagged"],["FP","false positives, good parts flagged"],["FN","false negatives, defects missed"]]},
 {t:"p",x:"**Precision** measures how common defects are [[among flagged parts]]."},
 {t:"eq",lab:"Precision",eq:"TP / (TP + FP)",cap:"At least one part is flagged."},
 {t:"p",x:"**Recall** asks what share of all defective parts were flagged. Focus on recall when missing a defect is especially costly."},
 {t:"eq",lab:"Recall",eq:"TP / (TP + FN)",cap:"At least one part is defective."}]});

/* 2 · Plain text, Guess (recall can only rise or stay flat at fixed scores). */
rc98("ml-learning-4",2,{p:[
 {t:"p",x:"The **alarm threshold** is a cutoff. As you lower it, keep the same scores and flag every part whose score meets or exceeds the cutoff."},
 {t:"take",x:"Recall rises in this case. In general any defect already flagged stays flagged, so recall rises or stays the same."},
 {t:"p",x:"Compare the defect share among added flags with the original flagged set. A lower share pulls precision down. A higher share pulls it up."}],
 g:{at:1,q:"If the newly flagged parts include real defects, what happens to recall?",o:[
  ["It rises",1,"More defects are now flagged, and the total number of defects is fixed."],
  ["It falls",0,"The total number of defects stays fixed, and the lower cutoff cannot remove a flagged defect."],
  ["It stays the same",0,"Catching additional defects increases the share of real defects caught."]]}});

/* 3 · Worked example, no interaction. At 2000 parts, 1% gives 20 defective and 1980 good; 0.90·20 = 18 true alarms, 0.05·1980 = 99 false alarms, 18/117 = 15.38%. */
rc98("ml-learning-4",3,{p:[
 {t:"p",x:"Suppose 20 of 2,000 parts are defective (1%). Recall is 90%, and the **false-alarm rate** is 5%. That rate is the share of good parts flagged. Here there are 1,980 good parts."},
 {t:"step",f:"0.90 × 20",v:"18",u:"true alarms"},
 {t:"step",f:"0.05 × 1,980",v:"99",u:"false alarms"},
 {t:"step",f:"18 / (18 + 99)",v:"15.38",u:"% precision",fin:1},
 {t:"p",x:"With so many good parts, even a low false-alarm rate can produce more false alarms than real ones."}]});

/* ---------- ml-nn-1 · Neurons and activations ---------- */
/* 0 · Legend → formulas, Fill "adds". */
rc98("ml-nn-1",0,{p:[
 {t:"p",x:"A **neuron** takes inputs, multiplies each by its weight and sums the products."},
 {t:"p",x:"It then [[adds]] a bias, a learned offset."},
 {t:"vars",vars:[["x","list of inputs"],["w","list of weights"],["b","bias"],["z","weighted sum plus bias"]]},
 {t:"eq",eq:"z = w·x + b",cap:"Each weight matches one input. The dot means sum the products."},
 [{t:"p",x:"An **activation** $f$ then transforms $z$ into the neuron output $a$."},
  {t:"eq",eq:"a = f(z)",cap:"Apply the neuron’s chosen activation."}]]});

/* 1 · Terms, no interaction. ReLU(0) = 0; sigmoid limits 0 and 1; tanh limits −1 and 1; softplus is positive and grows without bound. */
rc98("ml-nn-1",1,{p:[
 {t:"eq",lab:"Rectified linear unit (ReLU)",eq:"max(0, z)",cap:"Keep positive $z$. Send other inputs to zero."},
 {t:"p",x:"A **sigmoid** outputs values between 0 and 1, useful for yes/no probabilities. Here $exp$ is the exponential function."},
 {t:"eq",lab:"Sigmoid",eq:"1 / (1 + exp(−z))",cap:"Real input $z$."},
 {t:"p",x:"**Tanh** outputs values between −1 and 1. The **linear** activation here passes $z$ through. **Softplus** is a smooth ReLU-like curve that can exceed 1."}]});

/* 2 · Terms, Guess. With identity activations, w₂(w₁x + b₁) + b₂ = (w₂w₁)x + (w₂b₁ + b₂). */
rc98("ml-nn-1",2,{p:[
 {t:"p",x:"A **layer** groups neurons that receive the same inputs. Feed its outputs to the next layer. A **decision boundary** separates the regions predicted as different classes."},
 {t:"take",x:"Without nonlinear activations, stacked weighted sums and biases act like a single weighted sum plus bias. This is an **affine** map."},
 {t:"p",x:"A **nonlinear** activation can change slope with its input. This lets stacked layers learn a bent boundary."}],
 g:{at:1,q:"A stack with two inputs uses no activations. What boundary can one cutoff on its output score produce?",o:[
  ["A single straight line",1,"The stacked layers still compute one weighted sum plus an offset. A cutoff on that score gives a straight boundary when both classes occur."],
  ["A bent line",0,"A bend needs the network's score to change its rule across different inputs. Stacking weighted sums and biases keeps one rule everywhere."]]}});

/* 3 · Rule in words → formula, Fill "per output". For n inputs and m outputs, weights nm plus biases m give nm + m parameters. */
rc98("ml-nn-1",3,{p:[
 {t:"p",x:"In a **dense layer**, each output neuron has a weight for every input. Let $n$ count inputs and $m$ count outputs."},
 {t:"p",x:"Add one bias [[per output]]."},
 {t:"eq",lab:"Total parameters",eq:"n·m + m",cap:"Full connections and one bias for each output neuron."}]});

/* ---------- ml-nn-2 · Backpropagation and learning rate ---------- */
/* 0 · Legend → formula → process, no interaction. */
rc98("ml-nn-2",0,{p:[
 {t:"p",x:"Training changes weights to reduce **loss**, a measure of prediction error. A **gradient** collects the slopes of the loss for all the weights."},
 {t:"vars",vars:[["w","one weight"],["L","loss"],["∂L/∂w","slope of loss as this weight changes"],["η","positive learning rate"]]},
 {t:"eq",eq:"w ← w − η·∂L/∂w",cap:"Compute all slopes at the current weights, then update."},
 {t:"p",x:"**Backpropagation** works backward from the output. The **chain rule** multiplies slopes along each path and sums the products where paths meet."}]});

/* 1 · Rule in words → formula, Fill "overshoot". For L = a·w², slope = 2a·w, so w′ = (1 − 2aη)w. */
rc98("ml-nn-2",1,{p:[
 {t:"p",x:"For a fixed gradient, the learning rate scales the step size. An **epoch** is one pass through the training data."},
 {t:"p",x:"A small rate takes short steps. A large one can [[overshoot]] a minimum."},
 {t:"p",x:"Repeated overshoots make the loss oscillate or rise."},
 {t:"p",x:"For a bowl-shaped loss $L = a·w^2$, the positive coefficient $a$ sets how steep it is. Its slope is $2a·w$."},
 {t:"eq",lab:"Step factor",eq:"1 − 2aη",cap:"Fixed $η$ and $a$. The factor multiplies $w$. Its size above 1 makes the distance grow."}]});

/* 2 · Rule in words → formula, no interaction. Sigmoid slope a(1 − a) = 0.25 − (a − 0.5)² ≤ 0.25; 0.25¹⁰ = 9.537×10⁻⁷. The derivative of max(0,z) is 1 for positive z and 0 for negative z. */
rc98("ml-nn-2",2,{p:[
 {t:"p",x:"An activation turns a neuron’s weighted sum plus bias into its output. The **sigmoid** has outputs between 0 and 1 and a maximum slope of 0.25."},
 {t:"eq",lab:"Ten sigmoid slope factors",eq:"0.25^{10} ≈ 9.537 × 10^{−7}",cap:"Slope factors multiplied along one path. Weights and other paths also affect the gradient."},
 {t:"p",x:"A **vanishing gradient** is a training signal that becomes tiny by the time it reaches earlier weights."},
 {t:"p",x:"A **ReLU** passes positive inputs through with slope 1. It maps negative inputs to zero with slope 0."}]});

/* 3 · Plain text, Guess. */
rc98("ml-nn-2",3,{p:[
 {t:"p",x:"A **mini-batch** is a small sample of training examples. Use its average loss to estimate the gradient for one update."},
 {t:"take",x:"A mini-batch update usually takes less work because it processes fewer examples."},
 {t:"p",x:"Different batches give different estimates. These fluctuations can sometimes help training move out of a flat region."}],
 g:{at:1,q:"How does the work per update typically compare with using the full dataset?",o:[
  ["Less work",1,"Each update needs predictions and gradients for fewer examples."],
  ["The same work",0,"The model size stays fixed, but the number of examples processed per update drops."],
  ["More work",0,"The estimate uses fewer examples. You may take more updates, but each one uses less data."]]}});

/* ---------- ml-nn-3 · Convolutions and parameter sharing ---------- */
/* 0 · Legend → formula, Fill "at every position". For a square k-by-k filter, each of C_in channels has k·k weights, plus one bias per filter. */
rc98("ml-nn-3",0,{p:[
 {t:"p",x:"A **convolutional layer** slides a grid of weights, called a **filter** or **kernel**, over an image. Each spot gives a weighted sum plus a bias."},
 {t:"p",x:"The same weights and bias are reused [[at every position]]."},
 {t:"vars",vars:[["k","width and height of the square filter"],["C_{in}","number of input channels, such as color components"]]},
 {t:"eq",lab:"Parameters per filter",eq:"k^2·C_{in} + 1",cap:"One bias per filter, each spanning all input channels."},
 {t:"p",x:"Each filter gives one output channel. Multiply by the filter count for the layer total."}]});

/* 1 · Worked example → legend → formula, Guess. From starts 0,s,…,js with js ≤ N + 2p − k there are floor((N + 2p − k)/s) + 1 positions. floor(63/2) + 1 = 32. */
rc98("ml-nn-3",1,{p:[
 {t:"p",x:"After **padding** adds a border, a filter has room for 31.5 strides past its first position. A **stride** is the distance moved each time."},
 {t:"take",x:"Taking the floor rounds down to 31 full moves. Including the starting position gives a width of 32 pixels."},
 {t:"vars",lab:"Example values",vars:[["N","input width, 64 pixels"],["k","kernel width, 3 pixels"],["p","padding per side, 1 pixel"],["s","stride, 2 pixels per move"]]},
 {t:"eq",lab:"Output width",eq:"floor((N + 2p − k)/s) + 1",cap:"Adjacent kernel pixels and at least one valid start."}],
 g:{at:1,q:"Width 64, kernel 3, padding 1, stride 2. Counting the starting position, how many output positions fit?",o:[
  ["31 pixels",0,"This rounds down the number of stride moves but leaves out the starting position."],
  ["32 pixels",1,"Floor gives 31 full moves. With the starting position there are 32 locations."],
  ["33 pixels",0,"This rounds up and counts a position where the kernel cannot fit."]]}});

/* 2 · Plain text, no interaction. A shared filter uses k²C_in + 1 parameters versus S(k²C_in + 1) for S separate filters of that shape at S positions. */
rc98("ml-nn-3",2,{p:[
 {t:"p",x:"A local edge can look the same near the middle or the border of an image. Suppose a filter has learned to respond to that edge."},
 {t:"take",x:"Sharing the filter lets the same learned edge detector respond wherever the pattern appears in a full input patch."},
 {t:"p",x:"A dense layer connects every input to every output with separate weights. A convolution uses a local patch and shares its weights across positions, which can cut parameters sharply."}]});

/* 3 · Rule in words → value rows, Fill "expands". 3 + 2 = 5; 5 + 2 = 7; with C channels throughout, 3·9C² = 27C² vs. 49C² weights. */
rc98("ml-nn-3",3,{p:[
 {t:"p",x:"The **receptive field** is the input patch that can affect one output. With one-pixel strides and adjacent kernel pixels, each added 3 × 3 layer [[expands]] it."},
 {t:"p",x:"Each extra layer adds two pixels to the width and height. The field grows from 3 × 3 to 5 × 5 to 7 × 7."},
 {t:"p",x:"Keep the channel count $C$ fixed. Count weights only."},
 [{t:"vt",l:"Three 3 × 3 layers",v:"27C^2",u:""},
  {t:"vt",l:"One 7 × 7 layer",v:"49C^2",u:""}],
 {t:"p",x:"At the same field size, the stack uses fewer weights and can apply more activations."}]});

/* ---------- ml-nn-4 · Deploying models on hardware ---------- */
/* 0 · Legend → formula → value rows, no interaction. One byte is 8 bits; 32/8 = 4, 16/8 = 2, 8/8 = 1 and two packed 4-bit values take one byte. */
rc98("ml-nn-4",0,{p:[
 {t:"p",x:"**Edge deployment** runs a model on a local device, such as a microcontroller. Memory limits which models fit. The device’s processing power limits how fast they run."},
 {t:"vars",vars:[["M","memory for stored parameters in bytes"],["P","number of stored parameters"],["B","bytes per parameter"]]},
 {t:"eq",eq:"M = P·B",cap:"Uniform storage format. Excludes metadata and working memory."},
 {t:"p",x:"A byte holds eight bits. Float32 and float16 can store fractions and use four and two bytes per value. Int8 stores one integer per byte. Packed int4 stores two per byte."}]});

/* 1 · Formula → value rows, Guess. Same 5×10⁶ values: 5×10⁶·4 = 20 MB and 5×10⁶·1 = 5 MB; 20/5 = 4. */
rc98("ml-nn-4",1,{p:[
 {t:"p",x:"**Quantization** maps values onto a smaller set of representable levels. Consider a model with five million parameters, stored as 20 MB of float32 values."},
 {t:"take",x:"Storing every weight in int8 takes 5 MB, a quarter of the float32 weight storage. One MB is one million bytes."},
 {t:"p",x:"Inference, or running the trained model, can be faster with hardware and software that support low-precision operations. Calibration uses typical examples to choose the ranges that the quantized numbers cover. Check accuracy after conversion."}],
 g:{at:1,q:"How much space would the same five million parameters take in int8?",o:[
  ["5 MB",1,"Each parameter takes one byte, giving five million bytes."],
  ["10 MB",0,"That would use two bytes per parameter, as in float16."],
  ["20 MB",0,"That is the float32 size. Int8 uses one byte per parameter instead of four."]]}});

/* 2 · Rule in words → formula, Fill "repeatedly". Standard convolution MAC count = (H_outW_out)(k²C_in C_out); each weight is used H_outW_out times. */
rc98("ml-nn-4",2,{p:[
 {t:"p",x:"A **multiply-accumulate** (MAC) adds the product of an input and a weight to a running sum."},
 {t:"p",x:"Each filter is stored once. To produce the output grid, its stored weights are used [[repeatedly]]."},
 {t:"vars",vars:[["S","output height times width"],["k","width of the square kernel"],["C_{in}","input channel count"],["C_{out}","output channel count"]]},
 {t:"eq",lab:"Multiply-accumulates",eq:"S·k^2·C_{in}·C_{out}",cap:"One image and one filter per output channel. Count every weight use. Bias additions are separate."}]});

/* 3 · Compare pair, Guess. */
rc98("ml-nn-4",3,{p:[
 {t:"p",x:"You need a trained model to fit on a microcontroller with a fixed memory budget."},
 {t:"take",x:"**Pruning** removes connections, often those with weights closest to zero. Storage or work falls if the format or hardware can skip them."},
 {t:"p",x:"In **distillation**, a smaller student model learns to mimic a larger teacher. Measure the new model’s accuracy and check its size and speed on the device."}],
 g:{at:1,q:"Which change can cut stored weights while keeping the remaining weights in the same format?",o:[
  ["Remove low-impact connections",1,"Pruning can shrink storage if the file omits the removed connections."],
  ["Send inputs in larger batches",0,"Batches change the number of inputs handled together, while the same weights still have to be stored."],
  ["Use a higher learning rate",0,"Larger training steps change the parameter values. They leave the number stored unchanged."]]}});

/* ---------- ml-overfitting-validation-1 · Training and unseen examples ---------- */
/* 0 · Terms, no interaction. */
rc98("ml-overfitting-validation-1",0,{p:[
 {t:"p",x:"**Generalization** means performing well on new examples from the setting where the model will be used."},
 {t:"p",x:"A close fit to familiar examples shows what the model learned about those examples."},
 {t:"take",x:"Use fresh examples from the intended setting to find out whether that learned relationship transfers."}]});

/* 1 · Process chain, Guess. */
rc98("ml-overfitting-validation-1",1,{p:[
 {t:"p",x:"Split the data first. Fit candidate models' **parameters**, the adjustable numbers inside each model, on the training set."},
 {t:"take",x:"Use the **validation set** to compare candidates and choose settings such as model complexity."},
 {t:"p",x:"After the choice is fixed, use the **test set** for final evaluation. Each set has a distinct job."}],
 g:{at:1,q:"Which dataset should decide between two model complexities?",o:[
  ["Training set",0,"Training scores favor models that fit the examples they have already seen, including their noise."],
  ["Validation set",1,"This set contains examples outside the fitting process and is reserved for model choices."],
  ["Test set",0,"Using it to decide makes its score part of the selection process instead of a final evaluation."]]}});

/* 2 · Terms, Fill "less reliable". */
rc98("ml-overfitting-validation-1",2,{p:[
 {t:"p",x:"**Overfitting** means learning accidental details specific to the training examples, such as noise in their measurements."},
 {t:"p",x:"That closer training fit can make predictions on new examples [[less reliable]]."},
 {t:"p",x:"Watch for training error falling while validation error rises. On held-out examples with the same metric, the added detail can make the model worse."}]});

/* 3 · Compare pair, Guess. Initial validation–training gap = 12 − 10 = 2; later gap = 18 − 2 = 16; the gap grows by 16 − 2 = 14. */
rc98("ml-overfitting-validation-1",3,{p:[
 {t:"p",x:"On the same splits and error measure, training error changes from 10 to 2 while validation error goes from 12 to 18. The gap is validation error minus training error."},
 {t:"take",x:"The gap grows by 14. It starts at 2 and ends at 16."},
 {t:"p",x:"The later model fits the training data better. Its worse score on unseen validation data is evidence that the extra fit did not improve generalization."}],
 g:{at:1,q:"How much does that error gap grow?",o:[
  ["6",0,"That is the validation error increase alone. The falling training error also widens the gap."],
  ["8",0,"That is how far training error falls. Validation error also changed."],
  ["14",1,"The gap grows from 12 − 10 = 2 to 18 − 2 = 16."]]}});

/* ---------- ml-overfitting-validation-2 · Compare errors fairly ---------- */
/* 0 · Rule in words → formula, Fill "same". A percent is the rate multiplied by 100. */
rc98("ml-overfitting-validation-2",0,{p:[
 {t:"p",x:"For a fair comparison, give both models the [[same]] evaluation."},
 {t:"p",x:"Use identical examples and the same metric, or scoring rule. A change in either can change the scores."},
 {t:"vars",vars:[["E","number of incorrect predictions"],["N","number of predictions evaluated"]]},
 {t:"eq",lab:"Classification error rate",eq:"E / N",cap:"At least one example with a known class."},
 {t:"p",x:"Multiply the rate by 100 to write it as a percent. Subtract two percentages to get the difference in **percentage points**."}]});

/* 1 · Legend → formula, no interaction. In disjoint groups, both error and example counts add; pooling weights each group E/N by its share of examples. */
rc98("ml-overfitting-validation-2",1,{p:[
 {t:"p",x:"To **pool** errors across groups, put their counts together before dividing. Imagine one combined list in which each example appears once."},
 {t:"vars",vars:[["E_{all}","sum of the error counts"],["N_{all}","sum of the example counts"]]},
 {t:"eq",lab:"Pooled error rate",eq:"E_{all} / N_{all}",cap:"Groups are disjoint, use one scoring rule and have at least one example in total."}]});

/* 2 · Rule in words → worked steps, Guess. Sequential split: 0.20·1000 = 200; 0.25·800 = 200; 800 − 200 = 600. */
rc98("ml-overfitting-validation-2",2,{p:[
 {t:"p",x:"Pooling gives each example equal influence. Averaging group rates gives each group equal influence."},
 {t:"p",x:"You start with 1,000 examples. Reserve 20% for testing before splitting off any validation examples."},
 {t:"take",x:"Take the 25% validation share from the 800 remaining examples."},
 [{t:"step",f:"0.25 × 800",v:"200",u:"validation examples"},
  {t:"step",f:"800 − 200",v:"600",u:"training examples",fin:1}]],
 g:{at:2,q:"You put 25% of the remaining examples in validation. Which count do you take 25% of?",o:[
  ["1,000 examples",0,"That includes the test examples, already removed from the pool."],
  ["800 examples",1,"The test split took 20% of 1,000, leaving 800."],
  ["200 examples",0,"That is the number set aside for testing. Validation is sampled from the remainder."]]}});

/* 3 · Worked example, no interaction. E_all = 2 + 18 = 20, N_all = 20 + 180 = 200, pooled error = 20/200 = 0.100 = 10%. */
rc98("ml-overfitting-validation-2",3,{p:[
 {t:"p",x:"One group has 2 errors in 20 examples. Another has 18 errors in 180 separate examples."},
 {t:"step",f:"E_{all} = 2 + 18",v:"20",u:"errors"},
 {t:"step",f:"N_{all} = 20 + 180",v:"200",u:"examples"},
 {t:"step",f:"20 / 200",v:"10",u:"% error",fin:1}]});

/* ---------- ml-overfitting-validation-3 · Leakage and grouped data ---------- */
/* 0 · Terms, no interaction. */
rc98("ml-overfitting-validation-3",0,{p:[
 {t:"p",x:"**Data leakage** occurs when model development sees information it should not have at prediction time or when it is meant to be held out for evaluation."},
 {t:"p",x:"Suppose the model predicts failure before inspection. A repair code assigned afterward is unavailable at that point and may reveal the outcome."},
 {t:"take",x:"Check when every input becomes available. A leaked clue can make evaluation look better than deployment."}]});

/* 1 · Compare pair, Guess. */
rc98("ml-overfitting-validation-3",1,{p:[
 {t:"p",x:"Readings from one machine, person or part can share the same patterns. A model may recognize a familiar machine from its sensor readings."},
 {t:"take",x:"To test predictions on new machines, hold out entire machines. Keep every reading from each machine on the same side of the split."},
 {t:"p",x:"Splitting individual readings can put nearly identical records from a single machine in both sets."}],
 g:{at:1,q:"The model will be used on unseen motors. What should you hold out to test it?",o:[
  ["Whole motors",1,"Every reading from a held-out motor stays outside training, matching the intended use."],
  ["Random readings",0,"A motor could appear in both sets, so the test can reward recognition of a familiar motor."],
  ["Every tenth reading",0,"Spacing out held-out readings still leaves other readings from the same motor in training."]]}});

/* 2 · Process chain, Fill "without refitting". */
rc98("ml-overfitting-validation-3",2,{p:[
 {t:"p",x:"**Preprocessing** prepares inputs before training. For example, centering a measurement subtracts a learned mean."},
 {t:"chain",items:["Split by machine","Fit preprocessing on training","Train on transformed data"],hl:1},
 {t:"p",x:"Apply the learned transformation to held-out data [[without refitting]]."},
 {t:"p",x:"Use the training mean for both sets. A mean learned from held-out data would let those data influence the pipeline being evaluated."}]});

/* 3 · Worked example, Guess. 10·20 = 200 total; 2·20 = 40 test; (10 − 2)·20 = 160 for development. */
rc98("ml-overfitting-validation-3",3,{p:[
 {t:"p",x:"There are ten machines with twenty readings each. Reserve two complete machines for testing."},
 [{t:"step",f:"2 × 20",v:"40",u:"test readings"},
  {t:"step",f:"(10 − 2) × 20",v:"160",u:"development readings",fin:1}],
 {t:"p",x:"A random holdout of forty readings has the same size. It can still include only familiar machines and miss the deployment scenario."}],
 g:{at:1,q:"How many readings go into the test set?",o:[
  ["20",0,"That is the count for one machine. The test set holds two complete machines."],
  ["40",1,"The test set gets twenty readings from each of its two machines."],
  ["160",0,"That is the count from the eight machines left for development."]]}});

/* ---------- ml-overfitting-validation-4 · Selection bias and nested evaluation ---------- */
/* 0 · Plain text, no interaction. */
rc98("ml-overfitting-validation-4",0,{p:[
 {t:"p",x:"A validation score reflects both a model's performance and chance variation in the examples held out."},
 {t:"p",x:"Try many settings and the winner may be the candidate that happened to suit that validation set."},
 {t:"take",x:"This **selection bias** can make the winning score too optimistic, even if every candidate trained only on training examples."}]});

/* 1 · Legend → formula, Fill "none passes". For independent candidates, no-pass probability is the product of m factors (1 − p); its complement is 1 − (1 − p)^m. */
rc98("ml-overfitting-validation-4",1,{p:[
 {t:"p",x:"A simple probability model considers ineffective candidates that can pass a validation threshold by chance."},
 {t:"vars",vars:[["p","chance that one ineffective candidate passes"],["m","number of candidates"]]},
 {t:"p",x:"To find the chance that at least one passes, subtract the chance that [[none passes]] from certainty."},
 {t:"eq",lab:"At least one chance pass",eq:"1 − (1 − p)^m",cap:"Same pass probability per candidate and independent results."}]});

/* 2 · Process chain, Guess. */
rc98("ml-overfitting-validation-4",2,{p:[
 {t:"p",x:"**Cross-validation** rotates which group of examples is held out. In **nested cross-validation**, each outer split reserves test data. Inner splits within the rest compare training settings called **hyperparameters**."},
 {t:"take",x:"Once a setting wins, refit it on the entire outer training partition. Keep the outer test examples out of tuning and fitting."},
 {t:"p",x:"Score the refitted model on the outer test data, then repeat with a different outer split. The scores evaluate the whole training-and-selection procedure."}],
 g:{at:1,q:"Which data should you refit on after the inner splits pick a setting?",o:[
  ["Outer training data only",1,"All of these examples are available for development in this outer split."],
  ["Outer test data only",0,"That would train on the examples reserved for outer evaluation."],
  ["Outer training and test data",0,"Combining them would make the evaluation reuse examples that helped fit the model."]]}});

/* 3 · Worked example, no interaction. 1 − 0.05 = 0.95; 0.95¹⁰ = 0.5987369392; 1 − 0.95¹⁰ = 0.4012630608 = 40.13%. */
rc98("ml-overfitting-validation-4",3,{p:[
 {t:"p",x:"Suppose ten ineffective candidates have independent results and each has a 5% chance of passing the threshold."},
 {t:"step",f:"1 − 0.05",v:"0.95",u:"chance one fails"},
 {t:"step",f:"0.95^{10}",v:"≈ 0.5987",u:"chance all fail"},
 {t:"step",f:"1 − 0.95^{10}",v:"≈ 40.13",u:"% chance of a pass",fin:1},
 {t:"p",x:"Real candidates often share data or model structure. Their results can move together, so the independent calculation may give the wrong chance."}]});

/* 4 · Plain text, Fill "untouched". */
rc98("ml-overfitting-validation-4",4,{p:[
 {t:"p",x:"Once you use outer test scores to make further tuning choices, those scores have become part of model development."},
 {t:"p",x:"If development keeps adapting to reported results, preserve an [[untouched]] final test set."},
 {t:"p",x:"Keep its data and scores out of every decision. Evaluate on it after the full procedure is fixed."}]});

/* question fixes from review */
/* ===== Machine learning · reviewed questions staged for b140 and b142 ===== */

/* ml-learning-1#2 · Distinguish learned numbers from inputs, targets and training settings. */
qfix("ml-learning-1",2,/^In ŷ = w·x \+ b, what are w and b called during training\?$/,q=>{
  q.why="Training adjusts w and b to reduce loss, so they are learned parameters. A hyperparameter is a setting such as the learning rate. The input feature is x. A target label is the known y for an example.";
});

/* ml-learning-1#3 · Compare individual contributions. An error of 10 contributes 10²/n versus 1²/n for an error of 1. */
qfix("ml-learning-1",3,/^One point has an error of 10 while the rest are near 1\./,q=>{
  q.q="On the same dataset, how does an error of 10 contribute to mean squared error compared with one error of 1?";
  q.ans="100 times as much";
  q.wrong=["10 times as much","The same amount","Nothing"];
  q.why="Both squared errors are divided by the same number of examples. The ratio is 10²/1² = 100. Ten is the ratio before squaring. Equal contributions would require equal error sizes. Mean squared error keeps both points.";
});

/* ml-learning-2#2 · From w = 0, the signed-distance factors are −1.4, 0.9, 0 and −0.8. */
qfix("ml-learning-2",2,/^On L = \(w − 3\)², which learning rate makes gradient descent diverge\?$/,q=>{
  q.q="Start at w = 0 on L = (w − 3)². Which fixed learning rate makes the distance to the minimum grow each step?";
  q.why="Each step multiplies w − 3 by 1 − 2η. At η = 1.2 the factor is −1.4, so the distance grows. At 0.05 it shrinks without crossing. At 0.5 it goes to zero. At 0.9 it shrinks while crossing on each step.";
});

/* ml-learning-2#3 · Keep the learning rate fixed and ask about the slope that determines step size. */
qfix("ml-learning-2",3,/^Loss falls fast at first, then barely moves for thousands of steps\./,q=>{
  q.q="On the same loss curve with a fixed learning rate, weight updates were large at first and are now tiny. What changed?";
  q.ans="The loss slope has become small";
  q.wrong=["The loss slope has become steep","The learning rate has increased","The sign of the slope alone has reversed"];
  q.why="Step size is the learning rate times the size of the slope. A steeper slope or higher rate would give a larger step with the other factor fixed. A sign change alone reverses the direction.";
});

/* ml-learning-2#4 · The comparison needs a nonminimum start and a fixed rate for each run. */
qfix("ml-learning-2",4,/^On L = \(w − 3\)², rank these learning rates/,q=>{
  q.q="Starting at w = 0 on L = (w − 3)², rank these fixed learning rates by how fast w approaches 3, fastest first.";
});

/* ml-learning-3#0 · Low training error and high held-out error support overfitting under comparable evaluation. */
qfix("ml-learning-3",0,/^Training error is 1% but validation error is 25%\./,q=>{
  q.q="Training error is 1% and validation error is 25%. The splits represent the same use setting and their labels were checked. What does the gap suggest?";
  q.ans="The model overfits its training examples";
  q.why="The model fits training examples well and performs much worse on comparable new ones. A model that is too simple or too poorly trained to fit anything would usually have high training error too. Bad labels can distort a score, but both splits were checked.";
});

/* ml-learning-3#1 · Rule out unfinished optimization and make the pattern missed by the model explicit. */
qfix("ml-learning-3",1,/^Training and validation error are both high and close together\./,q=>{
  q.q="A well-trained, rigid model misses a known pattern in both training and comparable validation data. Both errors are high. What is the best next step?";
  q.why="A more flexible model or better inputs could capture the pattern. Stronger regularization or stopping earlier typically restricts the fit further. Copying rows into validation hides performance on unseen examples.";
});

/* ml-learning-3#2 · Equal folds are necessary for one fixed count per fit. */
qfix("ml-learning-3",2,/^In 5-fold cross-validation on 1000 examples/,q=>{
  q.q="You split 1,000 examples into five equal folds for cross-validation. How many examples train each model?";
});

/* ml-learning-3#3 · State independent rows and distinguish centering from other preprocessing. */
qfix("ml-learning-3",3,/^Which step leaks information into the validation score\?$/,q=>{
  q.q="The rows are independent examples. Which step leaks information from the validation data into fitting?";
  q.ans="Centering features with the mean of all rows";
  q.wrong=["Shuffling rows before splitting them","Learning the feature means from training rows only","Keeping the final test set separate"];
  q.why="A mean from all rows includes validation values. Shuffling independent rows changes their order. A mean learned only from training rows excludes held-out values. Keeping the test set separate protects the final evaluation.";
});

/* ml-learning-3#4 · A larger nested polynomial family can tie the smaller family's best training error. */
qfix("ml-learning-3",4,/^Validation error by polynomial degree:/,q=>{
  q.q="Using the same validation data and metric, the error by polynomial degree is 1 → 9.0, 3 → 2.1, 6 → 2.6, 12 → 7.8. Which degree gives the best validation score?";
  q.why="Choose degree 3 because 2.1 is the lowest validation error. A higher-degree family includes the lower-degree fits, so the best achievable training error can fall or stay the same.";
});

/* ml-learning-4#0–2 · Make the requested fraction explicit and give each question its own counts. */
qfix("ml-learning-4",0,/^1000 parts, 10 of them defective\./,q=>{
  q.q="Of 1,000 parts, 10 are defective. The model flags 20 parts, including 8 defects. What is its precision as a fraction from 0 to 1?";
});
qfix("ml-learning-4",1,/^Same case: what is its recall\?$/,q=>{
  q.q="Of 1,000 parts, 10 are defective. The model flags 20 parts, including 8 defects. What is its recall as a fraction from 0 to 1?";
});
qfix("ml-learning-4",2,/^Same case: what is its accuracy\?$/,q=>{
  q.q="Of 1,000 parts, 10 are defective. The model flags 20 parts, including 8 defects. What is its accuracy as a fraction from 0 to 1?";
  q.why="Of the 20 flags, 12 are good parts. That leaves 990 − 12 = 978 good parts correctly left unflagged. Add the 8 caught defects for 986 correct predictions out of 1,000.";
});

/* ml-learning-4#3 · Connect the missed-defect constraint to recall and explain the other metrics. */
qfix("ml-learning-4",3,/^A plant must miss almost no cracked turbine blades/,q=>{
  q.why="Recall measures the share of all cracked blades caught, so it tracks the missed-defect requirement. Precision measures how many alarms are real. Accuracy mixes both classes and can hide misses when cracks are rare. Training loss is not itself a measure of missed cracks.";
});

/* ml-learning-4#4 · With scores fixed, recall cannot fall. Precision depends on the defect share in the added flags. */
qfix("ml-learning-4",4,/^Lowering the alarm threshold usually/,q=>{
  q.q="A model flags scores at or above its threshold. With scores fixed and both defects and flagged parts present, what can happen if you lower the threshold?";
  q.ans="Recall can rise or stay the same. Precision can move either way.";
  q.wrong=["Recall must fall. Precision can move either way.","Recall must rise. Precision must fall.","Recall and precision must both rise."];
  q.why="A lower cutoff keeps every previous flag, so recall cannot fall. Recall rises only if new flags include defects. The defect share among added flags can be lower, equal or higher than among original flags, so precision need not fall or rise.";
});

/* ml-nn-1#2 · Each layer can add a bias, so the composition is affine. */
qfix("ml-nn-1",2,/^A network stacks five layers with no activation functions\./,q=>{
  q.q="A network stacks five dense layers with biases and no activation functions. What form can each output take?";
  q.ans="A weighted sum of the inputs plus a bias";
  q.wrong=["Any smooth function of the inputs","A probability guaranteed to lie between 0 and 1","Any output a five-layer ReLU network can represent"];
  q.why="Composing weighted sums combines their weights and folds the offsets into one bias. The result cannot generally fit a curved function, clamp its range to a probability or reproduce a ReLU bend.";
});

/* ml-nn-1#3 · Explain Softplus, the actual distractor. */
qfix("ml-nn-1",3,/^Which output activation suits predicting the probability/,q=>{
  q.why="The sigmoid maps each real input to an output between 0 and 1. ReLU and Softplus can both exceed 1. The linear activation can also give negative values.";
});

/* ml-nn-2#1 · Isolate overshooting with repeated full-batch updates on a fixed loss. */
qfix("ml-nn-2",1,/^The training loss rises and swings wildly from the first epoch\./,q=>{
  q.q="On a fixed bowl-shaped loss, full-batch updates repeatedly cross the minimum and land farther away. What training setting explains this?";
  q.why="The learning rate scales the step. Too large a rate sends the weight past the minimum and farther away. A low rate takes short steps. The size of the model and of the validation set do not explain this step pattern on the fixed bowl.";
});

/* ml-nn-2#2 · State the bound for a single chain and use magnitudes. */
qfix("ml-nn-2",2,/^Each of 6 layers multiplies the gradient by at most 0\.25\./,q=>{
  q.q="Along one path, six successive layers each multiply the gradient magnitude by a factor no larger than 0.25. What is the largest fraction of the original magnitude after all six?";
  q.why="Multiply the six upper bounds: 0.25⁶ ≈ 0.000244. The multiply-by-0.25 bound applies to each full layer factor in this example.";
});

/* ml-nn-2#3 · Explain the per-update cost without promising a better final loss or faster whole run. */
qfix("ml-nn-2",3,/^Why are mini-batches used instead of the full dataset for every step\?$/,q=>{
  q.why="Each update processes fewer examples, so it usually needs less computation. The full-batch gradient is valid. Mini-batches still need a learning rate and their estimates do not guarantee a lower final loss.";
});

/* ml-nn-2#4 · Sort the actual distance multipliers 19, 1, 0.8 and 0 on a fixed quadratic. */
qfix("ml-nn-2",4,/^For a well-behaved bowl-shaped loss, rank these learning rates/,q=>{
  q.q="On L = w², start each run away from w = 0. Rank the fixed learning rates by the factor multiplying the distance to zero each step, largest first.";
  q.items=["η = 10","η = 1","η = 0.1","η = 0.5"];
  q.why="The factor is |1 − 2η|. In order it is 19, 1, 0.8 and 0. The first diverges, the second flips sides at constant distance, the third converges, and the last lands at the minimum in one step.";
});

/* ml-nn-3#0–2 · Make the bias, contiguous kernel, and per-side padding assumptions explicit. */
qfix("ml-nn-3",0,/^A conv layer has 64 filters of 3×3 over 32 input channels\./,q=>{
  q.q="A convolution has 64 filters, each 3 × 3 across all 32 input channels with one bias. How many parameters are there?";
});
qfix("ml-nn-3",1,/^Input 32×32, kernel 5, padding 0, stride 1\./,q=>{
  q.q="A 5 × 5 kernel covers adjacent pixels of a 32 × 32 image. With no padding and stride 1, what is the output width in pixels?";
});
qfix("ml-nn-3",2,/^Input 64×64, kernel 3, padding 1, stride 2\./,q=>{
  q.q="A 3 × 3 kernel covers adjacent pixels of a 64 × 64 image. With one pixel of padding on each side and stride 2, what is the output width in pixels?";
});

/* ml-nn-3#3 · Three 3 × 3 layers expand the field to 7 × 7 and use 27C² versus 49C² weights. */
qfix("ml-nn-3",3,/^Why does a stack of three 3×3 conv layers/,q=>{
  q.q="Compare three 3 × 3 convolution layers with one 7 × 7 layer. Assume stride 1, adjacent kernel pixels, the same channel count throughout and an activation after each layer. How do they compare?";
  q.ans="The stack sees the same area, uses fewer weights and applies more activations";
  q.wrong=["The stack sees a larger input area","The stack preserves width without padding","The stack has more weights"];
  q.why="The stack sees 3, then 5, then 7 pixels per side, the same final field as one 7 × 7 kernel. It applies three activations and uses 27C² versus 49C² weights for C channels. Without padding, each 3 × 3 layer shrinks the image width.";
});

/* ml-nn-3#4 · The listed counts include one bias per output and a flattened image for the dense layer. */
qfix("ml-nn-3",4,/^Rank these layers on a 3-channel 224×224 image/,q=>{
  q.q="Rank these layers on a 3-channel, 224 × 224 image by parameter count, most first. The dense layer takes every pixel value as a separate input. Count one bias per dense output or filter.";
  q.why="The dense count is (3 × 224 × 224 + 1) × 1,000 = 150,529,000. The convolution counts are 64 × (7 × 7 × 3 + 1) = 9,472, 64 × (3 × 3 × 3 + 1) = 1,792, and 16 × (3 × 3 × 3 + 1) = 448.";
});

/* ml-nn-4#1 · Make the reference to a preceding question self-contained. */
qfix("ml-nn-4",1,/^The same model is quantized to int8\./,q=>{
  q.q="A model stores five million parameters as int8. How many MB are used for those parameters? Use 1 MB = 10⁶ bytes.";
  q.why="Each int8 value uses one byte. Five million bytes is 5 MB.";
});

/* ml-nn-4#2 · The calculation assumes ordinary full-channel convolution on a single image. */
qfix("ml-nn-4",2,/^A conv layer outputs 56×56, with a 3×3 kernel/,q=>{
  q.q="On one image, a convolution has a 56 × 56 output grid and 64 output channels. Each output uses a 3 × 3 kernel over all 64 input channels. How many millions of multiply-accumulates does it take, excluding bias additions?";
});

/* ml-nn-4#3 · Distinguish weight storage from runtime buffer use and state the available RAM. */
qfix("ml-nn-4",3,/^A microcontroller has 256 kB of RAM and the int8 model needs 400 kB\./,q=>{
  q.q="A microcontroller has 256 kB of RAM available for model weights. The int8 weights need 400 kB. Which step can directly shrink their storage?";
  q.why="Structured pruning or distillation to a smaller model can reduce the number of stored weights. Float32 takes four bytes per weight instead of one. A larger batch can increase working memory. Changing the learning rate leaves the number and format of the weights unchanged.";
});

/* ml-nn-4#4 · The int4 byte count requires two packed values per byte. */
qfix("ml-nn-4",4,/^Rank these by weight memory for a 10-million-parameter model/,q=>{
  q.q="Rank the formats by storage for ten million values, largest first. Count only the values and assume int4 values are packed two per byte.";
});

/* ml-overfitting-validation-1#0, #2 · Explain why each competing interpretation fails. */
qfix("ml-overfitting-validation-1",0,/^Which dataset should guide the choice between candidate model complexities\?$/,q=>{
  q.why="Validation scores compare fits on examples left out of training. Training scores favor close training fits. Final test scores should evaluate a fixed choice. Deployment inputs without outcomes cannot measure prediction error.";
});
qfix("ml-overfitting-validation-1",2,/^A more complex model lowers training error but raises validation error\./,q=>{
  q.q="On fixed, comparable splits with the same error measure, a more complex model lowers training error but raises validation error. What does this suggest?";
  q.why="The better training fit and worse validation fit suggest overfitting. Using validation for fitting would remove its independent role in this comparison. Lower training error alone cannot establish generalization. Both evaluations use the same error measure.";
});

/* ml-overfitting-validation-2#1, #3 · Explain the numeric distractors. */
qfix("ml-overfitting-validation-2",1,/^On the same 200 validation examples, model A makes 18 errors/,q=>{
  q.why="A has 9% error and B has 12%, a gap of 3 percentage points. Six is the gap in error counts. The 25% figure is the relative reduction from B to A. Twelve percent is B’s error rate before subtraction.";
});
qfix("ml-overfitting-validation-2",3,/^One validation group has 10 examples with 20% error/,q=>{
  q.q="One validation group has 10 examples with 20% error. A separate group has 90 examples with 0% error. What is the pooled error per example?";
  q.why="The groups contribute 2 and 0 errors, so the pooled rate is 2/100 = 2%. Averaging the two rates gives 10%. Using only the small group gives 20%. Weighting 20% by the large group’s share would give 18%.";
});

/* ml-overfitting-validation-3#0, #2 · Name how each distractor misses the deployment problem. */
qfix("ml-overfitting-validation-3",0,/^A failure model will be deployed on previously unseen motors\./,q=>{
  q.why="Hold out whole motors to measure transfer. Random windows and every-tenth-window samples can share familiar motor patterns across sets. Balancing every motor across sets guarantees their identities overlap.";
});
qfix("ml-overfitting-validation-3",2,/^A model predicts whether a part will fail before inspection\./,q=>{
  q.why="The repair code is created after the required prediction and can reveal the outcome. Changing its encoding, balancing the sample or adding model complexity cannot make it available before inspection.";
});

/* ml-overfitting-validation-4#1, #2 · Specify outcome-based tuning on all rows and explain what the outer folds measure. */
qfix("ml-overfitting-validation-4",1,/^A team chooses hyperparameters using all available data,/,q=>{
  q.q="A team scores candidate settings on all available labeled examples, chooses the winner, then runs cross-validation on the same examples with that setting fixed. What evaluation concern remains?";
  q.why="The labeled examples already influenced the setting, including examples treated as held out later. A fixed setting still permits a new fit and new learned parameters in each fold. Tuning can change the predictions, so its effect extends beyond computation time.";
});
qfix("ml-overfitting-validation-4",2,/^What does properly nested cross-validation primarily evaluate\?$/,q=>{
  q.why="Each outer fold evaluates the procedure on examples left out of its fitting and selection. The folds can fit different models. The lowest inner score guides selection. The outer result includes model and selection errors along with any noise in the task.";
});

try{NEWS.unshift({d:"2026-12-04",t:["Machine learning cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word.", "Fixed answers and wording in Machine learning."]})}catch(e){}
try{TF48.unshift({b:"b144",k:"cx144",t:"Codex: Machine learning, fixes for Machine learning",c:"Machine learning cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word. Fixed answers and wording in Machine learning.",go:["lesson","ml-learning-1"]})}catch(e){}
