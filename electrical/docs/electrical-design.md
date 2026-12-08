# Electrical Design and Power Budget

| | |
| --- | --- |
| Project | Departmental Autonomous Delivery Rover |
| Document | Electrical Design and Power Budget |
| Revision | 1.2 |
| Date | 2026-12-04 |
| Requirements | [System Requirements Specification](../../docs/system-requirements.md) |
| Related | [Electrical Block Diagram](block-diagram.md), [Mechanical Design Calculations](../../mechanical/docs/design-calculations.md) |

## 1. Scope

This document defines the supply rails, lists the electrical loads, estimates the battery
runtime, and sizes the fuses and wires. It starts from the initial rail plan and
rearranges it. Motor currents are for the selected drive motor, the DFRobot FIT0403.

## 2. Summary of results

| Result | Value | Section |
| --- | --- | --- |
| Supply rails | Battery bus plus four regulated rails | 3 |
| Regulators needed | 1 × XL4015, 2 × MP1584EN, 1 × 300 W 20 A converter | 3 |
| Motor current, all four, level cruise | 2.2 A | 5 |
| Motor current, all four, pivot turn | 10.1 A | 5 |
| Motor current, all four stalled at full charge | 29.4 A | 5 |
| Peak battery current | 37 A, against a 60 A BMS rating | 6 |
| Average power, typical delivery run | 43 W | 6 |
| Runtime, typical delivery run | 2.5 h | 6 |
| Runtime, continuous driving | 1.9 h | 6 |
| Runtime, continuous climb of 10° | 1.6 h | 6 |
| Main fuse | 40 A | 7 |

The 1.5 h runtime target is met in every case with a 12 Ah battery.

## 3. Supply rails

### 3.1 Arrangement

