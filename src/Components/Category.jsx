import React, { useEffect, useState } from "react";
import AuthUser from "../Auth/AuthUser";
import { IMG_URL } from "../Helper/url_helper";

const Category = ({ category, setCategory }) => {

    const handleCategory = (cat) => {
        setCategory(cat);

        document.getElementById("menu")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const [categories, setCategories] = useState([])
    const { http } = AuthUser();

    const getCategory = async () => {

        try {

            await http.get("/category/list").then((res) => {
                // console.log("API DATA:", res.data);
                setCategories(res.data)
            })

        } catch (error) {
            console.log("error", error);

        }
    }

    useEffect(() => {
        getCategory();
    }, [])



    return (
        <section id="category">
            <div className="container">
                <div className="text-center mb-5" data-aos="fade-up">
                    <span className="slbl">What We Offer</span>

                    <h2 className="stitle">
                        Browse by <span>Category</span>
                    </h2>

                    <div className="sline"></div>

                    <p
                        className="sdesc mx-auto"
                        style={{ maxWidth: "480px" }}
                    >
                        From sizzling burgers to exotic world cuisines - find your
                        favourite in our menu.
                    </p>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4 p-4">
                    {/* All Items Card */}
                    <div
                        className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-1 ${category === "all"
                            ? "ring-4 ring-orange-500 ring-offset-2 shadow-2xl scale-105"
                            : "shadow-lg hover:shadow-xl"
                            }`}
                        onClick={() => handleCategory("all")}
                    >
                        <div className="aspect-square bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center">
                            <div className="text-center text-white p-4">
                                <div className="text-4xl mb-2">🎯</div>
                                <div className="font-bold text-sm sm:text-base">All Items</div>
                                <div className="text-xs opacity-75 mt-1">View All</div>
                            </div>
                        </div>
                        {category === "all" && (
                            <div className="absolute top-2 right-2 bg-green-500 rounded-full p-1">
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                        )}
                    </div>

                    {/* Dynamic Categories Cards */}
                    {categories.map((cat) => (
                        <div
                            key={cat._id}
                            className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-1 ${category === cat.slug
                                ? "ring-4 ring-orange-500 ring-offset-2 shadow-2xl scale-105"
                                : "shadow-lg hover:shadow-xl"
                                }`}
                            onClick={() => handleCategory(cat.slug)}
                        >
                            <div className="aspect-square bg-gray-100">
                                {cat.image_url ? (
                                    <img
                                        src={`${IMG_URL}/${cat.image_url}`}
                                        alt={cat.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100">
                                        <span className="text-6xl">📁</span>
                                    </div>
                                )}
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-3">
                                <div className="w-full">
                                    <div className="text-white font-semibold text-sm sm:text-base truncate">
                                        {cat.name}
                                    </div>
                                </div>
                            </div>

                            {category === cat.slug && (
                                <div className="absolute top-2 right-2 bg-green-500 rounded-full p-1 shadow-lg">
                                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            )}

                            <div className="absolute inset-0 bg-orange-500/0 transition-all duration-300 group-hover:bg-orange-500/10" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Category;