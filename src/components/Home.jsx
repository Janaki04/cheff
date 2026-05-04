import React from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import Menu from './Menu'
import DeliverySection from "./DeliverySection"
import Advantages from "./Advantages"
import FAQSection from "./FAQSection"
import Footer from "./Footer"

import image1 from "../assets/1732 1.png"
import image2 from "../assets/as.png"
import image3 from "../assets/jk.png"
import image4 from "../assets/sd.png"
import image5 from "../assets/3698.png"
import image6 from "../assets/1 733.png"
import image7 from "../assets/Component 6.png"

import image9 from "../assets/shef-site-logo 2.png"


function Home() {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Menu/>
        <DeliverySection/>
        <Advantages/>
        <FAQSection/>
        <Footer/>
    </div>
  )
}

export default Home