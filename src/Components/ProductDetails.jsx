import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    Star,
    ShoppingCart,
    ArrowLeft,
    Clock3,
    BadgeCheck,
    Flame,
} from "lucide-react";

import AuthUser from "../Auth/AuthUser";
import { getImageUrl, IMG_URL } from "../Helper/url_helper";
import { useDispatch } from "react-redux";
import { addToCart } from "../Features/CartSlice";

const ProductDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [menu, setMenu] = useState([])
    const { http } = AuthUser()

    const [loading, setLoading] = useState(true);

    const getMenu = async () => {
        try {
            const res = await http.get("/menu/list");
            setMenu(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getMenu();
    }, []);

    if (loading) {
        return (
            <div className="text-center mt-5">
                <h5>Loading...</h5>
            </div>
        );
    }

    const product = menu.find((item) => item._id === id);

    const dispatch = useDispatch();


    if (!product) {
        return (
            <div className="text-center mt-5">
                <h5>Product Not Found</h5>
            </div>
        );
    }

    return (
        <div className="container-fluid px-0">
            {/* Hero image banner */}
            <div
                className="position-relative"
                style={{ height: "420px", overflow: "hidden" }}
            >
                <img
                    src={getImageUrl(product.main_image || product.image)}
                    alt={IMG_URL + product.foodName}
                    className="img-fluid w-100"
                    style={{
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                    }}
                />

                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{
                        background:
                            "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.05) 30%, rgba(0,0,0,0.75) 100%)",
                    }}
                />

                <button
                    type="button"
                    onClick={() => navigate("/menu")}
                    className="btn btn-light rounded-circle shadow position-absolute m-3"
                    style={{ top: 0, left: 0, width: "42px", height: "42px" }}
                    aria-label="Back"
                >
                    <ArrowLeft size={18} />
                </button>

                <div className="position-absolute bottom-0 start-0 w-100 p-4 p-md-5 text-white">
                    <div className="container">
                        <span
                            className={`badge mb-2 px-3 py-2 rounded-pill fw-semibold ${product.stock === "Available"
                                ? "bg-success"
                                : "bg-secondary"
                                }`}
                        >
                            {product.stock}
                        </span>
                        <h1 className="fw-bold display-6">{product.foodName}</h1>
                    </div>
                </div>
            </div>

            {/* Content card */}
            <div className="container" style={{ marginTop: "-40px" }}>
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5 position-relative">
                            <div className="row g-4">

                                {/* Left: details */}
                                <div className="col-md-8">
                                    <div className="d-flex align-items-center gap-4 mb-4 flex-wrap">
                                        <div className="d-flex align-items-center text-warning fw-semibold">
                                            <Star fill="currentColor" size={18} className="me-1" />
                                            4.9
                                            <span className="text-muted fw-normal ms-1">
                                                (240 reviews)
                                            </span>
                                        </div>

                                        <div className="d-flex align-items-center text-secondary">
                                            <Clock3 size={18} className="me-1" />
                                            20-30 Min
                                        </div>

                                        <div className="d-flex align-items-center text-danger">
                                            <Flame size={18} className="me-1" />
                                            Bestseller
                                        </div>
                                    </div>

                                    <h5 className="fw-bold mb-2">Description</h5>
                                    <p className="text-muted lh-lg mb-4">
                                        {product.description}
                                    </p>

                                    <h6 className="fw-bold mb-3">Features</h6>
                                    <div className="row row-cols-1 row-cols-sm-2 g-2">
                                        {[
                                            "Fresh Ingredients",
                                            "Hygienically Prepared",
                                            "Fast Delivery",
                                        ].map((feature) => (
                                            <div
                                                key={feature}
                                                className="d-flex align-items-center gap-2"
                                            >
                                                <BadgeCheck
                                                    className="text-success flex-shrink-0"
                                                    size={18}
                                                />
                                                <span className="text-body">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Right: price / order box */}
                                <div className="col-md-4">
                                    <div className="bg-light rounded-4 p-4 h-100 d-flex flex-column justify-content-between">
                                        <div>
                                            <small className="text-muted text-uppercase">
                                                Starting From
                                            </small>
                                            <h2 className="text-danger fw-bold mb-0">
                                                ₹ {product.price}
                                            </h2>
                                            {product.oldprice && (
                                                <small className="text-muted text-decoration-line-through">
                                                    ₹ {product.compare_price}
                                                </small>
                                            )}
                                        </div>

                                        <div className="mt-4">
                                            {product.stock === "Available" ? (
                                                <button onClick={() => { dispatch(addToCart(product)); navigate("/cart") }}
                                                    type="button"
                                                    className="btn btn-warning btn-lg w-100 rounded-pill fw-semibold shadow-sm d-flex align-items-center justify-content-center"
                                                >
                                                    <ShoppingCart size={20} className="me-2" />
                                                    Order Now
                                                </button>
                                            ) : (
                                                <button
                                                    type="button"
                                                    disabled
                                                    className="btn btn-secondary btn-lg w-100 rounded-pill"
                                                >
                                                    Out Of Stock
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ height: "60px" }} />
        </div>
    );
};

export default ProductDetails;