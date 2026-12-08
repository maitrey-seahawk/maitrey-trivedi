/**
 * Site-wide settings: who you are, where to find you, and page copy.
 * Page content lives in src/data/, projects in src/content/projects/ and
 * posts in src/content/blog/. Set your domain with SITE_URL (see .env.example).
 */

export const SITE = {
  /** Your name; used as the site title. */
  title: 'Maitrey Trivedi',
  description:
    'Customer Success Manager and Certified ScrumMaster® with 6+ years leading distributed teams to deliver web, software and eCommerce projects.',
  /** Default author on posts and in feeds. */
  author: 'Maitrey Trivedi',
  jobTitle: 'Customer Success Manager',
  /** Letter in the header badge. */
  monogram: 'M',
  /** Letters on generated share images. */
  ogMonogram: 'MT',
  lang: 'en',
  /** "Source" link in the footer; empty string hides it. */
  sourceUrl: '',
}

/**
 * Leave a link empty ('') to hide it everywhere on the site.
 * TODO: add your public email (as 'mailto:you@domain.com') and LinkedIn URL.
 */
export const LINKS = {
  email: '',
  linkedin: '',
}

/** Shown in the footer and as `sameAs` in structured data. */
export const SOCIALS = [{ label: 'LinkedIn', href: LINKS.linkedin }].filter(
  (social) => social.href,
)

/** Where "get in touch" buttons point: email, then LinkedIn, then About. */
export const CONTACT_HREF = LINKS.email || LINKS.linkedin || '/about/'

export const NAV = [
  { label: 'About', href: '/about/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Writing', href: '/blog/' },
]

export const PAGES = {
  about: {
    title: 'About',
    description:
      'Customer Success Manager, Certified ScrumMaster® and project manager. Bio, experience and skills.',
  },
  projects: {
    title: 'Projects',
    description:
      'Web, software and process projects I have led: from hacked-site recoveries to new builds and team playbooks.',
  },
  blog: {
    title: 'Writing',
    description:
      'Notes on Agile delivery, customer success, and keeping distributed teams in sync.',
  },
}
