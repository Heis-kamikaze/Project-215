# Component Selection Report

| | |
| --- | --- |
| Project | Departmental Autonomous Delivery Rover |
| Document | Component Selection Report and Bill of Materials |
| Revision | 1.3 |
| Date | 2026-12-08 |
| Requirements | [System Requirements Specification](system-requirements.md) |
| Calculations | [Mechanical Design Calculations](../mechanical/docs/design-calculations.md), [Drivetrain Frame Design](../mechanical/docs/frame-design.md), [Electrical Design and Power Budget](../electrical/docs/electrical-design.md) |

## 1. Scope

This report reviews the initial component list against the requirements and the
calculations. Each item is kept, changed or removed, and missing items are added.

## 2. Summary of changes

| Change | Item | Reason |
| --- | --- | --- |
| Changed | Drive motor: JGB37-520 replaced by DFRobot FIT0403 | The JGB37-520 turns at 89 % of its stall torque and does not reach 0.6 m/s |
| Moved | 300 W, 20 A DC-DC buck converter | No longer feeds the motors, which run directly from the battery bus. Set to 6.0 V for the servo rail |
| Added | Raspberry Pi 4B, 4 GB | Main computer, not on the original list |
| Added | Wheel rims and 12 mm hex adapters for a 6 mm shaft | The list had tyres only |
| Added | Second MP1584EN | Four regulated rails are needed |
| Added | Fuse holders, emergency stop button, capacitor, two more MG996R servos | Needed by the electrical design |
| Added | Three more HC-SR04 sensors and four bumper switches | Obstacle and contact detection |
| Added | Second ESP32-S3-DevKitC-1 | One board does not have enough pins for every signal |
| Added | USB-to-serial adapter for the BMS | Lets the Raspberry Pi read the battery state |
| Added | Frame material and fixings | Not on the original list |
| Changed | Motor mounts: custom welded plates replaced by bought brackets, with straps and pads | The design review showed that the floor under the motors would deform and that accurately drilled plates could not be made with the tools available. See the Drivetrain Frame Design, section 10 |

## 3. Drive motor

The full comparison is in the Mechanical Design Calculations, section 6.

| Motor | No-load speed | Stall torque | Level speed at 11.1 V | Pivot torque as share of stall | Price, each | Price, four |
| --- | --- | --- | --- | --- | --- | --- |
| JGB37-520, 1:90 | 100 rpm | 15 kg·cm | 0.53 m/s | 89 % | not confirmed | |
| **DFRobot FIT0403, 90:1** | 122 rpm | 38 kg·cm | 0.69 m/s | 35 % | US$29.00 | US$116.00 |
| Pololu 37D 70:1, item 4754 | 150 rpm | 27 kg·cm | 0.83 m/s | 50 % | US$60.95 | US$243.80 |
| Pololu 37D 100:1, item 4755 | 100 rpm | 34 kg·cm | 0.56 m/s | 39 % | US$60.95 | US$243.80 |
| DFRobot FIT0186, 43.8:1 | 251 rpm | 18 kg·cm | 1.36 m/s | 74 % | US$16.50 | US$66.00 |

**Selected: DFRobot FIT0403** (12 V, 90:1 gearbox, 122 rpm, 38 kg·cm stall torque, 7 A
stall current, 205 g, 6 mm D-shaft, quadrature encoder). It meets every criterion at
under half the price of the Pololu alternative. DFRobot's price falls to US$26.00 each
for ten or more.

The same motor is made under the model number GB37Y3530-12V-90EN and is sold by other
suppliers. A unit bought under that number is acceptable if its listing states a no-load
speed of about 120 rpm and a stall torque of about 38 kg·cm at 12 V.

Prices are the manufacturers' list prices in December 2026. They exclude shipping to
Nigeria and import charges, which are to be added when the order is quoted. Four
motors are being bought, with no spare.

## 4. Review of the component list

### 4.1 Drivetrain and mechanical

| Item | Quantity | Decision | Notes |
| --- | --- | --- | --- |
| Drive motor, DFRobot FIT0403 | 4 | Changed | Section 3. No spare is being bought |
| RED SPIDER 1.9 in off-road tyres | 4 | Kept | 120 mm outside diameter. These tyres are made for model cars of 2 kg to 4 kg. Fit firm foam inserts so that they do not flatten under 15 kg |
| 1.9 in wheel rims with 12 mm hex fitting | 4 | Added | To suit the tyres |
| 12 mm hex wheel adapter for 6 mm shaft | 4 | Added | Couples the rim to the motor shaft |
| L-bracket for 37 mm gear motors | 4 | Added | Bought, not made. Steel of 2.5 mm or more, or machined aluminium; thin stamped aluminium brackets bend. No more than 50 mm wide, with the motor axis no more than 28 mm above the underside of the base. Pololu item 1995 (machined, US$12.95 each) is one example; item 1084 (stamped pair, US$11.95) is the lighter kind to avoid |
| M3 × 10 bolt, washer and nyloc nut | 16 | Added | Brackets to the floor plate |
| Conduit saddle clip for 38 mm, or cable ties | 4 | Added | Strap over the back of each motor |
| Rubber pad, about 25 × 25 × 4.5 mm | 4 | Added | Under each motor, below its strap |
| Blind rivet, 4 mm, grip 3 mm to 5 mm | 50 | Added | Floor plate to the bottom cross tubes |
| M5 threaded insert | 6 | Added | Upper body to the top side rails |
| M4 threaded insert | 4 | Added | Bumpers to the front and back top cross rails |
| Thread-locking fluid, medium strength | 1 bottle | Added | Motor screws and the hex adapter grub screws |
| 6061 aluminium square tube, 25 × 25 × 2 mm | one 6 m length | Added | Frame. 4.68 m is used; see the cut list in the Drivetrain Frame Design |
| Aluminium sheet, 2 mm | 405 × 425 mm | Added | Floor plate |
| Thin sheet for side and end panels, 1 mm aluminium or 2 mm to 3 mm acrylic | about 0.1 m² | Added | Splash panels, screwed to the frame |
| Rubber pads or spacers, 5 mm | 6 | Added | Under the battery, the BMS and the bus bars |

