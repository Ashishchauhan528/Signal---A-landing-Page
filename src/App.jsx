import { useTheme } from './hooks/useTheme.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ProductShowcase from './components/ProductShowcase.jsx'
import Features from './components/Features.jsx'
import CtaBand from './components/CtaBand.jsx'
import Footer from './components/Footer.jsx'
import EasterEgg from './components/EasterEgg.jsx'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <ProductShowcase />
      <Features />
      <CtaBand />
      <Footer />
      <EasterEgg />
    </>
  )
}