# Drivetrain Frame Design

| | |
| --- | --- |
| Project | Departmental Autonomous Delivery Rover |
| Document | Drivetrain Frame Design |
| Revision | 1.4 |
| Date | 2026-12-08 |
| Requirements | [System Requirements Specification](../../docs/system-requirements.md) |
| Calculations | [Mechanical Design Calculations](design-calculations.md) |

## 1. Scope

This document gives the dimensions and layout of the drivetrain frame, how the motors and
wheels are mounted, how each joint is made, and the cut list. It is the basis for the CAD
model and the fabrication drawings. Dimensions that depend on purchased parts are marked
and are to be confirmed once the parts are in hand.

This is the second design of the frame. Section 10 records what the design review found
wrong with the first one, what was considered, and what changed.

## 2. Principal dimensions

| Dimension | Value | Notes |
| --- | --- | --- |
| Frame length | 525 mm | REQ-MECH-001. About 565 mm over the bumpers |
| Frame width | 425 mm | REQ-MECH-001 |
| Frame height | 90 mm | REQ-MECH-002 |
| Wheelbase | 300 mm | REQ-MECH-003 |
| Track | about 480 mm | Measured from the centre of the left tyre to the centre of the right tyre |
| Overall width | about 520 mm | Outer face to outer face of the tyres |
| Wheel diameter | 120 mm | Tyre width 40 mm |
| Ground clearance | about 35 mm | Set by the motor bracket. Section 5 |
| Height of frame top above ground | about 125 mm | |
| Tube | 6061 aluminium, 25 × 25 × 2 mm | |
| Floor plate | Aluminium sheet, 405 × 425 × 2 mm | |
| Motor mounts | Bought L-brackets for 37 mm gear motors | Section 4 |

## 3. Layout

![Initial visual layout of the drivetrain](../initial-visual-layout/drivetrain.png)

This picture is the initial visual layout, made before the CAD work. The same layout can
be turned, taken apart and inspected part by part in the
[3D viewer](../3d-viewer/index.html). Both the picture and the viewer are for visual
reference only. The CAD files in [`../cad/`](../cad) are the design.

### 3.1 Members

The frame has two layers of tube joined by short posts, with the floor plate underneath.

| Layer | Members | Position |
| --- | --- | --- |
| Top | Two side rails, full length. Three cross rails between them: front, middle and back | 65 mm to 90 mm |
| Posts | Ten: one standing on each end of each bottom cross tube | 27 mm to 65 mm |
| Bottom | Five cross tubes, full width: two at each axle and one in the middle | 2 mm to 27 mm |
| Floor | One sheet, riveted to the underside of the five bottom cross tubes | 0 mm to 2 mm |

Heights are measured upwards from the underside of the floor plate.

The bottom layer has no tubes along the sides. At each axle, one bottom cross tube sits
just in front of the motors and one just behind, 55 mm apart. The motor brackets stand on
the floor in that gap, and the motor shafts pass out through the open sides.

### 3.2 Bottom layer, seen from above

Not to scale. Dimensions in mm. T1 to T5 are the bottom cross tubes and M marks a motor.

```text
       60    25   55   25      85      25      85      25   55   25    60
    |<---->|<-->|<-->|<-->|<------->|<-->|<------->|<-->|<-->|<-->|<---->|

    :      +----+    +----+         +----+         +----+    +----+      :
    :      |    | M  |    |         |    |         |    | M  |    |      :
    : open | T1 |    | T2 |  rear   | T3 |  front  | T4 |    | T5 | open :
    : end  |    |    |    |  bay    |    |  bay    |    |    |    | end  :
    :      |    | M  |    |         |    |         |    | M  |    |      :
    :      +----+    +----+         +----+         +----+    +----+      :

   REAR            ^                                      ^            FRONT
               rear axle                             front axle
```

The floor plate runs from the outside of T1 to the outside of T5, 405 mm. The last 60 mm
at each end of the frame is open underneath.

