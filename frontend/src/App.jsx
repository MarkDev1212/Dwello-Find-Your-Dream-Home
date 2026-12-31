import { useState } from 'react'
 import Hero from './components/Hero'
 import AboutStats from './components/AboutStats'
  import WhyChooseUs from './components/WhyChooseUs'
 import PopularResidences from "./components/PopularResidences";
function App() { 
  return (
    <div className="min-h-screen bg-white">
      <Hero />
       <AboutStats />
      <WhyChooseUs />
      <PopularResidences />
      <div className="h-44 md:h-28 bg-white"></div>
    </div>
  )
}

export default App
