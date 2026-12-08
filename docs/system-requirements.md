# System Requirements Specification

| | |
| --- | --- |
| Project | Departmental Autonomous Delivery Rover |
| Document | System Requirements Specification |
| Revision | 1.3 |
| Date | 2026-12-08 |
| Phase covered | Semester 1: drivetrain |

## 1. Purpose and scope

This document states what the rover must do and the limits it must be built within. The
mechanical and electrical calculations and the component selection are checked against
the requirements listed here.

This revision covers the drivetrain: the frame, wheels, motors, motor control and the
power system that feeds them. Requirements for navigation, the cargo body and the
software are included only where they affect the drivetrain design, for example as mass
or mounting space that must be reserved.

## 2. System overview

The rover is a four-wheel-drive, skid-steer ground vehicle. It turns by driving the left
and right wheels at different speeds and can pivot about its own centre.

It is built in two parts:

- **Drivetrain.** A welded frame of 6061 aluminium tube, 525 mm × 425 mm and 90 mm tall,
  with a riveted sheet metal floor. It carries the four motors on bought brackets, the
  wheels, the battery and the drivetrain electronics. It has no suspension.
- **Upper body.** A 3D-printed body attached to the top of the frame. It holds the cargo
  compartment, the ESP32-S3 controller, the Raspberry Pi and the sensors.

## 3. Conventions

Each requirement has an identifier and a verification method.

| Verification | Meaning |
| --- | --- |
| Inspection | Checked by measurement or by looking |
| Analysis | Shown by calculation |
| Test | Measured on the built rover |

## 4. System requirements

| ID | Requirement | Verification |
| --- | --- | --- |
| REQ-SYS-001 | The total mass of the rover, including payload, shall not exceed 15 kg. The target is 12 kg. | Inspection (weighing) |
| REQ-SYS-002 | The rover shall carry a payload of up to 3 kg. | Test |
| REQ-SYS-003 | The rover shall reach a speed of 0.6 m/s on level ground at full load. | Test |
| REQ-SYS-004 | The rover shall hold a speed of at least 0.5 m/s on level ground at full load at any battery state of charge. | Test |
| REQ-SYS-005 | The rover shall climb a slope of 10° at full load from a standing start. | Test |
| REQ-SYS-006 | The rover shall turn on the spot at a rate of at least 45°/s at full load on dry paving. | Test |
| REQ-SYS-007 | The rover shall accelerate from rest to 0.6 m/s within 1.2 s on level ground (0.5 m/s²). | Test |
| REQ-SYS-008 | The rover shall operate for at least 1.5 hours on one charge. The target is 2 hours. | Analysis, Test |
| REQ-SYS-009 | The rover shall operate on paved roads and walkways. | Test |
| REQ-SYS-010 | The rover shall drive forwards and in reverse under its own control. | Test |
| REQ-SYS-011 | The rover shall detect an obstacle in its path, ahead when driving forwards and behind when reversing, and stop before touching it. | Test |
| REQ-SYS-012 | The rover shall stop at once on contact with an obstacle at its front or rear, and shall not drive further in that direction until the contact is cleared. | Test |

## 5. Mechanical requirements

