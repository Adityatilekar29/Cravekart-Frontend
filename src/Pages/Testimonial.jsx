import React, { useEffect, useRef } from "react";
import Topbar from "../Components/Topbar";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import TestimonialsSection from "../Components/TestimonialsSection";


const Testimonial = () => {
    
    return (
        <div>
            {/* TESTIMONIALS */}
            <Topbar />
            <Navbar />

            <TestimonialsSection />
            <Footer />
        </div>

    )
}

export default Testimonial