### 4.2 Power

| Item | Quantity | Decision | Notes |
| --- | --- | --- | --- |
| 3S lithium-ion battery pack | 1 | Kept | Sized as 12 Ah. This gives 1.9 h of continuous driving |
| DALY smart BMS, 60 A, common port | 1 | Kept | DALY sells this BMS in a lithium-ion 3S, 12 V, 60 A version, which is the one to order: it charges to 12.6 V, balances at about 100 mA and measures about 80 × 61 × 16 mm. The LiFePO4 version and versions for other cell counts are different products and will not work. Peak current is 37 A |
| USB-to-serial (UART) adapter for the DALY BMS | 1 | Added | Connects the BMS to the Raspberry Pi. DALY sells one for its BMS |
| Battery isolator switch, 100 A | 1 | Kept | |
| M6 power distribution bus bar, red and black | 1 each | Kept | Positive and negative bus |
| 300 W, 20 A DC-DC buck converter | 1 | Kept, moved | Servo rail at 6.0 V, 7.5 A peak. It cannot supply the motors: a step-down converter cannot produce 12 V from a 3S battery |
| XL4015 5 A DC-DC converter | 1 | Kept | Computer rail at 5.1 V. Fit a heat sink |
| MP1584EN step-down module | 2 | Kept, quantity raised to 2 | Control rail at 5.0 V and cellular rail at 5.0 V |
| Blade fuse holders, inline or block | 9 | Added | One main, four motor drivers, four regulators |
| Blade fuses | 1 × 40 A, 4 × 10 A, 1 × 7.5 A, 1 × 5 A, 2 × 3 A | Kept | From the fuse assortments on the list. Check that a 40 A fuse is included |
| Electrolytic capacitor, 1 000 µF, 10 V or higher | 1 | Added | At the cellular board |

### 4.3 Control and sensing

| Item | Quantity | Decision | Notes |
| --- | --- | --- | --- |
| BTS7960 motor driver (IBT-2), 43 A | 4 | Kept | One for each motor. Rated far above the 7 A stall current |
| ESP32-S3-DevKitC-1 | 2 | Kept, quantity raised to 2 | Motion controller: motors, encoders, IMU and bumpers, 20 pins used. Sensor and cargo controller: ultrasonic sensors and servos, 11 pins used |
| Raspberry Pi 4B, 4 GB, with microSD card | 1 | Added | Main computer for navigation |
| LDROBOT D800 lidar | 1 | Kept | Powered and read through the Pi's USB port |
| GY-521 MPU-6050 module | 1 | Kept | |
| HC-SR04 ultrasonic sensor | 4 | Kept, quantity raised to 4 | Three across the front and one at the rear |
| Lever microswitch | 4 | Added | Two behind the front bumper and two behind the rear |
| Bumper strip, front and rear | 2 | Added | Light aluminium or printed strip on a hinge or springs, made in the workshop |
| Resistors, 1 kΩ and 2 kΩ | 4 each | Added | Dividers for the four HC-SR04 echo lines |
| SIMCom A7670E breakout board with GPS | 1 | Kept | Needs a SIM card |
| LTE antenna and GPS antenna | 1 each | Added | If not supplied with the board |
| MG996R servo, standard 180° version | 3 | Kept, quantity raised to 3 | Cargo opening and locking mechanisms |
| Fan and heat sink for the Raspberry Pi, 5 V | 1 | Added | Required. Fed from the computer rail |
| Emergency stop push button, normally closed | 1 | Added | In the motor driver enable line |

### 4.4 Wiring and connectors

| Item | Decision | Notes |
| --- | --- | --- |
| Silicone wire, 10 AWG | Kept | Battery to isolator, main fuse and bus bars |
| Black and red wire, 16 AWG | Kept | Motor drivers, motors, regulator inputs and outputs |
| Wire, 22 AWG, assorted colours | Kept | Signals, sensors, encoder leads |
| XT60 connectors | Kept | Battery connection. Rated 60 A |
| KF301-2P screw terminal blocks | Kept | |
| JST SM 2-pin and micro JST connectors | Kept | Low-current connections only |
| 3-pin servo extension cables | Kept | |
| Heat shrink tube kit | Kept | |

## 5. Items to settle before ordering

| Item | Reference |
| --- | --- |
| Confirm the supplier and delivered price of the drive motors | OI-02 |
| Buy the motor brackets and measure them before the bottom cross tubes are welded in | OI-02 |

## 6. Revision history

| Revision | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-04 | First issue |
| 1.1 | 2026-12-04 | Obstacle and contact sensors, a second ESP32-S3 and the BMS serial adapter added |
| 1.2 | 2026-12-06 | Welded motor mount plates replaced by bought brackets. Straps, pads, bolts, rivets, threaded inserts and thread-locker added. Tube and floor sizes updated from the new cut list |
| 1.3 | 2026-12-08 | Fan for the Raspberry Pi made a required item. Splash panels and pads added |
