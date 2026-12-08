/**
 * Site-wide settings: who you are, where to find you, and page copy.
 * Page content lives in src/data/. Set your domain with SITE_URL (see .env.example).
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
 * Email, if added, must look like 'mailto:you@domain.com'.
 */
export const LINKS = {
  email: '',
  linkedin: 'https://www.linkedin.com/in/maitrey-trivedi/',
}

/** Shown in the footer and as `sameAs` in structured data. */
export const SOCIALS = [{ label: 'LinkedIn', href: LINKS.linkedin }].filter(
  (social) => social.href,
)

/** Sections of the one-page site; each href is an anchor on the home page. */
export const NAV = [
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Skills', href: '/#skills' },
  { label: 'LinkedIn', href: LINKS.linkedin },
]
