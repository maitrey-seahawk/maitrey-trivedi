import type { Folder } from '@terrazzo/portfolio'
import { SKILL_GROUPS, YEARS_OF_EXPERIENCE } from './experience.ts'

export const INTRO = {
  greeting: "Hi, I'm Maitrey.",
  /**
   * Portrait next to the bio.
   * TODO: replace public/me.svg with your own photo (e.g. public/me.jpg) and update this path.
   */
  portrait: '/me.svg',
  portraitAlt: 'Portrait illustration',
  paragraphs: [
    `I'm a Certified ScrumMaster® and project manager with ${YEARS_OF_EXPERIENCE} years of experience leading distributed teams to deliver software, web and eCommerce projects.`,
    "I'm known for solving problems and focusing on solutions: when something gets in the way of a project, I find out why and fix the process behind it. Along the way I've sped up delivery, raised client satisfaction and made workflows run more smoothly for the teams I work with.",
    "Today I'm a Customer Success Manager at Seahawk Media. I coordinate website repairs, updates, new builds and custom development, and I'm the link between clients, developers and internal stakeholders across time zones.",
  ],
}

export const FOLDERS: Folder[] = SKILL_GROUPS.map((group, i) => ({
  id: String(i + 1).padStart(2, '0'),
  category: group.category,
  tools: group.tools,
}))
