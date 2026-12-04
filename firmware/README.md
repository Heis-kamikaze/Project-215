# Firmware

Firmware for the rover's two ESP32-S3 boards:

- **Motion controller.** Drives the four motors, reads their encoders, takes speed
  commands from the Raspberry Pi, and stops the rover when a bumper is pressed.
- **Sensor and cargo controller.** Measures obstacle distances with the ultrasonic
  sensors and moves the cargo servos.

Source code and firmware design documents go here. Nothing has been written yet.

What the firmware has to do is set by these documents:

| Topic | Where |
| --- | --- |
| Speed, acceleration and turn rate targets | [System Requirements Specification](../docs/system-requirements.md), section 4 |
| Obstacle and contact detection | [System Requirements Specification](../docs/system-requirements.md), REQ-SYS-011 and REQ-SYS-012 |
| Stall detection and the emergency stop | [System Requirements Specification](../docs/system-requirements.md), REQ-ELEC-009 and REQ-ELEC-012 |
| Signals between the controllers, drivers, encoders and sensors | [Electrical Block Diagram](../electrical/docs/block-diagram.md), section 2 |
| Which controller does what, pin counts and logic levels | [Electrical Design and Power Budget](../electrical/docs/electrical-design.md), sections 8 and 9 |
