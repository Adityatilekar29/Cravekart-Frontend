import React from "react";
import {
    ArrowLeft,
    ShieldCheck,
    Mail,
    User,
    MapPin,
    Home,
    CreditCard,
    Smartphone,
    Building2,
    WalletCards,
    Tag,
    Clock3,
    Truck,
    Headphones,
    LockKeyhole,
    ChevronRight,
    Check,
    Star,
    ChefHat,
    Leaf,
    Heart,
    Plus,
    Minus,
    Phone,
    Globe,
    MapPinHouse
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getImageUrl, IMG_URL } from "../Helper/url_helper";
import { decreaseQty, increaseQty } from "../Features/CartSlice";
import AuthUser from "../Auth/AuthUser";
import { useState } from "react";
import { useEffect } from "react";

const Checkout = () => {

    const cartItems = useSelector(state => state.cart?.items || []);

    const dispatch = useDispatch();

    const navigate = useNavigate();

    let total = 0;

    cartItems.forEach(item => {
        total += item.price * item.qty;
    });


    const { http } = AuthUser();

    const [checkout, setCheckout] = useState([])

    const [isRefresh, setIsRefresh] = useState(0)

    const [isEdit, setIsEdit] = useState(false);
    const getCheckout = async () => {

        try {

            console.log(checkout);


            await http.get("/checkout/list").then((res) => {
                setCheckout(res.data)
            })

        } catch (error) {
            console.log(error);

        }

    }

    useEffect(() => {
        getCheckout();
    }, [isRefresh])

    const [formData, setFormData] = useState({
        _id: "",
        fullName: "",
        email: "",
        number: "",
        address1: "",
        address2: "",
        city: "",
        state: "",
        pincode: "",
        country: ""
    });

    const addAddress = async (e) => {
        e.preventDefault();

        try {

            if (isEdit) {

                await http.put('/checkout/update', formData);

            } else {

                await http.post('/checkout/store', formData);

            }

            setIsRefresh((prev) => prev + 1);

            setIsEdit(false);

            setFormData({
                _id: "",
                fullName: "",
                email: "",
                number: "",
                address1: "",
                address2: "",
                city: "",
                state: "",
                pincode: "",
                country: ""
            });

        } catch (error) {
            console.log(error);
        }
    };

    const deleteAddress = async (id) => {

        await http.delete(`/checkout/delete/${id}`)
        setIsRefresh((prev) => prev + 1);
    }


    return (
        <div className="checkout-page">


            <div className="checkout-container">

                {/* ================= HEADER ================= */}

                <div className="checkout-header">

                    <button onClick={() => navigate("/cart")} className="back-cart">
                        <ArrowLeft size={18} />
                        Back to Cart
                    </button>

                    <div className="brand">
                        Crave<span>Kart</span>
                    </div>

                    <div className="secure-badge">
                        <ShieldCheck size={16} />
                        <span>100% Secure Checkout</span>
                    </div>

                </div>


                {/* ================= HERO ================= */}

                <div className="hero-title">

                    <div className="hero-label">
                        Secure Checkout
                        <LockKeyhole size={12} />
                    </div>

                    <h1>
                        Complete your <span>order.</span>
                    </h1>

                    <div className="orange-line"></div>

                    <p>
                        Almost there! Fill in your details and we'll take care of the rest.
                    </p>

                </div>


                {/* ================= STEPS ================= */}

                <div className="steps-card">

                    <div className="steps">

                        <div className="step active">

                            <div className="step-number">
                                <Check size={14} />
                            </div>

                            <span>Shipping</span>

                        </div>

                        <div className="step-line"></div>

                        <div className="step">

                            <div className="step-number">
                                2
                            </div>

                            <span>Payment</span>

                        </div>

                        <div className="step-line"></div>

                        <div className="step">

                            <div className="step-number">
                                3
                            </div>

                            <span>Review</span>

                        </div>

                    </div>

                </div>


                {/* ================= MAIN ================= */}

                <div className="main-card">

                    <div className="row g-0">

                        {/* ================= LEFT ================= */}

                        <div className="col-lg-7">

                            <div className="left-content">

                                <div className="section-heading">

                                    <div className="section-icon">
                                        <MapPin size={18} />
                                    </div>

                                    <div>
                                        <h2>Shipping Address</h2>
                                        <p>
                                            Where should we deliver your order?
                                        </p>
                                    </div>

                                </div>


                                <div className="section-divider"></div>
                                {checkout.map((check, index) => (

                                    <label
                                        key={check._id || index}
                                        className="saved-address-card"
                                        onClick={() => {
                                            setFormData({
                                                _id: check._id,
                                                fullName: check.fullName,
                                                email: check.email,
                                                number: check.number,
                                                address1: check.address1,
                                                address2: check.address2,
                                                city: check.city,
                                                state: check.state,
                                                pincode: check.pincode,
                                                country: check.country
                                            });

                                            setIsEdit(false);
                                        }}
                                    >
                                        <input
                                            type="radio"
                                            name="savedAddress"
                                        />

                                        <div className="saved-address-info">

                                            <div className="saved-address-top">
                                                <strong>{check.fullName}</strong>
                                            </div>

                                            <p className="flex items-center gap-1">
                                                <Mail size={10} />
                                                {check.email}
                                            </p>

                                            <p className="flex items-center gap-1">
                                                <MapPin size={10} />
                                                {check.address1}
                                            </p>

                                            <span className="flex items-center gap-1">
                                                <MapPinHouse size={10} />
                                                <div>{check.city} - {check.pincode}</div>
                                            </span>

                                            <span className="flex items-center gap-1">
                                                <Phone size={10} />
                                                <div>{check.number}</div>
                                            </span>

                                            <span className="flex items-center gap-1">
                                                <Globe size={10} />
                                                <div>{check.country}</div>
                                            </span>

                                        </div>

                                        <div className="address-actions">

                                            <button
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();

                                                    setFormData(check);
                                                    setIsEdit(true);
                                                }}
                                                type="button"
                                                className="address-edit"
                                                aria-label="Edit address"
                                            >
                                                ✎
                                            </button>

                                            <button onClick={() => deleteAddress(check._id)}
                                                type="button"
                                                className="address-delete"
                                                aria-label="Delete address"
                                            >
                                                ×
                                            </button>

                                        </div>

                                    </label>

                                ))}


                                {/* SHIPPING */}

                                <div className="checkout-address-layout">

                                    {/* ================= SAVED ADDRESSES CARD ================= */}




                                    {/* ================= DELIVERY ADDRESS FORM CARD ================= */}

                                    <div className="checkout-address-card mt-3">

                                        <div className="address-card-heading">

                                            <div className="address-card-icon">
                                                <Home size={18} />
                                            </div>

                                            <div>
                                                <h3>Delivery Address</h3>
                                                <p>Enter your delivery details</p>
                                            </div>

                                        </div>


                                        <form onSubmit={addAddress}>

                                            <div className="row">

                                                {/* Full Name */}

                                                <div className="col-md-6">

                                                    <div className="field">

                                                        <label>Full Name</label>

                                                        <div className="input-box">

                                                            <User size={16} />

                                                            <input type="text"
                                                                value={formData.fullName}
                                                                onChange={(e) =>
                                                                    setFormData({
                                                                        ...formData,
                                                                        fullName: e.target.value
                                                                    })
                                                                }
                                                                placeholder="Enter your full name"
                                                                className="checkout-input icon-input"
                                                            />

                                                        </div>

                                                    </div>

                                                </div>


                                                {/* Email */}

                                                <div className="col-md-6">

                                                    <div className="field">

                                                        <label>Email Address</label>

                                                        <div className="input-box">

                                                            <Mail size={16} />

                                                            <input value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                                type="email"
                                                                placeholder="Enter your email address"
                                                                className="checkout-input icon-input"
                                                            />

                                                        </div>

                                                    </div>

                                                </div>


                                                {/* Phone */}

                                                <div className="col-md-6">

                                                    <div className="field">

                                                        <label>Phone Number</label>

                                                        <div className="input-box">

                                                            {/* <span className="phone-prefix">
                                                            +91
                                                        </span> */}

                                                            <input value={formData.number} onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                                                                type="tel"
                                                                placeholder="Enter phone number"
                                                                className="checkout-input"
                                                            />

                                                        </div>

                                                    </div>

                                                </div>


                                                {/* Address Line 1 */}

                                                <div className="col-md-6">

                                                    <div className="field">

                                                        <label>Address Line 1</label>

                                                        <div className="input-box">

                                                            <Home size={16} />

                                                            <input value={formData.address1}
                                                                onChange={(e) => setFormData({ ...formData, address1: e.target.value })}
                                                                type="text"
                                                                placeholder="House number, building, street"
                                                                className="checkout-input icon-input"
                                                            />

                                                        </div>

                                                    </div>

                                                </div>


                                                {/* Address Line 2 */}

                                                <div className="col-md-6">

                                                    <div className="field">

                                                        <label>
                                                            Address Line 2
                                                            <span className="text-muted">
                                                                {" "} (Optional)
                                                            </span>
                                                        </label>

                                                        <div className="input-box">

                                                            <Home size={16} />

                                                            <input value={formData.address2} onChange={(e) => setFormData({ ...formData, address2: e.target.value })}
                                                                type="text"
                                                                placeholder="Apartment, suite, landmark"
                                                                className="checkout-input icon-input"
                                                            />

                                                        </div>

                                                    </div>

                                                </div>


                                                {/* City */}

                                                <div className="col-md-6">

                                                    <div className="field">

                                                        <label>City</label>

                                                        <input value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                            type="text"
                                                            placeholder="Enter your city"
                                                            className="checkout-input"
                                                        />

                                                    </div>

                                                </div>


                                                {/* State */}

                                                <div className="col-md-6">

                                                    <div className="field">

                                                        <label>State / Province</label>

                                                        <input value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                                            type="text"
                                                            placeholder="Enter your state"
                                                            className="checkout-input"
                                                        />

                                                    </div>

                                                </div>


                                                {/* PIN */}

                                                <div className="col-md-6">

                                                    <div className="field">

                                                        <label>PIN / Postal Code</label>

                                                        <input value={formData.pincode} onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                                                            type="text"
                                                            placeholder="Enter PIN code"
                                                            className="checkout-input"
                                                        />

                                                    </div>

                                                </div>


                                                {/* Country */}

                                                <div className="col-md-6">

                                                    <div className="field">

                                                        <label>Country</label>

                                                        <select value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })} className="checkout-select">

                                                            <option>India</option>
                                                            <option>USA</option>
                                                            <option>UK</option>
                                                            <option>Canada</option>

                                                        </select>

                                                    </div>

                                                </div>

                                            </div>


                                            <button
                                                type="submit"
                                                className="save-address-design-btn"
                                            >
                                                {isEdit ? "Update Address" : "Save Address"}
                                            </button>

                                        </form>

                                    </div>

                                </div>

                                {/* PAYMENT STATUS */}


                                <div className="section-divider"></div>


                                {/* PAYMENT */}

                                <div className="section">

                                    <div className="section-heading">

                                        <div className="section-icon">
                                            <CreditCard size={18} />
                                        </div>

                                        <div>
                                            <h2>Payment Method</h2>
                                            <p>
                                                Choose your preferred payment option
                                            </p>
                                        </div>

                                    </div>


                                    <div className="payment-grid">

                                        <div className="payment-card active">

                                            <Smartphone size={20} />

                                            <span>
                                                UPI
                                            </span>

                                        </div>

                                    </div>


                                    <div className="secure-payment">

                                        <div className="secure-payment-icon">
                                            <ShieldCheck size={19} />
                                        </div>

                                        <div>

                                            <strong>
                                                Safe & Secure Payments
                                            </strong>

                                            <span>
                                                Your payment information is encrypted and secure.
                                            </span>

                                        </div>

                                    </div>


                                    <button
                                        onClick={() => {
                                            navigate("/checkoutpayment", {
                                                state: {
                                                    formData,
                                                    cartItems,
                                                    subtotal: total,
                                                    delivery_fee: 40,
                                                    total_amount: total + 40
                                                }
                                            });
                                        }}
                                        className="payment-button"
                                    >
                                        <LockKeyhole size={17} />

                                        Proceed to Payment

                                        <ChevronRight size={18} />
                                    </button>
                                </div>

                            </div>

                        </div>


                        {/* ================= RIGHT ================= */}

                        <div className="col-lg-5">

                            <div className="right-content">

                                {/* SUMMARY HEADER */}

                                <div className="summary-heading">

                                    <h2>Order Summary</h2>

                                    <span className="item-badge">
                                        {cartItems.length} ITEMS
                                    </span>

                                </div>


                                {/* PRODUCT */}

                                {cartItems.map((item) => (
                                    <div className="product-card" key={item._id}>

                                        <div className="product-image">
                                            <img
                                                src={getImageUrl(item.main_image || item.image)}
                                                alt={item.foodName}
                                            />
                                        </div>

                                        <div className="product-details">

                                            <h4>
                                                {item.foodName}
                                            </h4>

                                            <p>
                                                {item.short_description || "Fresh and delicious food made with quality ingredients."}
                                            </p>

                                            <p>
                                                Premium Quality • Freshly Prepared
                                            </p>

                                            <div className="product-bottom">

                                                {/* Quantity */}
                                                <div className="flex items-center gap-3 bg-gradient-to-r from-orange-100 to-amber-100 rounded-full px-3 py-1.5 shadow-inner">

                                                    <button
                                                        type="button"
                                                        onClick={() => dispatch(decreaseQty(item._id))}
                                                        className="text-orange-600 p-3 hover:text-white hover:bg-orange-500 rounded transition-colors"
                                                    >
                                                        <Minus size={14} />
                                                    </button>

                                                    <span className="text-sm font-bold w-4 text-center text-gray-800">
                                                        {item.qty}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() => dispatch(increaseQty(item._id))}
                                                        className="text-orange-600 hover:text-white hover:bg-orange-500 rounded p-3 font-bold transition-colors"
                                                    >
                                                        <Plus size={14} />
                                                    </button>

                                                </div>

                                                {/* Price */}
                                                <div className="text-sm text-orange-500 font-bold mt-1">
                                                    ₹{item.price}
                                                </div>

                                            </div>

                                        </div>

                                    </div>
                                ))}


                                {/* COUPON */}

                                <div className="coupon">

                                    <input
                                        type="text"
                                        placeholder="Enter promo code"
                                        className="coupon-input"
                                    />

                                    <button className="coupon-button">
                                        <Tag size={12} />
                                        {" "} Apply
                                    </button>

                                </div>


                                {/* PRICE */}

                                <div className="price-section">

                                    <div className="price-row">

                                        <span>Subtotal</span>

                                        <strong>
                                            ₹{total}
                                        </strong>

                                    </div>


                                    <div className="price-row">

                                        <span>Delivery Fee</span>

                                        <strong className="free">
                                            ₹40
                                        </strong>

                                    </div>


                                    {/* <div className="price-row">

                                        <span className="discount">
                                            Discount (WELCOME10)
                                        </span>

                                        <strong className="discount">
                                            - ₹64.90
                                        </strong>

                                    </div> */}

                                </div>


                                {/* TOTAL */}

                                <div className="total-section">

                                    <div>

                                        <p>
                                            Total Amount
                                        </p>

                                        <small>
                                            Inclusive of all taxes
                                        </small>

                                    </div>

                                    <div className="total">
                                        ₹{total + 40}
                                    </div>

                                </div>


                                {/* DELIVERY */}

                                <div className="delivery-card">

                                    <div className="delivery-icon">
                                        <Clock3 size={18} />
                                    </div>

                                    <div>

                                        <strong>
                                            Estimated Delivery
                                        </strong>

                                        <span>
                                            Today • 30–45 mins
                                        </span>

                                    </div>

                                    <Truck
                                        size={27}
                                        className="ms-auto"
                                        color="#16a34a"
                                    />

                                </div>


                                {/* TRUST */}

                                <div className="trust-box">

                                    <div className="trust-item">

                                        <ShieldCheck
                                            size={20}
                                            className="trust-icon"
                                        />

                                        <div>

                                            <strong>
                                                Secure Checkout
                                            </strong>

                                            <span>
                                                Your data is 100% protected
                                            </span>

                                        </div>

                                    </div>


                                    <div className="trust-item">

                                        <Truck
                                            size={20}
                                            className="trust-icon"
                                        />

                                        <div>

                                            <strong>
                                                Fast Delivery
                                            </strong>

                                            <span>
                                                Quick & reliable delivery
                                            </span>

                                        </div>

                                    </div>


                                    <div className="trust-item">

                                        <Headphones
                                            size={20}
                                            className="trust-icon"
                                        />

                                        <div>

                                            <strong>
                                                24/7 Support
                                            </strong>

                                            <span>
                                                We're here to help you
                                            </span>

                                        </div>

                                    </div>

                                </div>


                                {/* PAYMENT LOGOS */}

                                <div className="accepted">

                                    <div className="accepted-title">
                                        We Accept
                                    </div>

                                    <div className="payment-logos">

                                        <span className="payment-logo">
                                            VISA
                                        </span>

                                        <span className="payment-logo">
                                            Mastercard
                                        </span>

                                        <span className="payment-logo">
                                            RuPay
                                        </span>

                                        <span className="payment-logo">
                                            UPI
                                        </span>

                                        <span className="payment-logo">
                                            Paytm
                                        </span>

                                    </div>

                                </div>


                                <div className="encrypted">

                                    <LockKeyhole size={12} />

                                    Your payment information is encrypted
                                    and secure with 256-bit SSL

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* ================= BENEFITS ================= */}

                <div className="benefits">

                    <div className="benefit">

                        <div className="benefit-icon">
                            <Leaf size={17} />
                        </div>

                        <div>

                            <strong>
                                Fresh Ingredients
                            </strong>

                            <span>
                                Made with love
                            </span>

                        </div>

                    </div>


                    <div className="benefit">

                        <div className="benefit-icon">
                            <ChefHat size={17} />
                        </div>

                        <div>

                            <strong>
                                Hygienic Preparation
                            </strong>

                            <span>
                                100% safe & clean
                            </span>

                        </div>

                    </div>


                    <div className="benefit">

                        <div className="benefit-icon">
                            <Star size={17} />
                        </div>

                        <div>

                            <strong>
                                Best Quality
                            </strong>

                            <span>
                                Premium ingredients
                            </span>

                        </div>

                    </div>


                    <div className="benefit">

                        <div className="benefit-icon">
                            <Heart size={17} />
                        </div>

                        <div>

                            <strong>
                                Loved by Thousands
                            </strong>

                            <span>
                                4.8 ★ rating
                            </span>

                        </div>

                    </div>

                </div>


                <div className="copyright">
                    © 2026 CraveKart. All rights reserved.
                </div>

            </div>

        </div>
    );
};

export default Checkout;