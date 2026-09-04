import axios from "axios";
import { logoutUser } from "../services/authServices";

const url = import.meta.env.VITE_BACKEND_URL;

const api = axios.create({
    baseURL: `${url}/api`,
    withCredentials: true,
    headers:{
        "Content-Type":"application/json",
    },
    timeout: 10000,
});

export default api;


