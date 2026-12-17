import React from "react";
import { Trash2, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import Topbar from "../Components/Topbar";
import Navbar from "../Components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { getImageUrl, IMG_URL } from "../Helper/url_helper";
import { decreaseQty, increaseQty, removeItem } from "../Features/CartSlice";
import { useNavigate } from "react-router-dom";

const Cart = () => {

    const cartItems = useSelector(state => state.cart?.items || []);

    const dispatch = useDispatch();

    let total = 0;

    cartItems.forEach(item => {
        total += item.price * item.qty;
    });

    const navigate = useNavigate();


    return (
        <>
            <Topbar />
            <Navbar />
            <div
                className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-rose-50 flex items-center justify-center p-6"
                style={{ paddingTop: "130px" }}
            >
                <div className="w-full mb-5 max-w-md bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-orange-200/50 border border-orange-100 overflow-hidden">

                    {/* Header */}
                    <div className="relative p-3 justify-center flex items-center gap-3  text-center bg-gradient-to-r from-orange-500 to-amber-500 overflow-hidden">
                        <Sparkles size={70} className="absolute -right-3 -top-3 text-white/10 rotate-12" />
                        <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                            <ShoppingBag size={22} className="text-white" />
                        </div>
                        <div className="text-2xl font-bold text-white tracking-tight">Your Cart</div>
                        <small className="ml-auto text-xs font-medium px-3 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm">
                            {cartItems.length} items
                        </small>
                    </div>

                    {/* Items */}
                    <div className="divide-y divide-orange-50">
                        {cartItems.map((item) => (
                            <div key={item._id} className="flex items-center gap-4 p-4 hover:bg-orange-50/50 transition-colors">
                                <img
                                    src={getImageUrl(item.main_image || item.image)}
                                    alt={IMG_URL + item.foodName}
                                    className="w-16 h-16 rounded-xl object-cover shadow-md ring-2 ring-white"
                                />

                                <div className="flex-1">
                                    <div className="text-lg font-medium text-gray-800">{item.foodName}</div>
                                    <p className="text-sm text-orange-500 font-medium mt-1">₹{item.price}</p>
                                </div>

                                <div className="flex items-center gap-3 bg-gradient-to-r from-orange-100 to-amber-100 rounded-full px-3 py-1.5 shadow-inner">
                                    <button onClick={() => dispatch(decreaseQty(item._id))} className="text-orange-600 p-3 hover:text-white  hover:bg-orange-500 rounded  transition-colors">
                                        <Minus size={14} />
                                    </button>
                                    <span className="text-sm font-bold w-4 text-center text-gray-800">
                                        {item.qty}
                                    </span>
                                    <button onClick={() => dispatch(increaseQty(item._id))} className="text-orange-600 hover:text-white hover:bg-orange-500 rounded p-3 font-bold transition-colors">
                                        <Plus size={14} />
                                    </button>
                                </div>

                                <button onClick={() => dispatch(removeItem(item._id))} className="text-gray-300 hover:text-red-500 hover:scale-110 transition-all">
                                    <Trash2 size={17} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="p-6 border-t border-dashed border-orange-200 space-y-2.5 bg-orange-50/30">

                        <div className="flex justify-between p-2 text-sm text-gray-500">
                            <span>Subtotal</span>
                            <span className="font-medium text-gray-700">₹ {total}</span>
                        </div>

                        <div className="flex justify-between p-2 text-sm text-gray-500">
                            <span>Delivery</span>
                            <span className="font-medium text-gray-700">₹ 40</span>
                        </div>

                        <div className="flex justify-between text-lg p-2 font-bold text-gray-800 pt-3 border-t border-orange-200">
                            <span>Total</span>
                            <span className="text-orange-600">₹ {total + 40}</span>
                        </div>

                    </div>

                    {/* Checkout */}
                    <div className="pt-0" >
                        <button onClick={() => navigate("/checkout")} className="w-full p-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-orange-300/50 hover:shadow-xl hover:-translate-y-0.5">
                            Checkout
                        </button>
                    </div>
                </div>
            </div >
        </>
    );
};

export default Cart;