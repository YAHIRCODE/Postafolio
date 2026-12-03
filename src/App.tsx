import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import { Backend } from './sections/Backend'
import { Frontend } from './sections/Frontend'
import { Platforms } from './sections/Platforms'
import { Process } from './sections/Process'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Projects />
        <Skills />
        <Backend />
        <Frontend />
        <Platforms />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