### 3.3 Positions along the frame

Measured from the front edge of the frame.

| Item | From (mm) | To (mm) |
| --- | --- | --- |
| Top cross rail, front | 0 | 25 |
| Bottom cross tube T5, front axle, outer | 60 | 85 |
| Front axle | 112.5 | |
| Bottom cross tube T4, front axle, inner | 140 | 165 |
| Front bay | 165 | 250 |
| Bottom cross tube T3 and top cross rail, middle | 250 | 275 |
| Rear bay | 275 | 360 |
| Bottom cross tube T2, rear axle, inner | 360 | 385 |
| Rear axle | 412.5 | |
| Bottom cross tube T1, rear axle, outer | 440 | 465 |
| Top cross rail, back | 500 | 525 |
| Floor plate | 60 | 465 |

### 3.4 One side, seen from outside

Not to scale. The front is to the right.

```text
   +===========================================================+   top side rail
   |      |          |             |             |          |      |
   |     post       post          post          post       post    |   posts
   |      |          |             |             |          |      |
         [T1]  (M)  [T2]          [T3]          [T4]  (M)  [T5]        bottom cross tubes
         ----------------------------------------------------        floor plate
```

## 4. Motor mounting

### 4.1 How a motor is held

Each motor is carried by a bought L-bracket. The bracket has an upright face and a flat
base.

- **The base** stands on the floor plate in the 55 mm gap between the two axle tubes.
  Four bolts through the floor hold it down.
- **The face** stands at the edge of the floor, at the side of the frame. It has a centre
  hole and six small holes around it.
- **The motor** lies on its side inside the frame. Its flat front face sits tight against
  the inside of the bracket's face. Only the shaft, and the 12 mm boss around it, pass
  through the centre hole. The motor body does not pass through the bracket.
- **Six M3 screws** go in from outside, through the six holes in the bracket, into the
  threaded holes in the motor's face.
- **A strap and a pad** steady the back end of the motor on the floor.

The bracket does not reach the top side rail and is not fixed to it. The wheel load goes
through the bracket into the floor, and from the floor into the two tubes beside it.

```text
   Cut through the frame at an axle, seen from the front. Left side of the rover.

        OUTSIDE                              INSIDE the frame

                                   +-------+
                                   |  top  |   65 to 90
                                   | side  |
                                   | rail  |
                                   +-------+
                 bracket face
       tyre           |
     +------+         |+-----------------------------+
     |      |   shaft ||                             |
     |   =============||    motor, lying on its side |   axis at 25
     |      |         ||                             |
     +------+         |+-----------------------------+
                      |_____bracket base_____    [pad]
   ======================o=========o=============================   floor plate, 0 to 2
                         bolts through the floor
```

### 4.2 The bracket to buy

| Requirement | Value |
| --- | --- |
| Type | L-bracket for 37 mm gear motors: six M3 holes on a 31 mm circle, centre hole of 12 mm or more |
| Material | Steel of 2.5 mm or more, or machined aluminium. Thin stamped aluminium brackets bend under this load |
| Width | 50 mm or less, to fit the 55 mm gap between the tubes |
| Height of the motor axis above the underside of the base | 28 mm or less. 23 mm gives the 35 mm ground clearance used in this document |

The brackets are to be bought before the bottom cross tubes are welded in, so that the
gap can be set from the real part. If the bracket is wider than 50 mm, the two tubes at
each axle are moved apart to leave the bracket's width plus 5 mm.

### 4.3 Fixings

