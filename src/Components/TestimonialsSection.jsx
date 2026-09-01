import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
const TestimonialsSection = () => {
    return (
        <div>

            <section id="testimonials">
                <div className="container">
                    <div className="text-center m-5" data-aos="fade-up">
                        <span className="slbl">What People Say</span>
                        <h2 className="stitle">Our Customers <span>Feedback</span></h2>
                        <div className="sline" />
                    </div>
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={3}
                        loop={true}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                            },
                            768: {
                                slidesPerView: 2,
                            },
                            992: {
                                slidesPerView: 3,
                            },
                        }}
                    >
                        <SwiperSlide>
                            <div className="tescard">
                                <div className="tesq">"</div>

                                <div className="tess">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                </div>

                                <p className="testxt">
                                    Honestly the best burgers I've ever had. The smash burger is incredible -
                                    perfectly crispy edges, juicy inside, and those pickles! We come every
                                    Friday now.
                                </p>

                                <div className="tesauth">
                                    <img src="/img/testimonial/1.jpg" alt="" />

                                    <div>
                                        <div className="tesnm">Monica Wilber</div>
                                        <div className="tesrl">Regular Customer</div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="tescard">
                                <div className="tesq">"</div>

                                <div className="tess">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                </div>

                                <p className="testxt">
                                    Ordered delivery and the food arrived hot and fresh in 22 minutes.
                                    Portions are generous. Sarab has become my go-to comfort food spot.
                                </p>

                                <div className="tesauth">
                                    <img src="/img/testimonial/2.jpg" alt="" />

                                    <div>
                                        <div className="tesnm">Cameron Fox</div>
                                        <div className="tesrl">Food Blogger</div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="tescard">
                                <div className="tesq">"</div>

                                <div className="tess">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                </div>

                                <p className="testxt">
                                    The truffle pasta blew my mind. Great ambiance, super friendly staff.
                                    Highly recommended!
                                </p>

                                <div className="tesauth">
                                    <img src="/img/testimonial/3.jpg" alt="" />

                                    <div>
                                        <div className="tesnm">Priya Sharma</div>
                                        <div className="tesrl">Food Enthusiast</div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="tescard">
                                <div className="tesq">"</div>

                                <div className="tess">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                </div>

                                <p className="testxt">
                                    Catered our office party of 50 people and everything was flawless.
                                    Nashville chicken was the absolute star!
                                </p>

                                <div className="tesauth">
                                    <img src="/img/testimonial/4.jpg" alt="" />

                                    <div>
                                        <div className="tesnm">David Park</div>
                                        <div className="tesrl">Corporate Client</div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>


                    </Swiper>
                </div>
            </section>

        </div>
    )
}

export default TestimonialsSection
