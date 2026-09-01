import React from 'react'
import { Link } from 'react-router-dom'

const AboutSection = () => {
    return (
        <div>
            <section id="about" style={{ backgroundColor: "#F9F9F9" }}>
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-5" data-aos="fade-right">
                            <div className="astack">
                                <div className="aexp"><span className="anum">12+</span><small>Years of<br />Excellence</small></div>
                                <div className="amain"><img src="img/about1.jpg" alt="Restaurant" /></div>
                                <div className="asm"><img src="img/about2.jpg" alt /></div>
                            </div>
                        </div>
                        <div className="col-lg-7" data-aos="fade-left">
                            <span className="slbl">Our Story</span>
                            <h2 className="stitle text-start">We Invite You to Visit<br />Our <span>Food Restaurant</span></h2>
                            <div className="sline lft" />
                            <p className="sdesc mb-4">Founded in 2012, Sarab began as a small corner joint with a big dream - to serve food that brings people together. Today we're proud to serve thousands of happy customers every week with the same passion that started it all.</p>
                            <div className="mb-4">
                                <div className="fti">
                                    <div className="ftico r"><i className="fas fa-leaf" /></div>
                                    <div>
                                        <h6>100% Fresh Ingredients</h6>
                                        <p>We source locally and sustainably. Every ingredient is hand-picked daily for maximum freshness.</p>
                                    </div>
                                </div>
                                <div className="fti">
                                    <div className="ftico y"><i className="fas fa-award" /></div>
                                    <div>
                                        <h6>Award-Winning Recipes</h6>
                                        <p>Our signature recipes have won national culinary awards 5 years in a row.</p>
                                    </div>
                                </div>
                                <div className="fti">
                                    <div className="ftico g"><i className="fas fa-shipping-fast" /></div>
                                    <div>
                                        <h6>Lightning-Fast Delivery</h6>
                                        <p>Order online and get hot, fresh food at your door in under 25 minutes, guaranteed.</p>
                                    </div>
                                </div>
                            </div>
                            <Link to="/menu" style={{ textDecoration: "none" }} className="btn-red"><i className="fas fa-book-open" />View Full Menu</Link>
                        </div>
                    </div>

                    <div className="row mt-5 pt-4" data-aos="fade-up">
                        <div className="col-12 text-center mb-4">
                            <span className="slbl">Why Choose Us</span>
                            <h2 className="stitle">Numbers That Speak<br />For <span>Themselves</span></h2>
                            <div className="sline lft mx-auto" />
                        </div>
                    </div>

                    <div className="row g-4 text-center mb-5">
                        <div className="col-6 col-lg-3">
                            <div className="fti d-block">
                                <div className="ftico r mx-auto mb-2"><i className="fas fa-users" /></div>
                                <h3 className="fw-bold mb-0">50k+</h3>
                                <p className="mb-0">Happy Customers</p>
                            </div>
                        </div>
                        <div className="col-6 col-lg-3">
                            <div className="fti d-block">
                                <div className="ftico y mx-auto mb-2"><i className="fas fa-utensils" /></div>
                                <h3 className="fw-bold mb-0">120+</h3>
                                <p className="mb-0">Menu Items</p>
                            </div>
                        </div>
                        <div className="col-6 col-lg-3">
                            <div className="fti d-block">
                                <div className="ftico g mx-auto mb-2"><i className="fas fa-map-marker-alt" /></div>
                                <h3 className="fw-bold mb-0">15</h3>
                                <p className="mb-0">Locations</p>
                            </div>
                        </div>
                        <div className="col-6 col-lg-3">
                            <div className="fti d-block">
                                <div className="ftico r mx-auto mb-2"><i className="fas fa-trophy" /></div>
                                <h3 className="fw-bold mb-0">25+</h3>
                                <p className="mb-0">Awards Won</p>
                            </div>
                        </div>
                    </div>

                    <div className="row align-items-center g-5" data-aos="fade-up">
                        <div className="col-lg-6">
                            <span className="slbl">Meet The Team</span>
                            <h2 className="stitle text-start">The Passion Behind<br />Every <span>Dish</span></h2>
                            <div className="sline lft" />
                            <p className="sdesc mb-4">Our master chefs bring decades of combined experience from kitchens around the world, blending traditional techniques with modern culinary artistry to create dishes you won't forget.</p>
                            <p className="sdesc mb-4">From our wood-fired ovens to our family-style recipes passed down through generations, every dish tells a story — and we can't wait to share it with you.</p>
                            <Link to="/chefs" style={{ textDecoration: "none" }} className="btn-red"><i className="fas fa-users" />Meet Our Chefs</Link>
                        </div>
                        <div className="col-lg-6">
                            <div className="mb-4">
                                <div className="fti">
                                    <div className="ftico r"><i className="fas fa-star" /></div>
                                    <div>
                                        <h6>Consistent Quality</h6>
                                        <p>Every dish is prepared with the same care and standard, whether it's your first visit or your fiftieth.</p>
                                    </div>
                                </div>
                                <div className="fti">
                                    <div className="ftico y"><i className="fas fa-globe" /></div>
                                    <div>
                                        <h6>Global Inspiration</h6>
                                        <p>Our chefs draw on flavors and techniques from cuisines around the world to craft something truly unique.</p>
                                    </div>
                                </div>
                                <div className="fti">
                                    <div className="ftico g"><i className="fas fa-hand-holding-heart" /></div>
                                    <div>
                                        <h6>Community First</h6>
                                        <p>We give back through local partnerships and food drives, because good food should nourish more than just our guests.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AboutSection