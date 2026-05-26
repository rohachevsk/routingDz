import { redirect } from 'react-router-dom'
import sections from './data/reactSections.json'

export const getFirstPath = () => {
  const section = sections[0]
  return `/react/${section.id}/${section.topics[0].id}`
}

export function rootLoader() {
  return redirect(getFirstPath())
}

export function reactIndexLoader() {
  return redirect(getFirstPath())
}

export function sectionLoader({ params }) {
  const section = sections.find((item) => item.id === params.sectionId)

  if (!section) {
    throw new Response('Section not found', { status: 404 })
  }

  return redirect(`/react/${section.id}/${section.topics[0].id}`)
}

export function articleLoader({ params }) {
  const section = sections.find((item) => item.id === params.sectionId)
  const topic = section?.topics.find((item) => item.id === params.topicId)

  if (!section || !topic) {
    throw new Response('Article not found', { status: 404 })
  }

  return { sections, section, topic }
}
