import axios from "axios";
import { API_URL } from "../Helper/url_helper";

export default function AuthUser() {

    const token = localStorage.getItem("customertoken");

    const http = axios.create({
        baseURL: API_URL,
        headers: {
            "Content-Type": "application/json",

            ...(token && {
                Authorization: `Bearer ${token}`
            })
        }
    });


    // Response interceptor
    http.interceptors.response.use(

        (response) => {
            return response;
        },

        (error) => {

            if (error.response?.status === 401) {

                localStorage.removeItem("customertoken");
                localStorage.removeItem("customer");

                window.location.href = "/signin";
            }

            return Promise.reject(error);
        }
    );


    const https = axios.create({
        baseURL: API_URL,
        headers: {
            "Content-Type": "multipart/form-data",

            ...(token && {
                Authorization: `Bearer ${token}`
            })
        }
    });


    return {
        http,
        https
    };
}