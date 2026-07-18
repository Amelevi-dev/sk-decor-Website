//import { useState } from 'react'
import './App.css'
import FontSwitcher from './components/FontSwitcher'
import { NAVBAR } from './layouts/Navbar'
import { AboutSection } from './sections/AboutSection'
import { AccueilSection } from './sections/AccueilSection'
import { FondateurSection } from './sections/Fondateur'
import { Footer } from './sections/footer'
import { MasonryGallery } from './sections/galerie'
import { ServiceSection } from './sections/ServicesSection'


function App() {
 // const [count, setCount] = useState(0)

  return (
    <>
      <NAVBAR/>
      <AccueilSection/>
      <AboutSection/>
      <h1 className="text-3xl text-center md:text-7xl font-[Caladea] md:mb-11 text-[#7C5C48] md:text-center ">Nos services</h1>
      <div className="flex justify-center items-center">
        <ServiceSection/>
      </div>
      <h1 className="text-3xl text-center md:text-7xl md:mt-10 mt-5 font-[Caladea] md:mb-11 text-[#7C5C48] md:text-center ">Galerie</h1>
      <div className="flex justify-center w-full items-center">
        <MasonryGallery/>
      </div>
      <FondateurSection/>
      <Footer/>
    </>
  )
}

export default App
