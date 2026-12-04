# Mechanical Design Calculations

| | |
| --- | --- |
| Project | Departmental Autonomous Delivery Rover |
| Document | Mechanical Design Calculations: drivetrain |
| Revision | 1.0 |
| Date | 2026-12-04 |
| Requirements | [System Requirements Specification](../../docs/system-requirements.md) |
| Related | [Drivetrain Frame Design](frame-design.md) |

## 1. Scope

This document sizes the drive motors, checks the wheel mounting, sets out the mass
budget, and checks the frame tube and the stability of the rover. It covers the
drivetrain only.

## 2. Summary of results

| Result | Value | Section |
| --- | --- | --- |
| Wheel speed at 0.6 m/s | 95.5 rpm | 4 |
| Torque per wheel, level cruise | 0.11 N·m (1.1 kg·cm) | 5.1 |
| Torque per wheel, steady climb of 10° | 0.49 N·m (5.0 kg·cm) | 5.1 |
| Torque per wheel, pivot turn, 518.8 mm track | 1.13 N·m (11.5 kg·cm) | 5.2 |
| Torque per wheel, pivot turn, 480 mm track | 1.21 N·m (12.4 kg·cm) | 5.2 |
| Selected motor | 12 V, 90:1, 122 rpm, 38 kg·cm stall (DFRobot FIT0403) | 6 |
| JGB37-520, 1:90 | Marginal: turns at 89 % of stall torque | 6 |
| Wheel overhang from the motor face | about 30 mm, giving a track of about 485 mm | 7 |
| Ground clearance | 37 mm | 7 |
| Rover mass without payload | 9.7 kg | 8 |
| Total mass with 3 kg payload | 12.7 kg | 8 |
| Frame tube | 6061 aluminium, 25 × 25 × 2 mm. Safety factor 5.4 | 9 |
| Tip-over angle | 31° or more with the centre of gravity below 250 mm | 10 |

The team's target of 10 kg·cm per motor agrees with the pivot turn torque calculated
here.

## 3. Inputs and assumptions

### 3.1 Inputs from the requirements

| Symbol | Quantity | Value | Source |
| --- | --- | --- | --- |
| $m$ | Total mass with payload (design value) | 15 kg | REQ-SYS-001 |
| $v$ | Speed | 0.6 m/s (0.5 m/s minimum) | REQ-SYS-003, 004 |
| $\theta$ | Slope | 10° | REQ-SYS-005 |
| $a$ | Acceleration | 0.5 m/s² | REQ-SYS-007 |
| $r$ | Wheel radius | 0.060 m | REQ-MECH-005 |
| $L$ | Wheelbase | 0.300 m | REQ-MECH-003 |
| $B$ | Track | about 0.485 m. Checked at 0.480 m and 0.5188 m | REQ-MECH-004 |
| $V_{nom}$ | Nominal battery voltage | 11.1 V | REQ-ELEC-001 |

The calculations use the 15 kg limit, not the expected mass of 12.7 kg, so the
results carry a margin of about 18 % on load.

### 3.2 Assumptions

| Symbol | Quantity | Value | Basis |
| --- | --- | --- | --- |
| $g$ | Gravitational acceleration | 9.81 m/s² | |
| $C_{rr}$ | Rolling resistance coefficient | 0.05 | Soft, knobbly tyres on rough paving |
| $\mu$ | Tyre-to-ground friction coefficient | 0.8 | Rubber on dry concrete or paving |
| | Load sharing | Equal on all four wheels | Centre of gravity at the geometric centre |

Weight and wheel load:

$$W = m g = 15 \times 9.81 = 147.2\ \text{N}$$

$$N = \frac{W}{4} = 36.8\ \text{N per wheel}$$

Torque values are given in N·m, with kg·cm in brackets (1 kg·cm = 0.0981 N·m).

## 4. Wheel speed

$$\omega = \frac{v}{r} = \frac{0.6}{0.060} = 10.0\ \text{rad/s} = 95.5\ \text{rpm}$$

At the minimum speed of 0.5 m/s the wheel speed is 79.6 rpm.

## 5. Drive torque

### 5.1 Straight-line cases

The total tractive force is the sum of rolling resistance, the slope component of the
weight and the force to accelerate:

$$F = W\,(C_{rr}\cos\theta + \sin\theta) + m a$$

Torque and power per wheel:

$$T = \frac{F r}{4} \qquad P = \frac{F v}{4}$$

