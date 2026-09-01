import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import AuthUser from "../Auth/AuthUser";

const ProtectedRoute = () => {

    const { http } = AuthUser();

    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {

        const checkAuth = async () => {

            const token = localStorage.getItem("customertoken");

            if (!token) {
                setIsAuthenticated(false);
                setLoading(false);
                return;
            }

            try {

                const res = await http.get("/customer/getme", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                console.log("CUSTOMER AUTH CHECK:", res.data);

                setIsAuthenticated(true);

            } catch (error) {

                console.log("CUSTOMER AUTH FAILED:", error.response?.data);

                localStorage.removeItem("customertoken");
                localStorage.removeItem("customer");

                setIsAuthenticated(false);

            } finally {

                setLoading(false);

            }
        };

        checkAuth();

    }, [http]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/signin" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;