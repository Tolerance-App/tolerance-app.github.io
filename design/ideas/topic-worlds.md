# Topic worlds (IMPORTANT idea, Seth 2026-12-04)

**The idea:** each topic lives in its own environment, shown as the Learn path's background while you're in that topic,
with lesson nodes sitting on places in the scene, like a game map. Scroll up and the scene changes to the next topic's
world. Duolingo does a flat version with a colour per unit; game base maps do a richer one.

## Recommendation: 3D-looking, not live 3D

- **Pre-render the 3D, ship images.** Build each world as a 3D scene (Blender or similar), render it to a tall image
  split into 2–3 depth layers (far, mid, near), and scroll the layers at slightly different speeds (parallax). You get
  real 3D lighting and depth, but the phone only draws a few images: no 3D engine, little battery use, works offline
  and in the App Store wrapper.
- **Why not live 3D (three.js / WebGL):** a lot of download on top of a ~1.4 MB app, warm phones, and slow older
  iPhones. It also fights the calm rule: a moving 3D world behind a lesson list pulls focus.
- **Calm by default:** dark, desaturated scenes, dimmed behind the path so text still passes contrast (the UI judge
  checks it). Motion only while scrolling, nothing idle-animated, and a still image under Reduce Motion.
- **The world is the map, not decoration:** nodes sit on real things in the scene (a bolt on the bench, a test section
  in the tunnel, a chip on the board). The current lesson glows softly (orange = "you are here"). Finished places turn
  blue.
- **One per unit (topic)**, with a matching theme colour for the unit banner and path spine. Courses have several
  units, so this is many scenes: start with one course, and reuse a base scene with props swapped per unit.

## Example worlds
Mechanical: machine shop → gear room → bolted-joint test rig. Aerospace: hangar → wind tunnel → launch pad.
Electrical: circuit bench → power substation. Controls: robot cell with a feedback loop. Civil: bridge site.
Materials: furnace/foundry and test lab. Code/CS: server room. Calculus/physics: abstract graph-paper and lab spaces.

## Steps
1. Mockups first: 2–3 screenshot mockups of Machine elements (the first Mechanical unit) in its world, for Seth to
   pick a style (more realistic vs more stylised; how dark). Placeholder art at first.
2. Prototype one unit in the app behind a flag (Seth only), check scroll smoothness on a real phone and contrast with
   tools/ui_judge.py.
3. Art pipeline (who makes the scenes, what size per layer, WebP/AVIF), then roll out course by course.

## Open questions for Seth
- Style: stylised low-poly (cleaner, cheaper, ages well) or realistic?
- Who makes the art: Seth in Blender, a hired artist, or generated then cleaned up?
- One world per unit (many) or per course (26, simpler)?
