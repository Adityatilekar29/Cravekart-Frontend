import React from 'react'

const Gallery = () => {
    return (
        <div>
            <section id="gallery">
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <span className="slbl">Food Showcase</span>
                        <h2 className="stitle">Let's See Our <span>Fast Food</span></h2>
                        <div className="sline" />
                    </div>
                    <div className="ggrid" data-aos="fade-up">
                        <div className="gitem" data-gi={0} data-gimg="img/portfolio/work1.jpg" data-gtitle="Gourmet Burgers" data-gdesc="Our award-winning smash burgers, hand-crafted with 100% premium beef, aged cheddar and house-made sauces.">
                            <img src="img/portfolio/work1.jpg" alt="Burgers" />
                            <div className="gover"><span><i className="fas fa-expand-alt" /> Gourmet Burgers</span></div>
                        </div>
                        <div className="gitem" data-gi={1} data-gimg="img/portfolio/work2.jpg" data-gtitle="Wood-Fired Pizza" data-gdesc="Authentic Neapolitan-style pizzas fired at 900deg F in our wood-burning stone oven for the perfect char.">
                            <img src="img/portfolio/work2.jpg" alt="Pizza" />
                            <div className="gover"><span><i className="fas fa-expand-alt" /> Wood-Fired Pizza</span></div>
                        </div>
                        <div className="gitem" data-gi={2} data-gimg="img/portfolio/work3.jpg" data-gtitle="Crispy Fried Chicken" data-gdesc="Double-brined, hand-battered chicken fried to golden perfection using our 15-spice secret blend.">
                            <img src="img/portfolio/work3.jpg" alt="Chicken" />
                            <div className="gover"><span><i className="fas fa-expand-alt" /> Crispy Fried Chicken</span></div>
                        </div>
                        <div className="gitem" data-gi={3} data-gimg="img/portfolio/work4.jpg" data-gtitle="Sweet Desserts" data-gdesc="Handcrafted desserts - from molten lava cakes to artisan ice cream sundaes and seasonal pastries.">
                            <img src="img/portfolio/work4.jpg" alt="Desserts" />
                            <div className="gover"><span><i className="fas fa-expand-alt" /> Sweet Desserts</span></div>
                        </div>
                        <div className="gitem" data-gi={4} data-gimg="img/portfolio/work5.jpg" data-gtitle="Fresh Wraps & Rolls" data-gdesc="Loaded fresh wraps packed with grilled proteins, crunchy vegetables and our house-made sauces.">
                            <img src="img/portfolio/work5.jpg" alt="Wraps" />
                            <div className="gover"><span><i className="fas fa-expand-alt" /> Fresh Wraps &amp; Rolls</span></div>
                        </div>
                    </div>
                </div>
            </section>


            <div id="galPop">
                <div className="gpbox">
                    <button className="gpclose" id="gpClose"><i className="fas fa-times" /></button>
                    <img id="gpImg" src alt />
                    <div className="gpcap">
                        <h5 id="gpTitle" />
                        <p id="gpDesc" />
                    </div>
                    <div className="gpnav">
                        <button id="gpPrev"><i className="fas fa-chevron-left me-1" />Prev</button>
                        <button id="gpNext">Next <i className="fas fa-chevron-right ms-1" /></button>
                    </div>
                </div>
            </div>




            <section id="history">
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <span className="slbl">Our Journey</span>
                        <h2 className="stitle">A History of <span>Restaurant</span></h2>
                        <div className="sline" />
                        <p className="sdesc mx-auto" style={{ maxWidth: 480 }}>From humble beginnings to the city's most beloved restaurant - every chapter written with passion.</p>
                    </div>
                    <div className="timeline" data-aos="fade-up">
                        {/* ODD ? text on LEFT */}
                        <div className="tli">
                            <div className="tl-left">
                                <div className="tlyear">2012</div>
                                <h5>Evolution of Restaurants</h5>
                                <p>Sarab opens its first 20-seat diner on Flavor Street. Within 3 months, lines stretch around the block every evening as word of our food spreads.</p>
                            </div>
                            <div className="tl-center">
                                <div className="tldot" />
                            </div>
                            <div className="tl-right">
                                <div className="tlyear">2012</div>
                                <h5>Evolution of Restaurants</h5>
                                <p>Sarab opens its first 20-seat diner on Flavor Street. Within 3 months, lines stretch around the block every evening as word of our food spreads.</p>
                            </div>
                        </div>
                        {/* EVEN ? text on RIGHT */}
                        <div className="tli">
                            <div className="tl-left">
                                <div className="tlyear">2015</div>
                                <h5>Fine Dining &amp; The Concept</h5>
                                <p>Expanding the vision - we introduced our signature tasting menu and hired our first Michelin-trained chef, elevating our craft to remarkable new heights.</p>
                            </div>
                            <div className="tl-center">
                                <div className="tldot" />
                            </div>
                            <div className="tl-right">
                                <div className="tlyear">2015</div>
                                <h5>Fine Dining &amp; The Concept</h5>
                                <p>Expanding the vision - we introduced our signature tasting menu and hired our first Michelin-trained chef, elevating our craft to remarkable new heights.</p>
                            </div>
                        </div>
                        {/* ODD ? text on LEFT */}
                        <div className="tli">
                            <div className="tl-left">
                                <div className="tlyear">2019</div>
                                <h5>Modern Fast Food Origins</h5>
                                <p>Launched our signature fast-food line, merging gourmet quality with speed and convenience. Within 6 months we won 3 prestigious culinary awards nationally.</p>
                            </div>
                            <div className="tl-center">
                                <div className="tldot" />
                            </div>
                            <div className="tl-right">
                                <div className="tlyear">2019</div>
                                <h5>Modern Fast Food Origins</h5>
                                <p>Launched our signature fast-food line, merging gourmet quality with speed and convenience. Within 6 months we won 3 prestigious culinary awards nationally.</p>
                            </div>
                        </div>
                        {/* EVEN ? text on RIGHT */}
                        <div className="tli">
                            <div className="tl-left">
                                <div className="tlyear">2026</div>
                                <h5>National Expansion</h5>
                                <p>Now operating in 8 cities across the US with an online delivery platform handling 10,000+ orders weekly - and growing every single day.</p>
                            </div>
                            <div className="tl-center">
                                <div className="tldot" />
                            </div>
                            <div className="tl-right">
                                <div className="tlyear">2026</div>
                                <h5>National Expansion</h5>
                                <p>Now operating in 8 cities across the US with an online delivery platform handling 10,000+ orders weekly - and growing every single day.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </div>

    )
}

export default Gallery
