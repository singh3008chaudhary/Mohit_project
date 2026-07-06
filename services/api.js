import axios from "axios";

const api = axios.create({
    baseURL: "hhttps://demohotelsapi.pythonanywhere.com/hotels/",
});

export default api;