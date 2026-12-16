import type { ImageMetadata } from 'astro';
import robotFront from '../assets/projects/robot-front.jpg';
import robotTop from '../assets/projects/robot-top.jpg';
import robotSide from '../assets/projects/robot-side.jpg';
import fridgeCase from '../assets/projects/fridge-case.jpg';
import fridgeBreadboard from '../assets/projects/fridge-breadboard.jpg';
import lockGranted from '../assets/projects/lock-granted.jpg';
import lockDenied from '../assets/projects/lock-denied.jpg';
import lockInternals from '../assets/projects/lock-internals.jpg';

// Every project, written once. The home page cards use all of them; projects with `resume`
// also appear on the resume page, in `resume.order`, using the same bullet points.

// Visual used on the card when there is no photo yet.
export type Visual = 'rc' | 'hamming' | 'lock' | 'schema';

interface Photo {
  src: ImageMetadata;
  alt: string;
  position?: string;
}

// The project's own page (/projects/<slug>/). Written in first person; the team size
// is stated in `role`. Every fact comes from the project report.
export interface ProjectDetail {
  problem: string;
  role: string;
  facts: { label: string; value: string }[];
  design: { title: string; body: string }[];
  code?: { caption: string; text: string };
  results: string[];
  table?: { caption: string; head: string[]; rows: string[][] };
  learned: string[];
  next?: string[];
  gallery?: Photo[];
  /** A video in public/ (path without a leading slash), played muted with controls */
  video?: { src: string; label: string; caption: string };
}

export interface Project {
  slug: string;
  title: string;
  course: string;
  term: string;
  team?: string;
  summary: string;
  points: string[]; // shown on the featured card and on the resume
  resume?: { title: string; order: number };
  tags: string[];
  metric?: { value: string; label: string };
  image?: Photo;
  visual?: Visual;
  featured?: boolean;
  detail: ProjectDetail;
}

