import React, { useEffect, useState } from 'react'
import Topbar from '../Components/Topbar'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import Category from '../Components/Category'
import Gallery from '../Components/Gallery'
import Footer from '../Components/Footer'
import SpecialOffer from '../Components/SpecialOffer'
import AboutSection from '../Components/AboutSection'
import MenuSection from '../Components/MenuSection'
import ChefsSection from '../Components/ChefsSection'
import ReservationSection from '../Components/ReservationSection'
import ContactSection from '../Components/ContactSection'
import TestimonialsSection from '../Components/TestimonialsSection'
import AuthUser from '../Auth/AuthUser'

const Home = () => {
    const [category, setCategory] = useState("all");

    console.log(category);
    const [menu, setMenu] = useState([]);
    const { http } = AuthUser();

    const getMenu = async () => {
        try {
            const res = await http.get("/menu/list");
            console.log("HOME MENU:", res.data);
            setMenu(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getMenu();
    }, []);

    return (
        <div>
            <Topbar />
            <Navbar />
            <Hero />
            <Category

                category={category}
                setCategory={setCategory}

            />
            <AboutSection />
            <MenuSection
                category={category}
                setCategory={setCategory}
                menu={menu}
            />
            <SpecialOffer />
            <Gallery />
            <ChefsSection />
            <TestimonialsSection />
            <ReservationSection />
            <ContactSection />
            <Footer />


        </div>
    )
}

export default Home