| ID | Requirement | Verification |
| --- | --- | --- |
| REQ-MECH-001 | The drivetrain frame shall have a footprint of 525 mm × 425 mm. Wheels are outside this footprint. | Inspection |
| REQ-MECH-002 | The drivetrain frame shall be 90 mm tall. | Inspection |
| REQ-MECH-003 | The wheelbase shall be 300 mm. | Inspection |
| REQ-MECH-004 | The track (centre-to-centre distance between left and right wheels) shall be about 480 mm, with each wheel mounted directly on its motor shaft as close to the motor bracket as the tyre allows. The overall width over the tyres is then about 520 mm. | Inspection |
| REQ-MECH-005 | The rover shall have four driven wheels of 120 mm outside diameter, one motor per wheel, in a skid-steer arrangement. | Inspection |
| REQ-MECH-006 | Each drive motor shall carry an encoder for wheel speed and distance measurement. | Inspection |
| REQ-MECH-007 | Each drive motor shall be a DFRobot FIT0403 (12 V, 90:1, 122 rpm, 38 kg·cm stall torque), which meets the four criteria in section 6.1 of the Mechanical Design Calculations. | Analysis, Test |
| REQ-MECH-008 | The frame shall be made of 6061 aluminium square tube, 25 × 25 × 2 mm, welded in two layers joined by posts: two top side rails, three top cross rails, five bottom cross tubes and ten posts, as set out in the Drivetrain Frame Design. A 2 mm aluminium floor plate shall be riveted to the underside of the bottom cross tubes. | Inspection |
| REQ-MECH-009 | The frame shall carry the battery, the motors, the motor drivers and the power distribution components. Each motor shall be mounted on a bought bracket for 37 mm gear motors, bolted through the floor plate between two bottom cross tubes. No custom-made motor mounts shall be needed. | Inspection |
| REQ-MECH-010 | The frame shall provide mounting points on its top face for the 3D-printed upper body. Their positions are set with the upper body design. | Inspection |
| REQ-MECH-011 | The frame shall carry the full rover weight with a safety factor of at least 3 against yield, under a dynamic load of three times the static load. | Analysis |
| REQ-MECH-012 | The ground clearance under the floor plate shall be at least 30 mm. The design value is about 35 mm and depends on the motor bracket bought. | Inspection |
| REQ-MECH-013 | The rover shall not tip over when stationary on a slope of 20° in any direction at full load. | Analysis, Test |
| REQ-MECH-014 | The rover has no suspension. Wheel compliance is provided by the tyres only. | Inspection |
| REQ-MECH-015 | The frame shall provide mountings for a bumper on its front and rear top cross rails. | Inspection |
| REQ-MECH-016 | The frame shall keep rain, wheel spray and spills off the battery and electronics without being sealed: drain holes in the floor, the battery and bus bars raised 5 mm clear of the floor, and removable side and end panels that leave a 10 mm air gap under the top side rails. | Inspection, Test |

## 6. Electrical requirements

| ID | Requirement | Verification |
| --- | --- | --- |
| REQ-ELEC-001 | The rover shall be powered by a single 3S lithium-ion battery pack (11.1 V nominal, 12.6 V full, 9.0 V empty). | Inspection |
| REQ-ELEC-002 | The battery capacity shall be at least 12 Ah. | Inspection |
| REQ-ELEC-003 | The battery shall be protected by a battery management system against over-charge, over-discharge, over-current and short circuit. | Inspection |
| REQ-ELEC-004 | A manual isolator switch shall disconnect the battery from all loads. | Test |
| REQ-ELEC-005 | A main fuse shall protect the battery connection, and each regulator and each motor driver shall have its own fuse, rated below the current capacity of its wire. | Inspection |
| REQ-ELEC-006 | The four drive motors shall be driven independently, each through its own BTS7960 motor driver. | Inspection |
| REQ-ELEC-007 | The drive motors shall be supplied directly from the battery bus. | Inspection |
| REQ-ELEC-008 | The drivetrain shall be controlled by an ESP32-S3 microcontroller. | Inspection |
| REQ-ELEC-009 | A means of stopping the drive motors immediately, independent of the software, shall be provided. | Test |
| REQ-ELEC-010 | Regulated rails shall be provided at 5.1 V for the computer, 5.0 V for the controller and sensors, 6.0 V for the three MG996R servos and 5.0 V for the cellular and GPS board. | Test |
| REQ-ELEC-011 | Each regulator shall be rated for at least the peak current of its rail. | Analysis |
| REQ-ELEC-012 | The firmware shall detect a stalled motor and remove drive within one second. | Test |
| REQ-ELEC-013 | Obstacle detection shall use four ultrasonic sensors: three across the front, facing ahead and to each front corner, and one at the rear. | Inspection |
| REQ-ELEC-014 | Contact detection shall use a bumper with two switches at the front and another at the rear. | Inspection |
| REQ-ELEC-015 | The bumpers shall be read by the ESP32-S3 that controls the motors, so that a stop does not depend on the Raspberry Pi. | Inspection |
| REQ-ELEC-016 | The ultrasonic sensors and the cargo servos shall be handled by a second ESP32-S3. | Inspection |
| REQ-ELEC-017 | The Raspberry Pi shall read the battery's state of charge, voltage, current and temperature from the BMS over a serial link. | Test |

