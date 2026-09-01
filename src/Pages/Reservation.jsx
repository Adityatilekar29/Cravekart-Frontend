import React from 'react'
import Topbar from '../Components/Topbar'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import ReservationSection from '../Components/ReservationSection'

const Reservation = () => {
    return (
        <div>
            <Topbar />
            <Navbar />
            {/* RESERVATION FORM */}
            <ReservationSection />

            <Footer />

        </div>

    )
}

export default Reservation