| Joint | Fixing | Notes |
| --- | --- | --- |
| Bracket to floor | 4 × M3 × 10 bolts, washers and nyloc nuts | Bolt heads under the floor, nuts on top inside the frame. A nut underneath would take 4 mm off the ground clearance. Mark the holes through the bracket |
| Motor to bracket | 6 × M3 screws, thread-locked | The threaded holes in the motor are about 4 mm deep. Use the screws supplied with the bracket, or check that they enter the motor by 3 mm to 4 mm and no more |
| Motor strap | Conduit saddle clip or two cable ties, over the motor can | Over the dark middle section of the motor, not the encoder. Snug, not tight |
| Motor pad | Rubber, about 4.5 mm thick | Under the motor, below the strap. It fills the gap between the motor and the floor |
| Hex adapter to shaft | Grub screw on the flat of the shaft, thread-locked | The fastener most likely to work loose. Check it after the first hour of driving |
| Wheel to adapter | M4 nyloc nut | |

A line of paint across each screw head and the part beside it shows at a glance whether
a screw has turned.

### 4.4 Wheel position

| Item | Value |
| --- | --- |
| Bracket face | At the edge of the floor, level with the side of the frame |
| Gap from the bracket face to the tyre | 7 mm |
| Wheel centre from the side of the frame | 27 mm: 7 mm gap and half of a 40 mm tyre |
| Track | 425 + 27 + 27 = 479 mm, about 480 mm |
| Shaft overhang, gearbox face to wheel centre | 30 mm: 3 mm bracket, 7 mm gap, 20 mm half tyre |
| Shaft bending stress at this overhang | 156 MPa on a hard bump |

The track and the overhang depend on the hex adapter and the rim and are to be confirmed
on the real parts.

## 5. Ground clearance and ramps

The wheel axis is 60 mm above the ground. The floor plate is 2 mm thick, and the bracket
sets the height of the motor axis above the floor.

$$\text{ground clearance} = 60 - 2 - \text{height of the motor axis above the underside of the bracket}$$

| Axis height of the bracket | Ground clearance |
| --- | --- |
| 21 mm | 37 mm |
| 23 mm | 35 mm |
| 25 mm | 33 mm |
| 28 mm | 30 mm, the minimum allowed by REQ-MECH-012 |

The floor plate ends 60 mm behind the front of the frame and 52.5 mm ahead of the front
axle, which is less than the wheel's 60 mm radius. On a ramp the front wheels therefore
meet the slope before the floor does. The lowest part ahead of the wheels is the bumper,
about 80 mm above the ground, which clears ramps up to about 35°.

The angle the rover can cross at the crest of a ramp without grounding between the axles
is

$$2\arctan\left(\frac{2 \times 35}{300}\right) = 26°$$

## 6. Joints

| Joint | Method |
| --- | --- |
| Top cross rails to top side rails | Welded |
| Posts to bottom cross tubes and to top side rails | Welded |
| Floor plate to the underside of the bottom cross tubes | Riveted: 4 mm blind rivets about 45 mm apart, nine in each tube, set from below |
| Motor brackets to the floor plate | Bolted |
| Upper body to the top side rails | M5 threaded inserts, three in each rail. Positions to be agreed with the upper body design (OI-03) |
| Bumpers to the front and back top cross rails | M4 threaded inserts in the outer face of each rail, 100 mm in from each end |

The floor is riveted and not welded so that the thin sheet does not warp, and so that it
can be drilled out and removed.

## 7. Equipment layout

| Zone | Size | Contents |
| --- | --- | --- |
| Front bay, between T3 and T4 | 85 mm long, full width | Battery on the centre line. BMS, main fuse and servo converter on the left. Fuse block and the three small converters on the right |
| Rear bay, between T2 and T3 | 85 mm long, full width | Four motor drivers in a row, with the two bus bars between them |
| Gap between T4 and T5, and between T1 and T2 | 55 mm long | The motors and their brackets |
| Top rails, top face | | Upper body |
| Front and back top cross rails, outer face | | Bumpers |

The battery is 68 mm long and sits in the 85 mm front bay, held front and back by the
tubes. With the battery ahead of the middle tube and the motor drivers behind it, the
centre of gravity stays near the middle of the wheelbase.

