import Navbar from '../components/sections/Navbar'
import Hero from '../components/sections/Hero'
import WhatWeSee from '../components/sections/WhatWeSee'
import HowWeThink  from '../components/sections/HowWeThink'
import AboutStrip from '../components/sections/AboutStrip'
import Ecosystem  from '../components/sections/Ecosystem'
import Contact from '../components/sections/Contact'
import Footer  from '../components/sections/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhatWeSee />
      <HowWeThink />
      <AboutStrip />
      <Ecosystem />
      <Contact />
      <Footer />
    </main>
  )
}