// Team projects never list teammates by name, only team size.
export const projects: Project[] = [
  {
    slug: 'autonomous-parking-robot',
    title: 'Autonomous Driving & Parking Robot',
    course: 'ECE 375 · Microprocessor Applications',
    term: 'Fall 2026',
    team: 'Team of 4',
    summary:
      'An HCS12 microcontroller programmed in C drives a robot through a lane-bounded track and parks it in an open space with no human input once it starts.',
    points: [
      'Programmed an HCS12 microcontroller in C to drive a robot through a track and park it, on a four-person team',
      'Tuned PWM servo control and three line sensors to keep the robot centered and detect when to turn',
      'Built a replacement battery connector and recalibrated drive settings after a servo motor failed',
    ],
    resume: { title: 'Autonomous Driving and Parking Robot', order: 1 },
    tags: ['Embedded C', 'HCS12', 'PWM', 'Sensors'],
    metric: { value: '~2 in', label: 'clearance per side' },
    image: {
      src: robotFront,
      alt: 'Front view of the autonomous robot: omni-wheels, an ultrasonic sensor, three red line sensors on arms, and the Dragon12 board wired on top',
      position: '50% 58%',
    },
    featured: true,
    detail: {
      problem:
        'Leave a starting box, follow a lane-bounded track to a parking area, and park fully inside the one open space, with no line crossings, no collisions, and no help once the run starts. One of two routes is blocked by a road block placed at random before each run. The lanes leave about 2 inches of clearance on each side, and two servos never run at exactly the same speed, so the robot naturally drifts.',
      role:
        'I worked on every stage of this project as part of a team of four: testing the hardware, writing and tuning the C program, debugging failures, and writing the report. Every team started from the same pre-built robot and a set of instructor-provided subroutines for the servos and sensors. The work was turning those pieces into a program that completes the track, and tuning it to our robot.',
      facts: [
        { label: 'Controller', value: 'HCS12 on a Dragon12 board' },
        { label: 'Language', value: 'C' },
        { label: 'Sensors', value: '3 line sensors' },
        { label: 'Drive', value: '2 servos under PWM control' },
      ],
      design: [
        {
          title: 'Drive and steering',
          body: 'Two servo motors turn gears that drive the wheels, and the HCS12 controls each one with a PWM signal. Driving both wheels moves the robot straight; changing one wheel’s speed relative to the other steers it.',
        },
        {
          title: 'Lane keeping',
          body: 'Two line sensors stick out from the front corners at 45 degrees, so they see a boundary line before the wheels reach it. When the left sensor sees a line the robot steers right, and when the right sensor sees one it steers left.',
        },
        {
          title: 'Knowing when to turn',
          body: 'A center sensor points straight ahead, so it only sees a line when a boundary crosses the robot’s path. That marks the end of a straightaway and triggers the turn onto the next section.',
        },
        {
          title: 'Program flow',
          body: 'On power-up the program sets up the ports, PWM channels and sensor inputs, then drives forward while checking the sensors: steer away from a side line, turn at a crossing line, and pull into the space at the parking area.',
        },
      ],
      results: [
        'In the final demo on December 3, 2026, the robot drove the track without crossing a line, reached the parking area, and parked inside the space.',
        'I tested every component on its own before writing the main program: each servo, each line sensor on and off a line, and the ping sensor. When something failed later, that made it quick to tell a hardware problem from a code problem.',
        'When a servo motor failed partway through, it was replaced and I recalibrated the drive settings, since no two servos run exactly the same.',
        'When the connector between the battery and the board went missing, I built a replacement from new wires to get the robot running again.',
      ],
      learned: [
        'Testing parts in isolation before integrating turned two hardware failures into short detours instead of long debugging sessions.',
        'Sensor placement does a lot of the work. Angling the corner sensors outward gave the robot time to correct before a wheel crossed a line.',
        'Turns tuned to fixed values are sensitive to battery level and servo differences; feedback from the sensors holds up better.',
      ],
      next: [
        'Use the ultrasonic sensor to detect the road block and the open parking space, so the robot handles any layout on its own.',
        'Make the turns depend on sensor feedback rather than tuned values, so they stay accurate as the battery drains.',
      ],
      video: {
        src: 'videos/robot-demo.mp4',
        label: 'Video of the robot driving the taped track on its own, from the starting box to the parking area',
        caption: 'A full run of the track with no human input, at normal speed.',
      },
      gallery: [
        {
          src: robotTop,
          alt: 'Top view of the robot: the Dragon12 board with its LCD and breadboard, the ultrasonic sensor at the front, and the three line sensors on arms',
        },
        {
          src: robotSide,
          alt: 'Side view of the robot on the track, showing the omni-wheels, the angled corner sensor arms, and the wiring to the board',
        },
      ],
    },
  },
  {
    slug: 'fridge-door-alarm',
    title: 'Automatic Fridge Door Alarm',
    course: 'ECE 211 · Circuits',
    term: 'Fall 2026',
    team: 'Team of 2',
    summary:
      'A transistor circuit that sounds a buzzer only when the fridge door stays open too long: a photoresistor senses the light, and an RC timer sets the delay.',
    points: [
      'Designed a 200 kΩ · 200 µF RC timer (τ = 40 s) that trips a two-transistor buzzer driver at 1.17 V',
      'Predicted a 10.1 s delay from the capacitor-charging equation; measured 10.5 s on the bench',
      'Debugged stage by stage with a multimeter, including in-circuit resistance errors and a miswired ground',
    ],
    tags: ['Analog', 'RC Timing', 'BJTs', 'Breadboarding'],
    metric: { value: '10.1 s → 10.5 s', label: 'calculated vs. measured' },
    visual: 'rc',
    detail: {
      problem:
        'A fridge or freezer door left open spoils food and wastes energy. The alarm had to sense the door opening, ignore quick trips into the fridge, sound only if the door stayed open past a set delay, and reset on its own when the door closed, using only basic components on a 5 V supply.',
      role:
        'I worked on every stage of this project as part of a team of two: designing the circuit, calculating the timing, building it on a breadboard, and debugging it with a multimeter.',
      facts: [
        { label: 'Supply', value: '5 V DC' },
        { label: 'Timer', value: '200 kΩ · 200 µF, τ = 40 s' },
        { label: 'Trip point', value: '1.17 V' },
        { label: 'Parts', value: 'Photoresistor, 3 BJTs, buzzer, LED' },
      ],
      design: [
        {
          title: 'Light sensor',
          body: 'A photoresistor and a 100 kΩ resistor form a voltage divider that controls the first transistor. With the door closed it is dark, the transistor is on, and the timing capacitors are held at 0 V. When light hits the photoresistor its resistance drops, the transistor turns off, and the capacitors start charging. Closing the door drains them almost instantly, so the timer resets every time.',
        },
        {
          title: 'RC timer',
          body: 'Two 100 µF capacitors in parallel (200 µF) charge through two 100 kΩ resistors in series (200 kΩ), giving a time constant of τ = RC = 40 s.',
        },
        {
          title: 'Buzzer driver',
          body: 'The timing resistors pass only a tiny current, so two transistors work together to switch enough current for the buzzer. Together they turn on at about 1.17 V, measured with a multimeter. An LED with a 330 Ω resistor sits in parallel with the buzzer and lights when the alarm sounds.',
        },
        {
          title: 'Predicting the delay',
          body: 'Using the capacitor-charging equation Vc(t) = Vs(1 − e^(−t/τ)) with the measured 5.25 V supply: 1.17 = 5.25(1 − e^(−t/40)), so t = 40 × 0.252 = 10.1 s.',
        },
      ],
      table: {
        caption: 'Bench measurements',
        head: ['Measurement', 'Expected', 'Measured'],
        rows: [
          ['Power supply voltage', '5 V', '5.25 V'],
          ['Total timing resistance', '200 kΩ', '210 kΩ'],
          ['Capacitor voltage, light covered', '0 V', '0.1 V'],
          ['Capacitor voltage, light uncovered', 'about 1.2 V', '1.17 V'],
          ['Delay time', '10.1 s', '10.5 s'],
        ],
      },
      results: [
        'The circuit detects the fridge light, waits before sounding the buzzer, and resets as soon as the door closes. The measured delay of 10.5 s landed within half a second of the 10.1 s prediction.',
        'The buzzer first sounded instantly with no delay. Checking the capacitor voltage with a multimeter and reseating the parts fixed it; the voltage then rose slowly and leveled off at 1.17 V.',
        'A resistor check read 116 kΩ instead of 200 kΩ because it was measured in-circuit. I confirmed the color codes, lifted one leg, and remeasured to get the correct value.',
        'When the buzzer stopped working, I measured each transistor pin and found a ground wire plugged into the 5 V rail.',
        'I removed a 10 kΩ potentiometer meant to make the delay adjustable after calculating that it changed the delay by only about half a second next to 200 kΩ.',
      ],
      learned: [
        'Measuring voltage one stage at a time, from input to output, makes it much easier to find where a fault is.',
        'How voltage dividers, capacitor charging, and transistor switching work together in a real circuit.',
        'Calculating a part’s effect before relying on it: the potentiometer looked useful on paper until the numbers showed it barely mattered.',
      ],
      next: [
        'Lengthen the delay to about 30 s for real use, which needs roughly 595 kΩ of timing resistance (six 100 kΩ resistors in series).',
        'Add a 500 kΩ to 1 MΩ potentiometer so the delay is adjustable by a noticeable amount.',
        'Run it from a battery and add a button to mute the alarm.',
      ],
      gallery: [
        {
          src: fridgeCase,
          alt: 'The finished fridge door alarm in its dark gray enclosure, with the indicator LED on the front and a DC power adapter plugged in',
        },
        {
          src: fridgeBreadboard,
          alt: 'The alarm circuit on a breadboard: transistors, timing capacitors and resistors, the buzzer, and the LED, wired to the 5 V supply',
        },
      ],
    },
  },
  {
    slug: 'arduino-digital-lock',
    title: 'Arduino Digital Lock',
    course: 'ECE 101 · Introduction to Electrical and Computer Engineering',
    term: 'Spring 2026',
    team: 'Team of 2',
    summary:
      'A keypad-and-LCD lock with a 3D-printed housing and latch, driven by an Arduino and a servo motor, and presented to faculty.',
    points: [
      'Built a digital lock with an Arduino, 4x4 keypad, LCD, and servo motor; presented the system to faculty',
      'Wrote embedded C for keypad scanning, password validation, and servo actuation',
      'Fixed LCD power instability from servo current spikes and resolved keypad pin ordering conflicts',
    ],
    resume: { title: 'Arduino-Based Digital Lock System', order: 3 },
    tags: ['Arduino', 'Embedded C', 'Servo', 'LCD', '3D Printing'],
    image: {
      src: lockGranted,
      alt: 'Front panel of the digital lock: the LCD reads “Access Granted, Press # to Lock” above a lit green LED and a 4x4 keypad',
      position: '50% 30%',
    },
    visual: 'lock',
    detail: {
      problem:
        'Build a working electronic lock: enter a code on a keypad, show feedback on a display, and drive a motor to lock and unlock, all on a single microcontroller.',
      role:
        'I worked on every part of this project as part of a team of two: designing and 3D printing the housing and locking mechanism, wiring the hardware, writing the embedded C, debugging power and pin issues, and presenting the finished system to faculty.',
      facts: [
        { label: 'Controller', value: 'Arduino' },
        { label: 'Language', value: 'Embedded C' },
        { label: 'Input', value: '4x4 keypad' },
        { label: 'Output', value: 'LCD, servo, red and green LEDs' },
        { label: 'Fabrication', value: '3D-printed housing and latch' },
      ],
      design: [
        {
          title: 'Hardware',
          body: 'An Arduino reads a 4x4 keypad, shows status on an LCD, and drives a servo motor that moves the lock.',
        },
        {
          title: 'Keypad scanning',
          body: 'The firmware scans the rows and columns of the 4x4 keypad matrix to detect which key is pressed.',
        },
        {
          title: 'Password check and actuation',
          body: 'The entered code is checked against the stored password, and the servo moves the lock when it matches.',
        },
        {
          title: 'Feedback to the user',
          body: 'A correct code lights the green LED and shows “Access Granted, Press # to Lock” on the LCD; pressing # locks it again. A wrong code lights the red LED and shows “Access Denied, Invalid PIN!”',
        },
        {
          title: '3D-printed housing and latch',
          body: 'The housing and the locking mechanism are 3D printed. The keypad, LCD, and LEDs sit on the front panel, and the Arduino, a small breadboard, and the servo that drives the printed latch are mounted inside.',
        },
      ],
      results: [
        'Built and demonstrated a working lock, and presented the system to faculty.',
        'Fixed LCD power instability caused by current spikes when the servo moved.',
        'Resolved keypad pin ordering conflicts so each key read correctly.',
      ],
      learned: [
        'A motor and logic on the same supply affect each other, so power has to be planned, not just connected.',
        'Pin mapping is a common source of bugs; checking the wiring against the code early saves time.',
      ],
      gallery: [
        {
          src: lockDenied,
          alt: 'The lock after a wrong code: the LCD reads “Access Denied, Invalid PIN!” and the red LED is lit',
        },
        {
          src: lockInternals,
          alt: 'Inside the lock housing: the Arduino, the back of the LCD, a small breadboard, the keypad ribbon cable, and the 3D-printed latch driven by a servo',
        },
      ],
    },
  },
  {
    slug: 'matrix-encryption-error-correction',
    title: 'Secret, Error-Free Messages with Matrices',
    course: 'MAT 249 · Engineering Mathematics',
    term: 'Fall 2026',
    team: 'Team of 2',
    summary:
      'Encrypting messages with Hill-cipher key matrices and fixing flipped bits with a Hamming(7,4) code, the same ideas that protect Wi-Fi packets and memory chips.',
    points: [
      'Encrypted and decrypted messages with 2×2 and 3×3 key matrices, inverting by formula and Gauss-Jordan elimination',
      'Built a Hamming(7,4) code from a generator matrix using mod-2 arithmetic',
      'Used the parity-check syndrome to locate and correct a single flipped bit',
    ],
    tags: ['Linear Algebra', 'Hamming Codes', 'Cryptography'],
    metric: { value: '110₂ = 6', label: 'syndrome → flipped bit' },
    visual: 'hamming',
    detail: {
      problem:
        'Every text, Wi-Fi packet, and stored file travels as numbers, and two things can go wrong: someone can intercept a private message, or electrical noise can flip a bit. The project showed how matrices handle both problems, using only course math, through three worked examples.',
      role:
        'I worked on every part of this project as part of a team of two: the encryption and error-correction examples, the hand-worked solutions, and the report.',
      facts: [
        { label: 'Encryption', value: 'Hill cipher, 2×2 and 3×3 keys' },
        { label: 'Error correction', value: 'Hamming(7,4) code' },
        { label: 'Methods', value: 'Inverses, Gauss-Jordan, mod-2 arithmetic' },
      ],
      design: [
        {
          title: 'Encrypting with a 2×2 key',
          body: 'Letters become numbers (A = 1 to Z = 26) and are grouped into vectors, then multiplied by the key matrix K = [3 2; 1 1]. Its determinant is 1, so it has an inverse. “HELP” is sent as 34, 13, 68, 28, and multiplying by K⁻¹ recovers it.',
        },
        {
          title: 'A harder 3×3 key',
          body: 'The 9-letter message “ENGINEERS” was encrypted with a 3×3 key whose determinant is 2, found by cofactor expansion. The inverse, found with Gauss-Jordan elimination, has fractions, yet decryption still returns whole numbers because K⁻¹ undoes exactly what K did.',
        },
        {
          title: 'Adding parity bits',
          body: 'For the 4-bit message 1011, a generator matrix G adds three parity bits at positions 1, 2, and 4 using mod-2 arithmetic, producing the 7-bit codeword 0110011.',
        },
        {
          title: 'Finding a flipped bit',
          body: 'Noise flips bit 6, so 0110001 arrives. Multiplying by the parity-check matrix H gives the syndrome 110 in binary, which is 6: the position of the bad bit. Flipping it back recovers 1011.',
        },
      ],
      results: [
        'Encrypted and decrypted messages of different lengths with 2×2 and 3×3 key matrices.',
        'Showed why a key must have a nonzero determinant: without an inverse, the message can never be decoded.',
        'Located and corrected a single flipped bit using only the received codeword and the parity-check matrix.',
      ],
      learned: [
        'Encryption hides a message; an error-correcting code leaves the data readable and adds bits that protect it.',
        'The same ideas protect everyday texts, Wi-Fi signals, and saved files, carried out by hardware instead of by hand.',
      ],
    },
  },
  {
    slug: 'fraternity-database',
    title: 'Sigma Gamma Fraternity Database',
    course: 'ISC 329 · Database Management',
    term: 'Fall 2026',
    team: 'Team of 3',
    summary:
      'Replaced an executive board’s error-prone spreadsheet with a normalized relational database for members, dues, events, and RSVPs.',
    points: [
      'Designed a database to replace the exec board’s spreadsheet for member roster, dues, and RSVPs',
      'Normalized a 23-attribute spreadsheet into four BCNF/4NF relations, removing update and deletion anomalies',
      'Wrote six SQL and relational algebra queries using joins, outer joins, aggregation, and division',
    ],
    resume: { title: 'Sigma Gamma Fraternity Database', order: 2 },
    tags: ['SQL', 'Relational Algebra', 'Normalization', 'E-R Modeling'],
    metric: { value: '23 → 4', label: 'attributes → normalized relations' },
    visual: 'schema',
    detail: {
      problem:
        'The fraternity’s executive board tracked members, dues, and event RSVPs in one spreadsheet. Emails and phone numbers were copied across many rows, and deleting a row could erase a member’s only dues record along with it.',
      role:
        'I worked on every stage of this project as part of a team of three: the proposal, the E-R diagram, the design assumptions, the relational schema, the relational algebra and SQL queries, normalization, and the final report and presentation.',
      facts: [
        { label: 'Relations', value: 'MEMBER, DUES, EVENT, RSVP' },
        { label: 'Foreign keys', value: '5' },
        { label: 'Normal form', value: 'BCNF and 4NF' },
        { label: 'Queries', value: '6, in SQL and relational algebra' },
      ],
      design: [
        {
          title: 'Starting point',
          body: 'The original sheet, as one relation, had 23 attributes and the key (member_id, semester, event_id). A new event could not be added until someone RSVPed and had a dues record; deleting an RSVP could delete unpaid dues; and changing one email meant editing every row for that member.',
        },
        {
          title: 'Normalizing step by step',
          body: 'Splitting into MEMBER, DUES, EVENT, and RSVP removed the partial dependencies (2NF). Dropping a stored payment status removed a transitive dependency (3NF). Every determinant is now a key (BCNF), and separating dues from RSVPs removed the multivalued dependencies (4NF).',
        },
        {
          title: 'Keys that enforce the rules',
          body: 'Surrogate keys let names, emails, and semesters change without breaking references. RSVP uses the composite key (member_id, event_id), so a member can have only one RSVP per event without extra application code.',
        },
        {
          title: 'One table, two roles',
          body: 'A member can owe dues and also log them, and can RSVP to events and also create them. Each role is its own foreign key back to MEMBER, so four of the five foreign keys point to the same table.',
        },
        {
          title: 'Derived, not stored',
          body: 'Payment status (paid, partial, or unpaid) is calculated from the amount owed and the amount paid. Storing it would let the two disagree.',
        },
      ],
      code: {
        caption: 'Attendance per event, keeping events with no one attending (left outer join with aggregation)',
        text: `SELECT e.event_id, e.event_name,
       COUNT(r.member_id) AS num_attending
FROM event e
LEFT JOIN rsvp r
  ON e.event_id = r.event_id
 AND r.response_status = 'attending'
GROUP BY e.event_id, e.event_name;`,
      },
      results: [
        'A four-relation schema in BCNF and 4NF that removes the insertion, deletion, and update problems of the original spreadsheet.',
        'Six queries ranging from simple selection to division, such as finding members who RSVPed to every event in a semester, each traced against test data.',
        'An updated E-R diagram with cardinality and participation that matches the final design.',
      ],
      learned: [
        'Designing the data first, around the questions it has to answer, prevents problems that are hard to fix later.',
        'Values that can be calculated should not be stored, or they will eventually disagree.',
        'Cutting scope on purpose, such as a separate pledge-class entity and an optional web app, kept the design focused on what the board actually needs.',
      ],
      next: [
        'Build the dashboard web app on top of the schema.',
        'Add a PAYMENT entity to track individual payments and due dates.',
      ],
    },
  },
];

export const resumeProjects = projects
  .filter((p) => p.resume)
  .sort((a, b) => a.resume!.order - b.resume!.order);