## 7. Reservations for later phases

The frame is built in semester 1 but must accept equipment added in semester 2. These
allowances are included in the mass budget and the power budget now.

| ID | Requirement |
| --- | --- |
| REQ-RES-001 | The mass budget shall include the upper body, the cargo compartment, the lidar, the Raspberry Pi 4B and the cellular module. |
| REQ-RES-002 | The power budget and the battery sizing shall include the Raspberry Pi 4B, the lidar, the servos and the cellular module. |
| REQ-RES-003 | Cable routes shall be provided between the frame and the upper body for power and for motor and encoder signals. |
| REQ-RES-004 | The battery isolator switch, the emergency stop and the four ultrasonic sensors shall mount on the upper body, where they can be reached and can see out. The frame carries none of them. |
| REQ-RES-005 | The Raspberry Pi shall have a cooling fan and a heat sink, and the upper body shall have sheltered vents for it. |

## 8. Open items

| ID | Item | Needed for |
| --- | --- | --- |
| OI-02 | Purchase of the drive motors, motor brackets, wheel rims and hex adapters. The brackets are needed before the bottom cross tubes are welded in: their width sets the gap between the two tubes at each axle, and their height sets the ground clearance. The track is to be confirmed on the real parts. | Frame fabrication |
| OI-03 | Size and mass of the upper body and cargo compartment, the positions of its mounting points on the frame, and the positions on it of the isolator switch, the emergency stop and the ultrasonic sensors. | Mass budget, frame drawings |

## 9. Changes to requirements, and why

| Requirement | Was | Now | Why |
| --- | --- | --- | --- |
| REQ-MECH-004, track | 558.8 mm | About 480 mm | The 558.8 mm figure was the overall width over the tyres, not the track. The wheels were then brought in as close to the frame as the tyres allow, to limit the bending load on the motor shafts |
| REQ-MECH-008, frame | Three bottom cross tubes and six posts, with the floor welded or riveted | Five bottom cross tubes and ten posts, with the floor riveted | Modelling the frame in CAD showed that the 2 mm floor was unsupported at the four motor positions and would deform there. A bottom cross tube now sits each side of each motor |
| REQ-MECH-009, motor mounts | Custom-made plates welded to the top side rail | Bought brackets bolted through the floor | Accurately drilled plates could not be made with the tools available, and each plate depended on a single weld |
| REQ-MECH-012, ground clearance | At least 35 mm | At least 30 mm | The clearance now depends on the bracket bought, about 35 mm for a typical one, so a 35 mm minimum left no margin. The original reason for 35 mm was the front of the floor striking a ramp, and the floor no longer reaches the front of the frame |

The full account, including the options that were considered and not adopted, is in the
[Drivetrain Frame Design](../mechanical/docs/frame-design.md), section 10.

## 10. Revision history

| Revision | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-04 | First issue |
| 1.1 | 2026-12-04 | Obstacle and contact detection added. Second ESP32-S3 added for the ultrasonic sensors and servos. Battery monitoring through the BMS added |
| 1.2 | 2026-12-06 | Motor mounts changed to bought brackets (REQ-MECH-009). Frame members restated (REQ-MECH-008). Track about 480 mm. Minimum ground clearance changed from 35 mm to 30 mm: the floor plate no longer reaches the front of the frame, so ramps no longer set the limit. A record of requirement changes and their reasons added as section 9 |
| 1.3 | 2026-12-08 | Protection from water added (REQ-MECH-016). Isolator switch, emergency stop and ultrasonic sensors assigned to the upper body (REQ-RES-004). Fan on the Raspberry Pi made a requirement (REQ-RES-005) |
