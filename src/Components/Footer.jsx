import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <div>
            {/* FOOTER */}
            <footer>
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-4">
                            <div className="blogo">
                                <div className="bico"><i className="fas fa-utensils" /></div>
                                <div>
                                    <div className="fnm">Crave<span>kart</span></div>
                                </div>
                            </div>
                            <p className="fdesc">We bring the world's finest flavors together in a fast, friendly, and affordable experience. Every meal crafted with love.</p>
                            <div className="fsoc">
                                <Link to="https://www.facebook.com/" style={{ textDecoration: "none" }}><i className="fab fa-facebook-f" /></Link>
                                <Link to="https://www.instagram.com/" style={{ textDecoration: "none" }}><i className="fab fa-instagram" /></Link>
                                <Link to="https://twitter.com/" style={{ textDecoration: "none" }}><i className="fab fa-twitter" /></Link>
                                <Link to="https://www.youtube.com/" style={{ textDecoration: "none" }}><i className="fab fa-youtube" /></Link>
                            </div>
                        </div>
                        <div className="col-sm-6 col-lg-2">
                            <div className="ftit">Quick Links</div>
                            <ul className="flinks ps-0">
                                <li><Link to="/" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />Home</Link></li>
                                <li><Link to="/about" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />About Us</Link></li>
                                <li><Link to="/menu" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />Our Menu</Link></li>
                                <li><Link to="/reservation" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />Reservation</Link></li>
                                <li><Link to="/testimonials" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />Reviews</Link></li>
                                <li><Link to="/contact" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />Contact</Link></li>
                            </ul>
                        </div>
                        <div className="col-sm-6 col-lg-2">
                            <div className="ftit">Our Menu</div>
                            <ul className="flinks ps-0">
                                <li><Link to="/menu?category=burger" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />Burgers</Link></li>
                                <li><Link to="/menu?category=pizza" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />Pizza</Link></li>
                                <li><Link to="/menu?category=chicken" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />Fried Chicken</Link></li>
                                <li><Link to="/menu?category=wraps" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />Wraps &amp; Rolls</Link></li>
                                <li><Link to="/menu?category=pasta" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />Pasta</Link></li>
                                <li><Link to="/menu?category=dessert" style={{ textDecoration: "none" }}><i className="fas fa-chevron-right" />Desserts</Link></li>
                            </ul>
                        </div>
                        <div className="col-lg-4">
                            <div className="ftit">Get In Touch</div>
                            <div className="fci">
                                <div className="fciico"><i className="fas fa-map-marker-alt" /></div>
                                <div className="fciinfo"><strong>Address</strong>42 Flavor Street, Manhattan, NY 10001</div>
                            </div>
                            <div className="fci">
                                <div className="fciico"><i className="fas fa-phone-alt" /></div>
                                <div className="fciinfo"><strong>Phone</strong>+1 (800) 123-4567</div>
                            </div>
                            <div className="fci">
                                <div className="fciico"><i className="fas fa-envelope" /></div>
                                <div className="fciinfo"><strong>Email</strong>hello@cravekartfood.com</div>
                            </div>
                            <div className="fci">
                                <div className="fciico"><i className="fas fa-clock" /></div>
                                <div className="fciinfo"><strong>Hours</strong>Wed - Sun: 09 AM - 11 PM</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="fbot">
                    <div className="container">
                        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                            <p>© 2026 <span>Cravekart Restaurant</span>. All Rights Reserved by <Link style={{ textDecoration: "none" }}
                                target="_blank" className="mx-0 fw-bold text-success" to="https://bestwpware.com/">Bestwpware</Link>. Made with <span><i className="fas fa-heart" /></span>  <br />Distributed by <Link style={{ textDecoration: "none" }}
                                    target="_blank" className="mx-0 fw-bold text-success" to="https://themewagon.com">ThemeWagon</Link></p>
                            <div><Link style={{ textDecoration: "none" }}
                                to="#">Privacy Policy</Link><Link style={{ textDecoration: "none" }}
                                    to="#">Terms</Link><Link style={{ textDecoration: "none" }}
                                        to="#">Cookies</Link></div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>

    )
}

export default Footer
