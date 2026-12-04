# Drivetrain Frame Design

| | |
| --- | --- |
| Project | Departmental Autonomous Delivery Rover |
| Document | Drivetrain Frame Design |
| Revision | 1.1 |
| Date | 2026-12-04 |
| Requirements | [System Requirements Specification](../../docs/system-requirements.md) |
| Calculations | [Mechanical Design Calculations](design-calculations.md) |

## 1. Scope

This document gives the dimensions and layout of the drivetrain frame, the
position of the motors and wheels, and the cut list. It is the basis for the CAD model
and the fabrication drawings. Dimensions that depend on purchased parts are marked and
are to be confirmed in CAD once the parts are in hand.

## 2. Principal dimensions

| Dimension | Value | Notes |
| --- | --- | --- |
| Frame length | 525 mm | REQ-MECH-001 |
| Frame width | 425 mm | REQ-MECH-001 |
| Frame height | 90 mm | REQ-MECH-002 |
| Wheelbase | 300 mm | REQ-MECH-003 |
| Track | about 485 mm | Measured from the centre of the left tyre to the centre of the right tyre. Set by the motor mount and wheel. Confirm in CAD |
| Wheel diameter | 120 mm | |
| Overall length | 525 mm | The frame is longer than the wheels' extent of 420 mm |
| Overall width | about 525 mm | Outer face to outer face of the tyres: track plus one tyre width of 40 mm |
| Ground clearance | 37 mm | Section 4 |
| Height of frame top above ground | 127 mm | 37 mm + 90 mm |
| Tube | 6061 aluminium, 25 × 25 × 2 mm | |
| Floor sheet | Aluminium, 2 mm | |
| Motor mount plate | Aluminium, 4 mm | |

The team's original figure of 558.8 mm is the overall width over the outer faces of the
tyres. With 40 mm tyres that is a track of 518.8 mm. The adopted track of about
485 mm moves each wheel 17 mm closer to the frame. The frame keeps its full
525 mm × 425 mm size, and the overall width becomes equal to the frame length.

## 3. Layout

![Illustration of the drivetrain: two-layer frame, floor plate, motors, wheels, battery and motor drivers](images/drivetrain-layout.png)

The illustration shows the arrangement only. The battery, the motor drivers and the wheel
rims are simplified, and it is not a fabrication drawing.

### 3.1 Plan view

Not to scale. Dimensions in mm.

```text
                              FRONT

            |<------------------ 425 ------------------>|
            +-------------------------------------------+ ---
            |            front cross rails              |  |
            |                                           | 112.5
   +----+   |                                           |   +----+
   | FL |===# M                                       M #===| FR |  ---  front axle
   +----+   |                                           |   +----+   |
            |                                           |            |
            |            centre cross rails             |           300
            |                                           |            |
   +----+   |                                           |   +----+   |
   | RL |===# M                                       M #===| RR |  ---  rear axle
   +----+   |                                           |   +----+
            |                                           | 112.5
            |            rear cross rails               |  |
            +-------------------------------------------+ ---

     |<----------------------- 485 track ---------------------->|

   #  motor mount plate      M  motor, inside the frame      ===  motor shaft
```

### 3.2 Members

The frame has two layers joined by short posts.

| Layer | Members | Position |
| --- | --- | --- |
| Top | Two side rails, full length. Three cross rails between them: front, centre and rear | Top faces at 90 mm |
| Bottom | Three cross rails, full width: front, centre and rear. There are no bottom side rails | Resting on the floor sheet |
| Posts | Six: one at each corner and one at the middle of each side | Between the bottom cross rails and the top side rails |
| Floor | One sheet, 525 mm × 425 mm | Fixed to the underside of the bottom cross rails |
| Motor mounts | Four plates, one at each wheel | Welded to the outside face of the top side rail and to the edge of the floor sheet |

The bottom layer has no side rails so that the motors can sit low, with their shafts
passing out through the open sides. The top side rails, the floor sheet and the motor
mount plates carry the load along each side.

### 3.3 Heights

Measured upwards from the underside of the floor sheet.

| Item | From (mm) | To (mm) |
| --- | --- | --- |
| Floor sheet | 0 | 2 |
| Bottom cross rails | 2 | 27 |
| Motor body, 37 mm diameter | 4.5 | 41.5 |
| Motor axis | 23 | |
| Posts | 27 | 65 |
| Top rails | 65 | 90 |

### 3.4 Section through a wheel

Not to scale. Viewed from the front, left side of the rover.

```text
                          top side rail
                            +-----+  ............ 90
                            |     |
                          #-+-----+  ............ 65
        tyre              #
      +-------+           #
      |       |           #-------------------+
      |    ===============#       motor       |  ... 23  motor axis
      |       |           #-------------------+
      +-------+           #=========================  0 to 2  floor sheet
                          #
   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~  ground, 37 below the floor

      #  motor mount plate, 4 mm
```

## 4. Ground clearance and the position of the floor

The wheel axis is 60 mm above the ground, so

