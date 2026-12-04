# Firmware

Firmware for the ESP32-S3 that controls the drivetrain: it drives the four motors, reads
their encoders, and takes speed commands from the Raspberry Pi.

Source code and firmware design documents go here. Nothing has been written yet.

What the firmware has to do is set by these documents:

| Topic | Where |
| --- | --- |
| Speed, acceleration and turn rate targets | [System Requirements Specification](../docs/system-requirements.md), section 4 |
| Stall detection and the emergency stop | [System Requirements Specification](../docs/system-requirements.md), REQ-ELEC-009 and REQ-ELEC-012 |
| Signals between the controller, drivers, encoders and sensors | [Electrical Block Diagram](../electrical/docs/block-diagram.md), section 2 |
| Pin count and logic levels | [Electrical Design and Power Budget](../electrical/docs/electrical-design.md), sections 8 and 9 |
