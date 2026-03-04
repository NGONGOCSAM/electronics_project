import axios from "axios"

const http = axios.create({
    baseURL: import.meta.env.VITE_REQUEST_SERVER,
    timeout: 10000
});

export default http;
