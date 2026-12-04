# Electrical Block Diagram

| | |
| --- | --- |
| Project | Departmental Autonomous Delivery Rover |
| Document | Electrical Block Diagram |
| Revision | 1.1 |
| Date | 2026-12-04 |
| Related | [Electrical Design and Power Budget](electrical-design.md) |

These diagrams show how power and signals flow between the components. They are not
schematics: pin numbers and individual wires are left to the schematics in
[`../schematics/`](../schematics).

## 1. Power distribution

Only the positive side is drawn. Every component returns to the negative bus bar, which
is connected to the battery negative through the BMS.

```mermaid
flowchart TD
    BAT["Battery pack<br/>3S lithium-ion, 12 Ah<br/>9.0 V to 12.6 V"]
    BMS["DALY smart BMS<br/>60 A"]
    SW["Isolator switch<br/>100 A"]
    F0["Main fuse<br/>40 A"]
    BUS["Positive bus bar<br/>battery voltage"]

    BAT --> BMS --> SW --> F0 --> BUS

    BUS --> FM1["Fuse 10 A"] --> D1["Motor driver 1<br/>BTS7960"] --> M1["Motor<br/>front left"]
    BUS --> FM2["Fuse 10 A"] --> D2["Motor driver 2<br/>BTS7960"] --> M2["Motor<br/>rear left"]
    BUS --> FM3["Fuse 10 A"] --> D3["Motor driver 3<br/>BTS7960"] --> M3["Motor<br/>front right"]
    BUS --> FM4["Fuse 10 A"] --> D4["Motor driver 4<br/>BTS7960"] --> M4["Motor<br/>rear right"]

    BUS --> FR1["Fuse 5 A"] --> R1["XL4015<br/>5.1 V computer rail"]
    R1 --> PI["Raspberry Pi 4B"]
    PI --> LID["Lidar<br/>powered from USB"]

    BUS --> FR2["Fuse 3 A"] --> R2["MP1584EN<br/>5.0 V control rail"]
    R2 --> ESP["ESP32-S3<br/>motion controller"]
    R2 --> ESP2["ESP32-S3<br/>sensor and cargo controller"]
    R2 --> SEN["Encoders, IMU,<br/>ultrasonic sensors,<br/>bumper switches,<br/>driver logic"]

    BUS --> FR3["Fuse 7.5 A"] --> R3["20 A converter<br/>6.0 V servo rail"]
    R3 --> SRV["Servos<br/>3 × MG996R"]

    BUS --> FR4["Fuse 3 A"] --> R4["MP1584EN<br/>5.0 V cellular rail"]
    R4 --> GSM["A7670E<br/>cellular and GPS board"]
```

## 2. Control and signals

```mermaid
flowchart LR
    LID["Lidar"] -->|"scan data, USB"| PI["Raspberry Pi 4B<br/>navigation"]
    GSM["A7670E<br/>cellular and GPS board"] <-->|"serial: data and position"| PI
    PI <-->|"speed commands and odometry, USB"| ESP["ESP32-S3<br/>motion controller"]
    BMS["BMS"] -->|"battery state, serial over USB"| PI

    ENC["Encoders, 4 off"] -->|"A and B pulses"| ESP
    IMU["MPU-6050"] <-->|"I²C"| ESP
    BUMP["Bumper switches,<br/>front and rear"] -->|"contact"| ESP

    ESP -->|"PWM, 2 lines each"| DRV["Motor drivers, 4 off"]
    DRV -->|"motor current"| MOT["Motors, 4 off"]
    MOT -.->|"shaft"| ENC

    PI <-->|"distances and servo commands, USB"| ESP2["ESP32-S3<br/>sensor and cargo controller"]
    US["Ultrasonic sensors, 4 off"] -->|"echo, through dividers"| ESP2
    ESP2 -->|"trigger"| US
    ESP2 -->|"PWM"| SRV["Servos, 3 off"]
    ESTOP["Emergency stop button"] -->|"enable line"| DRV
```

The Raspberry Pi plans the route and sends wheel speed commands. The motion controller
closes the speed loop on each motor using the encoders and reports odometry back. It also
stops the motors itself when a bumper is pressed. The sensor and cargo controller
measures obstacle distances with the ultrasonic sensors and moves the cargo servos. The
Raspberry Pi reads the battery's state of charge from the BMS, and the cellular and GPS
board connects to it.

## 3. Revision history

| Revision | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-04 | First issue |
| 1.1 | 2026-12-04 | Second ESP32-S3, ultrasonic sensors, bumpers and the BMS link to the Raspberry Pi added |
