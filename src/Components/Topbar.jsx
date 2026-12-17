import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, LogOut, ChevronDown } from "lucide-react";
import AuthUser from "../Auth/AuthUser";

const Topbar = () => {

    const resultsRef = useRef();
    const navigate = useNavigate();

    const { http } = AuthUser();

    const [customer, setCustomer] = useState(null);
    const [showMenu, setShowMenu] = useState(false);

    useEffect(() => {

        if (resultsRef.current) {
            window.scrollTo({
                behavior: "smooth",
                top: resultsRef.current.offsetTop
            });
        }

        const getCustomer = async () => {

            const token = localStorage.getItem("customertoken");

            console.log("TOPBAR TOKEN:", token);

            if (!token) {
                setCustomer(null);
                return;
            }

            try {

                const res = await http.get("/customer/getme", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                console.log("GETME RESPONSE:", res.data);

                setCustomer(res.data.customer);

            } catch (error) {

                console.log(
                    "GETME ERROR:",
                    error.response?.data
                );

                setCustomer(null);
            }
        };

        getCustomer();

    }, []);


    const handleLogout = () => {

        localStorage.removeItem("customertoken");
        localStorage.removeItem("customer");

        setCustomer(null);

        navigate("/signin");
    };


    return (

        <div
            ref={resultsRef}
            id="topbar"
            style={{
                background: "#202428",
                color: "#fff",
                height: "64px",
                display: "flex",
                alignItems: "center",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                position: "relative",   // <-- हे नवीन जोडले
                zIndex: 10000,          // <-- Navbar (9999) पेक्षा जास्त
            }}
        >
            <div className="container px-0 p-0">

                <div
                    className="d-flex justify-content-between align-items-center"
                    style={{
                        height: "64px",
                    }}
                >

                    {/* LEFT SIDE */}
                    <div
                        className="d-flex align-items-center"
                        style={{
                            gap: "30px",
                        }}
                    >

                        {/* PHONE */}
                        <div
                            className="d-flex align-items-center"
                            style={{
                                gap: "3px",
                                color: "#d8d8d8",
                                fontSize: "13px",
                            }}
                        >
                            <div
                                style={{
                                    width: "28px",
                                    height: "28px",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: "rgba(255,193,7,0.10)",
                                }}
                            >
                                <i className="fas fa-phone-alt text-warning"></i>
                            </div>

                            <span>+1 (800) 123-4567</span>
                        </div>


                        {/* EMAIL */}
                        <div
                            className="d-flex align-items-center"
                            style={{
                                gap: "10px",
                                color: "#d8d8d8",
                                fontSize: "13px",
                            }}
                        >
                            <div
                                style={{
                                    width: "28px",
                                    height: "28px",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: "rgba(255,193,7,0.10)",
                                }}
                            >
                                <i className="fas fa-envelope text-warning"></i>
                            </div>

                            <span>hello@cravekart.com</span>
                        </div>


                        {/* LOCATION */}
                        <div
                            className="d-flex align-items-center"
                            style={{
                                gap: "10px",
                                color: "#d8d8d8",
                                fontSize: "13px",
                            }}
                        >
                            <div
                                style={{
                                    width: "28px",
                                    height: "28px",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: "rgba(255,193,7,0.10)",
                                }}
                            >
                                <i className="fas fa-map-marker-alt text-warning"></i>
                            </div>

                            <span>42 Flavor Street, NY</span>
                        </div>

                    </div>


                    {/* RIGHT SIDE */}
                    <div
                        className="d-flex align-items-center"
                        style={{
                            gap: "22px",
                        }}
                    >

                        {/* DELIVERY BADGE */}

                        <div
                            className="d-flex align-items-center"
                            style={{
                                gap: "9px",
                                padding: "9px 17px",
                                borderRadius: "30px",
                                background:
                                    "linear-gradient(135deg, #ff3b30, #ff4d38)",
                                boxShadow:
                                    "0 5px 18px rgba(255,59,48,0.18)",
                                fontSize: "12px",
                                fontWeight: "700",
                                letterSpacing: "0.3px",
                                whiteSpace: "nowrap",
                            }}
                        >

                            <i
                                className="fas fa-fire"
                                style={{
                                    color: "#ffd43b",
                                    fontSize: "14px",
                                }}
                            ></i>

                            FREE DELIVERY TODAY!

                        </div>


                        {/* CUSTOMER */}

                        {customer ? (

                            <div
                                style={{
                                    position: "relative",
                                }}
                            >

                                <button
                                    type="button"
                                    onClick={() => setShowMenu(!showMenu)}
                                    style={{
                                        height: "42px",
                                        minWidth: "215px",
                                        padding: "0 15px",
                                        borderRadius: "24px",
                                        border:
                                            "1px solid rgba(255,255,255,0.65)",
                                        background:
                                            "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                                        color: "#fff",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "11px",
                                        cursor: "pointer",
                                        boxShadow:
                                            "inset 0 1px 0 rgba(255,255,255,0.08)",
                                    }}
                                >

                                    {/* USER ICON */}

                                    <div
                                        style={{
                                            width: "28px",
                                            height: "28px",
                                            borderRadius: "50%",
                                            background:
                                                "linear-gradient(135deg, #ffb300, #ff7a00)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                        }}
                                    >
                                        <User
                                            size={16}
                                            color="#fff"
                                            strokeWidth={2.5}
                                        />
                                    </div>


                                    {/* NAME */}

                                    <span
                                        style={{
                                            flex: 1,
                                            textAlign: "left",
                                            fontSize: "13px",
                                            fontWeight: "600",
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                        }}
                                    >
                                        {customer.first_name}{" "}
                                        {customer.last_name}
                                    </span>


                                    <ChevronDown
                                        size={16}
                                        style={{
                                            transform: showMenu
                                                ? "rotate(180deg)"
                                                : "rotate(0deg)",
                                            transition: "0.2s",
                                            opacity: 0.85,
                                        }}
                                    />

                                </button>


                                {/* DROPDOWN */}

                                {showMenu && (

                                    <div
                                        style={{
                                            position: "absolute",
                                            top: "50px",
                                            right: "0",
                                            width: "190px",
                                            background: "#fff",
                                            borderRadius: "12px",
                                            boxShadow:
                                                "0 15px 40px rgba(0,0,0,0.25)",
                                            overflow: "hidden",
                                            zIndex: 10001, // <-- हे 10001 कर
                                            padding: "6px",
                                        }}
                                    >
                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            style={{
                                                width: "100%",
                                                border: "none",
                                                background: "#fff",
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "10px",
                                                padding: "11px 12px",
                                                borderRadius: "8px",
                                                color: "#dc3545",
                                                fontSize: "14px",
                                                cursor: "pointer",
                                                textAlign: "left",
                                            }}
                                        >

                                            <LogOut size={17} />

                                            Logout

                                        </button>

                                    </div>

                                )}

                            </div>

                        ) : (

                            /* SIGN IN */

                            <Link
                                to="/signin"
                                style={{
                                    textDecoration: "none",
                                }}
                            >

                                <button
                                    type="button"
                                    style={{
                                        height: "42px",
                                        minWidth: "120px",
                                        padding: "0 18px",
                                        borderRadius: "24px",
                                        border:
                                            "1px solid rgba(255,255,255,0.65)",
                                        background:
                                            "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                                        color: "#fff",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: "8px",
                                        cursor: "pointer",
                                        fontSize: "13px",
                                        fontWeight: "600",
                                    }}
                                >

                                    <User size={17} />

                                    Sign In

                                </button>

                            </Link>

                        )}

                    </div>

                </div>

            </div>
        </div>
    );
};

export default Topbar;