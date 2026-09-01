import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
    return (
        <div>
            <section id="hero">
                <div className="hs hs1" />
                <div className="hs hs2" />
                <div className="hbgtxt">FOOD</div>
                <div className="container">
                    <div className="row align-items-center g-5" style={{ minHeight: '88vh' }}>
                        <div className="col-lg-6">
                            <div className="hbadge" style={{ marginTop: "70px" }}>
                                <div className="hbi"><i className="fas fa-star" /></div>
                                <span>#1 Rated Fast Food Restaurant in New York</span>
                            </div>
                            <h1 className="htitle">Delicious <span className="hl">Fast Food</span><br />for Every Moment</h1>
                            <p className="hdesc">Experience bold flavors crafted from premium ingredients. From crispy burgers to gourmet pizzas - every bite is an adventure worth savoring.</p>
                            <div className="d-flex flex-wrap gap-3 mb-2">
                                <div
                                    className="cursor-pointer"
                                    style={{ position: "relative", zIndex: 999 }}
                                >
                                    <Link
                                        to="/menu"
                                        className="btn-red"
                                        style={{ textDecoration: "none" }}
                                    >
                                        <i className="fas fa-utensils"></i>
                                        Explore Menu
                                    </Link>
                                </div>
                                {/* FIX 2: Magnific popup video trigger */}
                                <div className="cursor-pointer">
                                    <Link style={{ textDecoration: "none", cursor: "pointer" }} to="" className="magnific_popup btn-play popup-youtube">
                                        <div className="pico"><i className="fas fa-play" /></div>
                                        Watch Our Story
                                    </Link>
                                </div>
                            </div>
                            <div className="hstats d-flex gap-3 flex-wrap mt-4">
                                <div className="hstat"><span className="snum">850<em>+</em></span><small>Happy Customers</small></div>
                                <div className="sdiv" />
                                <div className="hstat"><span className="snum">120<em>+</em></span><small>Menu Items</small></div>
                                <div className="sdiv" />
                                <div className="hstat"><span className="snum">15<em>+</em></span><small>Expert Chefs</small></div>
                                <div className="sdiv" />
                                <div className="hstat"><span className="snum">12<em>yr</em></span><small>Experience</small></div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div style={{ position: 'relative', textAlign: 'center' }}>
                                <div className="hcircle">
                                    <img src="img/banner-img.jpg" alt="Burger" />
                                </div>
                                <div className="fcard fc1">
                                    <div className="fcoi r"><i className="fas fa-fire" /></div>
                                    <div><span className="fcnum">Hot Deal</span><span className="fcsm">30% off today</span></div>
                                </div>
                                <div className="fcard fc2">
                                    <div className="fcoi y"><i className="fas fa-star" /></div>
                                    <div><span className="fcnum">4.9/5</span><span className="fcsm">2k+ reviews</span></div>
                                </div>
                                <div className="fcard fc3">
                                    <div className="fcoi g"><i className="fas fa-clock" /></div>
                                    <div><span className="fcnum">20 min</span><span className="fcsm">Fast delivery</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="mqsec">
                <div className="mqtrack">
                    <div className="mqitem"><i className="fas fa-circle" />Crispy Fried Chicken</div>
                    <div className="mqitem"><i className="fas fa-circle" />Gourmet Burgers</div>
                    <div className="mqitem"><i className="fas fa-circle" />Artisan Pizzas</div>
                    <div className="mqitem"><i className="fas fa-circle" />Fresh Wraps &amp; Rolls</div>
                    <div className="mqitem"><i className="fas fa-circle" />Loaded Fries</div>
                    <div className="mqitem"><i className="fas fa-circle" />Ice Cream Shakes</div>
                    <div className="mqitem"><i className="fas fa-circle" />Grilled Sandwiches</div>
                    <div className="mqitem"><i className="fas fa-circle" />Crispy Fried Chicken</div>
                    <div className="mqitem"><i className="fas fa-circle" />Gourmet Burgers</div>
                    <div className="mqitem"><i className="fas fa-circle" />Artisan Pizzas</div>
                    <div className="mqitem"><i className="fas fa-circle" />Fresh Wraps &amp; Rolls</div>
                    <div className="mqitem"><i className="fas fa-circle" />Loaded Fries</div>
                    <div className="mqitem"><i className="fas fa-circle" />Ice Cream Shakes</div>
                    <div className="mqitem"><i className="fas fa-circle" />Grilled Sandwiches</div>
                </div>
            </div>
        </div>

    )
}

export default Hero