$$\text{ground clearance} = 60 - \text{height of the motor axis above the frame underside}$$

Two positions for the floor sheet were compared.

| Arrangement | Motor axis above underside | Ground clearance | Steepest ramp the front of the frame clears |
| --- | --- | --- | --- |
| Floor sheet on top of the bottom rails, motor on the sheet | 25 + 2 + 18.5 = 45.5 mm | 14.5 mm | 7.6° |
| **Floor sheet under the bottom rails, motor on the sheet** | 2 + 2.5 + 18.5 = 23 mm | 37 mm | 20° |

The frame extends 112.5 mm ahead of the front axle, so its front edge reaches the foot of
a ramp before the wheels do. With the wheel of radius $r$ just touching a ramp of angle
$\alpha$, the front edge at overhang $e$ clears the ramp when

$$(e - r\tan\tfrac{\alpha}{2})\tan\alpha < \text{ground clearance}$$

With the floor on top of the bottom rails the frame would strike any ramp steeper than
7.6°, and the rover could not start up the 10° slope it is required to climb
(REQ-SYS-005). With the floor under the rails the limit is 20°. The second arrangement is
adopted. The motor still sits on the floor plate, as intended; the plate is moved from
the top of the bottom rails to their underside.

The angle the rover can cross at the crest of a ramp without grounding between the axles
is

$$2\arctan\left(\frac{2 \times 37}{300}\right) = 28°$$

## 5. Motor mounting

| Feature | Value |
| --- | --- |
| Mount plate | 60 mm wide × 88 mm tall × 4 mm, centred on each axle |
| Motor position | Body inside the frame, gearbox face against the inside of the plate |
| Hole for the gearbox boss | 13 mm diameter, centred 21 mm above the bottom edge of the plate |
| Fixing holes | Six M3 clearance holes on a 31 mm circle. Check against the purchased motor |
| Motor body support | The motor rests on a 2.5 mm pad on the floor sheet and is held by a strap or clip |
| Shaft overhang, gearbox face to wheel centre | about 30 mm: 4 mm plate, 6 mm gap, half of a 40 mm tyre |
| Shaft bending stress at this overhang | 156 MPa under the dynamic load |

The six holes are drilled in the plate before it is welded on. The overhang and the track
depend on the hex adapter and the rim and are to be confirmed in CAD.

## 6. Equipment layout

| Zone | Contents |
| --- | --- |
| Bay ahead of the centre cross rail | Battery and BMS, on the centre line |
| Bay behind the centre cross rail | Motor drivers, bus bars, fuses, regulators |
| Outer edges at each axle | Motors |
| Top rails | Mounting points for the upper body, isolator switch and emergency stop button |
| Front and rear top cross rails | Bumper mountings |

Each bay is 225 mm long. Between the motors it is about 220 mm wide. Placing the battery
ahead of the centre and the electronics behind it keeps the centre of gravity near the
middle of the wheelbase.

Six mounting points for the upper body are planned: M5 threaded inserts in the top
rails at the four corners and at the middle of each side. The positions are to be agreed
with the upper body design (OI-03).

Each bumper is a light strip across the full width, held off the cross rail on a hinge or
springs, with a microswitch behind each end. Two M4 threaded inserts in the outer face of
each cross rail, 100 mm in from each end, carry it.

## 7. Cut list

### 7.1 Tube, 6061 aluminium, 25 × 25 × 2 mm

| Part | Quantity | Length (mm) | Total (mm) |
| --- | --- | --- | --- |
| Top side rail | 2 | 525 | 1 050 |
| Top cross rail | 3 | 375 | 1 125 |
| Bottom cross rail | 3 | 425 | 1 275 |
| Post | 6 | 38 | 228 |
| **Total** | **14** | | **3 678** |

All cuts are square. One 6 m length of tube is enough, with material left over for test
welds.

### 7.2 Sheet and plate

| Part | Quantity | Size (mm) | Material |
| --- | --- | --- | --- |
| Floor sheet | 1 | 525 × 425 × 2 | Aluminium |
| Motor mount plate | 4 | 60 × 88 × 4 | Aluminium |

### 7.3 Mass

| Part | Mass (kg) |
| --- | --- |
| Tube, 3.68 m at 0.50 kg/m | 1.83 |
| Floor sheet | 1.20 |
| Motor mount plates | 0.23 |
| **Frame total** | **3.26** |

## 8. Fabrication notes

- Weld the top layer first on a flat surface and check that the diagonals are equal
  before welding the posts.
- Welding softens 6061 near the joint. The frame tube check in the Mechanical Design
  Calculations, section 9, allows for this.
- Drill the motor mount plates as a stack so that the four hole patterns match.
- The two motor mount plates on each side must be parallel and at the same height, or the
  wheels on that side will not run true.
- The floor sheet may be stitch welded or riveted to the bottom cross rails.

## 9. Revision history

| Revision | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-04 | First issue |
| 1.1 | 2026-12-04 | Bumper mountings added |
