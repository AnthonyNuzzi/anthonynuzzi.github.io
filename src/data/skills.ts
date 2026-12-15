// Skills, coursework and certifications.
// The website groups skills for an EE audience; the resume keeps the exact lines from the Word file.

export const skillGroups = [
  {
    title: 'Circuits & Electronics',
    icon: 'chip',
    items: ['Circuit Analysis', 'Analog Circuits (BJTs, RC timing)', 'Digital Logic Design', 'Breadboard Prototyping', 'Schematic Reading'],
  },
  {
    title: 'Embedded & Lab',
    icon: 'wrench',
    items: ['Arduino', 'HCS12 / Dragon12', 'Sensors & Servos', 'Hardware Interfacing', 'Multimeter Debugging'],
  },
  {
    title: 'Programming',
    icon: 'code',
    items: ['C', 'Python', 'Java', 'SQL'],
  },
  {
    title: 'Design & Tools',
    icon: 'pipeline',
    items: ['Git', 'Docker', 'Linux', 'Fusion 360', 'Bluebeam', 'MEP & Electrical Drawings'],
  },
];

export const certifications = ['OSHA 10-Hour General Industry', 'CPR', 'First Aid'];

// Resume "Technical Skills" lines, matching the Word resume
export const resumeSkills = [
  {
    label: 'Engineering',
    value: 'Circuit Analysis, Digital Logic Design, Embedded Systems, Hardware Interfacing, Blueprint and Schematic Reading',
  },
  { label: 'Programming', value: 'C, Python, SQL, Java' },
  {
    label: 'Tools & Software',
    value: 'Git, Bitbucket, Docker, Bamboo, Artifactory, Linux/WSL, Godot, Arduino, Fusion 360, Bluebeam',
  },
  { label: 'Certifications', value: certifications.join(', ') },
];

export const coursework = [
  { code: 'ECE 211', name: 'Circuits' },
  { code: 'ECE 375', name: 'Microprocessor Applications' },
  { code: 'MAT 249', name: 'Engineering Mathematics' },
  { code: 'ISC 329', name: 'Database Management' },
];
