import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AuthUser from '../Auth/AuthUser'
import toast from 'react-hot-toast';

const ReservationSection = () => {

    const { http } = AuthUser();

    const [reservation, setReservation] = useState({
        reservationName: "",
        date: "",
        reservation_time: "",
        number_of_guests: "",
        table_number: "",
        section: "",
        special_requests: "",
        status: "confirmed",
        contact_phone: "",
        is_recurring: true,

    })

    const [isRefresh, setIsRefresh] = useState(0)

    useEffect(() => {

    }, [isRefresh])

    const saveReservation = async (e) => {

        e.preventDefault()

        await http.post("/reservation/store", reservation).then((res) => {
            console.log(res.data);
        })

        toast.success("Reservation Confirmed")

        setReservation({
            reservationName: "",
            date: "",
            reservation_time: "",
            number_of_guests: "",
            table_number: "",
            section: "",
            special_requests: "",
            status: "confirmed",
            contact_phone: "",
            is_recurring: true,
        })

        setIsRefresh((prev) => prev + 1)

    }



    return (
        <div>

            <section id="reservation">
                <div className="container">
                    <div className="text-center m-5" data-aos="fade-up">
                        <span className="slbl">Book a Table</span>
                        <h2 className="stitle">Make a <span>Reservation</span></h2>
                        <div className="sline" />
                        <p className="sdesc mx-auto" style={{ maxWidth: 480 }}>Reserve your table for a memorable dining experience. We recommend booking 24 hours in advance for weekend evenings.</p>
                    </div>
                    <div className="row g-4 align-items-start">
                        <div className="col-lg-4" data-aos="fade-right">
                            <div style={{ background: 'var(--dark)', borderRadius: 18, padding: 36 }}>
                                <h4 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: 8 }}>Contact Info</h4>
                                <p style={{ color: 'rgba(255,255,255,.55)', fontSize: '.85rem', marginBottom: 26 }}>We're happy to help you plan the perfect dining experience.</p>
                                <div className="d-flex flex-column gap-3">
                                    <div className="d-flex align-items-center gap-3">
                                        <div style={{ width: 46, height: 46, borderRadius: 11, background: 'rgba(232,40,26,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontSize: '1.1rem', flexShrink: 0 }}><i className="fas fa-clock" /></div>
                                        <div><strong style={{ display: 'block', color: '#ccc', fontSize: '.78rem', textTransform: 'uppercase', letterSpacing: '.8px' }}>Opening Hours</strong><span style={{ color: '#fff', fontSize: '.87rem' }}>Wed - Sun, 9 AM - 11 PM</span></div>
                                    </div>
                                    <div className="d-flex align-items-center gap-3">
                                        <div style={{ width: 46, height: 46, borderRadius: 11, background: 'rgba(232,40,26,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontSize: '1.1rem', flexShrink: 0 }}><i className="fas fa-phone-alt" /></div>
                                        <div><strong style={{ display: 'block', color: '#ccc', fontSize: '.78rem', textTransform: 'uppercase', letterSpacing: '.8px' }}>Call for Booking</strong><span style={{ color: '#fff', fontSize: '.87rem' }}>+1 (800) 123-4567</span></div>
                                    </div>
                                    <div className="d-flex align-items-center gap-3">
                                        <div style={{ width: 46, height: 46, borderRadius: 11, background: 'rgba(232,40,26,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontSize: '1.1rem', flexShrink: 0 }}><i className="fas fa-users" /></div>
                                        <div><strong style={{ display: 'block', color: '#ccc', fontSize: '.78rem', textTransform: 'uppercase', letterSpacing: '.8px' }}>Group Dining</strong><span style={{ color: '#fff', fontSize: '.87rem' }}>Special menus for 10+ guests</span></div>
                                    </div>
                                    <div className="d-flex align-items-center gap-3">
                                        <div style={{ width: 46, height: 46, borderRadius: 11, background: 'rgba(232,40,26,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontSize: '1.1rem', flexShrink: 0 }}><i className="fas fa-map-marker-alt" /></div>
                                        <div><strong style={{ display: 'block', color: '#ccc', fontSize: '.78rem', textTransform: 'uppercase', letterSpacing: '.8px' }}>Location</strong><span style={{ color: '#fff', fontSize: '.87rem' }}>42 Flavor Street, NY</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-8" data-aos="fade-left">
                            <div className="fcard">
                                <form action="" onSubmit={saveReservation}>
                                    <div className="row g-3">
                                        <div className="col-sm-6"><label className="flbl">Full Name *</label><input type="text" value={reservation.reservationName} onChange={(e) => setReservation({ ...reservation, reservationName: e.target.value })} className="fctrl" placeholder="John Doe" /></div>
                                        <div className="col-sm-6"><label className="flbl">Phone Number *</label><input type="tel" value={reservation.contact_phone} onChange={(e) => setReservation({ ...reservation, contact_phone: e.target.value })} className="fctrl" placeholder="+1 (800) 000-0000" /></div>
                                        <div className="col-sm-6"><label className="flbl">Section *</label><input type="text" value={reservation.section} onChange={(e) => setReservation({ ...reservation, section: e.target.value })} className="fctrl" placeholder="Section" /></div>
                                        <div className="col-sm-6">
                                            <label className="flbl">Number of Guests *</label>

                                            <select
                                                className="fctrl"
                                                value={reservation.number_of_guests}
                                                onChange={(e) =>
                                                    setReservation({
                                                        ...reservation,
                                                        number_of_guests: e.target.value
                                                    })
                                                }
                                            >
                                                <option value="">Select Guests</option>
                                                <option value="1">1 Person</option>
                                                <option value="2">2 People</option>
                                                <option value="3-4">3 - 4 People</option>
                                                <option value="5-6">5 - 6 People</option>
                                                <option value="7-10">7 - 10 People</option>
                                                <option value="10+">10+ People</option>
                                            </select>
                                        </div>
                                        <div className="col-sm-6"><label className="flbl">Date *</label> <input
                                            type="date"
                                            className="fctrl"
                                            value={reservation.date}
                                            onChange={(e) =>
                                                setReservation({
                                                    ...reservation,
                                                    date: e.target.value
                                                })
                                            }
                                        /></div>
                                        <div className="col-sm-6">
                                            <label className="flbl">Time *</label>
                                            <select className="fctrl" value={reservation.reservation_time} onChange={(e) => setReservation({ ...reservation, reservation_time: e.target.value })}>
                                                <option>09:00 AM</option>
                                                <option>10:00 AM</option>
                                                <option>11:00 AM</option>
                                                <option>12:00 PM</option>
                                                <option>01:00 PM</option>
                                                <option>02:00 PM</option>
                                                <option>06:00 PM</option>
                                                <option>07:00 PM</option>
                                                <option>08:00 PM</option>
                                                <option>09:00 PM</option>
                                                <option>10:00 PM</option>
                                            </select>
                                        </div>
                                        <div className="col-sm-6">
                                            <label className="flbl">Table No</label>
                                            <select className="fctrl" value={reservation.table_number} onChange={(e) => setReservation({ ...reservation, table_number: e.target.value })}>
                                                <option>T12 </option>
                                                <option>T43</option>
                                                <option>T64</option>
                                                <option>T87</option>
                                                <option>T19</option>
                                                <option>T32</option>
                                            </select>
                                        </div>
                                        <div className="col-sm-6">
                                            <label className="flbl">Status</label>

                                            <select className="fctrl" value={reservation.status} onChange={(e) => setReservation({ ...reservation, status: e.target.value })}>
                                                <option value="pending">Pending</option>
                                                <option value="confirmed">Confirmed</option>
                                                <option value="arrived">Arrived</option>
                                                <option value="seated">Seated</option>
                                                <option value="completed">Completed</option>
                                                <option value="cancelled">Cancelled</option>
                                                <option value="no show">No Show</option>
                                            </select>
                                        </div>
                                        <div className="col-12"><label className="flbl">Special Requests</label><textarea value={reservation.special_requests} onChange={(e) => setReservation({ ...reservation, special_requests: e.target.value })} className="fctrl" rows={3} placeholder="Allergies, dietary needs, special occasions..." defaultValue={""} /></div>
                                        <div className="col-12"><button type='submit' className="btn-red w-100 justify-content-center" id="resBtn"><i className="fas fa-calendar-check" />Confirm Reservation</button></div>
                                    </div>
                                </form>
                                <div className="sucmsg" id="resOk">
                                    <i className="fas fa-check-circle" />
                                    <p>Table reserved! We'll confirm via email shortly.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* BLOG */}
            <section id="blog">
                <div className="container mt-5">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <span className="slbl">News &amp; Updates</span>
                        <h2 className="stitle">Our Latest <span>Blog</span> Posts</h2>
                        <div className="sline" />
                    </div>
                    <div className="row g-4">
                        <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={0}>
                            <div className="blcard">
                                <div className="blimg">
                                    <img src="img/blog/1.jpg" alt />
                                    <div className="bldatebdg"><span className="bd">14</span><span className="bm">Mar</span></div>
                                </div>
                                <div className="blbody">
                                    <div className="bltag">Food &amp; Health</div>
                                    <div className="bltit"><Link to="#" style={{ textDecoration: "none" }}>Healthy Fast Food: A Myth or Beautiful Reality</Link></div>
                                    <div className="blmeta"><span><i className="fas fa-user" />James Writer</span><span><i className="fas fa-comment" />24 Comments</span></div>
                                    <Link to="https://en.wikipedia.org/wiki/Hamburger" style={{ textDecoration: "none" }} className="blmore">Read More <i className="fas fa-arrow-right" /></Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={80}>
                            <div className="blcard">
                                <div className="blimg">
                                    <img src="img/blog/2.jpg" alt />
                                    <div className="bldatebdg"><span className="bd">28</span><span className="bm">Feb</span></div>
                                </div>
                                <div className="blbody">
                                    <div className="bltag">Food Science</div>
                                    <div className="bltit"><Link to="#" style={{ textDecoration: "none" }}>Is Fast Food Getting Healthier? Here's What We Found</Link></div>
                                    <div className="blmeta"><span><i className="fas fa-user" />Sarah Grain</span><span><i className="fas fa-comment" />18 Comments</span></div>
                                    <Link to="https://en.wikipedia.org/wiki/Pizza" style={{ textDecoration: "none" }} className="blmore">Read More <i className="fas fa-arrow-right" /></Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={160}>
                            <div className="blcard">
                                <div className="blimg">
                                    <img src="img/blog/3.jpg" alt />
                                    <div className="bldatebdg"><span className="bd">05</span><span className="bm">Jan</span></div>
                                </div>
                                <div className="blbody">
                                    <div className="bltag">Recipes</div>
                                    <div className="bltit"><Link to="#" style={{ textDecoration: "none" }}>Innovative Hot Chickpeas Flake Crackin' Recipe at Home</Link></div>
                                    <div className="blmeta"><span><i className="fas fa-user" />Chef Marcus</span><span><i className="fas fa-comment" />32 Comments</span></div>
                                    <Link to="https://feelgoodfoodie.net/recipe/chickpea-burger/" style={{ textDecoration: "none" }} className="blmore">Read More <i className="fas fa-arrow-right" /></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* NEWSLETTER */}
            <section id="newsletter">
                <div className="nlbg" />
                <div className="container">
                    <div className="nlw text-center" data-aos="zoom-in">
                        <span className="slbl" style={{ color: 'rgba(255,255,255,.7)' }}>Stay Connected</span>
                        <h2 className="mb-3" style={{ color: '#fff' }}>Subscribe &amp; Get Exclusive <span style={{ color: 'var(--secondary)' }}>Deals</span></h2>
                        <p className="mb-4" style={{ color: 'rgba(255,255,255,.78)' }}>Get 15% off your first order plus early access to new menu items</p>
                        <div className="nl-form-wrap">
                            <input className="nlinput" type="email" id="nlEmail" placeholder="Enter your email address..." />
                            <button className="nlbtn" id="nlBtn"><i className="fas fa-paper-plane me-1" />Subscribe</button>
                        </div>
                        <p style={{ color: 'rgba(255,255,255,.45)', fontSize: '.76rem', marginTop: 11 }}><i className="fas fa-lock me-1" />No spam, unsubscribe anytime.</p>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default ReservationSection
