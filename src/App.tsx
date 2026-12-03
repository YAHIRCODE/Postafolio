import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Frontend } from './sections/Frontend'
import { Backend } from './sections/Backend'
import { Platforms } from './sections/Platforms'
import { Skills } from './sections/Skills'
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
        <Frontend />
        <Backend />
        <Platforms />
        <Skills />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
