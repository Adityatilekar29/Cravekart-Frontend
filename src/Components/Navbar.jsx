import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react'
import { useSelector } from 'react-redux';
const Navbar = () => {
    
    const [searchOpen, setSearchOpen] = useState(false);

    const [sticky, setSticky] = useState(false);
    const cartItems = useSelector(state => state.cart?.items || []);


    useEffect(() => {
        const handleScroll = () => {
            setSticky(window.scrollY > 80);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return (
        <div>
            <nav
                id="nav"
                className={`navbar mt-4 navbar-expand-lg ${sticky ? "sticky-nav" : ""}`}>
                <div className="container">
                    <Link className="navbar-brand" to="/">
                        <div className="blogo">
                            <div className="bico"><i className="fas fa-utensils" /></div>
                            <div>
                                <div className="bname">Crave<span>kart</span></div>
                                <div className="bsub">Fast Food &amp; Restaurant</div>
                            </div>
                        </div>
                    </Link>
                    <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navmenu">
                        <i className="fas fa-bars" style={{ color: 'var(--primary)', fontSize: '1.35rem' }} />
                    </button>
                    <div className="navbar-collapse show" id="navmenu">

                        <ul className="navbar-nav mx-auto">
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/">
                                    Home
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/about">
                                    About
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/menu">
                                    Menu
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/chefs">
                                    Chefs
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/reservation">
                                    Reservation
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/testimonials">
                                    Reviews
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/contact">
                                    Contact
                                </NavLink>
                            </li>
                        </ul>
                        <div className="d-flex align-items-center gap-3">

                            {/* Cart Icon */}
                            <Link
                                to="/cart"
                                className="position-relative text-dark text-decoration-none"
                            >
                                <ShoppingCart size={24} />

                                {/* Cart Count */}
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    {cartItems.length}
                                </span>
                            </Link>

                            {/* Search */}
                            <button
                                type="button"
                                id="navSearchBtn"
                                className="btn border-0"
                                onClick={() => setSearchOpen(true)}
                            >
                                <i className="fas fa-search"></i>
                            </button>

                            {/* Order Button */}
                            <Link
                                to="/menu"
                                className="btn btn-warning rounded-pill px-4 py-2 fw-semibold d-flex align-items-center gap-2"
                            >
                                <i className="fas fa-shopping-bag"></i>
                                <span>Order Now</span>
                            </Link>

                        </div>
                    </div>
                </div>
            </nav>
            <div
                id="searchOv"
                style={{ display: searchOpen ? "flex" : "none" }}
            >
                <button
                    className="sovclose"
                    onClick={() => setSearchOpen(false)}
                >
                    <i className="fas fa-times"></i>
                </button>
                <div className="sovbox p-5">
                    <h4>What are you craving today?</h4>
                    <div className="sovinput">
                        <input type="text" id="searchInput" placeholder="Search burgers, pizza, chicken..." autoComplete="off" />
                        <button
                            type="button"
                            className="btn border-0"
                        >
                            <i className="fas fa-search"></i>
                        </button>
                    </div>
                    <div className="sovcats">

                        <Link style={{ textDecoration: "none" }} to="/menu?category=all" className="sovcat active" onClick={() => setSearchOpen(false)}>
                            <img src="/img/menu/1.jpg" alt />All Items
                        </Link>

                        <Link style={{ textDecoration: "none" }}
                            to="/menu?category=burgers"
                            className="sovcat active"
                            onClick={() => setSearchOpen(false)}
                        >
                            <img src="/img/menu/1.jpg" alt="" />
                            Burgers
                        </Link>

                        <Link style={{ textDecoration: "none" }} to="/menu?category=pizza" className="sovcat" onClick={() => setSearchOpen(false)}>
                            <img src="/img/menu/2.jpg" alt />Pizza
                        </Link>
                        <Link style={{ textDecoration: "none" }} to="/menu?category=chicken" className="sovcat" onClick={() => setSearchOpen(false)}>
                            <img src="/img/menu/3.jpg" alt />Chicken
                        </Link>
                        <Link style={{ textDecoration: "none" }} to="/menu?category=wraps" className="sovcat" onClick={() => setSearchOpen(false)}>
                            <img src="/img/menu/4.jpg" alt />Wraps
                        </Link>
                        <Link style={{ textDecoration: "none" }} to="/menu?category=pasta" className="sovcat" onClick={() => setSearchOpen(false)}>
                            <img src="/img/menu/5.jpg" alt />Pasta
                        </Link>
                        <Link style={{ textDecoration: "none" }} to="/menu?category=desserts" className="sovcat" onClick={() => setSearchOpen(false)}>
                            <img src="/img/menu/6.jpg" alt />Desserts
                        </Link>
                    </div>
                    <div className="sovtrend">
                        <p><i className="fas fa-fire me-1" style={{ color: 'var(--secondary)' }} />Trending Searches</p>
                        <Link onClick={() => setSearchOpen(false)} to="/menu?category=burger" style={{ textDecoration: "none" }} className="ttag">Smash Burger</Link>
                        <Link onClick={() => setSearchOpen(false)} to="/menu?category=chicken" style={{ textDecoration: "none" }} className="ttag">Nashville Chicken</Link>
                        <Link onClick={() => setSearchOpen(false)} to="/menu?category=pizza" style={{ textDecoration: "none" }} className="ttag">Truffle Pizza</Link>
                        <Link onClick={() => setSearchOpen(false)} to="/menu?category=desserts" style={{ textDecoration: "none" }} className="ttag">Lava Cake</Link>
                        <Link onClick={() => setSearchOpen(false)} to="/menu?category=pasta" style={{ textDecoration: "none" }} className="ttag">Loaded Fries</Link>
                        <Link onClick={() => setSearchOpen(false)} to="/menu?category=desserts" style={{ textDecoration: "none" }} className="ttag">Mango Shake</Link>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Navbar
