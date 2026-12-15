import type { ImageMetadata } from 'astro';
import robotFront from '../assets/projects/robot-front.jpg';

// Every project, written once. The home page cards use all of them; projects with `resume`
// also appear on the resume page, in `resume.order`, using the same bullet points.

// Visual used on the card when there is no photo yet.
export type Visual = 'rc' | 'hamming' | 'lock' | 'schema';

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
  image?: { src: ImageMetadata; alt: string; position?: string };
  visual?: Visual;
  featured?: boolean;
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
  },
  {
    slug: 'arduino-digital-lock',
    title: 'Arduino Digital Lock',
    course: 'Embedded Systems Build',
    term: 'Spring 2026',
    summary:
      'A keypad-and-LCD lock driven by an Arduino and a servo motor, presented to faculty.',
    points: [
      'Built a digital lock with an Arduino, 4x4 keypad, LCD, and servo motor; presented the system to faculty',
      'Wrote embedded C for keypad scanning, password validation, and servo actuation',
      'Fixed LCD power instability from servo current spikes and resolved keypad pin ordering conflicts',
    ],
    resume: { title: 'Arduino-Based Digital Lock System', order: 3 },
    tags: ['Arduino', 'Embedded C', 'Servo', 'LCD'],
    visual: 'lock',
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
  },
];

export const resumeProjects = projects
  .filter((p) => p.resume)
  .sort((a, b) => a.resume!.order - b.resume!.order);
