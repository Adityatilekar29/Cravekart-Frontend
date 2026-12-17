import React from 'react'
import { Link } from 'react-router-dom'
import AuthUser from '../Auth/AuthUser'
import { useState, useEffect } from 'react'
import { IMG_URL } from '../Helper/url_helper'
const ChefsSection = () => {

    const { http } = AuthUser();

    const [chef, setChef] = useState([]);

    const getChef = async () => {

        await http.get("/chef/list").then((res) => {

            setChef(res.data);
            console.log("CHEF DATA:", res.data);

        })
    }

    useEffect(() => {
        getChef();
    }, [])

    return (
        <div>
            <section id="chefs">
                <div className="container">
                    <div className="text-center m-5" data-aos="fade-up">
                        <span className="slbl">The Culinary Team</span>
                        <h2 className="stitle">Meet Our Expert <span>Chefs</span></h2>
                        <div className="sline" />
                    </div>
                    <div className="row g-4">

                        {chef.map((item, index) => (
                            <div key={item._id} className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay={0}>
                                <div className="chcard">
                                    <div className="chimg">
                                        <img src={IMG_URL + "" + item.profile_image} alt="" />

                                    </div>
                                    <div className="chbody">

                                        <div className="chnm">
                                            {item.first_name} {item.last_name}
                                        </div>

                                        <div className="chrole">
                                            {item.specialty}
                                        </div>

                                        <div
                                            className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${item.is_active
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {item.is_active ? "Active" : "Inactive"}
                                        </div>

                                        <div className="chexp">
                                            {item.experience_years} years experience
                                        </div>

                                    </div>
                                </div>
                            </div>))}
                    </div>
                </div>
            </section>



            {/* HOURS */}
            <section id="hours">
                <div className="hrsbg" />
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="text-center mb-5" data-aos="fade-up">
                        <span className="slbl" style={{ color: '#a5d6bc' }}>Opening Hours</span>
                        <h2 className="stitle" style={{ color: '#fff' }}>We're Open <span style={{ color: 'var(--secondary)' }}>For You</span></h2>
                        <div className="sline" />
                    </div>
                    <div className="row g-4 align-items-start">
                        <div className="col-lg-5" data-aos="fade-right">
                            <div className="hrscard">
                                <div className="hrsrow">
                                    <span className="hrsday"><i className="fas fa-calendar-day me-2" style={{ color: 'var(--secondary)' }} />Monday - Tuesday</span>
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="hdot off" />
                                        <span className="hrstime" style={{ color: '#ff6b6b' }}>Closed</span>
                                    </div>
                                </div>
                                <div className="hrsrow">
                                    <span className="hrsday"><i className="fas fa-calendar-day me-2" style={{ color: 'var(--secondary)' }} />Wednesday - Thursday</span>
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="hdot on" />
                                        <span className="hrstime">09:00 AM - 10:00 PM</span>
                                    </div>
                                </div>
                                <div className="hrsrow">
                                    <span className="hrsday"><i className="fas fa-calendar-day me-2" style={{ color: 'var(--secondary)' }} />Friday</span>
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="hdot on" />
                                        <span className="hrstime">09:00 AM - 11:00 PM</span>
                                    </div>
                                </div>
                                <div className="hrsrow">
                                    <span className="hrsday"><i className="fas fa-calendar-day me-2" style={{ color: 'var(--secondary)' }} />Saturday</span>
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="hdot on" />
                                        <span className="hrstime">10:00 AM - 11:30 PM</span>
                                    </div>
                                </div>
                                <div className="hrsrow">
                                    <span className="hrsday"><i className="fas fa-calendar-day me-2" style={{ color: 'var(--secondary)' }} />Sunday</span>
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="hdot on" />
                                        <span className="hrstime">11:00 AM - 09:00 PM</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3" data-aos="zoom-in">
                            <div className="hrscta">
                                <i className="fas fa-truck-fast fa-2x mb-3" style={{ color: 'rgba(255,255,255,.8)' }} />
                                <h4>Order Online</h4>
                                <p>Get hot food delivered in 25 minutes</p>
                                <Link to="/menu" style={{ textDecoration: "none" }} className="btnw">Order Now ?</Link>
                            </div>
                        </div>
                        <div className="col-lg-4" data-aos="fade-left">
                            <div className="hrscard">
                                <h5 style={{ color: '#fff', marginBottom: 18, fontFamily: '"Poppins",sans-serif', fontSize: '.95rem', fontWeight: 700 }}><i className="fas fa-map-marker-alt me-2" style={{ color: 'var(--secondary)' }} />Find Us</h5>
                                <div className="hrsrow"><span className="hrsday"><i className="fas fa-location-dot me-2" style={{ color: 'var(--secondary)' }} />Address</span><span className="hrstime" style={{ fontSize: '.8rem' }}>42 Flavor Street, NY</span></div>
                                <div className="hrsrow"><span className="hrsday"><i className="fas fa-phone me-2" style={{ color: 'var(--secondary)' }} />Phone</span><span className="hrstime" style={{ fontSize: '.8rem' }}>+1 (800) 123-4567</span></div>
                                <div className="hrsrow"><span className="hrsday"><i className="fas fa-envelope me-2" style={{ color: 'var(--secondary)' }} />Email</span><span className="hrstime" style={{ fontSize: '.8rem' }}>hello@cravekartfood.com</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ChefsSection
