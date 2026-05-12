import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Health from './components/Health'
import Specs from './components/Specs'
import Footer from './components/Footer'
import StickyCTA from './components/StickyCTA'

function App() {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Health />
        <Specs />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  )
}

export default App