| Case | $F$ (N) | $T$ per wheel (N·m) | $T$ per wheel (kg·cm) | $P$ per wheel at 0.6 m/s (W) |
| --- | --- | --- | --- | --- |
| A. Level, constant speed | 7.4 | 0.110 | 1.1 | 1.1 |
| B. Level, accelerating | 14.9 | 0.223 | 2.3 | 2.2 |
| C. 10° slope, constant speed | 32.8 | 0.492 | 5.0 | 4.9 |
| D. 10° slope, accelerating from rest | 40.3 | 0.604 | 6.2 | 6.0 |

Traction check for case D. The friction coefficient needed to transmit the force is

$$\mu_{req} = \frac{F}{W\cos\theta} = \frac{40.3}{147.2 \times \cos 10°} = 0.28$$

This is well below the assumed 0.8, so the wheels will not spin on a 10° slope.

### 5.2 Pivot turn

In a skid-steer pivot turn the wheels are driven forwards on one side and backwards on
the other. Each wheel is also dragged sideways across the ground, and the friction from
that sideways sliding resists the turn.

Each wheel sits $L/2$ ahead of or behind the centre and $B/2$ to one side. The sideways
friction force on each wheel is at most $\mu N$ and acts at a lever arm of $L/2$. The
drive force $F_x$ on each wheel acts at a lever arm of $B/2$. Balancing the moments about
the centre for all four wheels:

$$4 F_x \frac{B}{2} = 4 \mu N \frac{L}{2} \quad\Rightarrow\quad F_x = \mu N \frac{L}{B}$$

Adding rolling resistance, the torque per wheel is

$$T_{pivot} = \left(\mu N \frac{L}{B} + C_{rr} N\right) r$$

| Track $B$ | $F_x$ (N) | $T_{pivot}$ (N·m) | $T_{pivot}$ (kg·cm) |
| --- | --- | --- | --- |
| 518.8 mm | 17.0 | 1.13 | 11.5 |
| 480 mm | 18.4 | 1.21 | 12.4 |

The pivot turn sets the peak torque. On a surface with more grip the torque rises in
proportion: at $\mu = 1.0$ and a 480 mm track it is 1.49 N·m (15.2 kg·cm). The motor
check in section 6 uses 1.21 N·m, the higher of the two design values. At the adopted
track of about 485 mm the torque is 1.20 N·m, so the check is slightly conservative.

## 6. Motor selection

### 6.1 Method

A brushed DC motor loses speed in proportion to the torque it delivers, from its no-load
speed $n_0$ at zero torque down to zero speed at its stall torque $T_s$. Both scale with
the supply voltage $V$:

$$n = n_0 \frac{V}{12} \left(1 - \frac{T}{T_s\,V/12}\right)$$

Each candidate is checked at the nominal battery voltage of 11.1 V against four criteria:

| Criterion | Requirement |
| --- | --- |
| Speed on level ground | at least 0.6 m/s (REQ-SYS-003) |
| Speed on level ground at 10 V, a nearly empty battery | at least 0.5 m/s (REQ-SYS-004) |
| Speed on a 10° slope | reported; at least 0.4 m/s is desirable |
| Pivot turn torque as a share of stall torque | 50 % or less, to keep current and heating moderate |

### 6.2 Candidates

All five are 12 V motors with a 37 mm gearbox, a 6 mm D-shaft and a quadrature encoder.

