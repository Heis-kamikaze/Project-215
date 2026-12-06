/*
 * Parts catalogue for the drivetrain viewer.
 *
 * Every dimension the model is built from is in ROVER.dims, in millimetres.
 * Every part's text (what it is, how it is fixed, what it carries) is in ROVER.parts.
 * Change a value here and the model and the text both follow.
 *
 * Axes: x forwards, y to the left, z up. z = 0 is the underside of the floor plate.
 */
window.ROVER = {
  dims: {
    frameLength: 525,
    frameWidth: 425,
    frameHeight: 90,
    tube: 25,              // square tube, outside
    tubeWall: 2,
    floorThickness: 2,
    floorLength: 405,      // ends at the outer bottom cross tubes
    wheelbase: 300,
    bottomTubeX: [-190, -110, 0, 110, 190],   // centres of the bottom cross tubes
    topCrossX: [-250, 0, 250],                // centres of the top cross rails
    postLength: 38,
    wheelDiameter: 120,
    tyreWidth: 40,
    motorAxisHeight: 25,   // above the floor underside; set by the bracket
    bracketThickness: 3,
    tyreGap: 7,            // bracket face to the inner face of the tyre
    groundClearance: 35
  },

  groups: [
    { id: 'frame', name: 'Frame' },
    { id: 'drive', name: 'Drive' },
    { id: 'power', name: 'Power' },
    { id: 'control', name: 'Motor control' },
    { id: 'safety', name: 'Sensors and safety' }
  ],

  parts: {
    /* ---------------------------------------------------------------- frame */
    topSideRail: {
      name: 'Top side rail', group: 'frame', qty: 2,
      material: '6061 aluminium square tube, 25 × 25 × 2 mm',
      size: '525 mm long',
      attach: 'Welded on top of five posts and to the ends of the three top cross rails.',
      fixing: 'A weld all round the top of each post, and a weld at each cross rail end. Six M5 threaded inserts in its top face take the upper body.',
      carries: 'Collects the wheel load from the five posts on its side and ties the frame together from front to back. The upper body bolts onto it.',
      why: 'Checked with the whole rover\'s weight, times three for bumps, on the middle of one rail: 44 MPa against a yield strength of 240 MPa, a safety factor of 5.4. In the real frame a post holds it up every 80 to 110 mm, so the true stress is far lower.'
    },
    topCrossRail: {
      name: 'Top cross rail', group: 'frame', qty: 3,
      material: '6061 aluminium square tube, 25 × 25 × 2 mm',
      size: '375 mm long',
      attach: 'Welded between the two top side rails, at the front, the middle and the back.',
      fixing: 'One weld at each end, onto the inner face of a side rail.',
      carries: 'Holds the two sides square and parallel. The front and back rails carry the bumpers, and the upper body rests across all three.',
      why: 'These rails carry almost none of the wheel load. They stop the frame racking out of square.'
    },
    post: {
      name: 'Post', group: 'frame', qty: 10,
      material: '6061 aluminium square tube, 25 × 25 × 2 mm',
      size: '38 mm long',
      attach: 'Welded upright between the end of a bottom cross tube and the underside of the top side rail.',
      fixing: 'A weld all round at the bottom and at the top.',
      carries: 'Passes the wheel load from the bottom cross tubes up to the top side rail, in straight compression.',
      why: 'On a hard bump each of the two posts beside a wheel carries about 55 N. Over the tube\'s 184 mm² of metal that is under 1 MPa.'
    },
    bottomCrossTube: {
      name: 'Bottom cross tube', group: 'frame', qty: 5,
      material: '6061 aluminium square tube, 25 × 25 × 2 mm',
      size: '425 mm long',
      attach: 'Lies across the frame on top of the floor plate. The floor is riveted to its underside and a post is welded onto each end.',
      fixing: 'About nine 4 mm blind rivets through the floor into its bottom wall, and a weld to each post.',
      carries: 'Two tubes sit at each axle, one in front of the motors and one behind. They take the wheel load from the strip of floor between them and hand it to their posts. The middle tube only stiffens the floor under the battery and electronics.',
      why: 'The motor bracket is bolted right beside the end of the tube, next to the post, so the tube is hardly bent at all: the load goes almost straight up the post.'
    },
    floor: {
      name: 'Floor plate', group: 'frame', qty: 1,
      material: 'Aluminium sheet, 2 mm',
      size: '405 × 425 mm',
      attach: 'Riveted to the underside of all five bottom cross tubes.',
      fixing: 'About 45 blind rivets, 4 mm, spaced about 45 mm apart along each tube and set from below. It is not welded, so it does not warp.',
      carries: 'Carries the battery and electronics, about 2.5 kg. Between the two tubes at each axle it also carries the motor brackets.',
      why: 'A wheel pushes its bracket upwards, which presses the floor up against the tubes, so the wheel load does not pull on the rivets. The floor only has to bridge the 55 mm between the two tubes: about 25 MPa in the sheet on a hard bump. Under the battery it spans 85 mm and sags less than 0.1 mm.'
    },
    rivet: {
      name: 'Floor rivet', group: 'frame', qty: 45,
      material: 'Blind (pop) rivet, 4 mm, aluminium body',
      size: '4 mm diameter, grip 3 to 5 mm',
      attach: 'Set from below through the floor plate into the bottom wall of a cross tube.',
      fixing: 'Drill 4.1 mm through the floor and the tube wall together, then set the rivet. The low head stays underneath.',
      carries: 'Holds the floor up against the tubes and carries the weight of whatever sits on the floor.',
      why: 'The battery and electronics, times three for bumps, pull about 75 N in total, shared by 45 rivets: under 2 N each. One 4 mm rivet holds several hundred newtons.'
    },
    insert: {
      name: 'Upper body insert', group: 'frame', qty: 6,
      material: 'M5 threaded insert (rivet nut), steel',
      size: 'M5',
      attach: 'Set into a hole in the top face of a top side rail.',
      fixing: 'Three in each side rail: near the front, at the middle and near the back. The upper body is bolted down into them.',
      carries: 'Holds the 3D-printed upper body and its cargo onto the frame.',
      why: 'Positions are to be agreed with the upper body design.',
      confirm: 'Positions'
    },

    /* ---------------------------------------------------------------- drive */
    bracket: {
      name: 'Motor bracket (bought)', group: 'drive', qty: 4,
      material: 'L-bracket for 37 mm gear motors, steel or machined aluminium, about 3 mm thick',
      size: 'About 46 mm wide, 44 mm tall, base 30 mm deep',
      attach: 'Stands on the floor plate in the gap between the two axle tubes. Four bolts through the floor hold it down.',
      fixing: '4 × M3 bolts with the heads under the floor, and washers and nyloc nuts on top inside the frame. Mark the four holes through the bracket itself.',
      carries: 'Takes the whole wheel load from the motor\'s face and passes it through its base into the floor.',
      why: 'On a hard bump 110 N acts 30 mm out from the bracket\'s face, which tries to bend its corner with 3.3 N·m. In 3 mm steel that is about 48 MPa against 250 MPa, a safety factor of 5. A thin stamped aluminium bracket has about a third of that margin, which is why a steel or machined one is specified.',
      confirm: 'Height, width and hole positions, on the bracket you buy. It sets the motor height and so the ground clearance.'
    },
    bracketBolt: {
      name: 'Bracket bolt and nut', group: 'drive', qty: 16,
      material: 'M3 × 10 bolt, washer and nyloc nut, steel',
      size: 'M3 × 10 mm',
      attach: 'Passes up through the floor plate and the bracket base.',
      fixing: 'Head underneath, nyloc nut on top. A nut hanging below the floor would take 4 mm off the ground clearance.',
      carries: 'Clamps the bracket to the floor. The wheel load tries to lever the bracket up, which pulls on the two bolts nearest the wheel.',
      why: 'About 165 N on each of the two outer bolts on a hard bump. An M3 bolt of grade 8.8 holds about 2 900 N.'
    },
    motor: {
      name: 'Drive motor', group: 'drive', qty: 4,
      material: 'DFRobot FIT0403: 12 V, 90:1 gearbox, 122 rpm, 38 kg·cm stall torque, with encoder',
      size: '37 mm diameter, about 73 mm long, 205 g. Shaft 6 mm, D-shaped',
      attach: 'Its flat front face sits tight against the inside of the bracket. Only the shaft and the 12 mm boss around it pass through the bracket\'s centre hole.',
      fixing: '6 × M3 screws go in from outside, through the bracket, into the threaded holes in the motor\'s face. Thread-lock them. The holes are only about 4 mm deep, so use the screws supplied with the bracket or check the length.',
      carries: 'Drives the wheel, and its output shaft carries the wheel\'s share of the rover\'s weight.',
      why: 'The wheel\'s centre is 30 mm out from the gearbox bearing. On a hard bump that bends the 6 mm shaft with 156 MPa, within what a steel shaft takes. Keeping the wheel this close to the bracket is what keeps the figure down.',
      confirm: 'Body length and shaft length, on the motor delivered.'
    },
    motorScrew: {
      name: 'Motor screw', group: 'drive', qty: 24,
      material: 'M3 machine screw, steel',
      size: 'M3, six for each motor, on a 31 mm circle',
      attach: 'Goes through the bracket face into the motor\'s gearbox.',
      fixing: 'Medium-strength thread-locking fluid on each. Mark a paint line across the head and the bracket so that a screw that has turned shows up.',
      carries: 'Holds the motor to its bracket.',
      why: 'The 110 N bump load is shared by six screws: under 20 N each. Their only risk is working loose with vibration, which the thread-locker prevents.'
    },
    strap: {
      name: 'Motor strap and pad', group: 'drive', qty: 4,
      material: 'Conduit saddle clip or two cable ties, with a rubber pad about 4.5 mm thick',
      size: 'To suit a 37 mm body',
      attach: 'The pad sits under the back of the motor and the strap goes over it, fixed to the floor on both sides.',
      fixing: 'Two rivets or small bolts into the floor, or cable ties through two holes. Snug, not tight.',
      carries: 'No real load. It stops the back end of the motor bouncing.',
      why: 'A motor held only by its face can rock, and rocking is what works the six face screws loose.'
    },
    hexAdapter: {
      name: 'Hex wheel adapter', group: 'drive', qty: 4,
      material: '12 mm hex adapter for a 6 mm shaft, aluminium or brass',
      size: '12 mm across flats',
      attach: 'Slides onto the motor shaft. The wheel\'s rim fits over its hexagon.',
      fixing: 'A grub screw tightened onto the flat of the D-shaft, with thread-locker. This is the fastener most likely to come loose on a rover like this.',
      carries: 'Passes the drive torque from the shaft to the wheel, and the wheel load back to the shaft.',
      why: 'The hexagon carries the torque, so the grub screw only has to stop the adapter sliding along the shaft.'
    },
    wheel: {
      name: 'Wheel', group: 'drive', qty: 4,
      material: '1.9 in rim with a 120 mm off-road tyre and foam insert',
      size: '120 mm diameter, 40 mm wide',
      attach: 'The 12 mm hex socket in the rim fits over the adapter on the motor shaft.',
      fixing: 'One M4 nyloc nut on the end of the adapter clamps the rim.',
      carries: 'Each wheel carries a quarter of the rover: 36.8 N standing at the full 15 kg, taken as 110 N on a hard bump.',
      why: 'These tyres are made for model cars of 2 to 4 kg, so firm foam inserts are fitted to stop them flattening.'
    },
    wheelNut: {
      name: 'Wheel nut', group: 'drive', qty: 4,
      material: 'M4 nyloc nut, steel',
      size: 'M4',
      attach: 'Screws onto the threaded end of the hex adapter, outside the rim.',
      fixing: 'Nyloc, so it does not back off.',
      carries: 'Keeps the wheel on the adapter.',
      why: 'The hexagon takes the torque; the nut only holds the wheel on sideways.'
    },

    /* ---------------------------------------------------------------- power */
    battery: {
      name: 'Battery pack', group: 'power', qty: 1,
      material: '3S4P lithium-ion: twelve 18650 cells, 11.1 V, 12 Ah',
      size: 'About 68 × 76 × 58 mm, about 1.2 kg',
      attach: 'Sits on the floor in the bay just ahead of the middle tube, on the centre line.',
      fixing: 'A hook-and-loop strap around the pack and through two slots in the floor. The middle tube and the inner axle tube stop it sliding.',
      carries: 'It is the heaviest single part, which is why it is on the floor and in the middle.',
      why: 'The bay is 85 mm long and the pack is 68 mm, so it is held front and back by the tubes.',
      confirm: 'Size and cell arrangement, on the pack you build.'
    },
    bms: {
      name: 'BMS', group: 'power', qty: 1,
      material: 'DALY smart BMS, lithium-ion 3S, 12 V, 60 A, common port',
      size: 'About 80 × 61 × 16 mm',
      attach: 'On the floor beside the battery.',
      fixing: 'Double-sided foam pad or two cable ties. Its heavy leads go to the battery negative and the negative bus bar.',
      carries: 'Protects the pack and reports its charge to the Raspberry Pi over a serial link.',
      why: 'Not part of the structure.'
    },
    mainFuse: {
      name: 'Main fuse holder', group: 'power', qty: 1,
      material: 'Inline blade fuse holder with a 40 A fuse',
      size: 'About 45 × 20 × 16 mm',
      attach: 'In the positive lead between the isolator switch and the positive bus bar.',
      fixing: 'Cable-tied to the floor, as close to the battery as the lead allows.',
      carries: 'Protects the 10 AWG battery lead. Peak current is 37 A.',
      why: 'Not part of the structure.',
      confirm: 'Size, on the holder you buy.'
    },
    isolator: {
      name: 'Battery isolator switch', group: 'power', qty: 1,
      material: 'Battery isolator switch, 100 A',
      size: 'About 50 mm across',
      attach: 'On the outer face of the right top side rail, between the wheels, facing sideways.',
      fixing: 'Bolted to a small plate fixed to the rail. It faces outwards because the upper body covers the top of the frame, and it sits between the wheels, which shield it. It may move onto the upper body later.',
      carries: 'Disconnects the battery from everything. It is in the positive lead between the battery and the main fuse; that lead is not drawn.',
      why: 'Not part of the structure.',
      confirm: 'Size and position.'
    },
    busBar: {
      name: 'Bus bar', group: 'power', qty: 2,
      material: 'M6 power distribution bus bar, five posts, one red and one black',
      size: 'About 96 × 22 mm',
      attach: 'On the floor in the middle of the rear bay, across the frame.',
      fixing: 'Two screws or rivets through the base into the floor.',
      carries: 'The red bar feeds every fuse; the black bar is the common return.',
      why: 'Not part of the structure.',
      confirm: 'Size, on the bars you buy.'
    },
    fuseBlock: {
      name: 'Fuse block', group: 'power', qty: 1,
      material: 'Blade fuse block, eight ways',
      size: 'About 80 × 60 × 25 mm',
      attach: 'On the floor in the front bay, on the right of the battery.',
      fixing: 'Two screws or rivets into the floor.',
      carries: 'One fuse for each branch: 4 × 10 A for the motor drivers, 7.5 A for the servo converter, 5 A for the computer converter and 2 × 3 A for the control and cellular converters.',
      why: 'Not part of the structure.',
      confirm: 'Size, on the block you buy.'
    },
    conv20: {
      name: 'Servo rail converter', group: 'power', qty: 1,
      material: '300 W, 20 A step-down converter, set to 6.0 V',
      size: 'About 60 × 53 × 27 mm',
      attach: 'On the floor in the front bay, on the left.',
      fixing: 'Four standoffs and screws through the floor.',
      carries: 'Feeds the three cargo servos, up to 7.5 A.',
      why: 'Not part of the structure.',
      confirm: 'Size, on the module you buy.'
    },
    xl4015: {
      name: 'Computer rail converter', group: 'power', qty: 1,
      material: 'XL4015 step-down module, 5 A, set to 5.1 V',
      size: '54 × 23 × 18 mm',
      attach: 'On the floor in the front bay, on the right.',
      fixing: 'Two standoffs and screws. Fit a heat sink.',
      carries: 'Feeds the Raspberry Pi and the lidar.',
      why: 'Not part of the structure.'
    },
    mp1584: {
      name: 'Control and cellular converters', group: 'power', qty: 2,
      material: 'MP1584EN step-down module, 3 A, each set to 5.0 V',
      size: '22 × 17 × 4 mm',
      attach: 'On the floor in the front bay, on the right.',
      fixing: 'Double-sided foam pad.',
      carries: 'One feeds the two ESP32-S3 boards and the sensors; the other feeds the cellular and GPS board.',
      why: 'Not part of the structure.'
    },
    wiring: {
      name: 'Power wiring', group: 'power', qty: 1,
      material: '10 AWG for the battery leads, 16 AWG for the motors and converters',
      size: 'Routes shown are indicative',
      attach: 'Runs along the floor and over the bottom cross tubes.',
      fixing: 'Cable ties to the tubes. Leave slack at the motors.',
      carries: 'Battery to BMS to bus bars, then each driver to its motor.',
      why: 'Not part of the structure. Hidden in the exploded view.'
    },

    /* -------------------------------------------------------------- control */
    driver: {
      name: 'Motor driver', group: 'control', qty: 4,
      material: 'BTS7960 (IBT-2) H-bridge module, 43 A',
      size: '50 × 50 × 43 mm, with its heat sink under the board',
      attach: 'Four in a row across the rear bay, one for each motor.',
      fixing: 'Four standoffs through the board\'s corner holes into the floor, tall enough to clear the heat sink.',
      carries: 'Each drives one motor. Rated 43 A against a motor stall current of 7 A.',
      why: 'Not part of the structure.',
      confirm: 'Which side the heat sink is on, for the modules you buy.'
    },

    /* --------------------------------------------------------------- safety */
    bumper: {
      name: 'Bumper', group: 'safety', qty: 2,
      material: 'Light aluminium or printed strip',
      size: '425 × 40 mm',
      attach: 'Held off the front, or back, top cross rail on two springs.',
      fixing: 'Two M4 threaded inserts in the outer face of the cross rail, 100 mm in from each end.',
      carries: 'Presses a microswitch when the rover touches something.',
      why: 'Not part of the structure. A front contact stops forward drive and still lets the rover back away.'
    },
    bumperSpring: {
      name: 'Bumper spring', group: 'safety', qty: 4,
      material: 'Compression spring on an M4 shoulder bolt',
      size: 'About 16 mm long',
      attach: 'Between the cross rail and the bumper strip.',
      fixing: 'The bolt passes through the strip and the spring into the insert in the rail.',
      carries: 'Holds the strip off the switches until something pushes it.',
      why: 'Not part of the structure.'
    },
    microswitch: {
      name: 'Bumper microswitch', group: 'safety', qty: 4,
      material: 'Lever microswitch',
      size: '28 × 16 × 10 mm',
      attach: 'On the outer face of the cross rail, behind each end of the bumper.',
      fixing: 'Two M3 screws into the rail.',
      carries: 'The front pair is wired to one input of the motion controller and the rear pair to another.',
      why: 'Not part of the structure.'
    },
    ultrasonic: {
      name: 'Ultrasonic sensor', group: 'safety', qty: 4,
      material: 'HC-SR04',
      size: '45 × 20 × 15 mm',
      attach: 'On small brackets on the top rails: one facing ahead, one at each front corner and one at the rear.',
      fixing: 'Two M2 screws through the board into the bracket. Final positions may move to the upper body.',
      carries: 'Measures the distance to obstacles for the sensor and cargo controller.',
      why: 'Not part of the structure.',
      confirm: 'Positions.'
    },
    estop: {
      name: 'Emergency stop', group: 'safety', qty: 1,
      material: 'Mushroom push button, normally closed',
      size: 'About 40 mm head',
      attach: 'On the outer face of the right top side rail, between the wheels, facing sideways.',
      fixing: 'Panel-mounted on a small bracket fixed to the rail. It faces outwards because the upper body covers the top of the frame. It may move onto the upper body later, where it can be hit from any side.',
      carries: 'Breaks the enable line to all four motor drivers, whatever the firmware is doing.',
      why: 'Not part of the structure.',
      confirm: 'Position.'
    }
  },

  /* The route the wheel load takes into the frame, in order. */
  loadPath: [
    { part: 'wheel', title: 'Ground into the wheel',
      text: 'The ground pushes up on each tyre with a quarter of the rover\'s weight: 36.8 N standing at the full 15 kg. Every check below uses three times that, 110 N, to allow for bumps.' },
    { part: 'hexAdapter', title: 'Wheel into the adapter',
      text: 'The rim sits on the hexagon of the adapter, which is fixed to the motor shaft.' },
    { part: 'motor', title: 'Shaft into the motor',
      text: 'The 6 mm shaft carries the load 30 mm out from the gearbox bearing: 156 MPa in the shaft on a hard bump. The wheel is kept this close to the bracket to hold that figure down.' },
    { part: 'motorScrew', title: 'Motor face into the bracket',
      text: 'Six M3 screws hold the motor\'s face against the bracket. They share the load: under 20 N each.' },
    { part: 'bracket', title: 'Bracket into the floor',
      text: 'The bracket\'s corner is bent by 3.3 N·m: about 48 MPa in 3 mm steel against 250 MPa, a safety factor of 5. Four bolts hold its base down; the two nearest the wheel see about 165 N each, of the 2 900 N an M3 bolt holds.' },
    { part: 'floor', title: 'Floor strip onto the two tubes',
      text: 'The bracket stands on a strip of floor only 55 mm long, between the two axle tubes. The wheel load presses that strip up against the tubes, so the rivets are not pulled. About 25 MPa in the sheet.' },
    { part: 'bottomCrossTube', title: 'Bottom cross tubes',
      text: 'One tube in front of the motor and one behind. The bracket is right beside their ends, so they are hardly bent.' },
    { part: 'post', title: 'Up the posts',
      text: 'A post stands on the end of each of those tubes, beside the wheel. Each carries about 55 N in compression: under 1 MPa.' },
    { part: 'topSideRail', title: 'Into the top rails',
      text: 'The top side rail gathers the posts on its side and the cross rails join the two sides. Worst case 44 MPa against 240 MPa, a safety factor of 5.4. The weight of the upper body and cargo comes down the same route in the other direction.' }
  ]
};
