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
