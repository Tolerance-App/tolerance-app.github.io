/* ===== v188 (2026-12-06): Controls cards get more Fill words =====
   Fourth course through the audits (docs/LEARNING_DESIGN.md → "Auditing cards"; b185 Machine elements, b186
   Electrical, b187 Aerospace). Seth: "start away, and chug along". Every change judged by hand.
   1. 15 Controls cards rewritten as rc98 overrides. Cards only: `cards`, `qs`, lesson ids and question order
      untouched. Each card's comment says what changed.
   2. Fill 27% → 52% of the course's 56 cards (17 keep their Guess, never both).
   Relations checked: 10 dB gain margin = 10^(10/20) ≈ 3.2× gain; zero-order hold ≈ Ts/2 delay; first-order step
   response steepest at t = 0; hover with PD sits mg/Kp = 0.294 m below target. */
try{FB.ver="b188"}catch(e){}
try{TF48.unshift({b:"b188",k:"ctrl188",t:"Controls: more fill-ins",c:"15 cards given a fill-in word (higher damping, less overshoot; the hold is half a period late). See if the blanks feel fair.",go:["lesson","ctrl-pid-4"]})}catch(e){}

/* ctrl-feedback-1 card 4: Fill */
rc98("ctrl-feedback-1",3,{"p": [{"t": "p", "x": "Feedback isn't free. It costs three things."}, {"t": "p", "x": "**A sensor**: extra parts, cost, and one more thing that can fail."}, {"t": "p", "x": "**Noise**: the loop acts on what the sensor reports, so sensor noise reaches the actuator."}, {"t": "p", "x": "**Instability**: badly tuned gains can make a plant that is stable on its own [[oscillate]]."}]});
/* ctrl-feedback-2 card 1: Fill */
rc98("ctrl-feedback-2",0,{"p": [{"t": "p", "x": "A **step** input jumps to a new value and stays there, like switching a heater on."}, {"t": "p", "x": "Many systems answer a step as a **first-order lag**: a heater, an RC circuit, a motor's speed."}, {"t": "p", "x": "The output rises [[fastest]] at the start, then levels off at a new steady value."}]});
/* ctrl-feedback-3 card 1: Fill */
rc98("ctrl-feedback-3",0,{"p": [{"t": "eq", "lab": "Proportional control", "eq": "u = K_p e", "vars": [["u", "command"], ["K_p", "proportional gain"], ["e", "error"]]}, {"t": "p", "x": "More error, [[more push]]. Zero error, zero push."}, {"t": "p", "x": "Simple, but against a constant setpoint it leaves a steady error, called the **offset**."}]});
/* ctrl-feedback-4 card 1: Fill */
rc98("ctrl-feedback-4",0,{"p": [{"t": "p", "x": "Many closed loops behave like a mass, spring and damper. Two numbers describe their step response."}, [{"t": "term", "s": "ζ", "x": "**Damping ratio**: how fast oscillation dies out. At 1 and above, there's no overshoot."}, {"t": "term", "s": "ωₙ", "x": "**Natural frequency**: how fast it would oscillate with no damping, in rad/s."}], {"t": "take", "x": "Higher ζ, [[less]] overshoot. Higher ω_n, faster response."}]});
/* ctrl-pid-1 card 3: Fill */
rc98("ctrl-pid-1",2,{"p": [{"t": "p", "x": "**Windup** starts when the actuator saturates: it is already at its limit, like a heater at 100 %."}, {"t": "chain", "items": ["heater at 100 %", "error stays", "integral keeps growing", "error flips", "slow unwind"], "hl": 2}, {"t": "p", "x": "When the error finally flips sign, the oversized integral takes a [[long]] time to unwind, and the output overshoots far."}]});
/* ctrl-pid-1 card 4: Fill */
rc98("ctrl-pid-1",3,{"p": [{"t": "p", "x": "**Anti-windup** limits the integral while the actuator is saturated. Two common ways:"}, [{"t": "p", "x": "**Clamping**: hold the integral at a set limit."}, {"t": "p", "x": "**Conditional integration**: stop integrating while the output is saturated."}], {"t": "take", "x": "The integral stays [[small]], ready to act as soon as the actuator comes off its limit."}]});
/* ctrl-pid-2 card 3: Fill (contrast with low) */
rc98("ctrl-pid-2",2,{"p": [{"t": "p", "x": "Real D terms pass the derivative through a **low-pass filter**."}, {"t": "p", "x": "Its corner is often 5–10 × the loop bandwidth: [[high]] enough to keep the braking, low enough to cut most noise."}]});
/* ctrl-pid-3 card 2: Fill (10 dB = 10^(10/20) ≈ 3.16) */
rc98("ctrl-pid-3",1,{"p": [{"t": "p", "x": "Two margins say how far the loop is from that edge."}, [{"t": "pc", "l": "Gain margin", "c": "extra gain allowed, where phase = −180°", "v": "e.g. 10 dB"}, {"t": "pc", "l": "Phase margin", "c": "extra lag allowed, where gain = 0 dB", "v": "e.g. 50°"}], {"t": "take", "x": "A 10 dB gain margin means the gain could [[rise]] about 3.2× before the loop oscillates."}]});
/* ctrl-pid-4 card 1: Fill */
rc98("ctrl-pid-4",0,{"p": [{"t": "p", "x": "A digital controller runs the same cycle every sample period $T_s$."}, {"t": "chain", "items": ["sample y", "compute u", "update output", "hold"], "hl": 3}, {"t": "p", "x": "A **zero-order hold** keeps $u$ constant until the next update. On average the output is [[half]] a period late, so the hold acts like a delay of about $T_s/2$."}]});
/* ctrl-exam-1 card 1: Fill */
rc98("ctrl-exam-1",0,{"p": [{"t": "p", "x": "The **Routh table** is a small table that shows, without solving for the roots, when raising the feedback gain makes oscillations [[grow]]."}, {"t": "p", "x": "The question here: how high can the gain $K$ go before the loop goes unstable?"}]});
/* ctrl-exam-1 card 5: Fill */
rc98("ctrl-exam-1",4,{"p": [{"t": "giv", "lab": "Fixed gain", "rows": [["K", "10", "s^{−3}"]]}, {"t": "step", "f": "s^1 entry: (30 − 10) / 6", "v": "3.333", "u": "s^{−2}"}, {"t": "p", "x": "First column: 1, 6, 3.333, 10. All positive, so the loop is [[stable]]."}, {"t": "p", "x": "Starting at rest with a unit-step command, the output settles to exactly 1: the closed-loop gain at $s = 0$ is $K/K = 1$."}]});
/* ctrl-exam-3 card 1: fluency (grammar) */
rc98("ctrl-exam-3",0,{"p": [{"t": "p", "x": "A hovering vehicle needs thrust even when it isn't moving, just to hold up its weight."}, {"t": "p", "x": "So the controller must supply that thrust somehow, and how it does so decides the steady error."}]});
/* ctrl-exam-3 card 4: Fill */
rc98("ctrl-exam-3",3,{"p": [{"t": "giv", "lab": "Demo gains", "rows": [["K_p", "40", "N/m"], ["K_d", "10", "N·s/m"], ["z_{ref}", "1", "m"]]}, [{"t": "p", "x": "At rest, $K_p e = m g$:"}, {"t": "step", "f": "e_{ss} = 11.77 / 40", "v": "0.2943", "u": "m"}], {"t": "step", "f": "z = 1 − 0.2943", "v": "0.7057", "u": "m", "fin": 1}, {"t": "p", "x": "It hovers about 29 cm [[below]] the target."}]});
/* ctrl-exam-3 card 6: Fill */
rc98("ctrl-exam-3",5,{"p": [{"t": "eq", "lab": "PID stability", "eq": "K_i > 0  and  K_d K_p > m K_i", "cap": "positive m, K_p, K_d; linear, unsaturated"}, [{"t": "step", "f": "K_d K_p = 10 × 40", "v": "400", "u": ""}, {"t": "step", "f": "m K_i = 1.2 × 40", "v": "48", "u": ""}], {"t": "p", "x": "400 > 48, so with $K_i$ = 40 the error tends to [[zero]]. At $K_i$ = 0 it is PD again, and the offset returns."}]});
/* ctrl-exam-4 card 1: Fill */
rc98("ctrl-exam-4",0,{"p": [{"t": "p", "x": "Response limits, such as maximum overshoot and settling time, can be turned into a region of the complex plane."}, {"t": "p", "x": "Put the system's poles [[inside]] it and the response meets the limits."}]});
