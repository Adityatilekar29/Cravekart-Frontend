import React from 'react'
import { Link } from 'react-router-dom'
import AuthUser from '../Auth/AuthUser'
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useEffect } from 'react';

const ContactSection = () => {

    const { http } = AuthUser();


    const [contact, setContact] = useState({
        full_name: "",
        email: "",
        phone: "",
        subject: "",
        message_text: "",
    })

    const [isRefresh, setIsRefresh] = useState(0)

    useEffect(() => {

    }, [isRefresh])

    const saveContact = async (e) => {
        e.preventDefault();

        await http.post("/contact/store", contact).then((res) => {
            console.log(res.data);

        })

        setIsRefresh((prev) => prev + 1)

        setContact({
            full_name: "",
            email: "",
            phone: "",
            subject: "",
            message_text: "",
        })

        toast.success("Contact Add Successfully");
    }

    return (
        <div>
            <section id="contact-section">
                <div className="container">
                    <div className="text-center m-5" data-aos="fade-up">
                        <span className="slbl">Get In Touch</span>
                        <h2 className="stitle">Contact <span>Us</span></h2>
                        <div className="sline" />
                        <p className="sdesc mx-auto" style={{ maxWidth: 480 }}>Have a question, feedback, or want to plan a special event? We'd love to hear from you.</p>
                    </div>
                    <div className="row g-4">
                        <div className="col-lg-4" data-aos="fade-right">
                            <div className="ctdark">
                                <h4>Let's Talk</h4>
                                <p className="ctsub">We typically respond within 2 hours during business hours.</p>
                                <div className="ctitem">
                                    <div className="cticon"><i className="fas fa-map-marker-alt" /></div>
                                    <div className="ctinfo"><strong>Address</strong><span>42 Flavor Street, Manhattan,<br />New York, NY 10001</span></div>
                                </div>
                                <div className="ctitem">
                                    <div className="cticon"><i className="fas fa-phone-alt" /></div>
                                    <div className="ctinfo"><strong>Phone</strong><span>+1 (800) 123-4567</span></div>
                                </div>
                                <div className="ctitem">
                                    <div className="cticon"><i className="fas fa-envelope" /></div>
                                    <div className="ctinfo"><strong>Email</strong><span>hello@sarabfood.com</span></div>
                                </div>
                                <div className="ctitem">
                                    <div className="cticon"><i className="fas fa-clock" /></div>
                                    <div className="ctinfo"><strong>Working Hours</strong><span>Wed - Sun: 9 AM - 11 PM</span></div>
                                </div>
                                <div className="ctsocrow">
                                    <Link to="https://www.facebook.com/" style={{ textDecoration: "none" }}><i className="fab fa-facebook-f" /></Link>
                                    <Link to="https://www.instagram.com/" style={{ textDecoration: "none" }}><i className="fab fa-instagram" /></Link>
                                    <Link to="https://twitter.com/" style={{ textDecoration: "none" }}><i className="fab fa-twitter" /></Link>
                                    <Link to="https://www.youtube.com/" style={{ textDecoration: "none" }}><i className="fab fa-youtube" /></Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-8" data-aos="fade-left">
                            <div className="fcard">
                                <form onSubmit={saveContact}>
                                    <div className="row g-3">
                                        <div className="col-sm-6"><label className="flbl">Your Name *</label><input type="text" value={contact.full_name} onChange={(e) => setContact({ ...contact, full_name: e.target.value })} className="fctrl" placeholder="John Doe" /></div>
                                        <div className="col-sm-6"><label className="flbl">Email Address *</label><input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className="fctrl" placeholder="you@email.com" /></div>
                                        <div className="col-sm-6"><label className="flbl">Phone Number</label><input type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className="fctrl" placeholder="+1 (800) 000-0000" /></div>
                                        <div className="col-sm-6">
                                            <label className="flbl">Subject *</label>
                                            <select className="fctrl" value={contact.subject} onChange={(e) => setContact({ ...contact, subject: e.target.value })}>
                                                <option>General Inquiry</option>
                                                <option>Catering &amp; Events</option>
                                                <option>Feedback</option>
                                                <option>Partnership</option>
                                                <option>Media &amp; Press</option>
                                            </select>
                                        </div>
                                        <div className="col-12"><label className="flbl">Message *</label><textarea value={contact.message_text} onChange={(e) => setContact({ ...contact, message_text: e.target.value })} className="fctrl" rows={5} placeholder="Write your message here..." defaultValue={""} /></div>
                                        <div className="col-12"><button type='submit' className="btn-red" id="ctcBtn"><i className="fas fa-paper-plane" />Send Message</button></div>
                                    </div>
                                </form>
                                <div className="sucmsg" id="ctcOk">
                                    <i className="fas fa-check-circle" />
                                    <p>Message sent! We'll reply within 2 hours.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ContactSection