The upper body covers the top of the frame and its sides come down over the top side
rails. Anything that has to be reached or that has to look outwards therefore mounts on
the upper body, not on the frame: the battery isolator switch, the emergency stop and the
four ultrasonic sensors. Their positions are set with the upper body design (OI-03).

### 7.1 Protection from water

The frame is open at the sides so that air can pass through it, and it is not sealed.
These measures keep rain, wheel spray and spills off the battery and electronics without
closing the frame up.

| Measure | Detail |
| --- | --- |
| Drain holes | Twelve 6 mm holes in the floor: two in each side of each bay, and one beside each motor. Drilled before the electronics are fitted |
| Pads | The battery, the BMS and the bus bars sit on pads or spacers 5 mm clear of the floor. The motor drivers and converters are on standoffs already |
| Side and end panels | Thin sheet, 1 mm aluminium or 2 mm to 3 mm acrylic, screwed on so that they come off for wiring. Side panels run from the floor to 10 mm below the top side rail and are notched around each motor bracket. End panels stand on the outer bottom cross tubes. They add about 0.3 kg |
| Air gap | The 10 mm left open above each side panel lets air through. The upper body's side comes down over it, so water runs past |

The frame holds 25 W to 40 W of heat from the motors and electronics. Closed up
completely it would reach 55 °C to 60 °C inside on a hot day, which is at the limit for
the battery, so the air gap is not to be sealed. With it, the drivetrain needs no fan.
The temperature inside is to be checked after a long run in hot weather, using the BMS
temperature probe taped to the battery.

There is 7 mm between the side of the frame and each tyre. A side panel and the side of
the upper body take about 3.5 mm of it.

Each bumper is a light strip across the full width, held off the cross rail on two
springs, with a microswitch behind each end.

## 8. Cut list

### 8.1 Tube, 6061 aluminium, 25 × 25 × 2 mm

| Part | Quantity | Length (mm) | Total (mm) |
| --- | --- | --- | --- |
| Top side rail | 2 | 525 | 1 050 |
| Top cross rail | 3 | 375 | 1 125 |
| Bottom cross tube | 5 | 425 | 2 125 |
| Post | 10 | 38 | 380 |
| **Total** | **20** | | **4 680** |

All cuts are square. One 6 m length of tube is enough, with about 1.2 m left over for
test welds.

### 8.2 Sheet

| Part | Quantity | Size (mm) | Material |
| --- | --- | --- | --- |
| Floor plate | 1 | 405 × 425 × 2 | Aluminium |

### 8.3 Bought hardware

| Part | Quantity |
| --- | --- |
| L-bracket for 37 mm gear motors, steel or machined aluminium | 4 |
| M3 × 10 bolt, washer and nyloc nut | 16 |
| Blind rivet, 4 mm, grip 3 mm to 5 mm | 50 |
| M5 threaded insert | 6 |
| M4 threaded insert | 4 |
| Conduit saddle clip for 38 mm, or cable ties | 4 |
| Rubber pad, about 25 × 25 × 4.5 mm | 4 |
| Thread-locking fluid, medium strength | 1 bottle |

### 8.4 Mass

| Part | Mass (kg) |
| --- | --- |
| Tube, 4.68 m at 0.50 kg/m | 2.33 |
| Floor plate | 0.93 |
| Brackets and fixings | 0.15 |
| **Frame total** | **3.41** |

## 9. Assembly order

1. Cut the tube to the cut list and deburr the ends.
2. Weld the top layer on a flat surface: the two side rails and the three cross rails.
   Check that the two diagonals are equal before finishing the welds.
3. Weld a post onto each end of each bottom cross tube, square to it. This makes five
   U-shaped pieces.
4. Turn the top layer upside down. Stand the five U-shaped pieces on it at the positions
   in section 3.3, set the 55 mm gaps with a bracket, tack them, check them, and weld the
   posts to the side rails.
5. Drill through the floor plate and the bottom wall of each tube together, and rivet the
   floor on from below. Drill the twelve drain holes.
