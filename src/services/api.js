import axios from "axios";

const api = axios.create({
    baseURL: "https://cms-hackathontask.vercel.app/api"
});

export default api;