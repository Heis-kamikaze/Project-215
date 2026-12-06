# Departmental Autonomous Delivery Rover

An autonomous delivery rover being designed and built by a multidisciplinary student team
at Bells University of Technology. The rover carries a payload of up to 3 kg along paved
routes on campus, finding its own way with a lidar and reporting its position over a
cellular link.

The project runs over two semesters. The first semester delivers a complete, driving
drivetrain. The second adds the upper body, the cargo compartment and autonomous
navigation.

![Initial visual layout of the drivetrain](mechanical/initial-visual-layout/drivetrain.png)

*Initial visual layout of the drivetrain. The CAD files in [`mechanical/cad/`](mechanical/cad) are the design.*

**[Open the 3D viewer](https://heis-kamikaze.github.io/Project-215/mechanical/3d-viewer/)** to turn the drivetrain
round, take it apart and see how each part is fixed and what carries the load. **The viewer is
for visual reference only: it is not the design, and the CAD files are.** The link works once GitHub Pages is switched on for this repository; until
then, open [`mechanical/3d-viewer/index.html`](mechanical/3d-viewer/index.html) from a copy of
the repository.

## The rover at a glance

| | |
| --- | --- |
| Drive | Four-wheel drive, skid steer, one motor per wheel |
| Frame | Welded 6061 aluminium tube, 525 × 425 × 90 mm |
| Wheels | 120 mm diameter, 300 mm wheelbase, track about 480 mm, on bought motor brackets |
| Mass | 15 kg limit including a 3 kg payload |
| Speed | 0.6 m/s |
| Slope | 10° |
| Runtime | At least 1.5 hours |
| Motors | DFRobot FIT0403, 12 V, with encoders |
| Battery | 3S lithium-ion, 12 Ah |
| Control | Two ESP32-S3 boards, one for the drivetrain and one for sensors and cargo, and a Raspberry Pi 4B for navigation |
| Safety sensing | Lidar, four ultrasonic sensors, front and rear bumpers, emergency stop |

## Development stages

| Stage | Scope | Started | Ended |
| --- | --- | --- | --- |
| 1. Drivetrain design | Requirements, mechanical and electrical calculations, component selection, frame design | not recorded | 2026-12-04 |
| **2. Drivetrain build** | Procurement, CAD model and fabrication drawings, frame fabrication, wiring, motor control firmware | 2026-12-04 | |
| 3. Upper body and navigation | Cargo body, lidar mapping and navigation, cellular link, full system integration and testing | | |

**Current stage: 2, drivetrain build.** A stage is closed by entering its end date here,
and the next stage starts on the same date.

## Repository layout

| Folder | Contents |
| --- | --- |
| [`docs/`](docs) | System-level documents that every subteam works from |
| [`mechanical/docs/`](mechanical/docs) | Mechanical calculations and the frame design |
| [`mechanical/cad/`](mechanical/cad) | 3D CAD files: the main design files |
| [`mechanical/drawings/`](mechanical/drawings) | Dimensioned fabrication drawings and cut lists |
| [`mechanical/initial-visual-layout/`](mechanical/initial-visual-layout) | Early picture of the drivetrain layout, kept for reference |
| [`mechanical/3d-viewer/`](mechanical/3d-viewer) | Interactive 3D model of the drivetrain for visual reference: assembled, exploded and load path views |
| [`electrical/docs/`](electrical/docs) | Electrical design, power budget and block diagram |
| [`electrical/schematics/`](electrical/schematics) | Schematics |
| [`firmware/`](firmware) | Firmware for the two controllers |

Each discipline keeps its documents in its own `docs/` folder beside its design files. A
folder is added for a subteam when its work starts: `navigation/`, `software/`,
`integration/` and `testing/` are expected.

## Documents

Read them in this order. Each one builds on the one before.

| Document | What it covers |
| --- | --- |
| [System Requirements Specification](docs/system-requirements.md) | What the rover must do. Every requirement has an identifier, such as `REQ-MECH-003`, that the other documents refer to |
| [Mechanical Design Calculations](mechanical/docs/design-calculations.md) | Wheel torque and speed, motor selection, shaft load, mass budget, frame strength, stability |
| [Drivetrain Frame Design](mechanical/docs/frame-design.md) | Frame dimensions, layout, motor mounting and the cut list |
| [Electrical Design and Power Budget](electrical/docs/electrical-design.md) | Supply rails, load list, runtime, fuses and wire sizes |
| [Electrical Block Diagram](electrical/docs/block-diagram.md) | How power and signals flow between the components |
| [Component Selection Report](docs/component-selection.md) | Every component, with the reason it was kept, changed or added |

Each document carries its own revision history. Open items are listed in section 8 of
the requirements specification.

The block diagrams are written in Mermaid. They render on GitHub, and in VS Code with a
Mermaid preview extension.

## Team

The project is organised into seven subteams: Mechanical Engineering, Power and Electrical
Engineering, Firmware, Robotics SLAM and Navigation, Software Development, Systems
Integration, and Testing and Documentation.
