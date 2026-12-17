import React from "react";
import { Heart, Trash2, ShoppingCart, Sparkles } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../Features/CartSlice";
import Topbar from "../Components/Topbar";
import Navbar from "../Components/Navbar";
import { getImageUrl, IMG_URL } from "../Helper/url_helper";
import { removeWishlist } from "../Features/WishlistSlice";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
    const wishlistItems = useSelector(state => state.wishlist.items);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    return (
        <>
            <Topbar />
            <Navbar />

            <div
                className="min-vh-100"
                style={{
                    paddingTop: "120px",
                    paddingBottom: "60px",
                    background: "linear-gradient(135deg, #fff8f5 0%, #fff 50%, #fff5ee 100%)"
                }}
            >
                <div className="container" style={{ maxWidth: "1140px" }}>

                    {/* Header */}
                    <div className="d-flex justify-content-between align-items-start mb-5 flex-wrap gap-3">
                        <div>
                            <h2 className="fw-bold d-flex align-items-center gap-3 mb-2" style={{ fontSize: "2.25rem", color: "#212529" }}>
                                <span
                                    className="d-inline-flex align-items-center justify-content-center rounded-4 shadow"
                                    style={{
                                        width: "48px",
                                        height: "48px",
                                        background: "linear-gradient(135deg, #f43f5e, #f97316)"
                                    }}
                                >
                                    <Heart color="white" fill="white" size={22} />
                                </span>
                                My Wishlist
                            </h2>
                            <p className="text-secondary ms-1 mb-0">Curated picks you've saved for later</p>
                        </div>

                        <span
                            className="bg-white border rounded-pill px-4 py-2 fw-semibold shadow-sm"
                            style={{ color: "#e11d48", borderColor: "#ffe4e6" }}
                        >
                            {wishlistItems.length} {wishlistItems.length === 1 ? "item" : "items"}
                        </span>
                    </div>

                    {/* Empty State */}
                    {wishlistItems.length === 0 ? (
                        <div className="text-center bg-white rounded-5 shadow-lg py-5 border">
                            <div
                                className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    background: "linear-gradient(135deg, #ffe4e6, #ffedd5)"
                                }}
                            >
                                <Heart size={36} color="#fda4af" />
                            </div>
                            <h3 className="fw-bold text-dark">Your Wishlist is Empty</h3>
                            <p className="text-secondary mt-2">Save items you love and find them here ❤️</p>
                            <button
                                onClick={() => navigate("/")}
                                className="btn btn-dark rounded-4 px-4 py-2 fw-semibold mt-3"
                            >
                                Browse Menu
                            </button>
                        </div>
                    ) : (
                        <div className="row g-4">
                            {wishlistItems.map(item => (
                                <div key={item._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                                    <div
                                        className="card border-0 shadow-sm h-100 wishlist-card"
                                        style={{ borderRadius: "1.75rem", padding: "1rem", transition: "all .3s ease" }}
                                    >
                                        {/* Image */}
                                        <div className="position-relative overflow-hidden rounded-4">
                                            <img
                                                src={getImageUrl(item.main_image || item.image)}
                                                alt={item.foodName}
                                                className="w-100"
                                                style={{ height: "175px", objectFit: "cover" }}
                                            />
                                        </div>

                                        {/* Info */}
                                        <div className="mt-3 px-1">
                                            <h6 className="fw-semibold text-dark text-truncate mb-1">{item.foodName}</h6>
                                            <p className="fw-bold mb-0 d-flex align-items-center gap-1" style={{ color: "#f97316", fontSize: "1.15rem" }}>
                                                <Sparkles size={14} color="#fdba74" />
                                                ₹{item.price}
                                            </p>
                                        </div>

                                        {/* Actions */}
                                        <div className="d-flex gap-2 mt-3 px-1">
                                            <button
                                                onClick={() => {
                                                    dispatch(addToCart(item));
                                                    navigate("/cart");
                                                }}
                                                className="btn flex-grow-1 d-flex align-items-center justify-content-center gap-2 fw-semibold text-white rounded-3"
                                                style={{
                                                    background: "linear-gradient(90deg, #f97316, #f43f5e)",
                                                    border: "none",
                                                    fontSize: "0.9rem"
                                                }}
                                            >
                                                <ShoppingCart size={15} /> Add to Cart
                                            </button>

                                            <button
                                                onClick={() => dispatch(removeWishlist(item._id))}
                                                className="btn btn-light rounded-3"
                                            >
                                                <Trash2 size={15} color="#f43f5e" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .wishlist-card:hover {
                    transform: translateY(-6px);
                    box-shadow: 0 20px 35px rgba(0,0,0,0.1) !important;
                }
            `}</style>
        </>
    );
};

export default Wishlist;