import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { Work } from './components/Work.jsx'
import { About } from './components/About.jsx'
import { Process } from './components/Process.jsx'
import { Contact } from './components/Contact.jsx'
import { Footer } from './components/Footer.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Work />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
