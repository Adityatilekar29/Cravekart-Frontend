import React from "react";
import { Link } from "react-router-dom";
import Topbar from "../Components/Topbar";
import Navbar from "../Components/Navbar";
import { useState } from "react";
import AuthUser from "../Auth/AuthUser";
import {
    EyeOff,
    Eye
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SignIn = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { http } = AuthUser();

    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            toast.error("Please enter email and password");
            return;
        }

        try {
            const res = await http.post("/customer/login", {
                email,
                password
            });

            localStorage.setItem("customertoken", res.data.token);

            if (res.data.customer) {
                localStorage.setItem(
                    "customer",
                    JSON.stringify(res.data.customer)
                );
            }

            toast.success("Login successfully");

            navigate("/", { replace: true });

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Login failed"
            );
        }
    };

    return (
        <>
            <Topbar />

            <Navbar />

            <section
                className="d-flex align-items-center justify-content-center"
                style={{
                    minHeight: "100vh",
                    background:
                        "linear-gradient(135deg,#FFF8F0 0%, #FFF3E8 50%, #FFE6CC 100%)",
                }}
            >
                <div className="container">
                    <div className="row justify-content-center align-items-center">

                        {/* Left Side */}
                        <div className="col-lg-6 d-none d-lg-block">

                            <h1
                                className="fw-bold"
                                style={{
                                    fontSize: "60px",
                                    color: "#1f2937",
                                    lineHeight: "75px",
                                }}
                            >
                                Fresh Food,
                                <br />
                                Fast Delivery
                            </h1>

                            <p
                                className="text-secondary mt-4"
                                style={{ fontSize: "18px", width: "80%" }}
                            >
                                Sign in to order your favourite meals, track
                                your orders and enjoy exclusive offers every day.
                            </p>

                            <img
                                src="/img/hero/burger.png"
                                className="img-fluid mt-5"
                                style={{ maxWidth: "420px" }}
                                alt=""
                            />
                        </div>

                        {/* Right Side */}
                        <div className="col-lg-5">

                            <div
                                className="card border-0 shadow-lg p-5"
                                style={{
                                    borderRadius: "25px",
                                    background: "#fff",
                                }}
                            >
                                <div className="text-center mb-4">

                                    <div
                                        className="mx-auto mb-3 d-flex align-items-center justify-content-center"
                                        style={{
                                            width: "80px",
                                            height: "80px",
                                            borderRadius: "50%",
                                            background: "#ff5722",
                                            color: "#fff",
                                            fontSize: "35px",
                                        }}
                                    >
                                        🍔
                                    </div>

                                    <h2 className="fw-bold">
                                        Welcome Back
                                    </h2>

                                    <p className="text-muted">
                                        Login to your CraveKart account
                                    </p>

                                </div>

                                <form onSubmit={handleLogin}>

                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            Email
                                        </label>

                                        <input value={email} onChange={(e) => setEmail(e.target.value)}
                                            type="email"
                                            className="form-control form-control-lg rounded-4"
                                            placeholder="Enter your email"
                                        />

                                    </div>

                                    <div className="mb-3 position-relative">

                                        <label className="form-label fw-semibold">
                                            Password
                                        </label>

                                        <input name="password"
                                            value={password} onChange={(e) => setPassword(e.target.value)}
                                            type={showPassword ? "text" : "password"}
                                            className="form-control form-control-lg rounded-4 pe-5"
                                            placeholder="Create password"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="position-absolute border-0 bg-transparent"
                                            style={{
                                                right: "15px",
                                                bottom: "13px",
                                                cursor: "pointer"
                                            }}
                                        >
                                            {showPassword ? (
                                                <Eye size={19} />
                                            ) : (
                                                <EyeOff size={19} />
                                            )}
                                        </button>

                                    </div>

                                    <div className="d-flex justify-content-between mb-4">

                                        <div className="form-check">

                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                            />

                                            <label className="form-check-label">
                                                Remember me
                                            </label>

                                        </div>

                                        <Link
                                            to="/forgot-password"
                                            className="text-decoration-none text-danger"
                                        >
                                            Forgot Password?
                                        </Link>

                                    </div>

                                    <button className="btn btn-danger w-100 rounded-pill py-3 fw-bold">
                                        Sign In
                                    </button>

                                    <div className="text-center mt-4">

                                        <span className="text-muted">
                                            Don't have an account?
                                        </span>

                                        <Link
                                            to="/signup"
                                            className="text-decoration-none fw-bold ms-2 text-danger"
                                        >
                                            Create Account
                                        </Link>

                                    </div>

                                </form>

                            </div>

                        </div>

                    </div>
                </div>
            </section>
        </>
    );
};

export default SignIn;