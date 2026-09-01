import React, { useEffect, useState } from "react";
import { User, Mail, Phone, MapPin } from "lucide-react";
import AuthUser from "../Auth/AuthUser";

const Profile = () => {

    const { http } = AuthUser();

    const [customer, setCustomer] = useState(null);

    useEffect(() => {

        const getProfile = async () => {

            const token = localStorage.getItem("customertoken");

            if (!token) return;

            try {

                const res = await http.get("/customer/getme", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setCustomer(res.data.customer);

            } catch (error) {

                console.log(error);

            }
        };

        getProfile();

    }, []);


    if (!customer) {
        return (
            <div className="container py-5 text-center">
                Loading...
            </div>
        );
    }


    return (

        <div
            className="container py-5"
            style={{
                minHeight: "70vh"
            }}
        >

            <div className="row justify-content-center">

                <div className="col-md-7 col-lg-6">

                    <div
                        className="card border-0 shadow-lg rounded-4"
                        style={{
                            overflow: "hidden"
                        }}
                    >

                        {/* Header */}

                        <div
                            className="text-center text-white py-4"
                            style={{
                                background:
                                    "linear-gradient(135deg, #ff512f, #f09819)"
                            }}
                        >

                            <div
                                className="mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center"
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    background: "rgba(255,255,255,0.2)"
                                }}
                            >

                                <User size={40} />

                            </div>

                            <h3 className="mb-1">

                                {customer.first_name}{" "}
                                {customer.last_name}

                            </h3>

                            <p className="mb-0 opacity-75">
                                Customer Profile
                            </p>

                        </div>


                        {/* Details */}

                        <div className="card-body p-4">

                            <div className="d-flex align-items-center gap-3 border-bottom py-3">

                                <Mail
                                    size={20}
                                    className="text-warning"
                                />

                                <div>
                                    <small className="text-muted">
                                        Email
                                    </small>

                                    <div className="fw-semibold">
                                        {customer.email}
                                    </div>
                                </div>

                            </div>


                            <div className="d-flex align-items-center gap-3 border-bottom py-3">

                                <Phone
                                    size={20}
                                    className="text-warning"
                                />

                                <div>
                                    <small className="text-muted">
                                        Phone
                                    </small>

                                    <div className="fw-semibold">
                                        {customer.phone || "Not added"}
                                    </div>
                                </div>

                            </div>


                            <div className="d-flex align-items-center gap-3 py-3">

                                <MapPin
                                    size={20}
                                    className="text-warning"
                                />

                                <div>
                                    <small className="text-muted">
                                        Address
                                    </small>

                                    <div className="fw-semibold">
                                        {customer.address_line1 ||
                                            "Not added"}
                                    </div>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Profile;