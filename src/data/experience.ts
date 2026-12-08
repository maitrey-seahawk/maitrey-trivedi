import type { Role } from '@terrazzo/portfolio'

/** Years shown on the home and about pages. */
export const YEARS_OF_EXPERIENCE = '6+'

/**
 * Newest first; shown as a timeline on the About page.
 * TODO: add earlier roles below the current one (company, title, start/end as YYYY-MM).
 */
export const ROLES: Role[] = [
  {
    company: 'Seahawk Media',
    title: 'Customer Success Manager',
    start: '2025-10',
    type: 'Full-time',
    summary:
      'I coordinate web projects for clients, from hacked-website repairs and updates to new builds and custom development, and act as the link between clients, developers and internal stakeholders.',
    sections: [
      {
        title: 'Project delivery',
        items: [
          'Managed and coordinated multiple web projects: hacked website repairs, website updates, new website development and custom development.',
          'Assigned tasks to development teams and ensured timely execution based on project priorities and deadlines.',
          'Coordinated custom development requirements, gathering specifications and ensuring accurate implementation.',
          'Provided technical guidance and troubleshooting support to developers, resolving blockers and ensuring smooth delivery.',
        ],
      },
      {
        title: 'Clients and team',
        items: [
          'Acted as the primary point of coordination between clients, developers and internal stakeholders.',
          'Ensured high client satisfaction through proactive communication and timely project completion.',
          'Trained and mentored Customer Success Managers on processes, project workflows and best practices.',
          'Improved team efficiency by streamlining communication, issue resolution and project management processes.',
        ],
      },
    ],
    skills: ['Client success', 'Agile delivery', 'Jira', 'ClickUp', 'Trello'],
  },
]

/** Skill groups, shown as folders on the About page. */
export const SKILL_GROUPS = [
  {
    category: 'Agile & Scrum',
    tools: [
      'Agile project management',
      'Scrum facilitation',
      'Sprint planning, reviews & retros',
    ],
  },
  {
    category: 'Stakeholders',
    tools: [
      'Stakeholder engagement',
      'Conflict resolution',
      'Negotiation',
      'Client relationship management',
    ],
  },
  {
    category: 'Process & Change',
    tools: [
      'Risk mitigation',
      'Process improvement',
      'Change management',
      'Change impact analysis',
    ],
  },
  {
    category: 'Leadership',
    tools: [
      'Business requirements analysis',
      'Cross-functional team leadership',
      'Continuous improvement',
    ],
  },
]

export const TOOLS = ['Jira', 'ClickUp', 'Trello']
