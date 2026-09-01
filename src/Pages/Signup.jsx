import React from "react";
import { Link } from "react-router-dom";
import Topbar from "../Components/Topbar";
import Navbar from "../Components/Navbar";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


import {
    EyeOff,
    Eye
} from "lucide-react";
import AuthUser from "../Auth/AuthUser";
import toast from "react-hot-toast";


const SignUp = () => {

    const [showPassword, setShowPassword] = useState(false)

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        first_name: "",
        last_name: ""
    })

    const { http } = AuthUser();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        if (!formData.email) {
            toast.error("Please enter email");
            return;
        }
        if (!formData.password) {
            toast.error("Please enter password");
            return;
        }
        if (!formData.first_name) {
            toast.error("Please enter First Name");
            return;
        }
        if (!formData.last_name) {
            toast.error("Please enter Last Name");
            return;
        }

        await http.post("/customer/register", formData).then((res) => {
            console.log(res.data);
        })

        toast.success("Registered successfully");

        setFormData({
            email: "",
            password: "",
            first_name: "",
            last_name: ""
        });

        navigate("/signin")
    }

    return (
        <>
            <Topbar />
            <Navbar />

            <section
                className="d-flex    align-items-center justify-content-center"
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
                                    fontSize: "55px",
                                    color: "#1f2937",
                                    lineHeight: "70px",
                                }}
                            >
                                Join
                                <br />
                                <span style={{ color: "#ff5722" }}>
                                    CraveKart
                                </span>
                            </h1>

                            <p
                                className="text-secondary mt-4"
                                style={{
                                    width: "80%",
                                    fontSize: "18px",
                                }}
                            >
                                Create your account and enjoy delicious meals,
                                exciting offers and fast delivery.
                            </p>

                            <img
                                src="/img/hero/burger.png"
                                className="img-fluid mt-5"
                                style={{ maxWidth: "430px" }}
                                alt=""
                            />

                        </div>

                        {/* Right Side */}

                        <div className="col-lg-5">

                            <div
                                className="card border-0 shadow-lg p-5"
                                style={{
                                    borderRadius: "25px",
                                }}
                            >

                                <div className="text-center mb-4">

                                    <div
                                        className="mx-auto mb-3 d-flex justify-content-center align-items-center"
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
                                        Create Account
                                    </h2>

                                    <p className="text-muted">
                                        Start your delicious journey with us
                                    </p>

                                </div>

                                <form onSubmit={handleRegister}>

                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            First Name
                                        </label>

                                        <input name="first_name" value={formData.first_name} onChange={handleChange}
                                            type="text"
                                            className="form-control form-control-lg rounded-4"
                                            placeholder="Enter your First Name"
                                        />

                                    </div>
                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            Last Name
                                        </label>

                                        <input
                                            type="text" name="last_name" value={formData.last_name} onChange={handleChange}
                                            className="form-control form-control-lg rounded-4"
                                            placeholder="Enter your last Name"
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            Email
                                        </label>

                                        <input
                                            type="email" name="email" value={formData.email} onChange={handleChange}
                                            className="form-control form-control-lg rounded-4"
                                            placeholder="Enter your email"
                                        />

                                    </div>

                                    <div className="mb-3 position-relative">

                                        <label className="form-label fw-semibold">
                                            Password
                                        </label>

                                        <input name="password" value={formData.password} onChange={handleChange}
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

                                    <button
                                        className="btn btn-danger w-100 py-3 rounded-pill fw-bold"
                                    >
                                        Create Account
                                    </button>

                                    <div className="text-center mt-4">

                                        <span className="text-muted">
                                            Already have an account?
                                        </span>

                                        <Link
                                            to="/signin"
                                            className="ms-2 fw-bold text-decoration-none text-danger"
                                        >
                                            Sign In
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

export default SignUp;