6. Stand each bracket in its gap with its face level with the edge of the floor. Mark
   the four holes through the bracket, drill them, and bolt the bracket down.
7. Fit the motors, pads and straps, then the hex adapters and the wheels.

Points to watch:

- Welding softens 6061 near the joint. The frame tube check in the Mechanical Design
  Calculations, section 9, allows for this.
- The two brackets on one axle must be in line, or the wheels will not run true. A
  straight bar through both centre holes shows it.
- The two brackets on one side must be at the same height.

## 10. Design history: what changed and why

### 10.1 The first design

Revisions 1.0 and 1.1 of this document described a different frame:

- three bottom cross tubes, at the front, the middle and the back, with six posts;
- no tube near the motors: each motor sat mid-way along a 225 mm stretch of floor;
- each motor bolted to a custom-made 4 mm plate, 60 mm × 88 mm, welded along its top to the
  side of the top rail and along its bottom to the edge of the 2 mm floor;
- the floor running the full 525 mm, welded or riveted;
- the isolator switch and the emergency stop on top of the frame.

### 10.2 What the design review found

The first design was reviewed while it was being modelled in CAD, before any material was
cut. The review found eight problems.

| Problem | How it showed up | What it would have meant |
| --- | --- | --- |
| The floor had no support at the motors. Its side edges were unsupported for 225 mm between cross tubes, at all four motor positions | In the CAD model: there was nothing under or beside the floor where each motor sat, and 2 mm looked too thin to carry a wheel there | A floor that flexed at each wheel, and a motor plate with nothing solid to join at its bottom edge |
| Each motor plate was properly held only along its top 25 mm. Its bottom edge joined a 4 mm plate to the edge of a 2 mm sheet, which is a poor weld | Looking at how the plate would actually be welded on | Every wheel load carried by one short weld |
| Each motor plate needed a centre hole and six screw holes in exactly the right places, four times over | Planning how to make it: the workshop can cut, weld and rivet reliably, but cannot drill a pattern that accurately | Motors that did not sit square, or screws that would not start |
| Welding a sheet as thin and as large as the floor distorts it | Planning the welding | A buckled floor |
| The screws holding each motor could work loose with vibration, since the rover has no suspension | Asking what holds the motor once the rover is driving | A motor coming loose in use. The first design said nothing about it |
| The isolator switch, the emergency stop and the ultrasonic sensors sat on the top rails | Seeing the frame in 3D with the upper body in mind. Moving the switches to the side of the rail was tried first; sketching the upper body showed that its side covers that rail too | Switches out of reach and sensors blind, buried under the upper body |
| The open frame left the battery and electronics exposed to rain, wheel spray and spills from the cargo | Asking what covers the open ends | Water on the battery |
| The document did not make clear how the plate, the motor and the top rail fitted together | Trying to model the mount from the document | A frame built from a guess |

### 10.3 Why the calculation had not caught it

The first design had passed its check. The plate, held by its top weld alone, carried
about 21 MPa on a hard bump against 110 MPa for welded 6061, and tilted about 0.4°.

The arithmetic was right, but the check asked only whether the part would break under
driving loads if it was made perfectly. It did not ask whether it could be made, what
repeated loading does to a single weld in aluminium, what a knock from the side does, or
what the unsupported floor beside it would do. A design that holds on paper and cannot be
built reliably is not a sound design. Modelling the frame and planning how to build it
caught what the calculation alone had not.

### 10.4 What was considered

