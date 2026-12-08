import { getCollection, type CollectionEntry } from 'astro:content'

export type Project = CollectionEntry<'projects'>

/** Published projects, sorted by `order` and then by title. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection(
    'projects',
    ({ data }) => import.meta.env.DEV || !data.draft,
  )
  return projects.sort(
    (a, b) =>
      a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  )
}

/** The first featured project, or the first project if none is featured. */
export async function getFeaturedProject(): Promise<Project | undefined> {
  const projects = await getProjects()
  return projects.find((p) => p.data.featured) ?? projects[0]
}
