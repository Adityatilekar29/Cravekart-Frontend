import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useSelector } from 'react-redux';

const Navbar = () => {
    const [searchOpen, setSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [sticky, setSticky] = useState(false);
    const cartItems = useSelector(state => state.cart?.items || []);

    useEffect(() => {
        const handleScroll = () => {
            setSticky(window.scrollY > 80);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <div>
            <nav
                id="nav"
                className={`navbar mt-4 navbar-expand-lg ${sticky ? "sticky-nav" : ""}`}
                style={{ backgroundColor: "#FFF8F0" }}
            >
                <div className="container">
                    <Link className="navbar-brand" to="/" onClick={closeMenu}>
                        <div className="blogo">
                            <div className="bico"><i className="fas fa-utensils" /></div>
                            <div>
                                <div className="bname">Crave<span>kart</span></div>
                                <div className="bsub">Fast Food &amp; Restaurant</div>
                            </div>
                        </div>
                    </Link>

                    <button
                        className="navbar-toggler border-0"
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-expanded={menuOpen}
                        aria-label="Toggle navigation"
                    >
                        <i
                            className={menuOpen ? "fas fa-times" : "fas fa-bars"}
                            style={{ color: 'var(--primary)', fontSize: '1.35rem' }}
                        />
                    </button>

                    {/* फक्त तुझ्या कस्टम CSS चा 'show' क्लास वापरला आहे */}
                    <div
                        className={`navbar-collapse ${menuOpen ? "show" : ""}`}
                        id="navmenu"
                    >
                        <ul className="navbar-nav mx-auto">
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/" onClick={closeMenu}>
                                    Home
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/about" onClick={closeMenu}>
                                    About
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/menu" onClick={closeMenu}>
                                    Menu
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/chefs" onClick={closeMenu}>
                                    Chefs
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/reservation" onClick={closeMenu}>
                                    Reservation
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/testimonials" onClick={closeMenu}>
                                    Reviews
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/contact" onClick={closeMenu}>
                                    Contact
                                </NavLink>
                            </li>
                        </ul>

                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                            {/* Cart Icon */}
                            <Link
                                to="/cart"
                                className="position-relative text-dark text-decoration-none"
                                onClick={closeMenu}
                            >
                                <ShoppingCart size={24} />
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    {cartItems.length}
                                </span>
                            </Link>

                            {/* Search */}
                            <button
                                type="button"
                                id="navSearchBtn"
                                className="btn border-0"
                                onClick={() => {
                                    closeMenu();
                                    setSearchOpen(true);
                                }}
                            >
                                <i className="fas fa-search"></i>
                            </button>

                            {/* Order Button */}
                            <Link
                                to="/menu"
                                className="btn btn-warning rounded-pill px-4 py-2 fw-semibold d-flex align-items-center gap-2"
                                onClick={closeMenu}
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
                        <input
                            type="text"
                            id="searchInput"
                            placeholder="Search burgers, pizza, chicken..."
                            autoComplete="off"
                        />
                        <button type="button" className="btn border-0">
                            <i className="fas fa-search"></i>
                        </button>
                    </div>
                    <div className="sovcats">
                        <Link
                            style={{ textDecoration: "none" }}
                            to="/menu?category=all"
                            className="sovcat active"
                            onClick={() => setSearchOpen(false)}
                        >
                            <img src="/img/menu/1.jpg" alt="" />All Items
                        </Link>
                        <Link
                            style={{ textDecoration: "none" }}
                            to="/menu?category=burgers"
                            className="sovcat active"
                            onClick={() => setSearchOpen(false)}
                        >
                            <img src="/img/menu/1.jpg" alt="" />Burgers
                        </Link>
                        <Link
                            style={{ textDecoration: "none" }}
                            to="/menu?category=pizza"
                            className="sovcat"
                            onClick={() => setSearchOpen(false)}
                        >
                            <img src="/img/menu/2.jpg" alt="" />Pizza
                        </Link>
                        <Link
                            style={{ textDecoration: "none" }}
                            to="/menu?category=chicken"
                            className="sovcat"
                            onClick={() => setSearchOpen(false)}
                        >
                            <img src="/img/menu/3.jpg" alt="" />Chicken
                        </Link>
                        <Link
                            style={{ textDecoration: "none" }}
                            to="/menu?category=wraps"
                            className="sovcat"
                            onClick={() => setSearchOpen(false)}
                        >
                            <img src="/img/menu/4.jpg" alt="" />Wraps
                        </Link>
                        <Link
                            style={{ textDecoration: "none" }}
                            to="/menu?category=pasta"
                            className="sovcat"
                            onClick={() => setSearchOpen(false)}
                        >
                            <img src="/img/menu/5.jpg" alt="" />Pasta
                        </Link>
                        <Link
                            style={{ textDecoration: "none" }}
                            to="/menu?category=desserts"
                            className="sovcat"
                            onClick={() => setSearchOpen(false)}
                        >
                            <img src="/img/menu/6.jpg" alt="" />Desserts
                        </Link>
                    </div>
                    <div className="sovtrend">
                        <p>
                            <i className="fas fa-fire me-1" style={{ color: 'var(--secondary)' }} />
                            Trending Searches
                        </p>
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
    );
};

export default Navbar;