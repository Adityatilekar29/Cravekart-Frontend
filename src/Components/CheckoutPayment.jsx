import {
    ArrowLeft,
    Lock,
    ShieldCheck,
    Smartphone,
    CreditCard,
    Wallet,
    Building2,
    CheckCircle2,
    ChevronRight,
    MapPin,
    Clock3,
    ShoppingBag,
    BadgeCheck,
    Sparkles,
    CircleDollarSign,
    Shield,
    Truck,
    Star
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";
import { getImageUrl, IMG_URL } from "../Helper/url_helper";
import AuthUser from "../Auth/AuthUser";
import { clearcart } from '../Features/CartSlice'
import { useDispatch } from "react-redux";
export default function CheckoutPayment() {

    const navigate = useNavigate();
    const location = useLocation();

    const {
        formData,
        cartItems = [],
        subtotal = 0,
        delivery_fee = 0,
        total_amount = 0
    } = location.state || {};

    console.log("FORM DATA:", formData);
    console.log("CART ITEMS:", cartItems);
    console.log("SUBTOTAL:", subtotal);
    console.log("DELIVERY FEE:", delivery_fee);
    console.log("TOTAL AMOUNT:", total_amount);

    const { http } = AuthUser();

    const dispatch = useDispatch();


    const handlePayment = async () => {

        try {

            // 1. Backend कडून Razorpay Order तयार करणे
            const response = await http.post("/payment/create", {
                amount: total_amount
            });

            const razorpayOrder = response.data.order;

            console.log("Razorpay Order:", razorpayOrder);


            // 2. Razorpay Checkout
            const options = {

                key: "rzp_test_TShNxlxylRwMut",

                amount: razorpayOrder.amount,

                currency: "INR",

                name: "CraveKart",

                description: "Food Order Payment",

                order_id: razorpayOrder.id,


                handler: async function (paymentResponse) {

                    console.log(
                        "Payment Success:",
                        paymentResponse
                    );


                    // 3. Backend Payment Verify
                    try {

                        const token = localStorage.getItem("customertoken");

                        const verifyResponse = await http.post(
                            "/payment/verify",
                            {

                                razorpay_order_id:
                                    paymentResponse.razorpay_order_id,

                                razorpay_payment_id:
                                    paymentResponse.razorpay_payment_id,

                                razorpay_signature:
                                    paymentResponse.razorpay_signature,


                                // Order data
                                order_type: "delivery",

                                total_amount,

                                subtotal,

                                tax_amount: 0,

                                discount_amount: 0,

                                delivery_fee,

                                packaging_fee: 0,

                                delivery_address:
                                    `${formData.address1}, ${formData.city}, ${formData.state} - ${formData.pincode}`,

                                delivery_instructions: "",

                                coupon_code: "",

                                loyalty_points_used: 0

                            },
                            {
                                headers: {
                                    Authorization: `Bearer ${token}`
                                }
                            }
                        );


                        console.log(
                            "Order Created:",
                            verifyResponse.data
                        );

                        dispatch(clearcart());

                        navigate("/checkout");

                    } catch (error) {

                        console.log(
                            "Verification Error:",
                            error.response?.data || error
                        );

                        alert(
                            "Payment verification failed"
                        );
                    }
                },


                prefill: {

                    name: formData?.fullName || "",

                    email: formData?.email || "",

                    contact: formData?.number || ""

                },


                theme: {

                    color: "#f59e0b"

                }

            };


            const razorpay =
                new window.Razorpay(options);


            razorpay.on(
                "payment.failed",
                function (response) {

                    console.log(
                        "Payment Failed:",
                        response.error
                    );

                    alert("Payment failed");

                }
            );


            razorpay.open();


        } catch (error) {

            console.log(
                "Create Payment Error:",
                error.response?.data || error
            );

            alert("Unable to start payment");

        }

    };


    return (
        <div className="min-vh-100" style={{ background: "linear-gradient(135deg, #f8f9fe 0%, #f0f2ff 100%)" }}>

            {/* ================= HEADER ================= */}
            <div className="border-0" style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(20px)" }}>
                <div className="container-fluid px-4 px-lg-5 py-3">

                    <div className="d-flex align-items-center justify-content-between">

                        <div className="d-flex align-items-center gap-3">

                            <button
                                onClick={() => navigate("/checkout")}
                                className="btn border-0 rounded-circle d-flex align-items-center justify-content-center"
                                style={{
                                    width: "44px",
                                    height: "44px",
                                    background: "rgba(0,0,0,0.04)",
                                    transition: "all 0.3s"
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.08)"}
                                onMouseLeave={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.04)"}
                            >
                                <ArrowLeft size={18} style={{ color: "#1a1a2e" }} />
                            </button>

                            <div>
                                <h5 className="mb-0 fw-bold" style={{ color: "#1a1a2e", letterSpacing: "-0.3px" }}>
                                    Complete Payment
                                </h5>
                                <small style={{ color: "#6b7280" }}>Secure checkout experience</small>
                            </div>

                        </div>

                        <div className="d-flex align-items-center gap-2 px-3 py-2 rounded-pill" style={{ background: "linear-gradient(135deg, #dbeafe, #e0e7ff)" }}>
                            <ShieldCheck size={16} style={{ color: "#4f46e5" }} />
                            <small className="fw-semibold" style={{ color: "#4f46e5" }}>100% Secure</small>
                        </div>

                    </div>

                </div>
            </div>

            {/* ================= MAIN ================= */}
            <div className="container-fluid px-4 px-lg-5 py-4">

                {/* Breadcrumb */}
                <div className="mb-4">

                    <div className="d-flex align-items-center gap-2 small mb-2" style={{ color: "#6b7280" }}>
                        <span style={{ color: "#4f46e5", fontWeight: 600 }}>Checkout</span>
                        <ChevronRight size={14} />
                        <span style={{ color: "#1a1a2e", fontWeight: 600 }}>Payment</span>
                    </div>

                    <h2 className="fw-bold mb-1" style={{ color: "#1a1a2e", letterSpacing: "-0.5px", fontSize: "2rem" }}>
                        Choose your payment method
                    </h2>

                    <p style={{ color: "#6b7280" }}>Select a payment option to complete your order securely.</p>

                </div>

                {/* ================= MAIN GRID ================= */}
                <div className="row g-4">

                    {/* ================= LEFT ================= */}
                    <div className="col-lg-3">

                        <div className="card border-0 rounded-4 overflow-hidden" style={{
                            background: "rgba(255,255,255,0.9)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "0 20px 60px rgba(0,0,0,0.06)"
                        }}>

                            <div className="card-header border-0 py-3 px-4" style={{ background: "transparent" }}>
                                <small className="text-uppercase fw-semibold" style={{ color: "#6b7280", letterSpacing: "0.5px" }}>
                                    Payment Methods
                                </small>
                            </div>

                            {/* UPI */}
                            <button className="btn w-100 text-start border-0 rounded-0 p-4 position-relative" style={{
                                transition: "all 0.3s",
                                color: "#1a1a2e"
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(79,70,229,0.04)"}
                                onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>

                                <div className="d-flex align-items-center gap-3">

                                    <div className="rounded-3 p-2" style={{ background: "rgba(79,70,229,0.1)" }}>
                                        <Smartphone size={20} style={{ color: "#4f46e5" }} />
                                    </div>

                                    <div className="">
                                        <div className="fw-semibold" style={{ color: "#1a1a2e" }}>UPI</div>
                                        <small style={{ color: "#6b7280" }}>Google Pay, PhonePe, Paytm</small>
                                    </div>
                                    <CheckCircle2 size={18} style={{ color: "#4f46e5" }} />

                                </div>

                            </button>



                        </div>

                    </div>

                    {/* ================= CENTER ================= */}
                    <div className="col-lg-5">

                        {/* PAYMENT CARD */}
                        <div className="card border-0 rounded-4 mb-4" style={{
                            background: "rgba(255,255,255,0.9)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "0 20px 60px rgba(0,0,0,0.06)"
                        }}>

                            <div className="card-body p-4 p-lg-5">

                                <div className="d-flex justify-content-between align-items-start mb-4">

                                    <div>

                                        <div className="d-flex align-items-center gap-3">

                                            <div className="rounded-3 p-2" style={{ background: "rgba(251,191,36,0.12)" }}>
                                                <CreditCard size={21} style={{ color: "#f59e0b" }} />
                                            </div>

                                            <h5 className="fw-bold mb-0" style={{ color: "#1a1a2e" }}>Pay Online</h5>

                                        </div>

                                        <p className="small mt-2 mb-0" style={{ color: "#6b7280" }}>
                                            Complete your payment securely using Razorpay.
                                        </p>

                                    </div>

                                    <span className="badge px-3 py-2" style={{
                                        background: "linear-gradient(135deg, #10b981, #059669)",
                                        color: "white",
                                        fontSize: "0.7rem"
                                    }}>
                                        Recommended
                                    </span>

                                </div>

                                {/* PAYMENT OPTIONS */}
                                <div className="row g-3 mb-4">

                                    <div className="col-md-12">

                                        <div className="rounded-3 p-3 h-100" style={{
                                            background: "linear-gradient(135deg, rgba(251,191,36,0.08), rgba(251,191,36,0.02))",
                                            border: "1px solid rgba(251,191,36,0.2)"
                                        }}>

                                            <Smartphone size={20} style={{ color: "#f59e0b" }} className="mb-2" />

                                            <div className="fw-semibold small" style={{ color: "#1a1a2e" }}>UPI</div>

                                            <small style={{ color: "#6b7280" }}>Fast & easy</small>

                                        </div>

                                    </div>

                                </div>

                                {/* SECURE PAYMENT */}
                                <div className="rounded-3 p-3" style={{
                                    background: "rgba(0,0,0,0.02)",
                                    border: "1px solid rgba(0,0,0,0.04)"
                                }}>

                                    <div className="d-flex align-items-start gap-3">

                                        <div className="rounded-3 p-2" style={{
                                            background: "white",
                                            border: "1px solid rgba(0,0,0,0.06)"
                                        }}>

                                            <Lock size={17} style={{ color: "#10b981" }} />

                                        </div>

                                        <div>

                                            <div className="fw-semibold small" style={{ color: "#1a1a2e" }}>
                                                Safe & Secure Payment
                                            </div>

                                            <small style={{ color: "#6b7280" }}>
                                                Your payment is securely processed by Razorpay.
                                                We never store your card or UPI details.
                                            </small>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* DELIVERY ADDRESS */}
                        <div className="card border-0 rounded-4" style={{
                            background: "rgba(255,255,255,0.9)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "0 20px 60px rgba(0,0,0,0.06)"
                        }}>

                            <div className="card-body p-4">

                                <div className="d-flex align-items-center gap-3 mb-4">

                                    <div className="rounded-3 p-2" style={{ background: "rgba(79,70,229,0.08)" }}>

                                        <MapPin size={19} style={{ color: "#4f46e5" }} />

                                    </div>

                                    <div>

                                        <h6 className="fw-bold mb-1" style={{ color: "#1a1a2e" }}>
                                            Delivery Address
                                        </h6>

                                        <small style={{ color: "#6b7280" }}>
                                            Your order will be delivered here
                                        </small>

                                    </div>

                                </div>

                                {formData && (

                                    <div className="rounded-3 p-3" style={{
                                        background: "rgba(0,0,0,0.02)",
                                        border: "1px solid rgba(0,0,0,0.04)"
                                    }}>

                                        <div className="d-flex gap-3">

                                            <div className="rounded-circle p-2 h-100" style={{
                                                background: "white",
                                                border: "1px solid rgba(0,0,0,0.06)"
                                            }}>

                                                <MapPin size={16} style={{ color: "#6b7280" }} />

                                            </div>

                                            <div>

                                                <div className="fw-bold" style={{ color: "#1a1a2e" }}>
                                                    {formData.fullName}
                                                </div>

                                                <div className="small mt-1" style={{ color: "#6b7280" }}>
                                                    {formData.address1}
                                                </div>

                                                <div className="small" style={{ color: "#6b7280" }}>
                                                    {formData.city}, {formData.state} - {formData.pincode}
                                                </div>

                                                <div className="small" style={{ color: "#6b7280" }}>
                                                    {formData.country}
                                                </div>

                                                <div className="small mt-2" style={{ color: "#4f46e5" }}>
                                                    {formData.number} • {formData.email}
                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                )}

                            </div>

                        </div>

                    </div>

                    {/* ================= RIGHT ================= */}
                    <div className="col-lg-4">

                        {/* ORDER SUMMARY */}
                        <div className="card border-0 rounded-4 mb-4" style={{
                            background: "rgba(255,255,255,0.9)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "0 20px 60px rgba(0,0,0,0.06)"
                        }}>

                            <div className="card-header border-0 py-3 px-4" style={{ background: "transparent" }}>

                                <div className="d-flex align-items-center justify-content-between">

                                    <div className="d-flex align-items-center gap-2">

                                        <ShoppingBag size={18} style={{ color: "#f59e0b" }} />

                                        <h6 className="fw-bold mb-0" style={{ color: "#1a1a2e" }}>
                                            Order Summary
                                        </h6>

                                    </div>

                                    <span className="badge px-3 py-2" style={{
                                        background: "rgba(0,0,0,0.04)",
                                        color: "#6b7280"
                                    }}>
                                        {cartItems.length} Items
                                    </span>

                                </div>

                            </div>

                            {/* PRODUCTS */}
                            <div
                                className="card-body p-4"
                                style={{
                                    maxHeight: "300px",
                                    overflowY: "auto"
                                }}
                            >

                                {cartItems.map((item) => (

                                    <div
                                        key={item._id}
                                        className="d-flex align-items-center gap-3 mb-3"
                                    >

                                        <div
                                            className="rounded-3 overflow-hidden flex-shrink-0"
                                            style={{
                                                width: "58px",
                                                height: "58px",
                                                background: "rgba(0,0,0,0.04)"
                                            }}
                                        >

                                            <img
                                                src={getImageUrl(item.main_image || item.image)}
                                                alt={item.foodName}
                                                className="w-100 h-100 object-fit-cover"
                                            />

                                        </div>

                                        <div className="flex-grow-1">

                                            <div className="fw-semibold small text-truncate" style={{ color: "#1a1a2e" }}>
                                                {item.foodName}
                                            </div>

                                            <small style={{ color: "#6b7280" }}>
                                                Qty: {item.qty}
                                            </small>

                                        </div>

                                        <div className="fw-bold small" style={{ color: "#1a1a2e" }}>
                                            ₹{Number(item.price) * item.qty}
                                        </div>

                                    </div>

                                ))}

                            </div>

                            {/* PRICE */}
                            <div className="border-0 px-4 py-3" style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}>

                                <div className="d-flex justify-content-between mb-2">

                                    <span className="small" style={{ color: "#6b7280" }}>
                                        Subtotal
                                    </span>

                                    <span className="small fw-semibold" style={{ color: "#1a1a2e" }}>
                                        ₹{subtotal}
                                    </span>

                                </div>

                                <div className="d-flex justify-content-between">

                                    <span className="small" style={{ color: "#6b7280" }}>
                                        Delivery Fee
                                    </span>

                                    <span className="small fw-semibold" style={{ color: "#10b981" }}>
                                        ₹{delivery_fee}
                                    </span>

                                </div>

                            </div>

                            {/* TOTAL */}
                            <div className="mx-4 mb-4 rounded-3 p-3" style={{
                                background: "linear-gradient(135deg, rgba(251,191,36,0.08), rgba(251,191,36,0.02))",
                                border: "1px solid rgba(251,191,36,0.15)"
                            }}>

                                <div className="d-flex align-items-center justify-content-between">

                                    <div>

                                        <small className="fw-semibold" style={{ color: "#92400e" }}>
                                            Total Amount
                                        </small>

                                        <h3 className="fw-bold mb-0 mt-1" style={{ color: "#1a1a2e" }}>
                                            ₹{total_amount}
                                        </h3>

                                    </div>

                                    <BadgeCheck size={30} style={{ color: "#f59e0b" }} />

                                </div>

                            </div>

                        </div>

                        {/* DELIVERY */}
                        <div className="card border-0 rounded-4 mb-4" style={{
                            background: "rgba(255,255,255,0.9)",
                            backdropFilter: "blur(20px)",
                            boxShadow: "0 20px 60px rgba(0,0,0,0.06)"
                        }}>

                            <div className="card-body p-3">

                                <div className="d-flex align-items-center gap-3">

                                    <div className="rounded-3 p-2" style={{ background: "rgba(34,197,94,0.08)" }}>

                                        <Clock3 size={19} style={{ color: "#22c55e" }} />

                                    </div>

                                    <div>

                                        <div className="fw-semibold small" style={{ color: "#1a1a2e" }}>
                                            Estimated Delivery
                                        </div>

                                        <small style={{ color: "#6b7280" }}>
                                            Today • 30–45 minutes
                                        </small>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* PAY BUTTON  */}
                        <button onClick={handlePayment}
                            className="btn w-100 py-3 rounded-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2 border-0"
                            style={{
                                background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
                                color: "#1a1a2e",
                                transition: "all 0.3s",
                                boxShadow: "0 8px 30px rgba(251,191,36,0.3)"
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-2px)";
                                e.currentTarget.style.boxShadow = "0 12px 40px rgba(251,191,36,0.4)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "translateY(0)";
                                e.currentTarget.style.boxShadow = "0 8px 30px rgba(251,191,36,0.3)";
                            }}
                        >

                            <Lock size={17} />

                            Pay ₹{total_amount}

                            <ChevronRight size={18} />

                        </button>

                        <div className="text-center mt-2">

                            <small style={{ color: "#6b7280" }}>
                                <Lock size={11} className="me-1" />
                                Secure payment powered by Razorpay
                            </small>

                        </div>

                    </div>

                </div>

                {/* ================= TRUST ================= */}
                <div className="row g-3 mt-4">

                    <div className="col-md-4">

                        <div className="rounded-3 p-3 d-flex align-items-center gap-3" style={{
                            background: "rgba(255,255,255,0.7)",
                            backdropFilter: "blur(10px)",
                            border: "1px solid rgba(255,255,255,0.2)"
                        }}>

                            <ShieldCheck size={21} style={{ color: "#10b981" }} />

                            <div>

                                <div className="fw-semibold small" style={{ color: "#1a1a2e" }}>
                                    Secure Payments
                                </div>

                                <small style={{ color: "#6b7280" }}>
                                    Protected checkout
                                </small>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="rounded-3 p-3 d-flex align-items-center gap-3" style={{
                            background: "rgba(255,255,255,0.7)",
                            backdropFilter: "blur(10px)",
                            border: "1px solid rgba(255,255,255,0.2)"
                        }}>

                            <BadgeCheck size={21} style={{ color: "#4f46e5" }} />

                            <div>

                                <div className="fw-semibold small" style={{ color: "#1a1a2e" }}>
                                    Trusted Service
                                </div>

                                <small style={{ color: "#6b7280" }}>
                                    Quality food delivery
                                </small>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="rounded-3 p-3 d-flex align-items-center gap-3" style={{
                            background: "rgba(255,255,255,0.7)",
                            backdropFilter: "blur(10px)",
                            border: "1px solid rgba(255,255,255,0.2)"
                        }}>

                            <Clock3 size={21} style={{ color: "#f59e0b" }} />

                            <div>

                                <div className="fw-semibold small" style={{ color: "#1a1a2e" }}>
                                    Fast Delivery
                                </div>

                                <small style={{ color: "#6b7280" }}>
                                    Fresh & quick
                                </small>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}