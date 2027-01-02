import type { Project } from '@/api/contract'
import { About } from './About'
import { Contact } from './Contact'
import { Hero } from './Hero'
import { OpenSource } from './OpenSource'
import { Projects } from './Projects'

// Temporary, until the API step.
const projects: Project[] = [
  { slug: 'one', title: 'Project one', summary: 'Placeholder', bodyHtml: '', isPublic: false },
  { slug: 'two', title: 'Project two', summary: 'Placeholder', bodyHtml: '', isPublic: false },
]

export function Landing() {
  return (
    <>
      <Hero />
      <About />
      <Projects projects={projects} />
      <OpenSource />
      <Contact />
    </>
  )
}