| Motor | No-load speed | Stall torque | Stall current | Price, each |
| --- | --- | --- | --- | --- |
| JGB37-520, 1:90 (team's supplier data) | 100 rpm | 15 kg·cm | 3.2 A | not confirmed |
| DFRobot FIT0403, 90:1 (model GB37Y3530-12V-90EN) | 122 rpm | 38 kg·cm | 7 A | US$29.00 |
| Pololu 37D 70:1, item 4754 | 150 rpm | 27 kg·cm | 5.5 A | US$60.95 |
| Pololu 37D 100:1, item 4755 | 100 rpm | 34 kg·cm | 5.5 A | US$60.95 |
| DFRobot FIT0186, 43.8:1 | 251 rpm | 18 kg·cm | 7 A | US$16.50 |

Prices are the manufacturers' list prices in December 2026 and exclude shipping and
import charges.

### 6.3 Results

| Motor | Level speed, 11.1 V | Level speed, 10 V | Speed on 10° slope | Pivot torque as share of stall | Current per motor in pivot turn | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| JGB37-520, 1:90 | 0.53 m/s | 0.48 m/s | 0.37 m/s | 89 % | 2.7 A | Marginal |
| DFRobot FIT0403 | 0.69 m/s | 0.62 m/s | 0.61 m/s | 35 % | 2.5 A | **Meets all** |
| Pololu 70:1 | 0.83 m/s | 0.75 m/s | 0.70 m/s | 50 % | 2.6 A | Meets all |
| Pololu 100:1 | 0.56 m/s | 0.50 m/s | 0.49 m/s | 39 % | 2.1 A | Below 0.6 m/s |
| DFRobot FIT0186 | 1.36 m/s | 1.22 m/s | 1.02 m/s | 74 % | 4.9 A | Too little torque margin |

### 6.4 Discussion

**JGB37-520, 1:90.** It moves the rover but with no margin. It does not reach 0.6 m/s,
it falls below 0.5 m/s on a low battery, and in a pivot turn it works at 89 % of its
stall torque. On a grippier surface the turn torque exceeds the stall torque and the
rover will not turn on the spot. Running near stall also overheats the motor.

The supplier figures for this motor do not agree with each other. A rated torque of
10 kg·cm at 85 rpm is an output of 8.7 W, but a motor with a 15 kg·cm stall torque and a
100 rpm no-load speed can deliver at most 3.9 W. The stall torque and no-load speed are
used here and the rated torque figure is disregarded.

**DFRobot FIT0403.** Selected. It meets every criterion, turns at about a third of its
stall torque, and holds 0.6 m/s on the 10° slope. Its rated torque of 8.7 kg·cm is close
to the team's 10 kg·cm target. The same motor is sold by other suppliers under the
model number GB37Y3530-12V-90EN.

**Pololu 70:1.** The best documented option and the fastest, at twice the price. The
manufacturer gives 10 kg·cm as its maximum recommended continuous load.

The selected motor has the same 37 mm gearbox, 6 mm D-shaft and M3 mounting pattern
as the JGB37-520, so the motor mounts and the 6 mm to 12 mm hex wheel adapters are
unchanged. Its body is longer, about 70 mm from the gearbox face to the back of the
encoder.

## 7. Wheel mounting, track and ground clearance

### 7.1 Shaft load

With no suspension, each wheel load passes through the motor's output shaft and gearbox
bearing. The bending moment on the shaft depends on how far the wheel's centre plane sits
from the gearbox face, the overhang $d$:

$$M = k N d \qquad \sigma = \frac{32 M}{\pi d_s^3}$$

where $k = 3$ is the dynamic factor for bumps (REQ-MECH-011) and $d_s = 6$ mm is the
shaft diameter.

| Overhang $d$ | Bending stress, static | Bending stress, dynamic |
| --- | --- | --- |
| 20 mm | 35 MPa | 104 MPa |
| 30 mm | 52 MPa | 156 MPa |
| 47 mm | 81 MPa | 244 MPa |

### 7.2 Track

The frame is 425 mm wide. The team's original overall width of 558.8 mm over the outer
faces of 40 mm tyres is a track of 518.8 mm, which puts each wheel centre 47 mm outside
the frame. At that overhang the dynamic stress is 244 MPa, a large share of the yield
strength of an ordinary steel shaft, and the flat on the D-shaft reduces the section
further. The wheel would also sit beyond the end of the motor shaft, carried only by a
long adapter.

Two arrangements resolve this:

1. **Mount the wheel directly on the motor shaft, close to the gearbox.** With the motor
   bolted to a mount plate on the side of the frame and a 12 mm hex adapter on the shaft,
   the overhang is about 30 mm and the track is about 485 mm. The dynamic bending stress
   is 156 MPa and the pivot turn torque is 1.20 N·m, which the selected motor meets
   with margin.
2. **Keep the 518.8 mm track** by setting each motor mount 17 mm further out on a
   spacer, so that the motor moves out with the wheel and the overhang stays at 30 mm.

Arrangement 1 is adopted. It needs no extra parts and no precision alignment. The frame
keeps its 525 mm × 425 mm size; only the wheels move 17 mm closer to it on each side. The
track is set by the motor and adapter dimensions and is to be confirmed in the CAD model
once the parts are chosen.

### 7.3 Ground clearance

The wheel axis is 60 mm above the ground. The clearance under the frame is 60 mm less the
height of the motor axis above the underside of the frame.

| Motor axis height above frame underside | Ground clearance |
| --- | --- |
| 45 mm (mid-height of the 90 mm frame) | 15 mm |
| 25 mm | 35 mm |
| 20 mm | 40 mm |

The motor is 37 mm in diameter, so its axis cannot be lower than about 20 mm above the
underside without the motor becoming the lowest point. A clearance of 35 mm to 40 mm is
the most this wheel size allows.

In the adopted layout the floor sheet is fixed under the bottom rails and the motor rests
on it, which puts the axis 23 mm above the underside and gives 37 mm of clearance. With
the sheet on top of the bottom rails the axis would be 45.5 mm up and the clearance
14.5 mm, and the front of the frame would strike a ramp steeper than 7.6°. The layout and
the ramp calculation are in the [Drivetrain Frame Design](frame-design.md), section 4.

## 8. Mass budget

The frame is 6061 aluminium tube, 25 × 25 × 2 mm, to the layout and cut list in the
[Drivetrain Frame Design](frame-design.md). Component masses marked as estimates are to
be replaced by weighed values.

| Item | Mass (kg) | Basis |
| --- | --- | --- |
| Frame tube, 3.68 m | 1.8 | 0.50 kg/m |
| Floor sheet, 525 × 425 × 2 mm | 1.2 | Aluminium, 2 700 kg/m³ |
| Motor mount plates, 4 off | 0.2 | 60 × 88 × 4 mm |
| Motors, 4 off | 0.8 | 205 g each, supplier data |
| Wheels: tyres, rims and adapters, 4 off | 0.5 | Estimate |
| Battery, 3S | 1.2 | Estimate |
| Motor drivers, converters, switch, bus bars, wiring | 1.1 | Estimate |
| Upper body, 3D printed | 2.0 | Estimate |
| Raspberry Pi, lidar, cellular module, sensors, servos | 0.5 | Estimate |
| Fasteners and brackets | 0.3 | Estimate |
| **Rover without payload** | **9.7** | |
| Payload | 3.0 | REQ-SYS-002 |
| **Total** | **12.7** | Limit 15 kg, target 12 kg |

The total is within the 15 kg limit with 2.3 kg in hand. It is 0.7 kg over the 12 kg
target. The frame itself is 3.3 kg with its floor and motor mounts. The printed upper
body is the most uncertain item and the best place to save mass: thin walls with ribs,
and no more enclosed volume than the cargo needs.

## 9. Frame tube check

The check takes the worst case for a single member: the whole rover weight, multiplied by
the dynamic factor of 3, applied as a point load at the middle of one 525 mm side rail
supported at its ends.

$$P = 3 W = 441\ \text{N} \qquad M = \frac{P l}{4} = \frac{441 \times 0.525}{4} = 57.9\ \text{N·m}$$

For a square tube of outside width $b$ and wall thickness $t$:

$$I = \frac{b^4 - (b - 2t)^4}{12} \qquad Z = \frac{I}{b/2} \qquad \sigma = \frac{M}{Z}$$

The yield strength of 6061-T6 is 240 MPa. Welding removes the heat treatment near the
joint, and the as-welded strength is taken as 110 MPa.

| Tube (mm) | Mass (kg/m) | $Z$ (mm³) | Stress (MPa) | Safety factor, parent metal | Safety factor, at a weld | Static deflection (mm) |
| --- | --- | --- | --- | --- | --- | --- |
| 20 × 20 × 1.5 | 0.30 | 637 | 90.9 | 2.6 | 1.2 | 1.0 |
| 25 × 25 × 1.5 | 0.38 | 1 042 | 55.6 | 4.3 | 2.0 | 0.5 |
| 25 × 25 × 2 | 0.50 | 1 308 | 44.3 | 5.4 | 2.5 | 0.4 |

The 25 × 25 × 2 mm tube meets the required safety factor of 3 (REQ-MECH-011) in the
parent metal. The real loading is much lighter than this case, because the weight is
shared between several members and the highest bending is at mid-span, away from the
welded corners. The 2 mm wall is also easier to weld and to drill and tap than 1.5 mm.

A rectangular tube of similar wall thickness, such as 40 × 20 × 2 mm on edge, is stiffer
and equally acceptable.

## 10. Stability

The rover tips when its centre of gravity passes over the line joining two wheel contact
points. With the centre of gravity at height $h$ above the ground and midway between the
wheels, the tip-over angle is

$$\phi = \arctan\left(\frac{\text{half of the wheel spacing}}{h}\right)$$

The wheelbase of 300 mm is shorter than the track, so tipping forwards or backwards is
the critical direction.

| Height of centre of gravity $h$ | Tip-over angle, front to back (half spacing 150 mm) | Tip-over angle, sideways (half spacing 240 mm) |
| --- | --- | --- |
| 200 mm | 37° | 50° |
| 250 mm | 31° | 44° |

The requirement of 20° (REQ-MECH-013) is met as long as the centre of gravity is below
410 mm. The battery, the heaviest single item, is on the frame floor, which keeps the
centre of gravity low. The cargo compartment should sit as low and as central as the
upper body allows, and the centre of gravity should be kept below 250 mm.

## 11. Revision history

| Revision | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-04 | First issue |