| Option | Outcome | Reason |
| --- | --- | --- |
| Keep the welded plates and add short bottom side tubes each side of each motor, with wider plates welded to them | Not adopted | About 0.5 kg more, and still four custom plates to make |
| Keep the welded plates and tie the bottom of each to the floor with a riveted angle | Not adopted | Still four custom plates to make |
| Keep the welded plates and use a bought bracket as a drilling guide | Not adopted | It still leaves custom parts to make, and each plate still hangs on one weld |
| Bought brackets on a 3 mm floor, with the tubes as they were | Not adopted | About 0.6 kg more, and the floor would still flex about 2 mm at each wheel on a hard bump |
| Bought brackets, with a bottom cross tube each side of each motor | **Adopted** | No custom parts. The floor under each bracket spans 55 mm instead of 225 mm |
| A middle bottom cross tube as well | **Adopted** | Without it the floor would be riveted only at the two axles, with nothing under its middle. The tube gives it a line of rivets there, and the span under the battery falls from 195 mm to 85 mm for about 0.25 kg |
| A top cross rail over every bottom tube, seven in all | Not adopted | About 0.75 kg more, and gaps of only 55 mm to 85 mm to reach the battery and electronics from above |
| A top cross rail over each outer bottom tube, five in all | Not adopted | About 0.37 kg more, for stiffness the frame does not need |

### 10.5 What changed

| Item | First design | This design |
| --- | --- | --- |
| Motor mounts | Four custom-made welded plates | Four bought brackets, bolted through the floor |
| Wheel load goes into | The top side rail, through one weld on each plate | Two bottom cross tubes beside each motor, and the posts on their ends |
| Bottom cross tubes | 3 | 5 |
| Posts | 6 | 10 |
| Top cross rails | 3 | 3 |
| Floor plate | 525 mm long, welded or riveted | 405 mm long, riveted |
| Longest unsupported span of floor | 225 mm, at the motors | 85 mm; 55 mm at the motors |
| Tube used | 3.68 m in 14 pieces | 4.68 m in 20 pieces |
| Frame mass | 3.26 kg | 3.41 kg |
| Rover with payload | 12.7 kg | 12.8 kg, or 13.1 kg with the splash panels |
| Ground clearance | 37 mm | about 35 mm, set by the bracket |
| Track | about 485 mm | about 480 mm |
| Motor screws and adapter screws | Not addressed | Thread-locked, with paint marks to show movement |
| Isolator switch, emergency stop and ultrasonic sensors | On top of the frame | On the upper body. They are no longer drawn on the drivetrain |
| Water | Not addressed | Drain holes, pads under the battery, and screwed-on side and end panels with an air gap |
| Description of the motor mounting | A table of dimensions | Section 4, with a cross-section, and the 3D viewer |

The change costs about 0.15 kg, 2 mm of ground clearance and six more pieces of tube to
cut and weld. It removes every custom-made part from the frame.

### 10.6 Earlier corrections

Two earlier changes belong in the same record. Both were made before revision 1.0.

| What was wrong | How it showed up | What changed |
| --- | --- | --- |
| The first concept had the floor plate on top of the bottom tubes, with the motors sitting on it | The ground clearance calculation: 14.5 mm, with the front of the frame striking any ramp steeper than 7.6° | The floor moved to the underside of the tubes |
| The figure of 558.8 mm, which is the overall width over the tyres, was used as the track in the first shaft load calculation | Checking how the figure had been measured | The shaft load, which had been overstated, was recalculated, and the wheels were brought in close to the frame |

## 11. Revision history

| Revision | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-04 | First issue |
| 1.1 | 2026-12-04 | Bumper mountings added |
| 1.2 | 2026-12-06 | Motor mounts changed from welded plates to bought brackets. Bottom layer changed to five cross tubes, two at each axle and one in the middle, with ten posts. Floor plate shortened to 405 mm and riveted. Track about 480 mm, ground clearance about 35 mm. Joints, fixings and assembly order added |
| 1.3 | 2026-12-06 | Isolator switch and emergency stop moved from the top of the frame to the outer face of the right side rail, facing sideways. Design history added as section 10 |
| 1.4 | 2026-12-08 | Isolator switch, emergency stop and ultrasonic sensors moved to the upper body and removed from the drivetrain layout. Protection from water added: drain holes, pads, and side and end panels with an air gap |
