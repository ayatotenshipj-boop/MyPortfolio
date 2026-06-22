import NavBar from './components/ui/NavBar'
import Hero from './components/hero/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Timeline from './components/sections/Timeline'
import Blog from './components/sections/Blog'
import Contact from './components/sections/Contact'
import Footer from './components/ui/Footer'
import BlueRose from './components/hero/BlueRose'
import Vine from './components/ui/Vine'
import FallingPetals from './components/ambient/FallingPetals'
import './App.css'

/** Separador entre seções — rosa azul flanqueada por galhos com espinhos. */
function RoseDivider() {
  return (
    <div className="rose-divider" aria-hidden="true">
      <Vine width={140} className="rose-divider__vine" />
      <BlueRose size={52} />
      <Vine width={140} flip className="rose-divider__vine" />
    </div>
  )
}

function App() {
  return (
    <>
      <FallingPetals />
      <NavBar />
      <main>
        <Hero />
        <About />
        <Skills />
        <RoseDivider />
        <Projects />
        <Timeline />
        <RoseDivider />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
