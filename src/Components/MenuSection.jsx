import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom'
import { IMG_URL } from '../Helper/url_helper';
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../Features/CartSlice';
import { addToWishlist, removeWishlist } from '../Features/WishlistSlice';

const MenuSection = ({ category, setCategory, menu }) => {

    const nevigate = useNavigate()
    const [filled, setFilled] = useState([]);
    const safeMenu = menu || [];

    console.log(menu);

    const wishlistItems = useSelector(state => state.wishlist.items);
    const dispatch = useDispatch();

    return (
        <div>
            <section id="menu">
                <div className="container">
                    <div className="text-center" data-aos="fade-up">
                        <span className="slbl">What's Cooking</span>
                        <h2 className="stitle">Our Delicious <span>Menu</span></h2>
                        <div className="sline" />
                    </div>
                    {/* FIX 3 � filter buttons */}
                    <div className="text-center mb-4" data-aos="fade-up">
                        <button
                            className={`filtbtn ${category === "all" ? "active" : ""}`}
                            onClick={() => setCategory("all")}>
                            All
                        </button>

                        <button
                            className={`filtbtn ${category === "burger" ? "active" : ""}`}
                            onClick={() => setCategory("burger")}
                        >
                            Burgers
                        </button>

                        <button
                            className={`filtbtn ${category === "pizza" ? "active" : ""}`}
                            onClick={() => setCategory("pizza")}
                        >
                            Pizza
                        </button>

                        <button
                            className={`filtbtn ${category === "chicken" ? "active" : ""}`}
                            onClick={() => setCategory("chicken")}
                        >
                            Chicken
                        </button>

                        <button
                            className={`filtbtn ${category === "wraps" ? "active" : ""}`}
                            onClick={() => setCategory("wraps")}
                        >
                            Wraps
                        </button>

                        <button
                            className={`filtbtn ${category === "dessert" ? "active" : ""}`}
                            onClick={() => setCategory("dessert")}
                        >
                            Desserts
                        </button>

                        <button
                            className={`filtbtn ${category === "pasta" ? "active" : ""}`}
                            onClick={() => setCategory("pasta")}
                        >
                            Pasta
                        </button>
                    </div>
                    <div className="row g-4" id="mgrid">
                        <div className="row g-4" id="mgrid">

                            {safeMenu
                                .filter(
                                    (item) =>
                                        category === "all" ||
                                        item.category?.toLowerCase().trim() ===
                                        category.toLowerCase().trim()
                                )
                                .map((item) => {

                                    const isInWishlist = wishlistItems.some(
                                        (i) => i._id === item._id
                                    );

                                    // Stock check
                                    const isOutOfStock =
                                        item.stock?.toLowerCase().trim() !== "available";

                                    return (
                                        <div
                                            className="col-sm-6 col-lg-4 mwrap"
                                            key={item._id}
                                            data-c={item.category}
                                            data-aos={item.aos}
                                        >

                                            <div className="mcard">

                                                {/* ================= IMAGE ================= */}
                                                <div className="mimg">

                                                    <img
                                                        src={IMG_URL + item.main_image}
                                                        alt={item.foodName}
                                                        className="w-14 h-14 rounded-lg object-cover mx-auto"
                                                        onClick={() =>
                                                            nevigate(`/product/${item._id}`)
                                                        }
                                                    />

                                                    {/* ================= STOCK ================= */}
                                                    <span
                                                        className={`px-3 py-1 mbdg rounded-full text-xs font-semibold ${!isOutOfStock
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-red-100 text-red-700"
                                                            }`}
                                                    >
                                                        {item.stock}
                                                    </span>

                                                    {/* ================= WISHLIST ================= */}
                                                    <div
                                                        className="mhrt"
                                                        onClick={() => {

                                                            if (isInWishlist) {

                                                                dispatch(
                                                                    removeWishlist(item._id)
                                                                );

                                                                toast.error(
                                                                    "Removed from wishlist"
                                                                );

                                                            } else {

                                                                dispatch(
                                                                    addToWishlist(item)
                                                                );

                                                                toast.success(
                                                                    "Added to wishlist ❤️"
                                                                );

                                                                nevigate("/wishlist");
                                                            }
                                                        }}
                                                    >

                                                        <i
                                                            className={
                                                                isInWishlist
                                                                    ? "fas fa-heart text-danger"
                                                                    : "far fa-heart"
                                                            }
                                                        ></i>

                                                    </div>

                                                </div>


                                                {/* ================= BODY ================= */}
                                                <div className="mbody">

                                                    {/* Category */}
                                                    <div className="mcat">
                                                        {item.category
                                                            ?.charAt(0)
                                                            .toUpperCase() +
                                                            item.category?.slice(1)}
                                                    </div>


                                                    {/* Food Name */}
                                                    <div className="mtit">
                                                        {item.foodName}
                                                    </div>


                                                    {/* Description */}
                                                    <div className="mdesc">
                                                        {item.short_description}
                                                    </div>


                                                    {/* ================= FOOTER ================= */}
                                                    <div className="mfoot">

                                                        <div>

                                                            {/* Price */}
                                                            <div className="mprice">

                                                                ₹{item.price}

                                                                {item.compare_price && (
                                                                    <small>
                                                                        ₹{item.compare_price}
                                                                    </small>
                                                                )}

                                                            </div>


                                                            {/* Rating */}
                                                            <div className="mstars">

                                                                <i className="fas fa-star"></i>

                                                                <span
                                                                    style={{
                                                                        color: "#bbb",
                                                                        fontSize: ".7rem",
                                                                    }}
                                                                >
                                                                    ({item.rating})
                                                                </span>

                                                            </div>

                                                        </div>


                                                        {/* ================= ADD TO CART ================= */}
                                                        <button
                                                            className={`madd ${isOutOfStock
                                                                ? "opacity-50 cursor-not-allowed"
                                                                : ""
                                                                }`}
                                                            title={
                                                                isOutOfStock
                                                                    ? "Out of Stock"
                                                                    : "Add to Cart"
                                                            }
                                                            disabled={isOutOfStock}
                                                            onClick={() => {

                                                                // Extra protection
                                                                if (isOutOfStock) {

                                                                    toast.error(
                                                                        "This item is out of stock!"
                                                                    );

                                                                    return;
                                                                }


                                                                // Add to cart
                                                                dispatch(
                                                                    addToCart(item)
                                                                );

                                                                toast.success(
                                                                    "Item added to cart!"
                                                                );

                                                                nevigate("/cart");
                                                            }}
                                                        >

                                                            <i className="fas fa-plus"></i>

                                                        </button>

                                                    </div>

                                                </div>

                                            </div>

                                        </div>
                                    );
                                })}

                        </div>
                    </div>
                    {/* end #mgrid */}
                    {/* <div className="text-center mt-5"><Link to="/menu" className="btn-red" style={{ textDecoration: "NONE" }}><i className="fas fa-th-large" />View Full Menu</Link></div> */}
                </div>
            </section >

            <div id="menuPop">
                <div className="mpbox">
                    <button className="mpclose" id="mpClose"><i className="fas fa-times" /></button>
                    <div className="mpimg"><img id="mpImg" src alt /></div>
                    <div className="mpbody">
                        <div id="mpCat" />
                        <div id="mpTitle" />
                        <div id="mpStars" />
                        <div id="mpDesc" />
                        <div id="mpPrice" />
                        <div className="mpmeta" id="mpMeta" />
                        <div className="mpqty">
                            <button className="mpqbtn" id="mpMinus">-</button>
                            <span className="mpqnum" id="mpQnum">1</span>
                            <button className="mpqbtn" id="mpPlus">+</button>
                            <span style={{ fontSize: '.82rem', color: '#aaa', marginLeft: 9 }}>portion</span>
                        </div>
                        <div className="mptags" id="mpTags" />
                        <button className="mpaddcart" id="mpAddCart"><i className="fas fa-shopping-cart" />Add to Cart</button>
                    </div>
                </div>
            </div>



        </div >
    )
}

export default MenuSection
