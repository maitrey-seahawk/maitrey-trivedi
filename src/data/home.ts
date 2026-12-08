import { CONTACT_HREF, SITE } from '../config.ts'
import { TOOLS as TOOL_NAMES, YEARS_OF_EXPERIENCE } from './experience.ts'

export const IDENTITY = {
  eyebrow: 'Customer Success · Project Management',
  name: SITE.title,
  statement:
    'I keep projects, clients and distributed teams moving: on time, in sync, and with no surprises.',
  primary: { label: 'See projects', href: '/projects/' },
  secondary: { label: 'About me', href: '/about/' },
  location: { label: 'Certified ScrumMaster® (CSM)', href: '/about/#skills' },
  meta: [
    { label: 'Experience', value: `${YEARS_OF_EXPERIENCE} years` },
    { label: 'Focus', value: 'Agile delivery & client success' },
    { label: 'Certified', value: 'ScrumMaster® (CSM)' },
  ],
}

export const NOW = {
  role: 'Customer Success Manager · Seahawk Media',
  building:
    'Coordinating website repairs, updates, new builds and custom development for clients, and mentoring the CSM team.',
  exploring: ['Agile delivery', 'Workflow automation', 'Client experience'],
  updated: 'December 2026',
}

export const BUILDING = {
  status: 'Improving',
  title: 'Smoother delivery, happier clients',
  summary:
    'Streamlining how the team communicates, resolves issues and manages projects.',
  tags: ['Process', 'Communication', 'Automation', 'Mentoring'],
  href: '/projects/process-streamlining/',
}

export const SELECTED_WORK = {
  title: 'What I do',
  themes: [
    { label: 'Agile delivery', icon: 'layers' },
    { label: 'Client success', icon: 'network' },
    { label: 'Process improvement', icon: 'chart' },
    { label: 'Team mentoring', icon: 'spark' },
  ] as const,
  href: '/projects/',
  action: 'View projects',
}

export const TOOLS = {
  title: 'Toolkit',
  description: 'Where my projects, sprints and client requests live.',
  tools: TOOL_NAMES,
}

export const CONTACT = {
  href: CONTACT_HREF,
  heading: 'Have a project that needs steering?',
  subheading: "Let's talk.",
  action: 'Get in touch',
}
