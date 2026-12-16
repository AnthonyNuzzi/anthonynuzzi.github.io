// Who Anthony is: name, contact, education, and the resume summary.
// Public file: never put the phone number here.

export const profile = {
  name: 'Anthony Nuzzi',
  role: 'Electrical & Computer Engineering',
  school: 'SUNY Oswego',
  degree: 'B.S. Electrical & Computer Engineering',
  grad: 'May 2028',
  location: 'Schenectady, NY',
  email: 'antnuz3@gmail.com',
  linkedin: 'https://www.linkedin.com/in/anthonynuzzi05/',
};

export const education = {
  degree: profile.degree,
  school: profile.school,
  place: 'Oswego, NY',
  dates: `Expected ${profile.grad}`,
  gpa: '3.54/4.0',
};

// Stat tiles in the About section
export const stats = [
  { value: '3.54', label: 'GPA' },
  { value: '2', label: 'Engineering internships' },
  { value: '5', label: 'Hands-on projects' },
  { value: '7 yrs', label: 'Field & renovation work' },
];

// Resume page. The downloadable PDF is exported from the Word resume (see CLAUDE.md).
export const resume = {
  updated: 'December 2026',
  pdf: 'Anthony_Nuzzi_Resume.pdf',
  summary:
    'Electrical & Computer Engineering student building CI/CD for a defense electronic warfare simulator at SRC, with field engineering experience at Turner Construction and 7 years of hands-on property renovation and maintenance.',
};
