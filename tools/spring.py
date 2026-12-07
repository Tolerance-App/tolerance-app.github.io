# Spring curves for UI motion (docs/MOTION_PLAN.md).
# A damped spring (mass 1, start at rest) sampled into a CSS linear() easing, plus the duration it needs.
#   python tools/spring.py              -> the app's three springs (default 170/21, snap 300/25, soft 140/21)
#   python tools/spring.py 220 24       -> any stiffness/damping
# Duration = time until the spring stays within 0.5 % of rest. Points are kept where straight-line
# interpolation would be off by more than 0.3 % (Ramer-Douglas-Peucker), so each curve is ~20 points.
import math, sys

def spring(k, c, m=1.0, eps=0.005, tol=0.003):
    wn = math.sqrt(k / m)                      # natural frequency, rad/s
    z = c / (2 * math.sqrt(k * m))             # damping ratio (needs 0 < z < 1)
    wd = wn * math.sqrt(1 - z * z)             # damped frequency, rad/s
    x = lambda t: 1 - math.exp(-z * wn * t) * (math.cos(wd * t) + z * wn / wd * math.sin(wd * t))
    dt = 0.0005
    T = max(i * dt for i in range(int(2 / dt)) if abs(1 - x(i * dt)) > eps)
    overshoot = math.exp(-z * math.pi / math.sqrt(1 - z * z))
    N = 400
    pts = [(i / N, x(i / N * T)) for i in range(N + 1)]
    pts[-1] = (1.0, 1.0)

    def keep(a, b):
        (ta, xa), (tb, xb) = pts[a], pts[b]
        err, i = max((abs(pts[i][1] - (xa + (xb - xa) * (pts[i][0] - ta) / (tb - ta))), i) for i in range(a + 1, b)) if b > a + 1 else (0, a)
        return keep(a, i) + keep(i, b)[1:] if err > tol else [a, b]

    stops = ["0" if i == 0 else "1" if i == N else f"{pts[i][1]:.3f} {pts[i][0] * 100:.1f}%" for i in keep(0, N)]
    return z, T, overshoot, "linear(" + ",".join(stops) + ")"

if __name__ == "__main__":
    runs = [(float(sys.argv[1]), float(sys.argv[2]), "custom")] if len(sys.argv) == 3 else \
           [(170, 21, "--sp"), (300, 25, "--sp-snap"), (140, 21, "--sp-soft")]
    for k, c, name in runs:
        z, T, os_, css = spring(k, c)
        print(f"/* {name}: k {k:g}, c {c:g}, damping ratio {z:.3f}, overshoot {os_ * 100:.1f} %, duration {T:.2f} s */")
        print(f"{name}:{css};{name}-t:{T:.2f}s;")
