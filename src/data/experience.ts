// Jobs and leadership, written once. Used by the home page Experience section and the resume page.
// SRC wording was approved by Anthony's SRC supervisor: changes need re-approval before going live.

export interface Job {
  title: string;
  org: string;
  place: string;
  remote?: boolean;
  sector?: string; // shown on the home page only, e.g. 'Defense R&D'
  start: string; // full month name, e.g. 'September 2026'
  end?: string; // omit while the job is ongoing
  points: string[];
  tags: string[]; // chips on the home page
}

export interface Role {
  title: string;
  resumeTitle?: string; // when the resume words the title differently
  org: string;
  school?: string;
  place?: string;
  start?: string;
  end?: string;
  points: string[];
}

export const jobs: Job[] = [
  {
    title: 'Software Engineering Intern',
    org: 'SRC, Inc.',
    place: 'North Syracuse, NY',
    remote: true,
    sector: 'Defense R&D',
    start: 'September 2026',
    points: [
      'Built CI/CD pipeline components for an internal electronic warfare simulator used in research',
      'Containerized the simulator with Docker and set up artifact storage in JFrog Artifactory for builds and dependencies',
      'Configuring Atlassian Bamboo to automatically test and package code on every push',
    ],
    tags: ['CI/CD', 'Docker', 'JFrog Artifactory', 'Atlassian Bamboo'],
  },
  {
    title: 'Field Engineering Intern',
    org: 'Turner Construction Company',
    place: 'Albany, NY',
    start: 'May 2026',
    end: 'August 2026',
    points: [
      'Supported field engineering on a $70M+ ATEC building project for Hudson Valley Community College',
      'Reviewed architectural and MEP drawings and submittals to support project coordination',
      'Tracked and managed RFIs between project teams and subcontractors to keep issues resolved on schedule',
      'Coordinated subcontractors on-site and supported safety monitoring to maintain schedule and quality',
    ],
    tags: ['MEP drawings', 'RFIs', 'Bluebeam', 'Site coordination'],
  },
  {
    title: 'Property Renovation & Maintenance Assistant',
    org: 'Nuzzi Properties',
    place: 'Glenville, NY',
    start: 'May 2019',
    points: [
      'Renovate and repair 10+ rental properties, including painting, flooring, plumbing, and electrical',
      'Schedule contractors, coordinate with tenants, and help plan and track renovation budgets',
    ],
    tags: ['Electrical', 'Plumbing', 'Budgeting'],
  },
];

export const leadership: Role[] = [
  {
    title: 'President',
    org: 'Sigma Gamma Fraternity',
    school: 'SUNY Oswego',
    place: 'Oswego, NY',
    start: 'January 2026',
    end: 'August 2026',
    points: [
      'Led recruitment of an 11-member pledge class, the largest in a decade, and oversaw executive board operations',
      'Coordinated alumni outreach and fundraising initiatives to strengthen long-term financial sustainability',
    ],
  },
  {
    title: 'Student Member',
    resumeTitle: 'IEEE Student Member',
    org: 'IEEE (Institute of Electrical and Electronics Engineers)',
    points: [],
  },
];

// 'September 2026' -> 'Sep 2026'
const short = (d: string) => d.replace(/^(\w{3})\w*/, '$1');

/** Date range for the home page: 'Sep 2026 – Present'. Roles with no dates read 'Current'. */
export function shortDates(r: { start?: string; end?: string }) {
  if (!r.start) return 'Current';
  return `${short(r.start)} – ${r.end ? short(r.end) : 'Present'}`;
}

/** Date range for the resume: 'September 2026 – Present'. Empty when there are no dates. */
export function fullDates(r: { start?: string; end?: string }) {
  if (!r.start) return '';
  return `${r.start} – ${r.end ?? 'Present'}`;
}
