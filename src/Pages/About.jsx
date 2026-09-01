import React from 'react'
import Navbar from '../Components/Navbar'
import Topbar from '../Components/Topbar'
import Footer from '../Components/Footer'
import AboutSection from '../Components/AboutSection'

const About = () => {
    return (
        <div>
            <Topbar />
            <Navbar />
            {/* ABOUT */}
            <AboutSection />
            <Footer />
        </div>

    )
}

export default About
