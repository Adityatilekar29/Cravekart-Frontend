import React, { useEffect, useState } from 'react'
import Topbar from '../Components/Topbar'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import MenuSection from '../Components/MenuSection'
import { useSearchParams } from 'react-router-dom'
import AuthUser from '../Auth/AuthUser'
import Category from '../Components/Category'

const Menu = () => {
    console.log("MENU COMPONENT RENDER");
    const [category, setCategory] = useState("all");
    const [menu, setMenu] = useState([]);
    const { http } = AuthUser();
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const cat = searchParams.get("category");

        if (cat) {
            setCategory(cat);

            setTimeout(() => {
                const menu = document.getElementById("menu");

                if (menu) {
                    menu.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }, 100);
        }
    }, [searchParams]);


    const getMenu = async () => {
        console.log("GET MENU CALLED"); // 👈 add this

        try {
            const res = await http.get("/menu/list");
            console.log("API DATA:", res.data);

            setMenu(res.data);
        } catch (error) {
            console.log("ERROR:", error);
        }
    };

    useEffect(() => {
        getMenu();
    }, []);



    return (
        <div>
            <Topbar />
            <Navbar />

            <Category
                category={category}
                setCategory={setCategory}
            />

            <MenuSection
                category={category}
                setCategory={setCategory}
                menu={menu}
            />

            <Footer />

        </div>

    )
}

export default Menu