| Rail | Voltage | Source | Loads | Peak load | Regulator rating |
| --- | --- | --- | --- | --- | --- |
| Battery bus | 9.0 V to 12.6 V | Battery, through BMS, isolator and main fuse | 4 × motor driver, and the inputs of all regulators | 37 A | |
| Computer rail | 5.1 V | XL4015 | Raspberry Pi 4B, lidar (through the Pi's USB port), Pi fan | 3.2 A | 5 A |
| Control rail | 5.0 V | MP1584EN | Both ESP32-S3 boards, encoders, IMU, ultrasonic sensors, bumper switches, motor driver logic | 1.2 A | 3 A |
| Servo rail | 6.0 V | 300 W, 20 A converter | 3 × MG996R servo | 7.5 A | 20 A |
| Cellular rail | 5.0 V | MP1584EN | A7670E cellular and GPS breakout board | 2.0 A | 3 A |

The Raspberry Pi and the ESP32 are on separate rails so that a voltage dip on the
computer rail cannot reset the motor controller. The cellular board has its own rail for
the same reason: its transmit bursts would otherwise disturb the controller's supply.

All negative connections return to the negative bus bar. The battery negative, the motor
drivers, every regulator, the Raspberry Pi and the ESP32 share this common ground.

### 3.2 Changes from the initial plan

| Initial plan | Decision | Reason |
| --- | --- | --- |
| Motors: 12 V, 20 A regulator (WG8-40S1220, 240 W) | Removed. Motors run directly from the battery bus | A step-down regulator needs an input above its output. A 3S battery is between 9.0 V and 12.6 V, so it cannot hold a 12 V output. The motor drivers control speed by PWM, and the encoders let the firmware correct for the falling battery voltage |
| Raspberry Pi: 5 V, 3 A | Kept, on the computer rail at 5.1 V | The Pi reports under-voltage below about 4.65 V, so the rail is set slightly high to allow for cable drop |
| 2D lidar: 5 V, 5 A | Merged into the computer rail | The lidar draws about 0.3 A and is powered from the Pi's USB port |
| Cooling fan: 6 V, 2 A | Removed as a rail | The drivetrain needs no fan: the motor drivers and regulators run far below their ratings. The Raspberry Pi has its own small 5 V fan of about 0.2 A, fed from the computer rail |
| ESP32: 5 V, 2 A | Kept as the control rail, with the second ESP32-S3 and the sensors added | Each ESP32-S3 peaks at about 0.5 A |
| Servos: 6 V, 10 A | Kept as planned | Three MG996R servos stall at 2.5 A each, 7.5 A together. The 20 A converter from the original list, no longer needed for the motors, is set to 6.0 V and used here |
| GSM module: 4 V, 3 A | Kept as a separate rail, set to 5.0 V | The module is a breakout board with its own regulator, which takes 5 V and supplies the module. It draws bursts of up to 2 A |
| General fuse for the battery and a fuse for each regulator | Kept, with a fuse for each motor driver added | Section 7 |

The number of regulators falls from six to four. The 300 W, 20 A converter moves from the
motors to the servo rail.

## 4. Load list

Typical values are averages during a delivery run. Peak values are used to size the
regulators and fuses.

| Load | Rail | Typical current | Peak current | Typical power | Basis |
| --- | --- | --- | --- | --- | --- |
| Raspberry Pi 4B, 4 GB | Computer, 5.1 V | 1.2 A | 3.0 A | 6.0 W | Manufacturer's supply rating, includes USB devices |
| Lidar, LDROBOT D800 (STL-27L) | Computer, 5.1 V | 0.29 A | Included in the Pi's peak | 1.5 W | Supplier data |
| Raspberry Pi fan | Computer, 5.1 V | 0.2 A | 0.2 A | 1.0 W | Required. The Pi slows itself down at about 80 °C |
| ESP32-S3, motion controller | Control, 5.0 V | 0.1 A | 0.5 A | 0.5 W | Wi-Fi transmit peak |
| ESP32-S3, sensor and cargo controller | Control, 5.0 V | 0.1 A | 0.5 A | 0.5 W | Wi-Fi transmit peak |
| Encoders, 4 off | Control | 0.06 A | 0.08 A | 0.3 W | Estimate |
| MPU-6050 and driver logic | Control | 0.05 A | 0.08 A | 0.3 W | Estimate |
| HC-SR04 ultrasonic sensor, 4 off | Control, 5.0 V | 0.06 A | 0.06 A | 0.3 W | 15 mA each |
| MG996R servo, cargo opening and locking, 3 off | Servo, 6.0 V | 0.09 A | 7.5 A | 0.5 W | Stall current 2.5 A each |
| A7670E cellular and GPS board | Cellular, 5.0 V | 0.25 A | 2.0 A | 1.2 W | Transmit bursts |
| **Regulated loads, total** | | | | **12.1 W** | |

With a regulator efficiency of 85 %, the regulated loads take 14.2 W from the battery on
average and 91 W at peak.

## 5. Motor current

The current of a brushed DC motor rises in proportion to its torque, from the no-load
current $I_0$ to the stall current $I_s$:

$$I = I_0 + (I_s - I_0)\frac{T}{T_s}$$

For the selected motor, $I_0 = 0.35$ A, $I_s = 7$ A and $T_s = 3.73$ N·m at 12 V. The
torques are from the Mechanical Design Calculations, section 5.

| Condition | Torque per wheel (N·m) | Current per motor (A) | Current, four motors (A) | Power at 11.1 V (W) |
| --- | --- | --- | --- | --- |
| Level cruise | 0.110 | 0.55 | 2.2 | 24 |
| Climb of 10° | 0.492 | 1.23 | 4.9 | 55 |
| Pivot turn | 1.21 | 2.52 | 10.1 | 112 |
| Stalled, battery at 12.6 V | 3.91 | 7.35 | 29.4 | 370 |

All four motors stall together only if the rover is driven against an obstacle. The
firmware is to detect a stall from the encoders and cut the drive within about one
second.

## 6. Power budget and runtime

### 6.1 Battery

| Quantity | Value |
| --- | --- |
| Configuration | 3S lithium-ion, 18650 cells |
| Capacity used for calculation | 12 Ah |
| Nominal energy, 12 Ah × 11.1 V | 133 Wh |
| Usable energy, at 80 % depth of discharge | 107 Wh |

### 6.2 Runtime

| Case | Driving pattern | Motor power (W) | Regulated loads (W) | Total (W) | Runtime (h) |
| --- | --- | --- | --- | --- | --- |
| Typical delivery run | 50 % cruise, 10 % climb, 10 % turning, 30 % stationary | 29 | 14.2 | 43 | 2.5 |
| Continuous driving | 70 % cruise, 15 % climb, 15 % turning | 42 | 14.2 | 56 | 1.9 |
| Continuous climb of 10° | 100 % climb | 55 | 14.2 | 69 | 1.6 |

Runtime is the usable energy divided by the total power. The target of 1.5 h
(REQ-SYS-008) is met in every case. The smallest battery that gives 1.5 h of continuous
driving is 9.5 Ah, so the 12 Ah figure carries a margin of about 25 %.

### 6.3 Peak current

$$I_{peak} = 29.4 + \frac{91}{12.6} = 37\ \text{A}$$

This is the four motors stalled plus every regulated load at its peak, including all
three servos stalled, with the battery fully charged, which is when the motors draw the
most. It is within the 60 A rating of the BMS. Spread over four parallel cells it is about
9 A per cell, which is at the limit for most 18650 cells and is another reason for the stall cut-out in section 5. In normal
driving the battery current is 4 A to 12 A.

## 7. Protection and wiring

Each fuse is rated above the peak current of its branch and below the capacity of the
wire it protects.

| Branch | Peak current | Fuse | Wire |
| --- | --- | --- | --- |
| Battery to isolator, main fuse and bus bars | 37 A | 40 A | 10 AWG |
| Bus bar to each motor driver, 4 branches | 7.4 A | 10 A | 16 AWG |
| Motor driver to motor | 7.4 A | Protected by the driver branch fuse | 16 AWG |
| Bus bar to computer rail regulator | 2.1 A | 5 A | 16 AWG |
| Bus bar to servo rail regulator | 5.9 A | 7.5 A | 16 AWG |
| Bus bar to control rail regulator | 0.8 A | 3 A | 22 AWG |
| Bus bar to cellular rail regulator | 1.3 A | 3 A | 22 AWG |
| Regulator outputs to the Pi and the servos | up to 7.5 A | | 16 AWG |
| Signals, sensors and encoder leads | below 0.5 A | | 22 AWG |

The main fuse is fitted as close to the battery as possible, after the isolator switch.
The isolator switch (100 A) and the bus bars are rated well above the peak current.

An emergency stop button is fitted (REQ-ELEC-009). It is a normally closed push button
in series with the enable line of all four motor drivers. Pressing it disables the
drivers directly, whatever the firmware is doing, and it carries only a few milliamps.

## 8. Interface notes

| Interface | Point to observe |
| --- | --- |
| ESP32-S3 to BTS7960 inputs | The ESP32 outputs 3.3 V and the driver module is specified for 5 V logic. This usually works, but is to be confirmed on the bench. If it does not switch reliably, a level shifter is added |
| Encoders to ESP32-S3 | The encoders are powered from 3.3 V so that their outputs do not exceed the ESP32's input limit |
| HC-SR04 echo to the second ESP32-S3 | The echo output is 5 V and the ESP32 works at 3.3 V, so each of the four echo lines passes through a resistor divider of 1 kΩ and 2 kΩ |
| Servo signals | The second ESP32-S3 drives the servo signal lines at 3.3 V, which the MG996R accepts. The servos take their power from the 6.0 V rail |
| Ultrasonic sensors | The four sensors are triggered one after another, not together, so that one does not hear another's echo |
| Bumper switches | The front pair is wired to one input of the motion controller and the rear pair to another. A front contact stops forward drive and still allows reversing away, and the reverse for the rear. The emergency stop button remains the only device that disables the drivers outright |
| BMS to Raspberry Pi | The serial (UART) port of the BMS connects to a USB port on the Pi through a USB-to-serial adapter. The Pi reads the state of charge, the pack and cell voltages, the current and the temperature. For the percentage to be correct, the real pack capacity is entered in the BMS and the pack is fully charged once. On units where the Bluetooth module uses the same port as the serial link, only one of the two is connected at a time |
| A7670E cellular and GPS board | The board is fed at its 5 V input; check the marking on the board before connecting. A capacitor of at least 1 000 µF is fitted across the supply at the board to carry the transmit bursts. The board needs an LTE antenna and a GPS antenna |
| Raspberry Pi supply | The Pi is fed through its USB-C connector, which keeps its input protection in circuit |
| XL4015 regulator | The 5 A rating applies with a heat sink. Without one, about 3 A continuous is realistic. The computer rail's typical load is 1.7 A |
| Servos | The three servos are driven one mechanism at a time where the cargo design allows, so that they do not all draw stall current together |

## 9. Controllers and pin count

The rover has two ESP32-S3 boards. Each connects to the Raspberry Pi by USB.

**Motion controller.** It runs everything that must react at once: the motors, the
encoders and the bumpers.

| Function | Pins |
| --- | --- |
| Motor drivers: two PWM inputs each, 4 off | 8 |
| Encoders: two channels each, 4 off | 8 |
| I²C bus for the IMU | 2 |
| Bumpers: front and rear | 2 |
| **Total** | **20** |

**Sensor and cargo controller.** It measures the distance to obstacles and moves the
cargo servos.

| Function | Pins |
| --- | --- |
| Ultrasonic sensors: trigger and echo each, 4 off | 8 |
| Servos, 3 off | 3 |
| **Total** | **11** |

The ESP32-S3-DevKitC-1 has about 24 pins that are free to use. One board cannot carry all
31 signals, which is why the work is split. The split also keeps the bumpers on the board
that drives the motors, so a contact stops the rover without waiting for the Raspberry
Pi. The ultrasonic readings go to the Raspberry Pi, which uses them with the lidar when
planning its path.

The Raspberry Pi's four USB ports are taken by the lidar, the two controllers and the BMS
adapter. The cellular and GPS board connects to the Pi's serial pins.

## 10. Revision history

| Revision | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-04 | First issue |
| 1.1 | 2026-12-04 | Three more ultrasonic sensors, front and rear bumpers and a second ESP32-S3 added. BMS serial link to the Raspberry Pi added. Peak battery current recalculated at full charge |
| 1.2 | 2026-12-08 | Fan on the Raspberry Pi made a requirement. No change to the power budget, which already allowed for it |
